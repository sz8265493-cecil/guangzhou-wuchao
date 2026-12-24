// 主线编号与存档键分离。新战场沿用对应岸线，障碍、部署与交互单列。
const bonusGoals={
 29:['D2 殓布单 · 在本格或邻格花 2 点拾取，随队登船。获纸灯 ×1。原单可在 02 补录湿册或留到 31 加开渡船。','E5 老船工 · 同格或相邻花 2 点接人，随队登船。获藤肩架 ×1，老船工可在 01 稳船或 04 守缆。登船时自动交付，胜利才领奖，每项仅领一次。'],
 1:['拿湿册送 B6，并勘验 D2、F2，再抄名。两路齐备全胜，首胜额外 100 文。'],
 4:['把 F3、E7 两棚都送到 B5 并让母鳄离场，可提前全胜，首胜额外 100 文。'],
 5:['站上 C3 拾石契，在第二名石工交付前送回 B6。获匠契，首胜额外 100 文。'],
 6:['站上 D2、E5 各卸楔两次，开启便道并获匠契，首胜额外 100 文。'],
 7:['两名行旅全部送回 B6，获得渡名，首胜额外 100 文。'],
 8:['B2、E5 两张牌都验完再交单，获得渡名，首胜额外 100 文。'],
 10:['开 E1 泉闸、在 E5 拔塞两次，再抄 C4 工号。救人并留号，首胜额外 100 文。'],
 11:['问名前多跑一趟，把两名船工和封匣全部送到栈口。两人到港让听证「护证」少用一签，封匣让「追押」少用一签。全带回可兼得。'],
 13:['第 4 轮结束前击退登楼鳄，首胜额外 100 文。'],
 18:['三户全部撤走可获全胜，首胜额外 100 文。']
};
const chaptersPlus={
44:[6,'石灰上的脚印','端溪窑道','暮春',5,'D3 F4','F5 G3','E3役 G5班 E2脚 H3吏','E5印鞋样 G2比窑砖 D2敲石壁','顺序','石场的人说，那个失踪的学徒从没上过工。沈砚却认得灰里一串歪脚印。','跟着鞋钉印查到窑道，隔墙敲出学徒的工号。','石壁下面有人回了三下。隔了一会儿，那人又敲了一下，催他们快走。'],
45:[8,'黑水浮标','新会外渡','初秋',5,'D4 F4','F2 D5','G2渔 G5卫 E3蛙 E5蟆 H4匪','E2挪红标 F5挪白标','同轮','窑道尽头的渡号刻在了新会的运石船上。你们跟船顺西江而下，转进新会水网。前船顺着浮标拐了个弯，一头扎进没有灯的水巷。','趁两枚浮标一起露出水面，让两人同轮把它们移回旧位。','水巷尽头有两条船同时答号。往左可点灯救人，往右能查渡牌。只能赶上一边。'],
33:[1,'桥洞里的信','西濠','夏末',5,'D3 E5','D5','F3匪 G2吏 G5役 E4脚','F2拆信 B5送信','接力','从石门回城时，换尺人的小船在西濠拐了个弯。桥底漂出半只油纸封，信角是沈砚的笔迹。他分明没写过这封信。','信使还在北拱下。抢在收信人之前拿信，交给南岸接应的同伴。','有人从旧工簿上拓去了签字。信里催船户今晚撤掉两岸缆灯。'],
34:[7,'灯船追印','峡口下滩','冬末',5,'D4 F3','C5 G4','G3教 F4卫 E2役 G6匪','E2照北舷 F5照南舷','截首','粮舟的灯号又亮了一遍。这一回，下游还有一条一模一样的船。','照亮两舷，拦下正在刮掉船印的教徒，查清哪艘船先出了港。','宰娜卜用两枚铃压住拓片，两船的缺口严丝合缝。船印用的是端溪新石。'],
35:[5,'塌窑留缝','端溪南窑','夏',5,'D3 E4 H3','D5 G3','F2班 G3卫 F5役 H5脚 E3吏','E2撑北梁 F5撑南梁','守点','石场工号喊齐了，窑底却还有敲击声。工头让大家把最后一道缝也填上。','分开撑住两根梁，守到窑底的人钻出。','小徒弟怀里揣着一袋干灰。他沿地下水道走了一夜，出口的石上刻着新会渡号。'],
36:[8,'仓里两本账','新会转仓','冬',5,'D4 F3','E5 H4','G2匪 F4吏 G5教 H3卫 E3渔','E5核货签 G2对船号 C3存底','顺序','梁穗认出渡口的船。她当年送的是药，仓里的账上却写着殓布。','先核实货签，再对船号，把底账送回掌柜手里。','药铺盖章那天，船还在蒲涧装泉水。救你们的人说，他也在泉边见过这条红绳。'],
37:[9,'逆水开渠','蒲涧山脚','夏末',5,'D4 F3 H4','C5 F4','G2蛙 E3蟆 F5鳞 G4溺 H5蛙','D2开上闸 G3泄水 E5转渠','顺序','守泉人说，水在往山上走。刘玄真把一撮木屑撒进渠里，木屑果真贴着石阶往上爬。','按上闸、泄水口、转渠的次序操作，让积水绕过城西。','渠底露出两条拖痕。尽头两座工棚正往下沉，棚脚上都系着红绳。'],
38:[14,'断梆救闸','西闸外楼','秋末',5,'C4 E3 G4','D5 H4','G3教 E4伥 F2卫 H5魅 F5匪','E2拆上梆 G5拆下梆','截首','才送走工棚里的人，闸上又有人敲了三下。江心那座楼跟着转了三次。','拆掉两架传声梆，击退领梆的教徒。','岸上的梆都哑了，江心还有一声。木楼抬起一双眼睛，朝城闸游来。'],
39:[11,'船底的活口','封舶码头','初夏',5,'D3 F4 H2','F5 G4','G3教 G5匪 E2卫 E4渔 H4吏','G3开舱 C5安置','接力','从扶胥返广州，押送封匣的小船刚到城南码头就搁了浅。底板下传来三短一长，宰娜卜认得船匠的求救声。','先打开舱门，把人送至岸亭，交给另一位同伴安置。','活下来的船匠把刻坏的印模交给刘玄真。听证那天，他愿意指给大家看刀痕。'],
40:[15,'粥簿留白','施粥棚','秋',5,'D3 E5 H3','E4 G5','F2吏 E4军 G5教 H4卫 F4捕','E2抄北册 F5抄南册','同轮','听证散了，施粥棚却多了两名抄手。领粥的孩子们被挨个问了乳名。','两棚同一轮换册，派两人同时抄下名单。','多出来的一列全是生者的小名。每个人名后面，都留着填死者名字的空格。'],
41:[7,'截住传名舟','东濠口','冬',5,'C4 F3','D5 H4','G3教 E3咒 F5魅 H5匪 G2卫','E2收北牌 G5收南牌','截首','城门落锁，一个孩子却用阿慈的声音叫开了水关。送牌人正想混着渡客出城。','收回两块过关牌，拦住教徒。','牌背刻着三处地名。排头是更楼。两块牌拼拢，边上还有两个小字，只认得一个「新」。沈砚在更簿里找到自己的名字，下面又有人写了一遍。'],
42:[17,'拒马外的灯','外郭南野','深秋',5,'D3 E4 G3 I5','E5 G4','F2军 H3卫 F5捕 G4教 H6蛙 G2蟆','E2点北灯 G5点南灯','守点','三盏灯齐了，城外的难民却看不清哪条路通城。有人在拒马后面举起了相反的旗子。','分兵在拒马外点灯，守住两条进城小径。','最后一辆独轮车推过来，车底钉着一页愿疏。主祭把祭坛摆在了守军营后。'],
43:[18,'营后还名','城下祭场','初冬',6,'C4 E3 F5 H4','D5 F4','H3教 G2军 F4鳞 G5魅 E4卫 H5吏','D2揭祭纸 G5换回名字 F2断祭绳','顺序','林守潮在三呼声里听见了第四个声音。一个小女孩反复说着，爹，我不回去。','从祭纸上找出孩子真名，解开代祭，再断开通往主坛的红绳。','那是主祭早夭的女儿。纸背只有一句话，拿满城的名字补齐那条沉船。城下有人开始答话。']
};
const jobsPlus={};
for(const [key,[ref,title,place,season,turns,walls,mud,en,targets,mode,intro,story,ending]] of Object.entries(chaptersPlus)){
 const k=+key,points=words(targets).map(t=>t.slice(0,2)),sum=words(targets).map(t=>t.slice(0,2)+' '+t.slice(2)).join('、');
 const how={顺序:'依次完成 '+sum,接力:'按顺序完成 '+sum+'。两处须由不同船员操作，先办完第一处即可分头接应',同轮:'两人同轮分别完成 '+sum+'，轮末只完成一处会作废',截首:'完成 '+sum+'，并击退教徒，次序不限',守点:'完成 '+sum+'。第 3 轮起，任一轮末两处各有站立的船员在 1 格内，且目标格没有敌人'}[mode]+'。';
 const tip='每处相邻或同格花 2 精力。敌人占住目标格时须先赶走。';
 scene(k,title,place,season,turns,'A2 A5 B3 B4',walls,mud,en,targets,'','',story,[how,tip],ending);
 fields[k]={...fields[ref],name:place,block:[],soft:[],deploy:[],tip:story};
 jobsPlus[k]={points,mode,intro,how,tip};
}
// 红线支线不占五年主线关位。前两场的孩子占用携带栏，允许中途交接和重新救起。
const redTideCases=[
 ['港上失人','扶胥外港',26,'D3 E4','C5','G3鲛 E5渔 F6溺',
  'D2松缆 B5接应船','F3落水的孩子',
  '天没亮，摆渡人的小女儿独自摇着空船回来。她把一截绳塞进你们手里。另一头还拴在翻船上。',
  '桅杆压住了舱口。孩子听见你们，开始一下一下拍船底。',
  '在 D2 松缆，再接起 F3 的孩子并送到 B5。松缆和接人各费 2 精力，送上船费 1；均可相邻。持人者可交给同伴。',
  '岸上点过人数。有人以为颈边被绳磨破了，转身才看见同伴颈侧也横着一道红线。'],
 ['退潮见窟','新会外渡',7,'F2 F4','D3 D5','G5鲛 F6溺 H2鳞 F3渔',
  'E3开滩门 B5接应船','G4老妇之孙',
  '退潮后，孩子指出一道只露出半扇的木门。里面有人隔着门数数，每数到七，就从头再数。',
  '门后的老妇让孙儿先走，把他的鞋系在自己手腕上。「下回还来找我。」',
  '在 E3 打开滩门（2 精力，落石造成 2 点物理伤害，可抵护）；接起 G4 的孩子（2），送到 B5（1）。均可相邻。',
  '那双鞋留在洞里。上岸的孩子摸了摸你颈侧，说这条是新的。灯下，两条红线清清楚楚，仍未张开。'],
 ['无风之夜','扶胥旧栈',26,'D2 D3 D4 D5 D7 D8','D1 D6','G3鲛 F6渔 H5溺 G2鳞',
  'F3解拖缆 E5截白枝 B5接应船','',
  '港里没有风浪，却有一艘不点灯的船来接人。水手撑着岸边的竹篙，谁也没有问价。',
  '拖缆直通北栈，南栈有个装白枝的湿篓。断栈把两岸隔开，北头 D1 还剩一道泥脊，南头 D6 横着一块跳板；桥下另有一条通向东岸的暗流。',
  '站上 F3 解拖缆、站上 E5 截白枝，各费 2 精力，顺序不限。截枝者携白枝回 B5 交付（1 精力），任务才完成。可绕 D1 涉水泥脊或 D6 泥岸跳板；有水下战斗天赋者可连续通过 D1；水口 B3 与 F4 可双向通行，从任一端花 1 精力穿水道，须在另一端换气。',
  '绳落水，船停了。颈侧长出第三道红线，三道一起张开成鳃。你们游过船底确认最后一人上岸，红痕自此不再增长。孩子交来一小截白枝：「洞里的人叫祂海神。」']
];
for(const [i,row] of redTideCases.entries()){
 const [title,place,ref,walls,mud,en,obj,items,intro,story,how,win]=row,k=curseIds[i];
 scene(k,title,place,'',5,'B3 A5 B2 B4',walls,mud,en,obj,items,'',story,[how,'任务格被敌人占据时须先清场。可在序章后随时接取，离开支线仍可继续主线。'],win);
 CASES[k].time='可选委托 · 红线其'+'一二三'[i];
 // Rebuild the old pier and cave from the shoreline outline. Gaps in the
 // reused maps include F3 (the wreck) and H2 (the cave guard's landing).
 const layout=fields[ref];
 const restored=k===47?'H2':'F3';
 fields[k]={...layout,cells:[...new Set([...layout.cells,restored])],name:place,block:[],soft:[],deploy:[],tip:how};
}
const setupBeforeRedTide=setupScene;
setupScene=function(g){
 setupBeforeRedTide(g);
 if(curseMission(g.k))g.redTideRevision=2
};
ROUTE[46]=[47];ROUTE[47]=[48];
function redTideOrders(g,add){
 const p=actor(g);
 if(g.k===48){
  for(const c of ['F3','E5'])if(!has(g,c)&&(c!=='E5'||!p.cargo))add(c,g.obj[c],c,2,g.redTideRevision===2?0:1);
  if(has(g,'F3')&&p.cargo==='白枝')add('交白枝','交付白枝','B5',1);
  if(!p.cargo&&g.items.白枝)add('取白枝','捞回白枝',g.items.白枝,2);
  return
 }
 const gate=g.k===46?'D2':'E3';
 if(!has(g,gate)){add(gate,g.obj[gate],gate,2);return}
 if(p.cargo)add('送上船','送'+p.cargo+'上接应船','B5',1);
 else for(const [name,c] of Object.entries(g.items))add('取'+name,'接起'+name,c,2)
}
const pendingPoints=g=>{
 const {points,mode}=jobsPlus[g.k],todo=points.filter(c=>!has(g,c));
 return ['顺序','接力'].includes(mode)?todo.slice(0,1):todo
};
const onStation=(g,c)=>watch(g,c)&&!at(g,c)?.enemy;
const beforeOrders=sceneActions,beforeApply=applyScene,beforeCheck=checkScene,beforeEnd=sceneEnd;
sceneActions=function(g,add){
 if(curseMission(g.k))return redTideOrders(g,add);
 const j=jobsPlus[g.k];if(!j)return beforeOrders(g,add);
 if(['同轮','接力'].includes(j.mode)&&g.clerk===actor(g).id)return;
 for(const c of pendingPoints(g))add(c,g.obj[c],c,2)
};
applyScene=function(g,id,c,h){
 if(curseMission(g.k)){
  g.done.push(id);
  if(g.k===48&&id==='E5')h.cargo='白枝';
  if(id==='送上船'||id==='交白枝')h.cargo='';
  if(g.k===47&&id==='E3'){
   const hit=physicalHarm(g,h,2);log(g,'滩门滑开，落石砸在'+h.name+'肩头，失血 '+hit.damage+'。')
  }
  return
 }
 if(!jobsPlus[g.k])return beforeApply(g,id,c,h);
 g.done.push(c);g.clerk=h.id
};
checkScene=function(g){
 if(curseMission(g.k)){
  if(g.k===48?has(g,'交白枝'):has(g,'送上船'))finish(g,true,CASES[g.k].title+' · 人已上岸');
  return
 }
 const j=jobsPlus[g.k];if(!j)return beforeCheck(g);
 if(pendingPoints(g).length||j.mode==='守点'||j.mode==='截首'&&living(g,'教'))return;
 finish(g,true,CASES[g.k].title+' · 完成')
};
sceneEnd=function(g){
 const j=jobsPlus[g.k];if(!j)return beforeEnd(g);
 if(j.mode==='同轮'&&pendingPoints(g).length){g.done=g.done.filter(x=>!j.points.includes(x));delete g.clerk;log(g,'换册 · 两处需要同轮抄写')}
 if(j.mode==='守点'&&!pendingPoints(g).length&&g.round>=3&&j.points.every(c=>onStation(g,c)))finish(g,true,'两路守住')
};

