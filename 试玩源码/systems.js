// Enemy entries are fixed profiles. Only the player rolls d10s.
const BEST={
 脚:['脚夫','人',0,3,2,7,2,1,'锋','逼近最近的船员。'],
 役:['私役','人',4,3,2,7,3,1,'锋','快步穿过堤道。'],
 吏:['书吏','人',1,3,1,7,2,3,'扰','攻击前涂去目标一点护。'],
 卫:['守卫','人',5,4,2,8,1,1,'卫','缓行重防，可依意图封桩。'],
 班:['石场班头','人',2,5,2,7,2,1,'卫','行动后使身旁一名同伴得 1 护。'],
 渔:['夺篙老手','人',3,3,2,7,2,2,'扰','优先追携带者。'],
 伥:['桥下伥','鬼',5,3,2,7,3,1,'锋','伤人后令其失衡。'],
 魅:['水魅','鬼',4,3,2,8,2,3,'扰','攻击后令持物者失衡。'],
 溺:['溺影','鬼',5,3,2,6,2,1,'锋','靠近其他鬼时获得 1 护。'],
 鳞:['逆鳞水妖','妖',6,5,2,8,2,1,'卫','行动开始时得 1 护。'],
 鳄:['披楼母鳄','妖',7,12,4,5,2,1,'锋','占三格，移动时身尾跟随，被削弱后减速。'],
 罗:['罗七','鬼',8,4,3,7,2,3,'扰','第 2、4 轮给未验钟添魂。'],
 符:['符九','鬼',9,4,3,8,3,1,'锋','将游魂移到未救者身旁。'],
 石:['石昂','妖',10,5,3,8,2,1,'卫','为未封的井添魂，报姓名可令其离场。'],
 铃:['罗影','鬼',8,4,3,7,2,3,'扰','行动后向喊话处添魂，最多两枚。'],
 咒:['符影','鬼',9,4,3,8,3,1,'锋','伤人后推远一格。'],
 岩:['石影','妖',10,6,3,8,2,1,'卫','跟随主祭，紧邻时每轮代受首次攻击。'],
 祭:['主祭','人',11,17,4,8,2,1,'锋','未被削弱时削弱远攻。被削弱后威力降至 2。'],
 捕:['捕役','人',12,3,2,7,2,1,'锋','后日谈优先追捕尚未撤离的百姓。'],
 军:['步卒','人',15,4,2,7,2,1,'锋','后日谈优先追捕尚未撤离的百姓。'],
 官:['押册官','人',14,4,2,7,1,2,'扰','优先追携带百姓的船员。'],
 守:['守卒','人',12,4,3,7,0,1,'卫','分别守住渡口与递状处，退场后才可在该处交付。'],
 将:['校尉','人',13,6,4,8,1,1,'卫','行动后令相邻的一名同伴得 1 护。']
};
Object.assign(BEST,{
 乱:['乱民','人',25,2,2,6,2,1,'锋','趁乱追赶最近的船员。救灾时别让他们堵住岸亭。'],
 教:['听潮教徒','人',26,3,2,7,2,2,'扰','低声点名，受伤者失衡。'],
 匪:['水匪','人',27,3,2,7,3,1,'锋','优先截住带人或携物的船员。'],
 蛙:['青萍蛙人','妖',23,2,1,6,3,1,'锋','从苇荡扑近。若造成伤害，目标失衡。'],
 蟆:['鼓喉蟆童','妖',24,2,1,6,2,2,'扰','鼓喉声驱散目标 1 护，再结算防御。']
});
const early=[['脚','乱','脚'],['役','脚','匪','吏'],['乱','渔','脚','卫'],['卫','教','役','脚']];
function npc(s,i,code){
 const c=code.slice(0,2),type=BEST[code[2]]?code[2]:early[s.k]?.[i]||'役';
 const [title,race,img,hp,atk,ac,spd,r,k,skill]=BEST[type],boss='鳄罗符石铃咒岩祭'.includes(type);
 return {id:i+4,name:title+(boss?'':'·'+(i+1)),type,race,title,c,hp,max:hp,atk,ac,spd,r,g:0,k,skill,boss,enemy:true,pic:img<4||img>5?img+6:type=='卫'||type=='役'?img:img+6,tail:type=='鳄'?['G3','G4']:[]}
}
const SHOP={
 甲:['窄袖铁札甲','防',7,'沈照泉 3 级 · 甲胄许可。穿戴时多 1 枚防御骰。'],
 弩:['神臂弩','武',8,'沈砚 3 级 · 弩箭许可。双手，静射可重掷一枚失败骰。'],
 剑:['南海短剑','武',4,'常驻 · 每轮首次相邻攻击，命中要求降低 1。'],
 刀:['偃月大刀','武',7,'双手 · 近身重击。'],
 矛:['长矛','武',6,'双手 · 隔两格时多掷 1 枚攻击骰。'],
 弓:['角弓','武',6,'携行一格 · 射程至少为 3。仅沈砚、梁穗可同时携带匕首，不能配其他副手。'],
 匕:['蕃舶匕首','武',3,'常驻 · 对相邻且已受伤的敌人加 1 攻击骰。'],
 桨:['短桨','武',3,'每场两次，行动点 +1。'],
 灯:['护风舶灯','武',3,'每场一次，自身及相邻队友各得 1 护。'],
 锋:['雁翎刀','武',5,'每场两次，下次用这把刀攻击时多投 2 枚攻击骰。'],
 桃:['桃木剑','武',4,'每场两次，下次用此剑攻击鬼妖时命中要求降低 2。'],
 绳:['藤肩架','武',2,'每场两次。携带人或物时，免费多得 2 精力。可放在空副手，弓与双手装备除外。'],
 衣:['厚棉褂','防',3,'每场一次，自身获得 2 护。'],
 盾:['藤牌','武',4,'解锁举盾。花 1 点自守或掩护邻伴。另可每场两次免费自守，获得 1 护。'],
 衬:['厚衬','防',5,'被动，整场生命上限及初始生命 +2。'],
 带:['系铃带','防',4,'每场一次，自身及相邻队友清失衡并恢复 1 血。'],
 糕:['葛粉糕','物',1,'消耗一份，自己恢复 3 血。'],
 鞋:['草鞋','物',2,'消耗一双，本次行动点 +2。'],
 纸:['纸灯','物',1,'消耗一盏，清除两格内最近的一枚游魂或溺影。'],
 茶:['凉茶','物',1,'消耗一份，自身 +1 护并清除失衡。']
};
const handSlots={武:'主手',副:'副手',防:'防具',物:'道具一',囊:'道具二',备:'道具三'};
const slotGroup=t=>({副:'武',囊:'物',备:'物'})[t]||t;
const paired=id=>id==='矛'||id==='刀'||id==='弩';
// 每次攻击仅用一种方式。精力和移动、任务共用同一池。
const attacks={
  弩:[3,4,5,'双手 · 可触发静射'],
  衡:[2,1,2,'波斯商人的随身杖 · 对失衡目标多 1 骰'],
  徒:[1,1,1,'不借用装备效果'],匕:[1,1,1,'对受伤目标多 1 骰'],
  剑:[2,1,3,'每轮首次攻击，命中要求降低 1'],锋:[2,1,3,'可先发动雁翎刀，多 2 骰'],
  桃:[2,1,3,'可先发动桃木剑，对鬼妖命中要求降低 2'],
  弓:[2,3,3,'能攻击相邻敌人，雾中可能受限'],桨:[2,1,3,'可另用短桨恢复精力'],
  矛:[2,2,3,'隔两格多 1 骰'],刀:[3,1,6,'近身重击']
};
const strikeName=id=>id==='徒'?'徒手':id==='衡'?'星衡杖':SHOP[id][0];
const staffReady=h=>h.hid===4&&!paired(h.kit?.武)&&(!h.kit?.武||!h.kit?.副);
const methods=h=>[...new Set([h.kit?.武,h.kit?.副].filter(id=>id!=='衡'&&Object.hasOwn(attacks,id)).concat(staffReady(h)?['衡','徒']:['徒']))];
function reachFor(kit){return Math.max(...methods({kit}).map(id=>attacks[id][1]))}
function profile(h,id){
 const [cost,reach,dice,tip]=attacks[id];
 return {id,cost,reach,dice:Math.min(6,dice+(id!=='徒'&&id!=='匕'&&h.atk>=3&&!['刀','弩'].includes(id)?1:0)),tip}
}
function reasonToStop(g,h,t,c,id){
 if(g.b||!h.hp||!methods(h).includes(id))return '未装备';
 const {cost,reach}=profile(h,id);
 if(g.ap<cost)return '精力不足';
 if(!t?.hp||!t.enemy||!allCells(t).includes(c))return '目标无效';
 if(dist(h.c,c)>Math.min(reach,stepLimit(g,h)))return '超出射程';
 return visible(h.c,c,g.walls)?'':'视线被挡'
}
function bestMethod(g,h,t,c){
 return methods(h).filter(id=>!reasonToStop(g,h,t,c,id)).sort((a,b)=>profile(h,b).dice-profile(h,a).dice)[0]
}
function fitReason(hid,slots,id,target,l=10){
 if(!SHOP[id]||!Object.hasOwn(handSlots,target)||slotGroup(target)!==SHOP[id][1])return '格位不符';
 if(slots[target]===id)return '';
 if(permitIssue(hid,id,l))return permitIssue(hid,id,l);
 if(Object.values(slots).includes(id))return '同种限一格';
 if(slotGroup(target)!=='武')return '';
 if(paired(id))return target==='副'?'双手请选主手':'';
 if(target==='副'&&paired(slots.武))return '主手已占两格';
 const other=target==='副'?slots.武:slots.副;
 if(other&&[id,other].includes('弓')&&(![1,2].includes(hid)||![id,other].includes('匕')))return '弓限沈砚或梁穗配匕首';
 return ''
}
const charges={甲:0,弩:0,剑:0,刀:0,矛:0,弓:0,匕:0,桨:2,灯:1,锋:2,桃:2,绳:2,衣:1,盾:2,衬:0,带:1};
function initBook(){
 // 多人可以把草鞋列在道具栏，数量只在公仓记一次。保留旧档角色编号 3、7 的空位。
 const defaults=['剑','弓','弓','','桨','锋','灯','','桃'];
 const bags=defaults.map((武,i)=>{
  const 副=i===0?'盾':i===1?'匕':'';
  return {slots:{武,副,防:'',物:武?'鞋':'',囊:'',备:''},owns:[武,副].filter(Boolean),stock:i===0?{鞋:1}:{}}
 });
 return {coin:0,records:{},paid:{},nodes:{},legacyRank:1,party:[0,1,2,6],claw:0,bags}
}
function trade(book,i,id,buy=false){
 const item=SHOP[id],bag=book.bags[i];if(!item||!bag)return false;
 const [,slot,cost]=item;
 if(buy){
  if(book.coin<cost||slot!='物'&&bag.owns.includes(id))return false;
  book.coin-=cost;
  if(slot=='物')bag.stock[id]=(bag.stock[id]||0)+1;else bag.owns.push(id);
 }else if(slot=='物'?!bag.stock[id]:!bag.owns.includes(id))return false;
 if(permitIssue(i,id,teamLevel(book)))return buy;
 if(paired(id))bag.slots.副='';
 bag.slots[slot]=!buy&&bag.slots[slot]==id?'':id;return true
}
function loadout(s,book){
 s.flagsHeld=Object.assign({},...Object.values(book.records));s.level=stageLevel(book,s.k);
 for(const h of s.crew){
  h.kit={...book.bags[h.hid].slots};h.r=reachFor(h.kit,h.r);h.charges={...charges};h.def++;
  if(h.kit.防=='衬'){h.max+=2;h.hp+=2}
  h.max+=hpBonus(h.hid,s.level);h.hp=h.max
 }
}
function ready(s,id,book){
 const h=actor(s),gear=SHOP[id];if(!h||!gear||s.phase!='hero'||!Object.values(h.kit).includes(id))return false;
 if(gear[1]=='物'){if(!(book.vault?supply(book,id):book.bags[h.hid].stock[id]))return false}else if(!h.charges[id])return false;
 const friends=s.crew.filter(x=>x.hp&&dist(x.c,h.c)<=1);
 return {灯:!s.b&&friends.some(x=>x.g<2),桨:true,锋:!s.b&&!h.focus,桃:!s.b&&!h.charm&&s.foes.some(x=>x.hp&&x.race!='人'),绳:!!h.cargo,衣:!s.b&&h.g<2,盾:!s.b&&h.g<2,带:friends.some(x=>x.off||x.hp<x.max),糕:h.hp<h.max,鞋:!h.drug,纸:spiritCells(s).some(x=>dist(x,h.c)<=2),茶:!s.b&&(h.g<2||h.off)}[id]
}
function useGear(s,id,book){
 if(!ready(s,id,book))return false;
 const h=actor(s),friends=s.crew.filter(x=>x.hp&&dist(x.c,h.c)<=1);
 if(SHOP[id][1]=='物'){if(book.vault)book.vault.goods[id]--;else book.bags[h.hid].stock[id]--}else h.charges[id]--;
 if(id=='灯')friends.forEach(x=>x.g=Math.min(2,x.g+1));
 if(id=='带')friends.forEach(x=>{x.off=false;x.hp=Math.min(x.max,x.hp+1)});
 if(id=='桨')s.ap++;
 if(id=='锋')h.focus=true;
 if(id=='桃')h.charm=true;
 if(id=='绳')s.ap+=2;
 if(id=='衣')h.g=2;
 if(id=='盾'||id=='茶')h.g=Math.min(2,h.g+1);
 if(id=='茶')h.off=false;
 if(id=='糕')h.hp=Math.min(h.max,h.hp+3);
 if(id=='鞋'){s.ap+=2;h.drug=true}
 if(id=='纸'){let c=spiritCells(s).sort((a,b)=>dist(h.c,a)-dist(h.c,b))[0];clearSoul(s,c)}
 s.committed=true;log(s,h.name+'使用'+SHOP[id][0]);return true
}
function spiritCells(s){return s.b?s.ghosts.slice():Object.keys(s.souls).filter(c=>s.souls[c])}
function clearSoul(s,c){if(s.b)s.ghosts=s.ghosts.filter(x=>x!=c);else if(s.souls[c])s.souls[c]--;log(s,c+' 魂散')}
function wallList(s){return s.b?stones:s.walls}
function allCells(p){return [p.c,...(p.tail||[])]}
function passable(s,p,c){return ground(s,c)&&!at(s,c)&&!p.tail?.includes(c)}
const stepLimit=(s,p)=>s.k==11&&!(has(s,'D2')&&has(s,'E3'))?Math.min(2,p.r):p.r;
function canHit(s,a,b,c=b.c,id){return a.enemy?b.hp>0&&dist(a.c,c)<=stepLimit(s,a)&&visible(a.c,c,s.walls):id!=null?!reasonToStop(s,a,b,c,id):!!bestMethod(s,a,b,c)}
function aim(s,a,t,c,id=a.striking||methods(a)[0]){
 let b=t;
 if(t.type=='祭'&&s.proxy!==s.round){
  const ally=s.foes.find(e=>e.type=='岩'&&e.hp&&!e.broken&&dist(e.c,t.c)==1);
  if(ally)b=ally;
 }
 const spec=profile(a,id),range=dist(a.c,c);
 const keen=id==='剑'&&a.swordTurn!==s.round;
 const steel=Number(id==='衡'&&b.off||id==='矛'&&range===2||id==='匕'&&b.hp<b.max);
 const vsSpirit=id==='桃'&&b.race!='人'&&a.charm;
 const mod=b.type=='祭'&&!b.broken&&range>=2&&id==='弓'?-1:0;
 const help=id!=='徒'&&b.type=='祭'&&a.atk==2&&range<=2&&s.crew.some(h=>h!==a&&h.hp&&dist(h.c,c)<=2);
 const hunter=s.level>=3&&a.hid===2&&id==='弓'&&a.bowAt!==s.round;
 const ghost=s.level>=3&&a.hid===8&&id==='桃'&&b.race!=='人'&&a.ghostAt!==s.round;
 const aide=s.level>=3&&a.hid===4&&range===1&&a.pairAt!==s.round;
 const extra=a.hid===8&&a.claw===0&&b.race!=='人'?1:0;
 return {b,id,vsSpirit,keen,steel,hunter,ghost,aide,ac:Math.max(2,b.ac-Number(ghost)-Number(keen)-(b.off?1:0)-(vsSpirit?2:0)),n:Math.min(6,Math.max(1,spec.dice+Number(hunter)+steel+mod+Number(help)+(id==='锋'&&a.focus?2:0)+extra))+Number(aide)}
}
function attack(s,a,t,c=t.c){
 const defend=!!a.enemy;
 let b=protect(s,a,t),dc=6,n=Math.max(0,b.def-Number(!!b.off)),power=a.atk,detail=b===t?'':'代受 '+t.name+'　';
 if(!defend){
  const info=aim(s,a,t,c);b=info.b;n=info.n;dc=info.ac;
  if(info.hunter){a.bowAt=s.round;detail+='猎弓 +1 骰　'}
  if(info.ghost){a.ghostAt=s.round;detail+='识鬼 −1 门槛　'}
  if(info.aide){a.pairAt=s.round;detail+='宰娜卜连击 +1 骰　'}
  if(b!==t){s.proxy=s.round;detail='石影代受　'}
  detail+=strikeName(info.id)+' · '+attacks[info.id][0]+' 精力　';if(info.keen){a.swordTurn=s.round;detail+='短剑 −1 门槛　'}if(info.steel)detail+='兵器 +'+info.steel+' 骰　';if(info.vsSpirit)a.charm=false;if(info.id==='锋')a.focus=false
 }else if(['吏','蟆'].includes(a.type)&&b.g){b.g--;detail+='涂去 1 护　'}
 const rolls=Array.from({length:n},die),wasOff=b.off;b.off=false;
 if(!defend&&['弓','弩'].includes(a.striking)&&a.hid===1&&!s.moved&&dist(a.c,c)>=2){
  const i=rolls.findIndex(v=>v<dc);if(i>=0){const old=rolls[i];rolls[i]=die();detail+='静射 '+old+'→'+rolls[i]+'　'}
 }
 const success=rolls.filter(x=>x>=dc).length;
 let hits=defend?Math.max(0,power-success):success;
 if(b.type=='祭'&&!s.flagsHeld.声&&s.veil!==s.round&&hits){hits--;s.veil=s.round;detail+='缺声签 −1　'}
 let pierce=0,stagger=false;
 if(!defend&&a.hid===5&&a.shift&&hits){hits--;stagger=true;addGuard(a,s.level>=3?2:1);a.follow=true;detail+='应变 −1 命中　'}
 if(!defend&&a.hid===8&&b.race!=='人'){
  a.hunted=true;detail+=CLAWS[a.claw]+'　';
  if(a.claw===1&&hits&&rolls.some(x=>x>=Math.max(8,dc))){hits--;stagger=true;detail+='失衡　'}
  if(a.claw===2&&hits&&rolls.some(x=>x>=Math.max(9,dc))){hits--;pierce=1;detail+='穿护　'}
  if(a.claw===3)addGuard(a)
 }
 const absorb=Math.min(hits,b.g);b.g-=absorb;
 const physical=defend&&a.race!=='鬼'&&a.type!=='咒';
 const {damage}=(physical?physicalHarm:harm)(s,b,hits-absorb+pierce,true);
 if(b.hp&&(stagger||damage>=2&&s.k>=2))b.off=true;
 if(defend&&b!==t&&b.hp&&damage&&canLearn(s,b)){talent(s,b);addGuard(b,2);detail+='守诺　'}
 if(!defend&&a.hid===8&&b.race==='人'){
  if(!a.human&&success&&!damage){addGuard(a);detail+='守身　'}a.human=true
 }
 if(b.boss&&b.hp&&damage&&wasOff){b.broken=true;if(b.type=='祭')b.atk=2;detail+='首领被削弱　'}
 if(defend&&b.hp){
  if(['伥','教','蛙'].includes(a.type)&&damage||a.type=='魅'&&b.cargo)b.off=true;
  if(a.type=='咒'&&!a.broken&&damage){
   const target=near[b.c].find(x=>passable(s,b,x)&&dist(x,a.c)>dist(b.c,a.c));
   if(target){b.c=target;detail+='退至 '+target+'　'}
  }
 }
 const why=(defend?'固定威力 '+power+' · 防御 ':'命中 ')+dc+'+';
 log(s,a.name+' → '+b.name+'　'+why+'　D10 ['+rolls.join(' ')+']　'+detail+'抵护 '+absorb+'，失血 '+damage);
 if(!defend&&b.type=='鳄'&&!b.hp)s.out='搁浅';
 if(!defend)checkScene(s);
 return {seat:b.id,a:a.name,b:b.name,rolls,success,dc,power,defend,detail,absorb,damage,c:b.c}
}
function moveBody(s,e,target,speed){
 const queue=[[allCells(e),[]]],seen=new Set();
 while(queue.length){
  const [pose,path]=queue.shift(),key=pose.join('');
  if(seen.has(key))continue;seen.add(key);
  if(dist(pose[0],target)==1){
   for(const x of path.slice(0,speed)){e.tail=[e.c,e.tail[0]];e.c=x;if(s.mud.includes(x))break}
   return true
  }
  for(const x of near[pose[0]])if(!pose.includes(x)&&ground(s,x)&&(!at(s,x)||at(s,x)===e))queue.push([[x,...pose.slice(0,-1)],path.concat(x)])
 }
 return false
}
function reinforce(s,c,type='役'){
 let pos=lands[0].filter(x=>ground(s,x)&&!at(s,x)).sort((a,b)=>dist(c,a)-dist(c,b))[0];
 if(pos){let e=npc(s,s.foes.length,pos+type);s.foes.push(e);log(s,pos+' 增援 · '+e.title)}
}
function hunt(s,e){
 const id=Object.keys(s.items).sort((a,b)=>dist(e.c,s.items[a])-dist(e.c,s.items[b]))[0];
 if(!id)return false;
 const c=s.items[id];if(!approach(s,e,c,1,e.spd))return false;
 if(dist(e.c,c)<=1){
  const guard=s.crew.find(t=>t.hp>0&&t.g>0&&dist(t.c,c)<=1);
  if(guard){guard.g--;log(s,guard.name+'用 1 护挡下了对'+id+'的追捕');return true}
  s.people[id]--;log(s,e.title+'追捕'+id+'，剩 '+s.people[id]+' 血');
  if(!s.people[id]){s.lost.push(id);delete s.items[id];log(s,id+'遇害');checkScene(s)}
 }
 return true
}
function afterEnemy(s,e){
 if(e.type=='铃'&&!e.broken&&soul(s,'E3')<2)addSoul(s,'E3');
 if('班将溺'.includes(e.type)){
  const u=s.foes.find(x=>x!==e&&x.hp&&dist(e.c,x.c)==1&&(e.type!='溺'||x.race=='鬼'));
  if(u){const b=e.type=='溺'?e:u;b.g=Math.min(2,b.g+1)}
 }
}
const soul=(s,c)=>s.souls[c]||0;
function addSoul(s,c){s.souls[c]=soul(s,c)+1;log(s,c+' 出现游魂 ×'+s.souls[c])}
const living=(s,type)=>s.foes.find(e=>e.type==type&&e.hp&&!e.broken);
const marks=s=>['声','路','门'].filter(x=>s.flagsHeld[x]);
const proofs=['更簿','押册','口供'];
const residents=['汤妇','阿庆','旧识'];
const witness=s=>numberDone(s,...residents)>0;
const numberDone=(s,...arr)=>arr.filter(x=>has(s,x)).length;
const hearingOpts=['开链','护证','追押','核印'];
function hearingFee(s,i){
 const f=s.flagsHeld;
 return [f.归舟,f.双工,f.封匣,['潮刻','船簿','匠契','渡名','泉帖'].filter(x=>f[x]).length>=3][i]?1:2
}
function takeSign(s,i){
 if(s.phase!='court'||!hearingOpts[i])return false;
 const price=hearingFee(s,i),name=hearingOpts[i];
 if(has(s,name)){s.done=s.done.filter(x=>x!==name);s.seals+=price}
 else if(s.seals>=price){s.done.push(name);s.seals-=price}else return false;
 return true
}
function stampResults(s,book){
 const k=s.k,r=s.result;if(r.paid)return;
 r.paid=true;r.income=0;r.gifts=[];
 const pre=teamLevel(book);if(r.win&&mainPath.includes(forkOf(k))){book.nodes['m'+k]=true;book.records[k]??={}}r.level=teamLevel(book);r.up=r.level>pre;
 if(!r.win)return;
 if(k===18)book.storyFinal=r.why;
 let tags={};
 if(k==0)tags.潮刻=1;
 if(k==1)tags.船簿=1;
 if(k==3&&r.why=='船户持簿')tags.归舟=1;
 if(k==5&&has(s,'石契')||k==6&&has(s,'上楔2')&&has(s,'下楔2'))tags.匠契=1;
 if(k==7&&has(s,'远客')&&has(s,'近客')||k==8&&has(s,'B2')&&has(s,'E5'))tags.渡名=1;
 if(k==9||k==10&&has(s,'C4'))tags.泉帖=1;
 if(k==11){if(has(s,'甲工')&&has(s,'乙工'))tags.双工=1;if(has(s,'封匣'))tags.封匣=1}
 if(k==12)for(const x of s.done)tags[x]=1;
 if(k>=14&&k<=16)tags['声路门'[k-14]]=1;
 if((k===13||k===4)&&s.out)tags[s.out]=1;
 if(k===17)tags[r.why]=1;
 r.gifts=Object.keys(tags);book.records[k]=k==12?tags:{...book.records[k],...tags};
 const id=forkOf(k);
 if(!book.paid[id]&&k!==12){r.income=(k===17?8:2)+Number(r.why.includes('全胜'));if(book.vault)awardGoods(s,book);else book.coin+=r.income;book.paid[id]=true}
}
function setupScene(s){
 const l=CASES[s.k];s.souls={};s.walls=[...(l.walls||rocks)];s.mud=[...(l.mud||[])];s.obj={...l.obj};s.gate=0;s.people={汤妇:2,阿庆:2,旧识:2};s.lost=[];s.hands=[];s.calls=0;
 if(l.items)s.items={...l.items};for(const c of l.souls||[])addSoul(s,c);
 if(s.k===8)s.boat='F6';
 if(s.k===12)s.seals=4;
 if(s.k===14&&s.flagsHeld.开链)s.crew[0].c='B2';
 if(s.k===17){
  if(marks(s).length===3)clearSoul(s,'D3');
  if(s.flagsHeld.核印){delete s.items.拘押册;s.crew[0].cargo='拘押册'}
 }
 if(s.k===18){
  proofs.forEach((x,i)=>{if(s.flagsHeld[['声','核印','护证'][i]])s.done.push(x)});
  if(s.flagsHeld.路)for(const h of s.crew){h.g=1;h.fresh=true}
 }
}
function roundStart(s){
 const r=s.round,k=s.k;
 s.spoken=[];log(s,'第 '+r+' 轮');
 if(k===5&&r===3)s.mud.push('E4');
 if(k===6&&r===3)for(const [c,name] of [['D2','上楔2'],['E5','下楔2']]){
  const h=at(s,c);if(h?.hp&&!has(s,name))physicalHarm(s,h,1,true)
 }
 if(k===8){
  s.boat=['F6','E6','D6','C6','B6','B5'][r-1];
  if(s.items.搭单&&!s.loose)s.items.搭单=s.boat;
  if(r===6)reinforce(s,'A1')
 }
 if(k===9&&r===3)s.mud=['D3'];
 if(k===10&&r%2===0)s.danger=r===2?'F4':'E4';
 if(k===11&&r===4&&!has(s,'F5')){delete s.obj.B6;s.obj.C6='栈口';s.port='C6'}
 if(k===13&&r===2)reinforce(s,'B3','溺');
 if(k===13&&[2,4].includes(r)){
  log(s,'水流推移第 '+r+' 行');
  for(const h of units(s).filter(x=>x.hp&&x.c[1]==r).sort((a,b)=>a.c.localeCompare(b.c))){
   let cells=allCells(h).map(c=>String.fromCharCode(c.charCodeAt(0)-1)+c[1]);
   if(cells.every(x=>ground(s,x)&&(!at(s,x)||at(s,x)===h))){h.c=cells.shift();if(h.tail)h.tail=cells}
  }
 }
 if(k===14&&[2,4].includes(r)&&living(s,'罗')){const c=['F2','F5'].find(x=>!has(s,x));if(c)addSoul(s,c)}
 const cancel=()=>{if(!s.cancelled&&s.flagsHeld.追押){s.cancelled=1;log(s,'追押生效 · 阻止移魂');return true}};
 if(k===15&&[2,4].includes(r)&&living(s,'符')){
  let target=s.items.老妇||s.items.孩子;
  if(target){let c=spiritCells(s).filter(x=>x!=target).sort((a,b)=>dist(target,a)-dist(target,b))[0];if(c&&!cancel()){s.souls[c]--;addSoul(s,target)}}
 }
 if(k===16&&[3,5].includes(r)&&living(s,'石')&&!cancel())for(const c of ['B2','F5'])if(!has(s,c))addSoul(s,c);
 if(k===17){
  if(r>=2&&soul(s,'E3')){
   const n=1;
   log(s,'回声 · 喊话处积魂，祭坛两格内各受 '+n+' 伤');
   for(const h of s.crew)if(h.hp&&dist(h.c,'F3')<=2)harm(s,h,n);
   if(s.result)return
  }
  if(r===3&&!s.flagsHeld.路)reinforce(s,'G5');
  if(r===4&&!s.flagsHeld.门){
   const e=s.foes.find(x=>'铃咒岩'.includes(x.type)&&x.hp);
   if(e)e.c=lands[0].filter(x=>ground(s,x)&&(!at(s,x)||at(s,x)===e)).sort((a,b)=>dist(a,'E3')-dist(b,'E3'))[0]||e.c;
   if(soul(s,'E3')<2)addSoul(s,'E3')
  }
  if(r>=3&&r<=5)addSoul(s,'E3')
 }
 if(k===18&&[2,3].includes(r))reinforce(s,r===2?'C5':'D2','军')
}
function sceneActions(s,add){
 const k=s.k,h=actor(s),cargo=h.cargo,r=s.round;
 const mark=(c,title,id=c,cost=2,range=1,ok=true)=>{if(ok&&!has(s,id)&&!soul(s,c))add(id,title,c,cost,range)};
 const send=(c,valid=true,range=1)=>{if(cargo&&valid)add('送'+cargo+c,'送'+cargo+'至'+c,c,1,range)};
 for(const c of spiritCells(s))if(dist(h.c,c)<=1)add('清'+c,'清魂 '+c+' ×'+soul(s,c),c,1);
 for(const [id,c] of Object.entries(s.items))if(!cargo&&!soul(s,c)){
  let same=['石契','姓名牌','拘押册'].includes(id)&&!at(s,c)?.hp;
  add('取'+id,'接取'+id,c,2,same?0:1)
 }
 if(k===5)send('B6');
 if(k===6){
  send('B6');for(const [name,c] of [['上楔','D2'],['下楔','E5']]){
   const id=name+(has(s,name+'1')?'2':'1');mark(c,'卸力·'+id,id,2,0)
  }
 }
 if(k===7){mark('C3','点近灯');mark('E5','点远灯');send('B6')}
 if(k===8){
  mark('B2','勘上牌');mark('E5','勘下牌');if(has(s,'B2')||has(s,'E5'))mark('B6','领审印');
  if(has(s,'B6')&&r>=5&&s.hands.length<2&&!s.hands.includes(h.id))add('开舱','合开船舱',s.boat,1);
  send('C5',true,0)
 }
 if(k===9){
  for(const [name,c] of [['上泉','E1'],['下泉','E5']])if(!cargo&&!has(s,c))add('采'+name,'取'+name,c,2);
  send(cargo=='合瓮'?'B6':'C3')
 }
 if(k===10){
  send('B6');mark('E1','开闸');mark('E5','拔塞',has(s,'拔塞')?'E5':'拔塞');
  if(has(s,'E1')&&has(s,'E5'))mark('C4','抄号')
 }
 if(k===11){
  for(const c of ['D2','E3','F5'])mark(c,'点'+s.obj[c]);
  const port=s.port||'B6';send(port);
  if(s.lit&&r>s.lit)mark(port,'问名','问名',1,0)
 }
 if(k===13){
  send('B3',s.docked!==r);if(!s.out&&s.knot?.seat!==h.id&&s.knot?.round!==s.round&&canLoosen(s))for(const c of ['E2','E4'])mark(c,'解'+s.obj[c])
 }
 if(k===14){
  if(s.bellRound!=r&&s.bellWho!==h.id){if(r>=2)mark('F2','验东钟');mark('F5','验西钟')}
  if(has(s,'F2')&&has(s,'F5')){
   const c=s.port||'B3';
   if(!has(s,'印更'))mark(c,'印更','印更',1,0);
   else if(s.printWho!==h.id)mark(c,'报更','报更')
  }
 }
 if(k===15)for(const c of ['B1','B4'])send(c,!has(s,c));
 if(k===16){
  mark('B2','封北井');mark('F5','封南井');
  if(s.foes.some(e=>e.type=='石'&&e.hp))mark('D1','报姓名','姓名');
  if(has(s,'B2')&&has(s,'F5')&&s.crew.some(x=>x!==h&&x.hp&&x.c=='D1'))mark('F2','落闩')
 }
 if(k===17){
  send('B6');
  if(has(s,'拘押册')&&r>=3&&!soul(s,'E3')&&s.spoken.length<2&&!s.spoken.includes(h.id))add('喊话','劝离','E3',2,0)
 }
 if(k===18){
  send('B3',s.ferryAt!==r);proofs.forEach((name,i)=>mark(['D1','C6','B2'][i],'取'+name,name,1));
  if(r>=2&&proofs.every(x=>has(s,x))&&witness(s))mark('B6','递状止杀','递状',2)
 }
}
function applyScene(s,id,c,h){
 const k=s.k;
 if(id.startsWith('清'))clearSoul(s,c);
 else if(id.startsWith('采')){h.cargo=id.slice(1);s.done.push(c)}
 else if(id.startsWith('送')){
  if(k===18){s.ferryAt=s.round;log(s,'小渡已开船，下轮再送一户')}
  if(k===13){s.docked=s.round;log(s,'泊位已满，下轮再送另一棚')}
  s.done.push(h.cargo);h.cargo='';if(k==15)s.done.push(c);
  if(k==9&&has(s,'上泉')&&has(s,'下泉')&&!has(s,'合瓮')&&!s.items.合瓮&&!s.crew.some(x=>x.cargo=='合瓮'))s.items.合瓮='C3'
 }else if(id=='开舱'){s.hands.push(h.id);if(s.hands.length===2)s.items.搭单=s.boat}
 else if(id=='喊话'){s.spoken.push(h.id);s.calls++}
 else{
  s.done.push(id);
  if(k==6&&has(s,'上楔2')&&has(s,'下楔2'))s.walls=s.walls.filter(x=>x!='C2');
  if(k==7)s.mud=s.mud.filter(x=>x!=(c=='C3'?'F5':'D2'));
  if(k===13&&['E2','E4'].includes(id)){
   s.knot={seat:h.id,round:s.round};
   if(!canLoosen(s))log(s,'木束绷紧 · 另一人须待母鳄失去 3 血或第 4 轮退潮再解')
  }
  if(k===18&&id==='递状'){
   if(!s.blockade){
    const count=s.foes.length;s.blockade=true;reinforce(s,'C6','捕');
    if(s.reserve&&s.foes.length>count){if(s.cards)joinOrder(s,s.foes[count]);else s.reserve.push(s.foes[count].id)}
   }
   if(s.reserve)s.petitionDue=s.round+Number(!s.reserve.some(id=>s.foes.some(e=>e.hp&&e.id===id))&&s.foes.some(e=>e.hp));
   log(s,'文书送达 · 守住 B6 或邻格，守方人数与护之和须超过相邻官兵数')
  }
  if(k==13&&has(s,'E2')&&has(s,'E4')&&!s.out){
   const mother=s.foes.find(e=>e.type==='鳄');s.out='放归';
   s.unhurt=mother.hp===mother.max;mother.hp=0;
   if(s.unhurt)log(s,'完璧归江 · 母鳄未受伤，救两棚仍可全胜')
  }
  if(k==14){if(id=='印更')s.printWho=h.id;else if(['F2','F5'].includes(id)){s.bellRound=s.round;s.bellWho=h.id}}
  if(id=='姓名')s.foes.find(e=>e.type=='石').hp=0
 }
}
const callGoal=s=>marks(s).length===3?4:5;
function checkScene(s){
 if(s.result||s.k<5)return;
 const k=s.k,d=(...keys)=>keys.every(x=>has(s,x)),win=why=>finish(s,true,why);
 if(k==5&&d('上棚工','下棚工'))win(d('石契')?'匠契 · 全胜':'两工到岸');
 if(k==6&&d('姓名牌')){s.basic='姓名归舟';if(d('上楔2','下楔2'))win('卸力 · 全胜')}
 if(k==7&&d('C3','E5')&&numberDone(s,'近客','远客')){s.basic='一客渡河';if(d('近客','远客'))win('双灯两客 · 全胜')}
 if(k==8&&d('搭单'))win(d('B2','E5')?'双牌 · 全胜':'搭单到案');
 if(k==9&&d('合瓮'))win('泉帖到手');
 if(k==10&&d('守泉人')){s.basic='守泉人脱险';if(d('C4'))win('留号 · 全胜')}
 if(k==11&&d('D2','E3','F5')&&numberDone(s,'甲工','乙工','封匣')>=2){s.lit??=s.round;if(d('问名'))win('栈口问名')}
 if(k===13&&s.out&&numberDone(s,'甲棚','乙棚')){
  const both=d('甲棚','乙棚');
  if(both&&(s.round<=3||s.unhurt))win((s.unhurt?'完璧归江':s.out)+' · 全胜');
  else if(s.ebbHeld)s.basic=(both?'守渡救两棚':'守渡救一棚')+' · '+s.out
 }
 if(k==14&&d('报更'))win('借声 · 得声签');
 if(k==15&&d('老妇','孩子'))win('阴街 · 得路签');
 if(k==16&&d('F2'))win('倒城 · 得门签');
 if(k==17){
  if(!s.foes.find(x=>x.type=='祭').hp)win('擒');
  else if(s.calls>=callGoal(s))win('散')
 }
 if(k==18){
  const n=numberDone(s,...residents);
  if(n==3)win('三户渡江 · 全胜');
  else if(s.lost.length===3)finish(s,false,'三户遇害');
  else if(d('递状')&&s.petitionHeld)win('递状止杀 · 保住 '+(3-s.lost.length)+' 户');
  else if(n===2&&s.lost.length&&!d('递状'))win('两户脱险')
 }
}
function sceneEnd(s){
 if(s.k===13&&s.round===2){
  log(s,'回头浪 · 东岸和水中的同伴各受 2 伤，护可抵挡');
  for(const p of s.crew)if(p.hp&&p.c[0]>='D')harm(s,p,2)
 }
 if(s.k===13&&s.round===3){
  for(const name of ['甲棚','乙棚'])if(s.items[name]){delete s.items[name];log(s,name+'被潮水冲走')}
  if(!numberDone(s,'甲棚','乙棚')&&!s.crew.some(h=>h.cargo))finish(s,false,'两棚尽失')
 }
 if(s.k===13&&s.round>=4&&s.out&&numberDone(s,'甲棚','乙棚')&&watch(s,'B3')){
  s.ebbHeld=true;checkScene(s)
 }
 if(s.k===18&&s.round===4&&numberDone(s,...residents)>=2&&!s.result)finish(s,true,'两户脱险 · 基本胜');
 if(s.danger){const t=at(s,s.danger);if(t?.hp)harm(s,t,1,true)}
 if(s.k===14&&s.round===3&&!has(s,'F2')&&!has(s,'F5')){delete s.obj.B3;s.obj.A6='更台';s.port='A6'}
 if(s.k>=14&&s.k<=16&&s.foes.some(e=>e.hp&&'AB'.includes(e.c[0]))){
  s.gate++;log(s,'敌至门前，城防压力 +1');if(s.gate>=(s.k===14?2:3))finish(s,false,'城门失守')
 }
}
function livingBoss(s){return s.foes.find(x=>x.hp&&x.type=='祭')}
