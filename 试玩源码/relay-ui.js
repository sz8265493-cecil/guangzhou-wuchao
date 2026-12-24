// 入口与桌边提示。教学回放不调用 sync，战役和教学互不覆盖。
const voyaging=()=>Boolean(store.games?.[29]||Object.keys(store.wins||{}).length||store.openSail);
const returnRules='一轮全队只有一枚接应牌。轮到你时留出 1 精力，选一组还没动的敌人，或轮末。到点再决定和谁交接、换位，或让同伴走一步到你身旁。牌用过即翻面，失约也不返还。';
function returnGuide(){
 const current=unplayed(29),state=book.vault.free?'无限钱练习':money(funds(book))+' · 公仓草鞋 '+supply(book,'鞋')+' 双';
 const names=activeCrew.map(i=>ROSTER[i][0]).join('、');
 popup('广州无潮','<div class="crossCover"><div><small>广 州 无 潮　 /　 同 舟 五 年</small><h3>回头一潮</h3><p>船能走了。岸上还有一个人。</p></div></div>'+
 '<div class="crossCopy"><div class="crossBy"><b>沉船夜　/　扶胥港外</b><span>'+state+'</span></div>'+
 '<p>灯照到船舷下，一只手还攥着缆绳。另一边，殓布单就要被水卷走。上面的日子，比这场船难早了一天。</p>'+
 '<div class="crossChoices">'+btn('lesson:start','<strong>先试一轮</strong><small>同一批水匪，两种走法</small>','crossTry')+btn('beginVoyage','<strong>'+(current?'继续沉船夜':'从沉船夜出发')+'</strong><small>五轮登船 · 正式战役</small>','crossPlay')+'</div>'+
 '<div class="crossAside"><small>八名主角 · 每关最多四人出战 · 阿绡随剧情加入</small>'+btn('crossLedger','回到船上的人和物','crossLink')+'</div>'+
 '<details><summary>第一次玩，怎么做决定？</summary><p>先看整轮敌我牌序，再花精力走位和办事。普通敌人给固定威力，只有玩家掷十面骰。每个兵种一张牌，同组逐个行动。</p><p>'+returnRules+'</p><p>'+names+'。初次只求全员脱险。带回人或单据会得到不同回报。</p></details>'+
 btn('atlasBack','进入航图　›','crossLink crossExit')+'</div>',false);
 $('pop').firstElementChild.classList.add('crossIntro')
}
function crossLedger(){
 const list=echoBook(book).map(x=>'<div class="crossLine"><b>'+x.name+'</b><p>'+x.detail+'</p></div>').join('');
 popup('人情与凭据', '<p class="paper">岸上相帮的人各有自己的去处。每人只能帮这条船一次。过关才算赴约，失败重试不扣。</p>'+list+
 '<h3>留一步</h3><p class="paper">'+returnRules+'换位或交接须相邻。靠拢要求同伴走一格后与你相邻。不能攻击、捡物或直接交任务。</p>'+
 '<h3>第一笔工钱</h3><p class="paper">序章救回老船工得藤肩架，带回殓布单得纸灯。石门首胜有 200 文和珍珠。可以补一双草鞋，或把珍珠换 300 文凑厚衬，也可拆料做四杯凉茶。记得到角色页穿戴。</p>'+
 (s?'':btn('returnGuide','回到开场','brass wide'))+btn('close',s?'回到战场':'回航图','mainbtn wide'))
}
const crossTools=tools;
tools=function(){
 crossTools();
 if(!s)$('tools').insertAdjacentHTML('afterbegin',btn('modePortal',freeMode?'测试模式':'正式模式','crossRoot'))
};
function setSail(){
 store.openSail=true;store.folio='prologue';save();menu();readScene(29,'map')
}
function returnCommand(act,arg){
 if(act==='archive')return openStoryArchive(arg);
 if(journeyAction(act,arg)||portalAction(act,arg))return true;
 if(act==='returnGuide'&&!s){returnGuide();return true}
 if(act==='lesson'&&!s){encounterPage(arg);return true}
 if(act==='beginVoyage'&&!s){setSail();return true}
 if(act==='atlasBack'&&!s){store.openSail=true;save();closePop();return true}
 if(act==='crossLedger'){crossLedger();return true}
 if(!s||s.result)return false;
 if(act==='pickRelay'&&s.phase==='hero'){
  const h=actor(s),opts=relayWindows(s);
  if(!opts.length)return true;
  popup('给谁留一步？','<div class="crossLine"><b>'+h.name+' · '+h.c+'　余 '+s.ap+' 精力</b><p>现在花 1 点，余下精力仍可照常使用。接应时再选同伴和动作。每轮全队一次。</p></div><p class="paper">相邻可换位，或让空手者接过对方带的人或物。两格内的同伴也可走一格到你身边。有人倒下、走远或无路可靠时可能落空。</p>'+opts.map(x=>btn('setRelay:'+x.index,'留到'+x.when,'mainbtn wide')).join('')+btn('close','先不留','mutebtn wide'));return true
 }
 if(act==='setRelay'){
  const before=structuredClone(s);if(!relayReserve(s,+arg))return true;
  closePop();mode='move';undo.push(before);sync();
  if(s.ap===0){next(s);drive()}else render();return true
 }
 if(act==='chooseRelay'){
  if(relayResolve(s,arg)){mode='move';sync();drive()}return true
 }
 return false
}
function relayBox(){
 const r=s.relay,lead=s.crew[r.donor],by=relayOptions(s);
 return '<section class="crossWindow"><small>'+r.when+'　/　接应</small><h2>'+lead.name+'在 '+lead.c+' 等你</h2><p>选一个动作。敌人会按新的位置重新选目标。接应不占同伴的行动。</p>'+
 (s.k===29?'<p>水匪会追带人或物的船员。换人背，可能给另一条路招来水匪。</p>':'')+
 by.map(o=>btn('chooseRelay:'+o.id,o.label,'crossAction '+o.kind)).join('')+btn('chooseRelay:pass','放弃这次接应','mutebtn wide')+'</section>'
}
const crossPanel=panel;
panel=function(){
 const el=$('panel');
 if(s.phase==='relay'){el.innerHTML=relayBox()+objectives()+orderPreview(s);return}
 crossPanel();
 if(!['hero','plan'].includes(s.phase))return;
 const echo=echoNote(s,book),host=el.querySelector('.mission');
 if(host&&echo)host.insertAdjacentHTML('beforeend',btn('crossLedger','<b>船上记事</b> '+echo,'crossEcho'));
 if(s.phase==='plan'){
  el.querySelector('.turnCards')?.insertAdjacentHTML('beforebegin','<div class="crossTip">本轮可留一步 · 轮到你时花 1 精力，在敌群前或轮末接应同伴。</div>');return
 }
 const r=s.relay;
 if(r?.round===s.round){
  const text=r.state==='waiting'?s.crew[r.donor].name+'留在'+r.when:({passed:'已放弃',lost:'接应落空',done:'已接应'})[r.state];
  el.querySelector('.queueHint')?.insertAdjacentHTML('afterend','<div class="crossTip">留一步　'+text+'</div>')
 }else if(relayWindows(s).length){
  el.querySelector('#endbar')?.insertAdjacentHTML('afterbegin',btn('pickRelay','留一步 <small>1</small>','crossHold'))
 }
};
const crossVictory=victory;
victory=function(){
 crossVictory();
 if(s?.result){
  const q=$('pop').firstElementChild,w=wakeScript(s,book);
  if(s.k===11&&s.result.win&&!s.done.includes('封匣')&&q.querySelector('.story'))q.querySelector('.story').textContent='潮势退了。匣子仍留在码头，旧账还没有结清。';
  if(w)q.querySelector('.story')?.insertAdjacentHTML('afterend','<div class="crossLine"><b>'+w.title+'</b><p>'+w.body+'</p></div>');
  if(s.result.win&&!curseMission(s.k))q.querySelector('.reward')?.insertAdjacentHTML('afterend',btn('journey:'+s.k,'本关纪念印 · 广州城行旅图','brass wide'))
 }
 const note=s?.result&&echoNote(s,book);
 if(!note)return;
 const dialog=$('pop').firstElementChild;
 (dialog?.querySelector('.reward')||dialog?.querySelector('.story'))?.insertAdjacentHTML('afterend','<div class="crossLine"><b>船上记事</b><p>'+note+'</p></div>')
}
