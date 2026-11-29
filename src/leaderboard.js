/* ---------- leaderboard module ----------
   Injected into app.js before boot by build.js; shares the app's closure.
   Keeps one PnL source for leaderboard rows and trader profiles.
*/
const LBX_SIZE = 120;
const LBX_ALIAS = { microduck: 'MICRODUCK' };
const lbxTok = id => DB[id] ? id : (DB[LBX_ALIAS[id]] ? LBX_ALIAS[id] : '');

(function lbxInit() {
  const A = ['Quiet','Lunar','Iron','Rapid','Pixel','Velvet','Cobalt','Amber','Nova','Static','Hollow','Silver','Crimson','Neon','Misty','Atlas','Dusty','Brave','Solar','Frozen','Wild','Swift','Lucky','Ghost','Royal','Tiny','Mellow','Rusty','Vivid','Zen'];
  const Z = ['Falcon','Whale','Fox','Otter','Wolf','Lynx','Panda','Heron','Badger','Raven','Shrimp','Tiger','Moth','Eagle','Crab','Bison','Gecko','Koala','Viper','Mantis'];
  const seen = new Set(TN.map(n => n.toLowerCase()));
  for (let i = 0; TN.length < LBX_SIZE && i < 20000; i++) {
    const h = hash('lbx-name' + i), a = A[h % A.length], z = Z[(h >>> 7) % Z.length], s = (h >>> 15) % 5;
    const nm = s === 0 ? a + z : s === 1 ? a + z + ((h >>> 18) % 90 + 10) : s === 2 ? (a + '_' + z).toLowerCase() : s === 3 ? '0x' + a + z.slice(0, 4) : z + a + ((h >>> 20) % 900 + 100);
    if (seen.has(nm.toLowerCase())) continue;
    seen.add(nm.toLowerCase()); TN.push(nm);
  }
  for (const n of TN) if (!TR[n]) {
    const r = rng(hash(n));
    TR[n] = { name: n, followers: Math.floor(200 + r() * r() * 90000), pnl: Math.floor(r() * 60000) + 500, win: Math.floor(40 + r() * 35) };
  }
  const pool = [];
  for (const k in ARCH) for (let j = 0; j < ARCH[k].n; j++) pool.push(k);
  if (pool.length) for (const n of TN) if (!AR[n]) AR[n] = pool[hash('arch' + n) % pool.length];
  const PINS = { YetzerHaraTrap: 61500.37, '0xForgivable': 28412.9, Aurelius: 23906.18, Killer: 19840.55 };
  const head = [...LBT.map(([n,p]) => [n,p]), ...Object.entries(PINS)]
    .filter(([n]) => TN.includes(n)).sort((a,b) => b[1] - a[1]);
  const used = new Set(head.map(e => e[0]));
  const rest = TN.filter(n => !used.has(n)).sort((a,b) => hash('lbx-rank' + a) - hash('lbx-rank' + b) || (a < b ? -1 : 1));
  const k0 = head.length, top = head.length ? head[k0 - 1][1] : 0;
  let prev = top;
  const tail = rest.map((n,i) => {
    const k = k0 + i + 1, r = rng(hash('lbx-pnl' + n))();
    let v = top * Math.pow(k0 / k, 1.35) * (.97 + r * .03);
    v = Math.min(v, prev * .985); v = Math.round(v * 100) / 100; prev = v;
    return [n,v];
  });
  const all = [...head, ...tail];
  LBT.length = 0; for (const e of all) LBT.push(e);
  for (const [n,p] of all) if (TR[n]) TR[n].pnl = p;
  const saveProfile0 = ACT.saveProfile;
  ACT.saveProfile = function(el,e) {
    const f = $('#e_username'), un = f ? f.value.trim().replace(/^@/,'').toLowerCase() : '';
    if (un && un !== String(S.user.username).toLowerCase() && TN.some(n => n.toLowerCase() === un)) {
      toast('That username is already taken', 1); return;
    }
    return saveProfile0.call(ACT,el,e);
  };
})();

