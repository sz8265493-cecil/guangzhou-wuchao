for(const [i,row] of redTideCases.entries()){
 const k=curseIds[i];OPENINGS[k]=row[8];passTerms[k]=CASES[k].guide[0]
}
for(const [k,j] of Object.entries(jobsPlus)){OPENINGS[k]=j.intro;passTerms[k]=j.how}
grantRelics(book);
const redTideOldPierGoal='解开 F3 拖缆、在 E5 截白枝，各 2 精力，可站本格或相邻格。把白枝送回 B5（1 精力）。本局沿用原来的码头。';
const previousTasks=tasks,previousAdvice=guidance;
tasks=function(){
 if(curseMission(s.k)){
  if(s.k===48)return [...['F3','E5'].map(c=>[c+' '+s.obj[c],has(s,c)]),['B5 交付白枝',has(s,'交白枝')]];
  const gate=s.k===46?'D2':'E3',aboard=has(s,'送上船');
  return [[gate+' '+s.obj[gate],has(s,gate)],['接起孩子',aboard||s.crew.some(h=>h.cargo)],['送到 B5 接应船',aboard]]
 }
 const j=jobsPlus[s.k];if(!j)return previousTasks();
 const list=j.points.map(c=>[c+' '+s.obj[c],has(s,c)]);
 if(j.mode==='截首')list.push(['击退教徒',!living(s,'教')]);
 if(j.mode==='守点')list.push(['第 3 轮起，轮末两处同时有人守',s.round>=3&&j.points.every(c=>onStation(s,c))]);
 return list
};
guidance=function(){return s.k===48&&s.redTideRevision!==2?redTideOldPierGoal:curseMission(s.k)?CASES[s.k].guide[0]:s.k===29?'沿海滩往下走，绿边集合。可选任务各花 2 点，登船时自动交付。':jobsPlus[s.k]?.how||previousAdvice()};
function mysteryText(i){
 const [q,a,ask,answer]=mysteries[i];
 return '<p class="clueAnswer">'+(cleared(book,a)?'已解 · '+ask+'<br>'+answer:cleared(book,q)?ask+'　继续追查至 '+label(a)+' 关。':'从「'+CASES[q].place+'」的故事里寻找线索。')+'</p>'
}
function campaignBrief(k){
 const main=mainPath.includes(forkOf(k)),pair=forkOptions(k);
 if(!main)return '';
 const reward=milestones[k]?.[1],paid=cleared(book,k);
 const intro=pair.length>1?'<b>'+pair.map(label).join(' 或 ')+' · 二选一</b><br>任一路完成后进入 '+label(ROUTE[k][0])+'。另一路可重玩，首胜钱和历练只给一次。<br>':'';
 const warning=k===17?'主祭每轮首次受击前可借三道影子获得最多 2 护。让影子失衡、削弱或退场，都能削减掩护。':yearOf(k)>0&&words(CASES[k].en).some(v=>sentries.includes(v[2]))?'敌人守点时，独自贴身办事会在事后被阻截 2 伤。相邻同伴掩护或使守敌失衡可免。':'';
 return '<div class="pathNote">'+intro+(paid?'已获历练':'首胜 · 历练 +1')+(reward?'　'+reward:'')+'<br>'+levelTip(book)+(warning?'<br>'+warning:'')+'</div>'
}
function progressPage(){
 const n=xp(book),l=teamLevel(book);
 const perks=Object.entries(milestones).sort(([a],[b])=>mainPath.indexOf(+a)-mainPath.indexOf(+b)).map(([k,[id,t]])=>'<p class="pathNote">'+(cleared(book,k)?'✓ ':'○ ')+label(k)+'　'+t+(id?'<br>'+SHOP[id][3]:'')+'</p>').join('');
 const names=activeCrew.map(i=>'<div class="pathNote"><b>'+ROSTER[i][0]+'</b>'+mysteryText(i)+'</div>').join('');
 room('船队成长 · '+l+' 级','<h3>主线历练　'+n+' / 30　·　'+levelTip(book)+'</h3><progress max="30" value="'+n+'"></progress><p>每个主线编号首次过关加 1 点，甲乙合计 1 点。每 3 点全队升一级，候补同步，最高 10 级。序章、后日谈、个人剧情、重打不加历练。跳关临时补级不记进存档。</p>'+(book.legacyRank>1?'<p>沿用旧档至少 '+book.legacyRank+' 级，按已完成关卡继续累计。</p>':'')+'<h3>新的本领</h3><p>3 级获得职业传承。7 级开始选进修，10 级每战可在不同轮用两次。每人的精力与生命成长见角色面板。</p><p>照应在战斗中点人物技能，花 1 精力给相邻同伴 2 护。每战一次，每轮最多一次，滑页和听证除外。装备奖励到「角色」选防具穿上。</p><h3>关卡奖励</h3>'+perks+'<h3>同伴的疑问</h3>'+names+btn('close','返回航图','mainbtn wide'))
}
const progressAction=extraCommand;
extraCommand=function(act,arg){
 if(act==='progress'){progressPage();return true}
 return progressAction(act,arg)
};
const progressMap=mapSelect;
mapSelect=function(){
 progressMap();if(s||store.folio!=='main')return;
 const y=yearOf(sel);
 $('route').insertAdjacentHTML('beforeend','<aside class="rankRibbon">'+btn('annual:'+y,yearThemes[y][0]+' '+YEARS[y].filter(k=>cleared(book,k)).length+'/6'+annualAlert(y),'clueTab')+btn('progress','船队 '+teamLevel(book)+' 级　'+xp(book)+'/30 ›','clueTab')+'</aside>');
 if(y===1)$('route').querySelector('.clueRibbon b').textContent='07、11 各选一路';
 if(y===4)$('route').insertAdjacentHTML('beforeend','<aside class="clueRibbon">'+btn('case:18','31 后日谈 · 第二份名簿','clueTab')+'</aside>')
};

