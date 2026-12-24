// 首屏、分档和分年选关。冒险坐标与纸面均由 stamps.js 按关号查找。
const portalAutoRead=!!store.manualResume;
const portalPass=modeKey+'-once';
function startPortal(){
 if(portalAutoRead||s)return;
 let into;try{into=sessionStorage.getItem(portalPass);sessionStorage.removeItem(portalPass)}catch{}
 if(into===(freeMode?'lab':'campaign'))return enterHarbor();
 if(!freeMode&&into==='sail')return setSail();
 modePortal()
}
function modePortal(){
 if(s)return;
 function resume(free){
  try{const b=JSON.parse(localStorage.getItem('gz-huitou-v1'+(free?'':'-priced'))||'{}');
   const n=Object.values(b.wins||{}).filter(Boolean).length;
   return n?'已过 '+n+' 关':Object.keys(b.games||{}).length?'已有存档':free?'全部开放':'从零文出发'
  }catch{return '本机存档'}
 }
 popup('广州无潮','<div class="seaHero"><small>北宋 · 岭南　／　同舟五年</small><strong>广州无潮</strong><p>船能走了。岸上还有一个人。</p></div>'+
 '<div class="seaBody"><div class="seaChoices">'+
 btn('pickMode:campaign','<small>'+resume(false)+'</small><strong>正式模式</strong><span>从沉船夜开始，逐关解锁。带回的人和物，会改变下一次重逢。</span>','seaCard')+
 btn('pickMode:lab','<small>'+resume(true)+'</small><strong>测试模式</strong><span>任选 '+CASES.length+' 场冒险。八人满级，装备、商城和剧情全开，花费全免。</span>','seaCard trial')+
 '</div><div class="seaTrail">'+btn('lesson:start','先试一轮　›','crossLink')+'<small>两种模式分别自动保存，各有三个手动档</small></div></div>',false);
 $('pop').firstElementChild.classList.add('seaDoor');
 const art=$('cityAsset').cloneNode();art.removeAttribute('id');art.hidden=false;$('pop').querySelector('.seaHero').prepend(art)
}
function enterHarbor(){
 if(!freeMode&&!modePassed(book,29)){store.folio='prologue';sel=store.level=0}
 else if(!store.folio||freeMode&&store.folio==='prologue'&&!Object.keys(store.games||{}).length)store.folio='main';
 save();menu()
}
function portalChoose(to){
 if(!['lab','campaign','sail'].includes(to))return;
 const lab=to==='lab';
 if(lab===freeMode)return to==='sail'?setSail():enterHarbor();
 save();if(store.error)return toast('当前进度尚未保存，请检查浏览器的储存权限。');
 try{sessionStorage.setItem(portalPass,to);localStorage.setItem(modeKey,lab?'free':'priced');location.reload()}
 catch{toast('请允许浏览器在本地保存两套独立进度。')}
}
function redTideShelf(){
 const marks=curseStage(book);
 const state=['港上有人失踪','一道红线 · 软甲防护','两道红线 · 水下战斗，可正常涉水、穿水道','三道红线已成鳃 · 可在水下停留办事'][marks];
 const cards=curseIds.map(k=>{
  const block=modeLock(book,k);
  const status=block||(unplayed(k)?'续局':book.records?.[k]?'已通关，可重访':'可出航');
  return btn('pickStage:'+k,'<em>'+label(k)+' · '+CASES[k].place+'</em><b>'+CASES[k].title+'</b><small>'+status+'</small>','seaStage',!!block)
 }).join('');
 return '<section class="curseShelf"><h3>港外委托 · 可选支线</h3><p>'+state+'</p><div>'+cards+'</div></section>'
}
function stageRoom(){
 const all=stampList(),next=modeNext(book);
 const rows=YEARS.map((_,y)=>{
  const group=all.filter(o=>o.year===y+1);
  return '<section><h3>第'+fmt(y)+'年　'+posNames[y]+'　<small>'+group.filter(o=>journeyWon(o.k)).length+' / '+group.length+'</small></h3><div>'+group.map(o=>{
   const block=modeLock(book,o.k),won=journeyWon(o.k),current=!freeMode&&next===forkOf(o.k),reason=block||(unplayed(o.k)?'继续本局':won?'已通关':current?'下一关':o.place);
   return btn('pickStage:'+o.k,'<em>'+o.no+'　'+o.coord+'</em><b>'+o.title+'</b><small>'+reason+'</small>','seaStage'+(current?' now':''),!!block)
  }).join('')+'</div></section>'
 }).join('');
 popup('五年冒险','<p>'+(freeMode?'任选一场开始。':'主线按序开放，07 和 11 各通一条路线即可。')+'　章号旁为行旅图坐标。</p>'+redTideShelf()+rows+btn('close','返回航图','mainbtn wide'));
 $('pop').firstElementChild.classList.add('seaIndex')
}
function portalAction(act,arg){
 if(s)return false;
 if(act==='modePortal'){modePortal();return true}
 if(act==='pickMode'){portalChoose(arg);return true}
 if(act==='beginVoyage'&&freeMode){portalChoose('sail');return true}
 if(act==='goStages'){stageRoom();return true}
 if(act==='pickStage'){readScene(+arg,'map');return true}
 if(!freeMode&&(act==='year'||act==='case')){
  const k=act==='year'?YEARS[+arg][0]:+arg,why=modeLock(book,k);
  if(why){toast(why);return true}
 }
 return false
}
const harborWithoutGrid=mapSelect;
mapSelect=function(){
 harborWithoutGrid();
 if(s)return;
 const list=stampList(),a=$('quay');
 a.insertAdjacentHTML('afterbegin',btn('journey:open',icon('map')+'<b>行旅图</b>','dockbtn seaMap')+btn('goStages',icon('log')+'<b>选关</b>','dockbtn')+(freeMode?btn('archive:home',icon('book')+'<b>全剧情</b>','dockbtn'):''));
 for(const el of $('route').querySelectorAll('.pin')){
  const k=Number(el.dataset.act.split(':')[1]),o=list.find(item=>item.k===k);
  if(!o)continue;
  const why=modeLock(book,k);el.title=o.coord+' · '+o.place+(why?' · '+why:'');
  el.classList.toggle('seaLocked',!!why)
 }
};
