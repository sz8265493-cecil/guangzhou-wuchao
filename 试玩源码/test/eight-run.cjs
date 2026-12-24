// 由当前游戏引擎实际结算。运行 node test/eight-run.cjs [轮数]，每轮各走两套分支。
// 全程计价、携带失败存档重试。只在听证提交与已获基本胜条件下执行界面允许的提前结案。
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),hash=require('node:crypto').createHash;
process.chdir(path.dirname(__dirname));
const count=Number(process.argv[2]||12),maxTries=12;
assert(Number.isInteger(count)&&count>0);
let seed,draws;
const rng={getRandomValues(a){draws++;let n=seed=(seed+0x6D2B79F5)|0;n=Math.imul(n^n>>>15,n|1);n^=n+Math.imul(n^n>>>7,n|61);a[0]=n^n>>>14;return a}};
const code=require('./current.cjs');
// 复用早期玩家的决策函数，但行动列表和路径均来自当前引擎。
const play=fs.readFileSync('test/play.cjs','utf8');
// 识路可能让首步为零费。路径回溯按起点位置判断，不能拿累计费用判断是否已移动。
const policy=play.slice(play.indexOf('function propose('),play.indexOf('function tryCase('))
 .replace('n?first.get(x):cell','x===p.c?cell:first.get(x)')
 .replace('ap:n?2:s.ap','ap:x===p.c?s.ap:2')
 .replace('{...p,c:x}', '{...p,c:x,...(x===p.c?{}:{bridgeStep:false,scoutRound:s.round})}');
