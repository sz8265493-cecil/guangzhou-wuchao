// 个人线和案簿共享战场。结局、普通委托记录和主线首胜分开存储。
const tales=[
 {name:'桥的另一头',season:'四年秋 · 认亲后',ids:[28],
 scenes:['沈照泉收到半件旧军衣，里缝是她当年替弟弟打的活扣。送衣人替她当过一夜值，从那以后再没人见过他。北窗临街，南窗通水。他说，衣裳挂在哪一边，他就从哪边回来。'],
 test:g=>g.window==='G2',
 ends:[['奇数轮挂北窗','当街相认','人群问逃兵是谁。沈照泉先报了自己的军籍。旧卒走到她身边，把当年换值的缘由说完。','护','带'],['偶数轮挂南窗','水门归家','她留下接船的灯，转身把追兵引向大街。次日，旧军衣洗净叠在她家门槛上。','血','茶']]},
 {name:'空下的一行',season:'二年秋 · 新会之后',ids:[23],
 scenes:['被催账的学徒说，工簿上的押字是自己写的，可按指印的人早死了。沈砚提笔时，他忽然问，若明日堂前有人要他改口，那一夜住哪儿？'],
 test:g=>g.result.why==='入簿',
 ends:[['核对工簿和证词，隔轮盖章','具名入簿','沈砚把自己的名字写在学徒前头。来年再开祠门，两人同坐一条长凳。','护','纸'],['先带证人离开祠堂','迟来的手印','那一行空了半月。学徒安顿好家人，亲自带着一盒印泥叩响船舱。','血','糕']]},
 {name:'断缆与第三声哨',season:'二年新会查断缆 · 三年蒲涧追单耳虎',ids:[22,24,25],
 scenes:['梁穗住过的渡头，如今只剩一块缺角的灶砖。两户人家各拿半根绳来，说是对方先松了手。她比了一下灶台上的旧水痕。那一晚水比人高，岸上的结怎么可能是落水的人解的？','九岁那年，梁穗随父亲进蒲涧。一头左耳残缺的老虎扑倒了他。父亲只吹出两声，她丢下小弓，独自跑出了山。十三年来，她只肯在看得见天的江面讨生活。她在断缆上摸到一个爹教过的结。今天，单耳虎又在溪对岸。她说：「这回我回去。」','旧榕树下站着个只穿一只草鞋的人。他的嘴在说「跟上」，手却拼命往山外指。父亲早已成了虎伥。梁穗得用竹哨叫醒他，再到他身边把当年那句话听完。'],
 test:g=>g.answeredAlive,
 ends:[['先解脱伥父，再退虎','树上有人','父亲挣开伥线，替她指了虎的去路。「阿穗，跑。别回头。」她这才记起当年是爹推了她一把。这一次她回头，看见同伴还在等她。','护','鞋'],['先退虎，再解脱伥父','空山回音','虎倒下了，父亲还在等第三声。「爹，我来接你。」梁穗听见最后那声长哨，终于记起那日父亲把她推向了山外。下山时她走在队尾，一直数到最后一个人也过了渡。','血','茶']]},
 null,
 {name:'空船的价钱',season:'四年春 · 雾港之后',ids:[26],
 scenes:['账房说船上没有活货，不肯出靠岸钱。宰娜卜却在帆角认出一块补丁，是失踪的织工亲手缝的。哈米德把自己的印戒押在岸上，请港工等到退潮。'],
 test:g=>g.result.why==='正点',
 ends:[['第 4 轮内喊港','赶在落锁前','港工撬开假舱底，织工递出的第一件东西是一本更簿。护民战开场已有更簿。','护','带'],['第 5 或 6 轮喊港','留船过夜','舶门已经落锁。宰娜卜守着舱口唱到天亮，底下的人终于肯把木板推开。','血','糕']]},
 {name:'第八根篙',season:'一年冬 · 过峡后',ids:[20],
 scenes:['有人替失踪的船夫写了两份供状，一份说他弃船，一份说他死了。刘玄真把两份都压在钟架下。钟一响，峡里的船就知道往哪里靠。'],
 test:g=>g.ringer===5,
 ends:[['刘玄真亲自鸣钟','自己来答','浑身湿透的船夫进门，听完两份供状，笑着要了一张白纸。刘玄真磨了半宿墨。','血','纸'],['由队友鸣钟','留篙待渡','刘玄真守在岸上，把第八根篙伸出去。船夫攥紧的手里还有半张渡票。','护','茶']]},
 {name:'隔江一剂',season:'三年秋 · 救援后',ids:[27],
 scenes:['两棚人说着同一句梦话，阿慈听出了自家药铺的旧方。她先写好两张服法，究竟哪一岸先收到药，便由哪一岸领着对面揭盖。'],
 test:g=>g.firstDose==='D2',
 ends:[['同轮先西棚、后东棚','西岸点火','阿婆按旧方煎药，阿慈却让她少放一味盐。两岸病人醒来，终于说出了不同的梦。','血','茶'],['同轮先东棚、后西棚','东岸传方','东棚的药童把揭盖的时辰编成童谣。第二天西岸的孩子也会唱了。','护','糕']]},
 null,
 {name:'水底的一格',season:'一年夏 · 查尺后',ids:[19],
 scenes:['林守潮把爪木浸到旧刻线，木背上的鱼鳞恰好少了一片。小时候师父让她刻这片鳞，她嫌难看，偷偷留了白。如今这处留白成了校尺的凭据。'],
 test:g=>g.surveyor===8,
 ends:[['林守潮亲自校零','爪木为尺','她把缺鳞处抵住第一道刻线。昨夜多报的水深，正好能让一条重船搁浅。','护','带'],['队友校零','教人看水','林守潮退开一步。守堤人的女儿照她教的法子数完鳞片，自己升起了旗。','血','纸']]},
 {name:'谁替我应名',season:'四年春 · 鳄战后回庙',ids:[31,32],
 scenes:['井里的孩子会用船上六个人的声音说话。阿绡要找到母亲的断梭，看看她当年如何把一个孩子的名字从潮里织回来。','六个名字只剩最后一线。剪了，母亲留在梭里的声音也要散。留下，父亲得当着众人的面，把藏了多年的末句唱完。'],
 test:g=>g.result.why==='剪',
 ends:[['在井口剪线','歌尽潮平','孩子各自应了名，六人腕上的盐痕消了。阿绡把断梭贴到耳边，只听到自己的呼吸。','血','纸'],['留线交给父亲','有人接唱','父亲唱完末句，六个人的盐痕一齐褪去。帆铺自此留了一盏夜灯，等人上门寻亲。','护','茶']]}
];
const taleExtras=[
 '建议留一人在栈口接人，另一人按挂衣时辰赶到窗下。',
 '盖章与带人离开只能选一条路。完成任一路，都能为听证中的护证省签。',
 '两种结局都获得永久专长「归魂箭」。每轮首次用装备的角弓攻击后，目标两格内护最少的一名同伴得 1 护，若目标是存活的妖则失衡。无需命中。',
 '割痕能打开祠堂东门。证言让催账从第 3 轮延至第 4 轮。两项都查过时，以交绳时选择的证据为准。',
 '正点回港可让护民战开场持有更簿。若已经有更簿，不重复计算。',
 '带一位同伴才有两种鸣钟选择。两种结果都会打开祠堂东门，并让雾港的岸灯提前点亮。',
 '以两筒药同轮送达时的先后顺序为准。之前退回的药不计。',
 '和林守潮的还尺任务一样，完成后大汛战首位获得 1 护，两项不叠加。',
 '带一位同伴才有两种校尺选择。完成后大汛战首位获得 1 护，与封缝不叠加。',
 '两条路都能解除诅咒。辨声改变战斗中的帮助，井口的最后选择决定结局。'
];
const taleOwner=k=>tales.findIndex(t=>t?.ids.includes(k));
const perkText=e=>e[3]==='血'?'生命上限 +1':'开战时 +1 护';
const prizeText=e=>perkText(e)+' · '+SHOP[e[4]][0]+' ×1';
const taleEnd=(b,i)=>tales[i]?.ends[b.personal?.[i]?.end];
const taleLife=(b,i)=>Number(taleEnd(b,i)?.[3]==='血');
// 两位原留守者改随队查验。旧存档中没有主角的战斗依旧可以按普通委托完成。
const taleApply=applyScene;
applyScene=function(g,id,c,p){
 taleApply(g,id,c,p);
 if(g.k===19&&id==='D2')g.surveyor=p.hid;
 if(g.k===20&&id==='D2')g.ringer=p.hid;
 if(g.k===21&&id==='E1')g.highMason=p.hid;
 if(g.k===25&&id==='E5')g.answeredAlive=g.foes[0].hp>0;
 if(g.k===27&&['D2','F2'].includes(id)&&g.doseRound!==g.round){g.doseRound=g.round;g.firstDose=id}
};
const taleGame=newGame;
newGame=function(k,b=initBook(),party=b.party){
 const g=taleGame(k,b,party);
 if(k!==4&&k!==12)for(const h of g.crew){
  const e=taleEnd(b,h.hid);if(!e)continue;
  if(e[3]==='血'){
   if(!h.extraLife){h.hp++;h.max++;h.extraLife=true}
  }else{addGuard(h);h.fresh=!(g.phase==='hero'&&actor(g)===h)}
  log(g,h.name+' · '+e[1]+' · '+perkText(e))
 }
 return g
};
const taleStamp=stampResults;
stampResults=function(g,b){
 const v=g.result;if(v.paid)return;
 const i=taleOwner(g.k),t=tales[i],old=b.harbor?.[g.k];
 taleStamp(g,b);
 if(!v.win||!t||!b.vault)return;
 const states=b.personal??={};
 const attended=g.crew.some(h=>h.hid===i);
 if(states[i]?.end!=null){
  if(old)b.harbor[g.k]=old;
  v.gifts.push('沿用个人结局 · '+taleEnd(b,i)[1]+'（不重复发奖）');return
 }
 if(!attended){v.gifts.push('本次仅结委托 · 带'+ROSTER[i][0]+'重打可结个人剧情');return}
 const track=states[i]??={};
 if(g.k===22){track.rope=b.harbor[22]=old||v.why;v.gifts.push('断缆 · '+track.rope+'，可循哨入山');return}
 if(g.k===24||g.k===31){
  if(!track.first){
   track.first=true;const item=i===2?'糕':'茶';
   b.vault.goods[item]=(b.vault.goods[item]||0)+1;
   v.gifts.push('本章首胜 · '+SHOP[item][0]+' ×1');note(b,t.name+' · '+SHOP[item][0]+' ×1')
  }
  return
 }
 if(t.ids.length>1&&(!track.first||i===2&&!b.harbor?.[22])){v.gifts.push('请先携主角完成个人上章，再挑战下章');return}
 track.end=t.test(g)?0:1;
 const e=t.ends[track.end],item=e[4];
 b.vault.goods[item]=(b.vault.goods[item]||0)+1;
 v.gifts.push(e[1]+' · '+prizeText(e));note(b,ROSTER[i][0]+' · '+e[1]+' · '+prizeText(e))
};

