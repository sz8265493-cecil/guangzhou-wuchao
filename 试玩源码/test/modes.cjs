// 完整合并引擎。运行 node test/modes.cjs，仅读文件，不写玩家存档。
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8'),base=require('./current.cjs');
const code=base.includes('function modeLab(')?base:base+'\n'+read('modes.js');
let seed=1;
const rng={getRandomValues(a){let n=seed=(seed+0x6D2B79F5)|0;n=Math.imul(n^n>>>15,n|1);n^=n+Math.imul(n^n>>>7,n|61);a[0]=n^n>>>14;return a}};
const play=read('test/play.cjs'),driver=read('test/eight-run.cjs');
const part=(a,b)=>{const i=driver.indexOf(a),j=driver.indexOf(b,i+1);assert(i>=0&&j>i);return driver.slice(i,j)};
const policy=new Function('play',part('const policy=','const names=')+';return policy')(play);
const names=part("const names='","';").split("'")[1]+',modeLock,modeLab,modeOwner,modeNext,modeRoute,modePassed,modeCrossing,hydrate,minimumTeam,awayReason,forkOptions,yearOf';
const api=new Function('crypto',code+'\n'+policy+'\nreturn {'+names+'}')(rng);
const {modeLock,modeNext,modeOwner,modeCrossing,modePassed,activeCrew,allowedCrew,muster,minimumTeam,newGame,prepareVault,hydrate,initBook,enroll,studySet,stampResults,chapterLock,label,CASES,modeRoute}=api;
const {run,slide,battle,pick}=new Function('api','assert','const {'+names+'}=api;\n'+part('function run(k,b','function expedition(').replace('if(k===25&&p.hid===2&&', 'if(k===25&&(g.labWhistle?p.id===0:p.hid===2)&&')+'\nreturn {run,slide,battle,pick}')(api,assert);
const fresh=lab=>prepareVault(hydrate(initBook()),lab);
const all=Array.from({length:CASES.length},(_,i)=>i);
assert.equal(all.length,49);
assert.deepEqual(modeRoute,[29,0,1,33,2,3,34,5,44,35,45,7,36,9,10,37,4,38,13,30,11,39,12,40,41,14,15,16,42,43,17,18]);
assert.deepEqual(activeCrew,[0,1,2,4,5,6,8,9]);
const b0=fresh(false);
assert.deepEqual(all.filter(k=>!modeLock(b0,k)),[29]);
assert.equal(modeNext(b0),29);
assert(!muster(0,b0.party,b0));assert(!enroll(b0,0,b0.party,studySet(b0)));
assert.throws(()=>newGame(0,b0),/沉船夜/);
assert(!allowedCrew(29,8,b0));assert(!allowedCrew(29,9,b0));
assert(!muster(29,[0,0],b0));assert(modeLock(b0,-1));assert(modeLock(b0,49));
for(const k of all){
  const lab=fresh(true);assert.equal(modeLock(lab,k),'');assert.equal(chapterLock(lab,k),'');
  assert.equal(modeOwner(lab,k),-1);
  assert(activeCrew.every(i=>allowedCrew(k,i,lab)&&!api.awayReason(k,i,lab)));
  assert([3,7].every(i=>!allowedCrew(k,i,lab)));
  assert(!muster(k,[],lab)&&!muster(k,[1,1],lab)&&!muster(k,[0,3],lab));
  if(minimumTeam(k)>1)assert(!muster(k,[1],lab));
  for(let j=0;j<8;j++){
    const team=[...activeCrew,...activeCrew].slice(j,j+4);
    assert(muster(k,team,lab));assert(enroll(lab,k,team,studySet(lab)));
    const g=newGame(k,lab,team);
    assert.deepEqual(g.crew.map(h=>h.hid),team);
    assert.equal(g.phase,k===12?'court':'plan');assert(!g.result);
    if(k===32)assert.equal(g.method,'户');
    assert.equal(api.xp(lab),0);assert.equal(modeNext(lab),29);
    assert.equal(Object.keys(lab.records).length,0);assert(!lab.harbor?.[29]&&!lab.harbor?.[30]);
  }
}
console.log('49 关 × 8 套阵容全部实开，测试档无入场锁，无伪造战绩。');
function fight(k,b,party,id,variant){
 seed=id;assert(muster(k,party,b));assert(enroll(b,k,party,studySet(b)));b.party=[...party];
 const g=(api.sideKey(k)||k===30)?run(k,b,variant):k===4?slide(b):battle(k,b,[]);
 assert(g.result&&!g.result.paid);assert.deepEqual(g.crew.map(h=>h.hid),party);
 stampResults(g,b);assert(g.result.paid);
 return g
}
function teamFor(k,b,variant=0){
 if(k===25&&!b.crossing)return [0,1,2,6];
 return pick(k,b,variant)
}
function outfit(k,b,team){
 for(const seat of team){
  if(!api.spare(b,'衬'))api.purchase(b,'衬');
  if(b.bags[seat].slots.防!=='衬'&&api.spare(b,'衬'))assert(api.wear(b,seat,'衬'));
  const id=[13,17,18].includes(k)?'锋':seat===2&&k<17?'锋':'';
  if(!id||b.bags[seat].slots.武===id)continue;
  if(!api.spare(b,id))api.purchase(b,id);
  if(api.spare(b,id))api.wear(b,seat,id)
 }
}
const direct=[];
for(const k of all){
 let result;
 for(let n=0;n<24;n++){
  const b=fresh(true),team=teamFor(k,b,n%2);
  if(n%4<3)outfit(k,b,team);
  const seed=80007+43217*k+n*103;
  const g=fight(k,b,team,seed,n%2);
  assert(!b.harbor?.[29]||k===29);
  assert(!b.harbor?.[30]||k===30);
  assert(Object.keys(b.records).every(key=>+key===k));
  if(!g.result.win)continue;
  if(k===32)assert(!b.harbor?.voice);
  if(k===25||k===32){assert(g.result.labEnding);assert(!api.taleEnd(b,api.taleOwner(k)))}
  result={k,seed,attempt:n+1};break
 }
 if(!result)console.log('未胜',k,CASES[k].title);
 else direct.push(result)
}
assert.equal(direct.length,49);
console.log('49 个独立测试新档均实际完成关卡，合计尝试',direct.reduce((n,d)=>n+d.attempt,0));

