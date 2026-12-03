(()=>{
'use strict';
const BRAND='Apex';
const IMG=window.__IMG;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const hue=s=>`hsl(${hash(s)%360} 55% 42%)`;
/* ---------- format ---------- */
const nf=(n,d=2)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const usd=(n,d=2)=>(n<0?'-':'')+'$'+nf(Math.abs(n),d);
const sgn=(n,d=2)=>(n<0?'-':'+')+'$'+nf(Math.abs(n),d);
const money=n=>{const [i,f]=nf(Math.abs(n),2).split('.');return `<span>${n<0?'-':''}$${i}</span><span class="dim">.${f}</span>`};
const SUB='₀₁₂₃₄₅₆₇₈₉';const subn=n=>String(n).split('').map(c=>SUB[c]).join('');
function fmtP(p){if(p>=1)return '$'+nf(p,2);const lz=Math.floor(-Math.log10(p));if(lz>=4){let d=Math.round(p*Math.pow(10,lz+4));if(d>=10000)d=Math.round(d/10);return '$0.0'+subn(lz)+String(d).slice(0,4)}return '$'+p.toFixed(lz+3)}
function abbr(n){if(n>=1e12)return(n/1e12).toFixed(2)+'T';if(n>=1e9)return(n/1e9).toFixed(1)+'B';if(n>=1e6)return(n/1e6).toFixed(2)+'M';if(n>=1e3)return(n/1e3).toFixed(1)+'K';return n.toFixed(0)}
const parseNum=s=>{s=String(s??'').trim();if(/^[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');else if(/^\d*,\d+$/.test(s))s=s.replace(',','.');if(!/^(\d+\.?\d*|\.\d+)$/.test(s))return NaN;const n=+s;return n<=1e9?n:NaN};
const num=s=>{if(typeof s==='number')return s;const m=/^([\d.]+)([KMBT]?)$/.exec(s);return parseFloat(m[1])*({'':1,K:1e3,M:1e6,B:1e9,T:1e12}[m[2]])};
const pct=c=>(c<0?'▾ ':'▴ ')+Math.abs(c).toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:2})+'%';
const ago=ts=>{const s=Math.max(1,Math.floor((Date.now()-ts)/1000));return s<60?s+'s':s<3600?Math.floor(s/60)+'m':s<86400?Math.floor(s/3600)+'h':Math.floor(s/86400)+'d'};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dt=ts=>{const d=new Date(ts);return d.getDate()+' '+MON[d.getMonth()]+', '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
/* ---------- icons ---------- */
const P={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',navHome:'<path class="fl" d="M4 10.2 12 4l8 6.2V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>',navLb:'<path class="fl" d="M12 5.7L13.23 8.9L16.66 9.09L14 11.25L14.88 14.56L12 12.7L9.12 14.56L10 11.25L7.34 9.09L10.77 8.9Z"/><path d="M6.6 5.8C4 9 4.4 14.3 8.4 17"/><path d="M17.4 5.8c2.6 3.2 2.2 8.5-1.8 11.2"/><path d="M5.2 9.6 3.6 9M5 13l-1.7.4M6.4 15.9 5.2 17.2M18.8 9.6l1.6-.6M19 13l1.7.4M17.6 15.9l1.2 1.3"/><path d="M10 19.6h4"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',link:'<rect x="2" y="7" width="12" height="10" rx="5"/><rect x="10" y="7" width="12" height="10" rx="5"/>',crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.5 10h-15z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8z"/><path d="M10 21h4"/>',share:'<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 12v8h14v-8"/>',hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',sl:'<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',plus:'<path d="M12 5v14M5 12h14"/>',dots:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',chev:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',check:'<path d="m5 12.5 4.5 4.5L19 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',bank:'<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',scale:'<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',file:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.1"/>',disc:'<path d="M5 6c2-1 4-1.5 7-1.5S17 5 19 6c1.5 3 2 6 2 9-2 1.5-4 2-5.500 2l-1-2c-1 .3-2 .3-3 0l-1 2C8 17 6 16.500 3 15c0-3 .5-6 2-9z"/><circle cx="9" cy="11.500" r="1"/><circle cx="15" cy="11.500" r="1"/>',out:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',rocket:'<path d="M5 15c-1 1-1.500 4-1.500 4s3-.5 4-1.500M14 4c4 0 6 2 6 2s0 4-3 8l-4 3-4-4 3-4c1-1.500 1.500-3 2-5z"/><circle cx="15" cy="9" r="1.200"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',send:'<path d="M21 3 3 10l7 3 3 7z"/><path d="m10 13 11-10"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',wallet:'<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z"/><path d="M4 7l12-3v3M16 14h2"/>',card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',filt:'<path d="M4 7h16M7 12h10M10 17h4"/>',gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v7h14v-7M12 8v12M12 8c-2-4-6-3-5 0 .5 1.500 3 1 5 0zM12 8c2-4 6-3 5 0-.5 1.500-3 1-5 0z"/>',pin:'<path d="m15 4 5 5-3 1-3 3 .5 4-1.500 1.500L8 13l-4 4M9 8l3-3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',swap:'<path d="M7 7h13l-3-3M17 17H4l3 3"/>',sort:'<path d="M8 5v14M5 16l3 3 3-3M16 19V5M13 8l3-3 3 3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',doc:'<path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'};
const I=(n,s=20)=>`<svg class="i" viewBox="0 0 24 24" style="width:${s}px;height:${s}px">${P[n]||''}</svg>`;
/* ---------- tokens ---------- */
const DB={};const ALL=[];
const COL={BTC:'#f7931a',ETH:'#5c6bc0',XRP:'#2b2f3a',BNB:'#f0b90b',HYPE:'#1fd1b0',SOL:'#7a4df0',TRX:'#e2352c',WLFI:'#8a6d2b',ZEC:'#f4b728',LINK:'#2a5ada',ANT:'#d8c7b2',NVDA:'#76b900'};
const DEAD=new Set(['peldier','EvilGPT','COGE','Bubbles','HOLDFAST','TURF','Autopilot','CET','Lily','BREAKER','Clout','SHIELD']);
function addT(id,name,price,mc,chg,o={}){const t={id,sym:o.sym||id,name,p:price,p0:price,mc:num(mc),mc0:num(mc),chg,base:price/(1+chg/100),vol:o.vol?num(o.vol):num(mc)*.07,kind:'token',age:o.age,bond:o.bond,col:o.col||COL[id],vf:o.vf,vola:o.vola||.0045,h:[]};t.dead=!!(o.dead||DEAD.has(id)||t.mc<5000);if(t.dead)t.vola=0;DB[id]=t;ALL.push(t)}
function addP(sym,lev,price,vol,chg){const id='p:'+sym;const t={id,sym,name:sym,p:price,p0:price,mc:0,mc0:0,chg,base:price/(1+chg/100),vol:num(vol),kind:'perp',lev,col:COL[sym],vola:.0009,h:[]};DB[id]=t;ALL.push(t)}
[
['BTC','Bitcoin',57651.63,'1.14T',-4.28,{vf:1,vola:.0006}],['ANT','Anthropic Index',75.32,'985.9B',-5.12,{vf:1,vola:.0007}],['ETH','Ethereum',1616.75,'195B',-4.13,{vf:1,vola:.0007}],['XRP','XRP',.892,'89.1B',-3.36,{vf:1,vola:.0007}],['BNB','BNB',528.38,'72.0B',-3.65,{vf:1,vola:.0007}],['HYPE','Hyperliquid',56.41,'53.8B',-9.88,{vf:1,vola:.001}],['SOL','Solana',66.13,'39.7B',-4.85,{vf:1,vola:.0008}],['TRX','TRON',.318,'30.1B',-.11,{vf:1,vola:.0006}],['WLFI','World Liberty',.113,'11.2B',1.36,{vf:1,vola:.001}],['ZEC','Zcash',676.11,'11.0B',-5.73,{vf:1,vola:.001}],['LINK','Chainlink',8.5,'5.0B',-3,{vf:1,vola:.0008}],
['BASKET','Basket',.00111,'1.09M',11564.31],['GTA6','GTA6',.00113,'1.11M',39.71],['Rings','Rings',.0018,'1.73M',-14.5],['ANSEM','ANSEM',.0188,'18.7M',-7.18],['Huss','Huss',.00064,'610.6K',25.05],['ANT2','ANT meme',.00046,'459.7K',-17.11,{sym:'ANT'}],['GANG','GANG',.00129,'1.29M',-20.84],['SI','SI',.00463,'4.60M',-19.5],['shiit','shiit',.000598,'581.4K',-9.8],['DCTY','DCTY',.00095,'898.1K',-20.91],['NIO','NIO',.00153,'1.45M',2.44],['KNTO','KNTO',.0152,'15.2M',-6.2],
['CATE','CATE',.016,'15.4M',-6.03,{vf:1}],['STONK','STONK',.0278,'21.4M',-14.64,{vf:1}],['AI','AI',.014,'13.8M',-15.42,{vf:1}],['PONS','PONS',.081,'80.9M',-9.23,{vf:1}],['MASK','MASK',.0137,'12.9M',.91,{vf:1}],['ZCAT','ZCAT',.0131,'12.6M',-5.08,{vf:1}],['USELESS','USELESS',.0631,'63.0M',-10.83,{vf:1}],['MARSCOIN','MARSCOIN',.0254,'25.3M',-6.16,{vf:1}],['SI2','SI classic',.00464,'4.61M',-25.75,{sym:'SI'}],['CLAUDIA','CLAUDIA',.00733,'6.93M',-13.52,{vf:1}],['CARDS','CARDS',.0146,'37.5M',-9.84,{vf:1}],
['BILLI','BILLI',.0000441,'44.1K',10.21,{age:'10m',vol:'82.9K'}],['MEME','MEME',.0000309,'30.9K',2337.57,{age:'1h',vol:'422.5K'}],['JOE','JOE',.0000387,'38.7K',1086.34,{age:'1h',vol:'269.5K'}],['BOOSTER','BOOSTER',.000130,'130.5K',1298.82,{age:'1h',vol:'1.2M'}],['pipi','pipi',.000695,'694.9K',211.39,{age:'2h',vol:'109K'}],['OUROBOROS','OUROBOROS',.000032,'32.0K',3807.07,{age:'2h',vol:'182.1K'}],['Helipad','Helipad',.0000397,'39.7K',1418.2,{age:'5h',vol:'604.8K'}],['SPCXC','SPCXC',.0000465,'46.5K',1237.12,{age:'23h',vol:'81.9K'}],['JaoJiu','JaoJiu',.0001,'100K',4243.81,{age:'8h',vol:'1.6M'}],['莫达','莫达',.00025,'249.7K',9049.48,{age:'11h',vol:'2.4M'}],['PERRO','PERRO',.000224,'223.7K',12954.34,{age:'13h',vol:'2.5M'}],['TELEFROID','TELEFROID',.0000639,'63.9K',900,{age:'17h',vol:'1.1M'}],
['VEXDIAL','VEXDIAL',.0000206,'20.6K',0,{age:'1d',bond:94}],['PnL','PnL',.0000179,'17.9K',0,{age:'6m',bond:91}],['MOOT','MOOT',.0000171,'17.1K',0,{age:'1d',bond:90}],['Legatum','Legatum',.0000151,'15.1K',0,{age:'10h',bond:86}],['MIS','MIS',.0000133,'13.3K',0,{age:'22h',bond:84}],['bon','bon',.0000131,'13.1K',0,{age:'3h',bond:84}],['CursedBob','CursedBob',.0000129,'12.9K',0,{age:'3h',bond:84}],['xmascoin','xmascoin',.0000127,'12.7K',0,{age:'1d',bond:83}],['青鬼','青鬼',.0000127,'12.7K',0,{age:'14h',bond:83}],['SHEEPCOIN','SHEEPCOIN',.0000126,'12.6K',0,{age:'5h',bond:83}],['INUF','INUF',.0000105,'10.5K',0,{age:'1h',bond:78}],['FRANK','FRANK',.0000106,'10.6K',0,{age:'18m',bond:78}],
['BONER','BONER',.00316,'3.15M',24.61],['UwU','UwU',.00227,'2.27M',23.68],['AEON','AEON',.00001751,'1.75M',21.66],['SURPLUS','SURPLUS',.000147,'14.6M',19.46],['uPEG','uPEG',55.01,'550.1K',19.13],['OPG','OPG',.016,'160.4M',17.2],['VINE','VINE',.00896,'8.95M',11.09],['LMTS','LMTS',.0184,'18.3M',10.35],['MAX','MAX',.00107,'1.06M',8.69],['BP','BP',.0033,'3.3M',7.1],
['MET','MET',.201,'201M',-5.78,{vf:1}],['DRV','DRV',.322,'483M',-.64,{vf:1}],['RAY','Raydium',1.17,'649.7M',-7.2,{vf:1}],['JUP','Jupiter',.211,'1.45B',-6.36,{vf:1}],['ASTER','ASTER',.476,'3.72B',-4.27,{vf:1}],['MON','MON',.00981,'987.9M',-5.86,{vf:1}],
['FLOAT','FLOAT',.00266,'2.23M',-16.58],['ALLINU','ALLINU',.00081,'802.4K',-6.97],['peldier','pepe soldier',.000001666,'1.56K',-32.5,{sym:'peldier'}],['SHIELD','SHIELD',.00000014,'14.2K',-5.89],['ADYTUM','ADYTUM',.00000019,'19.0K',4.85],['OREY','OREY',.00000017,'16.7K',18.47],['EMBER','EMBER',.000389,'375.9K',-8.33],['HOLDFAST','HOLDFAST',.0000005147,'4.84K',-6.61],['TURF','TURF',.000000251,'2.50K',-4.07],['Autopilot','Autopilot',.0000003254,'3.25K',-.44],['CET','CET',.0000002339,'2.33K',-13.32],['Lily','Lily',.0000002585,'2.48K',-2.76],['BREAKER','BREAKER',.0000006821,'6.72K',-1.54],['Clout','Clout',.0000002046,'2.0K',-3.1],['MICRODUCK','MICRODUCK',.0031,'3.12M',4.2],['PUMP','PUMP',.0021,'1.89B',-2.2],
['EvilGPT','EvilGPT',.0000013245,'1.25K',-40.4],['COGE','COGE',.0000022,'2.1K',-26.33],['CARDIFIER','CARDIFIER',.0006,'600K',2.2],['Bubbles','Bubbles',.000002,'1.9K',-14.57],['cat3','cat3',.0002,'349K',15.01],['OTC','OTC',.0012,'1.2M',55.07]
].forEach(r=>{const o=r[5]||{};if(DB[r[0]])return;addT(r[0],r[1],r[2],r[3],r[4],o)});
[['BTC',40,57433,'3.1B',-4.97],['ETH',25,1614,'718.3M',-4.75],['ANT',10,75.004,'614.1M',-6.9],['XYZ100',30,25039,'544.3M',-4.82],['SKHYNIX',10,719.33,'481M',-13.03],['HYPE',10,56.338,'470.7M',-9.6],['NVDA',10,141.45,'379.8M',-8.72],['S&P500',50,6982.2,'352.7M',-2.93],['SOXL',10,25.36,'334.8M',-28.25],['SILVER',25,38.701,'245.4M',-8.59],['ZEC',10,677.75,'222.8M',-6.89],['SPCX',20,114.68,'222M',-11.44]].forEach(r=>addP(...r));
const LISTS={crypto:['BTC','ANT','ETH','XRP','BNB','HYPE','SOL','TRX','WLFI','ZEC','LINK'],trending:['BASKET','GTA6','Rings','ANSEM','Huss','ANT2','GANG','SI','shiit','DCTY','NIO','KNTO'],held:['CATE','STONK','AI','PONS','MASK','SOL','ZCAT','USELESS','MARSCOIN','SI2','CLAUDIA','CARDS'],grad:['BILLI','MEME','JOE','BOOSTER','pipi','OUROBOROS','Helipad','SPCXC','JaoJiu','莫达','PERRO','TELEFROID'],bond:['VEXDIAL','PnL','MOOT','Legatum','MIS','bon','CursedBob','xmascoin','青鬼','SHEEPCOIN','INUF','FRANK'],gain:['BONER','UwU','AEON','SURPLUS','uPEG','GTA6','OPG','VINE','LMTS','MAX','ZCAT','BP'],comm:['SOL','PONS','MET','DRV','RAY','CARDS','JUP','ASTER','MON','STONK','CLAUDIA']};
const CHIPS=[['crypto','Crypto'],['trending','Trending'],['held','Most held'],['grad','Graduated'],['bond','Bonding'],['gain','Gainers'],['comm','Community']];
function seedHist(t){const r=rng(hash(t.id));const a=[];let p=t.p;const v=t.vola*3;for(let i=0;i<90;i++){a.unshift(p);p=p/(1+(r()-.5)*2*v+(t.chg>0?-.0004:.0004))}t.h=a}
const MKT='apex-demo-mkt-v1';
(()=>{let m;try{m=JSON.parse(localStorage.getItem(MKT))}catch(e){}if(!m)return;for(const t of ALL){const v=m[t.id];if(t.dead||!v||!(v[0]>0&&isFinite(v[0]))||!(v[1]>0&&isFinite(v[1])))continue;t.p=v[0];t.base=v[1];if(t.kind==='token')t.mc=t.mc0*(t.p/t.p0);t.chg=(t.p/t.base-1)*100}})();
let wiping=false;
const saveMkt=()=>{if(wiping)return;try{localStorage.setItem(MKT,JSON.stringify(Object.fromEntries(ALL.filter(t=>!t.dead).map(t=>[t.id,[t.p,t.base]]))))}catch(e){}};
window.addEventListener('pagehide',saveMkt);
ALL.forEach(seedHist);
/* ---------- traders ---------- */
const TN=['YetzerHaraTrap','0xForgivable','Aurelius','Killer','kv4rl','ColossalResurrection','leo','thinvalue','0xFalcs','Visi235','TightHarshYak','ProdigyNelson','lyleprat','IceSlayerMan','OmakaseOnly','econoar','moom123','jaqs','stashersaber','BIGWILL52','magif','malloc_eth','prevaile','VIBritania','babatooonde','tjr','PoorGoat_','s0m3','MambaKing245','end837','NFThashler','Fytcho Trades','TEEK420','Spacetime','Dazzle Novak','curb','pd','macfeurson','Pocket Change','derek.eth','The Night Owl','Bug','Marvolo','HugeWIN','SpicyRipeClam','gatsby','DopamineFeenFr1','lordarbiter','Lingönberry Capital','Binkieee','Jols','TheSOLstice','Salem','cosby','Qwerty','Lasercat397','Wood','dryflip'];
const tAv=(n,s=36)=>{if(n===S.user.username&&!TR[n])return `<span class="av" style="width:${s}px;height:${s}px;background:#171724"><img src="${esc(S.user.avatar||IMG.AVATAR)}" alt=""></span>`;
return `<span class="av" style="width:${s}px;height:${s}px;background:${hue(n)};font-size:${s*.38}px">${esc([...n.replace(/^[@0]x?/,'')][0]||'?').toUpperCase()}</span>`};
const TR={};TN.forEach(n=>{const r=rng(hash(n));TR[n]={name:n,followers:Math.floor(200+r()*r()*90000),pnl:Math.floor(r()*60000)+500,win:Math.floor(40+r()*35)}});
/* ---------- state ---------- */
const KEY='apex-demo-v1';
const folN=n=>S&&n===S.user.username?S.followers:(TR[n]?TR[n].followers:trData(n).followers)+(S.follows.includes(n)?1:0);
const seed=()=>({loggedIn:true,user:{username:'Zyvengm',name:'Zyvengm',bio:'new trader',email:'demo@example.com',x:'Zyvengm',referrer:'dryflip',avatar:null,banner:null},cash:{tokens:0,perps:0},base24:.13,
pos:[{uid:'s1',kind:'token',id:'peldier',qty:86200,invested:8.87,entryMC:95700,open:true,ts:Date.now()-2.5e9},{uid:'s2',kind:'token',id:'EvilGPT',qty:45300,invested:.1007,entryMC:2100,open:true,ts:Date.now()-2.5e9}],
closed:[['SOL',-.00,-.01,'7 Nov, 01:40'],['COGE',-.54,-26.33,'6 Nov, 05:13'],['CARDIFIER',.05,2.2,'6 Nov, 05:06'],['Bubbles',-.71,-14.57,'6 Nov, 04:58'],['SOL',-.00,-.12,'29 Okt, 23:02'],['cat3',1.21,15.01,'29 Okt, 15:17'],['OTC',2.97,55.07,'29 Okt, 14:56']].map((r,i)=>({uid:'c'+i,id:r[0],kind:'token',pnl:r[1],pct:r[2],lbl:r[3]})),
act:[{type:'Buy',id:'peldier',amt:8.87,qty:86200,at:95700,ak:'mc',lbl:'29 Okt, 16.51'},{type:'Sell',id:'cat3',amt:9.25,at:34900,ak:'mc',lbl:'Oct 29'},{type:'Buy',id:'cat3',amt:8.21,at:29900,ak:'mc',lbl:'Oct 29'},{type:'Sell',id:'OTC',amt:2.97,at:1200000,ak:'mc',lbl:'Oct 29'}],
xfer:[],thesis:{peldier:[{txt:'damn this rug.',ts:Date.now()-2.1e9,lbl:'Nov 1',mc:2150,likes:1,views:2,liked:false}]},follows:[],followers:1,watch:[],
recents:[['token','FLOAT'],['token','ALLINU'],['token','peldier'],['token','SHIELD'],['token','ADYTUM'],['token','OREY'],['perp','p:BTC'],['token','DCTY'],['token','EMBER'],['trader','babatooonde'],['trader','tjr'],['trader','PoorGoat_'],['trader','s0m3'],['trader','MambaKing245']],
st:{hideSmall:false,haptics:true,flip:false,lock:false,mfa:false,passkey:false,sysText:false},
nt:{enable:true,asset:'All',price:true,pause:false,tokMin:1000,perpMin:50000,trending:true,top:true,ann:true,fol:true,ref:true},
qt:{buy:[2.17,4.27,1],sell:[25,50,100],auto:false,slip:15},lang:'system',notifs:[{t:'dryflip started following you',ts:Date.now()-3e6,u:1},{t:'Trending: GTA6 is being traded by 12 users',ts:Date.now()-9e6,u:1},{t:BRAND+' v1.106 is live: faster charts and new leaderboards',ts:Date.now()-5e7,u:0}],taxEmail:''});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=Object.assign(seed(),S||{});
S.thesis=S.thesis||{};S.qt=S.qt||{buy:[1,5,25],sell:[25,50,100],auto:false,slip:15};S.pos.forEach(p=>{if(p.kind==='token'&&!p.entryMC)p.entryMC=p.id==='peldier'?95700:p.id==='EvilGPT'?2100:(DB[p.id]?DB[p.id].mc*p.invested/Math.max(p.qty*DB[p.id].p,1e-9):1)});
let saveT;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{const c={...S,user:{...S.user}};localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}saveMkt()},100)};
for(const k of ['tokens','perps'])if(!Number.isFinite(S.cash?.[k])){S.cash=S.cash||{};S.cash[k]=0}
S.xfer=S.xfer.filter(x=>Number.isFinite(x.amt));
const uid=()=>Math.random().toString(36).slice(2,9);
const UI={hTab:'tokens',hChip:'crypto',hSort:'default',sTab:'all',sq:'',fFol:false,fHidden:['Liquidated'],lbTab:'traders',lbR:'24h',pRange:'24h',pState:'open',pFilter:'all',pSort:'recent',pShowHidden:false,pQ:'',pSearch:false,rwR:'7d',rwH:'earn',recap:false,tr:null,openFaq:-1};
/* ---------- trading core ---------- */
const val=p=>{const t=DB[p.id];if(p.kind==='token')return p.qty*t.p;const d=p.side==='long'?1:-1;return Math.max(0,p.margin*(1+p.lev*d*(t.p/p.entry-1)))};
/* simulation parameters */
const SPOT_FEE=.005,PERP_FEE=.0005;
const depth=t=>Math.max(t.mc0*.05,2000)*Math.sqrt(t.p/t.p0);
const maxSlip=()=>(S.qt.auto?15:S.qt.slip)/100;
const quoteBuy=(t,amt)=>{const fee=amt*SPOT_FEE,net=amt-fee,impact=net/depth(t);return {fee,impact,px:t.p*(1+impact),qty:net/(t.p*(1+impact)),move:(1+impact)**2}};
const quoteSell=(t,qty)=>{const x=depth(t),gross=qty*t.p,out=x*gross/(x+gross),fee=out*SPOT_FEE;return {fee,impact:gross/(x+gross),out:out-fee,move:(x/(x+gross))**2}};
function movePrice(t,f){if(t.dead)return;t.p=Math.max(t.p*f,1e-12);t.mc=t.mc0*(t.p/t.p0);t.chg=(t.p/t.base-1)*100}
const mmr=t=>1/(2*t.lev);
const liqPx=(entry,lev,side,t)=>{const d=side==='long'?1:-1;return entry*(lev-d)/(lev*(1-d*mmr(t)))};
const isLiq=p=>{const t=DB[p.id],d=p.side==='long'?1:-1;return d*(t.p-liqPx(p.entry,p.lev,p.side,t))<=0};
const cost=p=>p.kind==='token'?p.invested:p.margin;
const openPos=()=>S.pos.filter(p=>p.open);
const total=()=>S.cash.tokens+S.cash.perps+openPos().reduce((a,p)=>a+val(p),0);
const netDep=()=>S.xfer.reduce((a,x)=>a+(['Deposit','Withdraw','Send'].includes(x.type)?x.amt:0),0);
const equity=()=>total()-netDep();
if(!Array.isArray(S.eq)||!S.eq.length)S.eq=[[Date.now(),Number.isFinite(S.base24)?S.base24:0]];
const ref24=()=>{const cut=Date.now()-864e5;let r=S.eq[0];for(const e of S.eq){if(e[0]>cut)break;r=e}return r[1]};
function recordEquity(){const now=Date.now();if(now-S.eq[S.eq.length-1][0]<3e5)return;S.eq.push([now,equity()]);while(S.eq.length>1&&S.eq[1][0]<=now-864e5)S.eq.shift();save()}
const d24=()=>equity()-ref24();
const buzz=()=>{if(S.st.haptics&&navigator.vibrate)try{navigator.vibrate(8)}catch(e){}};
function toast(m,err){const e=document.createElement('div');e.className='toast'+(err?' err':'');e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
function logFeed(item){FEED.unshift({...item,tr:S.user.username,ts:Date.now(),me:1});if(FEED.length>80)FEED.pop()}
function buyToken(id,amt){const t=DB[id];if(!(amt>0&&isFinite(amt)))return 'Enter a valid amount.';if(amt>S.cash.tokens+1e-9)return 'Not enough cash. Deposit first.';if(t.dead)return 'Buying is disabled: token rugged.';const k=quoteBuy(t,amt);if(k.impact>maxSlip())return `Price impact ${(k.impact*100).toFixed(1)}% is above your slippage limit.`;S.cash.tokens-=amt;const mcAt=t.mc*k.px/t.p;let p=S.pos.find(x=>x.open&&x.kind==='token'&&x.id===id);if(p){p.entryMC=((p.entryMC||mcAt)*p.invested+mcAt*amt)/(p.invested+amt);p.qty+=k.qty;p.invested+=amt}else S.pos.push({uid:uid(),kind:'token',id,qty:k.qty,invested:amt,entryMC:mcAt,open:true,ts:Date.now()});S.act.unshift({type:'Buy',id,amt,qty:k.qty,at:mcAt,ak:'mc',ts:Date.now()});logFeed({type:'Buy',id,amt,at:mcAt,ak:'mc'});noteTx(id,true,amt);movePrice(t,k.move);save();return ''}
function sellToken(id,frac){const t=DB[id];const p=S.pos.find(x=>x.open&&x.kind==='token'&&x.id===id);if(!p)return 'No position.';const q=p.qty*frac,k=quoteSell(t,q);if(k.impact>maxSlip())return `Price impact ${(k.impact*100).toFixed(1)}% is above your slippage limit.`;const v=k.out,c=p.invested*frac,mcAt=t.mc;S.cash.tokens+=v;S.act.unshift({type:'Sell',id,amt:v,qty:q,at:mcAt,ak:'mc',ts:Date.now()});logFeed({type:frac>=.999?'Sell':'Reduced',id,amt:v,at:mcAt,ak:'mc'});noteTx(id,false,v);p.qty-=q;p.invested-=c;p.real=(p.real||0)+(v-c);p.sold=(p.sold||0)+c;folOnRealized(v-c,c);if(frac>=.999){p.open=false;S.closed.unshift({uid:uid(),id,kind:'token',pnl:p.real,pct:p.real/(p.sold||1)*100,ts:Date.now()})}movePrice(t,k.move);save();return ''}
function openPerp(id,side,lev,margin){const t=DB[id];if(!(margin>0&&isFinite(margin)))return 'Enter margin.';const fee=margin*lev*PERP_FEE;if(margin+fee>S.cash.perps+1e-9)return 'Not enough perps cash. Use Transfer cash or Deposit.';S.cash.perps-=margin+fee;S.pos.push({uid:uid(),kind:'perp',id,side,lev,margin,fee,entry:t.p,open:true,ts:Date.now()});S.act.unshift({type:'Opened',id,amt:margin*lev,at:t.p,ak:'px',lev,side,ts:Date.now()});logFeed({type:'Opened',id,amt:margin*lev,at:t.p,ak:'px',lev,side});save();return ''}
function closePos(uidv,why){const p=S.pos.find(x=>x.uid===uidv&&x.open);if(!p)return;const t=DB[p.id],perp=p.kind==='perp',liq=why==='Liquidated';const v=liq?0:perp?Math.max(0,val(p)-p.margin*p.lev*(t.p/p.entry)*PERP_FEE):val(p),c=cost(p);S.cash[perp?'perps':'tokens']+=v;p.open=false;const pnl=v-c-(p.fee||0),type=liq?'Liquidated':'Closed';S.closed.unshift({uid:uid(),id:p.id,kind:p.kind,side:p.side,lev:p.lev,pnl,pct:pnl/c*100,ts:Date.now()});folOnRealized(pnl,c);S.act.unshift({type,id:p.id,amt:v,at:perp?t.p:t.mc,ak:perp?'px':'mc',lev:p.lev,side:p.side,ts:Date.now()});logFeed({type,id:p.id,amt:v,at:t.p,ak:'px',lev:p.lev,side:p.side,pnl,pct:pnl/c*100});save()}
/* ---------- i18n ---------- */
const TX={en:{home:'Home',search:'Search',feed:'Feed',lb:'Leaderboard',profile:'Profile',settings:'Settings',acct:'Profile and Account',appear:'Appearance and Haptics',lang:'Language',notif:'Notifications',sec:'Security',dep:'Deposit and Withdraw',legal:'Legal and Privacy',tax:'Taxes',help:'Help and Support',logout:'Logout',deposit:'Deposit'},de:{home:'Start',search:'Suche',feed:'Feed',lb:'Rangliste',profile:'Profil',settings:'Einstellungen',acct:'Profil und Konto',appear:'Darstellung und Haptik',lang:'Sprache',notif:'Benachrichtigungen',sec:'Sicherheit',dep:'Einzahlen und Auszahlen',legal:'Recht und Datenschutz',tax:'Steuern',help:'Hilfe und Support',logout:'Abmelden',deposit:'Einzahlen'},es:{home:'Inicio',search:'Buscar',feed:'Feed',lb:'Clasificación',profile:'Perfil',settings:'Ajustes',acct:'Perfil y cuenta',appear:'Apariencia y háptica',lang:'Idioma',notif:'Notificaciones',sec:'Seguridad',dep:'Depositar y retirar',legal:'Legal y privacidad',tax:'Impuestos',help:'Ayuda y soporte',logout:'Cerrar sesión',deposit:'Depositar'},fr:{home:'Accueil',search:'Recherche',feed:'Fil',lb:'Classement',profile:'Profil',settings:'Réglages',acct:'Profil et compte',appear:'Apparence et haptique',lang:'Langue',notif:'Notifications',sec:'Sécurité',dep:'Dépôt et retrait',legal:'Légal et confidentialité',tax:'Impôts',help:'Aide et support',logout:'Déconnexion',deposit:'Déposer'},zh:{home:'首页',search:'搜索',feed:'动态',lb:'排行榜',profile:'我的',settings:'设置',acct:'个人资料与账户',appear:'外观与触感',lang:'语言',notif:'通知',sec:'安全',dep:'充值与提现',legal:'法律与隐私',tax:'税务',help:'帮助与支持',logout:'退出登录',deposit:'充值'},ja:{home:'ホーム',search:'検索',feed:'フィード',lb:'ランキング',profile:'プロフィール',settings:'設定',acct:'プロフィールとアカウント',appear:'外観と触覚',lang:'言語',notif:'通知',sec:'セキュリティ',dep:'入金と出金',legal:'法務とプライバシー',tax:'税金',help:'ヘルプとサポート',logout:'ログアウト',deposit:'入金'},pt:{home:'Início',search:'Buscar',feed:'Feed',lb:'Ranking',profile:'Perfil',settings:'Configurações',acct:'Perfil e conta',appear:'Aparência e háptico',lang:'Idioma',notif:'Notificações',sec:'Segurança',dep:'Depositar e sacar',legal:'Jurídico e privacidade',tax:'Impostos',help:'Ajuda e suporte',logout:'Sair',deposit:'Depositar'}};
const LANGS=[['system','System','Uses your device language (English)'],['en','English'],['de','Deutsch'],['es','Español'],['fr','Français'],['zh','中文'],['ja','日本語'],['pt','Português (Brasil)']];
const t_=k=>{const l=S.lang==='system'?'en':S.lang;return (TX[l]||TX.en)[k]||TX.en[k]||k};
/* ---------- ui helpers ---------- */
function ico(idOrT,s=40,badge){const t=typeof idOrT==='string'?(DB[idOrT]||{sym:idOrT,id:idOrT}):idOrT;const sym=t.sym||t.id;const c=t.col||hue(sym);const txt=[...String(sym).replace(/^p:/,'')].slice(0,/[\u3000-\u9fff]/.test(sym)?1:2).join('');const vb=(badge??t.vf)?'<i class="vb"></i>':'';const ci=IMG.COINS&&IMG.COINS[String(t.id||'').replace(/^p:/,'')];if(ci)return `<span class="ico" style="--s:${s}px;background:#000"><img src="${ci}" alt="${esc(sym)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block">${vb}</span>`;
return `<span class="ico" style="--s:${s}px;background:${c}">${esc(txt)}${vb}</span>`}
const sw=(k,on)=>`<button class="sw ${on?'on':''}" data-act="tog" data-k="${k}" aria-pressed="${!!on}"></button>`;
const chipT=(ty,x)=>`<span class="tp ${ty}">${ty}</span>`;
const levChip=(side,lev)=>`<span class="tp ${side}">${lev}x ${side==='long'?'Long':'Short'}</span>`;
function emptyBox(msg,extra=''){return `<div class="empty"><img src="${IMG.LOGO}" alt="">${msg}${extra}</div>`}
function getPath(o,k){return k.split('.').reduce((a,c)=>a?.[c],o)}
function setPath(o,k,v){const a=k.split('.');const l=a.pop();getPath(o,a.join('.')||'x')||0;a.reduce((x,c)=>x[c],o)[l]=v}
/* ---------- sheets ---------- */
function sheet(h){let ov=$('#ov');if(!ov){ov=document.createElement('div');ov.id='ov';ov.className='ov';ov.innerHTML='<div class="sheet"><i class="grab"></i><div id="sb"></div></div>';document.body.appendChild(ov);ov.addEventListener('mousedown',e=>{if(e.target===ov)closeSheet()})}$('#sb').innerHTML=h;$('.sheet',ov).classList.remove('full');$('.sheet',ov).scrollTop=0}
function closeSheet(){$('#ov')?.remove();UI.tr=null}
/* ---------- pages ---------- */
function tokRow(t,mode){const c=t.chg>=0?'up':'dn';let r;
if(mode==='bond')r=`<div class="px" data-mc="${esc(t.id)}">$${abbr(t.mc)} MC</div><div class="bond"><i style="width:${t.bond*.4}px"></i>${t.bond}%</div>`;
else if(mode==='grad')r=`<div class="px" data-mc="${esc(t.id)}">$${abbr(t.mc)} MC</div><div class="ch ${c}" data-c="${esc(t.id)}">${pct(t.chg)}</div>`;
else r=`<div class="px" data-p="${esc(t.id)}">${fmtP(t.p)}</div><div class="ch ${c}" data-c="${esc(t.id)}">${pct(t.chg)}</div>`;
const sub=mode==='grad'||mode==='bond'?`$${abbr(t.vol)} Vol`:t.kind==='perp'?`$${abbr(t.vol)} Vol`:`<span data-mc="${esc(t.id)}">$${abbr(t.mc)} MC</span>`;
const nm=esc(t.sym)+(t.age&&mode?` <span class="age">✓ ${t.age}</span>`:'')+(t.kind==='perp'?`<span class="tag">${t.lev}x</span>`:'')+(t.dead?' <span class="tp Sell" style="font-size:9px">RUG</span>':'');
return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,40)}<div class="mid"><div class="nm">${nm}</div><div class="sub">${sub}</div></div><div class="rt">${r}</div></div>`}
const TOPT=[['YetzerHaraTrap',142639.02],['0xForgivable',69206.38],['Aurelius',59014.06],['Killer',48220.11],['kv4rl',41871.5]];
function pgHome(){const tab=UI.hTab,chip=UI.hChip;
let list='';
if(tab==='tokens'){const ids=[...LISTS[chip]].sort((a,b)=>{const A=DB[a],B=DB[b];if(UI.hSort==='gainers')return B.chg-A.chg;if(UI.hSort==='losers')return A.chg-B.chg;if(UI.hSort==='volume')return B.vol-A.vol;if(UI.hSort==='marketcap')return B.mc-A.mc;return 0});list=(chip==='crypto'?`<div class="banner">${I('bolt',16)}<span><b>Lowest fees</b> on blue chip tokens, anywhere.</span></div>`:chip==='comm'?`<div class="banner">${I('info',16)}<span><b style="color:#fff">Tokens with identified teams</b><br>Each of these tokens has a verified team wallet.</span></div>`:'')+ids.map(id=>tokRow(DB[id],chip==='grad'?'grad':chip==='bond'?'bond':'')).join('')}
else if(tab==='perps')list=ALL.filter(t=>t.kind==='perp').map(t=>tokRow(t)).join('');
else list=S.watch.length?S.watch.map(id=>tokRow(DB[id])).join(''):emptyBox('Your watchlist is empty.<br>Open any token and tap the star to add it.');
return `<div class="page"><div class="topbar"><img class="lg" src="${IMG.LOGO}" alt="${BRAND}"><button class="ibtn" data-act="bell" aria-label="Notifications">${I('bell',22)}${S.notifs.some(n=>n.u)?`<span class="dot">${S.notifs.filter(n=>n.u).length}</span>`:''}</button></div>
<div class="bal"><div><div class="big" data-total>${money(total())}</div><div class="d24" data-d24></div></div><button class="btn pri" data-act="deposit">${t_('deposit')}</button></div>
<div class="sec">${I('pin',15)} Weekly Top Trades</div><div class="hs">${TOPT.map(([n,v])=>`<div class="wcard" data-act="trader" data-h="${esc(n)}"><div class="n">${tAv(n,18)}${esc(n)}</div><div class="p">${ico(pick(['SOL','NVDA','STONK']),20)}+$${nf(v)}</div></div>`).join('')}</div>
<div class="tabs"><button class="${tab==='watch'?'on':''}" data-act="hTab" data-v="watch">★ Watchlist</button><button class="${tab==='tokens'?'on':''}" data-act="hTab" data-v="tokens">Tokens</button><button class="${tab==='perps'?'on':''}" data-act="hTab" data-v="perps">Perps<span class="tag">New</span></button></div>
${tab==='tokens'?`<div class="chips"><button class="chip ic" data-act="hFilter" aria-label="Sort markets">${I('filt',16)}</button>${CHIPS.map(([k,l])=>`<button class="chip ${chip===k?'on':''}" data-act="hChip" data-v="${k}">${l}</button>`).join('')}</div>`:'<div style="height:8px"></div>'}
<div class="list">${list}</div></div>`}
P.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';P.bolt='<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>';
/* search */
function searchResults(){const q=UI.sq.trim().toLowerCase(),tab=UI.sTab;let h='';
const tok=t=>`<div class="row" data-act="sres" data-k="${t.kind}" data-id="${esc(t.id)}">${ico(t,40)}<div class="mid"><div class="nm">${esc(t.sym)}${t.kind==='perp'?`<span class="tag">${t.lev}x</span>`:''}${t.kind==='token'&&q?'':''}</div><div class="sub">${t.kind==='perp'?'$'+abbr(t.vol)+' Vol':`<span data-mc="${esc(t.id)}">$${abbr(t.mc)} MC</span>`}</div></div><div class="rt"><div class="px" data-p="${esc(t.id)}">${fmtP(t.p)}</div><div class="ch ${t.chg>=0?'up':'dn'}" data-c="${esc(t.id)}">${pct(t.chg)}</div></div>${q?'':`<button class="xb" data-act="rmRec" data-k="${t.kind}" data-id="${esc(t.id)}" aria-label="Remove">${I('x',14)}</button>`}</div>`;
const trd=n=>`<div class="row" data-act="sres" data-k="trader" data-id="${esc(n)}">${tAv(n,40)}<div class="mid"><div class="nm">${esc(n)}</div><div class="sub">@${esc(n.replace(/\s/g,''))} · <span data-fc="${esc(n)}">${nf(folN(n),0)}</span> followers</div></div><div class="rt"><div class="px up">+$${nf(traderPnl(n,'24h'))}</div></div>${q?'':`<button class="xb" data-act="rmRec" data-k="trader" data-id="${esc(n)}">${I('x',14)}</button>`}</div>`;
const clan=n=>`<div class="row" data-act="sres" data-k="clan" data-id="${esc(n.n)}">${ico(n.n,40,0)}<div class="mid"><div class="nm">${esc(n.n)}</div><div class="sub">${n.m} members</div></div><div class="rt"><div class="px up">+$${nf(n.p)}</div></div></div>`;
if(q){const tk=ALL.filter(t=>t.kind==='token'&&(t.sym+t.name+t.id).toLowerCase().includes(q)).slice(0,12),pp=ALL.filter(t=>t.kind==='perp'&&(t.sym).toLowerCase().includes(q)),tr=TN.filter(n=>n.toLowerCase().includes(q)).slice(0,10),cl=CLANS.filter(c=>c.n.toLowerCase().includes(q));
if(tab==='all'||tab==='tokens')h+=tk.map(tok).join('');if(tab==='all'||tab==='perps')h+=pp.map(tok).join('');if(tab==='all'||tab==='traders')h+=tr.map(trd).join('');if(tab==='all'||tab==='clans')h+=cl.map(clan).join('');
return h?`<div class="list">${h}</div>`:emptyBox(`No results for “${esc(UI.sq)}”`)}
const rec=S.recents.filter(([k])=>tab==='all'||(tab==='tokens'&&k==='token')||(tab==='perps'&&k==='perp')||(tab==='traders'&&k==='trader')||(tab==='clans'&&k==='clan'));
if(!rec.length)return `<div class="rec"><span>Recents</span></div>`+emptyBox('No recent searches');
const trs=rec.filter(r=>r[0]==='trader');
return `<div class="rec"><span>Recents</span><button data-act="clrRec">Clear all</button></div>`+(tab==='all'&&trs.length?`<div class="hs">${trs.slice(0,5).map(([,n])=>`<div class="tcard" data-act="sres" data-k="trader" data-id="${esc(n)}">${tAv(n,44)}<b>@${esc(n)}</b><span class="mut">👤 <span data-fc="${esc(n)}">${nf(folN(n),0)}</span> · <span class="up">+$${nf(TR[n].pnl,0)}</span></span><button class="fbtn ${S.follows.includes(n)?'on':''}" data-act="follow" data-h="${esc(n)}">${S.follows.includes(n)?'Following':'Follow'}</button></div>`).join('')}</div>`:'')+`<div class="list">${rec.filter(r=>tab!=='all'||r[0]!=='trader').map(([k,id])=>k==='trader'?(TR[id]?trd(id):''):k==='clan'?'':(DB[id]?tok(DB[id]):'')).join('')}</div>`}
function pgSearch(){const tabs=[['all','All'],['tokens','Tokens'],['perps','Perps'],['traders','Traders'],['clans','Clans']];
return `<div class="page"><div class="chips" style="padding-top:18px">${tabs.map(([k,l])=>`<button class="chip ${UI.sTab===k?'on':''}" data-act="sTab" data-v="${k}">${l}</button>`).join('')}</div><div id="sres" style="min-height:60vh">${searchResults()}</div>
<div class="sbar"><div class="field"><input id="sq" placeholder="Search for anything..." value="${esc(UI.sq)}" autocomplete="off"><button data-act="paste">Paste</button></div></div></div>`}
/* feed */
const FEED=[];
function seedFeed(){const n=Date.now();[['jaqs','Closed','p:NVDA',1274.46,143.2,'px',10,'long',-1274.46,-.31,10],['jaqs','Reduced','p:NVDA',207500,143.2,'px',10,'long',0,0,15],['stashersaber','Sell','BASKET',1500,994700,'mc',0,0,0,0,45],['BIGWILL52','Buy','GTA6',1600,1140000,'mc',0,0,0,0,45],['magif','Buy','MICRODUCK',3000,3120000,'mc',0,0,0,0,50],['malloc_eth','Sell','USELESS',1600,63600000,'mc',0,0,0,0,50],['prevaile','Opened','p:HYPE',154100,56.923,'px',10,'long',0,0,55],['malloc_eth','Sell','PUMP',1800,1890000000,'mc',0,0,0,0,60],['VIBritania','Opened','p:SOL',22000,66.288,'px',10,'short',0,0,120]].forEach(r=>FEED.push({tr:r[0],type:r[1],id:r[2],amt:r[3],at:r[4],ak:r[5],lev:r[6],side:r[7],pnl:r[8],pct:r[9],ts:n-r[10]*1000}))}
function genFeed(){const tr=pick(TN.slice(17));const r=Math.random();const perp=r<.3;const t=perp?pick(ALL.filter(x=>x.kind==='perp')):pick(ALL.filter(x=>x.kind==='token'&&!x.dead));const amt=Math.exp(rnd(Math.log(500),Math.log(perp?250000:20000)));
let type=perp?pick(['Opened','Opened','Closed','Reduced','Liquidated']):pick(['Buy','Buy','Sell','Sell','Reduced']);const side=Math.random()<.65?'long':'short';const pnl=perp&&(type==='Closed'||type==='Liquidated')?(type==='Liquidated'?-amt:amt*rnd(-.1,.1)):0;
return {tr,type,id:t.id,amt,at:perp?t.p:t.mc,ak:perp?'px':'mc',lev:perp?pick([5,10,10,20,25]):0,side,pnl,pct:pnl?pnl/amt*100:0,ts:Date.now()}}
function feedItem(f,isNew){const t=DB[f.id]||{sym:f.id,id:f.id};const perp=t.kind==='perp';const atT=f.ak==='mc'?'$'+abbr(f.at)+' MC':fmtP(f.at);
const body=(f.type==='Closed'||f.type==='Liquidated')&&f.pnl?`<div class="cardx"><div style="display:flex;align-items:center;gap:10px">${ico(t,36)}<div style="flex:1"><small class="mut">${f.pnl<0?'Loss':'Profit'}</small><div style="font-weight:800">${esc(t.sym)} ${f.lev?levChip(f.side,f.lev):''}</div></div><div style="text-align:right"><b class="${f.pnl<0?'dn':'up'}" style="font-size:16px">${sgn(f.pnl)}</b><div class="ch ${f.pnl<0?'dn':'up'}" style="font-size:11px">${pct(f.pct)}</div></div></div></div>`
:`<div class="ln" data-act="token" data-id="${esc(f.id)}">${ico(t,28)}<span>${esc(t.sym)}</span>${perp&&f.lev?levChip(f.side,f.lev):''}<span>$${abbr(f.amt)} <small>at</small> ${atT}</span></div>`;
return `<div class="fi ${isNew?'new':''}">${tAv(f.tr,30)}<div class="b"><div class="top" data-act="trader" data-h="${esc(f.tr)}" style="cursor:pointer">${esc(f.tr)}${archIc(f.tr)}${f.me?'<span class="pill g">You</span>':''}${chipT(f.type)}${perp&&f.lev&&f.type!=='Closed'&&f.type!=='Liquidated'?levChip(f.side,f.lev):''}<span class="ago" data-ago="${f.ts}">${ago(f.ts)}</span></div>${body}${f.note?`<div class="mut" style="font-size:11px;margin-top:4px">${esc(f.note)}</div>`:''}</div></div>`}
function feedList(){let a=FEED.filter(f=>!UI.fHidden.includes(f.type));if(UI.fFol)a=a.filter(f=>S.follows.includes(f.tr)||f.me);
return a.length?a.slice(0,60).map((f,i)=>feedItem(f,i===0&&Date.now()-f.ts<4000)).join(''):emptyBox(UI.fFol?'Follow traders to see their trades here.':'Nothing matches your filters.',UI.fFol?`<button class="btn pri sm" data-go="leaderboard">Find traders</button>`:'')}
function pgFeed(){return `<div class="page"><div class="fh"><h2>Feed</h2><div class="tg"><button class="sw ${UI.fFol?'on':''}" style="width:42px;height:24px" data-act="fFol" aria-label="Following only"></button>Following<button class="ibtn" data-act="fFilter" aria-label="Filter">${I('filt',20)}</button></div></div>
${UI.fHidden.length?`<div style="padding:0 16px 8px"><button class="chip on" data-act="fUnhide">${UI.fHidden.length} type hidden ✕</button></div>`:''}
<div class="pin"><div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><img src="${IMG.LOGO}" style="width:22px;height:22px;border-radius:7px" alt=""><b>${BRAND.toLowerCase()}</b><span class="mut" style="font-size:12px">20h</span><span class="mut" style="margin-left:auto;font-size:12px;display:flex;gap:4px;align-items:center">${I('pin',12)} Pinned</span></div>
<div class="cardx" style="margin:0"><b>${I('doc',15)} Recap: November 25th, 2026</b><p style="margin:8px 0 6px;color:#c6c8dc;font-size:13px">• <a>$BTC</a> is back at $60,000 and continues to consolidate after a two-month downtrend${UI.recap?', with desks watching funding rates and ETF flows into year-end. Altcoins lag while meme tokens on launchpads keep rotating quickly.':'…'}</p><a data-act="recap" style="cursor:pointer;font-weight:600;font-size:13px">${UI.recap?'Show less':'Read more'}</a></div>
<button class="tg" style="margin-top:8px" data-act="like">${I('heart',16)} <span id="lk">${35+(UI.liked?1:0)}</span></button></div>
<div id="feedList" style="margin-top:10px">${feedList()}</div></div>`}
/* leaderboard */
const CLANS=[['VolumeFnF',6,1081208.05],['Watchers',6,463888.49],['PeterGriffinFNF',8,383667.56],['Noisy',9,321669.32],['Finest',4,300333.71],['Nobi Ventures',3,242590.98],['Leisure Golfers',6,197172.88],['Is This Not Insane',8,176493.2],['Heaven',6,132432.82],['UWU',15,104934.46],['Milkyverse',17,99706.19],['HUNGRY',4,81982.35],['Outliers',14,70585.42],['fnf',9,70018.75],['Prosperity Customer Funds',10,67119.79]].map(r=>({n:r[0],m:r[1],p:r[2]}));
const LBT=[['kv4rl',398738.66],['ColossalResurrection',107100.39],['leo',79192.34],['thinvalue',44227.64],['0xFalcs',42769],['Visi235',38232.69],['TightHarshYak',36988.03],['ProdigyNelson',31768.76],['lyleprat',27522.34],['IceSlayerMan',26690.68],['OmakaseOnly',25007.28],['econoar',24886.53],['moom123',24568.51]];
const LBP={'24h':[['Dazzle Novak','STONK','',702609.5,'4.73M',50300],['curb','ZCAT','',91336.76,'5.50M',40800],['leo','p:NVDA','short',57654.38,'166.88',78500],['pd','牛来','',50911.66,'20.1M',26300],['macfeurson','mihao','',48685.35,'1.32M',7800],['Pocket Change','microduck','',29729.1,'9.09M',23500],['derek.eth','p:BTC','short',16552.48,'58,244',27200]],
'7d':[['Dazzle Novak','STONK','',702609.5,'4.73M',50300],['Bug','牛来','',510103.75,'29.2M',496100],['Marvolo','p:BTC','long',402901.12,'59,714',1700000],['HugeWIN','p:BTC','long',271868.38,'58,205',603500],['HugeWIN','p:BTC','long',261539.79,'59,887',532500],['leo','p:AMD','short',255934,'559.00',429800],['SpicyRipeClam','CATE','',245250.34,'6.63M',46900]],
'30d':[['DopamineFeenFr1','CATE','',864943.53,'12.1M',335000],['lordarbiter','PONS','',803757.07,'17.3M',104800],['Dazzle Novak','STONK','',702609.5,'4.73M',50300],['Lingönberry Capital','AI','',635904.3,'44.7M',365800],['Binkieee','MARSCOIN','',595570.7,'39.5M',891300],['Bug','牛来','',510103.75,'29.2M',496100],['Jols','PONS','',422714.81,'64.3M',134500]],
'All':[['Aurelius','MARSCOIN','',2384386.97,'20.1M',420900],['TheSOLstice','STONK','',2218468.38,'5.04M',166100],['Salem','AI','',2142704.28,'11.1M',3400000],['cosby','PONS','',1550796.07,'41.6M',420000],['Qwerty','牛来','',1491015.97,'8.01M',209300],['Lasercat397','牛来','',1243549.32,'892.9K',10700],['leo','p:ZEC','long',1183569.57,'1,222.2',2600000]]};
const RMUL={'24h':1,'7d':3.1,'30d':8.4,'All':26};
const MULT={'24h':1,'7d':1.8,'30d':2.6,'All':3.4};
const myPnl=R=>d24()*MULT[R];
function lbRows(R){const rows=LBT.map(([n,p])=>[n,p*RMUL[R],0]);const mine=myPnl(R);if(mine>Math.min(...rows.map(r=>r[1])))rows.push([S.user.username,mine,1]);rows.sort((a,b)=>b[1]-a[1]);return rows.slice(0,LBT.length)}
const traderPnl=(n,R)=>{const e=LBT.find(x=>x[0]===n);return (e?e[1]:Math.min((TR[n]?.pnl)||0,Math.min(...LBT.map(x=>x[1]))*.9))*RMUL[R]};
function myRank(R){const r=lbRows(R).findIndex(x=>x[2]);return {pnl:myPnl(R),rank:r<0?null:r+1,gap:Math.min(...LBT.map(x=>x[1]*RMUL[R]))-myPnl(R)}}
function lbPos(R){const rows=LBP[R].map(r=>[...r,0]);const best=openPos().map(p=>({p,pnl:val(p)-cost(p)})).sort((a,b)=>b.pnl-a.pnl)[0];if(best&&best.pnl>Math.min(...rows.map(r=>r[3]))){const t=DB[best.p.id];const e=best.p.kind==='perp'?fmtP(best.p.entry).slice(1):abbr(t.mc*cost(best.p)/Math.max(val(best.p),1e-9));rows.push([S.user.username,best.p.id,best.p.kind==='perp'?best.p.side:'',best.pnl,e,cost(best.p),1]);rows.sort((a,b)=>b[3]-a[3])}return rows.slice(0,7)}
function checkLb(){const m=myRank('24h');const inNow=m.rank!=null;if(inNow&&!S.lbIn){S.lbIn=true;save();toast(`You entered the Leaderboard at #${m.rank}!`);S.notifs.unshift({t:`You entered the 24h Leaderboard at #${m.rank}`,ts:Date.now(),u:1})}else if(!inNow&&S.lbIn){S.lbIn=false;save();toast('You dropped out of the Leaderboard',1)}
if(/leaderboard/.test(location.hash)&&!$('#ov'))render(true)}
function pgLb(){const R=UI.lbR,tab=UI.lbTab;const fa=[[8,40,'#3a2a3a'],[300,30,'#a5603f'],[0,66,'#555'],[102,92,'#4f5df5'],[270,92,'#333'],[355,50,'#7a3fd0']];
const me=myRank(R);const myp=me.pnl;
let body='';
if(tab==='traders')body=`<div class="me">${tAv(S.user.username,44)}<div style="flex:1"><div class="mut" style="font-size:12px">Your rank</div><b>${me.rank?'#'+me.rank:'# -'}</b>${me.rank?'':`<div class="mut" style="font-size:11px;margin-top:2px">Earn ${usd(me.gap,0)} more profit to enter the top ${LBT.length}</div>`}</div><b class="${myp<0?'dn':'up'}" style="font-size:17px">${sgn(myp)}</b><button class="ibtn" data-act="shareProfile">${I('share',18)}</button></div><div class="list">${lbRows(R).map(([n,pv,isMe],i)=>`<div class="row" data-act="trader" data-h="${esc(n)}"${isMe?' style="background:rgba(79,93,245,.14)"':''}><span class="rk ${i<3?'g':''}">${i+1}.</span>${tAv(n,42)}<div class="mid"><div class="nm">${esc(n)}${isMe?'<span class="pill">You</span>':''}</div>${isMe?'':`<button class="fl ${S.follows.includes(n)?'on':''}" data-act="follow" data-h="${esc(n)}" style="margin-top:3px">${S.follows.includes(n)?'Following':'Follow'}</button>`}</div><div class="rt"><div class="px ${pv<0?'dn':'up'}">${sgn(pv)}</div><div style="display:flex;justify-content:flex-end;margin-top:4px;gap:-4px">${['SOL','STONK','BTC'].slice(0,1+(hash(n)%3)).map(x=>ico(x,18)).join('')}</div></div></div>`).join('')}</div>`;
else if(tab==='positions')body=`<div class="list">${lbPos(R).map(([n,id,side,pnl,e,inv,isMe],i)=>{const t=DB[id]||{sym:id,id};return `<div style="padding:8px 10px"><div style="display:flex;align-items:center;gap:8px"><span class="rk ${i<3?'g':''}">${i+1}.</span>${tAv(n,24)}<b style="flex:1;cursor:pointer" data-act="trader" data-h="${esc(n)}">${esc(n)}</b>${isMe?'<span class="pill">You</span>':`<button class="fl ${S.follows.includes(n)?'on':''}" data-act="follow" data-h="${esc(n)}">${S.follows.includes(n)?'Following':'Follow'}</button>`}</div><div class="pcard" data-act="token" data-id="${esc(DB[id]?id:'')}" style="cursor:pointer">${ico(t,32)}<div style="flex:1"><b>${esc(t.sym)}</b> ${side?`<span class="tp ${side}">${side==='long'?'Long':'Short'}</span>`:''}<small>Avg. entry: ${id.startsWith('p:')?'':'$'}${e}${id.startsWith('p:')?'':' MC'}</small></div><div style="text-align:right"><b class="up">+$${nf(pnl)}</b><small>Invested: $${abbr(inv)}</small></div></div></div>`}).join('')}</div>`;
else body=`<div class="list">${CLANS.map((c,i)=>`<div class="row" data-act="sres" data-k="clan" data-id="${esc(c.n)}"><span class="rk ${i<3?'g':''}">${i<3?['🥇','🥈','🥉'][i]:(i+1)+'.'}</span>${ico(c.n,42,0)}<div class="mid"><div class="nm">${esc(c.n)}</div><div class="sub">${c.m} members</div></div><div class="rt"><div class="px up">+$${nf(c.p*RMUL[R])}</div></div></div>`).join('')}</div>`;
return `<div class="page"><div class="lbh">${fa.map(([x,y,c],i)=>`<span class="av fa" style="left:${x}%;top:${y}px;width:${22+i*3}px;height:${22+i*3}px;background:${c}"></span>`).join('')}<h1>${t_('lb')}</h1></div>
<div class="lbtabs">${[['traders','Traders'],['positions','Positions'],['clans','Clans']].map(([k,l])=>`<button class="${tab===k?'on':''}" data-act="lbTab" data-v="${k}">${l}</button>`).join('')}</div>
<div class="rng">${['24h','7d','30d','All'].map(r=>`<button class="${R===r?'on':''}" data-act="lbR" data-v="${r}">${r}</button>`).join('')}<span class="sp"></span><span class="mut">${I('filt',16)}</span></div>${body}</div>`}
/* profile */
function series(range){const n=70,end=total();const mul={'24h':1,'7d':1.8,'30d':2.6,All:3.4}[range];const delta=d24()*mul;const start=end-delta;const r=rng(hash(range+S.user.username));const a=[];for(let i=0;i<n;i++){const f=i/(n-1);const noise=(r()-.5)*Math.max(Math.abs(delta),.02)*.5*Math.sin(f*Math.PI);a.push(start+(end-start)*Math.pow(f,1.6)+noise)}a[n-1]=end;return {a,delta}}
function chartSvg(a,up){const mn=Math.min(...a),mx=Math.max(...a),w=400,h=130,pd=12;const pts=a.map((v,i)=>[i/(a.length-1)*w,h-pd-(mx===mn?.5:(v-mn)/(mx-mn))*(h-pd*2)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const c=up?'#2fe27a':'#ff5a3c';const l=pts[pts.length-1];return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="g${up?1:0}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${w} ${h}L0 ${h}Z" fill="url(#g${up?1:0})"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="${l[0]-4}" cy="${l[1]}" r="4" fill="${c}"/></svg>`}
function posRow(p){const t=DB[p.id]||{sym:p.id,id:p.id};const v=val(p),c=cost(p),pc=(v/c-1)*100;const sub=p.kind==='perp'?`${levChip(p.side,p.lev)}`:`${abbr(p.qty)} ${esc(t.sym)}`;
return `<div class="row" data-act="token" data-id="${esc(p.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name||t.sym)}</div><div class="sub">${sub}</div></div><div class="rt"><div class="px" data-pv="${p.uid}">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}" data-pp="${p.uid}">${pct(pc)}</div></div></div>`}
function actRow(a){const t=DB[a.id]||{sym:a.id,id:a.id};const atT=a.ak==='mc'?'$'+abbr(a.at)+' MC':fmtP(a.at);
return `<div class="fi">${tAv(S.user.username,30)}<div class="b"><div class="top">${esc(S.user.username)}${chipT(a.type)}${a.lev?levChip(a.side,a.lev):''}<span class="ago">${a.lbl||dt(a.ts)}</span></div><div class="ln" data-act="token" data-id="${esc(a.id)}">${ico(t,24)}<span>${esc(t.name||t.sym)}</span><span>$${nf(a.amt)} <small>at</small> ${atT}</span></div></div></div>`}
function pgProfile(){const R=UI.pRange,s=series(R);const up=s.delta>=0;const op=openPos();const isHid=p=>(p.kind==='token'&&DB[p.id]?.dead)||(S.st.hideSmall&&val(p)<1);
let vis=op.filter(p=>UI.pFilter==='all'||(UI.pFilter==='tokens'&&p.kind==='token')||(UI.pFilter==='perps'&&p.kind==='perp'));const hidTot=vis.filter(isHid).length;if(!UI.pShowHidden)vis=vis.filter(p=>!isHid(p));const hidden=UI.pShowHidden?0:hidTot;
let cl=S.closed.filter(c=>UI.pFilter==='all'||(UI.pFilter==='tokens'&&c.kind==='token')||(UI.pFilter==='perps'&&c.kind==='perp'));if(UI.pQ)cl=cl.filter(c=>c.id.toLowerCase().includes(UI.pQ.toLowerCase()));if(UI.pSort==='pnl')cl=[...cl].sort((a,b)=>b.pnl-a.pnl);
const posBody=UI.pState==='open'?(vis.length?vis.map(posRow).join(''):`<div class="empty" style="padding:26px 0 10px">No open positions</div>`)+(hidden?`<div style="text-align:center"><button class="chip on" data-act="showHidden">Show hidden (${hidden})</button></div>`:'')+(UI.pShowHidden&&hidTot?`<div style="text-align:center"><button class="chip on" data-act="showHidden">Hide</button></div>`:''):(cl.length?cl.map(c=>{const t=DB[c.id]||{sym:c.id,id:c.id};return `<div class="row" data-act="token" data-id="${esc(c.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.sym)} ${c.lev?levChip(c.side,c.lev):''}</div><div class="sub">${c.lbl||dt(c.ts)}</div></div><div class="rt"><div class="px ${c.pnl<0?'dn':'up'}">${c.pnl<0?'-':'+'}$${nf(Math.abs(c.pnl))}</div><div class="ch ${c.pct<0?'dn':'up'}">${pct(c.pct)}</div></div></div>`}).join(''):`<div class="empty" style="padding:26px 0">No closed positions</div>`);
const u=S.user;
return `<div class="page"><div class="ban" style="background-image:url(${u.banner||IMG.BANNER})"><div class="ac"><button class="ibtn" data-act="shareProfile">${I('share',19)}</button><button class="ibtn" data-act="xferHist">${I('hist',19)}</button><button class="ibtn" data-go="settings">${I('sl',19)}</button></div></div>
<div class="prow"><button class="pav" data-go="settings/profile"><img src="${u.avatar||IMG.AVATAR}" alt=""></button><button class="btn pri sm" style="margin-top:8px;display:flex;gap:6px;align-items:center" data-go="rewards">${I('gift',15)} Rewards</button></div>
<div style="padding:10px 16px 0"><div style="font-size:20px;font-weight:800">${esc(u.name)}</div><div class="mut" style="font-size:13px">@${esc(u.username)}</div><div style="margin-top:12px;font-weight:600;font-size:14px">${esc(u.bio)}</div><div class="stats2" style="padding:8px 0 0"><span><b style="color:#fff">${S.follows.length}</b> Following</span><span><b style="color:#fff">${nf(S.followers,0)}</b> Follower${S.followers===1?'':'s'}</span></div></div>
<div class="stats2"><span>${I('clock',13)} 5m avg. hold</span><span>${I('swap',13)} ${S.closed.length+openPos().length} trades</span><span>${I('doc',13)} Joined Oct 2026</span></div>
<div style="display:flex;justify-content:space-between;padding:22px 16px 0"><div><div class="big" data-total>${money(total())}</div><div class="d24 ${up?'up':'dn'}" data-d24r>${sgn(s.delta)} <span class="mut">${R}</span></div></div><div class="sw2" style="align-self:flex-start">${['24h','7d','30d','All'].map(r=>`<button class="${R===r?'on':''}" data-act="pRange" data-v="${r}">${r}</button>`).join('')}</div></div>
<div class="chart" id="pchart">${chartSvg(s.a,up)}</div>
<div class="cash"><span class="c">$</span><div class="g">Cash balance<b data-cash>${usd(S.cash.tokens+S.cash.perps,S.cash.tokens+S.cash.perps<1&&S.cash.tokens+S.cash.perps>0?2:0)}</b></div><button class="sqb" data-act="deposit" aria-label="Deposit">${I('plus',18)}</button><button class="sqb" data-act="cashSheet" aria-label="More">${I('dots',18)}</button></div>
<div class="ph"><span>Positions (${UI.pState==='open'?vis.length:S.closed.length})</span><div class="sw2"><button class="${UI.pState==='open'?'on':''}" data-act="pState" data-v="open">Open ●</button><button class="${UI.pState==='closed'?'on':''}" data-act="pState" data-v="closed">Closed</button></div></div>
<div class="chips" style="padding-top:2px">${[['all','All'],['tokens','Tokens'],['perps','Perps']].map(([k,l])=>`<button class="chip ${UI.pFilter===k?'on':''}" data-act="pFilter" data-v="${k}">${l}</button>`).join('')}${UI.pState==='closed'?`<span style="flex:1"></span><button class="chip" data-act="pSort">Recent ${I('sort',13)}${UI.pSort==='pnl'?' · PnL':''}</button><button class="chip ic" data-act="pSearch">${I('search',16)}</button>`:''}</div>
${UI.pSearch&&UI.pState==='closed'?`<div class="pad"><div class="field"><input id="pq" placeholder="Search closed positions" value="${esc(UI.pQ)}"></div></div>`:''}
<div class="list">${posBody}</div>
<div class="ph"><span>Activity</span><span class="mut">${I('filt',17)}</span></div><div>${S.act.slice(0,25).map(actRow).join('')}</div></div>`}
/* rewards */
function pgRewards(){const link=`${BRAND.toLowerCase()}.app/r/${S.user.username}`;
return `<div class="page"><div class="hd"><button class="ibtn" data-act="back">${I('back',22)}</button><h1>${t_('rewards')||'Rewards'}</h1><span class="sp"></span></div>
<div style="padding:0 16px"><div class="mut" style="font-size:12px">Total rewards earned</div><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div class="big">$0<span class="dim">.00</span></div><div class="d24 up">+$0 <span class="mut">this week</span></div></div><div class="sw2">${['7d','30d'].map(r=>`<button class="${UI.rwR===r?'on':''}" data-act="rwR" data-v="${r}">${r}</button>`).join('')}</div></div></div>
<div style="height:90px;border-bottom:1px dashed #20202e;margin:12px 16px 18px"></div>
<div class="rwc"><div><span style="color:#6a74ff">●</span> Creator<b>$0</b><span class="mut" data-act="learn" style="cursor:pointer">Learn more ${I('info',11)}</span></div><div><span style="color:#8f9bff">●</span> Referrals<b>$0</b><span class="mut">0 referred</span></div></div>
<div class="lnk"><span>${BRAND.toLowerCase()}.app/r/<b>${esc(S.user.username)}</b></span><button data-act="copyLink" data-v="${esc(link)}" aria-label="Copy link">${I('copy',17)}</button><button data-act="shareLink" data-v="${esc(link)}" aria-label="Share">${I('share',17)}</button></div>
<div class="unc"><div class="mut" style="font-size:12px">Unclaimed</div><div style="font-size:20px;font-weight:700;margin:4px 0 8px">$0</div><div style="border-top:1px dashed #262636;padding-top:6px"><div class="l"><span>✉ Referral</span><b style="color:#fff">$0</b></div><div class="l"><span>▤ Creator</span><b style="color:#fff">$0</b></div></div><button class="btn block" style="background:#1a1a28;margin-top:6px" data-act="boost">${I('rocket',15)} Boost your rewards ›</button></div>
<div class="ph"><span style="font-size:18px">History</span><div class="sw2"><button class="${UI.rwH==='earn'?'on':''}" data-act="rwH" data-v="earn">Earnings</button><button class="${UI.rwH==='claim'?'on':''}" data-act="rwH" data-v="claim">Claims</button></div></div>
${emptyBox(UI.rwH==='earn'?'Invite your friends to start earning a share of their trading fees.':'You have no claims yet.',`<button class="btn pri sm" data-act="copyLink" data-v="${esc(link)}">Copy invite link</button>`)}</div>`}
/* settings */
const row=(go,icon,title,r,d)=>`<button class="set" data-go="${go}"><span class="lead">${I(icon,20)}</span><span class="g"><div class="t">${title}</div>${d?`<div class="d">${d}</div>`:''}</span>${r?`<span class="r">${r}</span>`:''}${I('chev',15)}</button>`;
const tgl=(k,t,d,on)=>`<div class="set"><div class="g"><div class="t">${t}</div>${d?`<div class="d">${d}</div>`:''}</div>${sw(k,on)}</div>`;
const sub=(title,body,back)=>`<div class="page"><div class="hd"><button class="ibtn" data-act="back">${I('back',22)}</button><h1>${title}</h1><span class="sp"></span></div>${body}</div>`;
const FAQ=[['How do I deposit?','Open Deposit from Home or Profile, choose a method, enter an amount. In this demo, deposits are simulated and credit your Tokens cash instantly.'],['What is Transfer cash?','Tokens and Perps use separate cash pools. Transfer cash moves money between them.'],['How is perp PnL calculated?','PnL = margin × leverage × price change, in the direction of your Long or Short. A position is liquidated when its value falls to the maintenance margin (half of 1 / max leverage of its size). This demo charges 0.05% per perp side and 0.5% per spot trade.'],['Is this real money?','No. This is a prototype with simulated markets and balances. Nothing here moves real funds.']];
function pgSettings(r){const [a,b]=r;
if(!a)return `<div class="page"><div class="hd"><button class="ibtn" data-act="back">${I('back',22)}</button><span style="flex:1"></span></div><h2 class="pt">${t_('settings')}</h2><div>${row('settings/profile','user',t_('acct'))}${row('settings/appearance','sl',t_('appear'))}${row('settings/language','globe',t_('lang'),S.lang==='system'?'System':LANGS.find(l=>l[0]===S.lang)[1])}${row('settings/notifications','bell',t_('notif'))}${row('settings/security','shield',t_('sec'))}<button class="set" data-act="depwd"><span class="lead">${I('bank',20)}</span><span class="g"><div class="t">${t_('dep')}</div></span>${I('chev',15)}</button>${row('settings/legal','scale',t_('legal'))}${row('settings/taxes','file',t_('tax'))}${row('settings/help','help',t_('help'))}<button class="set" data-act="discord"><span class="lead">${I('disc',20)}</span><span class="g"><div class="t">Discord</div></span>${I('chev',15)}</button><button class="set" data-act="logout" style="color:var(--dn)"><span>${I('out',20)}</span><span class="g"><div class="t">${t_('logout')}</div></span></button></div><div class="dim" style="padding:20px 16px;font-size:11px">v1.0.0 · demo build</div></div>`;
if(a==='profile'){const u=S.user;return sub('Edit profile',`<div class="pad"><div style="position:relative"><div class="ban" style="height:96px;border-radius:12px;background-image:url(${u.banner||IMG.BANNER})"></div><div style="position:absolute;right:8px;top:8px;display:flex;gap:6px"><button class="ibtn" style="background:rgba(0,0,0,.5);color:#fff;width:30px;height:30px" data-act="pickBanner">${I('pen',14)}</button></div><button class="pav" style="position:absolute;left:6px;bottom:-34px;width:64px;height:64px;margin:0" data-act="pickAvatar"><img src="${u.avatar||IMG.AVATAR}" alt=""></button></div>
<div class="lbl" style="margin-top:44px">Username</div><div class="field"><span class="mut">@</span><input id="e_username" maxlength="20" value="${esc(u.username)}"></div>
<div class="lbl">Display name</div><div class="field"><input id="e_name" maxlength="30" value="${esc(u.name)}"></div>
<div class="lbl" style="display:flex;justify-content:space-between"><span>Bio</span><span id="bc">${u.bio.length} / 160</span></div><div class="field"><textarea id="e_bio" rows="4" maxlength="160">${esc(u.bio)}</textarea></div>
<div class="set" style="padding-left:0"><span class="g">✉ ${esc(u.email)}</span></div><div class="set" style="padding-left:0"><div class="g"><div class="d">Account referrer</div><div class="t">@${esc(u.referrer)}</div></div></div><div class="set" style="padding-left:0"><span class="g">𝕏 ${esc(u.x)}</span><button data-act="rmX" class="dn">${I('x',14)}</button></div>
<button class="set" style="padding-left:0" data-act="addrs"><span class="g"><b>9 addresses ⌄</b></span></button><div id="addrs" style="display:none;font-size:11px;color:var(--mut);word-break:break-all">${Array.from({length:9},(_,i)=>`<div class="rl">0x${hash('a'+i).toString(16).padStart(8,'0')}${hash('b'+i).toString(16).padStart(8,'0')}${hash('c'+i).toString(16).padStart(8,'0')}</div>`).join('')}<div class="dim" style="margin-top:6px">Demo addresses, not real wallets.</div></div>
<button class="btn warn" data-act="exportKeys" style="margin-top:14px">Export keys</button><button class="btn block" id="saveP" style="margin-top:12px;background:#171724" data-act="saveProfile" disabled>Save changes</button><input type="file" id="fpick" accept="image/*" hidden></div>`)}
if(a==='appearance')return sub(t_('appear'),`${tgl('st.sysText','Use system text size','Match text size in your phone settings',S.st.sysText)}${tgl('st.hideSmall','Hide small positions','Hide small positions on your portfolio',S.st.hideSmall)}${tgl('st.haptics','Haptics','Vibration feedback for taps and interactions',S.st.haptics)}${tgl('st.flip','Flip buy and sell buttons','Buy on the left, Sell on the right',S.st.flip)}`);
if(a==='language')return sub(t_('lang'),LANGS.map(([k,n,d])=>`<button class="set" data-act="setLang" data-v="${k}"><span class="g"><div class="t">${n}</div>${d?`<div class="d">${d}</div>`:''}</span>${S.lang===k?I('check',18):''}</button>`).join(''));
if(a==='notifications'){const n=S.nt;if(!b)return sub(t_('notif'),`${tgl('nt.enable','Enable notifications','',n.enable)}${row('settings/notifications/asset','chev','Asset type',n.asset).replace(/<span class="lead">.*?<\/span>/,'')}${row('settings/notifications/price','chev','Price alerts',n.price?'On':'Off').replace(/<span class="lead">.*?<\/span>/,'')}${row('settings/notifications/following','chev','Following activity','Manage','Buys and sells from traders you follow').replace(/<span class="lead">.*?<\/span>/,'')}${tgl('nt.trending','Trending activity','Multiple users trading a token on '+BRAND,n.trending)}${tgl('nt.top',"Top traders' activity",'Large trades from top traders',n.top)}${tgl('nt.ann','Announcements','New features, market news, etc.',n.ann)}${tgl('nt.fol','New followers','',n.fol)}${tgl('nt.ref','Referrals','When someone uses your referral code',n.ref)}`);
if(b==='asset')return sub('Asset type',[['All','Tokens and perps'],['Tokens',''],['Perps','']].map(([k,d])=>`<button class="set" data-act="setv" data-k="nt.asset" data-v="${k}"><span class="g"><div class="t">${k}</div>${d?`<div class="d">${d}</div>`:''}</span>${n.asset===k?I('check',18):''}</button>`).join(''));
if(b==='price')return sub('Price alerts',tgl('nt.price','My holdings','',n.price));
if(b==='following')return sub('Following activity',`${tgl('nt.pause','Pause notifications','',n.pause)}<div class="pad"><h3 style="margin:18px 0 4px;font-size:16px">Minimum size</h3><div class="mut" style="font-size:12px;margin:10px 0 6px">Token trade size</div><div class="grp">${[100,500,1000].map(v=>`<button class="opt ${n.tokMin===v?'on':''}" data-act="setv" data-k="nt.tokMin" data-v="${v}" data-num="1">$${nf(v,0)}</button>`).join('')}<button class="opt" data-act="customMin" data-k="nt.tokMin">Custom</button></div><div class="mut" style="font-size:12px;margin:14px 0 6px">Perps trade size</div><div class="grp">${[10000,25000,50000].map(v=>`<button class="opt ${n.perpMin===v?'on':''}" data-act="setv" data-k="nt.perpMin" data-v="${v}" data-num="1">$${nf(v,0)}</button>`).join('')}<button class="opt" data-act="customMin" data-k="nt.perpMin">Custom</button></div>
<div style="display:flex;justify-content:space-between;margin-top:22px"><b>Following</b><button style="color:var(--acc2);font-weight:700;font-size:13px" data-act="disableAll">Disable all</button></div><div class="mut" style="font-size:12px;margin:2px 0 8px">Manage alerts and notifications for traders you follow</div>${S.follows.length?S.follows.map(h=>`<div class="rl">${tAv(h,28)}<span style="flex:1;margin-left:10px;font-weight:600">${esc(h)}</span><button class="fl on" data-act="follow" data-h="${esc(h)}">Unfollow</button></div>`).join(''):`<div class="field"><span class="mut">${I('search',15)}</span><input placeholder="Search for a trader you follow" disabled></div>`}</div>`)}
if(a==='security'){if(b==='mfa')return sub('Multi-factor authentication',`<div class="mut" style="padding:0 16px;font-size:13px">Add an extra layer of security for transactions</div>${tgl('st.mfa','Authenticator app','',S.st.mfa)}${tgl('st.passkey','Passkey','Sign in with Touch ID',S.st.passkey)}`);return sub(t_('sec'),`${tgl('st.lock','Screen Lock','Require Touch ID for opening the app',S.st.lock)}<button class="set" data-go="settings/security/mfa"><span class="g"><div class="t">Multi-factor authentication</div><div class="d">Add an extra layer of security for transactions</div></span><span class="r">${S.st.mfa||S.st.passkey?'Enabled':'Not enabled'}</span>${I('chev',15)}</button>`)}
if(a==='legal')return sub(t_('legal'),`${['Terms of Service','Privacy Policy','Token Verification Disclaimer'].map(x=>`<button class="set" data-act="legalDoc" data-v="${x}"><span class="g"><div class="t">${x}</div></span>${I('chev',15)}</button>`).join('')}<div style="text-align:center;padding:18px"><button style="color:var(--warn);font-weight:700" data-act="deleteAcc">Delete account</button></div>`);
if(a==='taxes')return sub(t_('tax'),`<div class="pad"><div class="mut" style="font-size:13px;margin-bottom:10px">Create a free account to begin your 2026 tax report.</div><div class="field"><input id="taxm" type="email" placeholder="Enter your email" value="${esc(S.taxEmail)}"></div><div style="text-align:center;margin-top:40vh;color:var(--mut2);font-size:12px">Powered by Demo Tax Partner</div><button class="btn block" id="taxb" style="background:#171724;margin-top:10px" data-act="taxGo">Create account</button></div>`);
if(a==='help')return sub(t_('help'),FAQ.map(([q,an],i)=>`<div class="faq"><b data-act="faq" data-v="${i}">${q}<span>${UI.openFaq===i?'−':'+'}</span></b>${UI.openFaq===i?`<p>${an}</p>`:''}</div>`).join('')+`<div class="pad" style="margin-top:16px"><button class="btn pri block" data-act="contact">Contact support</button></div>`);
return pgSettings([])}
/* ---------- token detail page ---------- */
Object.assign(UI,{tf:null,tTab:'holders',tType:'candle',tHold:false,tThes:false,txOpen:true,abTf:'1H'});
const TFS=['1H','1D','7D','1M','ALL'];
const TFM={'1H':3,'1D':12,'7D':25,'1M':40,ALL:60};
function candles(t,tf){t._c=t._c||{};const key=tf;if(t._c[key])return t._c[key];const r=rng(hash(t.id+tf));const N=40;const cs=[];
if(t.dead){const lv=[];let cur=t.p*(120+r()*160);for(let i=0;i<N;i++){if(i<7)cur*=.5+r()*.2;else if(i<N*.65&&r()<.2)cur*=.45+r()*.3;if(i>=N*.68)cur=t.p;lv.push(Math.max(cur,t.p))}lv[N-1]=t.p;
for(let i=0;i<N;i++){const o=i?lv[i-1]:lv[0]*1.15,c=lv[i];const flat=o===c&&c===t.p;cs.push({o,c,h:flat?c:Math.max(o,c)*(1+r()*.05),l:flat?c:Math.min(o,c)*(1-r()*.03)})}}
else{const v=t.vola*Math.sqrt(TFM[tf])*1.6;const cl=new Array(N);cl[N-1]=t.p;const dr=(t.chg>0?-1:1)*.0006*Math.sqrt(TFM[tf]);for(let i=N-1;i>0;i--)cl[i-1]=Math.max(cl[i]/(1+(r()-.5)*2*v+dr),1e-12);
for(let i=0;i<N;i++){const o=i?cl[i-1]:cl[0]/(1+(r()-.5)*v),c=cl[i];cs.push({o,c,h:Math.max(o,c)*(1+r()*v*.6),l:Math.min(o,c)*(1-r()*v*.6)})}}
return t._c[key]=cs}
const entryPx=(p,t)=>p.kind==='token'?t.p*((p.entryMC||t.mc)/t.mc):p.entry;
function chartHTML(t){let tf=UI.tf||(t.dead?'ALL':'1H');const cs=candles(t,tf).map(c=>({...c}));
if(!t.dead){const l=cs[cs.length-1];l.c=t.p;l.h=Math.max(l.h,t.p);l.l=Math.min(l.l,t.p)}
const pos=S.pos.find(p=>p.open&&p.id===t.id);const ep=pos?entryPx(pos,t):null;
let lo=Math.min(...cs.map(c=>c.l),ep??Infinity,t.p),hi=Math.max(...cs.map(c=>c.h),ep??-Infinity,t.p);if(hi===lo){hi*=1.01;lo*=.99}
const H=360,pd=22,W=350,Y=v=>pd+(1-(v-lo)/(hi-lo))*(H-pd*2),n=cs.length,sl=W/n,bw=sl*.56;let g='';
if(UI.tType==='line'){g=`<polyline fill="none" stroke="${cs[n-1].c>=cs[0].o?'#2fe27a':'#ff5a3c'}" stroke-width="2" vector-effect="non-scaling-stroke" points="${cs.map((c,i)=>(i*sl+sl/2).toFixed(1)+','+Y(c.c).toFixed(1)).join(' ')}"/>`}
else cs.forEach((c,i)=>{const x=i*sl+sl/2,col=c.c>=c.o?'#2fe27a':'#ff5a3c';if(c.h===c.l)g+=`<line x1="${x-sl/2}" x2="${x+sl/2}" y1="${Y(c.c)}" y2="${Y(c.c)}" stroke="${t.dead?'#2fe27a':col}" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>`;else g+=`<line x1="${x}" x2="${x}" y1="${Y(c.h)}" y2="${Y(c.l)}" stroke="${col}" stroke-width="1.2" vector-effect="non-scaling-stroke"/><rect x="${x-bw/2}" y="${Math.min(Y(c.o),Y(c.c))}" width="${bw}" height="${Math.max(1.5,Math.abs(Y(c.o)-Y(c.c)))}" fill="${col}"/>`});
const grid=[0,1,2,3,4].map(i=>{const v=hi-(hi-lo)*i/4,y=pd+(H-pd*2)*i/4;return `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="#242433" stroke-width=".7" stroke-dasharray="2 5"/><text x="${W+8}" y="${y+4}" fill="#77798a" font-size="11">${fmtP(v)}</text>`}).join('');
const up=t.chg>=0,cc=up?'#2fe27a':'#ff5a3c',yc=Y(t.p);
const el=ep!=null?`<line x1="0" x2="400" y1="${Y(ep)}" y2="${Y(ep)}" stroke="${t.p>=ep?'#2fe27a':'#ff5a3c'}" stroke-width="1" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`:'';
const lab=t.kind==='perp'?fmtP(t.p):'$'+abbr(t.mc);
return `<svg viewBox="0 0 400 ${H}" preserveAspectRatio="none">${grid}${g}${el}<line x1="0" x2="${W}" y1="${yc}" y2="${yc}" stroke="${cc}" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/></svg>${ep!=null?`<span class="elab" style="top:calc(${Y(ep)/H*100}% - 22px)">⌃ Avg. entry</span>`:''}<span class="ptag ${up?'g':'r'}" style="top:${yc/H*100}%">${lab}</span>`}
const tcText=t=>{const d=t.p-t.base;return `${d<0?'▼':'▲'} ${fmtP(Math.abs(d))} (${Math.abs(t.chg).toFixed(2)}%)`};
const CMT=['Is this done','Rug??','rocket','next stage is 1M','good entry point','entry now','So many buys and sells','LFG','holding','sold the top'];
function tokPosts(t){const r=rng(hash('p'+t.id));return Array.from({length:7},(_,i)=>{const n=TN[17+Math.floor(r()*(TN.length-18))];const neg=t.dead||r()<.4;const pc=neg?(t.dead?85+r()*14:r()*40):r()*90;const amt=Math.exp(rnd(Math.log(15),Math.log(150)));const mcAt=t.dead?t.mc*(40+r()*70):t.mc*(.6+r()*.7);return {n,type:'Closed',pnl:(neg?-1:1)*amt*pc/100,pc:neg?-pc:pc,txt:CMT[Math.floor(r()*CMT.length)],date:'Oct '+(20+Math.floor(r()*9)),mc:mcAt,likes:Math.floor(r()*3),older:Math.floor(r()*3)}})}
const thesis=id=>S.thesis[id]||[];
function thesisRow(th){return `<div class="fi" style="border:0;padding:8px 0">${tAv(S.user.username,28)}<div class="b"><div class="top">${esc(S.user.username)}<span class="ago">${th.lbl||dt(th.ts)} at $${abbr(th.mc)} MC</span></div><div style="font-size:15px">${esc(th.txt)}</div><div class="tg" style="margin-top:8px;gap:16px"><button data-act="likeTh" data-id="${esc(th.id)}" data-i="${th.i}" style="display:flex;gap:5px;align-items:center;${th.liked?'color:#6674ff':''}">${I('heart',17)} ${th.likes}</button><span style="display:flex;gap:5px;align-items:center">${I('eye',17)} ${th.views}</span><button data-act="shareTh">${I('share',17)}</button></div></div></div>`}
P.eye='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
function txList(t){const a=S.act.filter(x=>x.id===t.id);if(!a.length)return '';return `<div class="ph" style="padding-top:22px"><button data-act="txOpen" style="display:flex;gap:6px;align-items:center;font-size:18px;font-weight:700">${a.length} transaction${a.length>1?'s':''} <span class="mut" style="transform:rotate(${UI.txOpen?0:180}deg)">${I('up',16)}</span></button><span class="mut">${I('filt',17)}</span></div>${UI.txOpen?a.map(x=>{const buy=x.type==='Buy'||x.type==='Opened';const atT=x.ak==='mc'?'$'+abbr(x.at)+' MC':fmtP(x.at);return `<div style="padding:8px 16px"><div style="display:flex;justify-content:space-between"><b class="${buy?'up':'dn'}" style="font-size:19px;font-weight:700">${x.type==='Buy'?'Bought':x.type==='Sell'?'Sold':x.type}</b><b style="font-size:19px">${buy?'+':'-'}$${nf(x.amt)}</b></div><div class="mut" style="display:flex;justify-content:space-between;font-size:12px;margin-top:3px"><span>${x.lbl||dt(x.ts)}</span><span>${x.qty?abbr(x.qty)+' at ':''}${atT}</span></div></div>`}).join(''):''}`}
function holdersTab(t){if(t.dead||t.kind==='perp')return emptyBox(t.kind==='perp'?'Perp markets have no holders.':'No holders yet.');
const r=rng(hash('h'+t.id));let hs=Array.from({length:8},(_,i)=>{const n=TN[17+Math.floor(r()*(TN.length-18))];return {n,pc:Math.max(.2,(8-i)*r()*1.2),v:t.mc*(8-i)*r()*.012}});const held=S.pos.find(p=>p.open&&p.id===t.id);if(held)hs.push({n:S.user.username,pc:held.qty/(t.mc/t.p)*100,v:val(held),me:1});if(UI.tHold)hs=hs.filter(h=>h.me||S.follows.includes(h.n));
return `<div style="padding:8px 16px"><div class="tg"><button class="sw ${UI.tHold?'on':''}" style="width:42px;height:24px" data-act="tHold"></button>Following</div></div>`+(hs.length?`<div class="list">${hs.map((h,i)=>`<div class="row" data-act="trader" data-h="${esc(h.n)}"><span class="rk">${i+1}.</span>${tAv(h.n,36)}<div class="mid"><div class="nm">${esc(h.n)}${h.me?'<span class="pill">You</span>':''}</div><div class="sub">${h.pc.toFixed(2)}% supply</div></div><div class="rt"><div class="px">$${abbr(h.v)}</div></div></div>`).join('')}</div>`:emptyBox('No holders you follow.'))}
function feedTab(t){const ps=[...thesis(t.id).map((x,i)=>({me:1,n:S.user.username,pnl:null,txt:x.txt,date:x.lbl||dt(x.ts),mc:x.mc,likes:x.likes,type:'Thesis'})),...tokPosts(t)];const list=UI.tThes?ps.filter(p=>p.type==='Thesis'):ps;
return `<div style="padding:8px 16px"><div class="tg"><span>Thesis only</span><button class="sw ${UI.tThes?'on':''}" style="width:42px;height:24px" data-act="tThes"></button></div></div>`+(list.length?'':emptyBox('No thesis posted yet.'))+list.map(p=>`<div class="fi" style="align-items:flex-start">${tAv(p.n,34)}<div class="b"><div class="top">${esc(p.n)}${chipT(p.type)}<span class="ago">${p.date} at $${abbr(p.mc)} MC</span></div>${p.pnl!=null?`<div class="ln" style="margin-bottom:6px">${ico(t,22)}<b class="${p.pnl<0?'dn':'up'}">${sgn(p.pnl)}</b><span class="${p.pc<0?'dn':'up'}" style="font-size:12px">(${pct(p.pc)})</span></div>`:''}<div style="font-size:14px">${esc(p.txt)}</div><div class="tg" style="margin-top:6px">${I('heart',16)} ${p.likes}</div></div></div>`).join('')}
/* transaction stats: deterministic per second from (token, time), consistent with 24h volume */
const TXW={'5M':5,'1H':60,'1D':1440},TXC={},LIVE_TX={};
const noteTx=(id,buy,usd)=>{const a=LIVE_TX[id]||(LIVE_TX[id]=[]);a.push({ts:Date.now(),buy,usd});if(a.length>200)a.shift()};
function txSec(t,sec){const vd=t.vol||0;if(t.dead||!(vd>0))return null;const h=hash(t.id),avg=Math.max(5+h%25,vd/86400/3),lam=vd/86400/avg,r=rng((h+Math.imul(sec,0x9E3779B1))>>>0),pb=.45+(h%20)/100;let n=Math.floor(lam)+(r()<lam%1?1:0);if(!n)return null;const o=[0,0,0,0];for(;n>0;n--){const u=avg*(.4+1.2*r());if(r()<pb){o[0]++;o[2]+=u}else{o[1]++;o[3]+=u}}return o}
function txMin(t,m){const c=TXC[t.id]||(TXC[t.id]=new Map());let v=c.get(m);if(!v){v=[0,0,0,0];for(let q=m*60;q<m*60+60;q++){const e=txSec(t,q);if(e)for(let i=0;i<4;i++)v[i]+=e[i]}c.set(m,v);if(c.size>1500)c.delete(c.keys().next().value)}return v}
function txStats(t,tf){const W=TXW[tf]||60,now=Date.now(),cm=Math.floor(now/6e4),o=[0,0,0,0];
for(let m=cm-W+1;m<cm;m++){const v=txMin(t,m);for(let i=0;i<4;i++)o[i]+=v[i]}
for(let q=cm*60;q<=Math.floor(now/1000);q++){const e=txSec(t,q);if(e)for(let i=0;i<4;i++)o[i]+=e[i]}
for(const x of LIVE_TX[t.id]||[])if(x.ts>now-W*6e4){o[x.buy?0:1]++;o[x.buy?2:3]+=x.usd}return o}
const txMk=(a,b)=>`<div style="display:flex;gap:6px;margin:6px 0"><div style="flex:${a||1};height:3px;background:var(--up);border-radius:2px"></div><div style="flex:${b||1};height:3px;background:var(--dn);border-radius:2px"></div></div>`;
function txBlock(t){const [b,s,vb,vs]=txStats(t,UI.abTf),bu=Math.ceil(b*.8),se=Math.ceil(s*.8),row=(x,y,mt)=>`<div style="display:flex;justify-content:space-between;font-size:17px;margin-top:${mt}px"><span>${x}</span><span>${y}</span></div>`;
return row(b+' buys',s+' sells',14)+txMk(b,s)+row('$'+abbr(vb)+' vol.','$'+abbr(vs)+' vol.',12)+txMk(vb,vs)+row(bu+' buyers',se+' sellers',12)+txMk(bu,se)}
function aboutTab(t){const h=hash(t.id),dead=t.dead,perp=t.kind==='perp';const mk=(a,b)=>{const s=a+b||1;return `<div style="display:flex;gap:6px;margin:6px 0"><div style="flex:${a||1};height:3px;background:var(--up);border-radius:2px"></div><div style="flex:${b||1};height:3px;background:var(--dn);border-radius:2px"></div></div>`};
const sup=t.mc/t.p;
const st=(a,b)=>`<div class="rl" style="border:0"><span class="mut">${a}</span><b>${b}</b></div>`;
return `<div class="pad"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px"><h3 style="margin:0;font-size:19px;text-align:left">Description</h3><a data-act="srchX" style="display:flex;gap:5px;align-items:center;font-weight:700;font-size:13px;cursor:pointer">${I('search',15)} Search on X</a></div><p class="mut" style="margin:10px 0">${esc(t.name)}</p><div class="hs" style="padding:0"><button class="btn" style="display:flex;gap:8px;align-items:center" data-act="srchX">${I('globe',18)} Website</button><button class="btn" data-act="srchX">𝕏 X/Twitter</button></div>
${perp?'':`<div style="display:flex;justify-content:space-between;align-items:center;margin-top:28px"><h3 style="margin:0;font-size:19px">Transactions</h3><div class="sw2">${['5M','1H','1D'].map(x=>`<button class="${UI.abTf===x?'on':''}" data-act="abTf" data-v="${x}">${x}</button>`).join('')}</div></div>
<div id="abTx">${txBlock(t)}</div>
<h3 style="margin:28px 0 8px;font-size:19px;text-align:left">Holders</h3>${st('Number of holders',dead?530:h%900+40)}${st('Top 10 Holding',((h%300)/100+1).toFixed(2)+'%')}<button class="opr" style="margin-top:12px" data-act="srchX"><span style="font-size:18px">🪪</span><span class="g"><div class="t">On the ${esc(t.sym)} team?</div><div class="d">Apply for a team tag so holders see your updates</div></span>${I('chev',16)}</button>`}
<h3 style="margin:28px 0 8px;font-size:19px;text-align:left">Stats</h3>${perp?st('Max leverage',t.lev+'x')+st('24h volume','$'+abbr(t.vol))+st('Funding (1h)',(h%9/1000).toFixed(4)+'%'):st('Market cap','$'+abbr(t.mc))+st('24h volume',dead?'$0':'$'+abbr(t.vol))+st('Liquidity','$'+abbr(Math.max(t.mc*.96,1000)))+st('Supply',abbr(sup))+st('Created',(h%60+3)+' days ago')+st('Launchpad','Pump.fun')+st('Network','Solana')+`<div class="rl" style="border:0"><span class="mut">Contract address</span><b data-act="copyAddr" data-v="F${h.toString(16)}o...pump" style="cursor:pointer">F${h.toString(16).slice(0,5)}...pump ${I('copy',13)}</b></div>`}</div>`}
function pgToken(r){const id=decodeURIComponent(r[0]||'');const t=DB[id];if(!t)return `<div class="page">${emptyBox('Token not found.')}</div>`;
const perp=t.kind==='perp',dead=t.dead;const held=S.pos.filter(p=>p.open&&p.id===id);const pos=held[0];
let card='';
if(held.length&&!perp){const v=val(pos),c=pos.invested,pnl=v-c,pc=pnl/c*100;card=`<div style="margin:6px 16px 0;border:1px solid #1f1f30;border-radius:18px;background:var(--bg2)"><div style="padding:16px"><div style="display:flex;justify-content:space-between"><b style="font-size:27px" data-pv="${pos.uid}">${usd(v)}</b><b class="${pnl<0?'dn':'up'}" style="font-size:27px">${pnl<0?'-':'+'}$${nf(Math.abs(pnl))}</b></div><div style="display:flex;justify-content:space-between;margin-top:6px" class="mut"><span>${abbr(pos.qty)} ${esc(t.sym)}</span><span class="${pnl<0?'dn':'up'}">${pnl<0?'▼':'▲'} ${Math.abs(pc).toFixed(2)}%</span></div><div style="border-top:1px dashed #262636;margin:14px 0 10px"></div><div style="display:flex;justify-content:space-between;font-size:14px"><span class="mut">Invested <b style="color:#fff;margin-left:8px">${usd(c)}</b></span><span class="mut">Avg. entry <b style="color:#fff;margin-left:8px">$${abbr(pos.entryMC||t.mc)} MC</b></span></div></div><button data-act="tShare" style="width:100%;padding:12px;background:#12121e;border-radius:0 0 18px 18px;font-weight:700;display:flex;gap:8px;justify-content:center;align-items:center">${I('share',17)} Share</button></div>`}
else if(held.length&&perp)card=`<div class="pad">${held.map(p=>{const v=val(p),pc=(v/p.margin-1)*100;return `<div class="cardx" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><span style="white-space:nowrap">${levChip(p.side,p.lev)} <span class="mut">${usd(p.margin)} margin</span></span><b class="${pc<0?'dn':'up'}"><span data-pv="${p.uid}">${usd(v)}</span> (${pct(pc)})</b><button class="fl" style="margin-left:8px" data-act="tpsl" data-uid="${p.uid}">TP/SL</button></div>`}).join('')}</div>`;
const th=thesis(id).map((x,i)=>thesisRow({...x,id,i})).join('');
const tf=UI.tf||(dead?'ALL':'1H');const cash=perp?S.cash.perps:S.cash.tokens;
const warn=dead?'Low liquidity + 1':t.vf?'':(hash(id)%2?'Large holdings from insiders + 2':'Low liquidity + 1');
const tabBody=perp?aboutTab(t):UI.tTab==='holders'?holdersTab(t):UI.tTab==='feed'?feedTab(t):aboutTab(t);
return `<div class="page tokpg"><div class="thead"><button class="ibtn" data-act="tback">${I('back',22)}</button>${ico(t,44)}<div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;font-size:19px;font-weight:700">${esc(t.sym)}${perp?`<span class="tag">${t.lev}x</span>`:'<span class="mut" style="font-size:14px">≡ 💊</span>'}${dead?'<span class="tp Sell">RUGGED</span>':''}</div><div class="mut" style="font-size:13px">${esc(t.name)} ${I('copy',12)}</div></div><button class="ibtn" data-act="tHist">${I('hist',21)}</button><button class="ibtn" data-act="wlist" data-id="${esc(id)}" style="${S.watch.includes(id)?'color:#f2c94c':''}">${I('star',21)}</button><button class="ibtn" data-act="tShare">${I('share',21)}</button></div>
<div style="display:flex;justify-content:space-between;padding:6px 16px 0"><div><div style="font-size:30px;font-weight:700;letter-spacing:-.5px" data-p="${esc(id)}">${fmtP(t.p)}</div><div class="${t.chg>=0?'up':'dn'}" style="font-size:14px;margin-top:2px" data-tc="${esc(id)}">${tcText(t)}</div></div><div class="token-metrics"><div><b ${perp?'':`data-mcb="${esc(id)}"`}>${perp?'</div>
${dead?'<div class="banner" style="margin-top:12px;color:#ffb4a6;background:#2a1613">'+I('info',16)+'<span><b style="color:#ff7a5c">Token rugged / dead.</b> Liquidity was removed, so the chart is frozen and buying is disabled.</span></div>':''}
<div class="tchart" id="tchart">${chartHTML(t)}</div>
<div class="tfrow">${TFS.map(x=>`<button class="${tf===x?'on':''}" ${dead&&x==='LIVE'?'disabled':''} data-act="tTf" data-v="${x}">${x}</button>`).join('')}<span class="vr"></span><button data-act="tType" style="color:var(--up)">${I(UI.tType==='line'?'grid':'sort',19)}</button></div>
${card}
<div style="padding:12px 16px 0"><button style="display:flex;gap:10px;align-items:center;color:var(--acc2);font-weight:700" data-act="thesisSheet"><span style="width:26px;height:26px;border-radius:50%;border:1px solid #2a2f6a;display:grid;place-items:center">${I('plus',14)}</span> Update thesis</button>${th}</div>
${perp?'':txList(t)}
<div class="tabs" style="margin-top:22px;${perp?'display:none':''}">${[['holders','Holders'],['feed','Feed'],['about','About']].map(([k,l])=>`<button class="${UI.tTab===k?'on':''}" data-act="tTab" data-v="${k}">${l}</button>`).join('')}</div>
<div style="padding-bottom:20px">${tabBody}</div>
<div class="tbar">${UI.qt&&!perp?qtPanel(t,cash):`${dead?`<div class="twarn">${I('warn',16)}<b>Token is no longer tradable</b></div>`:`<div class="fee-note">APEX simulated trading fee · ${((perp?PERP_FEE:SPOT_FEE)*100).toFixed(2)}%</div>`}<div class="tbtns">${(S.st.flip?[1,0]:[0,1]).map(i=>[`<button class="tb sell" data-act="tSell" ${held.length?'':'disabled'}>${perp?'Close':'Sell'}</button>`,`<button class="tb buy" data-act="tBuy" ${dead?'disabled':''}>${dead?'Buying disabled':cash<1?(perp?'Deposit to trade':'Deposit to buy'):(perp?'Open position':'Buy')}</button>`][i]).join('')}<button class="tb bolt" data-act="tQuick" aria-label="Quick trades">${I('bolt',22)}</button></div>`}</div></div>`}
P.warn='<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.1"/>';
const fv=v=>'$'+(+v).toString();
function qtPanel(t,cash){const q=S.qt;return `<div class="qt"><div class="qh"><span>${I('bolt',18)} Quick Trades</span><button class="gear" data-act="qtSet" aria-label="Quick trade settings">${I('sl',20)}</button></div><div class="qr"><b class="up">Buy</b>${q.buy.map(v=>`<button class="qb" data-act="qtBuy" data-v="${v}" ${t.dead?'disabled':''}>${fv(v)}</button>`).join('')}</div><div class="qr"><b class="dn">Sell</b>${q.sell.map(v=>`<button class="qb s" data-act="qtSell" data-v="${v}">${v}%</button>`).join('')}</div><div class="qf"><span>Cash ${usd(cash,cash%1?2:0)}</span><span class="sl">${I('bolt',15)} ${q.auto?'Auto':q.slip+'%'}</span></div><button class="btn block" style="background:#14141f" data-act="qtClose">Close</button></div>`}
function openTrade(id,mode){if(!DB[id])return;const t=DB[id];UI.tr={id,mode:mode||'buy',amt:'',pct:100,side:'long',lev:Math.min(10,t.lev||1),err:''};sheet(tradeHTML())}

const PAGES={token:pgToken,home:pgHome,search:pgSearch,feed:pgFeed,leaderboard:pgLb,profile:pgProfile,rewards:pgRewards,settings:pgSettings};
TX.en.rewards='Rewards';
/* ---------- sheets content ---------- */
function depositSheet(){sheet(`<h3>Deposit with</h3><div class="sd">Demo only: no real money moves</div>${[['Bank Account','bank','Bank transfer · usually 2-3 business days','<span class="pill">New</span><span class="pill g">Lowest fees</span>'],['Crypto','grid','Receive USDC from a crypto wallet',''],['Debit','card','Deposit cash with a debit card',''],['Exchanges and apps','wallet','Cash App, Coinbase, Binance','']].map(([n,ic,d,tg])=>`<button class="opr" data-act="depAmt" data-v="${n}"><span class="g"><div class="t">${n}${tg}</div><div class="d">${d}</div></span>${I(ic,22)}</button>`).join('')}<button class="btn block" style="background:transparent;color:var(--acc2)" data-act="wdSheet">Withdraw instead</button>`)}
function amtSheet(title,sub_,btn,act,data,chips){sheet(`<h3>${title}</h3><div class="sd">${sub_}</div>${data.pre||''}<div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00" autofocus></div><div class="q">${chips.map(c=>`<button data-act="chipAmt" data-v="${c}">$${c}</button>`).join('')}</div><div class="err" id="amte"></div><button class="cta acc" data-act="${act}" data-v="${esc(data.v||'')}">${btn}</button>`);setTimeout(()=>$('#amtin')?.focus(),50)}
function wdSheet(){sheet(`<h3>Choose withdraw method</h3><div class="sd">Available cash: ${usd(S.cash.tokens)}</div>${[['Bank account (US only)','Withdraw US dollars via ACH','bank'],['Crypto wallet','Withdraw USDC to a supported network','wallet'],['Finance apps','PayPal, Venmo, Robinhood, Wealthsimple, etc.','grid']].map(([n,d,i])=>`<button class="opr" data-act="wdAmt" data-v="${n}"><span class="g"><div class="t">${n}</div><div class="d">${d}</div></span>${I(i,22)}</button>`).join('')}`)}
function cashSheet(){sheet(`<div style="text-align:center;color:var(--mut);font-size:12px">Total cash</div><div style="text-align:center;font-size:30px;font-weight:700;margin:2px 0 12px" data-cashs>${usd(S.cash.tokens+S.cash.perps,0)}</div><div class="cardx" style="border:1px solid var(--line)"><div class="rl"><span>Tokens cash</span><b>${usd(S.cash.tokens)}</b></div><div class="rl"><span>Perps cash</span><b>${usd(S.cash.perps)}</b></div><button class="btn block" style="background:#1a1a28;margin-top:8px" data-act="transferSheet">${I('swap',16)} Transfer cash</button></div><div style="height:10px"></div><button class="opr" data-act="deposit"><span class="g"><div class="t">Deposit</div><div class="d">Crypto, Google Pay, Debit card, or bank account</div></span>${I('plus',20)}</button><button class="opr" data-act="wdSheet"><span class="g"><div class="t">Withdraw</div><div class="d">Bank account or crypto wallet</div></span>${I('up',20)}</button><button class="opr" data-act="sendSheet"><span class="g"><div class="t">Send</div><div class="d">Transfer cash to anyone on ${BRAND}</div></span>${I('send',20)}</button><div style="text-align:center"><button style="color:var(--acc2);font-weight:700;padding:8px" data-act="xferHist">${I('hist',15)} View transfer history</button></div>`)}
function xferHist(){sheet(`<h3>Transfer history</h3><div class="sd">Deposits, withdrawals, sends and transfers</div>${S.xfer.length?S.xfer.map(x=>`<div class="rl"><span><b>${x.type}</b><div class="mut" style="font-size:11px">${esc(x.via||'')} · ${dt(x.ts)}</div></span><b class="${x.amt<0?'dn':'up'}">${sgn(x.amt)}</b></div>`).join(''):emptyBox('No transfers yet.')}`)}
function transferSheet(dir){dir=dir||'t2p';sheet(`<h3>Transfer cash</h3><div class="sd">Move cash between your Tokens and Perps balances</div><div class="seg"><button class="${dir==='t2p'?'on acc':''}" data-act="transferSheet" data-v="t2p">Tokens → Perps</button><button class="${dir==='p2t'?'on acc':''}" data-act="transferSheet" data-v="p2t">Perps → Tokens</button></div><div class="nfo"><span>Available</span><b>${usd(dir==='t2p'?S.cash.tokens:S.cash.perps)}</b></div><div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00"></div><div class="err" id="amte"></div><button class="cta acc" data-act="doTransfer" data-v="${dir}">Transfer</button>`)}
function sendSheet(){sheet(`<h3>Send cash</h3><div class="sd">Available: ${usd(S.cash.tokens)}</div><div class="field"><span class="mut">@</span><input id="sendto" placeholder="username"></div><div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00"></div><div class="err" id="amte"></div><button class="cta acc" data-act="doSend">Send</button>`)}
function bellSheet(){S.notifs.forEach(n=>n.u=0);save();sheet(`<h3>Notifications</h3><div class="sd">${S.nt.enable?'You are up to date':'Notifications are turned off'}</div>${S.notifs.map(n=>`<div class="nrow"><span style="flex:1">${esc(n.t)}<div class="mut" style="font-size:11px;margin-top:2px">${ago(n.ts)} ago</div></span></div>`).join('')}`);if(location.hash.includes('home')||!location.hash)render()}
/* trade sheet */
function sparkSvg(t){const a=t.h,mn=Math.min(...a),mx=Math.max(...a),w=400,h=96;const up=a[a.length-1]>=a[0];const pts=a.map((v,i)=>[i/(a.length-1)*w,6+(h-12)-(mx===mn?.5:(v-mn)/(mx-mn))*(h-12)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const c=up?'#2fe27a':'#ff5a3c';return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}L${w} ${h}L0 ${h}Z" fill="${c}" fill-opacity=".1"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function openToken(id){if(!DB[id]){toast('Details not available for this token.');return}UI.tf=null;UI.tTab='holders';UI.qt=false;go('token/'+encodeURIComponent(id))}
function tradeHTML(){const tr=UI.tr,t=DB[tr.id],perp=t.kind==='perp';const held=S.pos.filter(p=>p.open&&p.id===t.id);const hv=held.reduce((a,p)=>a+val(p),0);const hc=held.reduce((a,p)=>a+cost(p),0);
const modes=[['sell',perp?'Close':'Sell'],['buy',perp?'Open':'Buy']];if(S.st.flip)modes.reverse();
let body='';const cash=perp?S.cash.perps:S.cash.tokens;
if(t.dead&&tr.mode==='buy')body='<div class="mut" style="padding:14px 0">Buying is disabled: this token was rugged and has no liquidity.</div>';else if(tr.mode==='buy'){const a=parseNum(tr.amt)||0;
if(perp)body=`<div class="seg" style="margin-top:10px"><button class="${tr.side==='long'?'on buy':''}" data-act="tside" data-v="long">Long</button><button class="${tr.side==='short'?'on sell':''}" data-act="tside" data-v="short">Short</button></div><div class="nfo"><span>Leverage</span><b id="levv">${tr.lev}x</b></div><input type="range" id="lev" min="1" max="${t.lev}" value="${tr.lev}">`;
body+=`<div class="field" style="margin-top:10px"><span class="mut">$</span><input id="tamt" inputmode="decimal" placeholder="${perp?'Margin':'Amount'}" value="${esc(tr.amt)}"></div><div class="q">${[1,5,25,100].map(v=>`<button data-act="tchip" data-v="${v}">$${v}</button>`).join('')}<button data-act="tchip" data-v="max">Max</button></div><div class="nfo"><span>${perp?'Perps cash':'Cash'}</span><b>${usd(cash)}</b></div><div class="nfo"><span id="est1">${estTxt(t,tr,a)}</span><span></span></div>`;}
else if(perp){body=held.length?held.map(p=>{const v=val(p),pc=(v/p.margin-1)*100;return `<div class="rl" style="flex-wrap:wrap;gap:8px"><span style="white-space:nowrap">${levChip(p.side,p.lev)} <span class="mut" style="margin-left:6px">${usd(p.margin)} margin</span></span><span><b class="${pc<0?'dn':'up'}">${usd(v)} (${pct(pc)})</b> <button class="fl" style="margin-left:8px" data-act="tpsl" data-uid="${p.uid}">TP/SL</button><button class="fl" style="margin-left:8px" data-act="tclose" data-uid="${p.uid}">Close</button></span></div>`}).join(''):'<div class="mut" style="padding:14px 0">You have no open position in this market.</div>'}
else{body=held.length?`<div class="q">${[25,50,75,100].map(v=>`<button class="${tr.pct===v?'on':''}" data-act="tpct" data-v="${v}">${v}%</button>`).join('')}</div><div class="nfo"><span>You receive ≈</span><b id="est1">${usd(quoteSell(t,held[0].qty*tr.pct/100).out,4>hv?4:2)}</b></div>`:'<div class="mut" style="padding:14px 0">You don\'t hold this token yet.</div>'}
const showCta=(tr.mode==='buy'&&!t.dead)||(tr.mode==='sell'&&!perp&&held.length);
const ctaT=tr.mode==='buy'?(perp?`Open ${tr.lev}x ${tr.side==='long'?'Long':'Short'}`:`Buy ${esc(t.sym)}`):`Sell ${tr.pct}%`;
return `<div class="trade-sheet"><div class="trade-sheet-head" style="display:flex;align-items:center;gap:12px">${ico(t,44)}<div style="flex:1"><b style="font-size:18px">${esc(t.sym)}${perp?`<span class="tag">${t.lev}x</span>`:''}</b><div class="mut" style="font-size:12px">${esc(t.name)}${perp?' · Perp':''}</div></div>${perp?'':`<button class="ibtn" data-act="twatch" aria-label="Watchlist" style="${S.watch.includes(t.id)?'color:#f2c94c':''}">${I('star',20)}</button>`}<button class="ibtn" data-act="closeSheet">${I('x',20)}</button></div>
<div style="margin-top:12px"><span style="font-size:28px;font-weight:800" data-p="${esc(t.id)}">${fmtP(t.p)}</span> <span class="ch ${t.chg>=0?'up':'dn'}" data-c="${esc(t.id)}" style="font-weight:700;font-size:13px">${pct(t.chg)}</span></div>${t.dead?'<div class="spark mut" style="display:grid;place-items:center;font-size:12px">Chart halted: token rugged</div>':`<div class="spark" data-spark="${esc(t.id)}">${sparkSvg(t)}</div>`}
<div class="stats"><div><small>${perp?'Max leverage':'Market cap'}</small><b ${perp?'':`data-mc="${esc(t.id)}"`}>${perp?t.lev+'x':'$'+abbr(t.mc)+' MC'}</b></div><div><small>24h volume</small><b>$${abbr(t.vol)}</b></div><div><small>Your position</small><b>${held.length?usd(hv):'—'}</b></div></div>
<div class="seg">${modes.map(([k,l])=>`<button class="${tr.mode===k?'on '+(k==='buy'?'buy':'sell'):''}" data-act="tmode" data-v="${k}">${l}</button>`).join('')}</div>${body}<div class="err" id="terr">${tr.err||''}</div>${showCta?`<button class="cta ${tr.mode==='buy'?'buy':'sell'}" data-act="texec">${ctaT}</button>`:''}</div>`}
function estTxt(t,tr,a){if(t.kind==='perp'){const l=tr.lev;return `Size ${usd(a*l)} · Fee ${usd(a*l*PERP_FEE)} · Liq. ≈ ${l===1&&tr.side==='long'?'none':fmtP(liqPx(t.p,l,tr.side,t))}`}if(!(a>0))return '';const k=quoteBuy(t,a);return `≈ ${abbr(k.qty)} ${t.sym} · Fee ${usd(k.fee)} · Impact ${(k.impact*100).toFixed(2)}%`}
function retrade(){if($('#sb')&&UI.tr)$('#sb').innerHTML=tradeHTML()}
function tpslSheet(id){const p=S.pos.find(x=>x.uid===id&&x.open);if(!p)return;const t=DB[p.id];UI.tr=null;sheet(`<h3>Take profit / Stop loss</h3><div class="sd">${esc(t.sym)} ${p.lev}x ${p.side} · now ${fmtP(t.p)} · liq. ≈ ${fmtP(liqPx(p.entry,p.lev,p.side,t))}</div><div class="lbl">Take profit price (empty = off)</div><div class="field"><span class="mut">$</span><input id="tpin" inputmode="decimal" value="${p.tp||''}"></div><div class="lbl">Stop loss price (empty = off)</div><div class="field"><span class="mut">$</span><input id="slin" inputmode="decimal" value="${p.sl||''}"></div><div class="err" id="tperr"></div><button class="cta acc" data-act="saveTpsl" data-uid="${p.uid}">Save</button>`)}
function setTpsl(id,tpRaw,slRaw){const p=S.pos.find(x=>x.uid===id&&x.open);if(!p)return 'Position is already closed.';const t=DB[p.id],d=p.side==='long'?1:-1;const rd=r=>String(r).trim()===''?null:parseNum(r);const tp=rd(tpRaw),sl=rd(slRaw);if((tp!==null&&!(tp>0))||(sl!==null&&!(sl>0)))return 'Enter a valid price.';if(tp!==null&&d*(tp-t.p)<=0)return `Take profit must be ${d>0?'above':'below'} the current price.`;if(sl!==null&&d*(t.p-sl)<=0)return `Stop loss must be ${d>0?'below':'above'} the current price.`;if(sl!==null&&d*(sl-liqPx(p.entry,p.lev,p.side,t))<=0)return 'Stop loss is beyond the liquidation price.';p.tp=tp;p.sl=sl;save();return ''}
function checkPerps(){for(const p of S.pos.filter(x=>x.open&&x.kind==='perp')){const t=DB[p.id],d=p.side==='long'?1:-1;const why=isLiq(p)?'liquidated':p.tp&&d*(t.p-p.tp)>=0?'take profit hit':p.sl&&d*(t.p-p.sl)<=0?'stop loss hit':'';if(!why)continue;closePos(p.uid,why==='liquidated'?'Liquidated':'Closed');const msg=`${t.sym} ${p.lev}x position: ${why}`;S.notifs.unshift({t:msg,ts:Date.now(),u:1});toast(msg,why!=='take profit hit');save();retrade();render(true)}}
function followAlert(f){if(!S.nt.enable||S.nt.pause||!S.follows.includes(f.tr))return;const t=DB[f.id];if(!t||f.amt<(t.kind==='perp'?S.nt.perpMin:S.nt.tokMin))return;const msg=`${f.tr}: ${f.type} ${t.sym} ($${abbr(f.amt)})`;S.notifs.unshift({t:msg,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);save();toast(msg)}
/* ---------- actions ---------- */
const ACT={
tog(el){const k=el.dataset.k;setPath(S,k,!getPath(S,k));save();render(true);if(k==='st.mfa'||k==='st.passkey')return;},
setv(el){const v=el.dataset.num?+el.dataset.v:el.dataset.v;setPath(S,el.dataset.k,v);save();render(true)},
customMin(el){const v=parseNum(prompt('Minimum trade size in USD'));if(v>0){setPath(S,el.dataset.k,v);save();render(true)}},
disableAll(){S.follows.forEach(h=>0);S.nt.fol=false;S.nt.pause=true;save();render(true);toast('Following alerts disabled')},
setLang(el){S.lang=el.dataset.v;save();$$('.navb[data-nav] span').forEach(e=>{const k=e.parentElement.dataset.nav;e.textContent=t_(k==='leaderboard'?'lb':k)});render(true)},
back(){const h=location.hash.replace(/^#\/?/,'').split('/');h.pop();go(h.length?h.join('/'):'profile')},
bell(){bellSheet()},deposit(){depositSheet()},depwd(){depositSheet()},wdSheet(){wdSheet()},cashSheet(){cashSheet()},xferHist(){xferHist()},sendSheet(){sendSheet()},transferSheet(el){transferSheet(el?.dataset?.v)},closeSheet(){closeSheet()},
depAmt(el){amtSheet('Deposit',`${esc(el.dataset.v)} · demo funds credited instantly`,'Deposit','doDeposit',{v:el.dataset.v},[10,50,100,500])},
wdAmt(el){amtSheet('Withdraw',`Available: ${usd(S.cash.tokens)} · ${esc(el.dataset.v)}`,'Withdraw','doWithdraw',{v:el.dataset.v},[10,50,100])},
chipAmt(el){$('#amtin').value=el.dataset.v},
doDeposit(el){const a=parseNum($('#amtin').value);if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}S.cash.tokens+=a;S.xfer.unshift({type:'Deposit',amt:a,via:el.dataset.v,ts:Date.now()});save();closeSheet();toast(`Deposited ${usd(a)}`);render(true)},
doWithdraw(el){const a=parseNum($('#amtin').value);if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash.tokens+1e-9){$('#amte').textContent='Amount exceeds available cash.';return}S.cash.tokens-=a;S.xfer.unshift({type:'Withdraw',amt:-a,via:el.dataset.v,ts:Date.now()});save();closeSheet();toast(`Withdrawn ${usd(a)} (demo)`);render(true)},
doTransfer(el){const a=parseNum($('#amtin').value),d=el.dataset.v;const from=d==='t2p'?'tokens':'perps',to=d==='t2p'?'perps':'tokens';if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash[from]+1e-9){$('#amte').textContent='Not enough cash in source balance.';return}S.cash[from]-=a;S.cash[to]+=a;S.xfer.unshift({type:'Transfer',amt:a,via:from+' → '+to,ts:Date.now()});save();closeSheet();toast(`Moved ${usd(a)} to ${to}`);render(true)},
doSend(){const to=$('#sendto').value.trim().replace(/^@/,''),a=parseNum($('#amtin').value);if(!to){$('#amte').textContent='Enter a username.';return}if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash.tokens+1e-9){$('#amte').textContent='Not enough cash.';return}const who=[...TN,...S.follows,S.user.referrer].find(n=>n.toLowerCase()===to.toLowerCase());if(!who||who.toLowerCase()===S.user.username.toLowerCase()){$('#amte').textContent='User not found.';return}S.cash.tokens-=a;S.xfer.unshift({type:'Send',amt:-a,via:'to @'+who,ts:Date.now()});save();closeSheet();toast(`Sent ${usd(a)} to @${who}`);render(true)},
token(el){const id=el.dataset.id;if(id)openToken(id)},
sres(el){const k=el.dataset.k,id=el.dataset.id;S.recents=S.recents.filter(r=>!(r[0]===k&&r[1]===id));S.recents.unshift([k,id]);S.recents=S.recents.slice(0,20);save();if(k==='trader')traderSheet(id);else if(k==='clan'){const c=CLANS.find(x=>x.n===id);sheet(`<div style="display:flex;gap:12px;align-items:center">${ico(id,52,0)}<div><b style="font-size:18px">${esc(id)}</b><div class="mut">${c.m} members</div></div></div><div class="stats"><div><small>24h PnL</small><b class="up">+$${nf(c.p)}</b></div><div><small>Members</small><b>${c.m}</b></div><div><small>Rank</small><b>#${CLANS.indexOf(c)+1}</b></div></div><button class="cta acc" data-act="joinClan" data-id="${esc(id)}">Request to join</button>`)}else openToken(id)},
joinClan(el){closeSheet();toast('Request sent to '+el.dataset.id)},
rmRec(el,e){e.stopPropagation();S.recents=S.recents.filter(r=>!(r[0]===el.dataset.k&&r[1]===el.dataset.id));save();$('#sres').innerHTML=searchResults()},
clrRec(){S.recents=[];save();$('#sres').innerHTML=searchResults()},
sTab(el){UI.sTab=el.dataset.v;render(true)},
async paste(){try{const t=await navigator.clipboard.readText();$('#sq').value=t;UI.sq=t;$('#sres').innerHTML=searchResults()}catch(e){toast('Clipboard unavailable. Type to search.',1)}},
hTab(el){UI.hTab=el.dataset.v;render(true)},hChip(el){UI.hChip=el.dataset.v;render(true)},
hFilter(){const opts=[['default','Default order'],['gainers','Top gainers'],['losers','Top losers'],['volume','Highest volume'],['marketcap','Largest market cap']];sheet(`<h3>Market sorting</h3><div class="sd">Sort the current market list</div>${opts.map(([v,l])=>`<button class="opr" data-act="hSort" data-v="${v}"><span class="g"><div class="t">${l}</div></span>${UI.hSort===v?'<span class="sort-check">✓</span>':''}</button>`).join('')}`)},
hSort(el){UI.hSort=el.dataset.v;closeSheet();render(true)},
trader(el){traderSheet(el.dataset.h)},
follow(el,e){e.stopPropagation();const h=el.dataset.h;const i=S.follows.indexOf(h);if(i<0){S.follows.push(h);toast('Following '+h)}else{S.follows.splice(i,1)}save();$$(`[data-act="follow"][data-h="${CSS.escape(h)}"]`).forEach(b=>{const on=S.follows.includes(h);b.classList.toggle('on',on);b.textContent=on?(b.textContent==='Unfollow'?'Unfollow':'Following'):'Follow'});$$(`[data-fc="${CSS.escape(h)}"]`).forEach(c=>{c.textContent=nf(folN(h),0)});if(/profile|settings/.test(location.hash))render(true)},
fFol(){UI.fFol=!UI.fFol;render(true)},fUnhide(){UI.fHidden=[];render(true)},recap(){UI.recap=!UI.recap;render(true)},like(){UI.liked=!UI.liked;$('#lk').textContent=35+(UI.liked?1:0)},
fFilter(){const all=['Buy','Sell','Opened','Closed','Reduced','Liquidated'];sheet(`<h3>Feed filters</h3><div class="sd">Choose which activity types to show</div>${all.map(k=>`<div class="set" style="padding:12px 0"><span class="g">${chipT(k)}</span>${sw('fh.'+k,!UI.fHidden.includes(k)).replace('data-act="tog"','data-act="fToggle"')}</div>`).join('')}<button class="cta acc" data-act="closeSheet">Done</button>`)},
fToggle(el){const k=el.dataset.k.slice(3);UI.fHidden=UI.fHidden.includes(k)?UI.fHidden.filter(x=>x!==k):[...UI.fHidden,k];el.classList.toggle('on');$('#feedList')&&($('#feedList').innerHTML=feedList())},
lbTab(el){UI.lbTab=el.dataset.v;render(true)},lbR(el){UI.lbR=el.dataset.v;render(true)},
shareProfile(){const l=`${BRAND.toLowerCase()}.app/${S.user.username}`;navigator.clipboard?.writeText(l).then(()=>toast('Profile link copied'),()=>toast(l));if(!navigator.clipboard)toast(l)},
pRange(el){UI.pRange=el.dataset.v;render(true)},pState(el){UI.pState=el.dataset.v;render(true)},pFilter(el){UI.pFilter=el.dataset.v;render(true)},pSort(){UI.pSort=UI.pSort==='recent'?'pnl':'recent';render(true)},pSearch(){UI.pSearch=!UI.pSearch;UI.pQ='';render(true)},showHidden(){UI.pShowHidden=!UI.pShowHidden;render(true)},
rwR(el){UI.rwR=el.dataset.v;render(true)},rwH(el){UI.rwH=el.dataset.v;render(true)},
copyLink(el){const l=el.dataset.v;navigator.clipboard?.writeText(l).then(()=>toast('Invite link copied'),()=>toast(l));if(!navigator.clipboard)toast(l)},
shareLink(el){if(navigator.share)navigator.share({url:'https://'+el.dataset.v}).catch(()=>{});else ACT.copyLink(el)},
learn(){toast('Creator rewards: earn a share of fees when others trade tokens you launched.')},
boost(){sheet(`<div style="text-align:center;color:var(--acc2)">${I('rocket',26)}</div><h3>Boosts from chains</h3><div class="sd">Select chains boost your creator rewards when you trade on their networks.</div><div class="opr"><span class="ico" style="--s:40px;background:#2c6e8e">El</span><span class="g"><div class="t">Trade on Elysium</div><div style="color:#5aa9d6;font-size:12px;font-weight:700">2x on Elysium</div></span></div><button class="btn block" style="background:#1a1a28" data-act="closeSheet">Close</button>`)},
tmode(el){UI.tr.mode=el.dataset.v;UI.tr.err='';retrade()},tside(el){UI.tr.side=el.dataset.v;retrade()},tpct(el){UI.tr.pct=+el.dataset.v;retrade()},
tchip(el){const tr=UI.tr,t=DB[tr.id];const cash=t.kind==='perp'?S.cash.perps:S.cash.tokens;tr.amt=el.dataset.v==='max'?String(Math.floor(cash/(t.kind==='perp'?1+tr.lev*PERP_FEE:1)*100)/100):el.dataset.v;$('#tamt').value=tr.amt;$('#est1').textContent=estTxt(t,tr,parseNum(tr.amt)||0)},
twatch(){const id=UI.tr.id;const i=S.watch.indexOf(id);if(i<0){S.watch.push(id);toast('Added to watchlist')}else S.watch.splice(i,1);save();retrade()},
texec(){const tr=UI.tr,t=DB[tr.id];let e='';
if(tr.mode==='buy'){const a=parseNum($('#tamt').value);tr.amt=$('#tamt').value;e=t.kind==='perp'?openPerp(t.id,tr.side,tr.lev,a):buyToken(t.id,a);if(!e){toast(t.kind==='perp'?`Opened ${tr.lev}x ${tr.side} on ${t.sym}`:`Bought ${usd(a)} of ${t.sym}`);tr.amt='';buzz()}}
else{e=sellToken(t.id,tr.pct/100);if(!e){toast(`Sold ${tr.pct}% of ${t.sym}`);buzz()}}
tr.err=e;retrade();if(e&&/Not enough/.test(e)){$('#terr').innerHTML=e+` <a data-act="${t.kind==='perp'?'transferSheet':'deposit'}" style="cursor:pointer">${t.kind==='perp'?'Transfer cash':'Deposit'}</a>`}render(true)},
tpsl(el){tpslSheet(el.dataset.uid)},
saveTpsl(el){const e=setTpsl(el.dataset.uid,$('#tpin').value,$('#slin').value);if(e){$('#tperr').textContent=e;return}closeSheet();toast('TP/SL saved');render(true)},
tclose(el){closePos(el.dataset.uid);toast('Position closed');buzz();retrade();render(true)},
pickAvatar(){$('#fpick').dataset.t='avatar';$('#fpick').click()},pickBanner(){$('#fpick').dataset.t='banner';$('#fpick').click()},
addrs(){const a=$('#addrs');a.style.display=a.style.display==='none'?'block':'none'},
rmX(){S.user.x='';save();toast('X account disconnected (demo)')},
exportKeys(){sheet(`<h3>Export keys</h3><div class="sd">This is a prototype. No real wallets or private keys exist here, so there is nothing to export.</div><button class="cta acc" data-act="closeSheet">OK</button>`)},
saveProfile(){const u=S.user;const un=$('#e_username').value.trim().replace(/^@/,'');if(!/^[A-Za-z0-9_]{3,20}$/.test(un)){toast('Username: 3-20 letters, numbers or _',1);return}u.username=un;u.name=$('#e_name').value.trim()||un;u.bio=$('#e_bio').value.trim();save();toast('Profile saved');$('#saveP').disabled=true},
legalDoc(el){sheet(`<h3>${esc(el.dataset.v)}</h3><div class="sd" style="text-align:left;line-height:1.5">Placeholder text for a prototype. Replace this with your real ${esc(el.dataset.v.toLowerCase())} before launching. Markets, prices and balances in this demo are simulated.</div><button class="cta acc" data-act="closeSheet">Close</button>`)},
deleteAcc(){sheet(`<h3>Delete account?</h3><div class="sd">This resets all demo data stored in this browser.</div><button class="cta sell" data-act="doDelete">Delete account</button><button class="btn block" style="background:#171724;margin-top:8px" data-act="closeSheet">Cancel</button>`)},
doDelete(){wiping=true;clearTimeout(saveT);try{localStorage.removeItem(KEY);localStorage.removeItem(MKT);localStorage.removeItem(BOTK)}catch(e){}closeSheet();location.hash='#/home';location.reload()},
taxGo(){const m=$('#taxm').value.trim();if(!/^\S+@\S+\.\S+$/.test(m)){toast('Enter a valid email',1);return}S.taxEmail=m;save();toast('Tax account created (demo)')},
faq(el){UI.openFaq=UI.openFaq===+el.dataset.v?-1:+el.dataset.v;render(true)},contact(){toast('Support: demo mode, no live agents.')},discord(){toast('Discord invite: demo mode.')},
logout(){sheet(`<h3>Log out?</h3><div class="sd">You can sign back in to the demo any time.</div><button class="cta sell" data-act="doLogout">Log out</button><button class="btn block" style="background:#171724;margin-top:8px" data-act="closeSheet">Cancel</button>`)},
doLogout(){S.loggedIn=false;save();closeSheet();showLogin()},
doLogin(){S.loggedIn=true;save();$('#login')?.remove();go('home')}};

const curTok=()=>decodeURIComponent(location.hash.replace(/^#\/?/,'').split('/')[1]||'');
Object.assign(ACT,{
tback(){history.length>1?history.back():go('home')},
tTf(el){UI.tf=el.dataset.v;render(true)},tTab(el){UI.tTab=el.dataset.v;render(true)},tType(){UI.tType=UI.tType==='line'?'candle':'line';render(true)},tHold(){UI.tHold=!UI.tHold;render(true)},tThes(){UI.tThes=!UI.tThes;render(true)},txOpen(){UI.txOpen=!UI.txOpen;render(true)},abTf(el){UI.abTf=el.dataset.v;render(true)},
wlist(el){const id=el.dataset.id;const i=S.watch.indexOf(id);if(i<0){S.watch.push(id);toast('Added to watchlist')}else S.watch.splice(i,1);save();render(true)},
tShare(){const l=`${BRAND.toLowerCase()}.app/t/${curTok()}`;if(navigator.clipboard)navigator.clipboard.writeText(l).then(()=>toast('Link copied'),()=>toast(l));else toast(l)},
tHist(){const id=curTok();const a=S.act.filter(x=>x.id===id);sheet(`<h3>Your history</h3><div class="sd">${esc((DB[id]||{}).sym||id)}</div>${a.length?a.map(x=>`<div class="rl"><span><b class="${x.type==='Buy'||x.type==='Opened'?'up':'dn'}">${x.type}</b><div class="mut" style="font-size:11px">${x.lbl||dt(x.ts)}</div></span><b>$${nf(x.amt)}</b></div>`).join(''):emptyBox('No activity on this token yet.')}`)},
tSell(){openTrade(curTok(),'sell')},
tBuy(){const id=curTok(),t=DB[id];if(!t||t.dead)return;const cash=t.kind==='perp'?S.cash.perps:S.cash.tokens;if(cash<1)depositSheet();else openTrade(id,'buy')},
tInfo(){const t=DB[curTok()];sheet(`<h3>Warnings</h3><div class="sd">Automatic risk checks for ${esc(t.sym)}</div><div class="opr"><span class="g"><div class="t">Low liquidity</div><div class="d">Selling larger amounts may move the price a lot or fail.</div></span></div><div class="opr"><span class="g"><div class="t">Insider holdings</div><div class="d">A few wallets hold a large share of supply.</div></span></div><button class="cta acc" data-act="closeSheet">Got it</button>`)},
thesisSheet(){const id=curTok(),t=DB[id];const held=S.pos.find(p=>p.open&&p.id===id);sheet(`<div style="display:flex;align-items:center;gap:10px">${tAv(S.user.username,32)}<b style="flex:1">${esc(S.user.username)}</b><span class="mut" style="display:flex;gap:8px;align-items:center">${I('pin',14)} Pin <button class="sw" id="pinsw" style="width:40px;height:22px" onclick="this.classList.toggle('on')"></button></span></div><div class="field" style="align-items:flex-start;margin-top:12px"><textarea id="thx" rows="7" maxlength="3000" placeholder="Add an update to your thesis"></textarea></div><div class="cardx" style="display:flex;align-items:center;gap:10px">${ico(t,36)}<div style="flex:1"><b>${esc(t.sym)}</b><div class="mut" style="font-size:12px">$${abbr(t.mc)} MC</div></div><div style="text-align:right"><b>${held?usd(val(held)):'—'}</b><div class="mut" style="font-size:12px">${held?abbr(held.qty)+' '+esc(t.sym):'no position'}</div></div></div><div class="rl" style="border:0"><span class="mut">${I('globe',15)} Visible to everyone</span><span class="mut" id="thc">0/3000</span><button class="btn pri sm" data-act="postThesis">Post</button></div>`)},
postThesis(){const id=curTok(),v=$('#thx').value.trim();if(!v){toast('Write something first',1);return}(S.thesis[id]=S.thesis[id]||[]).unshift({txt:v,ts:Date.now(),mc:DB[id].mc,likes:0,views:0,liked:false});const cp=folCallout(id);save();closeSheet();toast(cp?`Thesis posted · ${cp} copy traders are watching`:'Thesis posted');render(true)},
likeTh(el){const th=(S.thesis[el.dataset.id]||[])[+el.dataset.i];if(!th)return;th.liked=!th.liked;th.likes+=th.liked?1:-1;save();render(true)},
shareTh(){toast('Thesis link copied')},srchX(){toast('Opens an external page in the full app (demo).')},
copyAddr(el){if(navigator.clipboard)navigator.clipboard.writeText(el.dataset.v).then(()=>toast('Address copied'),()=>{});else toast(el.dataset.v)}
});
document.addEventListener('input',e=>{if(e.target.id==='thx')$('#thc').textContent=e.target.value.length+'/3000'});

Object.assign(ACT,{
tQuick(){const id=curTok(),t=DB[id];if(!t)return;if(t.kind==='perp'){openTrade(id,'buy');return}UI.qt=!UI.qt;render(true);setTimeout(()=>window.scrollTo(0,document.body.scrollHeight),30)},
qtClose(){UI.qt=false;render(true)},
qtBuy(el){const id=curTok(),t=DB[id];if(t.dead){toast('Buying is disabled: token rugged',1);return}const a=+el.dataset.v;const e=buyToken(id,a);if(e){toast(e,1);if(/Not enough/.test(e))depositSheet()}else{toast(`Bought ${usd(a)} of ${t.sym}`);buzz();render(true)}},
qtSell(el){const id=curTok(),t=DB[id];const e=sellToken(id,(+el.dataset.v)/100);if(e)toast(e,1);else{toast(`Sold ${el.dataset.v}% of ${t.sym}`);buzz();render(true)}},
qtSet(){const q=S.qt;sheet(`<h3>Quick Trades settings</h3><div class="mut" style="font-size:17px;margin:14px 0 8px">Buy amounts</div><div class="qr">${q.buy.map((v,i)=>`<input class="qin" id="qb${i}" inputmode="decimal" value="${v}">`).join('')}</div><div class="mut" style="font-size:17px;margin:14px 0 8px">Sell amounts</div><div class="qr">${q.sell.map((v,i)=>`<input class="qin" id="qs${i}" inputmode="numeric" value="${v}" aria-label="Sell percent">`).join('')}</div><div class="set" style="padding:16px 0"><div class="g"><div class="t" style="font-size:19px">Auto slippage</div><div class="d">Recommended for most swaps</div></div><button class="sw ${q.auto?'on':''}" id="qauto" onclick="this.classList.toggle('on');document.getElementById('qslip').disabled=this.classList.contains('on')"></button></div><div class="set" style="padding:10px 0;border:0"><div class="g"><div class="t" style="font-size:19px">Custom slippage</div><div class="d">Max. price movement allowed</div></div><div class="field" style="width:120px;margin:0;justify-content:center"><input id="qslip" inputmode="decimal" value="${q.slip}" ${q.auto?'disabled':''} style="text-align:right;width:60px"><span class="mut">%</span></div></div><div style="text-align:center"><button style="color:var(--acc2);font-weight:700;padding:10px" data-act="qtReset">${I('hist',15)} Reset to default</button></div><button class="cta acc" data-act="qtSave">Save</button>`)},
qtReset(){[1,5,25].forEach((v,i)=>$('#qb'+i).value=v);[25,50,100].forEach((v,i)=>$('#qs'+i).value=v);$('#qslip').value=15;$('#qslip').disabled=false;$('#qauto').classList.remove('on')},
qtSave(){const b=[0,1,2].map(i=>parseNum($('#qb'+i).value)),s=[0,1,2].map(i=>parseNum($('#qs'+i).value)),sl=parseNum($('#qslip').value),auto=$('#qauto').classList.contains('on');
if(b.some(v=>!(v>0))||s.some(v=>!(v>0&&v<=100))||(!auto&&!(sl>0&&sl<=100))){toast('Check your values: buy > 0, sell 1-100%, slippage 1-100%',1);return}
S.qt={buy:b.map(v=>Math.round(v*100)/100),sell:s,auto,slip:auto?S.qt.slip:sl};save();closeSheet();toast('Quick Trades saved');render(true)}
});
/* ---------- trader profiles (demo data) ---------- */
Object.assign(UI,{trN:null,trR:'24h',trState:'open',trKind:'all',trMore:false,trMin:0,trTypes:{Buy:true,Sell:true,Thesis:true},trSheetState:'open',send:null});
const BIOS=['Slow entries, patient exits.','Charts first, opinions second.','Sizing small until the trend is clear.','Learning in public. Not financial advice.','Mostly spot, sometimes perps.'];
const THESES=['Watching $S closely. Buyers keep showing up on every dip.\n\nStill observing.','$S looks oversold at these levels. Adding slowly.','Holding $S while volume stays healthy. Cutting if it fades.'];
const TRC={};
function trData(n){if(TRC[n])return TRC[n];const r=rng(hash('profile'+n)),R=()=>r();
const live=ALL.filter(t=>t.kind==='token'&&!t.dead).sort((a,b)=>b.mc0-a.mc0);const used=new Set();const take=()=>{let t;do{t=pool[Math.floor(R()*pool.length)]}while(used.has(t.id));used.add(t.id);return t};
const scale=Math.max(Math.abs(traderPnl(n,'30d')),3000);
const big=live.filter(t=>t.mc0>=scale*20),pool=big.length>=30?big:live.slice(0,30);
const mkPos=(t,v)=>({id:t.id,qty:v/t.p,entry:t.p/(1+(R()<.55?R()*1.2:-R()*.5))});
const pos=Array.from({length:7+Math.floor(R()*6)},(_,i)=>mkPos(take(),scale*(1.4/(i+1))*(.6+R()*.6)));
const perps=R()<.45?[{id:pick_(R,ALL.filter(t=>t.kind==='perp')).id,side:R()<.6?'long':'short',lev:[3,5,10][Math.floor(R()*3)],margin:scale*.04,entryK:1+(R()-.5)*.04}]:[];
perps.forEach(p=>p.entry=DB[p.id].p*p.entryK);
const closed=Array.from({length:9},()=>{const t=take(),pc=R()<.55?R()*180:-R()*70;return {id:t.id,pnl:scale*.05*R()*pc/50,pc,ago:1+Math.floor(R()*25)}});
const now=Date.now(),H=36e5;
const theses=pos.slice(0,3).map((p,i)=>({type:'Thesis',id:p.id,txt:THESES[i].replace('$S','$'+DB[p.id].sym),ts:now-(12+i*30)*H,likes:20+Math.floor(R()*150),views:900+Math.floor(R()*20000),older:3+Math.floor(R()*80),amt:p.qty*DB[p.id].p}));
const trades=Array.from({length:14},(_,i)=>{const t=DB[pos[Math.floor(R()*pos.length)].id];return {type:R()<.5?'Buy':'Sell',id:t.id,amt:Math.exp(Math.log(30)+R()*Math.log(600)),mc:t.mc*(.8+R()*.4),ts:now-(40+i*9+R()*5)*H}});
const addr=()=>'demo…'+Math.floor(R()*65536).toString(16).padStart(4,'0');
const history=Array.from({length:18},(_,i)=>{const t=DB[pos[Math.floor(R()*Math.min(4,pos.length))].id];return {sym:t.sym,qty:(1+R()*40)/t.p,from:addr(),ts:now-(i*23+R()*15)*6e4}});
return TRC[n]={name:n,bio:(ARCH[AR[n]]&&ARCH[AR[n]].bio)||BIOS[hash(n)%BIOS.length],following:5+Math.floor(R()*90),followers:TR[n]?.followers??200+Math.floor(R()*9000),hold:1+Math.floor(R()*20)+'d '+Math.floor(R()*23)+'h',count:50+Math.floor(R()*1500),joined:MON[Math.floor(R()*8)]+' 2026',cash:scale*(.02+R()*.08),pos,perps,closed,feed:[...theses,...trades].sort((a,b)=>b.ts-a.ts),history}}
function pick_(r,a){return a[Math.floor(r()*a.length)]}
const trPosVal=p=>p.qty*DB[p.id].p;
const trPerpVal=p=>Math.max(0,p.margin*(1+p.lev*(p.side==='long'?1:-1)*(DB[p.id].p/p.entry-1)));
const trEquity=d=>d.cash+d.pos.reduce((a,p)=>a+trPosVal(p),0)+d.perps.reduce((a,p)=>a+trPerpVal(p),0);
const trPct=(d,R)=>{const pnl=traderPnl(d.name,R);return pnl/Math.max(trEquity(d)-pnl,1)*100};
function trSeries(d,R){const end=trEquity(d),start=end-traderPnl(d.name,R),r=rng(hash('s'+d.name+R)),N=48,a=[];let w=0;for(let i=0;i<N;i++){const f=i/(N-1);w+=(r()-.5);a.push(start+(end-start)*f+w*Math.abs(end-start)*.12*Math.sin(f*Math.PI))}a[N-1]=end;return a}
const trTokRow=p=>{const t=DB[p.id],v=trPosVal(p),pc=(t.p/p.entry-1)*100;return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name)}</div><div class="sub">${abbr(p.qty)} ${esc(t.sym)}</div></div><div class="rt"><div class="px" data-trv="${esc(t.id)}" data-q="${p.qty}">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}">${pct(pc)}</div></div></div>`};
const trPerpRow=p=>{const t=DB[p.id],v=trPerpVal(p),pc=(v/p.margin-1)*100;return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.sym)}</div><div class="sub">${levChip(p.side,p.lev)}</div></div><div class="rt"><div class="px">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}">${pct(pc)}</div></div></div>`};
const trClosedRow=c=>{const t=DB[c.id];return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name)}</div><div class="sub">Closed ${c.ago}d ago</div></div><div class="rt"><div class="px ${c.pnl<0?'dn':'up'}">${sgn(c.pnl)}</div><div class="ch ${c.pc<0?'dn':'up'}">${pct(c.pc)}</div></div></div>`};
const trSeg=(act,v)=>`<div class="sw2">${[['open','Open ●'],['closed','Closed']].map(([k,l])=>`<button class="${v===k?'on':''}" data-act="${act}" data-v="${k}">${l}</button>`).join('')}</div>`;
function trHead(d){const n=d.name,on=S.follows.includes(n);return `<div class="prow" style="align-items:center">${tAv(n,64)}<div style="display:flex;gap:10px"><button class="trbtn" data-act="trSend" data-h="${esc(n)}" aria-label="Send cash">${I('send',19)}</button><button class="trbtn fl ${on?'on':''}" data-act="follow" data-h="${esc(n)}">${on?'Following':'Follow'}</button></div></div>
<div style="padding:10px 16px 0"><div style="font-size:22px;font-weight:800">${esc(n)}</div><div class="mut">@${esc(n.replace(/\s/g,''))} <span class="pill g">Demo</span> ${archTag(n)}</div><div style="margin-top:12px">${esc(d.bio)}</div></div>
<div class="stats2" style="padding-top:12px;font-size:13px"><span><b style="color:#fff">${d.following}</b> Following</span><span><b style="color:#fff" data-fc="${esc(n)}">${nf(folN(n),0)}</b> Followers</span></div>
<div class="stats2" style="padding-top:10px"><span>${I('clock',13)} ${d.hold} avg. hold</span><span>${I('swap',13)} ${abbr(d.count)} trades</span><span>${I('doc',13)} Joined ${d.joined}</span></div>`}
function traderSheet(h){if(h===S.user.username){closeSheet();go('profile');return}const d=trData(h);UI.trN=h;UI.tr=null;
const pnl=traderPnl(h,'24h'),pc=trPct(d,'24h'),open=UI.trSheetState==='open';
const rows=open?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).slice(0,3).map(trTokRow):d.closed.slice(0,3).map(trClosedRow);
sheet(`<div class="trsh">${trHead(d)}
<div style="display:flex;justify-content:space-between;align-items:flex-end;padding:16px 16px 0;border-top:1px solid var(--line);margin-top:14px"><div style="min-width:0"><div class="big trbig">${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} (${pct(pc)}) <span class="mut">24h</span></div></div><div style="flex:1 1 60px;min-width:0;max-width:130px;height:56px;margin-left:10px">${chartSvg(trSeries(d,'24h'),pnl>=0)}</div></div>
<div class="ph"><span>Top positions</span>${trSeg('trSheetSeg',UI.trSheetState)}</div><div class="list">${rows.join('')}</div>
<div class="pad"><button class="btn block" style="border:1px solid var(--line)" data-go="trader/${encodeURIComponent(h)}">View all positions</button></div></div>`)}
function trActivity(d){const list=d.feed.filter(f=>UI.trTypes[f.type]&&f.amt>=UI.trMin);if(!list.length)return emptyBox('Nothing matches your filters.');
return list.map(f=>{const t=DB[f.id],head=`<div class="top">${esc(d.name)}${f.type!=='Thesis'?chipT(f.type):''}<span class="ago">${ago(f.ts)}</span></div>`;
if(f.type!=='Thesis')return `<div class="fi">${tAv(d.name,32)}<div class="b">${head}<div class="ln" data-act="token" data-id="${esc(t.id)}">${ico(t,28)}<span>${esc(t.sym)}</span><span>$${abbr(f.amt)} <small>at</small> $${abbr(f.mc)} MC</span></div></div></div>`;
const p=d.pos.find(x=>x.id===f.id),v=trPosVal(p),g=v-p.qty*p.entry,liked=S.trLikes?.[d.name+f.id];
return `<div class="fi">${tAv(d.name,32)}<div class="b">${head}<div style="white-space:pre-line">${esc(f.txt)}</div><div class="cardx trpos" data-act="token" data-id="${esc(t.id)}">${ico(t,36)}<div style="flex:1"><small class="mut">Position</small><div style="font-weight:800">${esc(t.sym)}</div></div><div style="text-align:right"><b>${usd(v,0)}</b><div class="${g<0?'dn':'up'}" style="font-size:13px">${sgn(g)}</div></div></div><div class="tg" style="margin-top:10px;gap:18px"><button data-act="trLike" data-id="${esc(f.id)}" style="display:flex;gap:5px;align-items:center;${liked?'color:#6674ff':''}">${I('heart',17)} ${f.likes+(liked?1:0)}</button><span style="display:flex;gap:5px;align-items:center">${I('eye',17)} ${abbr(f.views)}</span><span>${f.older} older</span></div></div></div>`}).join('')}
function pgTrader(r){const n=decodeURIComponent(r[0]||'');if(!n)return pgHome();if(n===S.user.username)return pgProfile();
if(!TN.includes(n)&&!LBT.some(x=>x[0]===n))return `<div class="page">${emptyBox('Trader not found.')}</div>`;
if(UI.trN!==n){UI.trN=n;UI.trR='24h';UI.trState='open';UI.trKind='all';UI.trMore=false}
const d=trData(n),R=UI.trR,pnl=traderPnl(n,R),open=UI.trState==='open',k=UI.trKind;
let rows;if(open)rows=[...(k!=='perps'?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).map(trTokRow):[]),...(k!=='tokens'?d.perps.map(trPerpRow):[])];
else rows=k==='perps'?[]:d.closed.map(trClosedRow);
const shown=UI.trMore?rows:rows.slice(0,5);
return `<div class="page"><div class="hd"><button class="ibtn" data-act="tback" aria-label="Back">${I('back',22)}</button><span style="flex:1"></span><button class="ibtn" data-act="trShare" aria-label="Share">${I('share',19)}</button><button class="ibtn" data-act="trHist" aria-label="Trade history">${I('hist',19)}</button></div>
${trHead(d)}
<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:18px 16px 0;margin-top:14px;border-top:1px solid var(--line)"><div><div class="big trbig" data-treq>${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} <span class="mut">${R}</span></div></div><div class="sw2">${['24h','7d','30d'].map(x=>`<button class="${R===x?'on':''}" data-act="trRange" data-v="${x}">${x}</button>`).join('')}</div></div>
<div class="chart">${chartSvg(trSeries(d,R),pnl>=0)}</div>
<div class="cash"><span class="c">$</span><div class="g">Total cash<b>${usd(d.cash)}</b></div></div>
<div class="ph"><span>Positions (${rows.length})</span>${trSeg('trSeg',UI.trState)}</div>
<div class="chips" style="padding-top:2px">${[['all','All'],['tokens','Tokens'],['perps','Perps']].map(([x,l])=>`<button class="chip ${k===x?'on':''}" data-act="trKind" data-v="${x}">${l}</button>`).join('')}</div>
<div class="list">${shown.join('')||`<div class="empty" style="padding:26px 0">No ${open?'open':'closed'} positions</div>`}</div>
${rows.length>5?`<div style="text-align:center;padding:8px"><button class="chip on" data-act="trShowMore">${UI.trMore?'Show less':'Show more'}</button></div>`:''}
<div class="ph" style="border-top:1px solid var(--line);margin-top:8px"><span>Activity</span><button class="ibtn" data-act="trFilter" aria-label="Filter activity">${I('filt',18)}</button></div>
<div id="trAct">${trActivity(d)}</div></div>`}
function trFilterSheet(){const types=[['Buy','Buys'],['Sell','Sells'],['Thesis','Theses']],any=Object.values(UI.trTypes).some(Boolean);
sheet(`<div style="display:flex;align-items:center"><span style="width:48px"></span><h3 style="flex:1">Filters</h3><button class="mut" style="width:48px" data-act="trReset">Reset</button></div><div style="margin:12px 0 8px;font-weight:700">Minimum size</div><div class="grp">${[[0,'All'],[100,'>$100'],[1000,'>$1K'],[10000,'>$10K']].map(([v,l])=>`<button class="opt ${UI.trMin===v?'on':''}" data-act="trMinSize" data-v="${v}">${l}</button>`).join('')}</div><div class="rl" style="border:0;margin-top:12px"><span class="mut">Feed type</span><button style="color:var(--acc2);font-weight:700" data-act="trAll">${any?'Deselect all':'Select all'}</button></div>${types.map(([k,l])=>`<label class="rl" style="border:0"><span>${l}</span><input type="checkbox" class="trck" data-k="${k}" ${UI.trTypes[k]?'checked':''}></label>`).join('')}<button class="btn block" style="border:1px solid var(--line);margin-top:10px" data-act="closeSheet">Close</button>`)}
const trRefresh=()=>{const e=$('#trAct');if(e&&UI.trN)e.innerHTML=trActivity(trData(UI.trN))};
/* send cash with keypad */
function sendKeypad(to){UI.send={to,v:''};UI.tr=null;drawSend();$('.sheet').classList.add('full')}
function drawSend(){const s=UI.send,cash=S.cash.tokens,a=parseNum(s.v),ok=a>0&&a<=cash+1e-9;
sheet(`<div class="trsend"><div style="display:flex;gap:12px;align-items:center">${tAv(s.to,48)}<div><b>${esc(s.to)}</b><div class="mut" style="font-size:13px">@${esc(s.to.replace(/\s/g,''))}</div></div></div>
<div class="amtbig"><div class="${s.v?'':'dim'}">$${esc(s.v||'0')}</div><button class="chip on" data-act="cashSheet">$ Cash balance ›</button></div>
<div class="q">${[10,25,50,100].map(p=>`<button data-act="kpPct" data-v="${p}">${p===100?'Max':p+'%'}</button>`).join('')}</div>
<div class="kp">${['1','2','3','4','5','6','7','8','9','.','0','del'].map(k=>`<button data-act="kp" data-v="${k}" aria-label="${k==='del'?'Delete':k}">${k==='del'?'⌫':k}</button>`).join('')}</div>
<div class="mut" style="font-size:13px;margin:8px 0">${usd(cash)} available</div>
<button class="btn block ${ok?'pri':''}" data-act="kpSend" ${ok?'':'disabled'}>${!(a>0)?'Enter an amount':ok?'Send '+usd(a):'Not enough cash'}</button></div>`);
$('.sheet').classList.add('full')}
function kpPress(k){const s=UI.send;if(!s)return;let v=s.v;if(k==='del')v=v.slice(0,-1);else if(k==='.'){if(!v.includes('.'))v=(v||'0')+'.'}else if(v==='0')v=k;else if(/\.\d\d$/.test(v)||v.replace(/\..*/,'').length>=9&&!v.includes('.'))return;else v+=k;s.v=v;drawSend()}
Object.assign(ACT,{
trader(el){traderSheet(el.dataset.h)},
trSheetSeg(el){UI.trSheetState=el.dataset.v;traderSheet(UI.trN)},
trRange(el){UI.trR=el.dataset.v;render(true)},trSeg(el){UI.trState=el.dataset.v;UI.trMore=false;render(true)},trKind(el){UI.trKind=el.dataset.v;UI.trMore=false;render(true)},trShowMore(){UI.trMore=!UI.trMore;render(true)},
trShare(){const l=`${BRAND.toLowerCase()}.app/${UI.trN.replace(/\s/g,'')}`;if(navigator.clipboard)navigator.clipboard.writeText(l).then(()=>toast('Profile link copied'),()=>toast(l));else toast(l)},
trHist(){const d=trData(UI.trN);sheet(`<h3>Trade history</h3><div class="sd">@${esc(d.name.replace(/\s/g,''))} · demo data</div>${d.history.map(x=>`<div class="rl"><span><b>Received</b><div class="mut" style="font-size:11px">${dt(x.ts)}</div></span><span style="text-align:right"><b><span class="up">+</span>${abbr(x.qty)} ${esc(x.sym)}</b><div class="mut" style="font-size:11px">From ${x.from}</div></span></div>`).join('')}`);$('.sheet').classList.add('full')},
trLike(el){S.trLikes=S.trLikes||{};const k=UI.trN+el.dataset.id;S.trLikes[k]=!S.trLikes[k];save();trRefresh()},
trFilter(){trFilterSheet()},
trMinSize(el){UI.trMin=+el.dataset.v;trFilterSheet();trRefresh()},
trAll(){const on=!Object.values(UI.trTypes).some(Boolean);UI.trTypes={Buy:on,Sell:on,Thesis:on};trFilterSheet();trRefresh()},
trReset(){UI.trMin=0;UI.trTypes={Buy:true,Sell:true,Thesis:true};trFilterSheet();trRefresh()},
trSend(el){sendKeypad(el.dataset.h)},
kp(el){kpPress(el.dataset.v)},
kpPct(el){const c=S.cash.tokens*(+el.dataset.v)/100;UI.send.v=c>=.01?String(Math.floor(c*100+1e-6)/100):'';drawSend()},
kpSend(){const s=UI.send,a=parseNum(s.v);if(!(a>0&&a<=S.cash.tokens+1e-9))return;S.cash.tokens=Math.max(0,S.cash.tokens-a);S.xfer.unshift({type:'Send',amt:-a,via:'to @'+s.to,ts:Date.now()});save();closeSheet();UI.send=null;toast(`Sent ${usd(a)} to @${s.to}`);render(true)}
});
document.addEventListener('change',e=>{if(e.target.classList.contains('trck')){UI.trTypes[e.target.dataset.k]=e.target.checked;trFilterSheet();trRefresh()}});
PAGES.trader=pgTrader;
function showLogin(){if($('#login'))return;const d=document.createElement('div');d.id='login';d.className='login';d.innerHTML=`<img src="${IMG.LOGO}" alt=""><h1>${BRAND}</h1><p>Trade tokens and perps, follow top traders and climb the leaderboard. Demo build with simulated markets.</p><button class="btn pri" style="padding:14px 34px" data-act="doLogin">Enter demo account</button>`;document.body.appendChild(d)}
/* ---------- router/render ---------- */
function go(h){if(location.hash==='#/'+h)render();else location.hash='#/'+h}
function render(keep){const h=location.hash.replace(/^#\/?/,'')||'home';const [p,...r]=h.split('/');const fn=PAGES[p]||pgHome;const y=window.scrollY;
const q=$('#sq');const hadSq=q&&document.activeElement===q;
$('#main').innerHTML=fn(r);document.body.classList.toggle('tok',p==='token'||p==='trader');
$$('[data-nav]').forEach(b=>{const k=b.dataset.nav;b.classList.toggle('on',k===p||(k==='profile'&&(p==='rewards'||p==='settings')))});
if(keep)window.scrollTo(0,y);else window.scrollTo(0,0);
bindPage(p,r);updateDom();rail()}
function bindPage(p,r){const sq=$('#sq');if(sq){sq.addEventListener('input',()=>{UI.sq=sq.value;$('#sres').innerHTML=searchResults()});}
const pq=$('#pq');if(pq)pq.addEventListener('input',()=>{UI.pQ=pq.value;render(true);const n=$('#pq');n.focus();n.setSelectionRange(n.value.length,n.value.length)});
if(p==='settings'&&r[0]==='profile'){const f=()=>{const u=S.user;const d=$('#e_username').value.replace(/^@/,'')!==u.username||$('#e_name').value!==u.name||$('#e_bio').value!==u.bio;$('#saveP').disabled=!d;$('#saveP').style.background=d?'var(--acc)':'#171724';$('#bc').textContent=$('#e_bio').value.length+' / 160'};['e_username','e_name','e_bio'].forEach(i=>$('#'+i).addEventListener('input',f));
$('#fpick').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{S.user[e.target.dataset.t]=rd.result;save();render(true);toast('Image updated')};rd.readAsDataURL(file)})}
if(p==='settings'&&r[0]==='taxes'){const m=$('#taxm');const f=()=>{const ok=/^\S+@\S+\.\S+$/.test(m.value);$('#taxb').style.background=ok?'var(--acc)':'#171724'};m.addEventListener('input',f);f()}}
function rail(){const el=$('#rail');if(!el)return;const g=[...ALL].filter(t=>t.kind==='token'&&t.chg<5000).sort((a,b)=>b.chg-a.chg).slice(0,5);
el.innerHTML=`<div class="mini"><div class="l">Portfolio</div><div class="v" data-total>${money(total())}</div><div class="d24" data-d24></div><button class="btn pri sm" style="margin-top:12px;width:100%" data-act="deposit">${t_('deposit')}</button></div><div><h4>Top movers</h4>${g.map(t=>`<div class="row" data-act="token" data-id="${esc(t.id)}" style="padding:8px">${ico(t,32)}<div class="mid"><div class="nm">${esc(t.sym)}</div></div><div class="rt"><div class="ch up" data-c="${esc(t.id)}">${pct(t.chg)}</div></div></div>`).join('')}</div><div><h4>Live trades</h4>${FEED.filter(f=>!UI.fHidden.includes(f.type)).slice(0,5).map(f=>`<div class="rl"><span>${esc(f.tr)} <span class="mut">${f.type}</span> ${esc((DB[f.id]||{}).sym||f.id)}</span><span class="mut" data-ago="${f.ts}">${ago(f.ts)}</span></div>`).join('')}</div>`}
/* ---------- live updates ---------- */
function updateDom(){
$$('[data-trv]').forEach(e=>{const t=DB[e.dataset.trv];if(t)e.textContent=usd(t.p*+e.dataset.q)});
{const e=$('[data-treq]');if(e&&UI.trN)e.innerHTML=money(trEquity(trData(UI.trN)))}
$$('[data-p]').forEach(e=>{const t=DB[e.dataset.p];if(!t)return;const s=fmtP(t.p);if(e.textContent!==s){const old=e._v||t.p;e.textContent=s;e.classList.remove('flash-up','flash-dn');void e.offsetWidth;e.classList.add(t.p>=old?'flash-up':'flash-dn');e._v=t.p}});
$$('[data-c]').forEach(e=>{const t=DB[e.dataset.c];if(!t)return;e.textContent=pct(t.chg);e.className=e.className.replace(/\b(up|dn)\b/g,'')+' '+(t.chg>=0?'up':'dn')});
$$('[data-mc]').forEach(e=>{const t=DB[e.dataset.mc];if(t)e.textContent='$'+abbr(t.mc)+' MC'});
$$('[data-pv]').forEach(e=>{const p=S.pos.find(x=>x.uid===e.dataset.pv);if(p)e.textContent=usd(val(p))});
$$('[data-pp]').forEach(e=>{const p=S.pos.find(x=>x.uid===e.dataset.pp);if(!p)return;const c=(val(p)/cost(p)-1)*100;e.textContent=pct(c);e.className='ch '+(c<0?'dn':'up')});
$$('[data-total]').forEach(e=>e.innerHTML=money(total()));
const d=d24();$$('[data-d24]').forEach(e=>{e.className='d24 '+(d<0?'dn':'up');e.innerHTML=`${sgn(d)} <span class="mut">24h</span>`});
$$('[data-tc]').forEach(e=>{const t=DB[e.dataset.tc];if(t&&!t.dead){e.textContent=tcText(t);e.className=t.chg>=0?'up':'dn'}});$$('[data-mcb]').forEach(e=>{const t=DB[e.dataset.mcb];if(t)e.textContent='$'+abbr(t.mc)});{const tc=$('#tchart');const t=tc&&DB[curTok()];if(t&&!t.dead)tc.innerHTML=chartHTML(t)}
$$('[data-spark]').forEach(e=>{const t=DB[e.dataset.spark];if(t)e.innerHTML=sparkSvg(t)});{const ab=$('#abTx'),t=ab&&DB[curTok()];if(t)ab.innerHTML=txBlock(t)}
$$('[data-ago]').forEach(e=>e.textContent=ago(+e.dataset.ago));
const pc=$('#pchart');if(pc&&/profile/.test(location.hash+(location.hash?'':'x'))){const s=series(UI.pRange);pc.innerHTML=chartSvg(s.a,s.delta>=0);const r=$('[data-d24r]');if(r){r.className='d24 '+(s.delta>=0?'up':'dn');r.innerHTML=`${sgn(s.delta)} <span class="mut">${UI.pRange}</span>`}}
}
let tickN=0;
function tick(){tickN++;for(const t of ALL){if(t.dead)continue;if(!isMeme(t)){const d=(Math.random()-.5)*2*t.vola;t.p=Math.max(t.p*(1+d),1e-12);if(t.kind==='token')t.mc=t.mc0*(t.p/t.p0);t.chg=(t.p/t.base-1)*100}t.h.push(t.p);if(t.h.length>90)t.h.shift()}
checkPerps();recordEquity();saveMkt();saveBots();
if(!document.hidden){updateDom();if(tickN%4===0){rail();checkLb()}}}
/* ---------- NPC bot traders ----------
 * Memecoin prices only move through trades (bots + anonymous holders), never a random walk.
 * Each memecoin has a hidden quality: long-term (grows toward a cap) or trash (fades after its death MC).
 * Bots differ in how well they read that quality, their size, and their entry/exit rules. */
const ARCH={
pro:{ic:'📈',lbl:'Pro',n:10,rate:.8,fol:[5000,150000],bio:'Patient entries, scaled exits, always keep a moon bag.'},
degen:{ic:'🎰',lbl:'Degen',n:14,rate:1.5,fol:[10,100],bio:'Small bags, big dreams. Copying the leaderboard.'},
sniper:{ic:'🎯',lbl:'Sniper',n:8,rate:1,fol:[300,3000],bio:'First in at the lowest MC, out at 5x.'},
whale:{ic:'🐋',lbl:'Whale',n:4,rate:.25,fol:[2000,25000],bio:'Rarely trades. Long-term plays only.'},
fomo:{ic:'🔥',lbl:'FOMO',n:12,rate:1,fol:[50,800],bio:'If it is pumping, I am in.'},
dip:{ic:'🩹',lbl:'Dip buyer',n:6,rate:.6,fol:[100,2000],bio:'Buying dead charts and bringing them back.'},
dev:{ic:'🛠️',lbl:'Dev',n:4,rate:.4,fol:[500,5000],bio:'Building my own token. Holding, mostly.'}};
const AO={kv4rl:'whale',thinvalue:'whale',YetzerHaraTrap:'whale','0xForgivable':'whale',ColossalResurrection:'pro',leo:'pro'};
const AR={};{const left=[];for(const k in ARCH)for(let i=0;i<ARCH[k].n;i++)left.push(k);
for(const n in AO){AR[n]=AO[n];left.splice(left.indexOf(AO[n]),1)}
TN.filter(n=>!AR[n]).sort((a,b)=>hash(a)-hash(b)).forEach((n,i)=>AR[n]=left[i%left.length])}
const archOf=n=>AR[n]||'degen';
for(const n of TN){const f=ARCH[archOf(n)].fol,r=rng(hash('fol'+n));TR[n].followers=Math.floor(f[0]+(f[1]-f[0])*r()*r())}
const archIc=n=>AR[n]?`<span title="${ARCH[archOf(n)].lbl}" style="font-size:12px">${ARCH[archOf(n)].ic}</span>`:'';
const archTag=n=>AR[n]?`<span class="pill">${ARCH[archOf(n)].ic} ${ARCH[archOf(n)].lbl}</span>`:'';
/* hidden token quality */
const MAJOR=new Set(LISTS.crypto);
const isMeme=t=>!!t&&t.kind==='token'&&!MAJOR.has(t.id);
const Q={};for(const t of ALL){if(!isMeme(t))continue;const r=rng(hash('q'+t.id)),long=r()<(t.vf?.8:.22),d=[60000,86000,127000][Math.floor(r()*3)]*(.9+r()*.2);
Q[t.id]={long,deathMc:long?Infinity:t.mc0>d*.9?t.mc0*(1.2+r()*.8):d,cap:long?t.mc0*(4+r()*20):Infinity}}
const ACC={pro:.88,whale:1,dip:.6,dev:1};
const seesLong=(n,t)=>{const q=Q[t.id];if(!q)return false;return rng(hash(n+'|'+t.id))()<(ACC[archOf(n)]||.5)?q.long:!q.long};
/* bot state, saved across reloads */
const BOTK='apex-demo-bots-v1';
const NH={},NP={},CROWD=[],BS={peak:{},st:{}};
(()=>{let b;try{b=JSON.parse(localStorage.getItem(BOTK))}catch(e){}if(!b)return;
if(b.h)for(const n in b.h)if(TR[n])NH[n]=Object.fromEntries(Object.entries(b.h[n]).filter(([id,h])=>DB[id]&&h&&h.qty>0&&isFinite(h.qty)));
if(b.peak)BS.peak=b.peak;if(b.st)BS.st=b.st})();
const saveBots=()=>{if(wiping)return;try{localStorage.setItem(BOTK,JSON.stringify({h:NH,peak:BS.peak,st:BS.st}))}catch(e){}};
window.addEventListener('pagehide',saveBots);
const nh=n=>NH[n]||(NH[n]={});
const stat=n=>BS.st[n]||(BS.st[n]={real:0,w:0,l:0});
const faded=t=>!!BS.peak[t.id];
const mins=ts=>(Date.now()-ts)/6e4;
const liveTok=()=>ALL.filter(t=>t.kind==='token'&&!t.dead);
const memes=()=>ALL.filter(t=>isMeme(t)&&!t.dead);
const nCount=n=>Object.keys(nh(n)).length;
const ratio=(n,id)=>{const h=nh(n)[id];return h?DB[id].p/h.p0:1};
const rise=(t,k=10)=>{const a=t.h,o=a[Math.max(0,a.length-1-k)];return o?t.p/o:1};
const quiet=t=>{const a=LIVE_TX[t.id];return !a||!a.length||Date.now()-a[a.length-1].ts>12e4};
const THX=['$S looks like the cleanest chart on the board. Starting a position here.','Team is shipping and the socials are real. $S is my long-term bag.','Accumulating $S slowly. This one has legs.','$S just reclaimed support. Adding here.','Volume on $S keeps climbing while MC stays low. Still early.'];
const DGX=['$S to the moon 🚀','$S 100x easy, trust me','aping $S, NFA','$S is the next big one','last $S bag, wish me luck'];
const say=(a,t)=>pick(a).replace(/\$S/g,'$'+t.sym);
function nBuy(n,t,usd,note,cap=.08){if(!t||t.dead)return null;usd=Math.min(usd,cap*depth(t));if(!(usd>=2))return null;
const k=quoteBuy(t,usd),mcAt=t.mc*k.px/t.p,H=nh(n),h=H[t.id]||(H[t.id]={qty:0,cost:0,mc:0,p0:k.px,ts:Date.now(),tp:0,adds:0,rp:0});
h.mc=(h.mc*h.cost+mcAt*usd)/(h.cost+usd);h.p0=(h.p0*h.cost+k.px*usd)/(h.cost+usd);h.qty+=k.qty;h.cost+=usd;
movePrice(t,k.move);noteTx(t.id,true,usd);return {tr:n,type:'Buy',id:t.id,amt:usd,at:mcAt,ak:'mc',note,ts:Date.now()}}
function nSell(n,id,frac,note){const t=DB[id],H=nh(n),h=H[id];if(!t||!h)return null;let q=h.qty*Math.min(frac,1),k=quoteSell(t,q);
if(k.impact>.15){q*=.15/k.impact;k=quoteSell(t,q)}
const f=q/h.qty,c=h.cost*f,mcAt=t.mc,full=f>=.97,s=stat(n);h.qty-=q;h.cost-=c;h.rp=(h.rp||0)+k.out-c;s.real+=k.out-c;
if(full){delete H[id];h.rp>=0?s.w++:s.l++}
movePrice(t,k.move);noteTx(id,false,k.out);return {tr:n,type:full?'Sell':'Reduced',id,amt:k.out,at:mcAt,ak:'mc',note,ts:Date.now()}}
const nPnl=p=>{const t=DB[p.id];return(t.p/p.entry-1)*(p.side==='long'?1:-1)*p.lev};
function nPerp(n,t,margin,lev,side,note){if(NP[n]||!t||t.kind!=='perp')return null;lev=Math.min(lev,t.lev);NP[n]={id:t.id,side,lev,margin,entry:t.p,ts:Date.now()};
return {tr:n,type:'Opened',id:t.id,amt:margin*lev,at:t.p,ak:'px',lev,side,note,ts:Date.now()}}
function nPerpClose(n,note){const p=NP[n];if(!p)return null;const t=DB[p.id],liq=isLiq(p),v=liq?0:Math.max(0,p.margin*(1+nPnl(p))),pnl=v-p.margin;delete NP[n];stat(n).real+=pnl;
return {tr:n,type:liq?'Liquidated':'Closed',id:p.id,amt:p.margin*p.lev,at:t.p,ak:'px',lev:p.lev,side:p.side,pnl,pct:pnl/p.margin*100,note,ts:Date.now()}}
/* a callout from a pro with 5K+ followers makes copy traders follow within 5-60s */
function callout(n,t){const f=TR[n].followers;if(f<5000)return;for(let i=0,k=Math.min(10,1+Math.floor(f/12000));i<k;i++)CROWD.push({at:Date.now()+rnd(5,60)*1e3,id:t.id,by:n})}
const B={
/* reads quality well, buys in tranches, sells 25% at 2x/3x/5x/10x and keeps a moon bag */
pro(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.15||r<-.1||mins(p.ts)>8)return nPerpClose(n)}
const H=nh(n),L=[2,3,5,10];for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0;
if(t.dead||faded(t)||r<.65)return nSell(n,id,1,r<.65?'Stopped out':'Taking the exit');
if(h.tp<L.length&&r>=L[h.tp]){h.tp++;return nSell(n,id,.25,`Took profit at ${L[h.tp-1]}x, holding the rest`)}
if(h.adds<3&&r>.9&&r<1.6&&Math.random()<.15){h.adds++;return nBuy(n,t,rnd(200,2500),'Adding to position')}}
if(!NP[n]&&Math.random()<.2){const t=pick(ALL.filter(x=>x.kind==='perp'));return nPerp(n,t,rnd(800,6000),pick([3,5,10]),t.chg+rnd(-6,6)>=0?'long':'short')}
if(nCount(n)>=4||Math.random()<.4)return null;const c=memes().filter(t=>!H[t.id]&&!faded(t)&&seesLong(n,t)&&t.mc<Q[t.id].cap*.4);if(!c.length)return null;
const t=pick(c),thesis=TR[n].followers>=5000&&Math.random()<.7,it=nBuy(n,t,rnd(300,3000),thesis?'Thesis: '+say(THX,t):'Starter position');if(it&&thesis)callout(n,t);return it},
/* $2-$100 tickets, chases green candles, paper hands; callouts have no effect */
degen(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.5||r<-.4||mins(p.ts)>3)return nPerpClose(n)}
const H=nh(n);for(const id in H){const r=ratio(n,id);if(r<.8||r>1.3||mins(H[id].ts)>1+hash(n+id)%4)return nSell(n,id,1,r<.8?'Paper handed':null)}
if(!NP[n]&&Math.random()<.3)return nPerp(n,pick(ALL.filter(x=>x.kind==='perp')),rnd(2,100),pick([20,25,40,50]),Math.random()<.5?'long':'short');
if(nCount(n)>=4)return null;const m=memes().filter(t=>!H[t.id]),hot=m.filter(t=>rise(t)>1.05),c=hot.length&&Math.random()<.6?hot:m;if(!c.length)return null;
const t=pick(c);return nBuy(n,t,rnd(2,100),Math.random()<.25?'Thesis: '+say(DGX,t):null)},
/* buys the lowest MC tokens with size, sells everything at ~5x */
sniper(n){const H=nh(n);for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0,tg=4.5+(hash(n+id)%11)/10;
if(r>=tg)return nSell(n,id,1,`Hit ${tg.toFixed(1)}x, out`);if(r<.5||(mins(h.ts)>30&&r<1.5)||faded(t))return nSell(n,id,1,'Bailing')}
if(nCount(n)>=3||Math.random()<.5)return null;const c=memes().filter(t=>t.mc<20000&&!H[t.id]&&!faded(t));return c.length?nBuy(n,pick(c),rnd(400,1000),'Sniped early',.25):null},
/* rare, large, only tokens it reads as long-term */
whale(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.12||r<-.08||mins(p.ts)>10)return nPerpClose(n)}
const H=nh(n),L=[4,8];for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0;
if(t.dead||faded(t)||r<.5)return nSell(n,id,1,'Exiting');if(h.tp<L.length&&r>=L[h.tp]){h.tp++;return nSell(n,id,.3,'Trimming, still holding long term')}}
if(Math.random()<.6)return null;
if(!NP[n]&&Math.random()<.3){const l=ALL.filter(x=>x.kind==='perp'&&/^(BTC|ETH|ANT|HYPE)$/.test(x.sym));return nPerp(n,pick(l),rnd(15000,120000),pick([3,5,10]),Math.random()<.6?'long':'short')}
if(nCount(n)>=3)return null;const c=memes().filter(t=>!H[t.id]&&!faded(t)&&t.mc>=5e5&&seesLong(n,t));return c.length?nBuy(n,pick(c),rnd(15000,80000),'Long-term hold',.2):null},
/* only buys what is already pumping, panic sells */
fomo(n){const H=nh(n);for(const id in H){const r=ratio(n,id);if(r<.85)return nSell(n,id,1,'Panic sold');if((r>1.25&&Math.random()<.5)||mins(H[id].ts)>6)return nSell(n,id,1)}
if(nCount(n)>=2||Math.random()<.3)return null;const c=memes().filter(t=>!H[t.id]&&rise(t,20)>1.1).sort((a,b)=>rise(b,20)-rise(a,20)).slice(0,6);return c.length?nBuy(n,pick(c),rnd(50,600),'Chasing the pump'):null},
/* buys tokens far below their high or with no recent trades; sometimes starts a revival */
dip(n){const H=nh(n);for(const id in H){const h=H[id],r=DB[id].p/h.p0;
if(r>=3)return nSell(n,id,1,'Revival paid off');if(r>=2&&h.tp<1){h.tp=1;return nSell(n,id,.5,'Took half off the bounce')}if(r<.6||(mins(h.ts)>25&&r<1.1))return nSell(n,id,1,'Still dead, moving on')}
if(nCount(n)>=3||Math.random()<.5)return null;const c=memes().filter(t=>!H[t.id]&&(t.p<(t.hi||t.p)*.4||quiet(t)));if(!c.length)return null;
const t=pick(c),it=nBuy(n,t,rnd(100,1500),'Buying the dip');
if(it&&Math.random()<(Q[t.id].long?.25:.04)){it.note='Trying to revive '+t.sym;for(let i=0,k=3+Math.floor(Math.random()*4);i<k;i++)CROWD.push({at:Date.now()+rnd(8,90)*1e3,id:t.id,by:n,rev:1})}return it},
/* team member of one long-term token: holds, small profit taking, buybacks */
dev(n){const pool=memes().filter(t=>Q[t.id].long&&t.mc0<5e6).sort((a,b)=>a.id<b.id?-1:1);if(!pool.length)return null;const t=pool[hash(n)%pool.length],h=nh(n)[t.id];
if(!h)return nBuy(n,t,rnd(300,1500),'Dev allocation');const r=t.p/h.p0;
if(r>=3&&h.tp<3&&Math.random()<.3){h.tp++;return nSell(n,t.id,.15,'Dev took a little profit')}
return Math.random()<.08?nBuy(n,t,rnd(100,500),'Dev buyback'):null}};
/* unnamed holders: small trades, biased up for long-term tokens under their cap, down for faded trash */
function anonFlow(){const m=memes();if(!m.length)return;const t=pick(m),q=Q[t.id],f=faded(t),pBuy=f?.25:q.long&&t.mc<q.cap?.56:.48,usd=Math.min(rnd(20,300),.05*depth(t));
if(Math.random()<pBuy){const k=quoteBuy(t,usd);movePrice(t,k.move);noteTx(t.id,true,usd)}else{const k=quoteSell(t,usd/t.p);movePrice(t,k.move);noteTx(t.id,false,k.out)}}
function pickN(f){let tot=0;const c=TN.filter(f).map(n=>[n,tot+=ARCH[archOf(n)].rate]),x=Math.random()*tot;return (c.find(e=>e[1]>=x)||c[c.length-1]||[])[0]}
function npcStep(){const out=[],now=Date.now();
for(const t of memes()){const q=Q[t.id];t.hi=Math.max(t.hi||Math.max(t.p0,t.base),t.p);if(!q.long&&!BS.peak[t.id]&&t.mc>=q.deathMc)BS.peak[t.id]=1}
for(let i=CROWD.length-1;i>=0;i--)if(CROWD[i].at<=now){const c=CROWD.splice(i,1)[0],t=DB[c.id];if(!t||t.dead)continue;
const n=pickN(x=>/^(degen|fomo)$/.test(archOf(x))&&x!==c.by);if(!n)continue;
const it=nBuy(n,t,archOf(n)==='fomo'?rnd(50,600):rnd(2,100),c.rev?'Joining the revival':'Copying '+c.by);if(it)out.push(it)}
for(let a=0;a<3;a++){let it=null;for(let k=0;k<12&&!it;k++){const n=pickN(()=>true);it=B[archOf(n)](n)}if(it)out.push(it)}
anonFlow();anonFlow();return out}
/* ---------- player followers ----------
 * Bots follow the player for: realized profit, time spent on the 24h leaderboard, and theses that work out.
 * Gains are deterministic and linear in profit (splitting a sale does not farm more), capped per day.
 * Big losses and failed theses cost a few followers. At 5K+ followers a thesis triggers copy trades. */
const FOL={perUsd:.05,minUsd:5,lossPerUsd:.02,lossMaxFrac:.02,capBase:300,capFrac:.15,callFol:5000,callGap:36e5,lbPerMin:[1,10]};
const dayKey=()=>new Date().toISOString().slice(0,10);
function folInit(){if(!Number.isFinite(S.followers)||S.followers<0)S.followers=1;S.followers=Math.floor(S.followers);if(!Number.isFinite(S.folFrac))S.folFrac=0;
if(!Array.isArray(S.fans))S.fans=[];S.fans=S.fans.filter(n=>TR[n]);if(!S.folDay||S.folDay.d!==dayKey())S.folDay={d:dayKey(),n:0};if(!S.lastCall||typeof S.lastCall!=='object')S.lastCall={}}
folInit();
const folCap=()=>Math.floor(FOL.capBase+FOL.capFrac*S.followers);
/* adds (or removes) followers, keeps fractions, respects the daily cap for gains; returns whole followers changed */
function addFollowers(x,why){folInit();if(!Number.isFinite(x)||x===0)return 0;
if(x>0)x=Math.min(x,Math.max(0,folCap()-S.folDay.n));
let tot=S.folFrac+x,whole=tot>=0?Math.floor(tot):Math.ceil(tot);S.folFrac=tot-whole;
if(whole<0)whole=-Math.min(-whole,S.followers);
if(!whole){save();return 0}
S.followers+=whole;if(whole>0){S.folDay.n+=whole;folNotify(whole,why)}else{S.fans.splice(0,Math.min(-whole,S.fans.length))}
save();return whole}
function folNotify(k,why){const pool=TN.filter(n=>!S.fans.includes(n)).sort((a,b)=>(ARCH[archOf(b)].rate)-(ARCH[archOf(a)].rate)||hash(a+S.followers)-hash(b+S.followers));
const names=pool.slice(0,Math.min(k,3));S.fans.push(...names);
const who=names.length?names[0]+(k>1?` and ${nf(k-1,0)} other${k>2?'s':''}`:''):`${nf(k,0)} trader${k>1?'s':''}`;
const msg=`${who} started following you${why?' · '+why:''}`;
if(S.nt.enable&&!S.nt.pause){S.notifs.unshift({t:msg,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);toast(msg)}}
/* called for every realized sale/close of the player */
function folOnRealized(pnl,cost){if(!Number.isFinite(pnl)||!Number.isFinite(cost)||cost<=0)return 0;
if(pnl>=FOL.minUsd){const pct=pnl/cost*100,m=1+Math.min(3,Math.log2(1+Math.max(0,pct)/100));return addFollowers(pnl*FOL.perUsd*m,pct>=100?`${(1+pct/100).toFixed(1)}x trade`:'profitable trade')}
if(pnl<=-FOL.minUsd&&pnl/cost<=-.3){const lose=Math.min(-pnl*FOL.lossPerUsd,S.followers*FOL.lossMaxFrac);return addFollowers(-lose)}
return 0}
/* leaderboard: top of the board earns 10 followers/min, bottom 1/min; at most 5 min credited per tick */
function folLbTick(now=Date.now()){const last=S.folLbTs||now;S.folLbTs=now;const m=myRank('24h');if(m.rank==null)return 0;
const mins=Math.min(5,Math.max(0,(now-last)/6e4)),N=Math.max(2,LBT.length),[lo,hi]=FOL.lbPerMin,rate=lo+(hi-lo)*(N-m.rank)/(N-1);
return addFollowers(rate*mins,`#${m.rank} on the leaderboard`)}
/* thesis: views grow with followers; 2x after posting wins followers, -50% loses some */
function folThesisTick(now=Date.now()){let d=0;for(const id in S.thesis){const t=DB[id];if(!t)continue;for(const th of S.thesis[id]){if(!th||!Number.isFinite(th.mc)||th.mc<=0)continue;
const age=(now-th.ts)/864e5;if(age>7||t.dead)continue;
th.vf=(th.vf||0)+(.05+S.followers*.002)*Math.exp(-age);const w=Math.floor(th.vf);th.vf-=w;th.views=(th.views||0)+w;th.likes=Math.max(th.likes||0,Math.floor(th.views*.06)+(th.liked?1:0));
if(!th.up&&t.mc>=th.mc*2){th.up=1;d+=addFollowers(Math.min(5+th.views*.05,50+S.followers*.2),`your $${t.sym} thesis did 2x`)}
else if(!th.dn&&!th.up&&t.mc<=th.mc*.5&&now-th.ts>6e5){th.dn=1;d+=addFollowers(-Math.min(Math.max(1,th.views*.01),S.followers*FOL.lossMaxFrac))}}}
return d}
/* a thesis from a 5K+ account makes copy traders buy (max once per token per hour) */
function folCallout(id,now=Date.now()){const t=DB[id];if(!t||t.dead||t.kind!=='token'||S.followers<FOL.callFol||now-(S.lastCall[id]||0)<FOL.callGap)return 0;
S.lastCall[id]=now;const k=Math.min(10,1+Math.floor(S.followers/12000));for(let i=0;i<k;i++)CROWD.push({at:now+rnd(5,60)*1e3,id,by:S.user.username});return k}
let folT=0;function folTick(){const now=Date.now();if(now-folT<15e3)return;folT=now;folThesisTick(now);folLbTick(now)}
function feedTick(){folTick();const its=npcStep(),it=its[0];for(const x of its){FEED.unshift(x);followAlert(x)}while(FEED.length>80)FEED.pop();
if(it&&/feed/.test(location.hash)&&window.scrollY<120&&$('#feedList')&&!UI.fHidden.includes(it.type)&&(!UI.fFol||S.follows.includes(it.tr)))$('#feedList').innerHTML=feedList()}
function notifTick(){if(!S.nt.enable||S.nt.pause||!S.nt.trending)return;const t=pick(ALL.filter(x=>x.kind==='token'&&!x.dead));S.notifs.unshift({t:`Trending: ${t.sym} is being traded by ${Math.floor(rnd(6,40))} users`,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);save();if(/home|^$/.test(location.hash.replace(/^#\/?/,'')||'home')&&!$('#ov'))render(true)}
/* ---------- boot ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act],[data-go]');if(!el)return;if(el.dataset.go){closeSheet();buzz();go(el.dataset.go);return}const f=ACT[el.dataset.act];if(f){if(!['closeSheet','follow','rmRec'].includes(el.dataset.act))buzz();f(el,e)}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='tamt'&&UI.tr){UI.tr.amt=t.value;$('#est1').textContent=estTxt(DB[UI.tr.id],UI.tr,parseNum(t.value)||0)}if(t.id==='lev'&&UI.tr){UI.tr.lev=+t.value;$('#levv').textContent=t.value+'x';$('#est1').textContent=estTxt(DB[UI.tr.id],UI.tr,parseNum(UI.tr.amt)||0);const b=$('.cta');if(b&&UI.tr.mode==='buy')b.textContent=`Open ${UI.tr.lev}x ${UI.tr.side==='long'?'Long':'Short'}`}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target.id==='amtin'){$('.cta')?.click()}});
window.addEventListener('hashchange',()=>{closeSheet();UI.qt=false;render()});
seedFeed();
const NAV=[['home','navHome'],['search','search'],['feed','link'],['leaderboard','navLb'],['profile','user']];
const navIcon=(k,i)=>k==='profile'?`<img class="av" src="${S.user.avatar||IMG.AVATAR}" alt="">`:I(i,22);
$('#app').innerHTML=`<aside class="side"><div class="brand"><img src="${IMG.LOGO}" alt="">${BRAND}</div>${NAV.map(([k,i])=>`<button class="navb" data-nav="${k}" data-go="${k}">${navIcon(k,i)}<span>${t_(k==='leaderboard'?'lb':k)}</span></button>`).join('')}<div class="sp"></div><div class="mini"><div class="l">Balance</div><div class="v" data-total></div><button class="btn pri sm" style="width:100%" data-act="deposit">${t_('deposit')}</button></div></aside><main id="main"></main><aside class="rail" id="rail"></aside>`;
const dock=document.createElement('nav');dock.className='dock';dock.innerHTML=NAV.map(([k,i])=>`<button data-nav="${k}" data-go="${k}" aria-label="${k}">${navIcon(k,i)}</button>`).join('');document.body.appendChild(dock);
if(!location.hash)history.replaceState(null,'','#/home');
if(!S.loggedIn)showLogin();
render();
setInterval(tick,1500);setInterval(feedTick,3200);setInterval(notifTick,45000);
window.__apex={S,DB,UI,go,ACT,npc:{AR,ARCH,Q,CROWD,BS,NH,step:npcStep,tick,FEED},fol:{FOL,addFollowers,folOnRealized,folLbTick,folThesisTick,folCallout,folCap}};
})();
+abbr(t.vol):'</div>
${dead?'<div class="banner" style="margin-top:12px;color:#ffb4a6;background:#2a1613">'+I('info',16)+'<span><b style="color:#ff7a5c">Token rugged / dead.</b> Liquidity was removed, so the chart is frozen and buying is disabled.</span></div>':''}
<div class="tchart" id="tchart">${chartHTML(t)}</div>
<div class="tfrow">${TFS.map(x=>`<button class="${tf===x?'on':''}" ${dead&&x==='LIVE'?'disabled':''} data-act="tTf" data-v="${x}">${x}</button>`).join('')}<span class="vr"></span><button data-act="tType" style="color:var(--up)">${I(UI.tType==='line'?'grid':'sort',19)}</button></div>
${card}
<div style="padding:12px 16px 0"><button style="display:flex;gap:10px;align-items:center;color:var(--acc2);font-weight:700" data-act="thesisSheet"><span style="width:26px;height:26px;border-radius:50%;border:1px solid #2a2f6a;display:grid;place-items:center">${I('plus',14)}</span> Update thesis</button>${th}</div>
${perp?'':txList(t)}
<div class="tabs" style="margin-top:22px;${perp?'display:none':''}">${[['holders','Holders'],['feed','Feed'],['about','About']].map(([k,l])=>`<button class="${UI.tTab===k?'on':''}" data-act="tTab" data-v="${k}">${l}</button>`).join('')}</div>
<div style="padding-bottom:20px">${tabBody}</div>
<div class="tbar">${UI.qt&&!perp?qtPanel(t,cash):`${warn?`<div class="twarn">${I('warn',16)}<b>Warning: ${warn}</b><button data-act="tInfo" class="mut">${I('info',15)}</button></div>`:''}<div class="tbtns">${(S.st.flip?[1,0]:[0,1]).map(i=>[`<button class="tb sell" data-act="tSell" ${held.length?'':'disabled'}>${perp?'Close':'Sell'}</button>`,`<button class="tb buy" data-act="tBuy" ${dead?'disabled':''}>${dead?'Buying disabled':cash<1?(perp?'Deposit to trade':'Deposit to buy'):(perp?'Open position':'Buy')}</button>`][i]).join('')}<button class="tb bolt" data-act="tQuick" aria-label="Quick trades">${I('bolt',22)}</button></div>`}</div></div>`}
P.warn='<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.1"/>';
const fv=v=>'$'+(+v).toString();
function qtPanel(t,cash){const q=S.qt;return `<div class="qt"><div class="qh"><span>${I('bolt',18)} Quick Trades</span><button class="gear" data-act="qtSet" aria-label="Quick trade settings">${I('sl',20)}</button></div><div class="qr"><b class="up">Buy</b>${q.buy.map(v=>`<button class="qb" data-act="qtBuy" data-v="${v}" ${t.dead?'disabled':''}>${fv(v)}</button>`).join('')}</div><div class="qr"><b class="dn">Sell</b>${q.sell.map(v=>`<button class="qb s" data-act="qtSell" data-v="${v}">${v}%</button>`).join('')}</div><div class="qf"><span>Cash ${usd(cash,cash%1?2:0)}</span><span class="sl">${I('bolt',15)} ${q.auto?'Auto':q.slip+'%'}</span></div><button class="btn block" style="background:#14141f" data-act="qtClose">Close</button></div>`}
function openTrade(id,mode){if(!DB[id])return;const t=DB[id];UI.tr={id,mode:mode||'buy',amt:'',pct:100,side:'long',lev:Math.min(10,t.lev||1),err:''};sheet(tradeHTML())}

const PAGES={token:pgToken,home:pgHome,search:pgSearch,feed:pgFeed,leaderboard:pgLb,profile:pgProfile,rewards:pgRewards,settings:pgSettings};
TX.en.rewards='Rewards';
/* ---------- sheets content ---------- */
function depositSheet(){sheet(`<h3>Deposit with</h3><div class="sd">Demo only: no real money moves</div>${[['Bank Account','bank','Bank transfer · usually 2-3 business days','<span class="pill">New</span><span class="pill g">Lowest fees</span>'],['Crypto','grid','Receive USDC from a crypto wallet',''],['Debit','card','Deposit cash with a debit card',''],['Exchanges and apps','wallet','Cash App, Coinbase, Binance','']].map(([n,ic,d,tg])=>`<button class="opr" data-act="depAmt" data-v="${n}"><span class="g"><div class="t">${n}${tg}</div><div class="d">${d}</div></span>${I(ic,22)}</button>`).join('')}<button class="btn block" style="background:transparent;color:var(--acc2)" data-act="wdSheet">Withdraw instead</button>`)}
function amtSheet(title,sub_,btn,act,data,chips){sheet(`<h3>${title}</h3><div class="sd">${sub_}</div>${data.pre||''}<div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00" autofocus></div><div class="q">${chips.map(c=>`<button data-act="chipAmt" data-v="${c}">$${c}</button>`).join('')}</div><div class="err" id="amte"></div><button class="cta acc" data-act="${act}" data-v="${esc(data.v||'')}">${btn}</button>`);setTimeout(()=>$('#amtin')?.focus(),50)}
function wdSheet(){sheet(`<h3>Choose withdraw method</h3><div class="sd">Available cash: ${usd(S.cash.tokens)}</div>${[['Bank account (US only)','Withdraw US dollars via ACH','bank'],['Crypto wallet','Withdraw USDC to a supported network','wallet'],['Finance apps','PayPal, Venmo, Robinhood, Wealthsimple, etc.','grid']].map(([n,d,i])=>`<button class="opr" data-act="wdAmt" data-v="${n}"><span class="g"><div class="t">${n}</div><div class="d">${d}</div></span>${I(i,22)}</button>`).join('')}`)}
function cashSheet(){sheet(`<div style="text-align:center;color:var(--mut);font-size:12px">Total cash</div><div style="text-align:center;font-size:30px;font-weight:700;margin:2px 0 12px" data-cashs>${usd(S.cash.tokens+S.cash.perps,0)}</div><div class="cardx" style="border:1px solid var(--line)"><div class="rl"><span>Tokens cash</span><b>${usd(S.cash.tokens)}</b></div><div class="rl"><span>Perps cash</span><b>${usd(S.cash.perps)}</b></div><button class="btn block" style="background:#1a1a28;margin-top:8px" data-act="transferSheet">${I('swap',16)} Transfer cash</button></div><div style="height:10px"></div><button class="opr" data-act="deposit"><span class="g"><div class="t">Deposit</div><div class="d">Crypto, Google Pay, Debit card, or bank account</div></span>${I('plus',20)}</button><button class="opr" data-act="wdSheet"><span class="g"><div class="t">Withdraw</div><div class="d">Bank account or crypto wallet</div></span>${I('up',20)}</button><button class="opr" data-act="sendSheet"><span class="g"><div class="t">Send</div><div class="d">Transfer cash to anyone on ${BRAND}</div></span>${I('send',20)}</button><div style="text-align:center"><button style="color:var(--acc2);font-weight:700;padding:8px" data-act="xferHist">${I('hist',15)} View transfer history</button></div>`)}
function xferHist(){sheet(`<h3>Transfer history</h3><div class="sd">Deposits, withdrawals, sends and transfers</div>${S.xfer.length?S.xfer.map(x=>`<div class="rl"><span><b>${x.type}</b><div class="mut" style="font-size:11px">${esc(x.via||'')} · ${dt(x.ts)}</div></span><b class="${x.amt<0?'dn':'up'}">${sgn(x.amt)}</b></div>`).join(''):emptyBox('No transfers yet.')}`)}
function transferSheet(dir){dir=dir||'t2p';sheet(`<h3>Transfer cash</h3><div class="sd">Move cash between your Tokens and Perps balances</div><div class="seg"><button class="${dir==='t2p'?'on acc':''}" data-act="transferSheet" data-v="t2p">Tokens → Perps</button><button class="${dir==='p2t'?'on acc':''}" data-act="transferSheet" data-v="p2t">Perps → Tokens</button></div><div class="nfo"><span>Available</span><b>${usd(dir==='t2p'?S.cash.tokens:S.cash.perps)}</b></div><div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00"></div><div class="err" id="amte"></div><button class="cta acc" data-act="doTransfer" data-v="${dir}">Transfer</button>`)}
function sendSheet(){sheet(`<h3>Send cash</h3><div class="sd">Available: ${usd(S.cash.tokens)}</div><div class="field"><span class="mut">@</span><input id="sendto" placeholder="username"></div><div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00"></div><div class="err" id="amte"></div><button class="cta acc" data-act="doSend">Send</button>`)}
function bellSheet(){S.notifs.forEach(n=>n.u=0);save();sheet(`<h3>Notifications</h3><div class="sd">${S.nt.enable?'You are up to date':'Notifications are turned off'}</div>${S.notifs.map(n=>`<div class="nrow"><span style="flex:1">${esc(n.t)}<div class="mut" style="font-size:11px;margin-top:2px">${ago(n.ts)} ago</div></span></div>`).join('')}`);if(location.hash.includes('home')||!location.hash)render()}
/* trade sheet */
function sparkSvg(t){const a=t.h,mn=Math.min(...a),mx=Math.max(...a),w=400,h=96;const up=a[a.length-1]>=a[0];const pts=a.map((v,i)=>[i/(a.length-1)*w,6+(h-12)-(mx===mn?.5:(v-mn)/(mx-mn))*(h-12)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const c=up?'#2fe27a':'#ff5a3c';return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}L${w} ${h}L0 ${h}Z" fill="${c}" fill-opacity=".1"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function openToken(id){if(!DB[id]){toast('Details not available for this token.');return}UI.tf=null;UI.tTab='holders';UI.qt=false;go('token/'+encodeURIComponent(id))}
function tradeHTML(){const tr=UI.tr,t=DB[tr.id],perp=t.kind==='perp';const held=S.pos.filter(p=>p.open&&p.id===t.id);const hv=held.reduce((a,p)=>a+val(p),0);const hc=held.reduce((a,p)=>a+cost(p),0);
const modes=[['sell',perp?'Close':'Sell'],['buy',perp?'Open':'Buy']];if(S.st.flip)modes.reverse();
let body='';const cash=perp?S.cash.perps:S.cash.tokens;
if(t.dead&&tr.mode==='buy')body='<div class="mut" style="padding:14px 0">Buying is disabled: this token was rugged and has no liquidity.</div>';else if(tr.mode==='buy'){const a=parseNum(tr.amt)||0;
if(perp)body=`<div class="seg" style="margin-top:10px"><button class="${tr.side==='long'?'on buy':''}" data-act="tside" data-v="long">Long</button><button class="${tr.side==='short'?'on sell':''}" data-act="tside" data-v="short">Short</button></div><div class="nfo"><span>Leverage</span><b id="levv">${tr.lev}x</b></div><input type="range" id="lev" min="1" max="${t.lev}" value="${tr.lev}">`;
body+=`<div class="field" style="margin-top:10px"><span class="mut">$</span><input id="tamt" inputmode="decimal" placeholder="${perp?'Margin':'Amount'}" value="${esc(tr.amt)}"></div><div class="q">${[1,5,25,100].map(v=>`<button data-act="tchip" data-v="${v}">$${v}</button>`).join('')}<button data-act="tchip" data-v="max">Max</button></div><div class="nfo"><span>${perp?'Perps cash':'Cash'}</span><b>${usd(cash)}</b></div><div class="nfo"><span id="est1">${estTxt(t,tr,a)}</span><span></span></div>`;}
else if(perp){body=held.length?held.map(p=>{const v=val(p),pc=(v/p.margin-1)*100;return `<div class="rl" style="flex-wrap:wrap;gap:8px"><span style="white-space:nowrap">${levChip(p.side,p.lev)} <span class="mut" style="margin-left:6px">${usd(p.margin)} margin</span></span><span><b class="${pc<0?'dn':'up'}">${usd(v)} (${pct(pc)})</b> <button class="fl" style="margin-left:8px" data-act="tpsl" data-uid="${p.uid}">TP/SL</button><button class="fl" style="margin-left:8px" data-act="tclose" data-uid="${p.uid}">Close</button></span></div>`}).join(''):'<div class="mut" style="padding:14px 0">You have no open position in this market.</div>'}
else{body=held.length?`<div class="q">${[25,50,75,100].map(v=>`<button class="${tr.pct===v?'on':''}" data-act="tpct" data-v="${v}">${v}%</button>`).join('')}</div><div class="nfo"><span>You receive ≈</span><b id="est1">${usd(quoteSell(t,held[0].qty*tr.pct/100).out,4>hv?4:2)}</b></div>`:'<div class="mut" style="padding:14px 0">You don\'t hold this token yet.</div>'}
const showCta=(tr.mode==='buy'&&!t.dead)||(tr.mode==='sell'&&!perp&&held.length);
const ctaT=tr.mode==='buy'?(perp?`Open ${tr.lev}x ${tr.side==='long'?'Long':'Short'}`:`Buy ${esc(t.sym)}`):`Sell ${tr.pct}%`;
return `<div class="trade-sheet"><div class="trade-sheet-head" style="display:flex;align-items:center;gap:12px">${ico(t,44)}<div style="flex:1"><b style="font-size:18px">${esc(t.sym)}${perp?`<span class="tag">${t.lev}x</span>`:''}</b><div class="mut" style="font-size:12px">${esc(t.name)}${perp?' · Perp':''}</div></div>${perp?'':`<button class="ibtn" data-act="twatch" aria-label="Watchlist" style="${S.watch.includes(t.id)?'color:#f2c94c':''}">${I('star',20)}</button>`}<button class="ibtn" data-act="closeSheet">${I('x',20)}</button></div>
<div style="margin-top:12px"><span style="font-size:28px;font-weight:800" data-p="${esc(t.id)}">${fmtP(t.p)}</span> <span class="ch ${t.chg>=0?'up':'dn'}" data-c="${esc(t.id)}" style="font-weight:700;font-size:13px">${pct(t.chg)}</span></div>${t.dead?'<div class="spark mut" style="display:grid;place-items:center;font-size:12px">Chart halted: token rugged</div>':`<div class="spark" data-spark="${esc(t.id)}">${sparkSvg(t)}</div>`}
<div class="stats"><div><small>${perp?'Max leverage':'Market cap'}</small><b ${perp?'':`data-mc="${esc(t.id)}"`}>${perp?t.lev+'x':'$'+abbr(t.mc)+' MC'}</b></div><div><small>24h volume</small><b>$${abbr(t.vol)}</b></div><div><small>Your position</small><b>${held.length?usd(hv):'—'}</b></div></div>
<div class="seg">${modes.map(([k,l])=>`<button class="${tr.mode===k?'on '+(k==='buy'?'buy':'sell'):''}" data-act="tmode" data-v="${k}">${l}</button>`).join('')}</div>${body}<div class="err" id="terr">${tr.err||''}</div>${showCta?`<button class="cta ${tr.mode==='buy'?'buy':'sell'}" data-act="texec">${ctaT}</button>`:''}</div>`}
function estTxt(t,tr,a){if(t.kind==='perp'){const l=tr.lev;return `Size ${usd(a*l)} · Fee ${usd(a*l*PERP_FEE)} · Liq. ≈ ${l===1&&tr.side==='long'?'none':fmtP(liqPx(t.p,l,tr.side,t))}`}if(!(a>0))return '';const k=quoteBuy(t,a);return `≈ ${abbr(k.qty)} ${t.sym} · Fee ${usd(k.fee)} · Impact ${(k.impact*100).toFixed(2)}%`}
function retrade(){if($('#sb')&&UI.tr)$('#sb').innerHTML=tradeHTML()}
function tpslSheet(id){const p=S.pos.find(x=>x.uid===id&&x.open);if(!p)return;const t=DB[p.id];UI.tr=null;sheet(`<h3>Take profit / Stop loss</h3><div class="sd">${esc(t.sym)} ${p.lev}x ${p.side} · now ${fmtP(t.p)} · liq. ≈ ${fmtP(liqPx(p.entry,p.lev,p.side,t))}</div><div class="lbl">Take profit price (empty = off)</div><div class="field"><span class="mut">$</span><input id="tpin" inputmode="decimal" value="${p.tp||''}"></div><div class="lbl">Stop loss price (empty = off)</div><div class="field"><span class="mut">$</span><input id="slin" inputmode="decimal" value="${p.sl||''}"></div><div class="err" id="tperr"></div><button class="cta acc" data-act="saveTpsl" data-uid="${p.uid}">Save</button>`)}
function setTpsl(id,tpRaw,slRaw){const p=S.pos.find(x=>x.uid===id&&x.open);if(!p)return 'Position is already closed.';const t=DB[p.id],d=p.side==='long'?1:-1;const rd=r=>String(r).trim()===''?null:parseNum(r);const tp=rd(tpRaw),sl=rd(slRaw);if((tp!==null&&!(tp>0))||(sl!==null&&!(sl>0)))return 'Enter a valid price.';if(tp!==null&&d*(tp-t.p)<=0)return `Take profit must be ${d>0?'above':'below'} the current price.`;if(sl!==null&&d*(t.p-sl)<=0)return `Stop loss must be ${d>0?'below':'above'} the current price.`;if(sl!==null&&d*(sl-liqPx(p.entry,p.lev,p.side,t))<=0)return 'Stop loss is beyond the liquidation price.';p.tp=tp;p.sl=sl;save();return ''}
function checkPerps(){for(const p of S.pos.filter(x=>x.open&&x.kind==='perp')){const t=DB[p.id],d=p.side==='long'?1:-1;const why=isLiq(p)?'liquidated':p.tp&&d*(t.p-p.tp)>=0?'take profit hit':p.sl&&d*(t.p-p.sl)<=0?'stop loss hit':'';if(!why)continue;closePos(p.uid,why==='liquidated'?'Liquidated':'Closed');const msg=`${t.sym} ${p.lev}x position: ${why}`;S.notifs.unshift({t:msg,ts:Date.now(),u:1});toast(msg,why!=='take profit hit');save();retrade();render(true)}}
function followAlert(f){if(!S.nt.enable||S.nt.pause||!S.follows.includes(f.tr))return;const t=DB[f.id];if(!t||f.amt<(t.kind==='perp'?S.nt.perpMin:S.nt.tokMin))return;const msg=`${f.tr}: ${f.type} ${t.sym} ($${abbr(f.amt)})`;S.notifs.unshift({t:msg,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);save();toast(msg)}
/* ---------- actions ---------- */
const ACT={
tog(el){const k=el.dataset.k;setPath(S,k,!getPath(S,k));save();render(true);if(k==='st.mfa'||k==='st.passkey')return;},
setv(el){const v=el.dataset.num?+el.dataset.v:el.dataset.v;setPath(S,el.dataset.k,v);save();render(true)},
customMin(el){const v=parseNum(prompt('Minimum trade size in USD'));if(v>0){setPath(S,el.dataset.k,v);save();render(true)}},
disableAll(){S.follows.forEach(h=>0);S.nt.fol=false;S.nt.pause=true;save();render(true);toast('Following alerts disabled')},
setLang(el){S.lang=el.dataset.v;save();$$('.navb[data-nav] span').forEach(e=>{const k=e.parentElement.dataset.nav;e.textContent=t_(k==='leaderboard'?'lb':k)});render(true)},
back(){const h=location.hash.replace(/^#\/?/,'').split('/');h.pop();go(h.length?h.join('/'):'profile')},
bell(){bellSheet()},deposit(){depositSheet()},depwd(){depositSheet()},wdSheet(){wdSheet()},cashSheet(){cashSheet()},xferHist(){xferHist()},sendSheet(){sendSheet()},transferSheet(el){transferSheet(el?.dataset?.v)},closeSheet(){closeSheet()},
depAmt(el){amtSheet('Deposit',`${esc(el.dataset.v)} · demo funds credited instantly`,'Deposit','doDeposit',{v:el.dataset.v},[10,50,100,500])},
wdAmt(el){amtSheet('Withdraw',`Available: ${usd(S.cash.tokens)} · ${esc(el.dataset.v)}`,'Withdraw','doWithdraw',{v:el.dataset.v},[10,50,100])},
chipAmt(el){$('#amtin').value=el.dataset.v},
doDeposit(el){const a=parseNum($('#amtin').value);if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}S.cash.tokens+=a;S.xfer.unshift({type:'Deposit',amt:a,via:el.dataset.v,ts:Date.now()});save();closeSheet();toast(`Deposited ${usd(a)}`);render(true)},
doWithdraw(el){const a=parseNum($('#amtin').value);if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash.tokens+1e-9){$('#amte').textContent='Amount exceeds available cash.';return}S.cash.tokens-=a;S.xfer.unshift({type:'Withdraw',amt:-a,via:el.dataset.v,ts:Date.now()});save();closeSheet();toast(`Withdrawn ${usd(a)} (demo)`);render(true)},
doTransfer(el){const a=parseNum($('#amtin').value),d=el.dataset.v;const from=d==='t2p'?'tokens':'perps',to=d==='t2p'?'perps':'tokens';if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash[from]+1e-9){$('#amte').textContent='Not enough cash in source balance.';return}S.cash[from]-=a;S.cash[to]+=a;S.xfer.unshift({type:'Transfer',amt:a,via:from+' → '+to,ts:Date.now()});save();closeSheet();toast(`Moved ${usd(a)} to ${to}`);render(true)},
doSend(){const to=$('#sendto').value.trim().replace(/^@/,''),a=parseNum($('#amtin').value);if(!to){$('#amte').textContent='Enter a username.';return}if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash.tokens+1e-9){$('#amte').textContent='Not enough cash.';return}const who=[...TN,...S.follows,S.user.referrer].find(n=>n.toLowerCase()===to.toLowerCase());if(!who||who.toLowerCase()===S.user.username.toLowerCase()){$('#amte').textContent='User not found.';return}S.cash.tokens-=a;S.xfer.unshift({type:'Send',amt:-a,via:'to @'+who,ts:Date.now()});save();closeSheet();toast(`Sent ${usd(a)} to @${who}`);render(true)},
token(el){const id=el.dataset.id;if(id)openToken(id)},
sres(el){const k=el.dataset.k,id=el.dataset.id;S.recents=S.recents.filter(r=>!(r[0]===k&&r[1]===id));S.recents.unshift([k,id]);S.recents=S.recents.slice(0,20);save();if(k==='trader')traderSheet(id);else if(k==='clan'){const c=CLANS.find(x=>x.n===id);sheet(`<div style="display:flex;gap:12px;align-items:center">${ico(id,52,0)}<div><b style="font-size:18px">${esc(id)}</b><div class="mut">${c.m} members</div></div></div><div class="stats"><div><small>24h PnL</small><b class="up">+$${nf(c.p)}</b></div><div><small>Members</small><b>${c.m}</b></div><div><small>Rank</small><b>#${CLANS.indexOf(c)+1}</b></div></div><button class="cta acc" data-act="joinClan" data-id="${esc(id)}">Request to join</button>`)}else openToken(id)},
joinClan(el){closeSheet();toast('Request sent to '+el.dataset.id)},
rmRec(el,e){e.stopPropagation();S.recents=S.recents.filter(r=>!(r[0]===el.dataset.k&&r[1]===el.dataset.id));save();$('#sres').innerHTML=searchResults()},
clrRec(){S.recents=[];save();$('#sres').innerHTML=searchResults()},
sTab(el){UI.sTab=el.dataset.v;render(true)},
async paste(){try{const t=await navigator.clipboard.readText();$('#sq').value=t;UI.sq=t;$('#sres').innerHTML=searchResults()}catch(e){toast('Clipboard unavailable. Type to search.',1)}},
hTab(el){UI.hTab=el.dataset.v;render(true)},hChip(el){UI.hChip=el.dataset.v;render(true)},
hFilter(){const opts=[['default','Default order'],['gainers','Top gainers'],['losers','Top losers'],['volume','Highest volume'],['marketcap','Largest market cap']];sheet(`<h3>Market sorting</h3><div class="sd">Sort the current market list</div>${opts.map(([v,l])=>`<button class="opr" data-act="hSort" data-v="${v}"><span class="g"><div class="t">${l}</div></span>${UI.hSort===v?'<span class="sort-check">✓</span>':''}</button>`).join('')}`)},
hSort(el){UI.hSort=el.dataset.v;closeSheet();render(true)},
trader(el){traderSheet(el.dataset.h)},
follow(el,e){e.stopPropagation();const h=el.dataset.h;const i=S.follows.indexOf(h);if(i<0){S.follows.push(h);toast('Following '+h)}else{S.follows.splice(i,1)}save();$$(`[data-act="follow"][data-h="${CSS.escape(h)}"]`).forEach(b=>{const on=S.follows.includes(h);b.classList.toggle('on',on);b.textContent=on?(b.textContent==='Unfollow'?'Unfollow':'Following'):'Follow'});$$(`[data-fc="${CSS.escape(h)}"]`).forEach(c=>{c.textContent=nf(folN(h),0)});if(/profile|settings/.test(location.hash))render(true)},
fFol(){UI.fFol=!UI.fFol;render(true)},fUnhide(){UI.fHidden=[];render(true)},recap(){UI.recap=!UI.recap;render(true)},like(){UI.liked=!UI.liked;$('#lk').textContent=35+(UI.liked?1:0)},
fFilter(){const all=['Buy','Sell','Opened','Closed','Reduced','Liquidated'];sheet(`<h3>Feed filters</h3><div class="sd">Choose which activity types to show</div>${all.map(k=>`<div class="set" style="padding:12px 0"><span class="g">${chipT(k)}</span>${sw('fh.'+k,!UI.fHidden.includes(k)).replace('data-act="tog"','data-act="fToggle"')}</div>`).join('')}<button class="cta acc" data-act="closeSheet">Done</button>`)},
fToggle(el){const k=el.dataset.k.slice(3);UI.fHidden=UI.fHidden.includes(k)?UI.fHidden.filter(x=>x!==k):[...UI.fHidden,k];el.classList.toggle('on');$('#feedList')&&($('#feedList').innerHTML=feedList())},
lbTab(el){UI.lbTab=el.dataset.v;render(true)},lbR(el){UI.lbR=el.dataset.v;render(true)},
shareProfile(){const l=`${BRAND.toLowerCase()}.app/${S.user.username}`;navigator.clipboard?.writeText(l).then(()=>toast('Profile link copied'),()=>toast(l));if(!navigator.clipboard)toast(l)},
pRange(el){UI.pRange=el.dataset.v;render(true)},pState(el){UI.pState=el.dataset.v;render(true)},pFilter(el){UI.pFilter=el.dataset.v;render(true)},pSort(){UI.pSort=UI.pSort==='recent'?'pnl':'recent';render(true)},pSearch(){UI.pSearch=!UI.pSearch;UI.pQ='';render(true)},showHidden(){UI.pShowHidden=!UI.pShowHidden;render(true)},
rwR(el){UI.rwR=el.dataset.v;render(true)},rwH(el){UI.rwH=el.dataset.v;render(true)},
copyLink(el){const l=el.dataset.v;navigator.clipboard?.writeText(l).then(()=>toast('Invite link copied'),()=>toast(l));if(!navigator.clipboard)toast(l)},
shareLink(el){if(navigator.share)navigator.share({url:'https://'+el.dataset.v}).catch(()=>{});else ACT.copyLink(el)},
learn(){toast('Creator rewards: earn a share of fees when others trade tokens you launched.')},
boost(){sheet(`<div style="text-align:center;color:var(--acc2)">${I('rocket',26)}</div><h3>Boosts from chains</h3><div class="sd">Select chains boost your creator rewards when you trade on their networks.</div><div class="opr"><span class="ico" style="--s:40px;background:#2c6e8e">El</span><span class="g"><div class="t">Trade on Elysium</div><div style="color:#5aa9d6;font-size:12px;font-weight:700">2x on Elysium</div></span></div><button class="btn block" style="background:#1a1a28" data-act="closeSheet">Close</button>`)},
tmode(el){UI.tr.mode=el.dataset.v;UI.tr.err='';retrade()},tside(el){UI.tr.side=el.dataset.v;retrade()},tpct(el){UI.tr.pct=+el.dataset.v;retrade()},
tchip(el){const tr=UI.tr,t=DB[tr.id];const cash=t.kind==='perp'?S.cash.perps:S.cash.tokens;tr.amt=el.dataset.v==='max'?String(Math.floor(cash/(t.kind==='perp'?1+tr.lev*PERP_FEE:1)*100)/100):el.dataset.v;$('#tamt').value=tr.amt;$('#est1').textContent=estTxt(t,tr,parseNum(tr.amt)||0)},
twatch(){const id=UI.tr.id;const i=S.watch.indexOf(id);if(i<0){S.watch.push(id);toast('Added to watchlist')}else S.watch.splice(i,1);save();retrade()},
texec(){const tr=UI.tr,t=DB[tr.id];let e='';
if(tr.mode==='buy'){const a=parseNum($('#tamt').value);tr.amt=$('#tamt').value;e=t.kind==='perp'?openPerp(t.id,tr.side,tr.lev,a):buyToken(t.id,a);if(!e){toast(t.kind==='perp'?`Opened ${tr.lev}x ${tr.side} on ${t.sym}`:`Bought ${usd(a)} of ${t.sym}`);tr.amt='';buzz()}}
else{e=sellToken(t.id,tr.pct/100);if(!e){toast(`Sold ${tr.pct}% of ${t.sym}`);buzz()}}
tr.err=e;retrade();if(e&&/Not enough/.test(e)){$('#terr').innerHTML=e+` <a data-act="${t.kind==='perp'?'transferSheet':'deposit'}" style="cursor:pointer">${t.kind==='perp'?'Transfer cash':'Deposit'}</a>`}render(true)},
tpsl(el){tpslSheet(el.dataset.uid)},
saveTpsl(el){const e=setTpsl(el.dataset.uid,$('#tpin').value,$('#slin').value);if(e){$('#tperr').textContent=e;return}closeSheet();toast('TP/SL saved');render(true)},
tclose(el){closePos(el.dataset.uid);toast('Position closed');buzz();retrade();render(true)},
pickAvatar(){$('#fpick').dataset.t='avatar';$('#fpick').click()},pickBanner(){$('#fpick').dataset.t='banner';$('#fpick').click()},
addrs(){const a=$('#addrs');a.style.display=a.style.display==='none'?'block':'none'},
rmX(){S.user.x='';save();toast('X account disconnected (demo)')},
exportKeys(){sheet(`<h3>Export keys</h3><div class="sd">This is a prototype. No real wallets or private keys exist here, so there is nothing to export.</div><button class="cta acc" data-act="closeSheet">OK</button>`)},
saveProfile(){const u=S.user;const un=$('#e_username').value.trim().replace(/^@/,'');if(!/^[A-Za-z0-9_]{3,20}$/.test(un)){toast('Username: 3-20 letters, numbers or _',1);return}u.username=un;u.name=$('#e_name').value.trim()||un;u.bio=$('#e_bio').value.trim();save();toast('Profile saved');$('#saveP').disabled=true},
legalDoc(el){sheet(`<h3>${esc(el.dataset.v)}</h3><div class="sd" style="text-align:left;line-height:1.5">Placeholder text for a prototype. Replace this with your real ${esc(el.dataset.v.toLowerCase())} before launching. Markets, prices and balances in this demo are simulated.</div><button class="cta acc" data-act="closeSheet">Close</button>`)},
deleteAcc(){sheet(`<h3>Delete account?</h3><div class="sd">This resets all demo data stored in this browser.</div><button class="cta sell" data-act="doDelete">Delete account</button><button class="btn block" style="background:#171724;margin-top:8px" data-act="closeSheet">Cancel</button>`)},
doDelete(){wiping=true;clearTimeout(saveT);try{localStorage.removeItem(KEY);localStorage.removeItem(MKT);localStorage.removeItem(BOTK)}catch(e){}closeSheet();location.hash='#/home';location.reload()},
taxGo(){const m=$('#taxm').value.trim();if(!/^\S+@\S+\.\S+$/.test(m)){toast('Enter a valid email',1);return}S.taxEmail=m;save();toast('Tax account created (demo)')},
faq(el){UI.openFaq=UI.openFaq===+el.dataset.v?-1:+el.dataset.v;render(true)},contact(){toast('Support: demo mode, no live agents.')},discord(){toast('Discord invite: demo mode.')},
logout(){sheet(`<h3>Log out?</h3><div class="sd">You can sign back in to the demo any time.</div><button class="cta sell" data-act="doLogout">Log out</button><button class="btn block" style="background:#171724;margin-top:8px" data-act="closeSheet">Cancel</button>`)},
doLogout(){S.loggedIn=false;save();closeSheet();showLogin()},
doLogin(){S.loggedIn=true;save();$('#login')?.remove();go('home')}};

const curTok=()=>decodeURIComponent(location.hash.replace(/^#\/?/,'').split('/')[1]||'');
Object.assign(ACT,{
tback(){history.length>1?history.back():go('home')},
tTf(el){UI.tf=el.dataset.v;render(true)},tTab(el){UI.tTab=el.dataset.v;render(true)},tType(){UI.tType=UI.tType==='line'?'candle':'line';render(true)},tHold(){UI.tHold=!UI.tHold;render(true)},tThes(){UI.tThes=!UI.tThes;render(true)},txOpen(){UI.txOpen=!UI.txOpen;render(true)},abTf(el){UI.abTf=el.dataset.v;render(true)},
wlist(el){const id=el.dataset.id;const i=S.watch.indexOf(id);if(i<0){S.watch.push(id);toast('Added to watchlist')}else S.watch.splice(i,1);save();render(true)},
tShare(){const l=`${BRAND.toLowerCase()}.app/t/${curTok()}`;if(navigator.clipboard)navigator.clipboard.writeText(l).then(()=>toast('Link copied'),()=>toast(l));else toast(l)},
tHist(){const id=curTok();const a=S.act.filter(x=>x.id===id);sheet(`<h3>Your history</h3><div class="sd">${esc((DB[id]||{}).sym||id)}</div>${a.length?a.map(x=>`<div class="rl"><span><b class="${x.type==='Buy'||x.type==='Opened'?'up':'dn'}">${x.type}</b><div class="mut" style="font-size:11px">${x.lbl||dt(x.ts)}</div></span><b>$${nf(x.amt)}</b></div>`).join(''):emptyBox('No activity on this token yet.')}`)},
tSell(){openTrade(curTok(),'sell')},
tBuy(){const id=curTok(),t=DB[id];if(!t||t.dead)return;const cash=t.kind==='perp'?S.cash.perps:S.cash.tokens;if(cash<1)depositSheet();else openTrade(id,'buy')},
tInfo(){const t=DB[curTok()];sheet(`<h3>Warnings</h3><div class="sd">Automatic risk checks for ${esc(t.sym)}</div><div class="opr"><span class="g"><div class="t">Low liquidity</div><div class="d">Selling larger amounts may move the price a lot or fail.</div></span></div><div class="opr"><span class="g"><div class="t">Insider holdings</div><div class="d">A few wallets hold a large share of supply.</div></span></div><button class="cta acc" data-act="closeSheet">Got it</button>`)},
thesisSheet(){const id=curTok(),t=DB[id];const held=S.pos.find(p=>p.open&&p.id===id);sheet(`<div style="display:flex;align-items:center;gap:10px">${tAv(S.user.username,32)}<b style="flex:1">${esc(S.user.username)}</b><span class="mut" style="display:flex;gap:8px;align-items:center">${I('pin',14)} Pin <button class="sw" id="pinsw" style="width:40px;height:22px" onclick="this.classList.toggle('on')"></button></span></div><div class="field" style="align-items:flex-start;margin-top:12px"><textarea id="thx" rows="7" maxlength="3000" placeholder="Add an update to your thesis"></textarea></div><div class="cardx" style="display:flex;align-items:center;gap:10px">${ico(t,36)}<div style="flex:1"><b>${esc(t.sym)}</b><div class="mut" style="font-size:12px">$${abbr(t.mc)} MC</div></div><div style="text-align:right"><b>${held?usd(val(held)):'—'}</b><div class="mut" style="font-size:12px">${held?abbr(held.qty)+' '+esc(t.sym):'no position'}</div></div></div><div class="rl" style="border:0"><span class="mut">${I('globe',15)} Visible to everyone</span><span class="mut" id="thc">0/3000</span><button class="btn pri sm" data-act="postThesis">Post</button></div>`)},
postThesis(){const id=curTok(),v=$('#thx').value.trim();if(!v){toast('Write something first',1);return}(S.thesis[id]=S.thesis[id]||[]).unshift({txt:v,ts:Date.now(),mc:DB[id].mc,likes:0,views:0,liked:false});const cp=folCallout(id);save();closeSheet();toast(cp?`Thesis posted · ${cp} copy traders are watching`:'Thesis posted');render(true)},
likeTh(el){const th=(S.thesis[el.dataset.id]||[])[+el.dataset.i];if(!th)return;th.liked=!th.liked;th.likes+=th.liked?1:-1;save();render(true)},
shareTh(){toast('Thesis link copied')},srchX(){toast('Opens an external page in the full app (demo).')},
copyAddr(el){if(navigator.clipboard)navigator.clipboard.writeText(el.dataset.v).then(()=>toast('Address copied'),()=>{});else toast(el.dataset.v)}
});
document.addEventListener('input',e=>{if(e.target.id==='thx')$('#thc').textContent=e.target.value.length+'/3000'});

Object.assign(ACT,{
tQuick(){const id=curTok(),t=DB[id];if(!t)return;if(t.kind==='perp'){openTrade(id,'buy');return}UI.qt=!UI.qt;render(true);setTimeout(()=>window.scrollTo(0,document.body.scrollHeight),30)},
qtClose(){UI.qt=false;render(true)},
qtBuy(el){const id=curTok(),t=DB[id];if(t.dead){toast('Buying is disabled: token rugged',1);return}const a=+el.dataset.v;const e=buyToken(id,a);if(e){toast(e,1);if(/Not enough/.test(e))depositSheet()}else{toast(`Bought ${usd(a)} of ${t.sym}`);buzz();render(true)}},
qtSell(el){const id=curTok(),t=DB[id];const e=sellToken(id,(+el.dataset.v)/100);if(e)toast(e,1);else{toast(`Sold ${el.dataset.v}% of ${t.sym}`);buzz();render(true)}},
qtSet(){const q=S.qt;sheet(`<h3>Quick Trades settings</h3><div class="mut" style="font-size:17px;margin:14px 0 8px">Buy amounts</div><div class="qr">${q.buy.map((v,i)=>`<input class="qin" id="qb${i}" inputmode="decimal" value="${v}">`).join('')}</div><div class="mut" style="font-size:17px;margin:14px 0 8px">Sell amounts</div><div class="qr">${q.sell.map((v,i)=>`<input class="qin" id="qs${i}" inputmode="numeric" value="${v}" aria-label="Sell percent">`).join('')}</div><div class="set" style="padding:16px 0"><div class="g"><div class="t" style="font-size:19px">Auto slippage</div><div class="d">Recommended for most swaps</div></div><button class="sw ${q.auto?'on':''}" id="qauto" onclick="this.classList.toggle('on');document.getElementById('qslip').disabled=this.classList.contains('on')"></button></div><div class="set" style="padding:10px 0;border:0"><div class="g"><div class="t" style="font-size:19px">Custom slippage</div><div class="d">Max. price movement allowed</div></div><div class="field" style="width:120px;margin:0;justify-content:center"><input id="qslip" inputmode="decimal" value="${q.slip}" ${q.auto?'disabled':''} style="text-align:right;width:60px"><span class="mut">%</span></div></div><div style="text-align:center"><button style="color:var(--acc2);font-weight:700;padding:10px" data-act="qtReset">${I('hist',15)} Reset to default</button></div><button class="cta acc" data-act="qtSave">Save</button>`)},
qtReset(){[1,5,25].forEach((v,i)=>$('#qb'+i).value=v);[25,50,100].forEach((v,i)=>$('#qs'+i).value=v);$('#qslip').value=15;$('#qslip').disabled=false;$('#qauto').classList.remove('on')},
qtSave(){const b=[0,1,2].map(i=>parseNum($('#qb'+i).value)),s=[0,1,2].map(i=>parseNum($('#qs'+i).value)),sl=parseNum($('#qslip').value),auto=$('#qauto').classList.contains('on');
if(b.some(v=>!(v>0))||s.some(v=>!(v>0&&v<=100))||(!auto&&!(sl>0&&sl<=100))){toast('Check your values: buy > 0, sell 1-100%, slippage 1-100%',1);return}
S.qt={buy:b.map(v=>Math.round(v*100)/100),sell:s,auto,slip:auto?S.qt.slip:sl};save();closeSheet();toast('Quick Trades saved');render(true)}
});
/* ---------- trader profiles (demo data) ---------- */
Object.assign(UI,{trN:null,trR:'24h',trState:'open',trKind:'all',trMore:false,trMin:0,trTypes:{Buy:true,Sell:true,Thesis:true},trSheetState:'open',send:null});
const BIOS=['Slow entries, patient exits.','Charts first, opinions second.','Sizing small until the trend is clear.','Learning in public. Not financial advice.','Mostly spot, sometimes perps.'];
const THESES=['Watching $S closely. Buyers keep showing up on every dip.\n\nStill observing.','$S looks oversold at these levels. Adding slowly.','Holding $S while volume stays healthy. Cutting if it fades.'];
const TRC={};
function trData(n){if(TRC[n])return TRC[n];const r=rng(hash('profile'+n)),R=()=>r();
const live=ALL.filter(t=>t.kind==='token'&&!t.dead).sort((a,b)=>b.mc0-a.mc0);const used=new Set();const take=()=>{let t;do{t=pool[Math.floor(R()*pool.length)]}while(used.has(t.id));used.add(t.id);return t};
const scale=Math.max(Math.abs(traderPnl(n,'30d')),3000);
const big=live.filter(t=>t.mc0>=scale*20),pool=big.length>=30?big:live.slice(0,30);
const mkPos=(t,v)=>({id:t.id,qty:v/t.p,entry:t.p/(1+(R()<.55?R()*1.2:-R()*.5))});
const pos=Array.from({length:7+Math.floor(R()*6)},(_,i)=>mkPos(take(),scale*(1.4/(i+1))*(.6+R()*.6)));
const perps=R()<.45?[{id:pick_(R,ALL.filter(t=>t.kind==='perp')).id,side:R()<.6?'long':'short',lev:[3,5,10][Math.floor(R()*3)],margin:scale*.04,entryK:1+(R()-.5)*.04}]:[];
perps.forEach(p=>p.entry=DB[p.id].p*p.entryK);
const closed=Array.from({length:9},()=>{const t=take(),pc=R()<.55?R()*180:-R()*70;return {id:t.id,pnl:scale*.05*R()*pc/50,pc,ago:1+Math.floor(R()*25)}});
const now=Date.now(),H=36e5;
const theses=pos.slice(0,3).map((p,i)=>({type:'Thesis',id:p.id,txt:THESES[i].replace('$S','$'+DB[p.id].sym),ts:now-(12+i*30)*H,likes:20+Math.floor(R()*150),views:900+Math.floor(R()*20000),older:3+Math.floor(R()*80),amt:p.qty*DB[p.id].p}));
const trades=Array.from({length:14},(_,i)=>{const t=DB[pos[Math.floor(R()*pos.length)].id];return {type:R()<.5?'Buy':'Sell',id:t.id,amt:Math.exp(Math.log(30)+R()*Math.log(600)),mc:t.mc*(.8+R()*.4),ts:now-(40+i*9+R()*5)*H}});
const addr=()=>'demo…'+Math.floor(R()*65536).toString(16).padStart(4,'0');
const history=Array.from({length:18},(_,i)=>{const t=DB[pos[Math.floor(R()*Math.min(4,pos.length))].id];return {sym:t.sym,qty:(1+R()*40)/t.p,from:addr(),ts:now-(i*23+R()*15)*6e4}});
return TRC[n]={name:n,bio:(ARCH[AR[n]]&&ARCH[AR[n]].bio)||BIOS[hash(n)%BIOS.length],following:5+Math.floor(R()*90),followers:TR[n]?.followers??200+Math.floor(R()*9000),hold:1+Math.floor(R()*20)+'d '+Math.floor(R()*23)+'h',count:50+Math.floor(R()*1500),joined:MON[Math.floor(R()*8)]+' 2026',cash:scale*(.02+R()*.08),pos,perps,closed,feed:[...theses,...trades].sort((a,b)=>b.ts-a.ts),history}}
function pick_(r,a){return a[Math.floor(r()*a.length)]}
const trPosVal=p=>p.qty*DB[p.id].p;
const trPerpVal=p=>Math.max(0,p.margin*(1+p.lev*(p.side==='long'?1:-1)*(DB[p.id].p/p.entry-1)));
const trEquity=d=>d.cash+d.pos.reduce((a,p)=>a+trPosVal(p),0)+d.perps.reduce((a,p)=>a+trPerpVal(p),0);
const trPct=(d,R)=>{const pnl=traderPnl(d.name,R);return pnl/Math.max(trEquity(d)-pnl,1)*100};
function trSeries(d,R){const end=trEquity(d),start=end-traderPnl(d.name,R),r=rng(hash('s'+d.name+R)),N=48,a=[];let w=0;for(let i=0;i<N;i++){const f=i/(N-1);w+=(r()-.5);a.push(start+(end-start)*f+w*Math.abs(end-start)*.12*Math.sin(f*Math.PI))}a[N-1]=end;return a}
const trTokRow=p=>{const t=DB[p.id],v=trPosVal(p),pc=(t.p/p.entry-1)*100;return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name)}</div><div class="sub">${abbr(p.qty)} ${esc(t.sym)}</div></div><div class="rt"><div class="px" data-trv="${esc(t.id)}" data-q="${p.qty}">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}">${pct(pc)}</div></div></div>`};
const trPerpRow=p=>{const t=DB[p.id],v=trPerpVal(p),pc=(v/p.margin-1)*100;return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.sym)}</div><div class="sub">${levChip(p.side,p.lev)}</div></div><div class="rt"><div class="px">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}">${pct(pc)}</div></div></div>`};
const trClosedRow=c=>{const t=DB[c.id];return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name)}</div><div class="sub">Closed ${c.ago}d ago</div></div><div class="rt"><div class="px ${c.pnl<0?'dn':'up'}">${sgn(c.pnl)}</div><div class="ch ${c.pc<0?'dn':'up'}">${pct(c.pc)}</div></div></div>`};
const trSeg=(act,v)=>`<div class="sw2">${[['open','Open ●'],['closed','Closed']].map(([k,l])=>`<button class="${v===k?'on':''}" data-act="${act}" data-v="${k}">${l}</button>`).join('')}</div>`;
function trHead(d){const n=d.name,on=S.follows.includes(n);return `<div class="prow" style="align-items:center">${tAv(n,64)}<div style="display:flex;gap:10px"><button class="trbtn" data-act="trSend" data-h="${esc(n)}" aria-label="Send cash">${I('send',19)}</button><button class="trbtn fl ${on?'on':''}" data-act="follow" data-h="${esc(n)}">${on?'Following':'Follow'}</button></div></div>
<div style="padding:10px 16px 0"><div style="font-size:22px;font-weight:800">${esc(n)}</div><div class="mut">@${esc(n.replace(/\s/g,''))} <span class="pill g">Demo</span> ${archTag(n)}</div><div style="margin-top:12px">${esc(d.bio)}</div></div>
<div class="stats2" style="padding-top:12px;font-size:13px"><span><b style="color:#fff">${d.following}</b> Following</span><span><b style="color:#fff" data-fc="${esc(n)}">${nf(folN(n),0)}</b> Followers</span></div>
<div class="stats2" style="padding-top:10px"><span>${I('clock',13)} ${d.hold} avg. hold</span><span>${I('swap',13)} ${abbr(d.count)} trades</span><span>${I('doc',13)} Joined ${d.joined}</span></div>`}
function traderSheet(h){if(h===S.user.username){closeSheet();go('profile');return}const d=trData(h);UI.trN=h;UI.tr=null;
const pnl=traderPnl(h,'24h'),pc=trPct(d,'24h'),open=UI.trSheetState==='open';
const rows=open?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).slice(0,3).map(trTokRow):d.closed.slice(0,3).map(trClosedRow);
sheet(`<div class="trsh">${trHead(d)}
<div style="display:flex;justify-content:space-between;align-items:flex-end;padding:16px 16px 0;border-top:1px solid var(--line);margin-top:14px"><div style="min-width:0"><div class="big trbig">${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} (${pct(pc)}) <span class="mut">24h</span></div></div><div style="flex:1 1 60px;min-width:0;max-width:130px;height:56px;margin-left:10px">${chartSvg(trSeries(d,'24h'),pnl>=0)}</div></div>
<div class="ph"><span>Top positions</span>${trSeg('trSheetSeg',UI.trSheetState)}</div><div class="list">${rows.join('')}</div>
<div class="pad"><button class="btn block" style="border:1px solid var(--line)" data-go="trader/${encodeURIComponent(h)}">View all positions</button></div></div>`)}
function trActivity(d){const list=d.feed.filter(f=>UI.trTypes[f.type]&&f.amt>=UI.trMin);if(!list.length)return emptyBox('Nothing matches your filters.');
return list.map(f=>{const t=DB[f.id],head=`<div class="top">${esc(d.name)}${f.type!=='Thesis'?chipT(f.type):''}<span class="ago">${ago(f.ts)}</span></div>`;
if(f.type!=='Thesis')return `<div class="fi">${tAv(d.name,32)}<div class="b">${head}<div class="ln" data-act="token" data-id="${esc(t.id)}">${ico(t,28)}<span>${esc(t.sym)}</span><span>$${abbr(f.amt)} <small>at</small> $${abbr(f.mc)} MC</span></div></div></div>`;
const p=d.pos.find(x=>x.id===f.id),v=trPosVal(p),g=v-p.qty*p.entry,liked=S.trLikes?.[d.name+f.id];
return `<div class="fi">${tAv(d.name,32)}<div class="b">${head}<div style="white-space:pre-line">${esc(f.txt)}</div><div class="cardx trpos" data-act="token" data-id="${esc(t.id)}">${ico(t,36)}<div style="flex:1"><small class="mut">Position</small><div style="font-weight:800">${esc(t.sym)}</div></div><div style="text-align:right"><b>${usd(v,0)}</b><div class="${g<0?'dn':'up'}" style="font-size:13px">${sgn(g)}</div></div></div><div class="tg" style="margin-top:10px;gap:18px"><button data-act="trLike" data-id="${esc(f.id)}" style="display:flex;gap:5px;align-items:center;${liked?'color:#6674ff':''}">${I('heart',17)} ${f.likes+(liked?1:0)}</button><span style="display:flex;gap:5px;align-items:center">${I('eye',17)} ${abbr(f.views)}</span><span>${f.older} older</span></div></div></div>`}).join('')}
function pgTrader(r){const n=decodeURIComponent(r[0]||'');if(!n)return pgHome();if(n===S.user.username)return pgProfile();
if(!TN.includes(n)&&!LBT.some(x=>x[0]===n))return `<div class="page">${emptyBox('Trader not found.')}</div>`;
if(UI.trN!==n){UI.trN=n;UI.trR='24h';UI.trState='open';UI.trKind='all';UI.trMore=false}
const d=trData(n),R=UI.trR,pnl=traderPnl(n,R),open=UI.trState==='open',k=UI.trKind;
let rows;if(open)rows=[...(k!=='perps'?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).map(trTokRow):[]),...(k!=='tokens'?d.perps.map(trPerpRow):[])];
else rows=k==='perps'?[]:d.closed.map(trClosedRow);
const shown=UI.trMore?rows:rows.slice(0,5);
return `<div class="page"><div class="hd"><button class="ibtn" data-act="tback" aria-label="Back">${I('back',22)}</button><span style="flex:1"></span><button class="ibtn" data-act="trShare" aria-label="Share">${I('share',19)}</button><button class="ibtn" data-act="trHist" aria-label="Trade history">${I('hist',19)}</button></div>
${trHead(d)}
<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:18px 16px 0;margin-top:14px;border-top:1px solid var(--line)"><div><div class="big trbig" data-treq>${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} <span class="mut">${R}</span></div></div><div class="sw2">${['24h','7d','30d'].map(x=>`<button class="${R===x?'on':''}" data-act="trRange" data-v="${x}">${x}</button>`).join('')}</div></div>
<div class="chart">${chartSvg(trSeries(d,R),pnl>=0)}</div>
<div class="cash"><span class="c">$</span><div class="g">Total cash<b>${usd(d.cash)}</b></div></div>
<div class="ph"><span>Positions (${rows.length})</span>${trSeg('trSeg',UI.trState)}</div>
<div class="chips" style="padding-top:2px">${[['all','All'],['tokens','Tokens'],['perps','Perps']].map(([x,l])=>`<button class="chip ${k===x?'on':''}" data-act="trKind" data-v="${x}">${l}</button>`).join('')}</div>
<div class="list">${shown.join('')||`<div class="empty" style="padding:26px 0">No ${open?'open':'closed'} positions</div>`}</div>
${rows.length>5?`<div style="text-align:center;padding:8px"><button class="chip on" data-act="trShowMore">${UI.trMore?'Show less':'Show more'}</button></div>`:''}
<div class="ph" style="border-top:1px solid var(--line);margin-top:8px"><span>Activity</span><button class="ibtn" data-act="trFilter" aria-label="Filter activity">${I('filt',18)}</button></div>
<div id="trAct">${trActivity(d)}</div></div>`}
function trFilterSheet(){const types=[['Buy','Buys'],['Sell','Sells'],['Thesis','Theses']],any=Object.values(UI.trTypes).some(Boolean);
sheet(`<div style="display:flex;align-items:center"><span style="width:48px"></span><h3 style="flex:1">Filters</h3><button class="mut" style="width:48px" data-act="trReset">Reset</button></div><div style="margin:12px 0 8px;font-weight:700">Minimum size</div><div class="grp">${[[0,'All'],[100,'>$100'],[1000,'>$1K'],[10000,'>$10K']].map(([v,l])=>`<button class="opt ${UI.trMin===v?'on':''}" data-act="trMinSize" data-v="${v}">${l}</button>`).join('')}</div><div class="rl" style="border:0;margin-top:12px"><span class="mut">Feed type</span><button style="color:var(--acc2);font-weight:700" data-act="trAll">${any?'Deselect all':'Select all'}</button></div>${types.map(([k,l])=>`<label class="rl" style="border:0"><span>${l}</span><input type="checkbox" class="trck" data-k="${k}" ${UI.trTypes[k]?'checked':''}></label>`).join('')}<button class="btn block" style="border:1px solid var(--line);margin-top:10px" data-act="closeSheet">Close</button>`)}
const trRefresh=()=>{const e=$('#trAct');if(e&&UI.trN)e.innerHTML=trActivity(trData(UI.trN))};
/* send cash with keypad */
function sendKeypad(to){UI.send={to,v:''};UI.tr=null;drawSend();$('.sheet').classList.add('full')}
function drawSend(){const s=UI.send,cash=S.cash.tokens,a=parseNum(s.v),ok=a>0&&a<=cash+1e-9;
sheet(`<div class="trsend"><div style="display:flex;gap:12px;align-items:center">${tAv(s.to,48)}<div><b>${esc(s.to)}</b><div class="mut" style="font-size:13px">@${esc(s.to.replace(/\s/g,''))}</div></div></div>
<div class="amtbig"><div class="${s.v?'':'dim'}">$${esc(s.v||'0')}</div><button class="chip on" data-act="cashSheet">$ Cash balance ›</button></div>
<div class="q">${[10,25,50,100].map(p=>`<button data-act="kpPct" data-v="${p}">${p===100?'Max':p+'%'}</button>`).join('')}</div>
<div class="kp">${['1','2','3','4','5','6','7','8','9','.','0','del'].map(k=>`<button data-act="kp" data-v="${k}" aria-label="${k==='del'?'Delete':k}">${k==='del'?'⌫':k}</button>`).join('')}</div>
<div class="mut" style="font-size:13px;margin:8px 0">${usd(cash)} available</div>
<button class="btn block ${ok?'pri':''}" data-act="kpSend" ${ok?'':'disabled'}>${!(a>0)?'Enter an amount':ok?'Send '+usd(a):'Not enough cash'}</button></div>`);
$('.sheet').classList.add('full')}
function kpPress(k){const s=UI.send;if(!s)return;let v=s.v;if(k==='del')v=v.slice(0,-1);else if(k==='.'){if(!v.includes('.'))v=(v||'0')+'.'}else if(v==='0')v=k;else if(/\.\d\d$/.test(v)||v.replace(/\..*/,'').length>=9&&!v.includes('.'))return;else v+=k;s.v=v;drawSend()}
Object.assign(ACT,{
trader(el){traderSheet(el.dataset.h)},
trSheetSeg(el){UI.trSheetState=el.dataset.v;traderSheet(UI.trN)},
trRange(el){UI.trR=el.dataset.v;render(true)},trSeg(el){UI.trState=el.dataset.v;UI.trMore=false;render(true)},trKind(el){UI.trKind=el.dataset.v;UI.trMore=false;render(true)},trShowMore(){UI.trMore=!UI.trMore;render(true)},
trShare(){const l=`${BRAND.toLowerCase()}.app/${UI.trN.replace(/\s/g,'')}`;if(navigator.clipboard)navigator.clipboard.writeText(l).then(()=>toast('Profile link copied'),()=>toast(l));else toast(l)},
trHist(){const d=trData(UI.trN);sheet(`<h3>Trade history</h3><div class="sd">@${esc(d.name.replace(/\s/g,''))} · demo data</div>${d.history.map(x=>`<div class="rl"><span><b>Received</b><div class="mut" style="font-size:11px">${dt(x.ts)}</div></span><span style="text-align:right"><b><span class="up">+</span>${abbr(x.qty)} ${esc(x.sym)}</b><div class="mut" style="font-size:11px">From ${x.from}</div></span></div>`).join('')}`);$('.sheet').classList.add('full')},
trLike(el){S.trLikes=S.trLikes||{};const k=UI.trN+el.dataset.id;S.trLikes[k]=!S.trLikes[k];save();trRefresh()},
trFilter(){trFilterSheet()},
trMinSize(el){UI.trMin=+el.dataset.v;trFilterSheet();trRefresh()},
trAll(){const on=!Object.values(UI.trTypes).some(Boolean);UI.trTypes={Buy:on,Sell:on,Thesis:on};trFilterSheet();trRefresh()},
trReset(){UI.trMin=0;UI.trTypes={Buy:true,Sell:true,Thesis:true};trFilterSheet();trRefresh()},
trSend(el){sendKeypad(el.dataset.h)},
kp(el){kpPress(el.dataset.v)},
kpPct(el){const c=S.cash.tokens*(+el.dataset.v)/100;UI.send.v=c>=.01?String(Math.floor(c*100+1e-6)/100):'';drawSend()},
kpSend(){const s=UI.send,a=parseNum(s.v);if(!(a>0&&a<=S.cash.tokens+1e-9))return;S.cash.tokens=Math.max(0,S.cash.tokens-a);S.xfer.unshift({type:'Send',amt:-a,via:'to @'+s.to,ts:Date.now()});save();closeSheet();UI.send=null;toast(`Sent ${usd(a)} to @${s.to}`);render(true)}
});
document.addEventListener('change',e=>{if(e.target.classList.contains('trck')){UI.trTypes[e.target.dataset.k]=e.target.checked;trFilterSheet();trRefresh()}});
PAGES.trader=pgTrader;
function showLogin(){if($('#login'))return;const d=document.createElement('div');d.id='login';d.className='login';d.innerHTML=`<img src="${IMG.LOGO}" alt=""><h1>${BRAND}</h1><p>Trade tokens and perps, follow top traders and climb the leaderboard. Demo build with simulated markets.</p><button class="btn pri" style="padding:14px 34px" data-act="doLogin">Enter demo account</button>`;document.body.appendChild(d)}
/* ---------- router/render ---------- */
function go(h){if(location.hash==='#/'+h)render();else location.hash='#/'+h}
function render(keep){const h=location.hash.replace(/^#\/?/,'')||'home';const [p,...r]=h.split('/');const fn=PAGES[p]||pgHome;const y=window.scrollY;
const q=$('#sq');const hadSq=q&&document.activeElement===q;
$('#main').innerHTML=fn(r);document.body.classList.toggle('tok',p==='token'||p==='trader');
$$('[data-nav]').forEach(b=>{const k=b.dataset.nav;b.classList.toggle('on',k===p||(k==='profile'&&(p==='rewards'||p==='settings')))});
if(keep)window.scrollTo(0,y);else window.scrollTo(0,0);
bindPage(p,r);updateDom();rail()}
function bindPage(p,r){const sq=$('#sq');if(sq){sq.addEventListener('input',()=>{UI.sq=sq.value;$('#sres').innerHTML=searchResults()});}
const pq=$('#pq');if(pq)pq.addEventListener('input',()=>{UI.pQ=pq.value;render(true);const n=$('#pq');n.focus();n.setSelectionRange(n.value.length,n.value.length)});
if(p==='settings'&&r[0]==='profile'){const f=()=>{const u=S.user;const d=$('#e_username').value.replace(/^@/,'')!==u.username||$('#e_name').value!==u.name||$('#e_bio').value!==u.bio;$('#saveP').disabled=!d;$('#saveP').style.background=d?'var(--acc)':'#171724';$('#bc').textContent=$('#e_bio').value.length+' / 160'};['e_username','e_name','e_bio'].forEach(i=>$('#'+i).addEventListener('input',f));
$('#fpick').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{S.user[e.target.dataset.t]=rd.result;save();render(true);toast('Image updated')};rd.readAsDataURL(file)})}
if(p==='settings'&&r[0]==='taxes'){const m=$('#taxm');const f=()=>{const ok=/^\S+@\S+\.\S+$/.test(m.value);$('#taxb').style.background=ok?'var(--acc)':'#171724'};m.addEventListener('input',f);f()}}
function rail(){const el=$('#rail');if(!el)return;const g=[...ALL].filter(t=>t.kind==='token'&&t.chg<5000).sort((a,b)=>b.chg-a.chg).slice(0,5);
el.innerHTML=`<div class="mini"><div class="l">Portfolio</div><div class="v" data-total>${money(total())}</div><div class="d24" data-d24></div><button class="btn pri sm" style="margin-top:12px;width:100%" data-act="deposit">${t_('deposit')}</button></div><div><h4>Top movers</h4>${g.map(t=>`<div class="row" data-act="token" data-id="${esc(t.id)}" style="padding:8px">${ico(t,32)}<div class="mid"><div class="nm">${esc(t.sym)}</div></div><div class="rt"><div class="ch up" data-c="${esc(t.id)}">${pct(t.chg)}</div></div></div>`).join('')}</div><div><h4>Live trades</h4>${FEED.filter(f=>!UI.fHidden.includes(f.type)).slice(0,5).map(f=>`<div class="rl"><span>${esc(f.tr)} <span class="mut">${f.type}</span> ${esc((DB[f.id]||{}).sym||f.id)}</span><span class="mut" data-ago="${f.ts}">${ago(f.ts)}</span></div>`).join('')}</div>`}
/* ---------- live updates ---------- */
function updateDom(){
$$('[data-trv]').forEach(e=>{const t=DB[e.dataset.trv];if(t)e.textContent=usd(t.p*+e.dataset.q)});
{const e=$('[data-treq]');if(e&&UI.trN)e.innerHTML=money(trEquity(trData(UI.trN)))}
$$('[data-p]').forEach(e=>{const t=DB[e.dataset.p];if(!t)return;const s=fmtP(t.p);if(e.textContent!==s){const old=e._v||t.p;e.textContent=s;e.classList.remove('flash-up','flash-dn');void e.offsetWidth;e.classList.add(t.p>=old?'flash-up':'flash-dn');e._v=t.p}});
$$('[data-c]').forEach(e=>{const t=DB[e.dataset.c];if(!t)return;e.textContent=pct(t.chg);e.className=e.className.replace(/\b(up|dn)\b/g,'')+' '+(t.chg>=0?'up':'dn')});
$$('[data-mc]').forEach(e=>{const t=DB[e.dataset.mc];if(t)e.textContent='$'+abbr(t.mc)+' MC'});
$$('[data-pv]').forEach(e=>{const p=S.pos.find(x=>x.uid===e.dataset.pv);if(p)e.textContent=usd(val(p))});
$$('[data-pp]').forEach(e=>{const p=S.pos.find(x=>x.uid===e.dataset.pp);if(!p)return;const c=(val(p)/cost(p)-1)*100;e.textContent=pct(c);e.className='ch '+(c<0?'dn':'up')});
$$('[data-total]').forEach(e=>e.innerHTML=money(total()));
const d=d24();$$('[data-d24]').forEach(e=>{e.className='d24 '+(d<0?'dn':'up');e.innerHTML=`${sgn(d)} <span class="mut">24h</span>`});
$$('[data-tc]').forEach(e=>{const t=DB[e.dataset.tc];if(t&&!t.dead){e.textContent=tcText(t);e.className=t.chg>=0?'up':'dn'}});$$('[data-mcb]').forEach(e=>{const t=DB[e.dataset.mcb];if(t)e.textContent='$'+abbr(t.mc)});{const tc=$('#tchart');const t=tc&&DB[curTok()];if(t&&!t.dead)tc.innerHTML=chartHTML(t)}
$$('[data-spark]').forEach(e=>{const t=DB[e.dataset.spark];if(t)e.innerHTML=sparkSvg(t)});{const ab=$('#abTx'),t=ab&&DB[curTok()];if(t)ab.innerHTML=txBlock(t)}
$$('[data-ago]').forEach(e=>e.textContent=ago(+e.dataset.ago));
const pc=$('#pchart');if(pc&&/profile/.test(location.hash+(location.hash?'':'x'))){const s=series(UI.pRange);pc.innerHTML=chartSvg(s.a,s.delta>=0);const r=$('[data-d24r]');if(r){r.className='d24 '+(s.delta>=0?'up':'dn');r.innerHTML=`${sgn(s.delta)} <span class="mut">${UI.pRange}</span>`}}
}
let tickN=0;
function tick(){tickN++;for(const t of ALL){if(t.dead)continue;if(!isMeme(t)){const d=(Math.random()-.5)*2*t.vola;t.p=Math.max(t.p*(1+d),1e-12);if(t.kind==='token')t.mc=t.mc0*(t.p/t.p0);t.chg=(t.p/t.base-1)*100}t.h.push(t.p);if(t.h.length>90)t.h.shift()}
checkPerps();recordEquity();saveMkt();saveBots();
if(!document.hidden){updateDom();if(tickN%4===0){rail();checkLb()}}}
/* ---------- NPC bot traders ----------
 * Memecoin prices only move through trades (bots + anonymous holders), never a random walk.
 * Each memecoin has a hidden quality: long-term (grows toward a cap) or trash (fades after its death MC).
 * Bots differ in how well they read that quality, their size, and their entry/exit rules. */
const ARCH={
pro:{ic:'📈',lbl:'Pro',n:10,rate:.8,fol:[5000,150000],bio:'Patient entries, scaled exits, always keep a moon bag.'},
degen:{ic:'🎰',lbl:'Degen',n:14,rate:1.5,fol:[10,100],bio:'Small bags, big dreams. Copying the leaderboard.'},
sniper:{ic:'🎯',lbl:'Sniper',n:8,rate:1,fol:[300,3000],bio:'First in at the lowest MC, out at 5x.'},
whale:{ic:'🐋',lbl:'Whale',n:4,rate:.25,fol:[2000,25000],bio:'Rarely trades. Long-term plays only.'},
fomo:{ic:'🔥',lbl:'FOMO',n:12,rate:1,fol:[50,800],bio:'If it is pumping, I am in.'},
dip:{ic:'🩹',lbl:'Dip buyer',n:6,rate:.6,fol:[100,2000],bio:'Buying dead charts and bringing them back.'},
dev:{ic:'🛠️',lbl:'Dev',n:4,rate:.4,fol:[500,5000],bio:'Building my own token. Holding, mostly.'}};
const AO={kv4rl:'whale',thinvalue:'whale',YetzerHaraTrap:'whale','0xForgivable':'whale',ColossalResurrection:'pro',leo:'pro'};
const AR={};{const left=[];for(const k in ARCH)for(let i=0;i<ARCH[k].n;i++)left.push(k);
for(const n in AO){AR[n]=AO[n];left.splice(left.indexOf(AO[n]),1)}
TN.filter(n=>!AR[n]).sort((a,b)=>hash(a)-hash(b)).forEach((n,i)=>AR[n]=left[i%left.length])}
const archOf=n=>AR[n]||'degen';
for(const n of TN){const f=ARCH[archOf(n)].fol,r=rng(hash('fol'+n));TR[n].followers=Math.floor(f[0]+(f[1]-f[0])*r()*r())}
const archIc=n=>AR[n]?`<span title="${ARCH[archOf(n)].lbl}" style="font-size:12px">${ARCH[archOf(n)].ic}</span>`:'';
const archTag=n=>AR[n]?`<span class="pill">${ARCH[archOf(n)].ic} ${ARCH[archOf(n)].lbl}</span>`:'';
/* hidden token quality */
const MAJOR=new Set(LISTS.crypto);
const isMeme=t=>!!t&&t.kind==='token'&&!MAJOR.has(t.id);
const Q={};for(const t of ALL){if(!isMeme(t))continue;const r=rng(hash('q'+t.id)),long=r()<(t.vf?.8:.22),d=[60000,86000,127000][Math.floor(r()*3)]*(.9+r()*.2);
Q[t.id]={long,deathMc:long?Infinity:t.mc0>d*.9?t.mc0*(1.2+r()*.8):d,cap:long?t.mc0*(4+r()*20):Infinity}}
const ACC={pro:.88,whale:1,dip:.6,dev:1};
const seesLong=(n,t)=>{const q=Q[t.id];if(!q)return false;return rng(hash(n+'|'+t.id))()<(ACC[archOf(n)]||.5)?q.long:!q.long};
/* bot state, saved across reloads */
const BOTK='apex-demo-bots-v1';
const NH={},NP={},CROWD=[],BS={peak:{},st:{}};
(()=>{let b;try{b=JSON.parse(localStorage.getItem(BOTK))}catch(e){}if(!b)return;
if(b.h)for(const n in b.h)if(TR[n])NH[n]=Object.fromEntries(Object.entries(b.h[n]).filter(([id,h])=>DB[id]&&h&&h.qty>0&&isFinite(h.qty)));
if(b.peak)BS.peak=b.peak;if(b.st)BS.st=b.st})();
const saveBots=()=>{if(wiping)return;try{localStorage.setItem(BOTK,JSON.stringify({h:NH,peak:BS.peak,st:BS.st}))}catch(e){}};
window.addEventListener('pagehide',saveBots);
const nh=n=>NH[n]||(NH[n]={});
const stat=n=>BS.st[n]||(BS.st[n]={real:0,w:0,l:0});
const faded=t=>!!BS.peak[t.id];
const mins=ts=>(Date.now()-ts)/6e4;
const liveTok=()=>ALL.filter(t=>t.kind==='token'&&!t.dead);
const memes=()=>ALL.filter(t=>isMeme(t)&&!t.dead);
const nCount=n=>Object.keys(nh(n)).length;
const ratio=(n,id)=>{const h=nh(n)[id];return h?DB[id].p/h.p0:1};
const rise=(t,k=10)=>{const a=t.h,o=a[Math.max(0,a.length-1-k)];return o?t.p/o:1};
const quiet=t=>{const a=LIVE_TX[t.id];return !a||!a.length||Date.now()-a[a.length-1].ts>12e4};
const THX=['$S looks like the cleanest chart on the board. Starting a position here.','Team is shipping and the socials are real. $S is my long-term bag.','Accumulating $S slowly. This one has legs.','$S just reclaimed support. Adding here.','Volume on $S keeps climbing while MC stays low. Still early.'];
const DGX=['$S to the moon 🚀','$S 100x easy, trust me','aping $S, NFA','$S is the next big one','last $S bag, wish me luck'];
const say=(a,t)=>pick(a).replace(/\$S/g,'$'+t.sym);
function nBuy(n,t,usd,note,cap=.08){if(!t||t.dead)return null;usd=Math.min(usd,cap*depth(t));if(!(usd>=2))return null;
const k=quoteBuy(t,usd),mcAt=t.mc*k.px/t.p,H=nh(n),h=H[t.id]||(H[t.id]={qty:0,cost:0,mc:0,p0:k.px,ts:Date.now(),tp:0,adds:0,rp:0});
h.mc=(h.mc*h.cost+mcAt*usd)/(h.cost+usd);h.p0=(h.p0*h.cost+k.px*usd)/(h.cost+usd);h.qty+=k.qty;h.cost+=usd;
movePrice(t,k.move);noteTx(t.id,true,usd);return {tr:n,type:'Buy',id:t.id,amt:usd,at:mcAt,ak:'mc',note,ts:Date.now()}}
function nSell(n,id,frac,note){const t=DB[id],H=nh(n),h=H[id];if(!t||!h)return null;let q=h.qty*Math.min(frac,1),k=quoteSell(t,q);
if(k.impact>.15){q*=.15/k.impact;k=quoteSell(t,q)}
const f=q/h.qty,c=h.cost*f,mcAt=t.mc,full=f>=.97,s=stat(n);h.qty-=q;h.cost-=c;h.rp=(h.rp||0)+k.out-c;s.real+=k.out-c;
if(full){delete H[id];h.rp>=0?s.w++:s.l++}
movePrice(t,k.move);noteTx(id,false,k.out);return {tr:n,type:full?'Sell':'Reduced',id,amt:k.out,at:mcAt,ak:'mc',note,ts:Date.now()}}
const nPnl=p=>{const t=DB[p.id];return(t.p/p.entry-1)*(p.side==='long'?1:-1)*p.lev};
function nPerp(n,t,margin,lev,side,note){if(NP[n]||!t||t.kind!=='perp')return null;lev=Math.min(lev,t.lev);NP[n]={id:t.id,side,lev,margin,entry:t.p,ts:Date.now()};
return {tr:n,type:'Opened',id:t.id,amt:margin*lev,at:t.p,ak:'px',lev,side,note,ts:Date.now()}}
function nPerpClose(n,note){const p=NP[n];if(!p)return null;const t=DB[p.id],liq=isLiq(p),v=liq?0:Math.max(0,p.margin*(1+nPnl(p))),pnl=v-p.margin;delete NP[n];stat(n).real+=pnl;
return {tr:n,type:liq?'Liquidated':'Closed',id:p.id,amt:p.margin*p.lev,at:t.p,ak:'px',lev:p.lev,side:p.side,pnl,pct:pnl/p.margin*100,note,ts:Date.now()}}
/* a callout from a pro with 5K+ followers makes copy traders follow within 5-60s */
function callout(n,t){const f=TR[n].followers;if(f<5000)return;for(let i=0,k=Math.min(10,1+Math.floor(f/12000));i<k;i++)CROWD.push({at:Date.now()+rnd(5,60)*1e3,id:t.id,by:n})}
const B={
/* reads quality well, buys in tranches, sells 25% at 2x/3x/5x/10x and keeps a moon bag */
pro(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.15||r<-.1||mins(p.ts)>8)return nPerpClose(n)}
const H=nh(n),L=[2,3,5,10];for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0;
if(t.dead||faded(t)||r<.65)return nSell(n,id,1,r<.65?'Stopped out':'Taking the exit');
if(h.tp<L.length&&r>=L[h.tp]){h.tp++;return nSell(n,id,.25,`Took profit at ${L[h.tp-1]}x, holding the rest`)}
if(h.adds<3&&r>.9&&r<1.6&&Math.random()<.15){h.adds++;return nBuy(n,t,rnd(200,2500),'Adding to position')}}
if(!NP[n]&&Math.random()<.2){const t=pick(ALL.filter(x=>x.kind==='perp'));return nPerp(n,t,rnd(800,6000),pick([3,5,10]),t.chg+rnd(-6,6)>=0?'long':'short')}
if(nCount(n)>=4||Math.random()<.4)return null;const c=memes().filter(t=>!H[t.id]&&!faded(t)&&seesLong(n,t)&&t.mc<Q[t.id].cap*.4);if(!c.length)return null;
const t=pick(c),thesis=TR[n].followers>=5000&&Math.random()<.7,it=nBuy(n,t,rnd(300,3000),thesis?'Thesis: '+say(THX,t):'Starter position');if(it&&thesis)callout(n,t);return it},
/* $2-$100 tickets, chases green candles, paper hands; callouts have no effect */
degen(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.5||r<-.4||mins(p.ts)>3)return nPerpClose(n)}
const H=nh(n);for(const id in H){const r=ratio(n,id);if(r<.8||r>1.3||mins(H[id].ts)>1+hash(n+id)%4)return nSell(n,id,1,r<.8?'Paper handed':null)}
if(!NP[n]&&Math.random()<.3)return nPerp(n,pick(ALL.filter(x=>x.kind==='perp')),rnd(2,100),pick([20,25,40,50]),Math.random()<.5?'long':'short');
if(nCount(n)>=4)return null;const m=memes().filter(t=>!H[t.id]),hot=m.filter(t=>rise(t)>1.05),c=hot.length&&Math.random()<.6?hot:m;if(!c.length)return null;
const t=pick(c);return nBuy(n,t,rnd(2,100),Math.random()<.25?'Thesis: '+say(DGX,t):null)},
/* buys the lowest MC tokens with size, sells everything at ~5x */
sniper(n){const H=nh(n);for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0,tg=4.5+(hash(n+id)%11)/10;
if(r>=tg)return nSell(n,id,1,`Hit ${tg.toFixed(1)}x, out`);if(r<.5||(mins(h.ts)>30&&r<1.5)||faded(t))return nSell(n,id,1,'Bailing')}
if(nCount(n)>=3||Math.random()<.5)return null;const c=memes().filter(t=>t.mc<20000&&!H[t.id]&&!faded(t));return c.length?nBuy(n,pick(c),rnd(400,1000),'Sniped early',.25):null},
/* rare, large, only tokens it reads as long-term */
whale(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.12||r<-.08||mins(p.ts)>10)return nPerpClose(n)}
const H=nh(n),L=[4,8];for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0;
if(t.dead||faded(t)||r<.5)return nSell(n,id,1,'Exiting');if(h.tp<L.length&&r>=L[h.tp]){h.tp++;return nSell(n,id,.3,'Trimming, still holding long term')}}
if(Math.random()<.6)return null;
if(!NP[n]&&Math.random()<.3){const l=ALL.filter(x=>x.kind==='perp'&&/^(BTC|ETH|ANT|HYPE)$/.test(x.sym));return nPerp(n,pick(l),rnd(15000,120000),pick([3,5,10]),Math.random()<.6?'long':'short')}
if(nCount(n)>=3)return null;const c=memes().filter(t=>!H[t.id]&&!faded(t)&&t.mc>=5e5&&seesLong(n,t));return c.length?nBuy(n,pick(c),rnd(15000,80000),'Long-term hold',.2):null},
/* only buys what is already pumping, panic sells */
fomo(n){const H=nh(n);for(const id in H){const r=ratio(n,id);if(r<.85)return nSell(n,id,1,'Panic sold');if((r>1.25&&Math.random()<.5)||mins(H[id].ts)>6)return nSell(n,id,1)}
if(nCount(n)>=2||Math.random()<.3)return null;const c=memes().filter(t=>!H[t.id]&&rise(t,20)>1.1).sort((a,b)=>rise(b,20)-rise(a,20)).slice(0,6);return c.length?nBuy(n,pick(c),rnd(50,600),'Chasing the pump'):null},
/* buys tokens far below their high or with no recent trades; sometimes starts a revival */
dip(n){const H=nh(n);for(const id in H){const h=H[id],r=DB[id].p/h.p0;
if(r>=3)return nSell(n,id,1,'Revival paid off');if(r>=2&&h.tp<1){h.tp=1;return nSell(n,id,.5,'Took half off the bounce')}if(r<.6||(mins(h.ts)>25&&r<1.1))return nSell(n,id,1,'Still dead, moving on')}
if(nCount(n)>=3||Math.random()<.5)return null;const c=memes().filter(t=>!H[t.id]&&(t.p<(t.hi||t.p)*.4||quiet(t)));if(!c.length)return null;
const t=pick(c),it=nBuy(n,t,rnd(100,1500),'Buying the dip');
if(it&&Math.random()<(Q[t.id].long?.25:.04)){it.note='Trying to revive '+t.sym;for(let i=0,k=3+Math.floor(Math.random()*4);i<k;i++)CROWD.push({at:Date.now()+rnd(8,90)*1e3,id:t.id,by:n,rev:1})}return it},
/* team member of one long-term token: holds, small profit taking, buybacks */
dev(n){const pool=memes().filter(t=>Q[t.id].long&&t.mc0<5e6).sort((a,b)=>a.id<b.id?-1:1);if(!pool.length)return null;const t=pool[hash(n)%pool.length],h=nh(n)[t.id];
if(!h)return nBuy(n,t,rnd(300,1500),'Dev allocation');const r=t.p/h.p0;
if(r>=3&&h.tp<3&&Math.random()<.3){h.tp++;return nSell(n,t.id,.15,'Dev took a little profit')}
return Math.random()<.08?nBuy(n,t,rnd(100,500),'Dev buyback'):null}};
/* unnamed holders: small trades, biased up for long-term tokens under their cap, down for faded trash */
function anonFlow(){const m=memes();if(!m.length)return;const t=pick(m),q=Q[t.id],f=faded(t),pBuy=f?.25:q.long&&t.mc<q.cap?.56:.48,usd=Math.min(rnd(20,300),.05*depth(t));
if(Math.random()<pBuy){const k=quoteBuy(t,usd);movePrice(t,k.move);noteTx(t.id,true,usd)}else{const k=quoteSell(t,usd/t.p);movePrice(t,k.move);noteTx(t.id,false,k.out)}}
function pickN(f){let tot=0;const c=TN.filter(f).map(n=>[n,tot+=ARCH[archOf(n)].rate]),x=Math.random()*tot;return (c.find(e=>e[1]>=x)||c[c.length-1]||[])[0]}
function npcStep(){const out=[],now=Date.now();
for(const t of memes()){const q=Q[t.id];t.hi=Math.max(t.hi||Math.max(t.p0,t.base),t.p);if(!q.long&&!BS.peak[t.id]&&t.mc>=q.deathMc)BS.peak[t.id]=1}
for(let i=CROWD.length-1;i>=0;i--)if(CROWD[i].at<=now){const c=CROWD.splice(i,1)[0],t=DB[c.id];if(!t||t.dead)continue;
const n=pickN(x=>/^(degen|fomo)$/.test(archOf(x))&&x!==c.by);if(!n)continue;
const it=nBuy(n,t,archOf(n)==='fomo'?rnd(50,600):rnd(2,100),c.rev?'Joining the revival':'Copying '+c.by);if(it)out.push(it)}
for(let a=0;a<3;a++){let it=null;for(let k=0;k<12&&!it;k++){const n=pickN(()=>true);it=B[archOf(n)](n)}if(it)out.push(it)}
anonFlow();anonFlow();return out}
/* ---------- player followers ----------
 * Bots follow the player for: realized profit, time spent on the 24h leaderboard, and theses that work out.
 * Gains are deterministic and linear in profit (splitting a sale does not farm more), capped per day.
 * Big losses and failed theses cost a few followers. At 5K+ followers a thesis triggers copy trades. */
const FOL={perUsd:.05,minUsd:5,lossPerUsd:.02,lossMaxFrac:.02,capBase:300,capFrac:.15,callFol:5000,callGap:36e5,lbPerMin:[1,10]};
const dayKey=()=>new Date().toISOString().slice(0,10);
function folInit(){if(!Number.isFinite(S.followers)||S.followers<0)S.followers=1;S.followers=Math.floor(S.followers);if(!Number.isFinite(S.folFrac))S.folFrac=0;
if(!Array.isArray(S.fans))S.fans=[];S.fans=S.fans.filter(n=>TR[n]);if(!S.folDay||S.folDay.d!==dayKey())S.folDay={d:dayKey(),n:0};if(!S.lastCall||typeof S.lastCall!=='object')S.lastCall={}}
folInit();
const folCap=()=>Math.floor(FOL.capBase+FOL.capFrac*S.followers);
/* adds (or removes) followers, keeps fractions, respects the daily cap for gains; returns whole followers changed */
function addFollowers(x,why){folInit();if(!Number.isFinite(x)||x===0)return 0;
if(x>0)x=Math.min(x,Math.max(0,folCap()-S.folDay.n));
let tot=S.folFrac+x,whole=tot>=0?Math.floor(tot):Math.ceil(tot);S.folFrac=tot-whole;
if(whole<0)whole=-Math.min(-whole,S.followers);
if(!whole){save();return 0}
S.followers+=whole;if(whole>0){S.folDay.n+=whole;folNotify(whole,why)}else{S.fans.splice(0,Math.min(-whole,S.fans.length))}
save();return whole}
function folNotify(k,why){const pool=TN.filter(n=>!S.fans.includes(n)).sort((a,b)=>(ARCH[archOf(b)].rate)-(ARCH[archOf(a)].rate)||hash(a+S.followers)-hash(b+S.followers));
const names=pool.slice(0,Math.min(k,3));S.fans.push(...names);
const who=names.length?names[0]+(k>1?` and ${nf(k-1,0)} other${k>2?'s':''}`:''):`${nf(k,0)} trader${k>1?'s':''}`;
const msg=`${who} started following you${why?' · '+why:''}`;
if(S.nt.enable&&!S.nt.pause){S.notifs.unshift({t:msg,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);toast(msg)}}
/* called for every realized sale/close of the player */
function folOnRealized(pnl,cost){if(!Number.isFinite(pnl)||!Number.isFinite(cost)||cost<=0)return 0;
if(pnl>=FOL.minUsd){const pct=pnl/cost*100,m=1+Math.min(3,Math.log2(1+Math.max(0,pct)/100));return addFollowers(pnl*FOL.perUsd*m,pct>=100?`${(1+pct/100).toFixed(1)}x trade`:'profitable trade')}
if(pnl<=-FOL.minUsd&&pnl/cost<=-.3){const lose=Math.min(-pnl*FOL.lossPerUsd,S.followers*FOL.lossMaxFrac);return addFollowers(-lose)}
return 0}
/* leaderboard: top of the board earns 10 followers/min, bottom 1/min; at most 5 min credited per tick */
function folLbTick(now=Date.now()){const last=S.folLbTs||now;S.folLbTs=now;const m=myRank('24h');if(m.rank==null)return 0;
const mins=Math.min(5,Math.max(0,(now-last)/6e4)),N=Math.max(2,LBT.length),[lo,hi]=FOL.lbPerMin,rate=lo+(hi-lo)*(N-m.rank)/(N-1);
return addFollowers(rate*mins,`#${m.rank} on the leaderboard`)}
/* thesis: views grow with followers; 2x after posting wins followers, -50% loses some */
function folThesisTick(now=Date.now()){let d=0;for(const id in S.thesis){const t=DB[id];if(!t)continue;for(const th of S.thesis[id]){if(!th||!Number.isFinite(th.mc)||th.mc<=0)continue;
const age=(now-th.ts)/864e5;if(age>7||t.dead)continue;
th.vf=(th.vf||0)+(.05+S.followers*.002)*Math.exp(-age);const w=Math.floor(th.vf);th.vf-=w;th.views=(th.views||0)+w;th.likes=Math.max(th.likes||0,Math.floor(th.views*.06)+(th.liked?1:0));
if(!th.up&&t.mc>=th.mc*2){th.up=1;d+=addFollowers(Math.min(5+th.views*.05,50+S.followers*.2),`your $${t.sym} thesis did 2x`)}
else if(!th.dn&&!th.up&&t.mc<=th.mc*.5&&now-th.ts>6e5){th.dn=1;d+=addFollowers(-Math.min(Math.max(1,th.views*.01),S.followers*FOL.lossMaxFrac))}}}
return d}
/* a thesis from a 5K+ account makes copy traders buy (max once per token per hour) */
function folCallout(id,now=Date.now()){const t=DB[id];if(!t||t.dead||t.kind!=='token'||S.followers<FOL.callFol||now-(S.lastCall[id]||0)<FOL.callGap)return 0;
S.lastCall[id]=now;const k=Math.min(10,1+Math.floor(S.followers/12000));for(let i=0;i<k;i++)CROWD.push({at:now+rnd(5,60)*1e3,id,by:S.user.username});return k}
let folT=0;function folTick(){const now=Date.now();if(now-folT<15e3)return;folT=now;folThesisTick(now);folLbTick(now)}
function feedTick(){folTick();const its=npcStep(),it=its[0];for(const x of its){FEED.unshift(x);followAlert(x)}while(FEED.length>80)FEED.pop();
if(it&&/feed/.test(location.hash)&&window.scrollY<120&&$('#feedList')&&!UI.fHidden.includes(it.type)&&(!UI.fFol||S.follows.includes(it.tr)))$('#feedList').innerHTML=feedList()}
function notifTick(){if(!S.nt.enable||S.nt.pause||!S.nt.trending)return;const t=pick(ALL.filter(x=>x.kind==='token'&&!x.dead));S.notifs.unshift({t:`Trending: ${t.sym} is being traded by ${Math.floor(rnd(6,40))} users`,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);save();if(/home|^$/.test(location.hash.replace(/^#\/?/,'')||'home')&&!$('#ov'))render(true)}
/* ---------- boot ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act],[data-go]');if(!el)return;if(el.dataset.go){closeSheet();buzz();go(el.dataset.go);return}const f=ACT[el.dataset.act];if(f){if(!['closeSheet','follow','rmRec'].includes(el.dataset.act))buzz();f(el,e)}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='tamt'&&UI.tr){UI.tr.amt=t.value;$('#est1').textContent=estTxt(DB[UI.tr.id],UI.tr,parseNum(t.value)||0)}if(t.id==='lev'&&UI.tr){UI.tr.lev=+t.value;$('#levv').textContent=t.value+'x';$('#est1').textContent=estTxt(DB[UI.tr.id],UI.tr,parseNum(UI.tr.amt)||0);const b=$('.cta');if(b&&UI.tr.mode==='buy')b.textContent=`Open ${UI.tr.lev}x ${UI.tr.side==='long'?'Long':'Short'}`}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target.id==='amtin'){$('.cta')?.click()}});
window.addEventListener('hashchange',()=>{closeSheet();UI.qt=false;render()});
seedFeed();
const NAV=[['home','navHome'],['search','search'],['feed','link'],['leaderboard','navLb'],['profile','user']];
const navIcon=(k,i)=>k==='profile'?`<img class="av" src="${S.user.avatar||IMG.AVATAR}" alt="">`:I(i,22);
$('#app').innerHTML=`<aside class="side"><div class="brand"><img src="${IMG.LOGO}" alt="">${BRAND}</div>${NAV.map(([k,i])=>`<button class="navb" data-nav="${k}" data-go="${k}">${navIcon(k,i)}<span>${t_(k==='leaderboard'?'lb':k)}</span></button>`).join('')}<div class="sp"></div><div class="mini"><div class="l">Balance</div><div class="v" data-total></div><button class="btn pri sm" style="width:100%" data-act="deposit">${t_('deposit')}</button></div></aside><main id="main"></main><aside class="rail" id="rail"></aside>`;
const dock=document.createElement('nav');dock.className='dock';dock.innerHTML=NAV.map(([k,i])=>`<button data-nav="${k}" data-go="${k}" aria-label="${k}">${navIcon(k,i)}</button>`).join('');document.body.appendChild(dock);
if(!location.hash)history.replaceState(null,'','#/home');
if(!S.loggedIn)showLogin();
render();
setInterval(tick,1500);setInterval(feedTick,3200);setInterval(notifTick,45000);
window.__apex={S,DB,UI,go,ACT,npc:{AR,ARCH,Q,CROWD,BS,NH,step:npcStep,tick,FEED},fol:{FOL,addFollowers,folOnRealized,folLbTick,folThesisTick,folCallout,folCap}};
})();
+abbr(t.mc)}</b><span>${perp?'24h volume':'Market cap'}</span></div><div><b>${abbr(t.vol)}</b><span>24h volume</span></div></div></div>
${dead?'<div class="banner" style="margin-top:12px;color:#ffb4a6;background:#2a1613">'+I('info',16)+'<span><b style="color:#ff7a5c">Token rugged / dead.</b> Liquidity was removed, so the chart is frozen and buying is disabled.</span></div>':''}
<div class="tchart" id="tchart">${chartHTML(t)}</div>
<div class="tfrow">${TFS.map(x=>`<button class="${tf===x?'on':''}" ${dead&&x==='LIVE'?'disabled':''} data-act="tTf" data-v="${x}">${x}</button>`).join('')}<span class="vr"></span><button data-act="tType" style="color:var(--up)">${I(UI.tType==='line'?'grid':'sort',19)}</button></div>
${card}
<div style="padding:12px 16px 0"><button style="display:flex;gap:10px;align-items:center;color:var(--acc2);font-weight:700" data-act="thesisSheet"><span style="width:26px;height:26px;border-radius:50%;border:1px solid #2a2f6a;display:grid;place-items:center">${I('plus',14)}</span> Update thesis</button>${th}</div>
${perp?'':txList(t)}
<div class="tabs" style="margin-top:22px;${perp?'display:none':''}">${[['holders','Holders'],['feed','Feed'],['about','About']].map(([k,l])=>`<button class="${UI.tTab===k?'on':''}" data-act="tTab" data-v="${k}">${l}</button>`).join('')}</div>
<div style="padding-bottom:20px">${tabBody}</div>
<div class="tbar">${UI.qt&&!perp?qtPanel(t,cash):`${warn?`<div class="twarn">${I('warn',16)}<b>Warning: ${warn}</b><button data-act="tInfo" class="mut">${I('info',15)}</button></div>`:''}<div class="tbtns">${(S.st.flip?[1,0]:[0,1]).map(i=>[`<button class="tb sell" data-act="tSell" ${held.length?'':'disabled'}>${perp?'Close':'Sell'}</button>`,`<button class="tb buy" data-act="tBuy" ${dead?'disabled':''}>${dead?'Buying disabled':cash<1?(perp?'Deposit to trade':'Deposit to buy'):(perp?'Open position':'Buy')}</button>`][i]).join('')}<button class="tb bolt" data-act="tQuick" aria-label="Quick trades">${I('bolt',22)}</button></div>`}</div></div>`}
P.warn='<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.1"/>';
const fv=v=>'$'+(+v).toString();
function qtPanel(t,cash){const q=S.qt;return `<div class="qt"><div class="qh"><span>${I('bolt',18)} Quick Trades</span><button class="gear" data-act="qtSet" aria-label="Quick trade settings">${I('sl',20)}</button></div><div class="qr"><b class="up">Buy</b>${q.buy.map(v=>`<button class="qb" data-act="qtBuy" data-v="${v}" ${t.dead?'disabled':''}>${fv(v)}</button>`).join('')}</div><div class="qr"><b class="dn">Sell</b>${q.sell.map(v=>`<button class="qb s" data-act="qtSell" data-v="${v}">${v}%</button>`).join('')}</div><div class="qf"><span>Cash ${usd(cash,cash%1?2:0)}</span><span class="sl">${I('bolt',15)} ${q.auto?'Auto':q.slip+'%'}</span></div><button class="btn block" style="background:#14141f" data-act="qtClose">Close</button></div>`}
function openTrade(id,mode){if(!DB[id])return;const t=DB[id];UI.tr={id,mode:mode||'buy',amt:'',pct:100,side:'long',lev:Math.min(10,t.lev||1),err:''};sheet(tradeHTML())}

const PAGES={token:pgToken,home:pgHome,search:pgSearch,feed:pgFeed,leaderboard:pgLb,profile:pgProfile,rewards:pgRewards,settings:pgSettings};
TX.en.rewards='Rewards';
/* ---------- sheets content ---------- */
function depositSheet(){sheet(`<h3>Deposit with</h3><div class="sd">Demo only: no real money moves</div>${[['Bank Account','bank','Bank transfer · usually 2-3 business days','<span class="pill">New</span><span class="pill g">Lowest fees</span>'],['Crypto','grid','Receive USDC from a crypto wallet',''],['Debit','card','Deposit cash with a debit card',''],['Exchanges and apps','wallet','Cash App, Coinbase, Binance','']].map(([n,ic,d,tg])=>`<button class="opr" data-act="depAmt" data-v="${n}"><span class="g"><div class="t">${n}${tg}</div><div class="d">${d}</div></span>${I(ic,22)}</button>`).join('')}<button class="btn block" style="background:transparent;color:var(--acc2)" data-act="wdSheet">Withdraw instead</button>`)}
function amtSheet(title,sub_,btn,act,data,chips){sheet(`<h3>${title}</h3><div class="sd">${sub_}</div>${data.pre||''}<div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00" autofocus></div><div class="q">${chips.map(c=>`<button data-act="chipAmt" data-v="${c}">$${c}</button>`).join('')}</div><div class="err" id="amte"></div><button class="cta acc" data-act="${act}" data-v="${esc(data.v||'')}">${btn}</button>`);setTimeout(()=>$('#amtin')?.focus(),50)}
function wdSheet(){sheet(`<h3>Choose withdraw method</h3><div class="sd">Available cash: ${usd(S.cash.tokens)}</div>${[['Bank account (US only)','Withdraw US dollars via ACH','bank'],['Crypto wallet','Withdraw USDC to a supported network','wallet'],['Finance apps','PayPal, Venmo, Robinhood, Wealthsimple, etc.','grid']].map(([n,d,i])=>`<button class="opr" data-act="wdAmt" data-v="${n}"><span class="g"><div class="t">${n}</div><div class="d">${d}</div></span>${I(i,22)}</button>`).join('')}`)}
function cashSheet(){sheet(`<div style="text-align:center;color:var(--mut);font-size:12px">Total cash</div><div style="text-align:center;font-size:30px;font-weight:700;margin:2px 0 12px" data-cashs>${usd(S.cash.tokens+S.cash.perps,0)}</div><div class="cardx" style="border:1px solid var(--line)"><div class="rl"><span>Tokens cash</span><b>${usd(S.cash.tokens)}</b></div><div class="rl"><span>Perps cash</span><b>${usd(S.cash.perps)}</b></div><button class="btn block" style="background:#1a1a28;margin-top:8px" data-act="transferSheet">${I('swap',16)} Transfer cash</button></div><div style="height:10px"></div><button class="opr" data-act="deposit"><span class="g"><div class="t">Deposit</div><div class="d">Crypto, Google Pay, Debit card, or bank account</div></span>${I('plus',20)}</button><button class="opr" data-act="wdSheet"><span class="g"><div class="t">Withdraw</div><div class="d">Bank account or crypto wallet</div></span>${I('up',20)}</button><button class="opr" data-act="sendSheet"><span class="g"><div class="t">Send</div><div class="d">Transfer cash to anyone on ${BRAND}</div></span>${I('send',20)}</button><div style="text-align:center"><button style="color:var(--acc2);font-weight:700;padding:8px" data-act="xferHist">${I('hist',15)} View transfer history</button></div>`)}
function xferHist(){sheet(`<h3>Transfer history</h3><div class="sd">Deposits, withdrawals, sends and transfers</div>${S.xfer.length?S.xfer.map(x=>`<div class="rl"><span><b>${x.type}</b><div class="mut" style="font-size:11px">${esc(x.via||'')} · ${dt(x.ts)}</div></span><b class="${x.amt<0?'dn':'up'}">${sgn(x.amt)}</b></div>`).join(''):emptyBox('No transfers yet.')}`)}
function transferSheet(dir){dir=dir||'t2p';sheet(`<h3>Transfer cash</h3><div class="sd">Move cash between your Tokens and Perps balances</div><div class="seg"><button class="${dir==='t2p'?'on acc':''}" data-act="transferSheet" data-v="t2p">Tokens → Perps</button><button class="${dir==='p2t'?'on acc':''}" data-act="transferSheet" data-v="p2t">Perps → Tokens</button></div><div class="nfo"><span>Available</span><b>${usd(dir==='t2p'?S.cash.tokens:S.cash.perps)}</b></div><div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00"></div><div class="err" id="amte"></div><button class="cta acc" data-act="doTransfer" data-v="${dir}">Transfer</button>`)}
function sendSheet(){sheet(`<h3>Send cash</h3><div class="sd">Available: ${usd(S.cash.tokens)}</div><div class="field"><span class="mut">@</span><input id="sendto" placeholder="username"></div><div class="field"><span class="mut">$</span><input id="amtin" inputmode="decimal" placeholder="0.00"></div><div class="err" id="amte"></div><button class="cta acc" data-act="doSend">Send</button>`)}
function bellSheet(){S.notifs.forEach(n=>n.u=0);save();sheet(`<h3>Notifications</h3><div class="sd">${S.nt.enable?'You are up to date':'Notifications are turned off'}</div>${S.notifs.map(n=>`<div class="nrow"><span style="flex:1">${esc(n.t)}<div class="mut" style="font-size:11px;margin-top:2px">${ago(n.ts)} ago</div></span></div>`).join('')}`);if(location.hash.includes('home')||!location.hash)render()}
/* trade sheet */
function sparkSvg(t){const a=t.h,mn=Math.min(...a),mx=Math.max(...a),w=400,h=96;const up=a[a.length-1]>=a[0];const pts=a.map((v,i)=>[i/(a.length-1)*w,6+(h-12)-(mx===mn?.5:(v-mn)/(mx-mn))*(h-12)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const c=up?'#2fe27a':'#ff5a3c';return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}L${w} ${h}L0 ${h}Z" fill="${c}" fill-opacity=".1"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function openToken(id){if(!DB[id]){toast('Details not available for this token.');return}UI.tf=null;UI.tTab='holders';UI.qt=false;go('token/'+encodeURIComponent(id))}
function tradeHTML(){const tr=UI.tr,t=DB[tr.id],perp=t.kind==='perp';const held=S.pos.filter(p=>p.open&&p.id===t.id);const hv=held.reduce((a,p)=>a+val(p),0);const hc=held.reduce((a,p)=>a+cost(p),0);
const modes=[['sell',perp?'Close':'Sell'],['buy',perp?'Open':'Buy']];if(S.st.flip)modes.reverse();
let body='';const cash=perp?S.cash.perps:S.cash.tokens;
if(t.dead&&tr.mode==='buy')body='<div class="mut" style="padding:14px 0">Buying is disabled: this token was rugged and has no liquidity.</div>';else if(tr.mode==='buy'){const a=parseNum(tr.amt)||0;
if(perp)body=`<div class="seg" style="margin-top:10px"><button class="${tr.side==='long'?'on buy':''}" data-act="tside" data-v="long">Long</button><button class="${tr.side==='short'?'on sell':''}" data-act="tside" data-v="short">Short</button></div><div class="nfo"><span>Leverage</span><b id="levv">${tr.lev}x</b></div><input type="range" id="lev" min="1" max="${t.lev}" value="${tr.lev}">`;
body+=`<div class="field" style="margin-top:10px"><span class="mut">$</span><input id="tamt" inputmode="decimal" placeholder="${perp?'Margin':'Amount'}" value="${esc(tr.amt)}"></div><div class="q">${[1,5,25,100].map(v=>`<button data-act="tchip" data-v="${v}">$${v}</button>`).join('')}<button data-act="tchip" data-v="max">Max</button></div><div class="nfo"><span>${perp?'Perps cash':'Cash'}</span><b>${usd(cash)}</b></div><div class="nfo"><span id="est1">${estTxt(t,tr,a)}</span><span></span></div>`;}
else if(perp){body=held.length?held.map(p=>{const v=val(p),pc=(v/p.margin-1)*100;return `<div class="rl" style="flex-wrap:wrap;gap:8px"><span style="white-space:nowrap">${levChip(p.side,p.lev)} <span class="mut" style="margin-left:6px">${usd(p.margin)} margin</span></span><span><b class="${pc<0?'dn':'up'}">${usd(v)} (${pct(pc)})</b> <button class="fl" style="margin-left:8px" data-act="tpsl" data-uid="${p.uid}">TP/SL</button><button class="fl" style="margin-left:8px" data-act="tclose" data-uid="${p.uid}">Close</button></span></div>`}).join(''):'<div class="mut" style="padding:14px 0">You have no open position in this market.</div>'}
else{body=held.length?`<div class="q">${[25,50,75,100].map(v=>`<button class="${tr.pct===v?'on':''}" data-act="tpct" data-v="${v}">${v}%</button>`).join('')}</div><div class="nfo"><span>You receive ≈</span><b id="est1">${usd(quoteSell(t,held[0].qty*tr.pct/100).out,4>hv?4:2)}</b></div>`:'<div class="mut" style="padding:14px 0">You don\'t hold this token yet.</div>'}
const showCta=(tr.mode==='buy'&&!t.dead)||(tr.mode==='sell'&&!perp&&held.length);
const ctaT=tr.mode==='buy'?(perp?`Open ${tr.lev}x ${tr.side==='long'?'Long':'Short'}`:`Buy ${esc(t.sym)}`):`Sell ${tr.pct}%`;
return `<div class="trade-sheet"><div class="trade-sheet-head" style="display:flex;align-items:center;gap:12px">${ico(t,44)}<div style="flex:1"><b style="font-size:18px">${esc(t.sym)}${perp?`<span class="tag">${t.lev}x</span>`:''}</b><div class="mut" style="font-size:12px">${esc(t.name)}${perp?' · Perp':''}</div></div>${perp?'':`<button class="ibtn" data-act="twatch" aria-label="Watchlist" style="${S.watch.includes(t.id)?'color:#f2c94c':''}">${I('star',20)}</button>`}<button class="ibtn" data-act="closeSheet">${I('x',20)}</button></div>
<div style="margin-top:12px"><span style="font-size:28px;font-weight:800" data-p="${esc(t.id)}">${fmtP(t.p)}</span> <span class="ch ${t.chg>=0?'up':'dn'}" data-c="${esc(t.id)}" style="font-weight:700;font-size:13px">${pct(t.chg)}</span></div>${t.dead?'<div class="spark mut" style="display:grid;place-items:center;font-size:12px">Chart halted: token rugged</div>':`<div class="spark" data-spark="${esc(t.id)}">${sparkSvg(t)}</div>`}
<div class="stats"><div><small>${perp?'Max leverage':'Market cap'}</small><b ${perp?'':`data-mc="${esc(t.id)}"`}>${perp?t.lev+'x':'$'+abbr(t.mc)+' MC'}</b></div><div><small>24h volume</small><b>$${abbr(t.vol)}</b></div><div><small>Your position</small><b>${held.length?usd(hv):'—'}</b></div></div>
<div class="seg">${modes.map(([k,l])=>`<button class="${tr.mode===k?'on '+(k==='buy'?'buy':'sell'):''}" data-act="tmode" data-v="${k}">${l}</button>`).join('')}</div>${body}<div class="err" id="terr">${tr.err||''}</div>${showCta?`<button class="cta ${tr.mode==='buy'?'buy':'sell'}" data-act="texec">${ctaT}</button>`:''}</div>`}
function estTxt(t,tr,a){if(t.kind==='perp'){const l=tr.lev;return `Size ${usd(a*l)} · Fee ${usd(a*l*PERP_FEE)} · Liq. ≈ ${l===1&&tr.side==='long'?'none':fmtP(liqPx(t.p,l,tr.side,t))}`}if(!(a>0))return '';const k=quoteBuy(t,a);return `≈ ${abbr(k.qty)} ${t.sym} · Fee ${usd(k.fee)} · Impact ${(k.impact*100).toFixed(2)}%`}
function retrade(){if($('#sb')&&UI.tr)$('#sb').innerHTML=tradeHTML()}
function tpslSheet(id){const p=S.pos.find(x=>x.uid===id&&x.open);if(!p)return;const t=DB[p.id];UI.tr=null;sheet(`<h3>Take profit / Stop loss</h3><div class="sd">${esc(t.sym)} ${p.lev}x ${p.side} · now ${fmtP(t.p)} · liq. ≈ ${fmtP(liqPx(p.entry,p.lev,p.side,t))}</div><div class="lbl">Take profit price (empty = off)</div><div class="field"><span class="mut">$</span><input id="tpin" inputmode="decimal" value="${p.tp||''}"></div><div class="lbl">Stop loss price (empty = off)</div><div class="field"><span class="mut">$</span><input id="slin" inputmode="decimal" value="${p.sl||''}"></div><div class="err" id="tperr"></div><button class="cta acc" data-act="saveTpsl" data-uid="${p.uid}">Save</button>`)}
function setTpsl(id,tpRaw,slRaw){const p=S.pos.find(x=>x.uid===id&&x.open);if(!p)return 'Position is already closed.';const t=DB[p.id],d=p.side==='long'?1:-1;const rd=r=>String(r).trim()===''?null:parseNum(r);const tp=rd(tpRaw),sl=rd(slRaw);if((tp!==null&&!(tp>0))||(sl!==null&&!(sl>0)))return 'Enter a valid price.';if(tp!==null&&d*(tp-t.p)<=0)return `Take profit must be ${d>0?'above':'below'} the current price.`;if(sl!==null&&d*(t.p-sl)<=0)return `Stop loss must be ${d>0?'below':'above'} the current price.`;if(sl!==null&&d*(sl-liqPx(p.entry,p.lev,p.side,t))<=0)return 'Stop loss is beyond the liquidation price.';p.tp=tp;p.sl=sl;save();return ''}
function checkPerps(){for(const p of S.pos.filter(x=>x.open&&x.kind==='perp')){const t=DB[p.id],d=p.side==='long'?1:-1;const why=isLiq(p)?'liquidated':p.tp&&d*(t.p-p.tp)>=0?'take profit hit':p.sl&&d*(t.p-p.sl)<=0?'stop loss hit':'';if(!why)continue;closePos(p.uid,why==='liquidated'?'Liquidated':'Closed');const msg=`${t.sym} ${p.lev}x position: ${why}`;S.notifs.unshift({t:msg,ts:Date.now(),u:1});toast(msg,why!=='take profit hit');save();retrade();render(true)}}
function followAlert(f){if(!S.nt.enable||S.nt.pause||!S.follows.includes(f.tr))return;const t=DB[f.id];if(!t||f.amt<(t.kind==='perp'?S.nt.perpMin:S.nt.tokMin))return;const msg=`${f.tr}: ${f.type} ${t.sym} ($${abbr(f.amt)})`;S.notifs.unshift({t:msg,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);save();toast(msg)}
/* ---------- actions ---------- */
const ACT={
tog(el){const k=el.dataset.k;setPath(S,k,!getPath(S,k));save();render(true);if(k==='st.mfa'||k==='st.passkey')return;},
setv(el){const v=el.dataset.num?+el.dataset.v:el.dataset.v;setPath(S,el.dataset.k,v);save();render(true)},
customMin(el){const v=parseNum(prompt('Minimum trade size in USD'));if(v>0){setPath(S,el.dataset.k,v);save();render(true)}},
disableAll(){S.follows.forEach(h=>0);S.nt.fol=false;S.nt.pause=true;save();render(true);toast('Following alerts disabled')},
setLang(el){S.lang=el.dataset.v;save();$$('.navb[data-nav] span').forEach(e=>{const k=e.parentElement.dataset.nav;e.textContent=t_(k==='leaderboard'?'lb':k)});render(true)},
back(){const h=location.hash.replace(/^#\/?/,'').split('/');h.pop();go(h.length?h.join('/'):'profile')},
bell(){bellSheet()},deposit(){depositSheet()},depwd(){depositSheet()},wdSheet(){wdSheet()},cashSheet(){cashSheet()},xferHist(){xferHist()},sendSheet(){sendSheet()},transferSheet(el){transferSheet(el?.dataset?.v)},closeSheet(){closeSheet()},
depAmt(el){amtSheet('Deposit',`${esc(el.dataset.v)} · demo funds credited instantly`,'Deposit','doDeposit',{v:el.dataset.v},[10,50,100,500])},
wdAmt(el){amtSheet('Withdraw',`Available: ${usd(S.cash.tokens)} · ${esc(el.dataset.v)}`,'Withdraw','doWithdraw',{v:el.dataset.v},[10,50,100])},
chipAmt(el){$('#amtin').value=el.dataset.v},
doDeposit(el){const a=parseNum($('#amtin').value);if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}S.cash.tokens+=a;S.xfer.unshift({type:'Deposit',amt:a,via:el.dataset.v,ts:Date.now()});save();closeSheet();toast(`Deposited ${usd(a)}`);render(true)},
doWithdraw(el){const a=parseNum($('#amtin').value);if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash.tokens+1e-9){$('#amte').textContent='Amount exceeds available cash.';return}S.cash.tokens-=a;S.xfer.unshift({type:'Withdraw',amt:-a,via:el.dataset.v,ts:Date.now()});save();closeSheet();toast(`Withdrawn ${usd(a)} (demo)`);render(true)},
doTransfer(el){const a=parseNum($('#amtin').value),d=el.dataset.v;const from=d==='t2p'?'tokens':'perps',to=d==='t2p'?'perps':'tokens';if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash[from]+1e-9){$('#amte').textContent='Not enough cash in source balance.';return}S.cash[from]-=a;S.cash[to]+=a;S.xfer.unshift({type:'Transfer',amt:a,via:from+' → '+to,ts:Date.now()});save();closeSheet();toast(`Moved ${usd(a)} to ${to}`);render(true)},
doSend(){const to=$('#sendto').value.trim().replace(/^@/,''),a=parseNum($('#amtin').value);if(!to){$('#amte').textContent='Enter a username.';return}if(!(a>0)){$('#amte').textContent='Enter a valid amount.';return}if(a>S.cash.tokens+1e-9){$('#amte').textContent='Not enough cash.';return}const who=[...TN,...S.follows,S.user.referrer].find(n=>n.toLowerCase()===to.toLowerCase());if(!who||who.toLowerCase()===S.user.username.toLowerCase()){$('#amte').textContent='User not found.';return}S.cash.tokens-=a;S.xfer.unshift({type:'Send',amt:-a,via:'to @'+who,ts:Date.now()});save();closeSheet();toast(`Sent ${usd(a)} to @${who}`);render(true)},
token(el){const id=el.dataset.id;if(id)openToken(id)},
sres(el){const k=el.dataset.k,id=el.dataset.id;S.recents=S.recents.filter(r=>!(r[0]===k&&r[1]===id));S.recents.unshift([k,id]);S.recents=S.recents.slice(0,20);save();if(k==='trader')traderSheet(id);else if(k==='clan'){const c=CLANS.find(x=>x.n===id);sheet(`<div style="display:flex;gap:12px;align-items:center">${ico(id,52,0)}<div><b style="font-size:18px">${esc(id)}</b><div class="mut">${c.m} members</div></div></div><div class="stats"><div><small>24h PnL</small><b class="up">+$${nf(c.p)}</b></div><div><small>Members</small><b>${c.m}</b></div><div><small>Rank</small><b>#${CLANS.indexOf(c)+1}</b></div></div><button class="cta acc" data-act="joinClan" data-id="${esc(id)}">Request to join</button>`)}else openToken(id)},
joinClan(el){closeSheet();toast('Request sent to '+el.dataset.id)},
rmRec(el,e){e.stopPropagation();S.recents=S.recents.filter(r=>!(r[0]===el.dataset.k&&r[1]===el.dataset.id));save();$('#sres').innerHTML=searchResults()},
clrRec(){S.recents=[];save();$('#sres').innerHTML=searchResults()},
sTab(el){UI.sTab=el.dataset.v;render(true)},
async paste(){try{const t=await navigator.clipboard.readText();$('#sq').value=t;UI.sq=t;$('#sres').innerHTML=searchResults()}catch(e){toast('Clipboard unavailable. Type to search.',1)}},
hTab(el){UI.hTab=el.dataset.v;render(true)},hChip(el){UI.hChip=el.dataset.v;render(true)},
hFilter(){const opts=[['default','Default order'],['gainers','Top gainers'],['losers','Top losers'],['volume','Highest volume'],['marketcap','Largest market cap']];sheet(`<h3>Market sorting</h3><div class="sd">Sort the current market list</div>${opts.map(([v,l])=>`<button class="opr" data-act="hSort" data-v="${v}"><span class="g"><div class="t">${l}</div></span>${UI.hSort===v?'<span class="sort-check">✓</span>':''}</button>`).join('')}`)},
hSort(el){UI.hSort=el.dataset.v;closeSheet();render(true)},
trader(el){traderSheet(el.dataset.h)},
follow(el,e){e.stopPropagation();const h=el.dataset.h;const i=S.follows.indexOf(h);if(i<0){S.follows.push(h);toast('Following '+h)}else{S.follows.splice(i,1)}save();$$(`[data-act="follow"][data-h="${CSS.escape(h)}"]`).forEach(b=>{const on=S.follows.includes(h);b.classList.toggle('on',on);b.textContent=on?(b.textContent==='Unfollow'?'Unfollow':'Following'):'Follow'});$$(`[data-fc="${CSS.escape(h)}"]`).forEach(c=>{c.textContent=nf(folN(h),0)});if(/profile|settings/.test(location.hash))render(true)},
fFol(){UI.fFol=!UI.fFol;render(true)},fUnhide(){UI.fHidden=[];render(true)},recap(){UI.recap=!UI.recap;render(true)},like(){UI.liked=!UI.liked;$('#lk').textContent=35+(UI.liked?1:0)},
fFilter(){const all=['Buy','Sell','Opened','Closed','Reduced','Liquidated'];sheet(`<h3>Feed filters</h3><div class="sd">Choose which activity types to show</div>${all.map(k=>`<div class="set" style="padding:12px 0"><span class="g">${chipT(k)}</span>${sw('fh.'+k,!UI.fHidden.includes(k)).replace('data-act="tog"','data-act="fToggle"')}</div>`).join('')}<button class="cta acc" data-act="closeSheet">Done</button>`)},
fToggle(el){const k=el.dataset.k.slice(3);UI.fHidden=UI.fHidden.includes(k)?UI.fHidden.filter(x=>x!==k):[...UI.fHidden,k];el.classList.toggle('on');$('#feedList')&&($('#feedList').innerHTML=feedList())},
lbTab(el){UI.lbTab=el.dataset.v;render(true)},lbR(el){UI.lbR=el.dataset.v;render(true)},
shareProfile(){const l=`${BRAND.toLowerCase()}.app/${S.user.username}`;navigator.clipboard?.writeText(l).then(()=>toast('Profile link copied'),()=>toast(l));if(!navigator.clipboard)toast(l)},
pRange(el){UI.pRange=el.dataset.v;render(true)},pState(el){UI.pState=el.dataset.v;render(true)},pFilter(el){UI.pFilter=el.dataset.v;render(true)},pSort(){UI.pSort=UI.pSort==='recent'?'pnl':'recent';render(true)},pSearch(){UI.pSearch=!UI.pSearch;UI.pQ='';render(true)},showHidden(){UI.pShowHidden=!UI.pShowHidden;render(true)},
rwR(el){UI.rwR=el.dataset.v;render(true)},rwH(el){UI.rwH=el.dataset.v;render(true)},
copyLink(el){const l=el.dataset.v;navigator.clipboard?.writeText(l).then(()=>toast('Invite link copied'),()=>toast(l));if(!navigator.clipboard)toast(l)},
shareLink(el){if(navigator.share)navigator.share({url:'https://'+el.dataset.v}).catch(()=>{});else ACT.copyLink(el)},
learn(){toast('Creator rewards: earn a share of fees when others trade tokens you launched.')},
boost(){sheet(`<div style="text-align:center;color:var(--acc2)">${I('rocket',26)}</div><h3>Boosts from chains</h3><div class="sd">Select chains boost your creator rewards when you trade on their networks.</div><div class="opr"><span class="ico" style="--s:40px;background:#2c6e8e">El</span><span class="g"><div class="t">Trade on Elysium</div><div style="color:#5aa9d6;font-size:12px;font-weight:700">2x on Elysium</div></span></div><button class="btn block" style="background:#1a1a28" data-act="closeSheet">Close</button>`)},
tmode(el){UI.tr.mode=el.dataset.v;UI.tr.err='';retrade()},tside(el){UI.tr.side=el.dataset.v;retrade()},tpct(el){UI.tr.pct=+el.dataset.v;retrade()},
tchip(el){const tr=UI.tr,t=DB[tr.id];const cash=t.kind==='perp'?S.cash.perps:S.cash.tokens;tr.amt=el.dataset.v==='max'?String(Math.floor(cash/(t.kind==='perp'?1+tr.lev*PERP_FEE:1)*100)/100):el.dataset.v;$('#tamt').value=tr.amt;$('#est1').textContent=estTxt(t,tr,parseNum(tr.amt)||0)},
twatch(){const id=UI.tr.id;const i=S.watch.indexOf(id);if(i<0){S.watch.push(id);toast('Added to watchlist')}else S.watch.splice(i,1);save();retrade()},
texec(){const tr=UI.tr,t=DB[tr.id];let e='';
if(tr.mode==='buy'){const a=parseNum($('#tamt').value);tr.amt=$('#tamt').value;e=t.kind==='perp'?openPerp(t.id,tr.side,tr.lev,a):buyToken(t.id,a);if(!e){toast(t.kind==='perp'?`Opened ${tr.lev}x ${tr.side} on ${t.sym}`:`Bought ${usd(a)} of ${t.sym}`);tr.amt='';buzz()}}
else{e=sellToken(t.id,tr.pct/100);if(!e){toast(`Sold ${tr.pct}% of ${t.sym}`);buzz()}}
tr.err=e;retrade();if(e&&/Not enough/.test(e)){$('#terr').innerHTML=e+` <a data-act="${t.kind==='perp'?'transferSheet':'deposit'}" style="cursor:pointer">${t.kind==='perp'?'Transfer cash':'Deposit'}</a>`}render(true)},
tpsl(el){tpslSheet(el.dataset.uid)},
saveTpsl(el){const e=setTpsl(el.dataset.uid,$('#tpin').value,$('#slin').value);if(e){$('#tperr').textContent=e;return}closeSheet();toast('TP/SL saved');render(true)},
tclose(el){closePos(el.dataset.uid);toast('Position closed');buzz();retrade();render(true)},
pickAvatar(){$('#fpick').dataset.t='avatar';$('#fpick').click()},pickBanner(){$('#fpick').dataset.t='banner';$('#fpick').click()},
addrs(){const a=$('#addrs');a.style.display=a.style.display==='none'?'block':'none'},
rmX(){S.user.x='';save();toast('X account disconnected (demo)')},
exportKeys(){sheet(`<h3>Export keys</h3><div class="sd">This is a prototype. No real wallets or private keys exist here, so there is nothing to export.</div><button class="cta acc" data-act="closeSheet">OK</button>`)},
saveProfile(){const u=S.user;const un=$('#e_username').value.trim().replace(/^@/,'');if(!/^[A-Za-z0-9_]{3,20}$/.test(un)){toast('Username: 3-20 letters, numbers or _',1);return}u.username=un;u.name=$('#e_name').value.trim()||un;u.bio=$('#e_bio').value.trim();save();toast('Profile saved');$('#saveP').disabled=true},
legalDoc(el){sheet(`<h3>${esc(el.dataset.v)}</h3><div class="sd" style="text-align:left;line-height:1.5">Placeholder text for a prototype. Replace this with your real ${esc(el.dataset.v.toLowerCase())} before launching. Markets, prices and balances in this demo are simulated.</div><button class="cta acc" data-act="closeSheet">Close</button>`)},
deleteAcc(){sheet(`<h3>Delete account?</h3><div class="sd">This resets all demo data stored in this browser.</div><button class="cta sell" data-act="doDelete">Delete account</button><button class="btn block" style="background:#171724;margin-top:8px" data-act="closeSheet">Cancel</button>`)},
doDelete(){wiping=true;clearTimeout(saveT);try{localStorage.removeItem(KEY);localStorage.removeItem(MKT);localStorage.removeItem(BOTK)}catch(e){}closeSheet();location.hash='#/home';location.reload()},
taxGo(){const m=$('#taxm').value.trim();if(!/^\S+@\S+\.\S+$/.test(m)){toast('Enter a valid email',1);return}S.taxEmail=m;save();toast('Tax account created (demo)')},
faq(el){UI.openFaq=UI.openFaq===+el.dataset.v?-1:+el.dataset.v;render(true)},contact(){toast('Support: demo mode, no live agents.')},discord(){toast('Discord invite: demo mode.')},
logout(){sheet(`<h3>Log out?</h3><div class="sd">You can sign back in to the demo any time.</div><button class="cta sell" data-act="doLogout">Log out</button><button class="btn block" style="background:#171724;margin-top:8px" data-act="closeSheet">Cancel</button>`)},
doLogout(){S.loggedIn=false;save();closeSheet();showLogin()},
doLogin(){S.loggedIn=true;save();$('#login')?.remove();go('home')}};

const curTok=()=>decodeURIComponent(location.hash.replace(/^#\/?/,'').split('/')[1]||'');
Object.assign(ACT,{
tback(){history.length>1?history.back():go('home')},
tTf(el){UI.tf=el.dataset.v;render(true)},tTab(el){UI.tTab=el.dataset.v;render(true)},tType(){UI.tType=UI.tType==='line'?'candle':'line';render(true)},tHold(){UI.tHold=!UI.tHold;render(true)},tThes(){UI.tThes=!UI.tThes;render(true)},txOpen(){UI.txOpen=!UI.txOpen;render(true)},abTf(el){UI.abTf=el.dataset.v;render(true)},
wlist(el){const id=el.dataset.id;const i=S.watch.indexOf(id);if(i<0){S.watch.push(id);toast('Added to watchlist')}else S.watch.splice(i,1);save();render(true)},
tShare(){const l=`${BRAND.toLowerCase()}.app/t/${curTok()}`;if(navigator.clipboard)navigator.clipboard.writeText(l).then(()=>toast('Link copied'),()=>toast(l));else toast(l)},
tHist(){const id=curTok();const a=S.act.filter(x=>x.id===id);sheet(`<h3>Your history</h3><div class="sd">${esc((DB[id]||{}).sym||id)}</div>${a.length?a.map(x=>`<div class="rl"><span><b class="${x.type==='Buy'||x.type==='Opened'?'up':'dn'}">${x.type}</b><div class="mut" style="font-size:11px">${x.lbl||dt(x.ts)}</div></span><b>$${nf(x.amt)}</b></div>`).join(''):emptyBox('No activity on this token yet.')}`)},
tSell(){openTrade(curTok(),'sell')},
tBuy(){const id=curTok(),t=DB[id];if(!t||t.dead)return;const cash=t.kind==='perp'?S.cash.perps:S.cash.tokens;if(cash<1)depositSheet();else openTrade(id,'buy')},
tInfo(){const t=DB[curTok()];sheet(`<h3>Warnings</h3><div class="sd">Automatic risk checks for ${esc(t.sym)}</div><div class="opr"><span class="g"><div class="t">Low liquidity</div><div class="d">Selling larger amounts may move the price a lot or fail.</div></span></div><div class="opr"><span class="g"><div class="t">Insider holdings</div><div class="d">A few wallets hold a large share of supply.</div></span></div><button class="cta acc" data-act="closeSheet">Got it</button>`)},
thesisSheet(){const id=curTok(),t=DB[id];const held=S.pos.find(p=>p.open&&p.id===id);sheet(`<div style="display:flex;align-items:center;gap:10px">${tAv(S.user.username,32)}<b style="flex:1">${esc(S.user.username)}</b><span class="mut" style="display:flex;gap:8px;align-items:center">${I('pin',14)} Pin <button class="sw" id="pinsw" style="width:40px;height:22px" onclick="this.classList.toggle('on')"></button></span></div><div class="field" style="align-items:flex-start;margin-top:12px"><textarea id="thx" rows="7" maxlength="3000" placeholder="Add an update to your thesis"></textarea></div><div class="cardx" style="display:flex;align-items:center;gap:10px">${ico(t,36)}<div style="flex:1"><b>${esc(t.sym)}</b><div class="mut" style="font-size:12px">$${abbr(t.mc)} MC</div></div><div style="text-align:right"><b>${held?usd(val(held)):'—'}</b><div class="mut" style="font-size:12px">${held?abbr(held.qty)+' '+esc(t.sym):'no position'}</div></div></div><div class="rl" style="border:0"><span class="mut">${I('globe',15)} Visible to everyone</span><span class="mut" id="thc">0/3000</span><button class="btn pri sm" data-act="postThesis">Post</button></div>`)},
postThesis(){const id=curTok(),v=$('#thx').value.trim();if(!v){toast('Write something first',1);return}(S.thesis[id]=S.thesis[id]||[]).unshift({txt:v,ts:Date.now(),mc:DB[id].mc,likes:0,views:0,liked:false});const cp=folCallout(id);save();closeSheet();toast(cp?`Thesis posted · ${cp} copy traders are watching`:'Thesis posted');render(true)},
likeTh(el){const th=(S.thesis[el.dataset.id]||[])[+el.dataset.i];if(!th)return;th.liked=!th.liked;th.likes+=th.liked?1:-1;save();render(true)},
shareTh(){toast('Thesis link copied')},srchX(){toast('Opens an external page in the full app (demo).')},
copyAddr(el){if(navigator.clipboard)navigator.clipboard.writeText(el.dataset.v).then(()=>toast('Address copied'),()=>{});else toast(el.dataset.v)}
});
document.addEventListener('input',e=>{if(e.target.id==='thx')$('#thc').textContent=e.target.value.length+'/3000'});

Object.assign(ACT,{
tQuick(){const id=curTok(),t=DB[id];if(!t)return;if(t.kind==='perp'){openTrade(id,'buy');return}UI.qt=!UI.qt;render(true);setTimeout(()=>window.scrollTo(0,document.body.scrollHeight),30)},
qtClose(){UI.qt=false;render(true)},
qtBuy(el){const id=curTok(),t=DB[id];if(t.dead){toast('Buying is disabled: token rugged',1);return}const a=+el.dataset.v;const e=buyToken(id,a);if(e){toast(e,1);if(/Not enough/.test(e))depositSheet()}else{toast(`Bought ${usd(a)} of ${t.sym}`);buzz();render(true)}},
qtSell(el){const id=curTok(),t=DB[id];const e=sellToken(id,(+el.dataset.v)/100);if(e)toast(e,1);else{toast(`Sold ${el.dataset.v}% of ${t.sym}`);buzz();render(true)}},
qtSet(){const q=S.qt;sheet(`<h3>Quick Trades settings</h3><div class="mut" style="font-size:17px;margin:14px 0 8px">Buy amounts</div><div class="qr">${q.buy.map((v,i)=>`<input class="qin" id="qb${i}" inputmode="decimal" value="${v}">`).join('')}</div><div class="mut" style="font-size:17px;margin:14px 0 8px">Sell amounts</div><div class="qr">${q.sell.map((v,i)=>`<input class="qin" id="qs${i}" inputmode="numeric" value="${v}" aria-label="Sell percent">`).join('')}</div><div class="set" style="padding:16px 0"><div class="g"><div class="t" style="font-size:19px">Auto slippage</div><div class="d">Recommended for most swaps</div></div><button class="sw ${q.auto?'on':''}" id="qauto" onclick="this.classList.toggle('on');document.getElementById('qslip').disabled=this.classList.contains('on')"></button></div><div class="set" style="padding:10px 0;border:0"><div class="g"><div class="t" style="font-size:19px">Custom slippage</div><div class="d">Max. price movement allowed</div></div><div class="field" style="width:120px;margin:0;justify-content:center"><input id="qslip" inputmode="decimal" value="${q.slip}" ${q.auto?'disabled':''} style="text-align:right;width:60px"><span class="mut">%</span></div></div><div style="text-align:center"><button style="color:var(--acc2);font-weight:700;padding:10px" data-act="qtReset">${I('hist',15)} Reset to default</button></div><button class="cta acc" data-act="qtSave">Save</button>`)},
qtReset(){[1,5,25].forEach((v,i)=>$('#qb'+i).value=v);[25,50,100].forEach((v,i)=>$('#qs'+i).value=v);$('#qslip').value=15;$('#qslip').disabled=false;$('#qauto').classList.remove('on')},
qtSave(){const b=[0,1,2].map(i=>parseNum($('#qb'+i).value)),s=[0,1,2].map(i=>parseNum($('#qs'+i).value)),sl=parseNum($('#qslip').value),auto=$('#qauto').classList.contains('on');
if(b.some(v=>!(v>0))||s.some(v=>!(v>0&&v<=100))||(!auto&&!(sl>0&&sl<=100))){toast('Check your values: buy > 0, sell 1-100%, slippage 1-100%',1);return}
S.qt={buy:b.map(v=>Math.round(v*100)/100),sell:s,auto,slip:auto?S.qt.slip:sl};save();closeSheet();toast('Quick Trades saved');render(true)}
});
/* ---------- trader profiles (demo data) ---------- */
Object.assign(UI,{trN:null,trR:'24h',trState:'open',trKind:'all',trMore:false,trMin:0,trTypes:{Buy:true,Sell:true,Thesis:true},trSheetState:'open',send:null});
const BIOS=['Slow entries, patient exits.','Charts first, opinions second.','Sizing small until the trend is clear.','Learning in public. Not financial advice.','Mostly spot, sometimes perps.'];
const THESES=['Watching $S closely. Buyers keep showing up on every dip.\n\nStill observing.','$S looks oversold at these levels. Adding slowly.','Holding $S while volume stays healthy. Cutting if it fades.'];
const TRC={};
function trData(n){if(TRC[n])return TRC[n];const r=rng(hash('profile'+n)),R=()=>r();
const live=ALL.filter(t=>t.kind==='token'&&!t.dead).sort((a,b)=>b.mc0-a.mc0);const used=new Set();const take=()=>{let t;do{t=pool[Math.floor(R()*pool.length)]}while(used.has(t.id));used.add(t.id);return t};
const scale=Math.max(Math.abs(traderPnl(n,'30d')),3000);
const big=live.filter(t=>t.mc0>=scale*20),pool=big.length>=30?big:live.slice(0,30);
const mkPos=(t,v)=>({id:t.id,qty:v/t.p,entry:t.p/(1+(R()<.55?R()*1.2:-R()*.5))});
const pos=Array.from({length:7+Math.floor(R()*6)},(_,i)=>mkPos(take(),scale*(1.4/(i+1))*(.6+R()*.6)));
const perps=R()<.45?[{id:pick_(R,ALL.filter(t=>t.kind==='perp')).id,side:R()<.6?'long':'short',lev:[3,5,10][Math.floor(R()*3)],margin:scale*.04,entryK:1+(R()-.5)*.04}]:[];
perps.forEach(p=>p.entry=DB[p.id].p*p.entryK);
const closed=Array.from({length:9},()=>{const t=take(),pc=R()<.55?R()*180:-R()*70;return {id:t.id,pnl:scale*.05*R()*pc/50,pc,ago:1+Math.floor(R()*25)}});
const now=Date.now(),H=36e5;
const theses=pos.slice(0,3).map((p,i)=>({type:'Thesis',id:p.id,txt:THESES[i].replace('$S','$'+DB[p.id].sym),ts:now-(12+i*30)*H,likes:20+Math.floor(R()*150),views:900+Math.floor(R()*20000),older:3+Math.floor(R()*80),amt:p.qty*DB[p.id].p}));
const trades=Array.from({length:14},(_,i)=>{const t=DB[pos[Math.floor(R()*pos.length)].id];return {type:R()<.5?'Buy':'Sell',id:t.id,amt:Math.exp(Math.log(30)+R()*Math.log(600)),mc:t.mc*(.8+R()*.4),ts:now-(40+i*9+R()*5)*H}});
const addr=()=>'demo…'+Math.floor(R()*65536).toString(16).padStart(4,'0');
const history=Array.from({length:18},(_,i)=>{const t=DB[pos[Math.floor(R()*Math.min(4,pos.length))].id];return {sym:t.sym,qty:(1+R()*40)/t.p,from:addr(),ts:now-(i*23+R()*15)*6e4}});
return TRC[n]={name:n,bio:(ARCH[AR[n]]&&ARCH[AR[n]].bio)||BIOS[hash(n)%BIOS.length],following:5+Math.floor(R()*90),followers:TR[n]?.followers??200+Math.floor(R()*9000),hold:1+Math.floor(R()*20)+'d '+Math.floor(R()*23)+'h',count:50+Math.floor(R()*1500),joined:MON[Math.floor(R()*8)]+' 2026',cash:scale*(.02+R()*.08),pos,perps,closed,feed:[...theses,...trades].sort((a,b)=>b.ts-a.ts),history}}
function pick_(r,a){return a[Math.floor(r()*a.length)]}
const trPosVal=p=>p.qty*DB[p.id].p;
const trPerpVal=p=>Math.max(0,p.margin*(1+p.lev*(p.side==='long'?1:-1)*(DB[p.id].p/p.entry-1)));
const trEquity=d=>d.cash+d.pos.reduce((a,p)=>a+trPosVal(p),0)+d.perps.reduce((a,p)=>a+trPerpVal(p),0);
const trPct=(d,R)=>{const pnl=traderPnl(d.name,R);return pnl/Math.max(trEquity(d)-pnl,1)*100};
function trSeries(d,R){const end=trEquity(d),start=end-traderPnl(d.name,R),r=rng(hash('s'+d.name+R)),N=48,a=[];let w=0;for(let i=0;i<N;i++){const f=i/(N-1);w+=(r()-.5);a.push(start+(end-start)*f+w*Math.abs(end-start)*.12*Math.sin(f*Math.PI))}a[N-1]=end;return a}
const trTokRow=p=>{const t=DB[p.id],v=trPosVal(p),pc=(t.p/p.entry-1)*100;return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name)}</div><div class="sub">${abbr(p.qty)} ${esc(t.sym)}</div></div><div class="rt"><div class="px" data-trv="${esc(t.id)}" data-q="${p.qty}">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}">${pct(pc)}</div></div></div>`};
const trPerpRow=p=>{const t=DB[p.id],v=trPerpVal(p),pc=(v/p.margin-1)*100;return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.sym)}</div><div class="sub">${levChip(p.side,p.lev)}</div></div><div class="rt"><div class="px">${usd(v)}</div><div class="ch ${pc<0?'dn':'up'}">${pct(pc)}</div></div></div>`};
const trClosedRow=c=>{const t=DB[c.id];return `<div class="row" data-act="token" data-id="${esc(t.id)}">${ico(t,42)}<div class="mid"><div class="nm">${esc(t.name)}</div><div class="sub">Closed ${c.ago}d ago</div></div><div class="rt"><div class="px ${c.pnl<0?'dn':'up'}">${sgn(c.pnl)}</div><div class="ch ${c.pc<0?'dn':'up'}">${pct(c.pc)}</div></div></div>`};
const trSeg=(act,v)=>`<div class="sw2">${[['open','Open ●'],['closed','Closed']].map(([k,l])=>`<button class="${v===k?'on':''}" data-act="${act}" data-v="${k}">${l}</button>`).join('')}</div>`;
function trHead(d){const n=d.name,on=S.follows.includes(n);return `<div class="prow" style="align-items:center">${tAv(n,64)}<div style="display:flex;gap:10px"><button class="trbtn" data-act="trSend" data-h="${esc(n)}" aria-label="Send cash">${I('send',19)}</button><button class="trbtn fl ${on?'on':''}" data-act="follow" data-h="${esc(n)}">${on?'Following':'Follow'}</button></div></div>
<div style="padding:10px 16px 0"><div style="font-size:22px;font-weight:800">${esc(n)}</div><div class="mut">@${esc(n.replace(/\s/g,''))} <span class="pill g">Demo</span> ${archTag(n)}</div><div style="margin-top:12px">${esc(d.bio)}</div></div>
<div class="stats2" style="padding-top:12px;font-size:13px"><span><b style="color:#fff">${d.following}</b> Following</span><span><b style="color:#fff" data-fc="${esc(n)}">${nf(folN(n),0)}</b> Followers</span></div>
<div class="stats2" style="padding-top:10px"><span>${I('clock',13)} ${d.hold} avg. hold</span><span>${I('swap',13)} ${abbr(d.count)} trades</span><span>${I('doc',13)} Joined ${d.joined}</span></div>`}
function traderSheet(h){if(h===S.user.username){closeSheet();go('profile');return}const d=trData(h);UI.trN=h;UI.tr=null;
const pnl=traderPnl(h,'24h'),pc=trPct(d,'24h'),open=UI.trSheetState==='open';
const rows=open?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).slice(0,3).map(trTokRow):d.closed.slice(0,3).map(trClosedRow);
sheet(`<div class="trsh">${trHead(d)}
<div style="display:flex;justify-content:space-between;align-items:flex-end;padding:16px 16px 0;border-top:1px solid var(--line);margin-top:14px"><div style="min-width:0"><div class="big trbig">${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} (${pct(pc)}) <span class="mut">24h</span></div></div><div style="flex:1 1 60px;min-width:0;max-width:130px;height:56px;margin-left:10px">${chartSvg(trSeries(d,'24h'),pnl>=0)}</div></div>
<div class="ph"><span>Top positions</span>${trSeg('trSheetSeg',UI.trSheetState)}</div><div class="list">${rows.join('')}</div>
<div class="pad"><button class="btn block" style="border:1px solid var(--line)" data-go="trader/${encodeURIComponent(h)}">View all positions</button></div></div>`)}
function trActivity(d){const list=d.feed.filter(f=>UI.trTypes[f.type]&&f.amt>=UI.trMin);if(!list.length)return emptyBox('Nothing matches your filters.');
return list.map(f=>{const t=DB[f.id],head=`<div class="top">${esc(d.name)}${f.type!=='Thesis'?chipT(f.type):''}<span class="ago">${ago(f.ts)}</span></div>`;
if(f.type!=='Thesis')return `<div class="fi">${tAv(d.name,32)}<div class="b">${head}<div class="ln" data-act="token" data-id="${esc(t.id)}">${ico(t,28)}<span>${esc(t.sym)}</span><span>$${abbr(f.amt)} <small>at</small> $${abbr(f.mc)} MC</span></div></div></div>`;
const p=d.pos.find(x=>x.id===f.id),v=trPosVal(p),g=v-p.qty*p.entry,liked=S.trLikes?.[d.name+f.id];
return `<div class="fi">${tAv(d.name,32)}<div class="b">${head}<div style="white-space:pre-line">${esc(f.txt)}</div><div class="cardx trpos" data-act="token" data-id="${esc(t.id)}">${ico(t,36)}<div style="flex:1"><small class="mut">Position</small><div style="font-weight:800">${esc(t.sym)}</div></div><div style="text-align:right"><b>${usd(v,0)}</b><div class="${g<0?'dn':'up'}" style="font-size:13px">${sgn(g)}</div></div></div><div class="tg" style="margin-top:10px;gap:18px"><button data-act="trLike" data-id="${esc(f.id)}" style="display:flex;gap:5px;align-items:center;${liked?'color:#6674ff':''}">${I('heart',17)} ${f.likes+(liked?1:0)}</button><span style="display:flex;gap:5px;align-items:center">${I('eye',17)} ${abbr(f.views)}</span><span>${f.older} older</span></div></div></div>`}).join('')}
function pgTrader(r){const n=decodeURIComponent(r[0]||'');if(!n)return pgHome();if(n===S.user.username)return pgProfile();
if(!TN.includes(n)&&!LBT.some(x=>x[0]===n))return `<div class="page">${emptyBox('Trader not found.')}</div>`;
if(UI.trN!==n){UI.trN=n;UI.trR='24h';UI.trState='open';UI.trKind='all';UI.trMore=false}
const d=trData(n),R=UI.trR,pnl=traderPnl(n,R),open=UI.trState==='open',k=UI.trKind;
let rows;if(open)rows=[...(k!=='perps'?[...d.pos].sort((a,b)=>trPosVal(b)-trPosVal(a)).map(trTokRow):[]),...(k!=='tokens'?d.perps.map(trPerpRow):[])];
else rows=k==='perps'?[]:d.closed.map(trClosedRow);
const shown=UI.trMore?rows:rows.slice(0,5);
return `<div class="page"><div class="hd"><button class="ibtn" data-act="tback" aria-label="Back">${I('back',22)}</button><span style="flex:1"></span><button class="ibtn" data-act="trShare" aria-label="Share">${I('share',19)}</button><button class="ibtn" data-act="trHist" aria-label="Trade history">${I('hist',19)}</button></div>
${trHead(d)}
<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:18px 16px 0;margin-top:14px;border-top:1px solid var(--line)"><div><div class="big trbig" data-treq>${money(trEquity(d))}</div><div class="d24 ${pnl<0?'dn':'up'}">${sgn(pnl)} <span class="mut">${R}</span></div></div><div class="sw2">${['24h','7d','30d'].map(x=>`<button class="${R===x?'on':''}" data-act="trRange" data-v="${x}">${x}</button>`).join('')}</div></div>
<div class="chart">${chartSvg(trSeries(d,R),pnl>=0)}</div>
<div class="cash"><span class="c">$</span><div class="g">Total cash<b>${usd(d.cash)}</b></div></div>
<div class="ph"><span>Positions (${rows.length})</span>${trSeg('trSeg',UI.trState)}</div>
<div class="chips" style="padding-top:2px">${[['all','All'],['tokens','Tokens'],['perps','Perps']].map(([x,l])=>`<button class="chip ${k===x?'on':''}" data-act="trKind" data-v="${x}">${l}</button>`).join('')}</div>
<div class="list">${shown.join('')||`<div class="empty" style="padding:26px 0">No ${open?'open':'closed'} positions</div>`}</div>
${rows.length>5?`<div style="text-align:center;padding:8px"><button class="chip on" data-act="trShowMore">${UI.trMore?'Show less':'Show more'}</button></div>`:''}
<div class="ph" style="border-top:1px solid var(--line);margin-top:8px"><span>Activity</span><button class="ibtn" data-act="trFilter" aria-label="Filter activity">${I('filt',18)}</button></div>
<div id="trAct">${trActivity(d)}</div></div>`}
function trFilterSheet(){const types=[['Buy','Buys'],['Sell','Sells'],['Thesis','Theses']],any=Object.values(UI.trTypes).some(Boolean);
sheet(`<div style="display:flex;align-items:center"><span style="width:48px"></span><h3 style="flex:1">Filters</h3><button class="mut" style="width:48px" data-act="trReset">Reset</button></div><div style="margin:12px 0 8px;font-weight:700">Minimum size</div><div class="grp">${[[0,'All'],[100,'>$100'],[1000,'>$1K'],[10000,'>$10K']].map(([v,l])=>`<button class="opt ${UI.trMin===v?'on':''}" data-act="trMinSize" data-v="${v}">${l}</button>`).join('')}</div><div class="rl" style="border:0;margin-top:12px"><span class="mut">Feed type</span><button style="color:var(--acc2);font-weight:700" data-act="trAll">${any?'Deselect all':'Select all'}</button></div>${types.map(([k,l])=>`<label class="rl" style="border:0"><span>${l}</span><input type="checkbox" class="trck" data-k="${k}" ${UI.trTypes[k]?'checked':''}></label>`).join('')}<button class="btn block" style="border:1px solid var(--line);margin-top:10px" data-act="closeSheet">Close</button>`)}
const trRefresh=()=>{const e=$('#trAct');if(e&&UI.trN)e.innerHTML=trActivity(trData(UI.trN))};
/* send cash with keypad */
function sendKeypad(to){UI.send={to,v:''};UI.tr=null;drawSend();$('.sheet').classList.add('full')}
function drawSend(){const s=UI.send,cash=S.cash.tokens,a=parseNum(s.v),ok=a>0&&a<=cash+1e-9;
sheet(`<div class="trsend"><div style="display:flex;gap:12px;align-items:center">${tAv(s.to,48)}<div><b>${esc(s.to)}</b><div class="mut" style="font-size:13px">@${esc(s.to.replace(/\s/g,''))}</div></div></div>
<div class="amtbig"><div class="${s.v?'':'dim'}">$${esc(s.v||'0')}</div><button class="chip on" data-act="cashSheet">$ Cash balance ›</button></div>
<div class="q">${[10,25,50,100].map(p=>`<button data-act="kpPct" data-v="${p}">${p===100?'Max':p+'%'}</button>`).join('')}</div>
<div class="kp">${['1','2','3','4','5','6','7','8','9','.','0','del'].map(k=>`<button data-act="kp" data-v="${k}" aria-label="${k==='del'?'Delete':k}">${k==='del'?'⌫':k}</button>`).join('')}</div>
<div class="mut" style="font-size:13px;margin:8px 0">${usd(cash)} available</div>
<button class="btn block ${ok?'pri':''}" data-act="kpSend" ${ok?'':'disabled'}>${!(a>0)?'Enter an amount':ok?'Send '+usd(a):'Not enough cash'}</button></div>`);
$('.sheet').classList.add('full')}
function kpPress(k){const s=UI.send;if(!s)return;let v=s.v;if(k==='del')v=v.slice(0,-1);else if(k==='.'){if(!v.includes('.'))v=(v||'0')+'.'}else if(v==='0')v=k;else if(/\.\d\d$/.test(v)||v.replace(/\..*/,'').length>=9&&!v.includes('.'))return;else v+=k;s.v=v;drawSend()}
Object.assign(ACT,{
trader(el){traderSheet(el.dataset.h)},
trSheetSeg(el){UI.trSheetState=el.dataset.v;traderSheet(UI.trN)},
trRange(el){UI.trR=el.dataset.v;render(true)},trSeg(el){UI.trState=el.dataset.v;UI.trMore=false;render(true)},trKind(el){UI.trKind=el.dataset.v;UI.trMore=false;render(true)},trShowMore(){UI.trMore=!UI.trMore;render(true)},
trShare(){const l=`${BRAND.toLowerCase()}.app/${UI.trN.replace(/\s/g,'')}`;if(navigator.clipboard)navigator.clipboard.writeText(l).then(()=>toast('Profile link copied'),()=>toast(l));else toast(l)},
trHist(){const d=trData(UI.trN);sheet(`<h3>Trade history</h3><div class="sd">@${esc(d.name.replace(/\s/g,''))} · demo data</div>${d.history.map(x=>`<div class="rl"><span><b>Received</b><div class="mut" style="font-size:11px">${dt(x.ts)}</div></span><span style="text-align:right"><b><span class="up">+</span>${abbr(x.qty)} ${esc(x.sym)}</b><div class="mut" style="font-size:11px">From ${x.from}</div></span></div>`).join('')}`);$('.sheet').classList.add('full')},
trLike(el){S.trLikes=S.trLikes||{};const k=UI.trN+el.dataset.id;S.trLikes[k]=!S.trLikes[k];save();trRefresh()},
trFilter(){trFilterSheet()},
trMinSize(el){UI.trMin=+el.dataset.v;trFilterSheet();trRefresh()},
trAll(){const on=!Object.values(UI.trTypes).some(Boolean);UI.trTypes={Buy:on,Sell:on,Thesis:on};trFilterSheet();trRefresh()},
trReset(){UI.trMin=0;UI.trTypes={Buy:true,Sell:true,Thesis:true};trFilterSheet();trRefresh()},
trSend(el){sendKeypad(el.dataset.h)},
kp(el){kpPress(el.dataset.v)},
kpPct(el){const c=S.cash.tokens*(+el.dataset.v)/100;UI.send.v=c>=.01?String(Math.floor(c*100+1e-6)/100):'';drawSend()},
kpSend(){const s=UI.send,a=parseNum(s.v);if(!(a>0&&a<=S.cash.tokens+1e-9))return;S.cash.tokens=Math.max(0,S.cash.tokens-a);S.xfer.unshift({type:'Send',amt:-a,via:'to @'+s.to,ts:Date.now()});save();closeSheet();UI.send=null;toast(`Sent ${usd(a)} to @${s.to}`);render(true)}
});
document.addEventListener('change',e=>{if(e.target.classList.contains('trck')){UI.trTypes[e.target.dataset.k]=e.target.checked;trFilterSheet();trRefresh()}});
PAGES.trader=pgTrader;
function showLogin(){if($('#login'))return;const d=document.createElement('div');d.id='login';d.className='login';d.innerHTML=`<img src="${IMG.LOGO}" alt=""><h1>${BRAND}</h1><p>Trade tokens and perps, follow top traders and climb the leaderboard. Demo build with simulated markets.</p><button class="btn pri" style="padding:14px 34px" data-act="doLogin">Enter demo account</button>`;document.body.appendChild(d)}
/* ---------- router/render ---------- */
function go(h){if(location.hash==='#/'+h)render();else location.hash='#/'+h}
function render(keep){const h=location.hash.replace(/^#\/?/,'')||'home';const [p,...r]=h.split('/');const fn=PAGES[p]||pgHome;const y=window.scrollY;
const q=$('#sq');const hadSq=q&&document.activeElement===q;
$('#main').innerHTML=fn(r);document.body.classList.toggle('tok',p==='token'||p==='trader');
$$('[data-nav]').forEach(b=>{const k=b.dataset.nav;b.classList.toggle('on',k===p||(k==='profile'&&(p==='rewards'||p==='settings')))});
if(keep)window.scrollTo(0,y);else window.scrollTo(0,0);
bindPage(p,r);updateDom();rail()}
function bindPage(p,r){const sq=$('#sq');if(sq){sq.addEventListener('input',()=>{UI.sq=sq.value;$('#sres').innerHTML=searchResults()});}
const pq=$('#pq');if(pq)pq.addEventListener('input',()=>{UI.pQ=pq.value;render(true);const n=$('#pq');n.focus();n.setSelectionRange(n.value.length,n.value.length)});
if(p==='settings'&&r[0]==='profile'){const f=()=>{const u=S.user;const d=$('#e_username').value.replace(/^@/,'')!==u.username||$('#e_name').value!==u.name||$('#e_bio').value!==u.bio;$('#saveP').disabled=!d;$('#saveP').style.background=d?'var(--acc)':'#171724';$('#bc').textContent=$('#e_bio').value.length+' / 160'};['e_username','e_name','e_bio'].forEach(i=>$('#'+i).addEventListener('input',f));
$('#fpick').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{S.user[e.target.dataset.t]=rd.result;save();render(true);toast('Image updated')};rd.readAsDataURL(file)})}
if(p==='settings'&&r[0]==='taxes'){const m=$('#taxm');const f=()=>{const ok=/^\S+@\S+\.\S+$/.test(m.value);$('#taxb').style.background=ok?'var(--acc)':'#171724'};m.addEventListener('input',f);f()}}
function rail(){const el=$('#rail');if(!el)return;const g=[...ALL].filter(t=>t.kind==='token'&&t.chg<5000).sort((a,b)=>b.chg-a.chg).slice(0,5);
el.innerHTML=`<div class="mini"><div class="l">Portfolio</div><div class="v" data-total>${money(total())}</div><div class="d24" data-d24></div><button class="btn pri sm" style="margin-top:12px;width:100%" data-act="deposit">${t_('deposit')}</button></div><div><h4>Top movers</h4>${g.map(t=>`<div class="row" data-act="token" data-id="${esc(t.id)}" style="padding:8px">${ico(t,32)}<div class="mid"><div class="nm">${esc(t.sym)}</div></div><div class="rt"><div class="ch up" data-c="${esc(t.id)}">${pct(t.chg)}</div></div></div>`).join('')}</div><div><h4>Live trades</h4>${FEED.filter(f=>!UI.fHidden.includes(f.type)).slice(0,5).map(f=>`<div class="rl"><span>${esc(f.tr)} <span class="mut">${f.type}</span> ${esc((DB[f.id]||{}).sym||f.id)}</span><span class="mut" data-ago="${f.ts}">${ago(f.ts)}</span></div>`).join('')}</div>`}
/* ---------- live updates ---------- */
function updateDom(){
$$('[data-trv]').forEach(e=>{const t=DB[e.dataset.trv];if(t)e.textContent=usd(t.p*+e.dataset.q)});
{const e=$('[data-treq]');if(e&&UI.trN)e.innerHTML=money(trEquity(trData(UI.trN)))}
$$('[data-p]').forEach(e=>{const t=DB[e.dataset.p];if(!t)return;const s=fmtP(t.p);if(e.textContent!==s){const old=e._v||t.p;e.textContent=s;e.classList.remove('flash-up','flash-dn');void e.offsetWidth;e.classList.add(t.p>=old?'flash-up':'flash-dn');e._v=t.p}});
$$('[data-c]').forEach(e=>{const t=DB[e.dataset.c];if(!t)return;e.textContent=pct(t.chg);e.className=e.className.replace(/\b(up|dn)\b/g,'')+' '+(t.chg>=0?'up':'dn')});
$$('[data-mc]').forEach(e=>{const t=DB[e.dataset.mc];if(t)e.textContent='$'+abbr(t.mc)+' MC'});
$$('[data-pv]').forEach(e=>{const p=S.pos.find(x=>x.uid===e.dataset.pv);if(p)e.textContent=usd(val(p))});
$$('[data-pp]').forEach(e=>{const p=S.pos.find(x=>x.uid===e.dataset.pp);if(!p)return;const c=(val(p)/cost(p)-1)*100;e.textContent=pct(c);e.className='ch '+(c<0?'dn':'up')});
$$('[data-total]').forEach(e=>e.innerHTML=money(total()));
const d=d24();$$('[data-d24]').forEach(e=>{e.className='d24 '+(d<0?'dn':'up');e.innerHTML=`${sgn(d)} <span class="mut">24h</span>`});
$$('[data-tc]').forEach(e=>{const t=DB[e.dataset.tc];if(t&&!t.dead){e.textContent=tcText(t);e.className=t.chg>=0?'up':'dn'}});$$('[data-mcb]').forEach(e=>{const t=DB[e.dataset.mcb];if(t)e.textContent='$'+abbr(t.mc)});{const tc=$('#tchart');const t=tc&&DB[curTok()];if(t&&!t.dead)tc.innerHTML=chartHTML(t)}
$$('[data-spark]').forEach(e=>{const t=DB[e.dataset.spark];if(t)e.innerHTML=sparkSvg(t)});{const ab=$('#abTx'),t=ab&&DB[curTok()];if(t)ab.innerHTML=txBlock(t)}
$$('[data-ago]').forEach(e=>e.textContent=ago(+e.dataset.ago));
const pc=$('#pchart');if(pc&&/profile/.test(location.hash+(location.hash?'':'x'))){const s=series(UI.pRange);pc.innerHTML=chartSvg(s.a,s.delta>=0);const r=$('[data-d24r]');if(r){r.className='d24 '+(s.delta>=0?'up':'dn');r.innerHTML=`${sgn(s.delta)} <span class="mut">${UI.pRange}</span>`}}
}
let tickN=0;
function tick(){tickN++;for(const t of ALL){if(t.dead)continue;if(!isMeme(t)){const d=(Math.random()-.5)*2*t.vola;t.p=Math.max(t.p*(1+d),1e-12);if(t.kind==='token')t.mc=t.mc0*(t.p/t.p0);t.chg=(t.p/t.base-1)*100}t.h.push(t.p);if(t.h.length>90)t.h.shift()}
checkPerps();recordEquity();saveMkt();saveBots();
if(!document.hidden){updateDom();if(tickN%4===0){rail();checkLb()}}}
/* ---------- NPC bot traders ----------
 * Memecoin prices only move through trades (bots + anonymous holders), never a random walk.
 * Each memecoin has a hidden quality: long-term (grows toward a cap) or trash (fades after its death MC).
 * Bots differ in how well they read that quality, their size, and their entry/exit rules. */
const ARCH={
pro:{ic:'📈',lbl:'Pro',n:10,rate:.8,fol:[5000,150000],bio:'Patient entries, scaled exits, always keep a moon bag.'},
degen:{ic:'🎰',lbl:'Degen',n:14,rate:1.5,fol:[10,100],bio:'Small bags, big dreams. Copying the leaderboard.'},
sniper:{ic:'🎯',lbl:'Sniper',n:8,rate:1,fol:[300,3000],bio:'First in at the lowest MC, out at 5x.'},
whale:{ic:'🐋',lbl:'Whale',n:4,rate:.25,fol:[2000,25000],bio:'Rarely trades. Long-term plays only.'},
fomo:{ic:'🔥',lbl:'FOMO',n:12,rate:1,fol:[50,800],bio:'If it is pumping, I am in.'},
dip:{ic:'🩹',lbl:'Dip buyer',n:6,rate:.6,fol:[100,2000],bio:'Buying dead charts and bringing them back.'},
dev:{ic:'🛠️',lbl:'Dev',n:4,rate:.4,fol:[500,5000],bio:'Building my own token. Holding, mostly.'}};
const AO={kv4rl:'whale',thinvalue:'whale',YetzerHaraTrap:'whale','0xForgivable':'whale',ColossalResurrection:'pro',leo:'pro'};
const AR={};{const left=[];for(const k in ARCH)for(let i=0;i<ARCH[k].n;i++)left.push(k);
for(const n in AO){AR[n]=AO[n];left.splice(left.indexOf(AO[n]),1)}
TN.filter(n=>!AR[n]).sort((a,b)=>hash(a)-hash(b)).forEach((n,i)=>AR[n]=left[i%left.length])}
const archOf=n=>AR[n]||'degen';
for(const n of TN){const f=ARCH[archOf(n)].fol,r=rng(hash('fol'+n));TR[n].followers=Math.floor(f[0]+(f[1]-f[0])*r()*r())}
const archIc=n=>AR[n]?`<span title="${ARCH[archOf(n)].lbl}" style="font-size:12px">${ARCH[archOf(n)].ic}</span>`:'';
const archTag=n=>AR[n]?`<span class="pill">${ARCH[archOf(n)].ic} ${ARCH[archOf(n)].lbl}</span>`:'';
/* hidden token quality */
const MAJOR=new Set(LISTS.crypto);
const isMeme=t=>!!t&&t.kind==='token'&&!MAJOR.has(t.id);
const Q={};for(const t of ALL){if(!isMeme(t))continue;const r=rng(hash('q'+t.id)),long=r()<(t.vf?.8:.22),d=[60000,86000,127000][Math.floor(r()*3)]*(.9+r()*.2);
Q[t.id]={long,deathMc:long?Infinity:t.mc0>d*.9?t.mc0*(1.2+r()*.8):d,cap:long?t.mc0*(4+r()*20):Infinity}}
const ACC={pro:.88,whale:1,dip:.6,dev:1};
const seesLong=(n,t)=>{const q=Q[t.id];if(!q)return false;return rng(hash(n+'|'+t.id))()<(ACC[archOf(n)]||.5)?q.long:!q.long};
/* bot state, saved across reloads */
const BOTK='apex-demo-bots-v1';
const NH={},NP={},CROWD=[],BS={peak:{},st:{}};
(()=>{let b;try{b=JSON.parse(localStorage.getItem(BOTK))}catch(e){}if(!b)return;
if(b.h)for(const n in b.h)if(TR[n])NH[n]=Object.fromEntries(Object.entries(b.h[n]).filter(([id,h])=>DB[id]&&h&&h.qty>0&&isFinite(h.qty)));
if(b.peak)BS.peak=b.peak;if(b.st)BS.st=b.st})();
const saveBots=()=>{if(wiping)return;try{localStorage.setItem(BOTK,JSON.stringify({h:NH,peak:BS.peak,st:BS.st}))}catch(e){}};
window.addEventListener('pagehide',saveBots);
const nh=n=>NH[n]||(NH[n]={});
const stat=n=>BS.st[n]||(BS.st[n]={real:0,w:0,l:0});
const faded=t=>!!BS.peak[t.id];
const mins=ts=>(Date.now()-ts)/6e4;
const liveTok=()=>ALL.filter(t=>t.kind==='token'&&!t.dead);
const memes=()=>ALL.filter(t=>isMeme(t)&&!t.dead);
const nCount=n=>Object.keys(nh(n)).length;
const ratio=(n,id)=>{const h=nh(n)[id];return h?DB[id].p/h.p0:1};
const rise=(t,k=10)=>{const a=t.h,o=a[Math.max(0,a.length-1-k)];return o?t.p/o:1};
const quiet=t=>{const a=LIVE_TX[t.id];return !a||!a.length||Date.now()-a[a.length-1].ts>12e4};
const THX=['$S looks like the cleanest chart on the board. Starting a position here.','Team is shipping and the socials are real. $S is my long-term bag.','Accumulating $S slowly. This one has legs.','$S just reclaimed support. Adding here.','Volume on $S keeps climbing while MC stays low. Still early.'];
const DGX=['$S to the moon 🚀','$S 100x easy, trust me','aping $S, NFA','$S is the next big one','last $S bag, wish me luck'];
const say=(a,t)=>pick(a).replace(/\$S/g,'$'+t.sym);
function nBuy(n,t,usd,note,cap=.08){if(!t||t.dead)return null;usd=Math.min(usd,cap*depth(t));if(!(usd>=2))return null;
const k=quoteBuy(t,usd),mcAt=t.mc*k.px/t.p,H=nh(n),h=H[t.id]||(H[t.id]={qty:0,cost:0,mc:0,p0:k.px,ts:Date.now(),tp:0,adds:0,rp:0});
h.mc=(h.mc*h.cost+mcAt*usd)/(h.cost+usd);h.p0=(h.p0*h.cost+k.px*usd)/(h.cost+usd);h.qty+=k.qty;h.cost+=usd;
movePrice(t,k.move);noteTx(t.id,true,usd);return {tr:n,type:'Buy',id:t.id,amt:usd,at:mcAt,ak:'mc',note,ts:Date.now()}}
function nSell(n,id,frac,note){const t=DB[id],H=nh(n),h=H[id];if(!t||!h)return null;let q=h.qty*Math.min(frac,1),k=quoteSell(t,q);
if(k.impact>.15){q*=.15/k.impact;k=quoteSell(t,q)}
const f=q/h.qty,c=h.cost*f,mcAt=t.mc,full=f>=.97,s=stat(n);h.qty-=q;h.cost-=c;h.rp=(h.rp||0)+k.out-c;s.real+=k.out-c;
if(full){delete H[id];h.rp>=0?s.w++:s.l++}
movePrice(t,k.move);noteTx(id,false,k.out);return {tr:n,type:full?'Sell':'Reduced',id,amt:k.out,at:mcAt,ak:'mc',note,ts:Date.now()}}
const nPnl=p=>{const t=DB[p.id];return(t.p/p.entry-1)*(p.side==='long'?1:-1)*p.lev};
function nPerp(n,t,margin,lev,side,note){if(NP[n]||!t||t.kind!=='perp')return null;lev=Math.min(lev,t.lev);NP[n]={id:t.id,side,lev,margin,entry:t.p,ts:Date.now()};
return {tr:n,type:'Opened',id:t.id,amt:margin*lev,at:t.p,ak:'px',lev,side,note,ts:Date.now()}}
function nPerpClose(n,note){const p=NP[n];if(!p)return null;const t=DB[p.id],liq=isLiq(p),v=liq?0:Math.max(0,p.margin*(1+nPnl(p))),pnl=v-p.margin;delete NP[n];stat(n).real+=pnl;
return {tr:n,type:liq?'Liquidated':'Closed',id:p.id,amt:p.margin*p.lev,at:t.p,ak:'px',lev:p.lev,side:p.side,pnl,pct:pnl/p.margin*100,note,ts:Date.now()}}
/* a callout from a pro with 5K+ followers makes copy traders follow within 5-60s */
function callout(n,t){const f=TR[n].followers;if(f<5000)return;for(let i=0,k=Math.min(10,1+Math.floor(f/12000));i<k;i++)CROWD.push({at:Date.now()+rnd(5,60)*1e3,id:t.id,by:n})}
const B={
/* reads quality well, buys in tranches, sells 25% at 2x/3x/5x/10x and keeps a moon bag */
pro(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.15||r<-.1||mins(p.ts)>8)return nPerpClose(n)}
const H=nh(n),L=[2,3,5,10];for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0;
if(t.dead||faded(t)||r<.65)return nSell(n,id,1,r<.65?'Stopped out':'Taking the exit');
if(h.tp<L.length&&r>=L[h.tp]){h.tp++;return nSell(n,id,.25,`Took profit at ${L[h.tp-1]}x, holding the rest`)}
if(h.adds<3&&r>.9&&r<1.6&&Math.random()<.15){h.adds++;return nBuy(n,t,rnd(200,2500),'Adding to position')}}
if(!NP[n]&&Math.random()<.2){const t=pick(ALL.filter(x=>x.kind==='perp'));return nPerp(n,t,rnd(800,6000),pick([3,5,10]),t.chg+rnd(-6,6)>=0?'long':'short')}
if(nCount(n)>=4||Math.random()<.4)return null;const c=memes().filter(t=>!H[t.id]&&!faded(t)&&seesLong(n,t)&&t.mc<Q[t.id].cap*.4);if(!c.length)return null;
const t=pick(c),thesis=TR[n].followers>=5000&&Math.random()<.7,it=nBuy(n,t,rnd(300,3000),thesis?'Thesis: '+say(THX,t):'Starter position');if(it&&thesis)callout(n,t);return it},
/* $2-$100 tickets, chases green candles, paper hands; callouts have no effect */
degen(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.5||r<-.4||mins(p.ts)>3)return nPerpClose(n)}
const H=nh(n);for(const id in H){const r=ratio(n,id);if(r<.8||r>1.3||mins(H[id].ts)>1+hash(n+id)%4)return nSell(n,id,1,r<.8?'Paper handed':null)}
if(!NP[n]&&Math.random()<.3)return nPerp(n,pick(ALL.filter(x=>x.kind==='perp')),rnd(2,100),pick([20,25,40,50]),Math.random()<.5?'long':'short');
if(nCount(n)>=4)return null;const m=memes().filter(t=>!H[t.id]),hot=m.filter(t=>rise(t)>1.05),c=hot.length&&Math.random()<.6?hot:m;if(!c.length)return null;
const t=pick(c);return nBuy(n,t,rnd(2,100),Math.random()<.25?'Thesis: '+say(DGX,t):null)},
/* buys the lowest MC tokens with size, sells everything at ~5x */
sniper(n){const H=nh(n);for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0,tg=4.5+(hash(n+id)%11)/10;
if(r>=tg)return nSell(n,id,1,`Hit ${tg.toFixed(1)}x, out`);if(r<.5||(mins(h.ts)>30&&r<1.5)||faded(t))return nSell(n,id,1,'Bailing')}
if(nCount(n)>=3||Math.random()<.5)return null;const c=memes().filter(t=>t.mc<20000&&!H[t.id]&&!faded(t));return c.length?nBuy(n,pick(c),rnd(400,1000),'Sniped early',.25):null},
/* rare, large, only tokens it reads as long-term */
whale(n){if(NP[n]){const p=NP[n],r=nPnl(p);if(isLiq(p)||r>.12||r<-.08||mins(p.ts)>10)return nPerpClose(n)}
const H=nh(n),L=[4,8];for(const id in H){const t=DB[id],h=H[id],r=t.p/h.p0;
if(t.dead||faded(t)||r<.5)return nSell(n,id,1,'Exiting');if(h.tp<L.length&&r>=L[h.tp]){h.tp++;return nSell(n,id,.3,'Trimming, still holding long term')}}
if(Math.random()<.6)return null;
if(!NP[n]&&Math.random()<.3){const l=ALL.filter(x=>x.kind==='perp'&&/^(BTC|ETH|ANT|HYPE)$/.test(x.sym));return nPerp(n,pick(l),rnd(15000,120000),pick([3,5,10]),Math.random()<.6?'long':'short')}
if(nCount(n)>=3)return null;const c=memes().filter(t=>!H[t.id]&&!faded(t)&&t.mc>=5e5&&seesLong(n,t));return c.length?nBuy(n,pick(c),rnd(15000,80000),'Long-term hold',.2):null},
/* only buys what is already pumping, panic sells */
fomo(n){const H=nh(n);for(const id in H){const r=ratio(n,id);if(r<.85)return nSell(n,id,1,'Panic sold');if((r>1.25&&Math.random()<.5)||mins(H[id].ts)>6)return nSell(n,id,1)}
if(nCount(n)>=2||Math.random()<.3)return null;const c=memes().filter(t=>!H[t.id]&&rise(t,20)>1.1).sort((a,b)=>rise(b,20)-rise(a,20)).slice(0,6);return c.length?nBuy(n,pick(c),rnd(50,600),'Chasing the pump'):null},
/* buys tokens far below their high or with no recent trades; sometimes starts a revival */
dip(n){const H=nh(n);for(const id in H){const h=H[id],r=DB[id].p/h.p0;
if(r>=3)return nSell(n,id,1,'Revival paid off');if(r>=2&&h.tp<1){h.tp=1;return nSell(n,id,.5,'Took half off the bounce')}if(r<.6||(mins(h.ts)>25&&r<1.1))return nSell(n,id,1,'Still dead, moving on')}
if(nCount(n)>=3||Math.random()<.5)return null;const c=memes().filter(t=>!H[t.id]&&(t.p<(t.hi||t.p)*.4||quiet(t)));if(!c.length)return null;
const t=pick(c),it=nBuy(n,t,rnd(100,1500),'Buying the dip');
if(it&&Math.random()<(Q[t.id].long?.25:.04)){it.note='Trying to revive '+t.sym;for(let i=0,k=3+Math.floor(Math.random()*4);i<k;i++)CROWD.push({at:Date.now()+rnd(8,90)*1e3,id:t.id,by:n,rev:1})}return it},
/* team member of one long-term token: holds, small profit taking, buybacks */
dev(n){const pool=memes().filter(t=>Q[t.id].long&&t.mc0<5e6).sort((a,b)=>a.id<b.id?-1:1);if(!pool.length)return null;const t=pool[hash(n)%pool.length],h=nh(n)[t.id];
if(!h)return nBuy(n,t,rnd(300,1500),'Dev allocation');const r=t.p/h.p0;
if(r>=3&&h.tp<3&&Math.random()<.3){h.tp++;return nSell(n,t.id,.15,'Dev took a little profit')}
return Math.random()<.08?nBuy(n,t,rnd(100,500),'Dev buyback'):null}};
/* unnamed holders: small trades, biased up for long-term tokens under their cap, down for faded trash */
function anonFlow(){const m=memes();if(!m.length)return;const t=pick(m),q=Q[t.id],f=faded(t),pBuy=f?.25:q.long&&t.mc<q.cap?.56:.48,usd=Math.min(rnd(20,300),.05*depth(t));
if(Math.random()<pBuy){const k=quoteBuy(t,usd);movePrice(t,k.move);noteTx(t.id,true,usd)}else{const k=quoteSell(t,usd/t.p);movePrice(t,k.move);noteTx(t.id,false,k.out)}}
function pickN(f){let tot=0;const c=TN.filter(f).map(n=>[n,tot+=ARCH[archOf(n)].rate]),x=Math.random()*tot;return (c.find(e=>e[1]>=x)||c[c.length-1]||[])[0]}
function npcStep(){const out=[],now=Date.now();
for(const t of memes()){const q=Q[t.id];t.hi=Math.max(t.hi||Math.max(t.p0,t.base),t.p);if(!q.long&&!BS.peak[t.id]&&t.mc>=q.deathMc)BS.peak[t.id]=1}
for(let i=CROWD.length-1;i>=0;i--)if(CROWD[i].at<=now){const c=CROWD.splice(i,1)[0],t=DB[c.id];if(!t||t.dead)continue;
const n=pickN(x=>/^(degen|fomo)$/.test(archOf(x))&&x!==c.by);if(!n)continue;
const it=nBuy(n,t,archOf(n)==='fomo'?rnd(50,600):rnd(2,100),c.rev?'Joining the revival':'Copying '+c.by);if(it)out.push(it)}
for(let a=0;a<3;a++){let it=null;for(let k=0;k<12&&!it;k++){const n=pickN(()=>true);it=B[archOf(n)](n)}if(it)out.push(it)}
anonFlow();anonFlow();return out}
/* ---------- player followers ----------
 * Bots follow the player for: realized profit, time spent on the 24h leaderboard, and theses that work out.
 * Gains are deterministic and linear in profit (splitting a sale does not farm more), capped per day.
 * Big losses and failed theses cost a few followers. At 5K+ followers a thesis triggers copy trades. */
const FOL={perUsd:.05,minUsd:5,lossPerUsd:.02,lossMaxFrac:.02,capBase:300,capFrac:.15,callFol:5000,callGap:36e5,lbPerMin:[1,10]};
const dayKey=()=>new Date().toISOString().slice(0,10);
function folInit(){if(!Number.isFinite(S.followers)||S.followers<0)S.followers=1;S.followers=Math.floor(S.followers);if(!Number.isFinite(S.folFrac))S.folFrac=0;
if(!Array.isArray(S.fans))S.fans=[];S.fans=S.fans.filter(n=>TR[n]);if(!S.folDay||S.folDay.d!==dayKey())S.folDay={d:dayKey(),n:0};if(!S.lastCall||typeof S.lastCall!=='object')S.lastCall={}}
folInit();
const folCap=()=>Math.floor(FOL.capBase+FOL.capFrac*S.followers);
/* adds (or removes) followers, keeps fractions, respects the daily cap for gains; returns whole followers changed */
function addFollowers(x,why){folInit();if(!Number.isFinite(x)||x===0)return 0;
if(x>0)x=Math.min(x,Math.max(0,folCap()-S.folDay.n));
let tot=S.folFrac+x,whole=tot>=0?Math.floor(tot):Math.ceil(tot);S.folFrac=tot-whole;
if(whole<0)whole=-Math.min(-whole,S.followers);
if(!whole){save();return 0}
S.followers+=whole;if(whole>0){S.folDay.n+=whole;folNotify(whole,why)}else{S.fans.splice(0,Math.min(-whole,S.fans.length))}
save();return whole}
function folNotify(k,why){const pool=TN.filter(n=>!S.fans.includes(n)).sort((a,b)=>(ARCH[archOf(b)].rate)-(ARCH[archOf(a)].rate)||hash(a+S.followers)-hash(b+S.followers));
const names=pool.slice(0,Math.min(k,3));S.fans.push(...names);
const who=names.length?names[0]+(k>1?` and ${nf(k-1,0)} other${k>2?'s':''}`:''):`${nf(k,0)} trader${k>1?'s':''}`;
const msg=`${who} started following you${why?' · '+why:''}`;
if(S.nt.enable&&!S.nt.pause){S.notifs.unshift({t:msg,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);toast(msg)}}
/* called for every realized sale/close of the player */
function folOnRealized(pnl,cost){if(!Number.isFinite(pnl)||!Number.isFinite(cost)||cost<=0)return 0;
if(pnl>=FOL.minUsd){const pct=pnl/cost*100,m=1+Math.min(3,Math.log2(1+Math.max(0,pct)/100));return addFollowers(pnl*FOL.perUsd*m,pct>=100?`${(1+pct/100).toFixed(1)}x trade`:'profitable trade')}
if(pnl<=-FOL.minUsd&&pnl/cost<=-.3){const lose=Math.min(-pnl*FOL.lossPerUsd,S.followers*FOL.lossMaxFrac);return addFollowers(-lose)}
return 0}
/* leaderboard: top of the board earns 10 followers/min, bottom 1/min; at most 5 min credited per tick */
function folLbTick(now=Date.now()){const last=S.folLbTs||now;S.folLbTs=now;const m=myRank('24h');if(m.rank==null)return 0;
const mins=Math.min(5,Math.max(0,(now-last)/6e4)),N=Math.max(2,LBT.length),[lo,hi]=FOL.lbPerMin,rate=lo+(hi-lo)*(N-m.rank)/(N-1);
return addFollowers(rate*mins,`#${m.rank} on the leaderboard`)}
/* thesis: views grow with followers; 2x after posting wins followers, -50% loses some */
function folThesisTick(now=Date.now()){let d=0;for(const id in S.thesis){const t=DB[id];if(!t)continue;for(const th of S.thesis[id]){if(!th||!Number.isFinite(th.mc)||th.mc<=0)continue;
const age=(now-th.ts)/864e5;if(age>7||t.dead)continue;
th.vf=(th.vf||0)+(.05+S.followers*.002)*Math.exp(-age);const w=Math.floor(th.vf);th.vf-=w;th.views=(th.views||0)+w;th.likes=Math.max(th.likes||0,Math.floor(th.views*.06)+(th.liked?1:0));
if(!th.up&&t.mc>=th.mc*2){th.up=1;d+=addFollowers(Math.min(5+th.views*.05,50+S.followers*.2),`your $${t.sym} thesis did 2x`)}
else if(!th.dn&&!th.up&&t.mc<=th.mc*.5&&now-th.ts>6e5){th.dn=1;d+=addFollowers(-Math.min(Math.max(1,th.views*.01),S.followers*FOL.lossMaxFrac))}}}
return d}
/* a thesis from a 5K+ account makes copy traders buy (max once per token per hour) */
function folCallout(id,now=Date.now()){const t=DB[id];if(!t||t.dead||t.kind!=='token'||S.followers<FOL.callFol||now-(S.lastCall[id]||0)<FOL.callGap)return 0;
S.lastCall[id]=now;const k=Math.min(10,1+Math.floor(S.followers/12000));for(let i=0;i<k;i++)CROWD.push({at:now+rnd(5,60)*1e3,id,by:S.user.username});return k}
let folT=0;function folTick(){const now=Date.now();if(now-folT<15e3)return;folT=now;folThesisTick(now);folLbTick(now)}
function feedTick(){folTick();const its=npcStep(),it=its[0];for(const x of its){FEED.unshift(x);followAlert(x)}while(FEED.length>80)FEED.pop();
if(it&&/feed/.test(location.hash)&&window.scrollY<120&&$('#feedList')&&!UI.fHidden.includes(it.type)&&(!UI.fFol||S.follows.includes(it.tr)))$('#feedList').innerHTML=feedList()}
function notifTick(){if(!S.nt.enable||S.nt.pause||!S.nt.trending)return;const t=pick(ALL.filter(x=>x.kind==='token'&&!x.dead));S.notifs.unshift({t:`Trending: ${t.sym} is being traded by ${Math.floor(rnd(6,40))} users`,ts:Date.now(),u:1});S.notifs=S.notifs.slice(0,20);save();if(/home|^$/.test(location.hash.replace(/^#\/?/,'')||'home')&&!$('#ov'))render(true)}
/* ---------- boot ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act],[data-go]');if(!el)return;if(el.dataset.go){closeSheet();buzz();go(el.dataset.go);return}const f=ACT[el.dataset.act];if(f){if(!['closeSheet','follow','rmRec'].includes(el.dataset.act))buzz();f(el,e)}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='tamt'&&UI.tr){UI.tr.amt=t.value;$('#est1').textContent=estTxt(DB[UI.tr.id],UI.tr,parseNum(t.value)||0)}if(t.id==='lev'&&UI.tr){UI.tr.lev=+t.value;$('#levv').textContent=t.value+'x';$('#est1').textContent=estTxt(DB[UI.tr.id],UI.tr,parseNum(UI.tr.amt)||0);const b=$('.cta');if(b&&UI.tr.mode==='buy')b.textContent=`Open ${UI.tr.lev}x ${UI.tr.side==='long'?'Long':'Short'}`}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target.id==='amtin'){$('.cta')?.click()}});
window.addEventListener('hashchange',()=>{closeSheet();UI.qt=false;render()});
seedFeed();
const NAV=[['home','navHome'],['search','search'],['feed','link'],['leaderboard','navLb'],['profile','user']];
const navIcon=(k,i)=>k==='profile'?`<img class="av" src="${S.user.avatar||IMG.AVATAR}" alt="">`:I(i,22);
$('#app').innerHTML=`<aside class="side"><div class="brand"><img src="${IMG.LOGO}" alt="">${BRAND}</div>${NAV.map(([k,i])=>`<button class="navb" data-nav="${k}" data-go="${k}">${navIcon(k,i)}<span>${t_(k==='leaderboard'?'lb':k)}</span></button>`).join('')}<div class="sp"></div><div class="mini"><div class="l">Balance</div><div class="v" data-total></div><button class="btn pri sm" style="width:100%" data-act="deposit">${t_('deposit')}</button></div></aside><main id="main"></main><aside class="rail" id="rail"></aside>`;
const dock=document.createElement('nav');dock.className='dock';dock.innerHTML=NAV.map(([k,i])=>`<button data-nav="${k}" data-go="${k}" aria-label="${k}">${navIcon(k,i)}</button>`).join('');document.body.appendChild(dock);
if(!location.hash)history.replaceState(null,'','#/home');
if(!S.loggedIn)showLogin();
render();
setInterval(tick,1500);setInterval(feedTick,3200);setInterval(notifTick,45000);
window.__apex={S,DB,UI,go,ACT,npc:{AR,ARCH,Q,CROWD,BS,NH,step:npcStep,tick,FEED},fol:{FOL,addFollowers,folOnRealized,folLbTick,folThesisTick,folCallout,folCap}};
})();