// 复用 2 号人物及既有战场快照。旧档的归魂箭以原战报或新个人结局为准。
const hasEcho=b=>!!(b.harbor?.[25]||taleEnd(b,2));
const mountainGame=newGame,mountainMove=moves,mountainAction=action,mountainShot=attack,mountainScene=applyScene;
newGame=function(k,b=initBook(),party=b.party){
 const g=mountainGame(k,b,party),h=g.crew.find(p=>p.hid===2);
 if(h&&hasEcho(b))h.echoBow=true;
 if(k===25&&h){
  if(b.huntRoad?.way==='林'){
   const c=['E4','D4','D3'].find(c=>!at(g,c)&&ground(g,c));
   if(c){g.traps=[c];log(g,'竹哨 · 认路，在林口 '+c+' 预设一处陷阱')}
  }else{
   const friend=g.crew.find(p=>p.hid===b.huntRoad?.friend)||g.crew.find(p=>p!==h);
   h.bridgeStep=true;if(friend)friend.bridgeStep=true;
   log(g,'竹哨 · 同行，梁穗'+(friend?'和'+friend.name:'')+'首轮各可免费走一格')
  }
 }
 return g
};
moves=function(g){
 const m=mountainMove(g),p=actor(g);
 if(!p||p.hid!==2&&!p.bridgeStep||g.b)return m;
 const bridge=p.bridgeStep&&g.round===1;
 const trail=p.hid===2&&isHunterStage(g.k)&&p.scoutRound!==g.round&&roadCell(g,p.c);
 if(bridge||trail)for(const x of Object.values(m))if(x.path.length===1){x.cost=0;x.free=bridge?'同行':'识路'}
 return m
};
action=function(g,mode,c,claw){
 const p=actor(g),step=mode==='move'&&p&&moves(g)[c]?.free;
 const ok=mountainAction(g,mode,c,claw);
 if(ok&&step==='同行')p.bridgeStep=false;
 if(ok&&step==='识路'&&p.scoutRound!==g.round)p.scoutRound=g.round;
 return ok
};
attack=function(g,a,t,c=t.c){
 const shot=mountainShot(g,a,t,c);
 if(a.hid===2&&a.echoBow&&a.striking==='弓'&&a.echoRound!==g.round){
  a.echoRound=g.round;
  const ally=g.crew.filter(p=>p!==a&&p.hp&&p.g<2&&dist(p.c,c)<=2).sort((x,y)=>x.g-y.g||x.id-y.id)[0];
  if(ally)addGuard(ally);
  if(t.hp&&t.race==='妖')t.off=true;
  log(g,'归魂箭'+(ally?' · '+ally.name+' 得 1 护':' · 两格内无可接应同伴')+(t.hp&&t.race==='妖'?' · '+t.name+' 失衡':''))
 }
 return shot
};
applyScene=function(g,id,c,p){
 mountainScene(g,id,c,p);
 if(g.k===25&&id==='D2')log(g,'竹哨两短一长。「阿穗，跑。别回头。」');
 if(g.k===25&&id==='E5'){g.obj.E5='归处';log(g,'「爹，我来接你。」伥父解脱，停止引路和护虎。')}
};
