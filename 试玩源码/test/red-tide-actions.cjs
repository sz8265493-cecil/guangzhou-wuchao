// Run from 试玩源码: node test/red-tide-actions.cjs
const assert=require('node:assert/strict');
const crypto=require('node:crypto').webcrypto;
const source=require('./current.cjs');
const api=new Function('crypto',source+'\nreturn {newGame,initBook,prepareVault,hydrate,interact,interactions,moves,physicalHarm,at}')(crypto);

const book=api.prepareVault(api.hydrate(api.initBook()),true);
const game=api.newGame(39,book,[0,1,6,9]);
const swimmer=game.crew[2];
game.phase='hero';
game.turn=2;
game.ap=4;
assert.equal(swimmer.c,'B3');
const offers=()=>api.interactions(game).map(o=>o.id);

game.curseStage=0;
assert(!offers().some(id=>id.startsWith('dive')));
game.curseStage=2;
assert(!offers().includes('diveG4')); // enemy occupies the far shore
api.at(game,'G4').hp=0;
assert(offers().includes('diveG4'));
assert(!offers().includes('diveF3'));
game.curseStage=3;
assert(api.interact(game,'diveF3'));
assert.equal(swimmer.c,'F3');
assert.equal(game.ap,3);
assert.deepEqual(api.moves(game),{});
assert(api.at(game,'G3')?.enemy);
assert(api.interact(game,'G3'));
assert(game.done.includes('G3'));
assert(!swimmer.softSpent);
assert(api.interact(game,'diveB3'));
assert.equal(game.ap,0);

game.curseStage=1;
swimmer.g=1;
const hp=swimmer.hp;
assert.equal(api.physicalHarm(game,swimmer,1).damage,0);
assert(!swimmer.softSpent);
swimmer.softHeld=true;
assert.equal(api.physicalHarm(game,swimmer,2).damage,2);
swimmer.softHeld=false;
assert.equal(api.physicalHarm(game,swimmer,2).damage,1);
assert.equal(api.physicalHarm(game,swimmer,2).damage,2);
assert.equal(swimmer.hp,hp-5);
console.log('PASS · 水道、守敌、深水开舱、护盾与软甲');