const lbxPct = (d,R) => { const p = traderPnl(d.name,R), e = trEquity(d); return p / Math.max(e-p,e*.2,1) * 100; };
function trSeries(d,R) {
  const end = trEquity(d), start = Math.max(end-traderPnl(d.name,R),end*.2), r = rng(hash('s'+d.name+R)), N = 48, a = [];
  let w = 0;
  for (let i=0;i<N;i++) { const f=i/(N-1); w+=(r()-.5); a.push(start+(end-start)*f+w*Math.abs(end-start)*.12*Math.sin(f*Math.PI)); }
  a[N-1]=end; return a;
}
function pgLb() {
  const R=UI.lbR, tab=UI.lbTab, fa=[[8,40,'#3a2a3a'],[300,30,'#a5603f'],[0,66,'#555'],[102,92,'#4f5df5'],[270,92,'#333'],[355,50,'#7a3fd0']];
  const me=myRank(R), myp=me.pnl; let body='';
  if(tab==='traders') body=`<div class="me">${tAv(S.user.username,44)}<div style="flex:1"><div class="mut" style="font-size:12px">Your rank</div><b>${me.rank?'#'+me.rank:'# -'}</b>${me.rank?'':`<div class="mut" style="font-size:11px;margin-top:2px">Earn ${usd(me.gap,0)} more profit to enter the top ${LBT.length}</div>`}</div><b class="${myp<0?'dn':'up'}" style="font-size:17px">${sgn(myp)}</b><button class="ibtn" data-act="shareProfile">${I('share',18)}</button></div><div class="list">${lbRows(R).map(([n,pv,isMe],i)=>`<div class="row" data-act="trader" data-h="${esc(n)}"${isMe?' style="background:rgba(79,93,245,.14)"':''}><span class="rk ${i<3?'g':''}" style="width:30px">${i+1}.</span>${tAv(n,42)}<div class="mid"><div class="nm">${esc(n)}${isMe?'<span class="pill">You</span>':''}</div>${isMe?'':`<button class="fl ${S.follows.includes(n)?'on':''}" data-act="follow" data-h="${esc(n)}" style="margin-top:3px">${S.follows.includes(n)?'Following':'Follow'}</button>`}</div><div class="rt"><div class="px ${pv<0?'dn':'up'}">${sgn(pv)}</div><div style="display:flex;justify-content:flex-end;margin-top:4px">${['SOL','STONK','BTC'].slice(0,1+(hash(n)%3)).map((x,j)=>`<span style="display:inline-flex;margin-left:${j?-6:0}px">${ico(x,18)}</span>`).join('')}</div></div></div>`).join('')}</div>`;
  else if(tab==='positions') body=`<div class="list">${lbPos(R).map(([n,id,side,pnl,e,inv,isMe],i)=>{const rid=lbxTok(id),t=DB[rid]||{sym:id.replace(/^p:/,''),id};return `<div style="padding:8px 10px"><div style="display:flex;align-items:center;gap:8px"><span class="rk ${i<3?'g':''}">${i+1}.</span>${tAv(n,24)}<b style="flex:1;cursor:pointer" data-act="trader" data-h="${esc(n)}">${esc(n)}</b>${isMe?'<span class="pill">You</span>':`<button class="fl ${S.follows.includes(n)?'on':''}" data-act="follow" data-h="${esc(n)}">${S.follows.includes(n)?'Following':'Follow'}</button>`}</div><div class="pcard"${rid?` data-act="token" data-id="${esc(rid)}`:''} style="cursor:${rid?'pointer':'default'}">${ico(t,32)}<div style="flex:1"><b>${esc(t.sym)}</b> ${side?`<span class="tp ${side}">${side==='long'?'Long':'Short'}</span>`:''}<small>Avg. entry: ${id.startsWith('p:')?'':'$'}${e}${id.startsWith('p:')?'':' MC'}</small></div><div style="text-align:right"><b class="${pnl<0?'dn':'up'}">${sgn(pnl)}</b><small>Invested: $${abbr(inv)}</small></div></div></div>`}).join('')}</div>`;
  else body=`<div class="list">${CLANS.map((c,i)=>`<div class="row" data-act="sres" data-k="clan" data-id="${esc(c.n)}"><span class="rk ${i<3?'g':''}">${i<3?['🥇','🥈','🥉'][i]:(i+1)+'.'}</span>${ico(c.n,42,0)}<div class="mid"><div class="nm">${esc(c.n)}</div><div class="sub">${c.m} members</div></div><div class="rt"><div class="px up">+$${nf(c.p*RMUL[R])}</div></div></div>`).join('')}</div>`;
  return `<div class="page"><div class="lbh">${fa.map(([x,y,c],i)=>`<span class="av fa" style="left:${x}%;top:${y}px;width:${22+i*3}px;height:${22+i*3}px;background:${c}"></span>`).join('')}<h1>${t_('lb')}</h1></div><div class="lbtabs">${[['traders','Traders'],['positions','Positions'],['clans','Clans']].map(([k,l])=>`<button class="${tab===k?'on':''}" data-act="lbTab" data-v="${k}">${l}</button>`).join('')}</div><div class="rng">${['24h','7d','30d','All'].map(r=>`<button class="${R===r?'on':''}" data-act="lbR" data-v="${r}">${r}</button>`).join('')}<span class="sp"></span><span class="mut">${I('filt',16)}</span></div>${body}</div>`;
}
function traderSheet(h) {
  if(h===S.user.username){closeSheet();go('profile');return;}
  const d=trData(h); UI.trN=h; UI.tr=null; const R=/leaderboard/.test(location.hash)?UI.lbR:'24h'; UI.trR=R;
  const pnl=traderPnl(h,R),pc=lbxPct(d,R),open=UI.trSheetState==='open';
  const rows=open?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).slice(0,3).map(trTokRow):d.closed.slice(0,3).map(trClosedRow);
  sheet(`<div class="trsh">${trHead(d)}<div style="display:flex;justify-content:space-between;align-items:flex-end;padding:16px 16px 0;border-top:1px solid var(--line);margin-top:14px"><div style="min-width:0"><div class="big trbig">${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} (${pct(pc)}) <span class="mut">${R}</span></div></div><div style="flex:1 1 60px;min-width:0;max-width:130px;height:56px;margin-left:10px">${chartSvg(trSeries(d,R),pnl>=0)}</div></div><div class="ph"><span>Top positions</span>${trSeg('trSheetSeg',UI.trSheetState)}</div><div class="list">${rows.join('')}</div><div class="pad"><button class="btn block" style="border:1px solid var(--line)" data-go="trader/${encodeURIComponent(h)}">View all positions</button></div></div>`);
}
function pgTrader(r) {
  const n=decodeURIComponent(r[0]||''); if(!n)return pgHome(); if(n===S.user.username)return pgProfile();
  if(!TN.includes(n)&&!LBT.some(x=>x[0]===n))return `<div class="page">${emptyBox('Trader not found.')}</div>`;
  if(UI.trN!==n){UI.trN=n;UI.trR='24h';UI.trState='open';UI.trKind='all';UI.trMore=false;}
  const d=trData(n),R=UI.trR,pnl=traderPnl(n,R),open=UI.trState==='open',k=UI.trKind;
  let rows; if(open)rows=[...(k!=='perps'?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).map(trTokRow):[]),...(k!=='tokens'?d.perps.map(trPerpRow):[])]; else rows=k==='perps'?[]:d.closed.map(trClosedRow);
  const shown=UI.trMore?rows:rows.slice(0,5);
  return `<div class="page"><div class="hd"><button class="ibtn" data-act="tback" aria-label="Back">${I('back',22)}</button><span style="flex:1"></span><button class="ibtn" data-act="trShare" aria-label="Share">${I('share',19)}</button><button class="ibtn" data-act="trHist" aria-label="Trade history">${I('hist',19)}</button></div>${trHead(d)}<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:18px 16px 0;margin-top:14px;border-top:1px solid var(--line)"><div><div class="big trbig" data-treq>${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} <span class="mut">${R}</span></div></div><div class="sw2">${['24h','7d','30d','All'].map(x=>`<button class="${R===x?'on':''}" data-act="trRange" data-v="${x}">${x}</button>`).join('')}</div></div><div class="chart">${chartSvg(trSeries(d,R),pnl>=0)}</div><div class="cash"><span class="c">$</span><div class="g">Total cash<b>${usd(d.cash)}</b></div></div><div class="ph"><span>Positions (${rows.length})</span>${trSeg('trSeg',UI.trState)}</div><div class="chips" style="padding-top:2px">${[['all','All'],['tokens','Tokens'],['perps','Perps']].map(([x,l])=>`<button class="chip ${k===x?'on':''}" data-act="trKind" data-v="${x}">${l}</button>`).join('')}</div><div class="list">${shown.join('')||`<div class="empty" style="padding:26px 0">No ${open?'open':'closed'} positions</div>`}</div>${rows.length>5?`<div style="text-align:center;padding:8px"><button class="chip on" data-act="trShowMore">${UI.trMore?'Show less':'Show more'}</button></div>`:''}<div class="ph" style="border-top:1px solid var(--line);margin-top:8px"><span>Activity</span><button class="ibtn" data-act="trFilter" aria-label="Filter activity">${I('filt',18)}</button></div><div id="trAct">${trActivity(d)}</div></div>`;
}
