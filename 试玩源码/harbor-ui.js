// 航图保留原有五年自由选关。案簿负责跨年委托、短季和庙井故事。
book.harbor??={};book.stays??={};
const ledger=book.harbor;
const seasonList=[
 ['二年夏 · 访石场','石场少报了一个学徒。师傅问，是先搭棚，还是雇人守渡？',['搭棚 · 首位 2 护','守渡 · 全员 1 护'],[35]],
 ['二年冬 · 访救者','救你上岸的人拿出旧缆，解开绳股，一块写着「蒲涧」的药铺木签掉在桌上。',['带上旧缆 · 首位 2 护','结绳救生 · 全员 1 护'],[9]],
 ['三年秋末 · 访闸','内涌逆涨，梆声总比巨鳄的吼声早一拍。船上有人喊着你的名字。',['登闸看楼 · 首位 2 护','守住两棚 · 全员 1 护'],[13]],
 ['四年春 · 核供','阿绡把渡牌贴在旧药单上。药户和守泉人报的时辰相差一声梆，恰好是下一班船进港的时刻。',['借岸灯 · 首灯已点','带药箱 · 全员 1 护'],[11]],
 ['四年秋 · 认亲','有人在施粥簿上认出了亲人的旧差事，想请你帮忙留一扇窗。',['藏名 · 首位 2 护','张榜 · 全员 1 护'],[40]],
 ['四年冬 · 出发','押记和收条对上了。有人正在街头学亲人的声音。',['探路 · 首位 2 护，第五年冬归庙','晚发 · 整备，全员 1 护，明春借声'],[14]]
];
const breaks={44:[0],36:[1],38:[2],30:[3],12:[4],41:[5]};
const readyAfter=[[1],[3],[5,6],[7,8],[7,8],[10],[24],[11],[4],[12],[],[13],[30],[31]];
const slate=[29,...YEARS.flat().flatMap(forkOptions)].flatMap(k=>ROUTE[k].map(j=>[k,j]));
const unplayed=k=>store.games?.[k]&&!store.games[k].result;
const mainMenu=mapSelect;
mapSelect=function(){
 if(s)return;
 if(sideKey(sel)){store.returnJob=sel;sel=store.anchor??0}
 mainMenu();

};
const priorDraft=drawDraft,oldParty=partyCommand;
drawDraft=function(){
 const k=draft.k;
 if(!freeMode&&k===25&&book.crossing)draft.team=[...book.crossing.party];
 priorDraft();
 if(freeMode){const tip=$('pop').querySelector('.draftTip');if(tip)tip.textContent='测试模式 · 八人任选，最多四人出战。';return}
 if(k<19)return;
 const tip=$('pop').querySelector('.draftTip');
 if(taleOwner(k)>=0)tip.textContent=ROSTER[taleOwner(k)][0]+'必须出战，建议满队。点其他队员可调整人选。';
 if(k===24||k===25){
  tip.textContent=k===25?'原班人马，沿用上场的装备与剩余次数。':'猎户梁穗必须出战。下场沿用本队、装备次数，每人恢复 2 血，倒地先起身至 1 血。';
  if(!draft.team.includes(2))$('pop').querySelector('[data-act="deploy"]').disabled=true;
  if(!freeMode&&k===25&&book.crossing)for(const el of $('pop').querySelectorAll('.recruit,[data-act="clearParty"],[data-act^="fit:"]'))el.disabled=true
 }
};
const oldTasks=tasks,oldAdvice=guidance;
tasks=function(){
 if(!visiting(s))return oldTasks();
 const g=s,d=x=>has(g,x),k=g.k,row=(t,v)=>[t,!!v],a=c=>g.crew.find(p=>p.cargo===c)?.name||g.items[c]||'已送达';
 const carry=(x,dest)=>row(x+' · '+a(x)+' → '+dest,d(x)),pair=(c,n)=>row(n+' '+c,d(c));
 switch(k){
 case 19:return [row('F2 取尺 → D2 安装',g.installed),pair('D2','隔轮站尺校零'),pair('B6','报旗')];
 case 20:return [row('供灯 C3、F3',d('C3')&&d('F3')),pair('D2','鸣钟'),row('下一轮末守 D5',false)];
 case 21:return [row('C3 取灰 · 分送 E1、E5',d('E1')&&d('E5')),row('第 3 轮末起分守两缝',watch(g,'E1')&&watch(g,'E5'))];
 case 22:return [row('C3 取绳 → B6 交绳',!g.items.绳头),pair('割痕','E5 比桩 ·'),pair('证言','或 C1 问话 ·')];
 case 23:return [row('核 C3、F3 → 隔轮 D2 盖章',g.verified),row('或 D5 接人 → A4'+(g.obj.G4?' / G4':''),g.escort),row('第 '+g.due+' 轮催账',g.arrived)];
 case 24:case 25:return [row('单耳虎 · 剩 '+g.foes[0].hp+' 血',!g.foes[0].hp),...(k===25?[pair('D2','吹竹哨'),pair('E5','解脱伥父')]:[])];
 case 26:return [pair('D2','点灯'),...Object.entries(g.obj).filter(x=>x[1].endsWith('锚')).map(([c,x])=>row(c+' '+x,d(x))),pair('B6','站上喊港')];
 case 27:return [row('B6 取药，同轮交齐两筒',false),pair('D2','西棚'),pair('F2','东棚')];
 case 28:return [pair('D2','查约定'),row(g.window?'挂衣 '+g.window:'奇轮 G2 / 偶轮 F5 挂衣',g.hung),row('隔轮净空两处，站窗和 B6',false)];
 case 29:return [row('已到绿边集合区 '+g.crew.filter(h=>dist(h.c,'B7')<=1).length+'/'+g.crew.length,g.crew.every(h=>dist(h.c,'B7')<=1)),...['殓布单','船工'].map(x=>row('可选 · '+x+' '+a(x)+' → B7',d(x)))];
 case 30:return [carry('救生簿','B3'),carry('生还者','B3'),row('击退两名鲛人',!g.foes.some(e=>e.type==='鲛'&&e.hp))];
 case 31:return [carry('帆匠','B6'),carry('白绡','D2'),pair('E4','拓字')];
 case 32:return [row((g.method==='户'?'乳名':'船歌')+' · 已拆 '+g.done.filter(x=>!['剪','留'].includes(x)).length+'/8 线',g.done.length>=8),...['C2','F2','F5','C5'].map(c=>row(c+' '+(d(c)?'已应':g.callers[c]==null?'待呼':g.crew[g.callers[c]].name+'已呼，换人'),d(c))),row('B3 决定末线去留',false)]
 }
};
guidance=function(){return visiting(s)?CASES[s.k].guide[1]:oldAdvice()};
const oldPanel=panel;
panel=function(){
 oldPanel();
 if(s&&tiger(s)&&s.phase==='plan'){
  const box=$('panel').querySelector('.stack');
  if(box)box.insertAdjacentHTML('afterbegin','<p>单耳虎本轮'+(s.round===2?'回首':'追击')+'。</p>');
  const b=$('panel').querySelector('[data-act="plan"]');if(b)b.textContent='开始行动';
  if(box&&s.k===25)box.insertAdjacentHTML('afterbegin','<p>'+(!s.foes[0].hp?'虎已退，仍需回应父亲。':has(s,'E5')?'父亲已解脱。':s.round%2?'虎行动前，伥父牵引最近的同伴。':'虎行动前，伥父为虎添 2 护。')+'</p>')
 }
};
const entries=(arr,head)=>'<h3>'+head+'</h3><div class="entries">'+arr.map(k=>{
 const id=quayIds[k-19],done=ledger[k],resume=unplayed(k);
 const ok=readyAfter[k-19].some(j=>store.wins?.[j])||k===29||k===28&&book.stays[4];
 const locked=!freeMode&&(!!chapterLock(book,k)||k===25&&!book.crossing||k===31&&!ledger.voice||k===32&&!ledger[31]);
 const hint=resume?'续局':done?'已结 · '+done:locked?chapterLock(book,k)||(k===25?'先过上场':k===31?'先在庙中辨声':'先合梭'):k===28&&!book.stays[4]?'认亲后 · 可试':ok?'可接':'可试演';
 return btn('job:'+k,'<small>'+id+'　'+hint+'</small><b>'+jobs[k].title+'</b>',done?'entry sealed':'entry',locked&&!resume)
}).join('')+'</div>';
function harborPanel(){
 const current=book.lastMain;
 const rest=Object.entries(store.games||{}).filter(([k,g])=>!g.result&&sideKey(k)).map(([k,g])=>btn('resumeJob:'+k,'续局 · '+CASES[k].title+'　第 '+g.round+' 轮','mainbtn wide')).join('');
 const pending=seasonList.map((x,i)=>[x,i]).filter(([x,i])=>!book.stays[i]&&Object.keys(breaks).some(k=>breaks[k].includes(i)&&store.wins?.[k]));
 const status=ledger[32]?'咒已解 · '+(ledger[32]==='留'?'父亲接唱末句，帆铺从此有人来寻亲。':'末线剪断，阿绡再也听不见母亲的歌。'):ledger[30]?'庙灯压咒 · '+(ledger.voice?'已辨声，记「'+ledger.voice+'」。':'孩子们用生还者的声音应名。'):ledger[29]?'阿绡随船 · 腕上仍有盐痕。':'海难幸存的六个人，被人点出了第七声。';
 const pendingMark=ledger[30]&&!ledger.voice?btn('voices','谁家的孩子 · 辨声','mainbtn wide'):'';
 const next=slate.find(([k,j])=>store.wins?.[k]&&!store.wins?.[j]&&!({5:store.wins?.[6],7:store.wins?.[8],6:store.wins?.[5],8:store.wins?.[7]})[j]);
 const back=current!=null?(ROUTE[current]||[]).map(n=>btn('backMain:'+n,'回主线 · '+label(n)+' '+CASES[n].title,'mutebtn wide')).join(''):next?btn('advance:'+next[1],'回主线 · '+label(next[1])+' '+CASES[next[1]].title,'mutebtn wide'):'';
 popup('归港案簿',(archiveTesting()?btn('archive:filter-port','只读 · 归港抉择与短季','mutebtn wide'):'')+'<div class="eyebrow">同舟五年　·　工签 '+(book.work||0)+' / 8</div>'+eventButton()+rest+back+'<div class="paper">'+status+'</div>'+pendingMark+redTideShelf()+
 entries([29,30,31,32],'南海神庙　/　随船故事')+
 '<p class="notePort">从序章「沉船夜」开始，鳄战后回庙。阿绡随行时点人物技能，可用一次唤名醒神。解咒可以暂缓。</p>'+
 entries([19,20,22,23],'一至二年　/　沿江委托')+
 entries([27,24,25,26,28],'三至四年　/　回港旧事')+
 '<p class="notePort">可试演的委托允许提前挑战并留档。首次结案得一工签，虎战上下合计一签。重玩不重复计奖，不增加主线等级。</p>'+
 '<h3>五年季历　/　短季</h3>'+pending.map(([x,i])=>btn('restPort:'+i,x[0],'mainbtn wide')).join('')+
 '<div class="notePort">'+seasonList.map((x,i)=>x[0]+'　'+(book.stays[i]?.name||'尚未办结')).join('<br>')+'</div>'+btn(s?'home':'close','回航图','mutebtn wide'),!s);
 $('pop').firstElementChild.classList.add('ledgerSheet')
}
function showJob(k){readScene(k,'ledger')}
// 战报和只读案卷共用正文，查看另一条路不需要模拟结算。
const portLines={
 2:'梁穗把船童放在渡棚里。十三年前她也在两声短哨后拼命往前跑。这次她回了头。她向守渡人借了一张弓。',
 4:'梆子响了，工棚下那一截湿缆猛地绷直。江心的木楼重新转向城闸。梁穗指着楼上挥梆的人：「有人在赶它！」',
 9:'茶婆将瓮底的工号按在旧图上。那道已经封死的石沟，竟从泉眼一路通往西闸。明日上山找守泉人。',
 10:'守泉人认得这根红缆。涨水前，他看见有人把它系在西闸的两座工棚上。梁穗在泥里捡起一只小草鞋，鞋口是父亲补的歪针脚。',
 13:'楼里掉出人用的踏蹬、缰扣和骑者调令，押记与雇凶的暗印相合。登楼鳄只是坐骑。水退了，盐痕却爬过肘弯。南海神庙的井里，有人叫出了你们的名字。',
 voice:'「门口那位说我儿子叫沈砚。」卖绡妇摊开孩子的手，一颗豁了角的乳牙。「沈砚换牙那年，你们这条船造好了没有？」',
 names:'殓布单上还写着上一任船主的职分。找出替六人答话的孩子，听最后一段里的补帆梭响。',
 trial:'殓布单、骑者调令和原愿疏叠在灯下，三个押记合在一处。主祭拿一船人的姓名换家人回来。愿疏的背面，写的全是小名。',
 capture:'有人拿粥棚名册冒报军功。',
 old:'老船工指向领头人的袖子。「这道暗押，我在付钱换尺的人身上见过。」',
 paper:'印泥还没干，日期却是昨天。有人在船沉之前就量好了六个人的殓布。',
 copy:'庙祝从铺里抄回了殓布单上的名字。抄本上没有朱印。',
 cut:'阿绡剪断末线，母亲的歌从此沉寂。',
 keep:'阿绡把末线交给父亲。父亲当众唱完那一句。帆铺来了许多寻亲的人。',
 six:'只听到六声。',
 last:'最后那盏灯无人来领。',
 home:'归庙那晚，六个人叫了六声，再没多出一声。',
 haunt:'潮退了，第七声还在。回南海神庙，那盏灯仍亮着。'
};
function voices(){
 popup('谁家的孩子','<p class="story">'+portLines['voice']+'</p><p class="paper">'+portLines['names']+'</p>'+btn('voice:户','逐户辨声 · 应名人得护','mainbtn wide')+btn('voice:帘','隔帘听唱 · 呼名人解失衡','mainbtn wide')+btn('ledger','稍后回庙','mutebtn wide'),false)
}
function restPort(i,to){
 if(sideClues[i])return clueWindow(i,to);
 const [name,story,choices]=seasonList[i];
 popup(name,'<p class="story">'+story+'</p>'+choices.map((t,j)=>btn('stay:'+i+','+j+','+(to??''),t,'mainbtn wide')).join('')+btn('ledger','先去看委托','mutebtn wide'),false)
}
const oldGo=goOn;
goOn=function(k){
 if(s?.result&&s.result.win&&ROUTE[s.k].includes(k)){
  const pending=breaks[s.k]?.find(i=>!book.stays[i]);
  if(pending!=null)return restPort(pending,k)
 }
 oldGo(k)
};
const oldExtra=extraCommand;
extraCommand=function(act,arg){
 const k=Number(arg);
 if(act==='backMain'){
  const pending=breaks[book.lastMain]?.find(i=>!book.stays[i]);
  if(pending!=null)restPort(pending,k);else oldGo(k);
  return true
 }
 if(act==='ledger'){harborPanel();return true}
 if(act==='job'){if(!s&&!sideKey(sel))store.anchor=sel;showJob(k);return true}
 if(act==='resumeJob'){showJob(k);return true}
 if(act==='voices'){voices();return true}
 if(act==='voice'){ledger.voice??=arg;save();showJob(31);return true}
 if(act==='restPort'){restPort(k);return true}
 if(act==='stay'){
  const [i,j,to]=arg.split(','),x=seasonList[i];
  book.stays[i]??={name:x[2][j],to:to?+to:x[3][0],buff:+j?'护':+i===3?'灯':+i===5?'早':'首'};
  save();
  if(to){const pending=breaks[book.lastMain]?.find(n=>!book.stays[n]);if(pending!=null)restPort(pending,+to);else oldGo(+to)}
  else harborPanel();return true
 }
 return oldExtra(act,arg)
};
const oldVictory=victory;
victory=function(){
 oldVictory();
 const el=$('pop').firstElementChild,k=s.k,ok=s.result.win;
 let html='';
 if(ok){
  if(k===2){
   html+='<p class="story">'+portLines[2]+'</p><p class="reward">梁穗 · 缆工转为猎户，下一关可识路与设伏。候补同步。</p>'
  }
  for(const q of ({1:[19],3:[20],7:[22,23],8:[22,23],4:[27],10:[24],11:[26],12:[28]})[k]||[])html+=btn('job:'+q,(q===30?'回南海神庙 · ':'委托 · ')+label(q)+' '+CASES[q].title,'mutebtn wide');
  if(k===13)html='<p class="story">'+portLines[13]+'</p>'+html;
  if(k===9)html+='<p class="story">'+portLines[9]+'</p>';
  if(k===10)html+='<p class="story">'+portLines[10]+'</p>';
  if(k===4)html+='<p class="story">'+portLines[4]+'</p>';
  if(k===30&&!ledger.voice)html+=btn('voices','阿绡的请求 · 谁家的孩子','mainbtn wide');
  if(k===32&&!taleEnd(book,9))html+='<p class="story">'+(s.result.why==='剪'?portLines.cut:portLines.keep)+'</p>';
 }
 if(store.stopover&&k>=19&&k!==29)html+=btn('backSeason','回到本季 · '+seasonList[store.stopover.i][0],'mainbtn wide');
 if(k===29&&ok){
  const clues=(has(s,'船工')?portLines.old:'')+(has(s,'殓布单')?portLines.paper:portLines.copy);
  el.querySelector('.story').textContent=clues+CASES[29].win
 }
 if(freeMode&&k===29&&!ok)html+=btn('advance:0','庙祝复抄 · 01 前往石门，追兵将在大汛出现','mainbtn wide');
 if(k===17&&book.stays[5]?.buff==='早')html+='<p class="story">五年冬 · 归庙。庙祝把每个人的灯交还本人。'+(ledger[32]?portLines.six:portLines.last)+'</p>';
 if(k===17)html+='<p class="story">'+portLines['trial']+'</p>';
 if(k===18)html+='<p class="story">'+portLines.capture+(ledger[32]?portLines.home:portLines.haunt)+'</p>';
 el.insertAdjacentHTML('beforeend',html+btn('ledger','归港案簿 · 委托与短季','mutebtn wide'))
};
CASES[13].title='大汛 · 登楼鳄';
for(let i=14;i<=16;i++)CASES[i].title=CASES[i].title.replace('呼','唤');
CASES[18].title='第二份名簿 · 后日谈';
const oldOpen=openLevel;
openLevel=function(k,again=false,confirmed=false){
 const why=modeLock(book,k);if(why){toast(why);return}
 if(!confirmed)return readScene(k,sideKey(k)?'ledger':'map');
 if(sideKey(k)&&(!sideKey(sel)||sel===30))store.anchor=sel;
 if(!sideKey(k)||k===29)delete store.stopover;
 store.folio=k===29?'prologue':!sideKey(k)?'main':store.folio==='tales'?'tales':'main';
 return oldOpen(k,again,confirmed)
};