// 同一轮内有机会打断配合。援兵和初始部署共用同一套规则。
const teamwork={
 脚:['吏','抄手报位'],役:['卫班','借阵追击'],匪:['教渔','封路夹击'],乱:['乱','一拥而上'],蛙:['蟆','应鼓扑击'],溺:['魅','水下拖拽'],伥:['教魅','应声偷袭'],军:['将官都','听令合围'],捕:['官将巡','照册拿人'],鳞:['蛙蟆','逐浪'],渔:['匪','堵船'],教:['伥','借影']
};
for(const [type,[partners,name]] of Object.entries(teamwork))if(type!=='乱')BEST[type][9]+=name+' · 2 格内有未失衡的'+[...partners].map(x=>BEST[x][0]).join('或')+'时，自己未失衡则威力 +1。敌方每轮最多协同两次。';
const commandPair={罗:'魅',符:'伥',石:'鳞',祭:'铃咒岩'};
for(const [t,companions] of Object.entries(commandPair))BEST[t][9]+='每轮首次受击前，场上每有一种仍能行动的'+[...companions].map(x=>BEST[x][0]).join('、')+'，获得 1 护，最多 2 护。首领或帮手失衡、削弱可打断。';
const veteranNpc=npc,linkAttack=attack;
const scaledEnemies=true;
const rankOf=t=>'鳄虎祭'.includes(t)?'首领':'班将罗符石岩巡都'.includes(t)?'精英':'普通';
// 每个坐标是该场战役专用的增援位置。不会对既有存档中的战场补人。
const extraPacks={
 29:'J4役 G5匪',0:'G2脚 I4乱',1:'H3役 F4匪',33:'G4匪 F6脚',2:'G2乱 F2渔',3:'G1役 F6教',34:'G4匪 H5役',
 5:'I3役 F6脚 G2脚',6:'A3役 B5脚 D6役',44:'I3役 H4脚 E6脚',35:'H2役 G6脚 G4役',
 45:'H2渔 F2蛙 F6蛙',7:'I3蛙 F6役 G4蛙',8:'I3蛙 G4役 F5蛙',36:'H2匪 F6匪 G4渔',
 9:'H2伥 H3蟆 G6伥',10:'A3伥 B2蟆 C6伥',37:'G5蛙 G6溺 F2溺',38:'G2伥 H6匪 G6伥',
 30:'G3溺 G5溺 H2蛙 H6蛙',11:'J3伥 G6溺 H5伥 I6溺',39:'G2匪 G6匪 G4渔 I5渔',
 40:'H2军 G3捕 G6军 G4捕',41:'F2匪 G4匪 H4魅 H6魅',
 14:'H2溺 F6溺 G2教 G4教',15:'H2伥 H6役 F6伥 I6役',16:'F4伥 G4脚 G6伥 H2脚',
 42:'I3军 I4捕 H2蛙 J5蛙',43:'I3军 G4军 F3魅 I5魅',17:'H4教 H6教 H7教 G6伥 G4伥 G7伥',
 18:'H5军 I7捕',19:'G2脚 G4吏',20:'H2脚 G3吏',21:'H2脚 I4脚',22:'J2役 G4脚',26:'J2脚 H3役',
 27:'F3乱 H4乱',28:'H2役 I4脚',31:'H3蛙 H4蛙',32:'H4溺 G4伥'
};
if(scaledEnemies)for(const [k,more] of Object.entries(extraPacks))CASES[k].en+=' '+more;