// 先赢上场，保留真实快照。改换无梁穗的新阵容也须有路可走，并能在实战中完成 D2 和 E5。
{
 const b=fresh(true);
 const early=fight(24,b,[0,1,2,6],direct[24].seed,0);
 assert(early.result.win&&b.crossing);
 assert.equal(modeCrossing(b,25),null);
 const other=[0,1,6,8];
 let won=false;
 for(let j=0;j<12&&!won;j++){
  const g=fight(25,b,other,1009*j+719,0);
  assert(g.labWhistle);
  if(g.result.win){assert(api.has(g,'D2')&&api.has(g,'E5'));won=true}
 }
 assert(won);assert(!api.taleEnd(b,2));
 console.log('测试档虎战可换人，未带梁穗也实际吹哨、回应并胜利。')
}
// 两条正式航线分别只过甲/乙，不靠支线推进。逐关判断下一章、跨年开放、重玩、失败重试与护民条件。
for(const variant of [0,1]){
 const b=fresh(false);
 assert.equal(api.funds(b),0);
 let attempts=0;
 for(const [ix,slot] of modeRoute.entries()){
  const k=slot+([5,7].includes(slot)?variant:0);
  assert.equal(modeNext(b),slot);
  for(const [j,m] of modeRoute.entries())for(const alt of api.forkOptions(m)){
   assert.equal(!!modeLock(b,alt),j>ix,'正式进度 '+label(k)+' 检查 '+label(alt)+' '+modeLock(b,alt))
  }
  for(const side of [19,20,22,23,26,27,28]){
   const available=ix>=api.yearOf(side)*6+1;
   assert.equal(!modeLock(b,side),available,'正式进度 '+label(k)+' 检查支线 '+label(side));
   assert.equal(modeOwner(b,side),api.taleOwner(side))
  }
  for(const locked of [21,24,25,31,32])assert(modeLock(b,locked));
  if(ix>0)assert(!muster(19,[0,1,2,6],b));
  const team=teamFor(k,b,0);
  if([0,13,17].includes(k))api.processGood(b,({0:'琉璃',13:'珍珠',17:'沉香'})[k],'sell');
  if(ix>0&&![4,12].includes(k))outfit(k,b,team);
  let win=false;
  for(let n=0;n<24&&!win;n++){
   const g=fight(k,b,team,80007+76121*variant+43217*k+n*103,n%2);
   attempts++;
   win=g.result.win;
   assert.equal(modeNext(b),win?(modeRoute[ix+1]??null):slot,'正式通关 '+label(k));
   assert(api.funds(b)>=0);assert(!b.vault.free);
  }
  assert(win,'正式关卡未通过 '+label(k));
  assert(modePassed(b,k));assert(!modeLock(b,k));
 }
 assert.equal(api.xp(b),30);assert(b.storyFinal);assert(modeNext(b)===null);
 assert.equal(modeLock(b,31),'先过井边夺簿并辨声');
 b.harbor.voice='帘';assert.equal(modeLock(b,31),'');assert(modeLock(b,32));
 // 主线结束再补个人线，验证主动挑战的上章、续战锁阵、辨声和结案仍受正式条件约束。
 if(!variant){
  const finishSide=k=>{
   const team=teamFor(k,b,0),owner=modeOwner(b,k);assert(team.includes(owner));
   assert(!muster(k,team.filter(id=>owner!==id),b));
   if(k===25){
    assert.deepEqual(modeCrossing(b,25).party,team);
    assert(!muster(k,[...team].reverse(),b))
   }
   for(let j=0;j<24;j++)if(fight(k,b,team,119+k*83+311*j,0).result.win)return;
   assert.fail('补玩个人篇未胜 '+label(k))
  };
  finishSide(22);assert(!modeLock(b,24));assert(modeLock(b,25));
  finishSide(24);assert(!modeLock(b,25));finishSide(25);assert(api.taleEnd(b,2));
  finishSide(31);assert(!modeLock(b,32));finishSide(32);assert(api.taleEnd(b,9));
  assert.equal(modeNext(b),null);assert.equal(api.xp(b),30);
  console.log('正式通关后可补梁穗 3 场和阿绡 2 场，锁阵、主角及个人结局均生效。')
 }
 console.log('正式零文开局，'+(variant?'乙乙':'甲甲')+' 线 32 场依序完成，含重试共 '+attempts+' 场。')
}

