'use strict';
const CASES=[
 {title:'石门换潮',time:'第一年 · 春',place:'石门',turns:4,em:'bridge',kind:'初试',sub:'抄下三处水位，赶在涨潮前回旗台报信。',story:'粮船上有四十口人。天一亮，守堤人发现水尺被人往下挪了半臂。船还在等你们的旗。',guide:['在 D2、F2、F5 本格或相邻格抄读，每处 2 点。敌人占据目标时不能抄。','第 3 轮起，水印必须站在 F5 上抄。','三处抄齐后在 B6 或邻格花 2 点报旗。'],start:'A2 A4 A3 A5',en:'E2锋 F4锋 G1锋',obj:{D2:'旧刻',F2:'木尺',F5:'水印',B6:'旗台'},win:'旗差把木尺扔进水里。孩子捞起它，指着底端说：「这里还有一格。」',lose:'旗台撤了，粮船只得等到天明。一个孩子沿堤跑来，把湿纸塞给你。'},
 {title:'换尺的人',time:'第一年 · 夏',place:'石门',turns:5,em:'tower',kind:'追查',sub:'追查旧尺，或捞回湿册，在守帐抄出换班人名。',story:'沈砚举起断尺。水边的脚印挤成一团，尽头漂着半扇湿纸。「人会换名字，刀口不会。」',guide:['任选一路。勘验 D2、F2 各 2 点，或到湿册本格花 2 点拾取（站立队友占格时可在旁拾取），再到 B6 或邻格花 1 点交付。','第 2 轮地上的册漂到 E6，第 4 轮地上的册被冲走。持册者可递给同伴。','完成一路后，在 B6 或邻格花 2 点抄名。可收工或继续补齐两路争取全胜。'],start:'B1 B5 A2 A5',en:'E2锋 F4锋 E3锋 G4扰',obj:{D2:'旧尺',F2:'刻楔',B6:'守帐'},win:'守帐人认出了那行歪斜的小字。上半夜来换尺的，竟是个本该随船沉没的人。',lose:'换班人早已走远。州吏送来一份错字连篇的抄本，还能循着这条线索追查。'},
 {title:'逆水递灯',time:'第一年 · 秋',place:'清远峡',turns:6,em:'mount',kind:'协力',sub:'点缆灯、系双缆，两人合力把两户人家拉回岸边。',story:'有人把孩子举过船舷，哨声被浪头盖了两次。第三次，梁穗听见了。',guide:['点亮 C3 缆灯，站在 E1、F5 本格分别系缆。各花 2 点，顺序不限。系缆者当即得到 2 护。','第 2、4 轮末，D5 和 F5 先失 1 血，无视护。三处齐后，每轮末需两名不同队员分别守在双缆本格或邻格。同拉可间断。','累计同拉两轮，派人在 B6 或邻格花 2 点安置。'],start:'B1 A6 A2 A5',en:'D1锋 G3扰 E5锋 G4卫',obj:{E1:'北缆',C3:'缆灯',F5:'南缆',B6:'岸亭'},win:'两户人都上了岸。梁穗却折回了芦苇荡，背回一个吹哨的船童。',lose:'缆绳断了。两户人先躲进涵洞。水声渐歇，梁穗还在找那个吹哨的人。'},
 {title:'峡口听梆',time:'第一年 · 冬',place:'清远峡',turns:6,em:'boat',kind:'护送',sub:'抢回舟簿，决定交给岸上旧棚，还是正在靠岸的粮舟。',story:'崖下开始退水，岸上的公案和船上的空席都在等这一本簿。那一笔落在哪儿，决定了明天谁敢来认名字。',guide:['在 C3 本格花 2 点取簿，交付花 1 点。两条路任选其一。','公开留簿。轮末粮舟从 E4 依次驶往 E3、D3、C3、C4、B5。距 B6 至多三格时，去 B6 或邻格交付。','船户持簿。在 E1 或邻格花 2 点立旗，限每轮一次。第二旗立好后立旗者得 2 护，可在粮舟本格或邻格交付。第 3 轮末 E2 来援。'],start:'B5 C6 A4 B4',en:'F1卫 G4扰 G1锋 E5锋',obj:{E1:'梆楼',B6:'旧棚'},win:'梆声停了。沈砚望着未干的墨迹，这回每一个名字都有人应答。',lose:'退水带走了整本舟簿。几张残页被冲到岸上，纸背的朱印依然清楚。'},
 {title:'大汛吞岸',time:'特别篇',place:'披楼鳄',turns:4,em:'wave',kind:'滑页',sub:'潮水逐轮吞没岸边。救出两棚人，解开母鳄身上的绳束。',story:'阿庆拖着半截湿绳，从楼板底下钻出来。他指指水面：「那座楼刚才眨了眼。」',guide:['每轮翻船员牌，按牌序行动。花 2 点从本格或邻格接棚。带棚逐格走，花 1 点在 B5 或邻格交棚，或传给相邻同伴。','空手在 D3、D7 或邻格各解两次，每次 2 点，每束每轮限一次且须不同人。两束全解立即放归。每轮末城弩记一，三记搁浅。空手站 A5 可花 1 点举白旗跳过一次。','每轮初紧邻溺影或上轮落水少 1 点，不叠加。邻格花 1 点叫魂。前三轮末右页左移一格，失救的棚消失，船员退到最近空位。放归或搁浅且救一棚即基本胜，救两棚全胜。'],start:'B3 B4 B6 B7',en:'',obj:{D3:'北束',D7:'南束',B5:'渡口',A5:'白旗'},win:'水退了。木工们数过岸上的人，又把那一截湿绳挂到了檐下。',lose:'闸门在水声中合拢。阿庆还站在高处，等下一条接人的船。'}
];
const ROSTER=[['沈照泉','护卫',9,3,3,1],['沈砚','远援',7,3,1,3],['梁穗','猎户',8,2,2,2],,['哈米德','波斯宝石商',7,2,2,1],['刘玄真','书吏',8,3,2,1],['陶阿慈','医者',7,2,2,1],,['林守潮','傩师',8,2,2,1]];
const INTENTS=['','逼近','截运','分割','封桩','守楼','唤伴','抄后路','乱梆'];
const INTEXT=['','追最近的船员。','优先追携物者，多走一格。','前锋优先追孤立的船员。','守卫封锁目标并防守。','普通前锋和守卫原地迎敌，够不到就防守。','守卫掩护相邻敌人。','前锋追最远的船员，多走一格。','干扰者令目标失衡。'];
const SHIP=['E4','E3','D3','C3','C4','B5'];
const lands=[[],[]],cache={};
for(let b=0;b<=1;b++)for(let i=0;i<(b?7:12);i++)for(let j=0;j<9;j++){
 let c='ABCDEFGHIJKL'[i]+(j+1);if(b&&i>=6-j%2)continue;
 lands[b].push(c);cache[c]=[i+(j%2)/2,j*Math.sqrt(3)/2,i-Math.floor(j/2),j]
}
function dist(a,b){let [,,x,y]=cache[a],[,,u,v]=cache[b];return Math.max(Math.abs(x-u),Math.abs(y-v),Math.abs(x+y-u-v))}
const near=Object.fromEntries(Object.keys(cache).map(c=>[c,Object.keys(cache).filter(x=>dist(c,x)==1).sort()]));
const rocks=['C2','F3','D4'],stones=['B2','B8','C5'];
function visible(a,b,list=rocks){return !list.some(c=>{
 const [x,y]=cache[a],[u,v]=cache[b],[h,k]=cache[c];let low=0,hi=1;
 for(let i=0;i<6;i++){let dx=Math.cos(i*Math.PI/3),dy=Math.sin(i*Math.PI/3),d=(u-x)*dx+(v-y)*dy,w=.4999999-(x-h)*dx-(y-k)*dy;
 if(Math.abs(d)<1e-8){if(w<0)return false}else if(d>0)hi=Math.min(hi,w/d);else low=Math.max(low,w/d);
 if(low>=hi)return false}return true
})}
function draw(n){let r=new Uint32Array(1);do{crypto.getRandomValues(r)}while(r[0]>=4294967296-4294967296%n);return r[0]%n}
const die=()=>draw(10)+1;
function newGame(k,book=initBook(),party=book.party){
 if(!validParty(party))throw Error('须选择一至四名不同船员');
 const l=CASES[k],s={k,b:k===4,round:1,tide:0,traps:[],crew:l.start.split(' ').slice(0,party.length).map((c,i)=>member(party[i],i,c,k,book.claw)),foes:[],items:k==1?{湿册:'F5'}:k==3?{舟簿:'C3'}:k==4?{甲棚:'F3',乙棚:'E7'}:{},ghosts:k==4?['C4','C6']:[],done:[],bonds:{D3:[],D7:[]},bell:0,pulls:0,flags:0,boat:'E4',deck:[],log:[],phase:'',result:null,choices:[],wait:[],ap:0,order:party.map((_,i)=>i),turn:0};
 loadout(s,book);setupScene(s);
 s.foes=l.en?l.en.split(' ').map((e,i)=>npc(s,i,e)):[];
 log(s,l.place+' · '+l.title+'　'+l.turns+' 轮内完成');if(k===12)s.phase='court';else begin(s);return s
}
const log=(s,t)=>{s.log.unshift({r:s.round,t});s.log.length=Math.min(s.log.length,120)};
const units=s=>s.crew.concat(s.foes.filter(e=>e.hp));
const at=(s,c)=>units(s).find(h=>h.c==c||h.tail?.includes(c));
const actor=s=>s.crew[s.turn];
const has=(s,c)=>s.done.includes(c);
const loss=c=>6-(+c[1]-1)%2-'ABCDEFG'.indexOf(c[0]);
const ground=(s,c)=>fieldCells(s).includes(c)&&!wallList(s).includes(c)&&!s.ghosts.includes(c)&&(!s.b||loss(c)>s.tide);
// Only explicitly marked water hexes qualify. Dry mud, rubble and ditches
// use the same stop-on-entry rule, but never grant a curse-based shortcut.
const waterDifficultyByCase = {
 0:['G5'],1:['H3','G6'],2:['F6'],3:['G5'],7:['D2','F5','F6'],8:['D2','G5'],
 9:['F4','D3'],10:['G3'],11:['G6'],16:['H6'],19:['F6'],20:['G5'],
 22:['H3'],24:['G6'],26:['I2'],27:['G5'],32:['D3','G5','H3'],
 33:['D5'],34:['C5'],37:['C5','F4'],39:['G4'],41:['D5'],45:['F2','D5'],
 46:['C5'],47:['D3','D5'],48:['D1']
};
function waterDifficulty(g,c){
 const tagged=g.k===13?(g.tower?['G4','G6']:['F7','I2']):waterDifficultyByCase[g.k];
 return !!tagged?.includes(c)&&g.mud.includes(c)
}
function hasWaterCombat(g,h){return !!h&&!h.enemy&&g.curseStage>=2}
function terrainStopsMove(g,h,c){
 return g.mud.includes(c)&&!(hasWaterCombat(g,h)&&waterDifficulty(g,c))
}
function paths(s,p,limit=99){
 let m=new Map([[p.c,[]]]);
 if(tidePassages[s.k]?.deep===p.c)return m;
 for(const [c,via] of m)if(via.length<limit&&(!via.length||p.enemy||!terrainStopsMove(s,p,c)&&!soul(s,c)))for(const d of near[c]){
  let u=at(s,d);
  if(m.has(d)||!ground(s,d)||u?.tail?.length||u&&u.hp&&!!u.enemy!==!!p.enemy)continue;
  m.set(d,[...via,d])
 }
 return m
}
function moves(s){
 const p=actor(s),run=!p.cargo||s.k>0&&!s.b&&p.hid===2,options={};
 for(const [d,path] of paths(s,p,run&&s.ap>=2?3:1)){
  if(at(s,d))continue;
  // A single dash must end on an unoccupied hex.
  const cost=run&&path.length<=3?Math.min(2,path.length):path.length;
  if(cost<=s.ap&&path.length<=(run?3:1))options[d]={path,cost}
 }
 return options
}

