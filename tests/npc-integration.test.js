const test=require('node:test');const assert=require('node:assert/strict');const {NPCManager}=require('../src/npc/npc-core.js');
test('legacy archetype mapping covers all six selected NPC types',()=>{const m=new NPCManager();const types=['pro_trader','whale','degen','fomo_retail','dip_trader','copy_trader'];for(const type of types)assert.ok(m.create(type))});
test('NPC wallet cannot spend beyond available virtual cash',()=>{const m=new NPCManager(),n=m.create('fomo_retail');assert.throws(()=>m.buy(n.id,'TOKEN',100,100),/Insufficient virtual cash/);assert.equal(n.cashBalance,1000)});
