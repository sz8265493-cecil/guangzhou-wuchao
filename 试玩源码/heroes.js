// Stable hero ids are separate from the four board seats and the enemy atlas.
const TRAITS=[
 ['369','代受','替相邻队友承受攻击，用自己的防御骰。可在行动中开关。','守诺','代受失血且仍站立，结算后得 2 护。'],
 ['47X','静射','本次行动未移动，用弓隔至少两格攻击时重掷一枚失败骰。','照录','抄、勘、验或印更少花 1 点。'],
 ['358X','猎径','熟悉旧渡，除滑页外携物也可赶路。02、04 可隔两格递物。05 起重拾猎艺，近桥、渡口、旧榕可识路，花 2 点设伏可让小敌或单耳虎止步失衡。3 级起每战一次，翻牌后可延后一位。','巡林','设伏少花 1 点。'],
 ['2589','领舟','携物时也能花 2 点赶路三格。滑页带棚仍须逐格走。','让渡','接取后首次递给相邻队友免费。'],
 ['257X','调度','花 1 点让相邻同伴走至多两格，进泥或游魂格停步。','通事','可调度距离两格且可见的队友。'],
 ['26X','应变','开启后每击舍 1 命中，使敌失衡并为自己加 1 护。可关闭。','问字','应变后可花 1 护免费走至多两格。'],
 ['2479','救治','医者专属。花 2 点扶起相邻倒地同伴，恢复至 3 血。每轮一次，花 1 点为自己或相邻伤员回复 2 血。','复诊','扶起时再给该同伴 2 护。'],
 ['379','补板','每次推进任务，自己获得 1 护。不含接取、递物及清魂。','补缝','同时为相邻护最少的一名队友加 1 护。'],
 ['258X','四爪','花 1 点换爪，每次行动首次对鬼妖攻击前可免费换。首击人命中未伤时得 1 护。','听木','免费清除两格内可见的一枚游魂。']
];
const CLAWS=['震鳞','钩足','揭甲','护身'];
const CLAW_TEXT=['多掷一枚攻击骰，至多六枚。','有 8+ 命中时舍一枚，使敌失衡。','有 9+ 命中时改一伤穿护。','攻击前获得 1 护。'];
const isHunterStage=k=>k!==29&&k!==33&&k>=3&&k!==19;
const NODES=[0,1,2,3,6,4,4,5,5,7,7,8,9,6,10,11,12,13,14];
const levelAt=n=>1+[1,2,4,5,7,8,10,11,13].filter(x=>n>=x).length;
const cleared=(b,k)=>forkOptions(k).some(j=>!!(j===30?b.harbor?.[30]:b.records?.[j]));
const xp=b=>mainPath.filter(k=>cleared(b,k)).length;
const teamLevel=b=>b?.vault?.free?10:Math.max(b.legacyRank||1,Math.min(10,1+Math.floor(xp(b)/3)));
const stageLevel=(b,k)=>Math.max(teamLevel(b),k===18?10:curseMission(k)?1:sideKey(k)?[1,2,3,3,4,5,5,6,5,7,1,5,5,5][k-19]:Math.min(10,1+Math.floor(mainPath.indexOf(forkOf(k))/3)));
const growth=(i,l)=>[...TRAITS[i][0]].filter(c=>(c=='X'?10:+c)<=l).length;
const maxAP=(i,l)=>Math.min(6,4+growth(i,l));
const hpBonus=(i,l)=>Math.max(0,growth(i,l)-2);
const heroPic=i=>i<4?i:i+18;
const minimumTeam=k=>[2,8,14,16,21,27,28,32,33,35,39,40,42,45].includes(k)?2:1;
const activeCrew=[0,1,2,4,5,6,8,9];
const validParty=a=>Array.isArray(a)&&a.length>0&&a.length<=4&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&ROSTER[i]);
function hydrate(b){
 const d=initBook();
 if(Array.isArray(b.party))b.party=b.party.filter(i=>activeCrew.includes(i));
 if(!validParty(b.party))b.party=d.party;
 b.claw??=0;b.nodes??={};
 b.legacyRank??=levelAt(Object.keys(b.nodes).filter(x=>/^\d+$/.test(x)).length);
 if(b.records[4])b.paid[4]=true;
 for(const j of [6,8])if(b.paid[j])b.paid[j-1]=true;
 for(let i=0;i<9;i++)b.bags[i]??=d.bags[i];
 return b
}
function member(hid,id,c,k,claw){
 const [name,role,hp,atk,def,r]=ROSTER[hid];
 return {id,hid,pic:heroPic(hid),c,name,role:hid===2&&!isHunterStage(k)?"缆工":role,hp,max:hp,atk,def,r:k>=3&&hid===2?3:r,g:0,claw,brace:true,shift:false,times:0}
}
function upgradeSave(s){
 for(const h of s.crew)if(h.kit)h.r=reachFor(h.kit);
 for(const h of s.crew)if(h.hid===2)h.role=isHunterStage(s.k)?'猎户':'缆工';
 for(const h of s.crew)if(h.hid===4){h.role=ROSTER[4][1];h.aide='宰娜卜'}
 for(const h of s.crew)if(h.kit?.防==='盾'){h.kit.防='';if(!h.kit.武)h.kit.武='盾';else h.kit.副='盾'}
 for(const h of s.crew)if(h.hid==null){
  h.hid=h.id;h.brace=true;h.times=0;if(h.hid===2&&s.k>=3)h.r=3
 }
 s.traps??=[];return s
}
const canLearn=(s,p)=>!p.branch&&s.level>=7&&p.last!==s.round&&p.times<(s.level>=10?2:1);
function talent(s,p){
 p.times++;p.last=s.round;log(s,p.name+' · '+TRAITS[p.hid][3])
}
function crewNear(s,p,n=1){return s.crew.filter(x=>x!==p&&x.hp&&dist(x.c,p.c)<=n)}
const addGuard=(p,n=1)=>p.g=Math.min(2,p.g+n);
function discount(s,p,o){
 if(!s.b&&s.level>=3&&p.hid===3&&p.pickAt!==s.round&&o.id.startsWith('取')&&o.cost>0){o.cost--;o.quickPick=true;o.t+=' · 接应'}
 if(!canLearn(s,p))return;
 if(p.hid===1&&/^(抄|勘|验|印更)/.test(o.t)||p.hid===3&&p.pickup&&/^递[0-3]$/.test(o.id)){
  o.cost--;o.rebate=true;o.t+=' · '+TRAITS[p.hid][3]
 }
}
function taskGain(s,p,id,o){
 if(o.quickPick)p.pickAt=s.round;
 if(o.rebate)talent(s,p);
 if(p.hid===3)p.pickup=/^(取|采)/.test(id);
 if(p.hid!==7||s.b||/^(递[0-3]|取|清|魂|白旗)/.test(id))return;
 addGuard(p);log(s,'旧档补板 · 得护');
 const friend=crewNear(s,p).filter(x=>x.g<2).sort((a,b)=>a.g-b.g)[0];
 if(friend&&canLearn(s,p)){addGuard(friend);talent(s,p)}
}
function skillOptions(s){
 const h=actor(s),a=[];
 if(!h||s.phase!=='hero'||s.ap<1)return a;
 const offer=(id,label,cost=0,extra={})=>a.push({id,label,cost,...extra});
 const master=canLearn(s,h);
 function walk(p,cost,bonus=false){
  for(const [to,path] of paths(s,p,2))if(path.length&&!at(s,to))
   offer('walk'+p.id+to,p.name+' → '+to,cost,{p,to,bonus})
 }
 if(h.hid===8&&master)for(const c of spiritCells(s))if(dist(c,h.c)<=2&&visible(h.c,c,wallList(s)))offer('clear'+c,'听木 · '+c,0,{to:c,bonus:true});
 if(s.b)return a;
 switch(h.hid){
 case 0:offer('brace',h.brace?'暂停代受':'开启代受');break;
 case 2:
  if(isHunterStage(s.k)&&!s.traps.length)for(const c of [h.c,...near[h.c]])if(ground(s,c)&&(c===h.c||!at(s,c)))
   offer('trap'+c,'设伏 · '+c,master?1:2,{to:c,bonus:master});
  break;
 case 4:
  // 双铃与连击使用同一个回合标记。长身敌人只列一次，按所有可见格筛选。
  if(h.hp&&h.pairAt!==s.round)for(const e of s.foes){
   if(e.hp>0&&!e.off&&allCells(e).some(c=>dist(h.c,c)<=2&&visible(h.c,c,s.walls)))
    offer('bell'+e.id,'双铃 · '+e.name+' '+e.c+' 失衡',1,{bell:e})
  }
  for(const x of crewNear(s,h,master?2:1)){
   const far=dist(x.c,h.c)>1;
   if(!far||visible(h.c,x.c,s.walls))walk(x,1,far)
  }break;
 case 5:offer('shift',h.shift?'停止换取失衡':'舍 1 命中换失衡与护');if(master&&h.g&&h.follow)walk(h,0,true);break;
 case 6:
  for(const x of s.crew)if(!x.hp&&dist(h.c,x.c)===1)offer('lift'+x.id,'扶起'+x.name+' · 恢复到 3 血',2,{p:x});
  if(h.cure!==s.round)for(const x of [h,...crewNear(s,h)])if(x.hp<x.max)offer('heal'+x.id,'治疗'+x.name+' · 恢复 '+(s.level>=3?3:2)+' 血',1,{p:x});break;
 case 8:CLAWS.forEach((name,i)=>{if(i!==h.claw)offer('claw'+i,'换持 · '+name,1,{idx:i})});break
 }
 return a
}
function skill(s,id){
 const h=actor(s),o=skillOptions(s).find(x=>x.id===id);
 if(!o||o.cost>s.ap)return false;
 if(id.startsWith('lift'))return action(s,'help',o.p.c);
 if(o.bonus)talent(s,h);
 s.ap-=o.cost;s.committed=true;
 if(o.bell){h.pairAt=s.round;o.bell.off=true}
 else if(id==='brace')h.brace=!h.brace;
 else if(id==='shift')h.shift=!h.shift;
 else if(id.startsWith('walk')){o.p.c=o.to;if(h===o.p){h.g--;h.follow=false;s.moved=true}}
 else if(id.startsWith('trap'))s.traps.push(o.to);
 else if(id.startsWith('heal')){o.p.hp=Math.min(o.p.max,o.p.hp+(s.level>=3?3:2));h.cure=s.round}
 else if(id.startsWith('clear'))clearSoul(s,o.to);
 else if(id.startsWith('claw'))h.claw=o.idx;
 log(s,(o.bell?h.aide:h.name)+' · '+o.label+'　−'+o.cost+' 点');return true
}
function caught(s,e){
 if(!s.traps.includes(e.c)||(e.tail.length&&e.type!=='虎'))return;
 s.traps=[];e.off=true;log(s,e.name+' 踏入陷阱 · 失衡')
}
function canChange(s,h,t){return h.hid===8&&!h.hunted&&t?.enemy&&t.race!=='人'}
function protect(s,a,t){
 if(!a.enemy)return t;
 const guard=crewNear(s,t).find(x=>x.hid===0&&x.brace);
 return guard||t
}

// 限制使用角色编号，与站位无关。旧战斗读快照，新整队复查条件。
const awayAt={
 29:{8:'尚在庙里接应'},0:{8:'留庙守井'},1:{7:'修补残船'},
 2:{5:'在岸亭录口供'},3:{4:'上粮舟通译'},5:{7:'在棚里支梁'},
 6:{7:'从山腹撤工'},11:{4:'雾港引船'},
 30:{8:'与阿绡守井'},31:{5:'核查帆铺旧账'}
};
function awayReason(k,i,b){
 if(k===25&&b.crossing)return b.crossing.party.includes(i)?'':'未参加上场';
 return awayAt[k]?.[i]||''
}
function allowedCrew(k,i,b){return !!ROSTER[i]&&!awayReason(k,i,b)}
function muster(k,team,b){
 return validParty(team)&&(typeof taleOwner!=='function'||taleOwner(k)<0||team.includes(taleOwner(k)))&&team.length>=minimumTeam(k)&&team.every(i=>allowedCrew(k,i,b))&&
  (![24,25].includes(k)||team.includes(2))&&(k!==25||!b.crossing||team.length===b.crossing.party.length&&team.every((x,j)=>b.crossing.party[j]===x))
}
