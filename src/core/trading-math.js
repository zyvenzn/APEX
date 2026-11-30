(function(root){
'use strict';

const finite=Number.isFinite;
const positive=n=>finite(n)&&n>0;

function positionValue(position,market){
  if(!position||!market||!positive(market.p))return 0;
  if(position.kind==='token'){
    const value=position.qty*market.p;
    return positive(value)?value:0;
  }
  if(!positive(position.margin)||!positive(position.lev)||!positive(position.entry))return 0;
  const direction=position.side==='long'?1:position.side==='short'?-1:0;
  if(!direction)return 0;
  const value=position.margin*(1+position.lev*direction*(market.p/position.entry-1));
  return finite(value)?Math.max(0,value):0;
}

function spotDepth(market){
  if(!market||!positive(market.mc0)||!positive(market.p)||!positive(market.p0))return 0;
  const depth=Math.max(market.mc0*.05,2000)*Math.sqrt(market.p/market.p0);
  return positive(depth)?depth:0;
}

function quoteSpotBuy(market,amount,feeRate){
  if(!positive(amount)||!finite(feeRate)||feeRate<0||feeRate>=1)return null;
  const depth=spotDepth(market);
  if(!positive(depth))return null;
  const fee=amount*feeRate,net=amount-fee,impact=net/depth;
  const px=market.p*(1+impact),qty=net/px,move=(1+impact)**2;
  if(!positive(px)||!positive(qty)||!positive(move)||!finite(impact))return null;
  return {fee,impact,px,qty,move};
}

function quoteSpotSell(market,quantity,feeRate){
  if(!positive(quantity)||!finite(feeRate)||feeRate<0||feeRate>=1||!market||!positive(market.p))return null;
  const depth=spotDepth(market);
  if(!positive(depth))return null;
  const gross=quantity*market.p,out=depth*gross/(depth+gross),fee=out*feeRate;
  const impact=gross/(depth+gross),move=(depth/(depth+gross))**2;
  if(!finite(gross)||!finite(out)||!finite(impact)||!positive(move))return null;
  return {fee,impact,out:out-fee,move};
}

function maintenanceMarginRate(maxLeverage){
  return positive(maxLeverage)?1/(2*maxLeverage):NaN;
}

function liquidationPrice(entry,leverage,side,maxLeverage){
  if(!positive(entry)||!positive(leverage)||!positive(maxLeverage)||(side!=='long'&&side!=='short'))return NaN;
  const direction=side==='long'?1:-1,mmr=maintenanceMarginRate(maxLeverage);
  const denominator=leverage*(1-direction*mmr);
  const price=entry*(leverage-direction)/denominator;
  return positive(price)?price:NaN;
}

const api=Object.freeze({positionValue,spotDepth,quoteSpotBuy,quoteSpotSell,maintenanceMarginRate,liquidationPrice});
Object.defineProperty(root,'APEXTradingMath',{value:api,configurable:true});
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