const names='interactions,sideKey,jobsPlus,pendingPoints,near,ground,label,moves,allCells,tideBoss,bestMethod,CASES,newGame,initBook,prepareVault,actor,at,action,dist,skillOptions,interact,plan,next,enemyStep,endRound,finish,has,useGear,ready,stampResults,takeSign,teamLevel,SHOP,wear,spare,supply,funds,processGood,purchase,chooseCrew,taleOwner,tales,taleEnd,ROSTER,activeCrew,allowedCrew,muster,enroll,studySet,studyReply,mainPath,ROUTE,xp,cleared,canHit,propose,chapterLock,watchChoices,decideWatch,decideVisit,visitReady,forkOf,YEARS';
const api=new Function('crypto',code+'\n'+policy+'\nreturn {'+names+'}')(rng);
const {CASES,newGame,initBook,prepareVault,actor,at,action,dist,skillOptions,interact,interactions,plan,next,enemyStep,endRound,finish,has,useGear,ready,stampResults,takeSign,teamLevel,SHOP,wear,spare,supply,funds,processGood,purchase,taleOwner,ROSTER,activeCrew,allowedCrew,muster,enroll,studySet,mainPath,ROUTE,xp,canHit,near,allCells,moves,ground,propose}=api;
assert.deepEqual(activeCrew,[0,1,2,4,5,6,8,9]);assert.equal(mainPath.length,30);
function run(k,b,variant=0,debug=false){
 let g=newGame(k,b),cli=[],label=CASES[k].title;
 function step(){
  if(g.prompts?.length){assert(api.studyReply(g,-1));return}
  if(g.phase==='plan'){plan(g);return}
  if(g.phase==='enemy'){if(!g.fighting.length)next(g);else{let n=g.fighting.length;enemyStep(g);assert.equal(g.fighting.length,n-1)}return}
  if(g.phase==='end'){endRound(g);return}
  const p=actor(g),i=p.id,r=g.round,d=x=>has(g,x),foes=g.foes.filter(x=>x.hp).sort((x,y)=>Number(y.type==='鲛')-Number(x.type==='鲛')||dist(x.c,p.c)-dist(y.c,p.c));
  if(!g.ap){next(g);return}
  const opts=interactions(g).filter(x=>x.cost<=g.ap&&!x.id.startsWith('递'));
  const hit=()=>{if(g.ap<2)return;if(k===25&&!variant&&!d('E5')&&g.foes[0].hp<=5)return;for(const e of foes)for(const c of allCells(e))if(canHit(g,p,e,c)){cli.push('击'+c);assert(action(g,'attack',c));return true}};
  let c,rad=1,skip=false;
  switch(k){
  case 46:case 47:{
   const gate=k===46?'D2':'E3',child=k===46?'落水的孩子':'老妇之孙';
   if(!d(gate)&&i%2===0)c=gate;
   else if(p.cargo)c='B5';
   else if(g.items[child])c=g.items[child];
   break
  }
  case 48:c=p.cargo?'B5':g.items.白枝||(i%2?['E5','F3']:['F3','E5']).find(q=>!d(q));if(['E5','F3'].includes(c))rad=0;break;
  case 19:if(i===0&&!g.installed){c=p.cargo?'D2':g.items.备用尺;rad=p.cargo?1:0}
    else if(i===1)c='B6';else if(i===2){c='D2';rad=0}break;
  case 20:c=['C3','F3','D2','D5'][i];break;

  case 21:if(i<2){let j=i?'E5':'E1';c=p.cargo||d(j)?j:'C3';if(c==='C3')rad=0}else skip=true;break;
  case 22:if(i===3)c=!p.cargo?'C3':!variant&&!d('割痕')?'E5':'B6';else if(i===0&&variant)c='C1';else skip=true;break;
  case 23:if(variant)c=i===3?(p.cargo?'A4':'D5'):null;else c=['C3','F3','D2','D2'][i];break;
  case 24:case 25:if(k===25&&p.hid===2&&!d('E5'))c=d('D2')?'E5':'D2';break;
  case 26:c=['D2','F5',g.obj.G2?'G2':'F6','B6'][i];if(i===3)rad=0;break;
  case 27:if(i===1||i===3){c=p.cargo?(i===1?'D2':'F2'):'B6';if(p.cargo&&(r<3||!d(variant?'F2':'D2')&&c!==(variant?'F2':'D2')))skip=true}else skip=true;break;
  case 28:c=['D2','B6','G2','F5'][i];rad=0;break;
  case 29:{
   const n=i===0?'殓布单':i===3?'船工':null;
   const onboard=dist(p.c,'B7')<=1;
   const take=opts.find(x=>x.id===p.cargo)||opts.find(x=>x.id==='登船');
   if(take){assert(interact(g,take.id));return}
   c=!variant&&n&&!p.cargo&&g.items[n]&&r<=2?g.items[n]:'B7';
   if(onboard&&c==='B7'){if(hit())return;next(g);return}
   break
  }
  case 30:case 31:{
   const a={30:['救生簿','生还者','B3'],31:['白绡','帆匠','B6']}[k];
   if(i===0||i===3){let n=a[Number(i===3)];c=p.cargo?(n==='白绡'?'D2':a[2]):g.items[n]}else if(k===31&&i===2&&d('白绡'))c='E4';else skip=true;break
  }
  case 32:{let group=i%2?['C5','F5']:['C2','F2'];c=group.find(q=>!d(q)&&g.callers[q]!==i)||'B3';break}
  }
  let op=opts.find(x=>!(k===31&&i===2&&x.id!=='E4')&&x.c===c&&!skip&&!(k===32&&x.id===(variant?'剪':'留')));
  if(op&&k===25&&variant&&op.id==='E5'&&g.foes[0].hp)op=null;
  if(op&&k===26&&variant&&op.id==='B6'&&r<5)op=null;
  if(op&&k===28&&op.id!=='D2'&&op.id!==(variant?'F5':'G2'))op=null;
  if(op){cli.push(op.id);assert(interact(g,op.id));return}
  if(!c||dist(p.c,c)<=rad||at(g,c)?.enemy){if(hit())return}
  if(!c)c=foes[0]?.c;
  if(c&&dist(p.c,c)>rad){
   let distances={[c]:0},queue=[c];
   for(const q of queue)for(const v of near[q])if(ground(g,v)&&distances[v]==null&&!at(g,v)?.enemy){distances[v]=distances[q]+1;queue.push(v)}
   const score=x=>distances[x]??dist(c,x)+5;
   let m=Object.entries(moves(g)).sort(([x,u],[y,v])=>score(x)-score(y)||u.cost-v.cost).find(([x])=>score(x)<score(p.c));
   if(m){cli.push(m[0]);assert(action(g,'move',m[0]));return}
  }
  if(hit())return;next(g)
 }
 for(let stepNum=0;stepNum<500&&!g.result;stepNum++){
  step();
  let cells=g.crew.map(x=>x.c).concat(g.foes.filter(x=>x.hp).flatMap(allCells));
  assert.equal(new Set(cells).size,cells.length,label+' overlap '+cells);

 }
 if(debug)console.log(g.done,g.result,cli.join(' '));
 assert(g.result,label+' stalled');return g
}
function slide(b){
 const g=newGame(4,b);
 for(let step=0;!g.result&&step<180;step++){
  if(g.phase==='plan'){plan(g);continue}
  if(g.phase==='end'){endRound(g);continue}
  const p=actor(g),home='B5',up=p.id<2,post=up?'D3':'D7',name=up?'甲棚':'乙棚';
  const available=api.interactions(g).filter(o=>o.cost<=g.ap);
  const todo=['交棚','取'+name,'解'+post].find(id=>available.some(o=>o.id===id));
  if(todo){assert(interact(g,todo));if(!g.ap)next(g);continue}
  const dest=p.cargo?home:g.items[name]||post;
  const move=Object.keys(api.moves(g)).filter(c=>dist(c,dest)<dist(p.c,dest)).sort((a,b)=>dist(a,dest)-dist(b,dest))[0];
  if(move){assert(action(g,'move',move));if(!g.ap)next(g)}else next(g)
 }
 assert(g.result);return g
}
function assault(s){
 const p=actor(s),boss=api.tideBoss(s);
 const enemies=s.foes.filter(e=>e.hp).sort((a,b)=>(s.round===5||boss.hp<4?-1:1)*(Number(a.boss)-Number(b.boss)));
 for(const e of enemies)for(const c of api.allCells(e))if(api.bestMethod(s,p,e,c))return c;
 const gap=c=>Math.min(...api.allCells(boss).map(t=>dist(c,t)));
 return Object.keys(api.moves(s)).filter(c=>gap(c)<gap(p.c)).sort((a,b)=>gap(a)-gap(b)||Number(a[1]==='5')-Number(b[1]==='5'))[0]||'end'
}
function fresh(g){
 const p=actor(g),j=api.jobsPlus[g.k],todo=api.pendingPoints(g);
 const a=api.interactions(g).find(o=>o.cost<=g.ap&&todo.includes(o.id));if(a)return 'do:'+a.id;
 const target=j.mode==='守点'||j.mode==='同轮'?j.points[p.id%2]:todo[0];
 const enemies=g.foes.filter(e=>e.hp).sort((a,b)=>Number(b.type==='教')-Number(a.type==='教')||dist(p.c,a.c)-dist(p.c,b.c));
 const hit=enemies.find(e=>api.bestMethod(g,p,e,e.c));
 const goal=target||enemies[0]?.c;
 if(hit&&(hit.type==='教'||!target||p.id>1||dist(p.c,target)<=1||g.round>1))return hit.c;
 if(goal&&dist(p.c,goal)>1){
  const options=Object.keys(api.moves(g)).filter(c=>dist(c,goal)<dist(p.c,goal));
  options.sort((a,b)=>dist(a,goal)-dist(b,goal));if(options.length)return options[0];
 }
 return hit?.c||'end'
}
function battle(k,b,usage){
 const s=newGame(k,b);
 let steps=0;
 while(!s.result){
  assert(++steps<350,'loop '+k+' '+s.phase);
  if(s.prompts?.length){assert(api.studyReply(s,-1));continue}
  // 与 voyage.js 的 seal 同条件，先以正式签数办理事务才准提交。
  if(s.phase==='court'){assert.equal(k,12);assert(takeSign(s,1));takeSign(s,3);assert(s.done.length);finish(s,true,'听证已结');continue}
  if(s.phase==='plan'){plan(s);continue}
  if(s.phase==='enemy'){if(s.fighting.length)enemyStep(s);else next(s);continue}
  if(s.phase==='end'){endRound(s);continue}
  const p=actor(s);let cmd;
  const wounded=s.crew.find(x=>!x.hp&&dist(p.c,x.c)===1);
  if(p.hid===6&&s.ap>=2&&wounded)cmd='skill:lift'+wounded.id;
  if(!cmd&&p.hid===6){const o=skillOptions(s).find(x=>x.id.startsWith('heal')&&x.cost<=s.ap);if(o)cmd='skill:'+o.id}
  if(!cmd&&p.cargo&&s.ap<=2&&ready(s,'绳',b))cmd='use:绳';
  if(!cmd&&ready(s,'纸',b))cmd='use:纸';
  if(!cmd&&k>=13)for(let id of ['灯','盾','衣'])if(ready(s,id,b)){cmd='use:'+id;break}
  cmd??=s.tower?assault(s):k>=33?fresh(s):propose(s,b);
  if(at(s,cmd)?.enemy&&at(s,cmd).race!=='人'&&ready(s,'桃',b))cmd='use:桃';
  let [act,arg]=cmd.split(':'),ok=true;
  if(act==='do')ok=interact(s,arg);
  else if(act==='use'){ok=useGear(s,arg,b);usage.push(arg)}
  else if(act==='skill'||act==='help')ok=action(s,act,arg);
  else if(act==='settle'){assert(s.phase==='hero'&&(s.basic||k===1&&has(s,'名')));finish(s,true,(s.basic||'抄得人名')+' · 基本胜')}
  else if(act==='end')next(s);
  else ok=action(s,at(s,act)?.enemy?'attack':'move',act);
  assert(ok,'Bad command '+cmd+' '+k);
  if(s.phase==='hero'&&s.ap===0&&!s.prompts?.length)next(s)
 }
 return s
}
function pick(k,b,v){
 if(k===25){assert(b.crossing);return [...b.crossing.party]}
 const fixed={
  19:v?[0,8,2,6]:[0,1,8,6],
  20:v?[0,5,2,6]:[0,1,5,6],
  21:[0,1,2,6],22:[0,1,6,2],24:[0,1,2,6],
  26:[0,4,2,6],27:[0,1,6,2],
  31:[0,1,9,2],32:[0,6,9,2]
 };
 const order=fixed[k]||([5,7,11,15,18,29,30].includes(k)?[0,1,6,2]:v?[0,1,2,4]:[0,1,2,6]);
 const team=[...new Set([...order,...activeCrew])].filter(i=>activeCrew.includes(i)&&allowedCrew(k,i,b)).slice(0,4);
 const owner=taleOwner(k);if(owner>=0&&!team.includes(owner))team[1]=owner;
 return team
}
function expedition(j){
 const v=j%2,w=v^(Math.floor(j/2)%2),b=prepareVault(initBook(),false),rows=[];
 const route=[29,0,1,19,33,2,3,20,34,5+v,44,35,45,7+w,22,23,36,9,10,24,25,37,4,27,38,13,30,31,32,11,26,39,12,28,40,41,14,15,16,42,43,17,18];
 const help=Math.floor(j/4)%2===0;
 if(help)route.splice(route.indexOf(36)+1,0,21);
 const path=route.filter(k=>!api.sideKey(k)||k===29);
 assert.equal(path.length,32);path.slice(1).forEach((k,i)=>assert(ROUTE[path[i]].includes(k)));
 const season={44:[0,35],36:[1,9],38:[2,13],30:[3,11],12:[4,40],41:[5,14]};
 let error=null,stage=null;
 try{
 for(const k of [21,24,25,31,32])assert(api.chapterLock(b,k),'新档不该开放 '+k);
 for(const k of route){
  stage=k;
  if(k===24){assert(b.harbor?.[22]);b.huntRoad={friend:0,way:v?'林':'桥'}}
  if(k===25){assert(b.crossing);assert(b.harbor[24])}
  if(k===31){assert(b.harbor[30]);b.harbor.voice=v?'帘':'户'}
  if(k===32)assert(b.harbor[31]);
  assert.equal(api.chapterLock(b,k),'','关卡限制 '+api.chapterLock(b,k));
  const team=pick(k,b,v);
  assert(team.every(i=>activeCrew.includes(i)&&allowedCrew(k,i,b)));
  const lead=taleOwner(k);
  if(lead>=0){
   assert(team.includes(lead));
   assert(!muster(k,team.filter(i=>i!==lead),b),'移除主角后应禁止出战');
  }
  for(const i of [3,7])assert(!allowedCrew(k,i,b),'已退出名册的角色被允许出战 '+i);
  if(k===29||k===0||k===30)assert(!allowedCrew(k,8,b));
  if(!b.harbor?.[30])assert(!allowedCrew(k,9,b));
  if(k===25)assert(!muster(k,[...team].reverse(),b),'虎战下半场不得换位');
  assert(muster(k,team,b),'出战不合法 '+k+' '+team);
  let before=funds(b),buy=[],usage=[],attempts=[],g;
  function stock(id){if(!purchase(b,id))return false;buy.push(id);return true}
  function fit(i,id,slot){
   if(!team.includes(i)||Object.values(b.bags[i].slots).includes(id))return;
   if(spare(b,id)||stock(id))assert(wear(b,i,id,-1,slot),'装备失败 '+id+i)
  }
  if(!api.sideKey(k)&&k!==30&&k!==12){
   if([0,13,17].includes(k))assert(processGood(b,({0:'琉璃',13:'珍珠',17:'沉香'})[k],'sell'));
   if(k===0){fit(0,'衬');fit(2,'锋')}
   if(k===2)fit(1,'衬');
   if(k===13)fit(2,'桃');
   if(k===14)for(const i of team)fit(i,'衬');
   if(k===17)for(const i of team)fit(i,'锋');
   while(supply(b,'鞋')<3&&stock('鞋')){}
  }
  const cost=buy.reduce((n,x)=>n+SHOP[x][2]*100,0),start=funds(b);
  assert.equal(start,before-cost+({0:600,13:300,17:400}[k]||0));
  do{
   draws=0;const initial=seed=80007+j*76121+k*43217+attempts.length*103;
   assert(enroll(b,k,team,studySet(b)));b.party=[...team];
   const variant=[22,23,25,26,27,28,32].includes(k)?v:attempts.length%2;
   g=(api.sideKey(k)||k===30)?run(k,b,variant,!!process.env.TRACE):k===4?slide(b):battle(k,b,usage);
   assert.deepEqual(g.crew.map(h=>h.hid),team);
   const opening=funds(b);
   const record={done:[...g.done],basic:g.basic,draws};
   stampResults(g,b);assert(g.result.paid);assert(funds(b)>=0&&!b.vault.free);
   attempts.push({seed:initial,...record,round:g.round,win:g.result.win,result:g.result.why,falls:g.crew.filter(h=>h.fell).length,cashChange:funds(b)-opening});
   if(process.env.TRACE)console.log(k,team,attempts.at(-1));
  }while(!g.result.win&&attempts.length<maxTries);
  const end=funds(b),win=g.result.win;
  rows.push({k,label:api.label(k),level:teamLevel(b),xp:xp(b),title:CASES[k].title,team,win,attempts,before,sales:start+cost-before,buy,cost,reward:end-start,end,kit:g.crew.map(h=>Object.values(h.kit).join('')),used:usage});
  if(!win)break;
  if(k===22)assert(b.harbor[22]&&b.personal[2].rope===b.harbor[22]);
  if(k===24)assert.deepEqual(b.crossing.party,team);
  if(k===25)assert(api.taleEnd(b,2));
  const key=api.forkOf(k);
  if(api.watchChoices[key]){
   assert(api.decideWatch(b,k,v));assert(!api.decideWatch(b,k,1-v),'不可重复领奖');
  }
  if(api.visitReady(b)&&b.encounter.choice==null){assert(api.decideVisit(b,help?0:1));assert(!api.decideVisit(b,help?1:0))}
  if(k===21)assert(b.harbor[21]&&b.encounter.choice===0);
  if(season[k]){
   const [i,to]=season[k];(b.stays??={})[i]={buff:'护',to};
  }
 }
 }catch(e){error={stage,message:e.message,stack:e.stack};console.error('第',stage,'章',e.stack)}
 const personal=Object.fromEntries(activeCrew.filter(i=>api.taleEnd(b,i)).map(i=>[i,{name:ROSTER[i][0],branch:b.personal[i].end,title:api.taleEnd(b,i)[1]}]));
 const complete=!error&&rows.length===route.length&&rows.every(r=>r.win)&&xp(b)===30&&teamLevel(b)===10&&Object.keys(personal).length===8&&!!b.storyFinal&&Object.keys(b.watch||{}).length===Object.keys(api.watchChoices).length&&b.encounter?.choice===(help?0:1)&&(!help||!!b.harbor[21]);
 return {j,route:(v?'乙':'甲')+(w?'乙':'甲'),watch:b.watch,visitor:b.encounter,complete,error,personal,hunt:b.huntRoad,rope:b.harbor?.[22],voice:b.harbor?.voice,epilogue:b.storyFinal,level:teamLevel(b),xp:xp(b),cash:funds(b),rows}
}
const results=[];
for(let j=0;j<count*2;j++){
 const x=expedition(j);results.push(x);
 if(!x.complete||process.env.TRACE)console.log(j,x.complete,x.rows.length,x.rows.at(-1)?.title,x.xp,x.level,x.epilogue,Object.values(x.personal).map(v=>v.title).join('/'),x.rows.filter(a=>a.attempts.length>1).map(a=>a.k+'='+a.attempts.filter(t=>!t.win).length).join(' '));
}
const digest=str=>hash('sha256').update(str).digest('hex');
fs.writeFileSync('test/eight-run.json',JSON.stringify({engine:digest(code),policy:digest(policy),runner:digest(fs.readFileSync(__filename)),maxTries,results},null,1)+'\n');