npc=function(g,i,code){
 const e=veteranNpc(g,i,code),y=yearOf(g.k);
 e.grade=rankOf(e.type);
 if(!scaledEnemies||e.type==='鳄'||tiger(g))return e;
 if(e.grade==='普通'){
  e.max=e.hp=Math.min(4,Math.max(2,e.hp-1)+Number(y>=3&&!['蛙','乱','脚'].includes(e.type)));
  e.atk=Math.min(2,e.atk);e.ac=Math.min(7,e.ac)
 }else{
  e.max=e.hp=e.grade==='首领'?e.max+Math.max(2,y):Math.max(6,e.max+1)+Math.floor(y/2);
  if(e.atk<3||e.atk===3&&y===4)e.atk++;
 }
 return e
};
function partner(g,a){
 const pair=teamwork[a.type];
 if(!scaledEnemies||!pair||a.off||a.broken||g.k===29||tiger(g)||g.chainRound===g.round&&g.chainCount>=2)return;
 return g.foes.find(e=>e!==a&&e.hp&&!e.off&&!e.broken&&pair[0].includes(e.type)&&dist(a.c,e.c)<=2)
}
attack=function(g,a,t,...args){
 const ally=a.enemy&&partner(g,a);
 if(!ally)return linkAttack(g,a,t,...args);
 if(g.chainRound!==g.round){g.chainRound=g.round;g.chainCount=0}
 g.chainCount++;a.atk++;
 const text=ally.name+' 配合 '+a.name+' · '+teamwork[a.type][1]+'，威力 +1';
 try{const v=linkAttack(g,a,t,...args);v.detail=text+'　'+v.detail;log(g,text);return v}finally{a.atk--}
};

