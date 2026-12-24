// 固定关键局面，使用实际互动、回合结束、胜负、发奖及读档函数，不模拟整场行军。
const assert=require('node:assert/strict');
const src=require('./current.cjs');
const script=src+(src.includes('function echoNote(')?'':'\n'+require('node:fs').readFileSync('echoes.js','utf8'))
 +(src.includes('function modeLock(')?'':'\n'+require('node:fs').readFileSync('modes.js','utf8'));
const api=new Function('crypto',script+'\nreturn {modeRoute,modePassed,modeLock,prepareVault,initBook,newGame,stampResults,interactions,interact,finish,endRound,upgradeSave,echoBook,echoNote,npc,funds,activeCrew}')(require('crypto').webcrypto);
const {prepareVault,initBook,newGame,stampResults,interactions,interact,finish,endRound,upgradeSave,echoBook,echoNote,npc,funds,activeCrew}=api;
// 仅给指定局面的开场补齐先前关位。新开场仍经正式门槛，战场与档案沿用同一对象核销。
// 样本不填声、路、门、船工、殓布单或双工。开场后马上还原，断言和结算共用原测试档。
function fixtureAt(k,b){
 const i=api.modeRoute.indexOf(k);assert(i>=0);assert.equal(b.vault.free,false);
 if(!api.modeLock(b,k))return newGame(k,b);
 const {records,harbor}=b,hadHarbor=Object.hasOwn(b,'harbor');
 try{
  b.records={...records};b.harbor={...harbor};
  for(const id of api.modeRoute.slice(0,i)){
   if(api.modePassed(b,id))continue;
   if(id===29||id===30)b.harbor[id]='关位样本';
   else b.records[id]={}
  }
  assert.equal(api.modeLock(b,k),'');return newGame(k,b)
 }finally{
  b.records=records;
  if(hadHarbor)b.harbor=harbor;else delete b.harbor
 }
}
const fresh=()=>prepareVault(initBook(),false);
const clone=x=>JSON.parse(JSON.stringify(x));
const restore=(g,b)=>upgradeSave(clone(g),b);
const offered=(g,id)=>interactions(g).find(x=>x.id===id);
const place=(g,c,i=0,ap=4)=>{
 g.phase='hero';g.turn=i;g.ap=ap;g.crew[i].c=c;return g
};
const scene=(b,k,c='A2')=>{
 const g=fixtureAt(k,b);g.foes=[];g.souls={};return place(g,c)
};
function settle(g,b){
 assert.equal(g.result?.win,true);stampResults(g,b);
 const once=clone(b);stampResults(g,b);assert.deepEqual(clone(b),once);
 return g
}
function wreck(b,save=true){
 const g=scene(b,29,'E5');
 if(save)assert(interact(g,'取船工'));
 g.crew.forEach((h,i)=>{h.c=['B7','A7','B6','C7'][i]});
 assert(interact(g,'登船'));return settle(g,b)
}
function port(b,both=true){
 const g=scene(b,11);
 for(const c of ['D2','E3','F5'])assert(interact(place(g,c),c));
 for(const id of ['甲工',both?'乙工':'封匣']){
  assert(interact(place(g,g.items[id]),'取'+id));
  assert(interact(place(g,'B6'),'送'+id+'B6'))
 }
 endRound(g);assert(interact(place(g,'B6'),'问名'));return settle(g,b)
}
function report(g,b){
 for(const [i,c] of ['D2','F2'].entries())assert(interact(place(g,c,i+1),c));
 assert(interact(place(g,'B6',3),'旗'));return settle(g,b)
}
const tied=b=>{
 const g=scene(b,2);g.crew.forEach((h,i)=>{h.c=['F5','E1','B6','C3'][i]});
 for(const [c,i] of [['E1',1],['C3',3],['F5',0]])assert(interact(place(g,c,i),c));
 return g
};
const checks=[];
function check(name,test){test();checks.push(name)}
check('名册与无关战场',()=>{
 const b=fresh();assert.deepEqual(activeCrew,[0,1,2,4,5,6,8,9]);
 assert(api.modeLock(b,1));assert.throws(()=>newGame(1,b),/序章/);
 assert.equal(echoNote(fixtureAt(1,b),b),'');
 assert(api.modeLock(b,1));assert(!b.harbor?.[29]&&!b.records[0]);
 assert.equal(echoBook(b).length,3);
 assert.match(echoNote(fixtureAt(29,b),b),/E5/)
});
check('未救、补救、旧战场不凭空增援',()=>{
 const b=fresh(),cash=funds(b);wreck(b,false);
 const g=scene(b,0,'D5');assert(!interact(g,'echoF5'));
 assert(!offered(tied(b),'echoSouth'));
 wreck(b);assert.equal(funds(b),cash);assert.equal(b.wreck.船工,true);
 assert(!interact(restore(g,b),'echoF5'));
 delete g.echo;assert(!interact(restore(g,b),'echoF5'));
 assert(offered(scene(b,0,'D5'),'echoF5'));
 assert.equal(wreck(b).result.gifts.filter(x=>x.includes('答应回来')).length,0)
});
check('01 精力、正常距离、涨潮、敌占、越界、倒地',()=>{
 const b=fresh();wreck(b);
 const g=scene(b,0,'C5');assert(!interact(g,'echoF5'));
 place(g,'D5');g.phase='plan';assert(!interact(g,'echoF5'));
 g.phase='enemy';assert(!interact(g,'echoF5'));
 place(g,'D5',0,1);assert(!interact(g,'echoF5'));assert.equal(g.ap,1);
 place(g,'D5');g.foes.push(npc(g,0,'F5脚'));assert(!interact(g,'echoF5'));
 g.foes=[];g.crew[0].hp=0;assert(!interact(g,'echoF5'));g.crew[0].hp=4;
 place(g,'E5');assert(offered(g,'F5'));assert(!offered(g,'echoF5'));
 g.round=3;assert(!offered(g,'F5'));assert(offered(g,'echoF5'));
 assert(!interact(place(g,'D5'),'echoF5'));assert(interact(place(g,'E5',0,2),'echoF5'));
 assert.equal(g.ap,0);assert.deepEqual(g.done,['F5']);assert(!interact(place(g,'E5'),'echoF5'));
 report(g,b);assert.equal(b.echoSpent.boat,0);assert.match(echoBook(b).find(v=>v.name==='老船工').detail,/01 石门/);
 assert(!offered(tied(b),'echoSouth'));wreck(b);assert(!offered(scene(b,0,'D5'),'echoF5'))
});
check('01 原价抄录与高级折扣、战败重试、未结算存档',()=>{
 const b=fresh();wreck(b);const g=scene(b,0,'D5');
 g.level=7;assert(interact(place(g,'D5',1,1),'echoF5'));assert.equal(g.ap,0);assert.equal(g.crew[1].times,1);
 const save=restore(g,b);assert.equal(save.echo.used,true);assert(!offered(place(save,'D5'),'echoF5'));
 finish(save,false,'测试失败');stampResults(save,b);assert(!b.echoSpent);
 const retry=scene(b,0,'E5');assert(interact(retry,'F5'));report(retry,b);assert(!b.echoSpent);
 assert(offered(tied(b),'echoSouth'))
});
check('04 无北端、南端有人、未点灯均不消耗，避免重复同拉',()=>{
 const b=fresh();wreck(b);const g=tied(b);
 assert(interact(g,'echoSouth'));assert(!interact(g,'echoSouth'));endRound(g);
 assert.equal(g.pulls,1);assert(!g.echo.used);
 place(g,'B6',0);g.crew[1].c='C5';assert(interact(g,'echoSouth'));endRound(g);
 assert.equal(g.pulls,1);assert(!g.echo.used);
 const h=tied(b);h.done=h.done.filter(x=>x!=='C3');h.crew[0].c='B6';
 assert(interact(h,'echoSouth'));endRound(h);assert.equal(h.pulls,0);assert(!h.echo.used);
 h.round=5;assert(!offered(place(h,'B6'),'echoSouth'))
});
check('04 浪伤后接缆、跨关旧局与重复补救',()=>{
 const b=fresh();wreck(b);const old=scene(b,0,'D5');assert(interact(old,'echoF5'));
 const g=tied(b);endRound(g);assert.equal(g.pulls,1);g.crew[0].hp=1;
 assert(interact(place(g,'B6',2),'echoSouth'));assert.equal(g.ap,4);
 const save=restore(g,b);endRound(save);assert.equal(save.crew[0].hp,0);assert.equal(save.pulls,2);
 assert.equal(save.log.find(e=>e.t.includes('老船工守住南缆')).r,2);
 assert(!save.result);assert(interact(place(save,'B6',2),'安'));settle(save,b);
 assert.equal(b.echoSpent.boat,2);assert(!offered(scene(b,0,'D5'),'echoF5'));
 const rewind=restore(old,b);assert(!rewind.done.includes('F5'));assert.equal(rewind.ap,4);assert(!interact(rewind,'echoF5'));
 wreck(b);assert(!offered(tied(b),'echoSouth'))
});
check('20 封匣或旁支带来的听证折扣都不是救回第二名港工',()=>{
 const b=fresh();b.harbor={22:'证言'};port(b,false);
 assert(fixtureAt(12,b).flagsHeld.双工);assert(!b.records[11].双工);
 assert(!interact(scene(b,39,'G3'),'echoG3'));assert(!interact(scene(b,40,'E2'),'echoE2'));
 port(b);assert(b.records[11].双工);assert(offered(scene(b,39,'G3'),'echoG3'))
});
check('21 一点开舱、仍需换人，23 不能再用',()=>{
 const b=fresh();port(b);const g=scene(b,39,'G3');
 assert.equal(offered(g,'G3').cost,2);assert.equal(offered(g,'echoG3').cost,1);
 g.foes=[npc(g,0,'G3教')];assert(!interact(place(g,'F3'),'echoG3'));g.foes=[];
 place(g,'F3',0,1);assert(interact(g,'echoG3'));assert.equal(g.ap,0);
 assert(!interact(place(g,'C5'),'C5'));assert(interact(place(g,'C5',1),'C5'));
 settle(g,b);assert.equal(b.echoSpent.dock,39);port(b);
 assert(!offered(scene(b,40,'E2'),'echoE2'));assert(!offered(scene(b,39,'G3'),'echoG3'))
});
check('21 开舱依然触发阻截',()=>{
 const b=fresh();port(b);const g=scene(b,39,'G3');
 g.foes=[npc(g,0,'G2卫')];const hp=g.crew[0].hp;assert(interact(g,'echoG3'));
 assert.equal(g.crew[0].hp,hp-2);assert.equal(g.foes[0].checkedAt,g.round)
});
check('23 保留一页一轮，两方向均可，且不得本人代抄',()=>{
 for(const [one,two] of [['E2','F5'],['F5','E2']]){
  const b=fresh();port(b);const g=scene(b,40,one);
  assert(interact(g,'echo'+one));assert.equal(g.ap,2);assert.equal(g.clerk,0);
  const save=restore(g,b);endRound(save);assert.equal(save.round,2);assert.deepEqual(save.done,[one]);
  assert(!interact(place(save,two),two));assert(!interact(place(save,two,1),'echo'+two));
  assert(interact(place(save,two,1),two));settle(save,b);assert.equal(b.echoSpent.dock,40);
  assert(!offered(scene(b,39,'G3'),'echoG3'))
 }
});
check('23 只延一轮，普通同轮完成不消耗，末轮不可留页',()=>{
 const b=fresh();port(b);let g=scene(b,40,'E2');assert(interact(g,'echoE2'));
 endRound(g);endRound(g);assert.deepEqual(g.done,[]);assert.equal(g.clerk,undefined);
 assert(!offered(place(g,'E2'),'echoE2'));finish(g,false,'测试失败');stampResults(g,b);
 g=scene(b,40,'E2');g.round=5;assert(!offered(g,'echoE2'));
 g=scene(b,40,'E2');assert(interact(g,'echoE2'));assert(interact(place(g,'F5',1),'F5'));
 settle(g,b);assert(!b.echoSpent);assert(offered(scene(b,39,'G3'),'echoG3'))
});
check('同船两位援手独立核销，中途切换章节不重复兑现',()=>{
 const b=fresh();wreck(b);port(b);
 let g=scene(b,0,'D5');assert(interact(g,'echoF5'));report(g,b);
 assert.equal(b.echoSpent.boat,0);assert(!('dock' in b.echoSpent));
 const old=scene(b,40,'F5');assert(interact(old,'echoF5'));endRound(old);
 g=scene(b,39,'G3');assert(interact(g,'echoG3'));assert(interact(place(g,'C5',1),'C5'));settle(g,b);
 const rewind=restore(old,b);assert.deepEqual(rewind.done,[]);assert.equal(rewind.round,1);
 assert(!offered(rewind,'echoF5'));assert.equal(echoBook(b).filter(v=>v.detail.includes('已在')).length,2);
 const recovered=clone(b);
 assert(!offered(scene(recovered,0,'D5'),'echoF5'));
 assert(!offered(scene(recovered,39,'G3'),'echoG3'))
});
console.log('回响关键局面 '+checks.length+'/'+checks.length+' 通过\n'+checks.join('\n'))