function begin(s){
 const r=s.round;
 if(s.k>=5){roundStart(s);if(s.result)return}
 s.order=s.crew.map((_,i)=>(i+(s.b?0:r-1))%s.crew.length);
 delete s.reserve;s.choices=[];s.fast=[];s.wait=[];s.fighting=[];s.turn=-1;
 if(s.k==1&&s.items.湿册){
  if(r==2){s.items.湿册='E6';log(s,'涨潮，湿册漂到 E6')}
  if(r>=4){delete s.items.湿册;log(s,'水流卷走了湿册')}
 }
 if(s.k==0&&r==3&&!has(s,'F5'))log(s,'水位上涨，现在必须站上 F5 抄读');
 if(s.b){
  for(const h of s.crew){h.limit=h.wet||s.ghosts.some(c=>dist(h.c,c)==1)?3:4;h.wet=false}
  if(typeof dealOrder==="function")return dealOrder(s);
  s.wait=s.order.slice();next(s)
 }else if(typeof dealOrder==="function")return dealOrder(s);
 else if(s.k==0){s.intent=1;weave(s)}
 else{s.phase='plan';s.choices=[]}
}
function plan(s){
 if(s.phase!='plan')return;
 if(!s.deck.length){s.deck=INTENTS.slice(1,[0,3,5,9][s.k]).map((_,i)=>i+1)}
 s.intent=s.deck.splice(draw(s.deck.length),1)[0];if(s.k===17)s.intent=({1:4,3:2,5:1})[s.round]||s.intent;log(s,'敌意图 · '+INTENTS[s.intent]+'　'+INTEXT[s.intent]);
 weave(s)
}
// A round snapshots who can act. A fallen piece cannot spend another piece's turn.
function initiative(s){
 const crew=[...new Set([...s.choices,...s.order])].filter(i=>s.crew[i]?.hp);
 const reserve=s.foes.filter(e=>e.hp&&e.rest!==s.round).sort((a,b)=>Number(a.type==='祭')-Number(b.type==='祭')).map(e=>e.id);
 return {crew,reserve}
}
function weave(s){
 const {crew,reserve}=initiative(s);
 s.wait=crew;s.reserve=reserve;s.enemyDue=s.round%2===0;s.fast=[];
 log(s,'交替行动 · '+(s.enemyDue&&reserve.length?'敌方':'我方')+'先动');
 next(s)
}
function next(s){
 if(s.result)return;
 if(s.cards)return stepCard(s);
 if(s.reserve&&!s.b){
  for(;;){
   while(s.wait.length&&!s.crew[s.wait[0]].hp)s.wait.shift();
   s.reserve=s.reserve.filter(id=>s.foes.some(e=>e.id===id&&e.hp&&e.rest!==s.round));
   if(s.reserve.length&&(s.enemyDue||!s.wait.length)){
    s.enemyDue=false;s.fighting=[s.reserve.shift()];s.phase='enemy';s.turn=-1;return
   }
   if(!s.wait.length){s.phase='end';return}
   s.enemyDue=true;break
  }
 }
 while(s.wait.length){
  const i=s.wait.shift();
  if(i==-1){if(startEnemy(s))return;continue}
  let h=s.crew[i];if(!h.fresh)h.g=0;h.fresh=false;
  if(!h.hp)continue;
  s.phase='hero';s.turn=i;s.moved=false;s.ap=s.b?h.limit:maxAP(h.hid,s.level)-Number(s.fast.includes(i));
  h.hunted=h.human=h.follow=h.pickup=false;
  s.startAP=s.ap;s.committed=false;h.drug=false;
  return
 }
 if(!s.reserve&&s.k==0&&s.phase=='hero'&&startEnemy(s))return;
 s.phase='end'
}
function startEnemy(s){
 s.fighting=s.foes.filter(e=>e.hp).sort((a,b)=>Number(a.type==='祭')-Number(b.type==='祭')).map(e=>e.id);
 if(!s.fighting.length)return false;
 s.phase='enemy';s.turn=-1;return true
}
function chooseCrew(s,i){if(!s.cards&&s.b&&s.phase=='hero'&&!s.committed&&s.ap==s.startAP&&s.wait.includes(i)){s.wait=s.wait.filter(x=>x!=i);s.wait.unshift(i,s.turn);next(s)}}
function finish(s,win,why){if(s.result)return;s.phase='result';s.result={win,why,round:s.round};log(s,why)}
function dropped(s,p){
 if(p.cargo){if(p.cargo=='搭单')s.loose=true;if(!(p.cargo=='湿册'&&s.round>=4))s.items[p.cargo]=p.c;log(s,p.name+'失去'+p.cargo);p.cargo=''}
}
// Deep spaces are deliberately absent from the land movement graph. Their two shore
// entries remain ordinary cells, reachable by walking even without any curse.
const tidePassages={
 37:{banks:['B3','F4'],title:'蒲涧引水渠'},
 39:{banks:['B3','G4'],deep:'F3',title:'搁浅船底'},
 48:{banks:['B3','F4'],title:'桥下暗流'}
};
function breathingLevel(g,h){return h?.hid===9?3:(g.curseStage||0)}
function diveOffers(g,h){
 const route=tidePassages[g.k],level=breathingLevel(g,h);
 if(!route||level<2||!h?.hp||g.phase!=='hero'||g.result)return [];
 const below=route.deep===h.c;
 if(!route.banks.includes(h.c)&&!below)return [];
 const dest=route.banks.filter(c=>c!==h.c);
 if(route.deep&&!below&&level>=3)dest.push(route.deep);
 return dest.filter(c=>!at(g,c)&&(c===route.deep||ground(g,c))).map(c=>({
  id:'dive'+c,c,cost:1,t:(c===route.deep?'下潜停留':below?'上浮至岸':'闭气穿过水道')+' → '+c
 }));
}
// Roll defence and spend ordinary guard first. Only an incoming physical hit
// that still has damage can consume the wearer's once-per-battle soft armour.
function physicalHarm(g,h,n,flat=false){
 if(g.curseStage>=1&&!h.enemy&&!h.softSpent&&!h.softHeld&&h.hp>0&&n>(flat?0:h.g)){
  h.softSpent=true;n--;log(g,h.name+' · 软甲防护抵消 1 点物理伤害（本场已用）')
 }
 return harm(g,h,n,flat)
}
function harm(s,p,n,flat=false){
 const absorb=flat?0:Math.min(p.g,n);p.g-=absorb;
 let damage=Math.min(p.hp,n-absorb);p.hp-=damage;
 if(!p.hp){p.g=0;p.fell=true;dropped(s,p);log(s,p.name+(p.enemy?' 退场':' 倒地'))}
 else if(!flat&&damage>=2&&s.k>=2)p.off=true;
 if(s.crew.every(h=>!h.hp))finish(s,false,'全队倒地');
 return {absorb,damage}
}
const landDone=s=>has(s,'D2')&&has(s,'F2'),bookDone=s=>has(s,'交册');
function interactions(s){
 const p=actor(s),a=[];
 if(!p||s.phase!='hero')return a;
 const add=(id,t,c,cost,reach=1)=>{if(dist(p.c,c)<=reach&&!at(s,c)?.enemy)a.push({id,t,c,cost})};
 const mark=(c,t,r=1)=>{if(!has(s,c))add(c,t,c,2,r)};
 if(s.k===0){mark('D2','抄旧刻');mark('F2','抄木尺');mark('F5','抄水印',s.round<3?1:0);if(s.done.length>=3)add('旗','报旗','B6',2)}
 if(s.k===1){
  mark('D2','勘验旧尺');mark('F2','勘验刻楔');
  if(p.cargo)add('交册','交湿册','B6',1);
  if((landDone(s)||bookDone(s))&&!has(s,'名'))add('名','抄名','B6',2)
 }
 if(s.k===2){mark('C3','点灯');mark('E1','系北缆',0);mark('F5','系南缆',0);if(s.pulls>=2)add('安','安置两户','B6',2)}
 if(s.k===3){
  if(s.flags<2&&s.flagRound!=s.round)add('立旗','立旗','E1',2);
  if(p.cargo){if(dist(s.boat,'B6')<=3)add('公开','交给旧棚','B6',1);if(s.flags==2)add('船户','交给粮舟',s.boat,1)}
 }
 if(s.b){
  if(p.cargo)add('交棚','送至渡口','B5',1);
  else if(!s.out){
   if(!s.white)add('白旗','举白旗','A5',1,0);
   for(const [c,x] of Object.entries(s.bonds))if(x.length<2&&!x.some(([i,r])=>i==p.id||r==s.round)&&loss(c)>s.tide)add('解'+c,'解'+CASES[4].obj[c],c,2)
  }
  for(const c of s.ghosts)add('魂'+c,'叫魂 '+c,c,1)
 }
 if(s.k>=5)sceneActions(s,add);
 if(!p.cargo&&s.k<5)for(const [item,c] of Object.entries(s.items))add('取'+item,(s.b?'接':'拾')+item,c,2,s.b||at(s,c)?.hp?1:0);
 if(p.cargo)for(const h of s.crew)if(h.hp&&!h.cargo)add('递'+h.id,'递给'+h.name,h.c,1,p.hid==2&&[1,2].includes(s.k)?2:1);
 if(s.k===39&&p.c===tidePassages[39].deep&&breathingLevel(s,p)>=3&&!has(s,'G3')){
  // The underside hatch opens onto the same cabin as the contested deck hatch.
  const hatch=a.find(o=>o.id==='G3');
  if(hatch)hatch.t='水下开舱 · 拔底栓';
  else a.push({id:'G3',t:'水下开舱 · 拔底栓',c:'G3',cost:2})
 }
 for(const o of a)discount(s,p,o);return a.concat(diveOffers(s,p))
}
function resultCheck(s){
 if(s.b&&s.out&&s.done.length>=2)finish(s,true,'两棚上岸 · '+s.out+' · 全胜');
 if(s.k==1&&has(s,'名')&&bookDone(s)&&landDone(s))finish(s,true,'两路齐备 · 全胜')
}
function interact(s,id){
 const p=actor(s),o=interactions(s).find(x=>x.id===id);if(!o||o.cost>s.ap)return false;
 if(id.startsWith('dive')){
  p.c=o.c;s.ap-=o.cost;s.moved=true;s.committed=true;log(s,p.name+' · '+o.t+'　−1 精力');return true
 }
 taskGain(s,p,id,o);s.ap-=o.cost;log(s,p.name+' · '+o.t+'　'+o.c);
 if(id.startsWith('取')){p.cargo=id.slice(1);delete s.items[p.cargo]}
 else if(/^递[0-3]$/.test(id)){s.crew[+id[1]].cargo=p.cargo;p.cargo=''}
 else if(s.k>=5)applyScene(s,id,o.c,p);
 else if(id=='交册'||id=='交棚'){s.done.push(s.b?p.cargo:id);p.cargo=''}
 else if(id[0]=='解'){
  s.bonds[o.c].push([p.id,s.round]);
  if(Object.values(s.bonds).every(x=>x.length==2)){s.out='放归';log(s,'绳束松开，母鳄回到河心')}
 }else if(id[0]=='魂')s.ghosts=s.ghosts.filter(c=>c!=o.c);
 else if(id=='白旗')s.white=s.round;
 else if(id=='立旗'){s.flags++;s.flagRound=s.round;if(s.flags==2)p.g=2}
 else if(['公开','船户','安','旗'].includes(id))finish(s,true,({公开:'旧棚留簿',船户:'船户持簿',安:'两户安置',旗:'水位已报'})[id]);
 else s.done.push(id);
 if(s.k===2&&['E1','F5'].includes(id)){addGuard(p,2);log(s,'系紧安全缆 · 得 2 护')}
 resultCheck(s);checkScene(s);return true
}
function hasShield(p){return p?.kit?.武==='盾'||p?.kit?.副==='盾'}
function canCover(s,p,t){
 return !s.b&&hasShield(p)&&!!p.hp&&!!t&&!t.enemy&&t.hp>0&&t.g<2&&dist(p.c,t.c)<=1
}
function action(s,mode,c,claw){
 if(s.phase!='hero'||s.ap<=0)return false;
 const p=actor(s),t=at(s,c);
 if(mode==='skill')return skill(s,c);
 if(mode=='move'){
  const m=moves(s)[c];if(!m)return false;log(s,p.name+'　'+p.c+' → '+c+'　−'+m.cost+' 点');s.ap-=m.cost;p.c=c;s.moved=true
 }else if(mode==='attack'||mode.startsWith('attack@')){
  if(!t?.enemy)return false;
  const id=mode==='attack'?bestMethod(s,p,t,c):mode.slice(7);
  if(!id||reasonToStop(s,p,t,c,id))return false;
  if(claw!=null){if(!canChange(s,p,t)||!Number.isInteger(claw)||!CLAWS[claw])return false;p.claw=claw}
  s.ap-=attacks[id][0];p.striking=id;try{return attack(s,p,t,c)}finally{delete p.striking}
 }else if(mode=='guard'){
  if(!canCover(s,p,t))return false;
  t.g++;s.ap--;log(s,p.name+(p===t?'举盾自守':'举盾掩护'+t.name)+' · 护 +1')
 }else if(mode=='help'){
  if(s.b||p.hid!==6||!p.hp||!t||t.enemy||t.hp||dist(p.c,c)!=1||s.ap<2)return false;
  t.hp=3;if(canLearn(s,p)){talent(s,p);addGuard(t,2)}s.ap-=2;log(s,t.name+'被扶起，恢复至 '+t.hp+' 血')
 }else return false;
 return true
}
function approach(s,e,dest,range,speed,needSight=true){
 if(e.type=='鳄')return moveBody(s,e,dest,e.broken?1:speed);
 const m=paths(s,e),goal=[...m].find(([c])=>(c===e.c||!at(s,c))&&dist(c,dest)<=range&&(!needSight||visible(c,dest,s.walls)));
 if(!goal)return false;
 let [c,path]=goal;
 const stop=path.findIndex(x=>s.traps.includes(x)&&!at(s,x)||s.mud.includes(x)||soul(s,x));
 for(let i=Math.min(path.length,speed,stop<0?99:stop+1)-1;i>=0;i--)if(!at(s,path[i])){e.c=path[i];caught(s,e);break}
 return true
}
function enemyStep(s){
 const actingId=s.fighting.shift(),e=s.foes.find(x=>x.id===actingId),i=s.intent;
 if(!e||!e.hp)return {};
 const from=e.c;e.g=e.type=='鳞'?1:0;
 if(s.k==18&&'军捕'.includes(e.type)&&hunt(s,e)){log(s,e.name+' 追至 '+e.c);return {e,from}}
 let living=s.crew.filter(h=>h.hp),scout=e.k=='锋',tank=e.k=='卫',hold=i==5&&e.k!='扰'&&!e.boss;
 const alone=h=>!living.some(x=>dist(x.c,h.c)==1),pref=h=>i==2||e.type=='匪'||e.type=='渔'||e.type=='官'?!!h.cargo:i==3&&scout?alone(h):false;
 const byDist=(a,b)=>dist(a.c,e.c)-dist(b.c,e.c);
 const targets=living.slice().sort((a,b)=>Number(pref(b))-Number(pref(a))||byDist(a,b)*(i==7&&scout?-1:1)||s.order.indexOf(a.id)-s.order.indexOf(b.id));
 let skip=false,t,roll;
 if(e.type=='守'){skip=true;t=targets.find(h=>canHit(s,e,h))}
 if(e.type=='岩'&&!e.broken&&livingBoss(s)){
  const leader=livingBoss(s);approach(s,e,leader.c,1,e.spd);t=targets.find(h=>canHit(s,e,h));skip=true
 }
 if(!skip&&tank&&i==4&&!e.boss){
  const target=Object.keys(s.obj).filter(c=>!has(s,c)).sort((a,b)=>dist(e.c,a)-dist(e.c,b))[0];
  if(target){approach(s,e,target,at(s,target)&&at(s,target)!=e?1:0,2,false);e.g++;skip=true}
 }
 if(!skip&&tank&&i==6&&!e.boss){
  const other=s.foes.filter(x=>x.hp&&x!=e).sort(byDist)[0];
  if(other){approach(s,e,other.c,1,2);if(dist(e.c,other.c)==1)other.g=2;skip=true}
 }
 if(!skip){
  t=hold?targets.find(x=>canHit(s,e,x)):targets.find(x=>approach(s,e,x.c,stepLimit(s,e),e.spd+Number(i==2||i==7&&scout)));
  if(!t)e.g=1
 }
 log(s,e.name+'　'+from+(from!=e.c?' → '+e.c:' 驻守')+(e.g?'　防守':''));
 if(t&&canHit(s,e,t)){
  roll=attack(s,e,t);
  if(i==8&&e.k=='扰'&&s.crew[roll.seat].hp)s.crew[roll.seat].off=true
 }
 afterEnemy(s,e);
 if(s.k&&s.k<4&&!s.result){
  const peers=s.foes.filter(h=>h.hp&&h!==e&&dist(e.c,h.c)==1);
  const adjacent=living.filter(x=>x.hp&&dist(x.c,e.c)==1);
  if(s.k==1&&scout&&!adjacent.length||s.k==3&&scout&&adjacent.some(alone))e.g=Math.min(2,e.g+1);
  if(s.k==1&&!scout&&e.type!='吏'){let p=targets.find(x=>x.hp&&x.g&&dist(e.c,x.c)<=2);if(p){p.g--;log(s,'涂名 · '+p.name+'失去 1 护')}}
  if(s.k==2&&scout&&peers.length)peers[0].g=Math.min(2,peers[0].g+1);
  if(tank||s.k>=2&&e.k=='扰'){const f=peers.find(h=>h.k=='锋');if(f){
   if(f.off&&!tank)f.off=false;else{const x=s.crew.filter(h=>h.hp).sort((a,b)=>dist(a.c,f.c)-dist(b.c,f.c))[0];if(x)approach(s,f,x.c,1,1)}
  }}
 }
 return {e,from,roll}
}
function flood(s){
 if(!s.out&&s.white!==s.round&&++s.bell>=3){s.out='搁浅';log(s,'城弩三记，母鳄搁浅')}
 resultCheck(s);if(s.result||s.round>=4)return;
 s.tide++;log(s,'第'+s.tide+'潮 · 潮水向左推进一格');
 for(const [name,c] of Object.entries(s.items))if(loss(c)<=s.tide){delete s.items[name];log(s,name+'已淹没')}
 s.ghosts=s.ghosts.filter(c=>loss(c)>s.tide);
 for(const h of s.crew)if(loss(h.c)<=s.tide){
  const from=h.c;h.c=lands[1].filter(c=>ground(s,c)&&!at(s,c)).sort((a,b)=>dist(a,from)-dist(b,from))[0];h.wet=h.everWet=true;log(s,h.name+'落水退到 '+h.c+'，下一轮少 1 点')
 }
}
function endRound(s){
 if(s.result)return;
 if(s.b)flood(s);
 if(s.k>=5)sceneEnd(s);
 if(s.k==2){
  if([2,4].includes(s.round))for(let h of units(s))if(h.hp&&['D5','F5'].includes(h.c)){log(s,'浪涌 · '+h.name+'失去 1 血');harm(s,h,1,true)}
  const cover=c=>s.crew.some(h=>h.hp&&dist(h.c,c)<=1);
  if(s.done.length===3&&cover('E1')&&cover('F5')&&s.pulls<2){s.pulls++;log(s,'两端有人接应 · 同拉 '+s.pulls+'/2')}
 }
 if(s.k==3){
  s.boat=SHIP[Math.min(5,s.round)];log(s,'粮舟驶到 '+s.boat);
  if(s.round==3){let c=lands[0].filter(c=>ground(s,c)&&!at(s,c)).sort((a,b)=>dist(a,'E2')-dist(b,'E2'))[0];s.foes.push(npc(s,s.foes.length,c+'役'));log(s,'援兵从 '+c+' 入场')}
 }
 if(s.result)return;
 if(s.round==CASES[s.k].turns){
  if(s.k==1&&has(s,'名'))finish(s,true,'抄得人名 · 基本胜');
  else if(s.b&&s.done.length&&s.out)finish(s,true,'救出一棚 · '+s.out);
  else if(s.basic)finish(s,true,s.basic+' · 基本胜');
  else finish(s,false,s.k===17?'遁':'轮限已至')
 }else{s.round++;begin(s)}
}