// 守点压制不封死任务。结算后截击，护可抵消，队友贴身掩护可免。
const sentries='卫班军教鳞将渔守岩';
for(const type of sentries)BEST[type][9]+='守点 · 第二年起主线中，每轮首次阻截相邻无同伴掩护的办事者，造成 2 伤，可抵护。失衡时无法阻截。';
function intercept(g,p){
 if(!scaledEnemies||!p||p.c===tidePassages[g.k]?.deep||yearOf(g.k)<1||sideKey(g.k)||g.k===13||g.b||g.crew.some(x=>x!==p&&x.hp&&dist(x.c,p.c)<=1))return;
 return g.foes.find(e=>sentries.includes(e.type)&&e.hp&&!e.off&&!e.broken&&e.checkedAt!==g.round&&dist(e.c,p.c)===1)
}
const doOrder=interact;
interact=function(g,id){
 const h=actor(g),e=!/^递[0-3]$|^dive/.test(id)&&intercept(g,h);
 const ok=doOrder(g,id);
 if(ok&&e&&!g.result&&h.hp&&e.hp){
  e.checkedAt=g.round;const v=physicalHarm(g,h,2);log(g,e.name+' 阻截 '+h.name+'，失血 '+v.damage+'。贴邻同伴或先使敌人失衡可免。')
 }
 return ok
};

