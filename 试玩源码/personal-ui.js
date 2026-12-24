// 序章、五个年页、个人剧情共用航图。旧档仍按原关卡停靠。
store.folio??=sel===29||(!store.level&&!book.openedMap&&!Object.keys(store.games||{}).length&&!Object.keys(store.wins||{}).length)?'prologue':'main';
CASES[29].sub='5 轮内全员到 B7 或邻格，花 1 精力一起登船。救船工、捞殓布单均为可选。';
const taleFirst=i=>i===2?'葛粉糕':'凉茶';
function routeNotes(i,k){
 const t=tales[i],e=taleEnd(book,i);
 const text=k!==t.ids.at(-1)?k===22?'首证 · 割痕开祠堂东门，证言延后一轮催账。': '本章首胜 · '+taleFirst(i)+' ×1。下章结束时决定个人结局。':t.ends.map(a=>a[0]+' → '+a[1]+' · '+prizeText(a)).join('<br>');
 return '<div class="pathNote"><b>'+ROSTER[i][0]+' · '+t.name+'</b><br>'+text+(e?'<br>已定「'+e[1]+'」，重打不改结局、不再发奖。':'')+'</div>'
}
function taleMap(){
 const complete=activeCrew.filter(i=>taleEnd(book,i)).length;
 $('route').innerHTML='<section class="taleShelf" aria-label="八人个人剧情"><header><h1>个人剧情</h1><span>已结 '+complete+' / 8　·　按年推荐，可提前挑战</span></header><div class="taleCards">'+activeCrew.map(i=>{const t=tales[i];
  const end=taleEnd(book,i),p=book.personal?.[i];
  const state=t.ids.some(unplayed)?'续局':end?end[1]:i===2&&ledger[22]&&!p?.first?'待赴蒲涧':p?.first?'待续下章':i===9&&!ledger[30]?'先回神庙':t.ids.length+' 章';
  return btn('tale:'+i,atlasFace(i)+'<b>'+ROSTER[i][0]+'</b><small>'+(i===2?'断缆 · 单耳虎':t.name)+'</small><em>'+state+'</em>',end?'taleTile sealedTale':'taleTile')
 }).join('')+'</div></section>';
 $('voyage').innerHTML='<div class="synopsis"><div class="eyebrow">同舟八人　/　十一章</div><p>'+(archiveTesting()?'测试阅览可对照所有分支，不改变本档选择。':'选择角色查看故事、胜利条件和两种奖励。想看另一种结局，可在出战前手动存档。')+'</p></div>'+(archiveTesting()?btn('archive:filter-cast','人物全传','mutebtn'):'')+btn('slots','存档','mainbtn')
}
function talePage(i){
 const t=tales[i],p=book.personal?.[i],end=taleEnd(book,i);
 let pre=i===2?hunterPrelude():'';
 if(i===9)pre='<div class="talePre"><b>19 井边夺簿 · 入队前置，不计入两章</b><p>打退登楼鳄后回南海神庙。护住原簿和生还者，打退两名鲛人。阿绡入队后，选择逐户辨声或隔帘听唱。</p>'+(!ledger[30]?btn('job:30',unplayed(30)?'继续井边夺簿':'井边夺簿 · 可提前挑战','mainbtn'):!ledger.voice?btn('voices','选择辨声方式','mainbtn'):'已相认 · '+(ledger.voice==='帘'?'隔帘听唱，呼名者解除失衡':'逐户辨声，应名者得 1 护'))+'</div>';
 const list=t.ids.map((k,j)=>{
  const ready=!chapterLock(book,k)||unplayed(k);
  const done=k===22?ledger[22]:k===24||k===31?p?.first:end;
  const legacy=unplayed(k)&&!store.games[k].crew.some(h=>h.hid===i);
  return '<article><h3>'+label(k)+'　'+ (t.ids.length===1?'独章':'第'+(j+1)+'章')+'　'+CASES[k].title+'</h3><p>'+t.scenes[j]+'</p><p class="taleGoal"><b>胜利条件 · '+CASES[k].turns+' 轮</b><br>'+passTerms[k]+'</p>'+([24,31].includes(k)?'<p>本章首胜得'+taleFirst(i)+' ×1。'+(i===2?'下章沿用原班人马及剩余装备次数。':'下章可重新整队。')+'</p>':'')+(legacy?'<p>旧阵容没有主角，请选「重新挑战」获取个人结局。</p>':'')+btn('talePlay:'+k,!ready?chapterLock(book,k):unplayed(k)?'继续第 '+store.games[k].round+' 轮':done?'重温本章':'阅读本章并整队','mainbtn',!ready)+'</article>'
 }).join('');
 const ends=t.ends.map(a=>'<div class="talePrize '+(end===a?'earned':'')+'"><b>'+(end===a?'已获 · ':'')+a[1]+'</b><p>'+a[0]+'</p><strong>'+prizeText(a)+'</strong><details '+(archiveTesting()||end===a?'open':'')+'><summary>结局正文</summary>'+a[2]+'</details></div>').join('');
 popup(ROSTER[i][0]+' · '+t.name,'<header>'+atlasFace(i)+'<div><b>'+t.season+'</b><p>共 '+t.ids.length+' 章　·　'+ROSTER[i][0]+' 必须出战</p></div></header>'+(archiveTesting()?btn('archive:cast'+i,'只读 · 查看完整人物故事与所有结局','brass wide'):'')+pre+list+'<h3>两种结局 · 以首次完成为准</h3>'+'<p>'+taleExtras[i]+'</p>'+ends+'<p>道具立即入船仓。专属加成从下次新开战斗起生效，护最多 2 点。滑页救援与听证除外。重打不能改选或重复领奖。旧档已结普通委托可携主角重打。</p>'+(store.stopover?btn('backSeason','回到本季','mainbtn wide'):'')+btn('close','返回个人剧情','mutebtn wide'));
 $('pop').firstElementChild.classList.add('taleSheet')
}
const previousExtra=extraCommand;
extraCommand=function(act,arg){
 if(act==='folio'){
  store.folio=arg;if(arg==='prologue')sel=0;
  store.level=sel;save();mapSelect();return true
 }
 if(act==='tale'){talePage(+arg);return true}
 if(act==='talePlay'){readScene(+arg,'personal');return true}
 if(act==='toTales'){store.folio='tales';menu();save();if(arg)talePage(+arg);return true}
 return previousExtra(act,arg)
};
const priorBio=character;
character=function(...args){
 priorBio(...args);
 const i=profileId,e=taleEnd(book,i),hero=$('pop').querySelector('.heroPage');
 if(hero)hero.querySelector('.charStats').insertAdjacentHTML('afterend','<div class="pathNote">个人剧情 · '+tales[i].name+'　'+(e?e[1]+' · '+perkText(e):'尚未完结')+mysteryText(i)+(!draft&&!s?btn('toTales:'+i,'查看分支','mutebtn'):'')+'</div>')
};
const priorResults=victory;
victory=function(){
 priorResults();
 const i=taleOwner(s.k),e=taleEnd(book,i),el=$('pop').firstElementChild;
 if(i>=0&&s.result.win&&e&&tales[i].ids.at(-1)===s.k){
  el.querySelector('.story').innerHTML='<b>'+ROSTER[i][0]+' · '+e[1]+'</b><br>'+e[2];
 }
 if(i>=0||s.k===18||s.k===30)el.insertAdjacentHTML('beforeend',btn('toTales'+(i>=0?':'+i:s.k===30?':9':''),'查看个人剧情','mainbtn wide'))
};

