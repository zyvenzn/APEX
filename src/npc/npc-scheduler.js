(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.APEXNPCScheduler=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const hashSeed=s=>{let h=2166136261;for(let i=0;i<String(s).length;i++){h^=String(s).charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
class SeededRandom{constructor(seed=1){this.state=hashSeed(seed)||1}next(){let t=this.state+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}range(min,max){return min+(max-min)*this.next()}int(min,max){return Math.floor(this.range(min,max+1))}}
class NPCScheduler{
 constructor(manager,{seed='apex',maxActionsPerTick=100,maxScansPerTick=5000}={}){this.manager=manager;this.random=new SeededRandom(seed);this.maxActionsPerTick=maxActionsPerTick;this.maxScansPerTick=maxScansPerTick;this.cursor=0;this.totalActions=0;this.lastTickAt=0}
 initialize(now=Date.now()){for(const n of this.manager.list()){if(!n.nextActionAt)n.nextActionAt=now+this._interval(n)}} 
 _interval(n){const {ARCHETYPES}=requireCore();const base=ARCHETYPES[n.archetype]?.decisionIntervalMs||30000;return Math.max(1000,Math.round(base*this.random.range(.75,1.25)))}
 tick(now,context,decide,execute,budget=this.maxActionsPerTick){if(!Number.isFinite(now)||typeof decide!=='function'||typeof execute!=='function')throw new TypeError('Invalid scheduler tick arguments');const list=this.manager.list();if(!list.length){this.lastTickAt=now;return{scanned:0,actions:0,remainingDue:0}}let scanned=0,actions=0,due=0;const limit=Math.min(Math.max(1,budget),this.maxActionsPerTick),scanLimit=Math.min(list.length,this.maxScansPerTick);while(scanned<scanLimit&&actions<limit){const index=this.cursor%list.length,n=list[index];this.cursor=(index+1)%list.length;scanned++;if(!n.nextActionAt)n.nextActionAt=now+this._interval(n);if(n.nextActionAt>now)continue;due++;const intent=decide(n,context,this.random);if(intent)execute(n,intent,context);n.nextActionAt=now+this._interval(n);actions++;this.totalActions++}this.lastTickAt=now;return{scanned,actions,remainingDue:Math.max(0,due-actions),totalActions:this.totalActions}}
 exportState(){return{cursor:this.cursor,totalActions:this.totalActions,lastTickAt:this.lastTickAt,randomState:this.random.state}}
 importState(s){if(!s||!Number.isInteger(s.cursor)||!Number.isInteger(s.randomState))throw new TypeError('Invalid scheduler state');this.cursor=s.cursor;this.totalActions=Number(s.totalActions)||0;this.lastTickAt=Number(s.lastTickAt)||0;this.random.state=s.randomState>>>0;return this}
}
function requireCore(){const api=typeof globalThis!=='undefined'?globalThis.APEXNPCCore:null;return api||{ARCHETYPES:{pro_trader:{decisionIntervalMs:30000},whale:{decisionIntervalMs:120000},degen:{decisionIntervalMs:8000},fomo_retail:{decisionIntervalMs:15000},dip_trader:{decisionIntervalMs:45000},copy_trader:{decisionIntervalMs:20000}}}}
return{NPCScheduler,SeededRandom};
});
