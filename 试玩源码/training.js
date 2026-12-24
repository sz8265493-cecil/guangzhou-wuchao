// 同舟人物的进修按人物身份入册，开战时存入本关快照。
const SECOND_STUDY=[
 ['挡潮','代受且未失血时，原目标可免费走一步。'],
 ['留底','两格内可见的同伴交付任务物后，沈砚可免费走一步。'],
 ['带路','识路后可让一名相邻同伴免费走一步。'],
 ['泊岸','交付任务物后可免费走至多两步。'],
 ['接船','调度后，被调度者可免费把所携任务物递给相邻空手同伴。'],
 ['守拙','应变获得的护可改给两格内可见的同伴，该同伴可再走一步。'],
 ['听息','可花 2 点扶起两格内可见的同伴，恢复至 3 血。'],
 ['铺板','行动开始时可将一格相邻泥地视作平地，至本轮结束。'],
 ['扶灯','每轮首次获得护时，可为相邻一名同伴加 1 护。']
];
const studyOf=(i,branch)=>branch?SECOND_STUDY[i]:TRAITS[i].slice(3,5);
const studyReady=(g,h)=>!!h?.hp&&!!h.branch&&g.level>=7&&h.last!==g.round&&h.times<(g.level>=10?2:1);
// 人物序号在旧九人之后追加，旧档不送额外钱和货物。
ROSTER.push(['阿绡','听潮人',7,2,2,2]);
TRAITS.push(['258X','听潮','每轮一次，花 1 点为两格内可见的自己或同伴解除失衡、加 1 护。','回声','听潮还可为受术者恢复 2 血。']);
SECOND_STUDY.push(['引潮','听潮后，受术者可免费走一步。']);
const studySet=b=>{
 const a=b.study??=[];for(let i=0;i<ROSTER.length;i++)if(a[i]!==1)a[i]=0;
 return a
};
function addWeaver(b){
 b.bags[9]??={slots:{武:'',副:'',防:'',物:'',囊:'',备:''},...(b.vault?{}:{owns:[],stock:{}})};
 studySet(b);return b
}
const oldBook=initBook,oldHydrate=hydrate,oldAway=awayReason;
initBook=()=>addWeaver(oldBook());
hydrate=b=>addWeaver(oldHydrate(b));
awayReason=function(k,i,b){
 if(i===9&&!b.vault?.free&&(k===30||k===29||!b.harbor?.[30]))return k===30?'留在井边':'完成「井边夺簿」后入队';
 return oldAway(k,i,b)
};
const studyLocked=(b,i)=>!b.vault?.free&&!!b.sealedStudy?.[i];
const studyAllowed=(b,i,c)=>[0,1].includes(c)&&!!ROSTER[i]&&(!studyLocked(b,i)||studySet(b)[i]===c);
const RATIONS={
 索:['摆渡纤索',200,'全队两次。携物时可免费牵渡至多两格，同轮一次。'],
 药:['随队药箱',200,'全队两次。医者扶起同伴时额外恢复 2 血，或行动中为相邻伤员或自己恢复 3 血。'],
 笠:['藤编斗笠',200,'全队三次。一次伤害将造成至少 2 点失血时自动挡 1 点。']
};
const canSupply=k=>k!==4&&k!==12&&!sideKey(k);
function enroll(b,k,team,choices,pack=''){
 if(!muster(k,team,b)||!team.every(i=>studyAllowed(b,i,choices[i])))return false;
 if(pack&&(!b.vault||!canSupply(k)||!RATIONS[pack]))return false;
 if(pack&&!b.vault.free&&!pay(b,RATIONS[pack][1]))return false;
 if(b.vault?.free)restockLab(b);
 if(pack)note(b,'本场租用 '+RATIONS[pack][0]+'　'+(b.vault.free?'测试模式免费':'−'+money(RATIONS[pack][1])));
 b.departure=pack?{k,pack}:null;
 for(const i of team){
  studySet(b)[i]=choices[i];
  if(teamLevel(b)>=7&&k!==12&&!b.vault?.free)(b.sealedStudy??={})[i]=true
 }
 return true
}
const studyLoad=loadout;
loadout=function(g,b){
 studyLoad(g,b);for(const h of g.crew)h.branch=studySet(b)[h.hid]===1?1:0;
 g.prompts=[];g.studyLog=[];g.planks=[];g.routeOpen=false;
 if(b.departure?.k===g.k){
  g.pack=b.departure.pack;g.left=g.pack==='笠'?3:2;
  b.departure=null
 }
};
function studyUsed(g,h){
 h.times++;h.last=g.round;
 const name=studyOf(h.hid,h.branch)[0];
 (g.studyLog??=[]).push([h.hid,name,g.round]);log(g,h.name+' · '+name)
}
talent=studyUsed;
function stepChoices(g,h,n=1){
 return [...paths(g,h,n)].filter(([c,path])=>path.length&&!at(g,c)).map(([c])=>({who:h.id,to:c,label:h.name+' → '+c}))
}
function studyTrigger(g,h,options){
 if(g.result||!studyReady(g,h)||!options.length)return;
 const q=g.prompts??=[];
 if(!q.some(x=>x.by===h.id))q.push({by:h.id,name:SECOND_STUDY[h.hid][0],options})
}
function studyReply(g,n){
 const q=g.prompts?.[0];if(!q||!Number.isInteger(n)||n< -1||n>=q.options.length)return false;
 const h=g.crew[q.by],o=q.options[n];
 if(n===-1||!studyReady(g,h)||g.result){g.prompts.shift();return true}
 const p=g.crew[o.who];if(!p?.hp)return false;
 if(o.to&&!stepChoices(g,p,q.name==='泊岸'?2:1).some(x=>x.to===o.to))return false;
 if(o.give!=null){
  const r=g.crew[o.give];if(!r?.hp||r.cargo||!p.cargo||dist(p.c,r.c)!==1)return false;
  r.cargo=p.cargo;p.cargo=''
 }
 g.prompts.shift();
 if(o.guard){if(o.transfer)h.g--;watchLight(g,()=>addGuard(p))}
 if(o.to){p.c=o.to;if(actor(g)===p)g.moved=true}
 studyUsed(g,h);log(g,o.label);
 // 同一次交付可先后触发泊岸和留底。重新展开可达格，既移除被占的也加入让出的。
 for(const other of g.prompts)if(other.name==='留底')other.options=stepChoices(g,g.crew[other.by]);
 g.prompts=g.prompts.filter(x=>x.options.length);
 return true
}
function lightGift(g,h,prior){
 if(!studyReady(g,h)||h.g<=prior||h.litRound===g.round)return;
 h.litRound=g.round;
 studyTrigger(g,h,crewNear(g,h).filter(t=>t.g<2).map(t=>({who:t.id,guard:true,label:t.name+' +1 护'})))
}
function watchLight(g,f){
 const h=g.crew.find(x=>x.hid===8),before=h?.g,r=f();
 if(h)lightGift(g,h,before);return r
}
const studyCombat=attack;
attack=function(g,a,t,c=t.c){
 const recipient=a.enemy?protect(g,a,t):t,old=a.g;
 const r=studyCombat(g,a,t,c);
 if(!g.result&&a.enemy&&recipient!==t&&!r.damage&&t.hp)studyTrigger(g,recipient,stepChoices(g,t));
 if(a.hid===5&&a.g>old&&a.shift&&r.detail.includes('应变')&&studyReady(g,a)){
  const list=[];
  for(let p of crewNear(g,a,2))if(p.g<2&&visible(a.c,p.c,g.walls)){
   for(const o of [{who:p.id,label:p.name+' · 原地'},...stepChoices(g,p)])list.push({...o,transfer:true,guard:true,label:o.label+' +1 护'})
  }
  studyTrigger(g,a,list)
 }
 return r
};
const studyInteract=interact;
interact=function(g,id){
 const h=actor(g),load=h?.cargo;
 const ok=watchLight(g,()=>studyInteract(g,id));if(!ok)return ok;
 if(!g.result&&load&&!h.cargo&&!/^递[0-3]$/.test(id)){
  if(h.hid===3&&studyReady(g,h))studyTrigger(g,h,stepChoices(g,h,2));
  const clerk=g.crew.find(p=>p.hid===1&&p!==h);
  if(studyReady(g,clerk)&&dist(h.c,clerk.c)<=2&&visible(h.c,clerk.c,wallList(g)))studyTrigger(g,clerk,stepChoices(g,clerk))
 }
 return ok
};
const studyUseGear=useGear;
useGear=function(g,id,b){return watchLight(g,()=>studyUseGear(g,id,b))};
const roadCell=(g,c)=>Object.entries(g.obj).some(([d,name])=>/林|榕|桥|渡|栈|岸|泊|船|埠|港|棚/.test(name)&&dist(c,d)<=1);
const openStudy=skillOptions,runSkill=skill;
skillOptions=function(g){
 const a=openStudy(g),p=actor(g);
 if(!p||!p.hp||g.phase!=='hero'||g.ap<=0||g.b)return a;
 if(p.hid===9&&p.listen!==g.round)for(const h of [p,...crewNear(g,p,g.level>=3?3:2)]){
  if(visible(h.c,p.c,wallList(g))&&(h.off||h.g<2||canLearn(g,p)&&h.hp<h.max||studyReady(g,p)&&stepChoices(g,h).length))
   a.push({id:'tide'+h.id,label:'听潮 · '+h.name,cost:1,h})
 }
 if(studyReady(g,p)&&p.hid===7&&g.ap===g.startAP&&!g.committed&&!g.moved){
  for(const c of g.mud)if(dist(p.c,c)===1)a.push({id:'board'+c,label:'铺板 · '+c,cost:0,c,study:1})
 }
 if(studyReady(g,p)&&p.hid===6)for(const h of g.crew)if(!h.hp&&dist(h.c,p.c)===2&&visible(p.c,h.c,g.walls))a.push({id:'revive'+h.id,label:'听息 · 扶起'+h.name,cost:2,h,study:1});
 if(g.left>0&&g.pack==='索'&&g.towed!==g.round&&p.cargo)for(const x of stepChoices(g,p,2))a.push({id:'tow'+x.to,label:'纤索 · '+x.to,cost:0,c:x.to,pack:1});
 if(g.left>0&&g.pack==='药')for(const x of [p,...crewNear(g,p)])if(x.hp<x.max)a.push({id:'cure'+x.id,label:'药箱 · '+x.name,cost:0,h:x,pack:1});
 return a
};
function medBoost(g,h){
 if(g.pack==='药'&&g.left>0){g.left--;h.hp=Math.min(h.max,h.hp+2);log(g,'随队药箱 · 额外恢复 2 血')}
}
skill=function(g,id){
 const p=actor(g),o=skillOptions(g).find(x=>x.id===id);
 if(!o||o.cost>g.ap)return false;
 if(id.startsWith('tide')){
  p.listen=g.round;g.ap--;g.committed=true;
  const h=o.h;h.off=false;watchLight(g,()=>addGuard(h));log(g,'阿绡 · '+o.label);
  if(canLearn(g,p)&&h.hp<h.max){h.hp=Math.min(h.max,h.hp+2);studyUsed(g,p)}
  else if(studyReady(g,p))studyTrigger(g,p,stepChoices(g,h));
  return true
 }
 if(o.study||o.pack){
  if(o.study)studyUsed(g,p);else g.left--;
  if(id.startsWith('board')){(g.planks??=[]).push(o.c);g.mud=g.mud.filter(c=>c!==o.c)}
  if(id.startsWith('revive')){o.h.hp=3;medBoost(g,o.h)}
  if(id.startsWith('tow')){g.towed=g.round;p.c=o.c;g.moved=true}
  if(id.startsWith('cure'))o.h.hp=Math.min(o.h.max,o.h.hp+3);
  g.ap-=o.cost;g.committed=true;log(g,p.name+' · '+o.label);return true
 }
 const ok=runSkill(g,id);
 if(ok&&p.hid===4&&id.startsWith('walk')&&o.p?.cargo&&studyReady(g,p)){
  studyTrigger(g,p,crewNear(g,o.p).filter(x=>!x.cargo).map(x=>({who:o.p.id,give:x.id,label:o.p.name+' → '+x.name+' · '+o.p.cargo})))
 }
 return ok
};
const studyAction=action;
action=function(g,mode,c,claw){
 const p=actor(g),ok=watchLight(g,()=>studyAction(g,mode,c,claw));if(!ok)return ok;
 if(mode==='help')medBoost(g,at(g,c));
 if(mode==='move'&&p.hid===2&&isHunterStage(g.k)&&!g.b&&p.scoutRound!==g.round&&roadCell(g,c)){
  p.scoutRound=g.round;log(g,'识路 · '+c);
  if(studyReady(g,p))studyTrigger(g,p,crewNear(g,p).flatMap(x=>stepChoices(g,x)))
 }
 return ok
};
const studyHarm=harm;
harm=function(g,p,n,flat=false){
 if(p&&!p.enemy&&g.pack==='笠'&&g.left>0&&n-(flat?0:p.g)>=2){
  n--;g.left--;log(g,'藤编斗笠 · '+p.name+'减伤 1')
 }
 return studyHarm(g,p,n,flat)
};
const studyRound=endRound;
endRound=function(g){
 if(g.k===18&&g.reserve&&g.round>=(g.petitionDue||0))settlePetition(g);
 if(g.planks?.length){g.mud=[...new Set([...g.mud,...g.planks])];g.planks=[]}
 return studyRound(g)
};

