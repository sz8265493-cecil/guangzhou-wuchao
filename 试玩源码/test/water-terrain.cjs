const assert = require('node:assert/strict');
const {initBook,hydrate,prepareVault,newGame,moves,action,breathingLevel,hasWaterCombat,waterDifficulty,terrainStopsMove,paths,upgradeSave} =
 new Function(require('./current.cjs')+';return {initBook,hydrate,prepareVault,newGame,moves,action,breathingLevel,hasWaterCombat,waterDifficulty,terrainStopsMove,paths,upgradeSave}')();
for (let stage=0; stage<=3; stage++) {
 const book=prepareVault(hydrate(initBook()),true);
 for(let i=0;i<stage;i++)book.records[46+i]={红线:i+1};
 const g=newGame(13,book,[0,9]);
 assert.equal(g.curseStage,stage);
 const h=g.crew[0];
 const swimmer=g.crew[1];
 h.c='F6'; swimmer.c='A1';g.phase='hero';g.turn=0;g.ap=4;
 assert(waterDifficulty(g,'G6') && !waterDifficulty(g,'E2'));
 assert.equal(hasWaterCombat(g,h),stage>=2);
 assert.equal(hasWaterCombat(g,swimmer),stage>=2);
 assert.equal(breathingLevel(g,swimmer),3);
 assert.equal(hasWaterCombat(g,g.foes[0]),false);
 assert.equal(terrainStopsMove(g,h,'E2'),true);
 assert.equal(terrainStopsMove(g,h,'G6'),stage<2);
 assert.equal(!!moves(g).I6,stage>=2);
 if(stage>=2)assert.deepEqual(moves(g).I6,{path:['G6','H6','I6'],cost:2});
 assert.equal(!!action(g,'move','I6'),stage>=2);
 assert.equal(h.c,stage>=2?'I6':'F6');assert.equal(g.ap,stage>=2?2:4);
 const saved=JSON.parse(JSON.stringify(g));delete saved.curseStage;
 assert.equal(upgradeSave(saved,book).curseStage,stage);
 h.c='F6';g.foes[0].c='G6';assert(!paths(g,h,1).has('G6'));
}
console.log('四档红线、旧存档恢复、天生潜水、敌人占位、干泥和实际移动扣点均通过。');