const cleared=results.filter(x=>x.complete),rows=results.flatMap(x=>x.rows),attempts=rows.flatMap(r=>r.attempts);
const sum=a=>a.reduce((s,v)=>s+v,0);
const tally=(a,key)=>a.reduce((t,r)=>((t[key(r)]=(t[key(r)]||0)+1),t),{});
const losses=r=>r.attempts.filter(t=>!t.win).length;
const branchCounts=i=>[0,1].map(n=>results.filter(r=>r.personal[i]?.branch===n).length);
const split=Object.entries(tally(cleared,r=>r.route)).map(([q,n])=>q+' '+n+' 次').join('、');
const covered=sum(activeCrew.map(i=>branchCounts(i).filter(n=>n>0).length));
const visitorStories=tally(results.filter(x=>x.visitor),x=>x.visitor.story);
const storyCount=Object.keys(api.watchChoices).length;
const watchCovered=sum(Object.keys(api.watchChoices).map(k=>new Set(results.flatMap(r=>r.watch?.[k]!=null?[r.watch[k]]:[])).size));
const cash=cleared.map(x=>x.cash);
const strongest=rows.filter(q=>!q.attempts[0].win);
const summary=[
 '# 八人版五年战役 · 自动对局记录','',
 '在游戏目录运行 `node test/eight-run.cjs '+count+'`。报告按完整计价存档逐关生成，原始的组队编号、关卡动作结果、失败记录、掷骰与抽牌随机数调用次数见 [对局明细](eight-run.json)。','',
 '## 通过情况','',
 '- 完整结案 '+cleared.length+' / '+results.length+' 次。每次须通过序章、五年各六个主线节点、八人共 11 个个人章节，再完成破城后的护民战。每轮共 43 场，另有接受文榫委托的存档增加 1 场，其中开港听证按签数办理事务。完成时要求 30 点历练、10 级、八条个人线和全部归港抉择均有结论。',
 '- 端溪与新会分路的完成次数为 '+(split||'零')+'。',
 '- 合计尝试 '+attempts.length+' 场，失败 '+attempts.filter(a=>!a.win).length+' 场。首次未过 '+strongest.length+' / '+rows.length+' 场。'+results.filter(x=>x.complete&&!x.rows.some(losses)).length+' 次战役全程首过。每关最多 '+maxTries+' 次尝试，失败照常结算并沿用同一存档。',
 '- 个人结局覆盖 '+covered+' / 16 种。归港选项覆盖 '+watchCovered+' / '+(2*storyCount)+' 种。船匠来访实际抽到 '+Object.keys(visitorStories).length+' 种故事，其中 '+rows.filter(q=>q.k===21&&q.win).length+' 次完成石渡验缝，另有 '+cleared.filter(x=>x.visitor?.choice===1).length+' 次替他捎口信。',
 ...(cash.length?['- 完成存档剩余 '+Math.min(...cash)+' 至 '+Math.max(...cash)+' 文。该策略使用固定采购顺序，不能据此判断普通玩家的消费和难度。']:[]),
 '','## 个人线与分支','',
 '|角色|第一种结局|次数|第二种结局|次数|','|---|---|---:|---|---:|',
 ...activeCrew.map(i=>{const [a,b]=api.tales[i].ends,[u,v]=branchCounts(i);return '|'+[ROSTER[i][0],a[1],u,b[1],v].join('|')+'|'}),
 '',
 '梁穗先查断缆，再入蒲涧，最后去旧榕回应父亲。检查 22、24、25 的前置状态、必选主角与上下场阵容次序。阿绡在井边夺簿前不可出战，辨声后持原存档继续帆铺与庙井。各结局按首次达成的实际结果统计，策略偏好不作为结局判定。',
 '','## 护民结果','',
 ...Object.entries(tally(cleared,x=>x.epilogue)).map(([name,n])=>'- '+name+'　'+n+' 次'),
 '','## 首次未过或发生重试的关卡','',
 '|场景编号|名称|进入次数|首次未过|总失败|单次最多失败|','|---:|---|---:|---:|---:|---:|',
 ...[...new Set(strongest.map(x=>x.k))].map(k=>rows.filter(r=>r.k===k)).sort((a,b)=>sum(b.map(losses))-sum(a.map(losses))).map(a=>'|'+[a[0].k,a[0].title,a.length,a.filter(r=>!r.attempts[0].win).length,sum(a.map(losses)),Math.max(...a.map(losses))].join('|')+'|'),
 '','## 每次战役的实际记录','',
 '|编号|端溪与新会|已过场数|失败场数|历练|等级|个人线|钱文|护民或中止原因|','|---:|---|---:|---:|---:|---:|---:|---:|---|',
 ...results.map(x=>'|'+[x.j,x.route,x.rows.filter(r=>r.win).length,sum(x.rows.map(losses)),x.xp,x.level,Object.keys(x.personal).length,x.cash,x.complete?x.epilogue:x.error?.message||'未完成，最后场景 '+x.rows.at(-1)?.title].join('|')+'|'),
 '','## 执行范围','',
 '每关从当前八人中选合法四人，依次校验章锁、离队原因、主角、整队和进修。调用当前引擎执行移动、互动、翻牌、攻击、敌人行动和结算。主线顺序遵守航图。季间记录采用游戏界面可选的全队护持，辨声与竹哨选择同样写入存档。听证须先实际办签，提前收工须已达基本胜条件，两者使用与界面相同的结案入口。',
 '',
 '本次为单机自动对局。未验收浏览器、实体桌游、所有配装、小队人数、进修和随机委托。首轮调试时识路免费首步曾导致旧自动玩家误点雾港 C6，修正了模拟器回溯首步的方法。表内仅统计修正后的重跑，脚本异常会中止该局并单独记录。',
 '',
 '随机种子按 80007 + 战役编号 × 76121 + 场景编号 × 43217 + 本关已失败次数 × 103 生成。单场种子与源码 SHA-256 均保留在 JSON。','',
 '引擎 SHA-256 `'+digest(code)+'`',''
];
fs.writeFileSync('test/eight-run.md',summary.join('\n'));
console.log(summary.slice(6,11).join('\n'));
if(cleared.length!==results.length||covered!==16||watchCovered!==2*storyCount)process.exitCode=1;