// 先手递状本轮受压，后手递状必须等到下轮。敌人已清空也算守住。
function canLoosen(g){
 const e=g.foes.find(x=>x.type==='鳄');
 return !g.knot||g.round>=4||e&&e.hp<=e.max-3
}
function atPetition(g){
 const near=x=>x.hp>0&&dist(x.c,'B6')<=1;
 return {def:g.crew.filter(near).reduce((n,p)=>n+1+p.g,0),opp:g.foes.filter(near).length}
}
function settlePetition(g){
 if(g.k!==18||g.result||!has(g,'递状')||g.petitionHeld)return;
 const {def,opp}=atPetition(g);
 log(g,'守状 '+def+' · 争夺 '+opp);
 if(def>opp){
  g.petitionHeld=true;checkScene(g)
 }else{
  g.done=g.done.filter(x=>x!=='递状');log(g,'守力不足，状纸落地，须重新递状')
 }
}
const beforeWave=startEnemy,afterWave=next;
startEnemy=function(g){
 const started=beforeWave(g);
 if(!started)settlePetition(g);
 return started||!!g.result
};
next=function(g){
 // 交替制每次只取出一个敌人，不能把第一个敌人行动完当成敌方全员行动完。
 if(g.k===18&&has(g,'递状')){
  if(g.reserve){
   if(!g.reserve.some(id=>g.foes.some(e=>e.id===id&&e.hp))&&g.round>=(g.petitionDue||0)&&!g.fighting.length)settlePetition(g)
  }else if(g.phase==='enemy'&&!g.fighting.length)settlePetition(g)
 }
 if(!g.result)return afterWave(g)
};
