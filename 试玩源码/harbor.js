// V4 委托与新故事。新增场景沿用行动、地形、背包、轮末和战报接口。
const PORT = 19;
const visiting = g => g.k >= PORT&&g.k<33;
const quayIds = Array.from({length:14},(_,i)=>label(i+19));
const jobs = {};
function harbor(k,place,title,r,start,rocks,mud,foes,obj,items,story,goal,detail,win){
 scene(k,title,place,'',r,start,rocks,mud,foes,obj,items,'',story,[goal,detail,'任务点被敌人占据时，须先清场。未注明距离时，本格或相邻均可。'],win);
 const l=CASES[k];l.time=k===30?'第四年 · 春 · 回庙':k===29?'序章':'个人剧情';l.lose='潮水又涨了一尺。可回航图整备后重来，主线进度保留。';
 ROUTE[k]=[];jobs[k]=l;
}
BEST.虎=['蒲涧单耳虎','妖',22,9,3,7,3,1,'锋','头尾共用生命。第 2 轮回首，其他轮若只有尾边有人也会回首。'];
BEST.鲛=['夺簿鲛人','妖',4,4,2,7,3,1,'锋','先追赶持簿者。退去后留下渡牌。'];
const stone='C2 D4 F3', pier='B2 B5 A3 A5', lampFoes='F4吏 G4脚 E2役 G1脚';
harbor(19,'石门','汛前还尺',5,pier,stone,'','E3脚 E5脚 G4吏','D2旧尺脚 B6旗台','F2备用尺',
'守堤人递来一根空尺。「我这一笔写下去，后村的船今夏都照它过。」',
'取 F2 尺装回 D2，隔轮校零，再到 B6 报旗。','站上 F2 取尺。有队友占格可邻取。校零时须有队友或自己站在 D2。第 3 轮起 D3 成泥。','守堤人写下今日水位，签下石门第一道零线。');
harbor(20,'清远峡','留篙过峡',5,'C6 E6 B6 F6','D1 C1 F1','C2 F2','A3脚 G3吏','C3西灯 F3东灯 D2钟架 D5篙架','',
'庙祝拿干草裹住长篙。「峡口的灯给船看。庙里的灯给过水的人看。」',
'点亮 C3 和 F3，在 D2 鸣钟，下一轮末起护 D5。','鸣钟引来 A1 追兵。留一人在 D5 或邻格，篙架上不能有敌人。','长篙挂上梁。以后夜船过峡，钟响就有人来接。');
harbor(21,'端溪','石灰封缝',5,'A2 B5 A3 A5',stone,'','E3卫 F4脚 G2吏','C3灰篓 E1高缝 E5低缝','C3甲灰 C3乙灰',
'文榫将石灰分成两篓。两道布条，一道干透，另一道还在滴水。',
'到 C3 分取两把灰封 E1、E5。第 3 轮末起分守验缝。','同格取灰，有同伴在可邻取。两个不同的人守在两缝旁。第 2、4 轮末 D5 回潮失 1 血。','工人从缝里抽出两片干布。文榫把学徒的名字填进复工单。');
harbor(22,'新会','查一根断绳',5,'B2 B6 A4 A5',stone+' B4','','F4役 F1脚 E2吏','E5岸桩 B6渡棚 C1看渡人','C3绳头',
'绳子一头被磨得发亮，另一头断得很新。船家为谁先松手吵了一夜。',
'取 C3 绳，持绳比 E5 桩或派人问 C1，再带绳回 B6。','第 3 轮 B4 撤栏，E4 成泥。两项皆查可自选留证。割痕开东门，证言延迟催账。','绳头和证词分装进两个布袋。证人在渡棚等你。');
harbor(23,'新会','祠堂对号',5,'B6 D6 E6 F6','D1 B2 E2','C5 E5','','C3工簿 F3证词 D2神龛 A4西门 G4东门','D5证人',
'证人站在天井下。「这个字签下去，明早谁还会陪我开门？」',
'核 C3、F3 后隔轮在 D2 盖章，或接 D5 证人离门。','先接人会立即惊动门外两人，不能回头盖章。西门 A4 常开，G4 须有割痕或庙钟。','祠门一开，你们才看见，外头等着的还有证人的一家。');
harbor(24,'梁穗 · 上','隔溪 · 单耳虎',4,west,'D1 D3 D4 D6 B2 F4','','F3虎','D2北桥 D5南桥','',
'梁穗一听就停住了。过溪是虎，虎后那声短哨，却是她爹出门时教她的。',
'四轮内击退两格单耳虎，梁穗须出战。','从 D2 或 D5 过溪。头尾皆可攻击。第 2 轮回首。上下场继承原班人马与剩余装备次数。','虎踏过溪，缺了一角的耳朵朝旧榕一转。那声哨又响了。');
harbor(25,'梁穗 · 下','旧榕 · 伥父',5,west,'E3 C4','','F4虎','D2旧榕 E5伥父','',
'树上挂着一双湿鞋。梁穗说，第三声该我吹了。',
'梁穗在 D2 吹哨后到 E5 回应，另须击退虎。','伥父不可攻击。虎行动前，奇数轮伥父牵引最近的人，偶数轮替虎加 2 护。梁穗回应后停止。虎先倒下也要答完。','鞋落在树根下，只有一双。梁穗把归魂箭收进囊中，和同伴走出林子。');
harbor(26,'扶胥','给空舶一盏灯',6,pier,'D4','',lampFoes,'D2岸灯 G2上锚 F5下锚 B6栈口','',
'港工问，空船还要人接么？船腹里响了一下。',
'先点 D2 岸灯，再挂双锚，站上 B6 喊港工。','第 3 轮末若只挂了一锚，另一锚会漂到 F6。第 4 轮内喊港记正点。','回港的船上空无一人。过了半刻，舱下才有人敲门。');
harbor(27,'闸外','两岸递药',6,pier,'D4','','E3乱 E5役 G4吏','B6药铺 D2西棚 F2东棚','B6甲药 B6乙药',
'药汤得趁热，两棚必须听同一声梆揭盖。',
'到 B6 各取一筒，在同一轮送到 D2、F2。','单送的一筒轮末退回药铺。没送出的筒可留在手里。第 3 轮 D3 成泥。','两岸白汽一齐冒起来，像隔水递来的平安信。');
harbor(28,'认亲之后','留一扇窗',6,pier,'D4','',lampFoes,'D2望楼 G2北窗 F5南窗 B6接人栈','',
'「认得那件衣裳的人，会自己走到窗前。」',
'查 D2，奇数轮在 G2 或偶数轮在 F5 挂衣。','挂衣后不可换窗。下一轮末起，窗和 B6 本格各站一人，两处都不能有相邻敌人。','旧衣在风里摆了一下。屋里有人推窗，先叫出了岸上的乳名。');
harbor(29,'扶胥港外 · 潮滩','沉船夜',5,pier,'D4 F3 F6','C2','H2匪 H4役 H6匪 I3役 I5吏 J2吏 J5教 G3匪','B7接应船','D2殓布单 E5船工',
'潮水还在拖人。林守潮从断桅上挥来一面红布，岸上搜船的人也看见了她。','5 轮内全员抵达 B7 或相邻格，任一船员花 1 精力点「一起登船」。B7 不能有敌人。','沿左侧浅滩往下撤。登船时自动交付带回的人和物。','渔船离岸。庙祝点过六个人的名字，井里却传来第七声。阿绡把水尺抬到灯下，叫你们明早去石门。');
harbor(30,'南海神庙','井边夺簿',6,'A2 A5 B3 B4','D3 E5','F4','G2鲛 G5鲛 F3溺','B3庙门','E2救生簿 D5生还者',
'楼板下有踏蹬、缰扣，还有一纸调令。登楼鳄只是坐骑。城里的水退了，盐痕却爬过肘弯。庙井里传来点名声，闯进来的人直奔救生簿。',
'护送 E2 原簿和 D5 生还者至 B3，击退两名夺簿者。','两名鲛人会追持物者。阿绡留在井边，劝你们把孩子交给她。','最后一人怀里的孩子，正用沈砚的声音喊人。阿绡把碗翻过来，一滴泪在碗里滚成了珠。「我娘是鲛人。我爹是岸上的人。别替他应。」孩子们替沉船六人应名，来人以为烧簿就能救他们。渡牌指向了主祭。');
harbor(31,'阿绡 · 帆铺','母亲的梭子',5,pier,'C2 D4','F5','G3教 F1役 G5蛙','D2断梭 E4帆案 B6后门','E4帆匠 F2白绡',
'「你娘补了一夜，天亮帆还是破的，我却想起了你外婆叫什么。」帆匠从箱底摸出半支断梭。',
'护送 E4 帆匠回 B6，取 F2 白绡在 D2 合梭。','合梭后到 E4 拓下六个倒字。让梁穗接帆匠赶路，另派人取白绡。帆匠随时可救。','六个倒字下全是旧名。梭背上刻着「每还一声，须有一口替」。有人叫祂座下，有人逃到岸上。阿绡的手指停在一支没织完的曲子上。');
harbor(32,'阿绡 · 庙井','潮退以前',6,pier,'D4','D3','G2溺 G5魅 E4伥','C2春名 F2夏名 F5秋名 C5冬名 B3井口','',
'井里唱起摇篮曲。「你唱完最后一句，娘就能上来了。」孩子扯住阿绡衣角。「它上回也是这么跟我说的。」',
'四处分两次应名，每处须换人。四处换人答完回 B3 剪线或留线。','每处先呼后答，各花 1 点。让井里的最后一声落空。两种选择都能解咒。','最后一根倒线松开。六道盐痕褪尽，孩子们终于能用自己的声音说话。');
ROUTE[24]=[25];ROUTE[29]=[0];ROUTE[30]=[11];ROUTE[31]=[32];
const watch=(g,c,r=1)=>g.crew.some(h=>h.hp&&dist(h.c,c)<=r);
const tiger=g=>g.k===24||g.k===25;
const firstJob=newGame;
newGame=function(k,b=initBook(),party=b.party){
 if(k===25&&b.crossing)party=b.crossing.party;
 if(!b.vault&&(k===24||k===25)&&!party.includes(2))party=[...party.slice(0,3),2];
 if(b.vault&&!muster(k,party,b))throw Error('船员不符合本场出航条件');
 const g=firstJob(k,b,party),f=b.harbor||{};
 if(!party.includes(9)&&!g.b&&k!==12&&(k!==29&&(f[29]||f[30]||b.ambush))){
  g.attendant=true;log(g,'阿绡随行 · 每战一次，可在人物技能中请她唤醒失衡者，或为行动者添 1 护')
 }
 if(k===11&&f[20])g.done.push('D2');
 if(k===12&&(f[22]||f[23]))g.flagsHeld.双工=1;
 if(k===18&&f[26]==='正点')g.done.push(...(has(g,'更簿')?[]:['更簿']));
 if(k===13||k===4){
  if(f[19]||f[21]){g.crew[0].g=1;g.crew[0].fresh=true;log(g,'工匠接应，首位获得 1 护')}
  if(b.ambush&&k===13)reinforce(g,'G1','役');if(b.ambush&&k===4)g.ghosts.push('D4')
 }
 if(b.stays)for(const aid of Object.values(b.stays))if(aid.to===k){
  if(aid.buff==='早'){addGuard(g.crew[0],2);g.crew[0].fresh=true;continue}
  if(aid.buff==='护')for(let h of g.crew){addGuard(h);h.fresh=true}
  else if(aid.buff==='灯'&&k===11&&!has(g,'D2'))g.done.push('D2');
  else if(aid.buff==='证'&&k===12)g.seals++;
  else {addGuard(g.crew[0],2);g.crew[0].fresh=true}
 }
 if(k===14&&b.stays?.[5]?.buff==='早')log(g,'探路 · 首位获得 2 护');
 if(!visiting(g))return g;
 if(k===21){g.items.甲灰='C3';if(b.records[6]?.匠契)g.walls=g.walls.filter(c=>c!='C2');else if(b.records[5])g.mud.push('E4')}
 if(k===27)g.items.甲药='B6';
 if([21,22].includes(k))for(let e of g.foes)e.hp=++e.max;
 if(k===23){
  g.due=f[22]==='证言'?4:3;
  if(f[22]!=='割痕'&&!f[20]){delete g.obj.G4;g.walls.push('G4')}
 }
 if(tiger(g)){
  const e=g.foes[0];e.tail=[k===24?'G3':'G4'];e.boss=true;e.hp=e.max=k===24?9:11;
  if(k===25&&b.crossing)g.crew.forEach((h,i)=>Object.assign(h,structuredClone(b.crossing.gear[i])))
 }
 if(k===32){g.callers={};g.method=f.voice||'户';log(g,g.method==='户'?'亲友隔水叫乳名。':'孩子隔帘唱船歌。')}
 log(g,CASES[k].guide[0]);return g
};
const portActions=sceneActions,portApply=applyScene,portCheck=checkScene,portEnd=sceneEnd,portStart=roundStart;
sceneActions=function(g,add){
 if(!visiting(g))return portActions(g,add);
 const p=actor(g),k=g.k,r=g.round,bag=p.cargo,ok=x=>has(g,x);
 const tag=(c,t,id=c,cost=2,reach=1)=>{if(!ok(id))add(id,t,c,cost,reach)};
 for(const [id,c] of Object.entries(g.items))if(!bag){
  const exact=[19,21].includes(k)&&!at(g,c)?.hp;
  add('取'+id,'接取'+id,c,2,exact?0:1)
 }
 if(k===19){
  if(bag)tag('D2','装尺','装尺',1);
  if(r>g.installed&&watch(g,'D2',0))tag('D2','校零');
  if(ok('D2'))tag('B6','报旗')
 }
 if(k===20){tag('C3','点西灯');tag('F3','点东灯');if(ok('C3')&&ok('F3'))tag('D2','鸣钟')}
 if(k===21&&bag){tag('E1','封高缝','E1',1);tag('E5','封低缝','E5',1)}
 if(k===22){
  if(bag)tag('E5','比桩留痕','割痕');
  tag('C1','问看渡人','证言');
  if(bag)for(const x of ['割痕','证言'])if(ok(x))tag('B6','交绳留'+x,'交'+x,1)
 }
 if(k===23){
  if(!g.escort){tag('C3','核工簿');tag('F3','核证词');if(r>g.verified)tag('D2','盖章')}
  if(bag){tag('A4','西门护出','A4',1);if(g.obj.G4)tag('G4','东门护出','G4',1)}
 }
 if(k===25&&p.hid===2){tag('D2','吹竹哨','D2',1);if(ok('D2'))tag('E5','回应父亲')}
 if(k===26){
  tag('D2','点岸灯');
  if(ok('D2'))for(const [c,n] of Object.entries(g.obj))if(n.endsWith('锚'))tag(c,'挂'+n,n);
  if(ok('上锚')&&ok('下锚'))tag('B6','喊港工','B6',1,0)
 }
 if(k===27&&bag){tag('D2','送西棚','D2',1);tag('F2','送东棚','F2',1)}
 if(k===28){
  tag('D2','查约定');
  if(ok('D2')&&!g.window)tag(r%2?'G2':'F5','挂衣')
 }
 if(k===29&&g.crew.every(h=>dist(h.c,'B7')<=1))add('登船','一起登船','B7',1);
 if([30,31].includes(k)&&bag){
  const c=bag==='白绡'?'D2':k===30?'B3':'B6';
  tag(c,bag==='白绡'?'合梭':'送回'+bag,bag,1)
 }
 if(k===31&&ok('白绡'))tag('E4','拓下倒字');
 if(k===32){
  for(let c of ['C2','F2','F5','C5']){
   if(g.callers[c]===undefined)tag(c,g.method==='户'?'唤乳名':'唱船歌','唤'+c,1);
   else if(g.callers[c]!==p.id)tag(c,'亲口应名',c,1)
  }
  if(g.done.length===8){tag('B3','剪断末线','剪',1);tag('B3','交父亲唱完','留',1)}
 }
};
function arrive(g,list,delay=false){
 for(let unit of list){
  reinforce(g,unit.slice(0,2),unit[2]);const e=g.foes.at(-1);
  if(g.k===23)e.hp=++e.max;
  if(delay)e.rest=g.round
 }
}
applyScene=function(g,id,c,p){
 if(!visiting(g))return portApply(g,id,c,p);
 const k=g.k,r=g.round;
 g.done.push(id);
 if(k===29&&id==='登船'){
  for(const h of g.crew)if(['殓布单','船工'].includes(h.cargo)){
   g.done.push(h.cargo);log(g,h.name+' 带回'+h.cargo);h.cargo=''
  }
 }
 if(k===19&&id==='装尺'){g.installed=r;p.cargo=''}
 if(k===20&&id==='D2'){g.rang=r;arrive(g,['A1役'],true)}
 if(k===21||k===27){g.sent=p.cargo;p.cargo=''}
 if(k===23&&has(g,'C3')&&has(g,'F3')&&!g.verified)g.verified=r;
 if(k===28&&id!=='D2'){g.window=c;g.hung=r}
 if([29,30,31].includes(k)&&id===p.cargo)p.cargo='';
 if(k===32&&id.startsWith('唤')){
  g.callers[c]=p.id;
  if(g.method==='帘'&&p.off){p.off=false;log(g,'隔帘听歌，呼名人解除失衡')}
 }
 if(k===32&&g.callers[id]!=null&&g.method==='户'){addGuard(p);log(g,'乳名唤醒同伴，应名者得 1 护')}
};
const portInteract=interact;
interact=function(g,id){
 const result=portInteract(g,id);
 if(result&&g.k===23&&id==='取证人'&&!g.escort){
  g.escort=true;if(!g.arrived)arrive(g,['B4脚','F4役'],true)
 }
 return result
};
checkScene=function(g){
 if(!visiting(g))return portCheck(g);
 if(g.result)return;
 const k=g.k,d=(...a)=>a.every(x=>has(g,x)),win=x=>finish(g,true,x);
 if(k===19&&d('B6'))win('石门零线');
 if(k===22)for(let n of ['割痕','证言'])if(d('交'+n))win(n);
 if(k===23){if(d('D2'))win('入簿');else if(d('A4')||d('G4'))win('护离')}
 if(tiger(g)&&!living(g,'虎')&&!g.foes.some(x=>x.hp)){
  if(k===24)win('追至旧榕');else if(d('E5'))win('归魂箭')
 }
 if(k===26&&d('B6'))win(g.round<=4?'正点':'迟船');
 if(k===27&&d('D2','F2'))win('两棚同服');
 if(k===29&&d('登船'))win(d('船工','殓布单')?'全员登船 · 全胜':'全员登船');
 if(k===30&&d('救生簿','生还者')&&!living(g,'鲛')&&!g.foes.some(e=>e.type==='鲛'&&e.hp))win('井边相认');
 if(k===31&&d('帆匠','白绡','E4'))win('断梭合缝');
 if(k===32)for(let end of ['剪','留'])if(d(end))win(end)
};
roundStart=function(g){
 portStart(g);
 if(g.round===3){
  if([19,27].includes(g.k))g.mud.push('D3');
  if(g.k===22){g.walls=g.walls.filter(c=>c!=='B4');g.mud.push('E4')}
 }
 if(g.k===23&&g.round===g.due){arrive(g,g.escort?['G2吏']:['B4脚','F4役','G2吏']);g.arrived=true}
};
sceneEnd=function(g){
 if(!visiting(g))return portEnd(g);
 const k=g.k,r=g.round,win=x=>finish(g,true,x);
 if(k===20&&r>g.rang&&watch(g,'D5')&&!at(g,'D5')?.enemy)win('庙钟有应');
 if(k===21){
  if([2,4].includes(r)&&at(g,'D5')?.hp)harm(g,at(g,'D5'),1,true);
  if(r>=3&&has(g,'E5')&&has(g,'E1')&&watch(g,'E5')&&watch(g,'E1'))win('石棚复开')
 }
 if(k===26&&r===3&&numberDone(g,'上锚','下锚')===1){
  const c=has(g,'上锚')?'F5':'G2';g.obj.F6=g.obj[c];delete g.obj[c];log(g,'未挂的锚漂到 F6')
 }
 if(k===27&&numberDone(g,'D2','F2')===1){
  g.items[g.sent]='B6';g.done=[];log(g,'药凉了，单筒退回 B6')
 }
 if(k===28&&r>g.hung&&[g.window,'B6'].every(c=>watch(g,c,0)&&!g.foes.some(e=>e.hp&&dist(c,e.c)<=1)))win('旧识归家')
};
const baseEnemy=startEnemy, baseStep=enemyStep;
startEnemy=function(g){
 if(!visiting(g))return baseEnemy(g);
 g.fighting=g.foes.filter(e=>e.hp&&e.rest!==g.round).map(e=>e.id);
 if(!g.fighting.length)return false;
 g.phase='enemy';g.turn=-1;return true
};
enemyStep=function(g){
 if(!tiger(g))return baseStep(g);
 const e=g.foes.find(x=>x.id===g.fighting[0]);g.fighting.shift();
 if(!e?.hp)return {};
 const from=e.c,tail=e.tail[0],livingCrew=g.crew.filter(x=>x.hp);
 const marked=g.k===25?fatherTurn(g,e,livingCrew):null;
 if(g.round===2||(!watch(g,from)&&watch(g,tail))){e.c=tail;e.tail=[from];log(g,'单耳虎回首')}
 const targets=livingCrew.sort((a,b)=>Number(b===marked)-Number(a===marked)||dist(a.c,e.c)-dist(b.c,e.c));
 for(const t of targets){
  const pose=[e.c,e.tail[0]],queue=[pose],seen=new Set();
  let found=false;
  while(queue.length){
   let path=queue.shift(),[head,rear]=path;
   if(seen.has(head+rear))continue;seen.add(head+rear);
   if(dist(head,t.c)===1){
    for(const c of path.slice(0,-2).reverse().slice(0,g.round%2?3:2)){
     const trapped=g.traps.includes(c);e.tail=[e.c];e.c=c;caught(g,e);if(trapped)break
    }
    found=true;break
   }
   for(const c of near[head])if(c!==rear&&ground(g,c)&&(!at(g,c)||at(g,c)===e))queue.push([c,...path])
  }
  if(found){log(g,'单耳虎扑向 '+t.name);return {e,from,roll:canHit(g,e,t)?attack(g,e,t):null}}
 }
 return {e,from}
};
const portPlan=plan;
plan=function(g){
 if(tiger(g)&&g.phase==='plan'){g.intent=1;weave(g);return}
 if(g.k===30)g.deck=[2];portPlan(g)
};
const portStamp=stampResults;
stampResults=function(g,b){
 const v=g.result;if(v.paid)return;
 if(!visiting(g)){
  portStamp(g,b);
  if(v.win||g.k===17)b.lastMain=g.k;
  return
 }
 v.paid=true;v.income=0;v.gifts=[];v.level=teamLevel(b);v.up=false;
 const f=b.harbor??={};
 if(g.k===29&&!f[29])b.ambush=!v.win;
 if(!v.win)return;
 if(g.k===24)b.crossing={party:g.crew.map(p=>p.hid),gear:g.crew.map(p=>({kit:{...p.kit},charges:{...p.charges},extraLife:p.extraLife,branch:p.branch,times:p.times,r:p.r,max:p.max,hp:Math.min(p.max,(p.hp||1)+2)}))};
 if(g.k<29&&g.k!==21&&g.k!==24&&!f[g.k]){b.work=(b.work||0)+1;v.gifts.push('工签 +1')}
 if(g.k===30)b.lastMain=30;
 if(g.k===29){
  b.ambush=false;
  for(const [job,item] of [['殓布单','纸'],['船工','绳']])if(has(g,job)&&b.vault){
   const earned=b.wreck??={};if(earned[job]){v.gifts.push(job+' · 已领');continue}
   earned[job]=true;b.vault.goods[item]=(b.vault.goods[item]||0)+1;
   v.gifts.push(job+' · '+SHOP[item][0]+' ×1');note(b,'沉船夜 · '+SHOP[item][0]+' ×1')
  }
 }
 if(g.k===32&&!f.voice)f.voice=g.method;
 f[g.k]=v.why;v.gifts.push(v.why)
};