function bonusText(k){
 const t=bonusGoals[k];return t?'<div class="bonusBox"><b>可选任务 · 不影响过关</b>'+t.map(x=>'<p>'+x+'</p>').join('')+'</div>':''
}
function showOrder(g){
 const change=g.swap?btn('shift:undo','撤销换位 · '+g.swap.who,'mutebtn wide'):shiftOptions(g).map(o=>btn('shift:'+o.key,o.who+'　'+o.title+'（与'+o.other+'互换）','mutebtn wide')).join('');
 const cards=g.cards.map((c,i)=>{
  const h=c.type?groupOrder(g,c)[0]:g.crew[c.seat],tag=c.type?rankOf(c.type):h.soaked?'落水 −2 精力':'船员';
  return '<button class="turnCard '+(c.type?'opponent':'friend')+'" style="'+(c.type?foeStyle(c.type):'')+'" data-act="cardInfo:'+i+'"><strong>'+(i+1)+'</strong>'+unitPortrait(h)+'<span><b>'+cardTitle(g,c)+(c.type?' ×'+c.ids.length:'')+'</b><small>'+(c.type?tag+'敌群':tag)+' · '+(c.type?groupOrder(g,c).map(e=>e.c).join(' → '):h.c)+'</small></span></button>'
 }).join('');
 return '<section class="stack"><h3>第 '+g.round+' 轮 · 翻牌顺序</h3><p class="smallnote">一人一张，同兵种共一张。格号为预排，轮到该组时从近到远行动，同距先上后左。</p><div class="turnCards">'+cards+'</div>'+
 (g.intent?'<div class="orderIntent"><b>'+INTENTS[g.intent]+'</b>　'+intentLine(g)+'</div>':'')+
 (change?'<small>每轮最多换一次，每种能力每战一次。开始后消耗。</small>'+change:'')+'</section><div id="endbar">'+btn('plan','开始本轮 · '+cardTitle(g,g.cards[0])+'先动','mainbtn')+'</div>'
}
function orderPreview(g){
 const next=g.cards.slice(g.cursor).map(c=>{
  const n=c.type?readyFoes(g,c).length:Number(g.crew[c.seat].hp>0);
  return n?'<span class="'+(c.type?'rival':'')+'" style="'+(c.type?foeStyle(c.type):'')+'">'+cardTitle(g,c)+(c.type?' ×'+n:'')+'</span>':''
 }).filter(Boolean);
 return '<div class="turnLine">接下来　'+(next.join(' › ')||'轮末结算')+'</div>'
}
const orderCommand=extraCommand;
extraCommand=function(act,arg){
 if(s?.phase==='plan'&&act==='shift'){if(shiftOrder(s,arg)){panel();sync()}return true}
 if(s?.phase==='plan'&&act==='cardInfo'){
  const c=s.cards[+arg];info(c.type?groupOrder(s,c)[0]:s.crew[c.seat]);return true
 }
 return orderCommand(act,arg)
};
// 在全部视图载入后打开航图。
function patrolAdvice(e){
 const role=patrolRoles[e.type];
 return role?'<p class="watchTip">应对　'+role[8]+'</p>':''
}
function patrolList(k,resume){
 let rows=patrolMuster(k);
 if(resume){
  const alive=new Map();
  for(const e of store.games[k].foes||[])if(e.hp){
   if(!alive.has(e.type))alive.set(e.type,{...e,count:0});
   alive.get(e.type).count++
  }
  rows=[...alive.values()]
 }
 if(!rows.length)return '';
 return '<details class="briefRules watchList"><summary>'+(resume?'场上':'开场')+'敌群　'+rows.map(e=>e.title+' ×'+e.count).join('、')+'</summary>'+rows.map(e=>'<div class="watchEntry">'+unitPortrait(e)+'<div><b>'+e.title+' ×'+e.count+'　'+rankOf(e.type)+'</b><p>'+e.skill+'</p>'+patrolAdvice(e)+'</div></div>').join('')+'</details>'
}