// 营地记录跟随存档。每个谜底只在对应关卡通关后展开。
const mysteries=[
 [33,40,'姐姐为何怕人在粥棚点她的名？','当年替她值夜的旧卒被写进了死者栏。她一直领两份粥，一份放在桥头等他回来。'],
 [1,44,'沈砚没去过西濠，换尺人怎么有他的手书？','旧工簿压在油纸下面，一笔一划都能拓走。他从歪脚印认出学徒，孩子揭下窑砖后的油纸，连那一撇错字也透到了纸背。'],
 [2,45,'船童只吹了两声，梁穗为何折回？','两声是父亲教她的逃生信号。十三年前她跑了，这回她想当那个回头接人的大人。去蒲涧能听见第三声。'],
 [-1,-1,'旧项','一船两号。每当她交药，对岸便有人用另一张渡牌领走一船殓布。'],
 [34,39,'哈米德为何让宰娜卜把双铃分开称？','她从一枚铃中抖出石粉。造假者借铃传印模，船匠认出了他刻歪的那一角。'],
 [5,35,'刘玄真为何坚持让石工报两遍名？','第二遍他背对工棚听。人人都回来了，山腹里却有人敲了第四下。'],
 [7,36,'两岸病人隔江做同一个梦，药方有误吗？','阿慈换过三次药，只有送牌人被拦下的那夜，两岸才各自做梦。借来的声音沿船路走。'],
 [44,35,'学徒明知窑要塌，为什么还要敲第四下？','多的一下是催人避水。孩子在窑底发现了暗渠，怕赶来救他的师父跟着淹死。'],
 [0,41,'林守潮为何只数梆声，从不跟着敲？','木爪上的旧刻记录着引龙的拍子。她怕补上最后一声，会替楼上那人把巨鳄叫到闸前。'],
 [13,30,'庙中的侍女为什么能听见水下有人喊名？','阿绡是半鲛。她能听出孩子在替船上六人应名。她没有说母亲为何留下一支断梭。']
];
const relics={篷:['油篷短褂','防',0,'开场得 2 护（滑页与听证除外）。每战一次翻牌后可提前一位。'],藤:['编藤护肩','防',0,'每轮首次被相邻敌人攻击时，多掷 2 枚防御骰。'],绡:['潮绡外衫','防',0,'被鬼或妖攻击时多掷 1 枚防御骰。']};
Object.assign(SHOP,relics);Object.assign(charges,{篷:0,藤:0,绡:0});
const milestones={
 33:['篷','首胜装备 · 油篷短褂'],2:['','梁穗成为猎户，解锁识路、设伏'],34:['','解锁全队行动 · 相互照应'],35:['藤','首胜装备 · 编藤护肩'],36:['','相互照应可同时清除同伴的失衡'],13:['','骑者调令 · 回庙追查骑手'],30:['绡','阿绡入队 · 获得潮绡外衫'],12:['','听证选择决定破城时的支援'],41:['','相互照应每战可以用两次'],17:['','开放后日谈 · 第二份名簿']
};
const rankGift={3:'传承生效 · 角色页查看各自许可与专长',7:'开启进修 · 每人从两条路线中选一条',10:'进修每战可在不同轮发动两次'};
const levelTip=b=>teamLevel(b)>=10?'已满级':('再过 '+(teamLevel(b)*3-xp(b))+' 关升至 '+(teamLevel(b)+1)+' 级');
function grantRelics(b){
 if(!b.vault)return;
 for(const [key,[id]] of Object.entries(milestones))if(id&&cleared(b,+key)&&!supply(b,id)){b.vault.goods[id]=1;note(b,'首胜 · '+SHOP[id][0])}
}
const settleCampaign=stampResults;
stampResults=function(g,b){
 const k=g.k,v=g.result;if(v.paid)return;
 const old=teamLevel(b),first=!cleared(b,k);
 settleCampaign(g,b);
 if(!v.win||!mainPath.includes(forkOf(k)))return;
 v.level=teamLevel(b);v.up=old<v.level;
 if(!first){v.gifts.push('已记历练，重打或另走一路不重复计入');return}
 grantRelics(b);
 v.gifts.push('历练 +1（'+xp(b)+'/30） · '+levelTip(b));
 if(v.up&&rankGift[v.level])v.gifts.push(rankGift[v.level]);
 if(milestones[k])v.gifts.push(milestones[k][1]);
 for(const [i,[q,a,ask,answer]] of mysteries.entries()){
  if(activeCrew.includes(i)&&(forkOf(k)===q||k===a))v.gifts.push(ROSTER[i][0]+(cleared(b,a)?' · 揭晓　'+answer:' · 疑问　'+ask))
 }
};
const embark=newGame,pastSkills=skillOptions,pastSkill=skill,pastAttack=attack;
newGame=function(k,b=initBook(),party=b.party){
 const g=embark(k,b,party);
 if(!g.b&&k!==12){
  g.aidLeft=cleared(b,34)?(cleared(b,41)?2:1):0;g.calm=cleared(b,36);
  for(const p of g.crew)if(p.kit.防==='篷'&&k!==25){addGuard(p,2);p.fresh=actor(g)!==p}
 }
 return g
};
skillOptions=function(g){
 const a=pastSkills(g),p=actor(g);
 if(g.aidLeft&&p&&g.phase==='hero'&&g.ap&&g.aidAt!==g.round)for(const h of crewNear(g,p))if(h.g<2||g.calm&&h.off)
  a.push({id:'aid'+h.id,label:'照应'+h.name+' · +2 护'+(g.calm?'，解失衡':'')+'（余 '+g.aidLeft+'）',cost:1,h});
 return a
};
skill=function(g,id){
 if(!id.startsWith('aid'))return pastSkill(g,id);
 const o=skillOptions(g).find(x=>x.id===id);if(!o)return false;
 g.ap--;g.committed=true;g.aidLeft--;g.aidAt=g.round;addGuard(o.h,2);o.h.fresh=true;
 if(g.calm)o.h.off=false;log(g,actor(g).name+' 照应 '+o.h.name);return true
};
attack=function(g,a,t,...args){
 if(!a.enemy){
  if(scaledEnemies&&commandPair[t.type]&&!t.off&&!t.broken&&t.shelterAt!==g.round){
   t.shelterAt=g.round;
   const n=[...commandPair[t.type]].filter(x=>g.foes.some(e=>e.type===x&&e.hp&&!e.broken&&!e.off)).length;
   if(n){addGuard(t,n);log(g,t.title+' 得同伴掩护，现有 '+t.g+' 护')}
  }
  return pastAttack(g,a,t,...args)
 }
 const p=protect(g,a,t),r=p.kit?.防;
 const n=r==='藤'&&p.vineAt!==g.round&&dist(a.c,p.c)===1?2:r==='绡'&&a.race!=='人'?1:0;
 if(!n)return pastAttack(g,a,t,...args);
 if(r==='藤')p.vineAt=g.round;
 p.def+=n;
 try{const v=pastAttack(g,a,t,...args);v.detail=SHOP[r][0]+' +'+n+' 防御骰　'+v.detail;return v}finally{p.def-=n}
};