// 侍女未在场时提供支援。支援由当前船员触发，全队每战一次。
const originalOffers=skillOptions,originalSkill=skill;
skillOptions=function(g){
 const a=originalOffers(g),h=actor(g);
 if(g.attendant&&!g.aided&&g.phase==='hero'&&h?.hp&&g.ap>0&&(h.g<2||h.off))
  a.push({id:'wake',label:'阿绡 · 唤名醒神（解失衡、得 1 护，每战一次）',cost:0});
 return a
};
skill=function(g,id){
 if(id!=='wake')return originalSkill(g,id);
 if(!skillOptions(g).some(x=>x.id===id))return false;
 const p=actor(g);g.aided=true;g.committed=true;p.off=false;addGuard(p);
 log(g,'阿绡敲了敲碗沿。'+p.name+'应了一声。');return true
};

// 伥父与虎共用一次敌方激活。旧局读回后也按是否已回应判断。
function fatherTurn(g,e,crew){
 if(has(g,'E5')||!crew.length||g.fatherRound===g.round)return;
 g.fatherRound=g.round;
 if(!(g.round%2)){addGuard(e,2);log(g,'伥父护虎 · 单耳虎获得 2 护');return}
 const h=crew.slice().sort((x,y)=>dist(x.c,'E5')-dist(y.c,'E5')||x.id-y.id)[0];
 const c=near[h.c].filter(c=>ground(g,c)&&!at(g,c)&&dist(c,'E5')<dist(h.c,'E5')).sort()[0];
 if(c)h.c=c;
 log(g,'伥父引路 · '+h.name+(c?' 移至 '+c:' 留在原地'));return h
}
