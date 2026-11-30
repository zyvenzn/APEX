(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.APEXNPCSimulation=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
class OfflineSimulation{
 constructor({stepMs=1500,maxElapsedMs=7*24*60*60*1000,maxStepsPerResume=200000,batchSize=500}={}){this.stepMs=stepMs;this.maxElapsedMs=maxElapsedMs;this.maxStepsPerResume=maxStepsPerResume;this.batchSize=batchSize;this.lastSimulatedAt=0}
 async catchUp({from,to,step,checkpoint=()=>{},onProgress=()=>{}}){if(!Number.isFinite(from)||!Number.isFinite(to)||to<from||typeof step!=='function')throw new TypeError('Invalid catch-up arguments');const elapsed=Math.min(to-from,this.maxElapsedMs),target=from+elapsed,total=Math.min(Math.ceil(elapsed/this.stepMs),this.maxStepsPerResume);let completed=0,time=from;while(completed<total){const batchEnd=Math.min(total,completed+this.batchSize);while(completed<batchEnd){time=Math.min(target,time+this.stepMs);await step(time,this.stepMs);completed++}await checkpoint({completed,total,simulatedAt:time});onProgress({completed,total,simulatedAt:time,progress:total?completed/total:1});if(completed<total)await new Promise(resolve=>setTimeout(resolve,0))}this.lastSimulatedAt=time;return{from,to,simulatedAt:time,steps:completed,remainingMs:Math.max(0,to-time),truncated:time<to}}
}
return{OfflineSimulation};
});
