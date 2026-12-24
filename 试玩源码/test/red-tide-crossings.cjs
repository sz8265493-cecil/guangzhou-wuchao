// The optional pier must keep two walkable crossings and a distinct water shortcut.
const assert=require('node:assert/strict');
const api=new Function(require('./current.cjs')+';return {newGame,prepareVault,hydrate,initBook,near,ground,diveOffers,interactions}')();
const book=api.prepareVault(api.hydrate(api.initBook()),true);
const g=api.newGame(48,book,[0,1,2,6]);
const distance=(blocked)=>{
 const queue=[['B3',0]],seen=new Set(['B3',...blocked]);
 for(const [here,length] of queue){
  if(here==='F4')return length;
  for(const next of api.near[here]){
   if(seen.has(next)||!api.ground(g,next))continue;
   seen.add(next);queue.push([next,length+1]);
  }
 }
 return Infinity;
};
assert.equal(distance(['D1']),7);
assert.equal(distance(['D6']),7);
assert.equal(distance(['D1','D6']),Infinity);
assert(g.mud.includes('D1')&&g.mud.includes('D6'));
g.phase='hero';g.turn=0;g.ap=3;
const h=g.crew[0];
assert.equal(h.c,'B3');
assert(api.diveOffers(g,h).some(o=>o.c==='F4'&&o.cost===1));
h.c='F4';assert(!api.interactions(g).some(o=>o.id==='F3'));
delete g.redTideRevision;
assert(api.interactions(g).some(o=>o.id==='F3'));
console.log('两条岸路各7格，中段无法步行，水路1精力；旧存档保留相邻解缆。');
