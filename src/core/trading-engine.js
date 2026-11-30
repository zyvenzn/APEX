(function(root){
'use strict';
const finite=Number.isFinite;
const positive=n=>finite(n)&&n>0;

function createTradingEngine(deps){
  const {S,DB,quoteBuy,quoteSell,maxSlip,movePrice,save,uid,logFeed,noteTx,val,cost,perpFee}=deps;
  if(!S||!DB||typeof quoteBuy!=='function'||typeof quoteSell!=='function'||typeof save!=='function')throw new TypeError('Invalid APEX trading engine dependencies');

  function buyToken(id,amount){
    const market=DB[id];
    if(!market||market.kind!=='token')return 'Unknown token.';
    if(!positive(amount))return 'Enter a valid amount.';
    if(!finite(S.cash.tokens)||amount>S.cash.tokens+1e-9)return 'Not enough cash. Deposit first.';
    if(market.dead)return 'Buying is disabled: token rugged.';
    const quote=quoteBuy(market,amount);
    if(!quote||!positive(quote.qty)||!positive(quote.move)||!finite(quote.impact)||!positive(quote.px))return 'Unable to quote trade.';
    if(quote.impact>maxSlip())return `Price impact ${(quote.impact*100).toFixed(1)}% is above your slippage limit.`;
    const mark=market.mc*quote.px/market.p;
    if(!positive(mark))return 'Unable to calculate execution price.';
    const position=S.pos.find(p=>p.open&&p.kind==='token'&&p.id===id);
    if(position){
      const nextInvested=position.invested+amount,nextQty=position.qty+quote.qty;
      if(!positive(nextInvested)||!positive(nextQty))return 'Invalid resulting position.';
      position.entryMC=((position.entryMC||mark)*position.invested+mark*amount)/nextInvested;
      position.qty=nextQty;position.invested=nextInvested;
    }else S.pos.push({uid:uid(),kind:'token',id,qty:quote.qty,invested:amount,entryMC:mark,open:true,ts:Date.now()});
    S.cash.tokens-=amount;
    S.act.unshift({type:'Buy',id,amt:amount,qty:quote.qty,at:mark,ak:'mc',ts:Date.now()});
    logFeed({type:'Buy',id,amt:amount,at:mark,ak:'mc'});
    noteTx(id,true,amount);movePrice(market,quote.move);save();return '';
  }

  function sellToken(id,fraction){
    const market=DB[id];
    if(!market||market.kind!=='token')return 'Unknown token.';
    if(!finite(fraction)||fraction<=0||fraction>1)return 'Invalid sell percentage.';
    const position=S.pos.find(p=>p.open&&p.kind==='token'&&p.id===id);
    if(!position||!positive(position.qty)||!positive(position.invested))return 'No position.';
    const quantity=position.qty*fraction,quote=quoteSell(market,quantity);
    if(!quote||!finite(quote.out)||quote.out<0||!positive(quote.move)||!finite(quote.impact))return 'Unable to quote trade.';
    if(quote.impact>maxSlip())return `Price impact ${(quote.impact*100).toFixed(1)}% is above your slippage limit.`;
    const proceeds=quote.out,allocatedCost=position.invested*fraction,mark=market.mc;
    if(!finite(proceeds)||proceeds<0||!finite(allocatedCost)||allocatedCost<=0||!finite(S.cash.tokens+proceeds))return 'Invalid resulting balance.';
    position.qty-=quantity;position.invested-=allocatedCost;
    position.real=(position.real||0)+(proceeds-allocatedCost);position.sold=(position.sold||0)+allocatedCost;
    if(fraction>=.999){position.open=false;S.closed.unshift({uid:uid(),id,kind:'token',pnl:position.real,pct:position.real/(position.sold||1)*100,ts:Date.now()})}
    S.cash.tokens+=proceeds;
    S.act.unshift({type:'Sell',id,amt:proceeds,qty:quantity,at:mark,ak:'mc',ts:Date.now()});
    logFeed({type:fraction>=.999?'Sell':'Reduced',id,amt:proceeds,at:mark,ak:'mc'});
    noteTx(id,false,proceeds);movePrice(market,quote.move);save();return '';
  }

  function openPerp(id,side,leverage,margin){
    const market=DB[id];
    if(!market||market.kind!=='perp')return 'Unknown perpetual market.';
    if(side!=='long'&&side!=='short')return 'Invalid position side.';
    if(!Number.isInteger(leverage)||leverage<1||leverage>market.lev)return 'Invalid leverage.';
    if(!positive(margin))return 'Enter margin.';
    const fee=margin*leverage*perpFee,total=margin+fee;
    if(!finite(fee)||!finite(total)||!finite(S.cash.perps)||total>S.cash.perps+1e-9)return 'Not enough perps cash. Use Transfer cash or Deposit.';
    if(!positive(market.p))return 'Market price is unavailable.';
    S.cash.perps-=total;
    S.pos.push({uid:uid(),kind:'perp',id,side,lev:leverage,margin,fee,entry:market.p,open:true,ts:Date.now()});
    S.act.unshift({type:'Opened',id,amt:margin*leverage,at:market.p,ak:'px',lev:leverage,side,ts:Date.now()});
    logFeed({type:'Opened',id,amt:margin*leverage,at:market.p,ak:'px',lev:leverage,side});save();return '';
  }

  function closePos(positionId,reason){
    const position=S.pos.find(p=>p.uid===positionId&&p.open);
    if(!position)return 'Position is already closed.';
    const market=DB[position.id],isPerp=position.kind==='perp',liquidated=reason==='Liquidated';
    if(!market||!positive(market.p))return 'Market price is unavailable.';
    const invested=cost(position),mark=val(position);
    if(!positive(invested)||!finite(mark)||mark<0)return 'Invalid position valuation.';
    const closingFee=isPerp?position.margin*position.lev*(market.p/position.entry)*perpFee:0;
    const proceeds=liquidated?0:isPerp?Math.max(0,mark-closingFee):mark;
    const balanceKey=isPerp?'perps':'tokens';
    if(!finite(proceeds)||proceeds<0||!finite(S.cash[balanceKey]+proceeds))return 'Invalid closing balance.';
    const pnl=proceeds-invested-(position.fee||0),type=liquidated?'Liquidated':'Closed',timestamp=Date.now();
    position.open=false;
    S.cash[balanceKey]+=proceeds;
    S.closed.unshift({uid:uid(),id:position.id,kind:position.kind,side:position.side,lev:position.lev,pnl,pct:pnl/invested*100,ts:timestamp});
    S.act.unshift({type,id:position.id,amt:proceeds,at:isPerp?market.p:market.mc,ak:isPerp?'px':'mc',lev:position.lev,side:position.side,ts:timestamp});
    logFeed({type,id:position.id,amt:proceeds,at:market.p,ak:'px',lev:position.lev,side:position.side,pnl,pct:pnl/invested*100});
    save();return '';
  }

  return Object.freeze({buyToken,sellToken,openPerp,closePos});
}
const api=Object.freeze({createTradingEngine});
Object.defineProperty(root,'APEXTradingEngine',{value:api,configurable:true});
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