function hunterRank(){
 if(draft)return isHunterStage(draft.k)?'猎户':'缆工';
 return store.wins?.[2]||book.records[2]||book.huntRoad||ledger[25]?'猎户 · 蒲涧':'缆工 → 猎户'
}
const whistleIntro='九岁那年，梁穗把父亲留在了山里。她当了十三年缆工。04 逆水递灯后，她为船童回了头，才肯重新背弓。第三年夏，洪水冲出一只她小时候穿的草鞋，鞋口有父亲补的歪针脚。',whistleRelic='榕根下的旧绳系着父亲的竹哨。上面有两道浅浅的牙印，是她换牙那年咬的。';
const whistleStory=(way,who)=>way==='桥'?who+'在桥心陪她坐了一会儿。两声短哨混在流水里，他们循声走到桥下。':'梁穗沿着儿时的逃路逆行，才发现当年自己竟绕着同一棵树跑了三遍。';
function hunterPrelude(){
 const r=book.huntRoad;
 return '<section class="talePre huntPrelude"><div class="huntView"></div><h3>前篇 · 阿爹的竹哨</h3><p>'+whistleIntro+'</p><p>请一位同伴陪她走旧山道。找到的竹哨随身保管，不占装备格。前篇不计战斗章数。</p>'+(r?'<p><b>已获竹哨 · '+ROSTER[r.friend][0]+'同行</b><br>'+roadGift(r.way)+'</p>':btn('whistle:0','陪梁穗上山 · 选路','mainbtn'))+'<p>下山后可得永久专长「归魂箭」'+(hasEcho(book)?' · 已习得':'')+'。</p></section>'
}
const roadGift=w=>w==='桥'?'走旧桥 · 下场首轮梁穗与同行者各可免费走一格。若同行者不在队，则由另一名队友接应。':'穿旧林 · 下场在旧榕林口 E4 自动放置一枚免费陷阱。';
let whistleDraft;
function chooseWhistle(k,origin,friend){
 const i=friend??book.party.find(n=>n!==2&&allowedCrew(24,n,book))??0;
 whistleDraft={k,origin,friend:i};
 const list=ROSTER.map(([name],n)=>n!==2&&allowedCrew(24,n,book)?btn('hike:'+n,name,n===i?'chosen':'mutebtn'):'').join('');
 popup('梁穗归山 · 旧山道','<div class="huntView"></div><p>梁穗把那只小草鞋搁在桌上。「我想去找一件东西。陪我走一趟，行吗？」</p><h3>谁陪她去？</h3><div class="hikeList">'+list+'</div><p>两条路都能找回竹哨，选定后随本存档保留。</p>'+btn('hikeWay:桥',roadGift('桥'),'mainbtn wide')+btn('hikeWay:林',roadGift('林'),'mainbtn wide')+btn(s?.result?'report':'tale:2','稍后再去','mutebtn wide'),false);
 $('pop').firstElementChild.classList.add('taleSheet')
}
function findWhistle(way){
 const {friend,k}=whistleDraft;
 const target=k||(chapterLock(book,24)?22:24);
 book.huntRoad={friend,way};save();
 const story=whistleStory(way,ROSTER[friend][0]);
 popup('遗物 · 两道牙印','<p class="story">'+story+whistleRelic+'</p><p class="story">「阿穗，跟上。」</p><p class="story">她捂住哨口。声音没有停。</p><p class="paper">'+roadGift(way)+'</p>'+btn('hikeStart:' +target,'前往 '+label(target)+' · '+CASES[target].title,'mainbtn wide')+btn('toTales:2','先回个人剧情','mutebtn wide'),false)
}
const sideClues={
 0:['端溪 · 午后落雨','学徒没有来领钱，师傅把他那份饭留在棚口。雨从檐下落下来，打在两件刚送到的东西上。',[
  [8,'少一片鳞的爪木','送石的船在深水搁了浅。林守潮把木爪和水尺并排，缺的那片鳞正好对着新刻线。下一船还要照这根尺走。','去石门重新校尺。校尺人决定结局。'],
  [5,'空着的篙圈','老船工的两份供状一份写逃了，另一份写死了。刘玄真认出两张纸都出自自己带过的抄手。峡口还缺一根篙。','去清远峡鸣钟，雾港能提前亮一盏灯。']
 ]],
 1:['新会 · 拆开旧缆','当年救你们上岸的渔户捎来一段断缆。梁穗捏住绳头不说话。沈砚一翻账页，有个人在祠堂外敲了三下门。',[
  [2,'断缆上那道直口','两户人都说对方松了手。梁穗认出自己的绳结还在，旁边却有一道齐整的新口。看渡的老人天亮就走。','先查断绳，能为沈砚开侧门或延缓催账。'],
  [1,'空了一行的工簿','学徒愿意作证，只问了一句：「按了手印，今晚我娘睡哪儿？」门外已经有人叫他的名字。','盖章留证，或带他出祠堂。两条路都帮得上听证。'],
 ]],
 4:['广州 · 粥棚认亲','听证散了，人还没走。墙上新贴的施粥簿湿了一角。几个不敢进堂的人，趁着收摊把你们叫到一边。',[
  [0,'军衣里的活扣','沈照泉摸出一件旧军衣。十三年前替她值过夜的军士刚领了粥，却不敢从正门走。有人认得他。','选北窗公开接应，或借南窗把他送走。'],
  [4,'舱底的第四下','账上记着一艘空船。宰娜卜在帆角认出失踪织工的补丁，敲了三下，舱底竟回了一下。港工只肯等到落锁。','第四轮前后到港有不同结果。正点能带回更簿。'],
  [6,'两棚人做同一个梦','两岸送来两张几乎一模一样的药方。连最后一句梦话都一样，阿慈听得出那是她师父的口音。','跟阿慈同时送药，两棚先后次序决定结局。']
 ]],
 5:['扶胥 · 出发前一夜','出发的船只等到天明。街上有人模仿亲人的声音。阿绡把一只瓷碗倒扣在桌上，碗底仍在喊人。',[
  [9,'第七声又回来了','阿绡问：「若我娘还会唱那首歌，你愿不愿陪我去帆铺听一遍？」孩子们正在拿船上六人的声音替人答话。','从庙井追到帆铺。剪线与留线都能解咒。'],
  [2,'捂住哨口仍有人叫','梁穗想知道旧榕下那个人为何一边叫她跟上，一边拼命朝山外指。出发前，她又把那只草鞋放回桌上。','找回竹哨，追单耳虎。解脱父亲可得归魂箭。']
 ]]
};
const clueSlots=[0,1,4,5];
function clueCards(slot){
 const [title,intro,leads]=sideClues[slot];
 const tail=slot===5?clueSlots.slice(0,3).flatMap(i=>sideClues[i][2]).filter(([n])=>n!==2&&!taleEnd(book,n)):[];
 const card=([i,head,body,help])=>{
  const t=tales[i],end=taleEnd(book,i),started=book.personal?.[i]?.first||t.ids.some(unplayed);
  const stage=end?'已结 · '+end[1]:started?'继续个人剧情':i===2&&slot===1?'查断缆':'跟进线索';
  return '<article class="clueCard">'+atlasFace(i)+'<div><b>'+ROSTER[i][0]+'　·　'+head+'</b><p>'+(end?end[2]:started&&book.personal?.[i]?.first?t.scenes.at(-1):body)+'</p><small>'+t.name+' · '+t.ids.length+' 章　'+(end?prizeText(end):help)+'</small></div>'+btn('followLead:'+i,stage,'mutebtn')+'</article>'
 };
 return '<div class="clueIntro"><h3>'+title+'</h3><p>'+intro+'</p><small>可随时离开，支线不消耗季度。结案后从「回到本季」继续。</small></div>'+leads.map(card).join('')+(tail.length?'<details><summary>尚未跟进的旧线索 · '+tail.length+' 条</summary>'+tail.map(card).join('')+'</details>':'')
}
let leadView=null;
function clueWindow(i,to,only=false){
 const [title,,choices]=seasonList[i];
 leadView={i,to,only};
 const other=i<2?1-i:9-i;
 const opt=only||book.stays[i]?btn('clueList:'+other,'查看'+seasonList[other][0]+'的线索','mutebtn wide'):choices.map((x,j)=>btn('stay:'+i+','+j+','+(to??''),x,'mainbtn wide')).join('');
 popup(title,clueCards(i)+'<div class="clueFoot">'+opt+btn('home','回到航图','mutebtn wide')+'</div>',!s);
 $('pop').firstElementChild.classList.add('taleSheet','leadSheet')
}
function backToSeason(){
 const v=store.stopover;
 if(!v)return;
 sel=v.i<2?5:30;store.level=sel;store.folio='main';menu();save();
 if(v.only||book.stays[v.i])return clueWindow(v.i,null,true);
 restPort(v.i,v.to)
}
const leadCommand=extraCommand;
extraCommand=function(act,arg){
 if(act==='hike'){chooseWhistle(whistleDraft.k,whistleDraft.origin,+arg);return true}
 if(act==='whistle'){chooseWhistle(+arg,'personal');return true}
 if(act==='hikeWay'){findWhistle(arg);return true}
 if(act==='hikeStart'){readScene(+arg,'personal');return true}
 if(act==='clueList'){clueWindow(+arg,null,true);return true}
 if(act==='followLead'){
  store.stopover={...leadView};store.folio='tales';menu();save();talePage(+arg);return true
 }
 if(act==='backSeason'){backToSeason();return true}
 if(act==='stay'||act==='year'||act==='folio'&&arg==='prologue'){delete store.stopover}
 return leadCommand(act,arg)
};
const leadMap=mapSelect;
mapSelect=function(){
 leadMap();if(s)return;
 const y=yearOf(sel);
 if(store.folio==='main'&&(y===1||y===3)){
  const a=y===1?0:4;
  $('route').insertAdjacentHTML('beforeend','<aside class="clueRibbon"><b>支线线索</b>'+[a,a+1].map(i=>btn('clueList:'+i,seasonList[i][0].slice(2),'clueTab')).join('')+'</aside>')
 }
 if(store.stopover&&store.folio==='tales')$('voyage').lastElementChild.outerHTML=btn('backSeason','回到本季','mainbtn')
};
