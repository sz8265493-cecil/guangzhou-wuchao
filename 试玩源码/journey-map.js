// 行旅册只认本档的逐关胜绩。预览、未贴、真实印记三种状态不共享写入路径。
let journeySession=null;
const journeyEscape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function journeyDate(){
 const d=new Date();
 return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
}
function journeyWon(k){
 const v=store.wins?.[k];
 return !!store.wins&&Object.hasOwn(store.wins,k)&&(v===true||Number.isInteger(v)&&v>0)
}
function journeyInk(k){
 const d=store.journey?.marked?.[k];
 return journeyWon(k)&&/^\d{4}-\d{2}-\d{2}$/.test(d)?d:''
}
function journeyStatus(){
 const a=journeySession.items,won=a.filter(i=>journeyWon(i.k)),stuck=won.filter(i=>journeyInk(i.k));
 return {a,won,stuck,pending:won.filter(i=>!journeyInk(i.k)),preview:freeMode===true&&journeySession.preview===true}
}
function journeyRecord(ks=[]){
 const u=journeySession;if(!u||u.preview||u.store!==store||u.lab!==(freeMode===true))return;
 const marked={};
 for(const {k} of u.items)if(journeyInk(k))marked[k]=journeyInk(k);
 const today=journeyDate();
 for(const k of ks)if(u.items.some(o=>o.k===k)&&journeyWon(k)&&!marked[k])marked[k]=today;
 store.journey={marked};
 // 集齐日是最后一枚真的落纸日。补贴旧记录不会推定一个虚假的通关日。
 if(Object.keys(marked).length===u.items.length)store.journey.completed=Object.values(marked).sort().at(-1);
 save()
}
// 地景可跨格。跟纸本使用同一套索引，多张图景共享坐标时仍以独立关号存档。
function journeyItems(){return stampList()}
function journeyScene(a){
 if(!a.length)return '';
 // 不移动原图、不改变层次。编号的小点击区独立置顶，避免下一幅跨格图的透明边挡住它。
 const hits=a.map(z=>'<circle class="jmBadge" cx="'+z.bx+'" cy="'+z.by+'" r="3" data-badge="'+z.k+'" data-act="journey:see,'+z.k+'" fill="transparent" aria-hidden="true"/>');
 return sceneLayer(a)+'<g class="jmHits">'+hits.join('')+'</g>'
}
function journeyBindScenes(placed){
 const art=$('jmArtwork'),items=new Map(placed.map(z=>[z.k,z]));
 for(const target of art.querySelectorAll('[data-event]')){
  const z=items.get(+target.dataset.event);if(!z)continue;
  target.classList.add('jmScene');
  target.dataset.act='journey:see,'+z.k;target.dataset.coordinate=z.coord;
  target.setAttribute('role','button');target.setAttribute('tabindex','0');
  target.setAttribute('aria-label',z.coord+'　'+z.no+' '+z.title);
  target.setAttribute('aria-pressed',String(journeySession.focus===z.k))
 }
 art.addEventListener('keydown',ev=>{
  const target=ev.target.closest('.jmScene');
  if(!target||ev.repeat||!['Enter',' '].includes(ev.key))return;
  ev.preventDefault();ev.stopPropagation();journeyFocus(+target.dataset.event)
 })
}
function journeyPaper(){
 const {a,stuck,preview}=journeyStatus();
 const counts=[1,2,3,4,5].map(year=>{
  const main=YEARS[year-1].slice();
  if(year===1)main.unshift(29);
  if(year===5)main.push(18);
  return preview||main.every(k=>forkOptions(k).some(n=>journeyInk(n)))
 });
 const legend=stampFrame({counts}).replace('<svg ','<svg class="jmLabels" ');
 const placed=preview?a:stuck;
 $('jmOver').innerHTML=legend+'<svg id="jmArtwork" class="jmArtwork" width="100%" height="100%" viewBox="0 0 297 210" aria-label="已贴的图景">'+journeyScene(placed)+'</svg>';
 journeyBindScenes(placed)
}
function journeyCluster(o,placed){
 if(!o||!placed.some(z=>z.k===o.k))return '';
 const peers=placed.filter(z=>z.coord===o.coord);
 if(peers.length<2)return '';
 const e=journeyEscape;
 return '<div class="jmCluster"><small>'+e(o.coord)+' · 同格已贴 '+peers.length+' 张</small><div role="group" aria-label="切换同格图景">'+
  peers.map(z=>'<button data-act="journey:see,'+z.k+'" data-neighbor="'+z.k+'" title="'+e(z.title)+'" aria-label="'+e(z.no+'　'+z.title)+'" aria-pressed="'+(z.k===o.k)+'">'+e(z.no)+'</button>').join('')+'</div></div>'
}
function journeyPanel(notice=''){
 const u=journeySession,{a,won,stuck,pending,preview}=journeyStatus(),e=journeyEscape;
 const o=a.find(j=>j.k===u.focus),day=o&&journeyInk(o.k),entitled=o&&journeyWon(o.k),seen=o&&(preview||entitled);
 const state=preview?'预览':day?'已贴':entitled?'待贴':'尚未通关';
 const guidance=preview?'全胜预览含剧透，退出预览时恢复本档实绩。':day?day+' 贴于此地。':entitled?'本关已胜。贴上图景后，故事就留在发生的地方。':'通关后再来领取图景。多张图景可以留在同一格，甲、乙两线分别收集。';
 const available=preview?a:won;
 const picker=(o?'':'<option value="" selected disabled>'+(available.length?'选择图景':'暂时没有已通关的图景')+'</option>')+available.map(z=>{
  const state=preview?'':journeyInk(z.k)?'已贴':'待贴';
  return '<option value="'+z.k+'" '+(z.k===o?.k?'selected':'')+'>'+e(z.coord+'  '+z.no+'  '+z.title+(state?' · '+state:''))+'</option>'
 }).join('');
 const act=(id,name,cs='')=>btn('journey:'+id,name,cs);
 const detail=seen?'<section class="jmFocus"><div class="jmSample">'+sceneSample(o)+'</div><div><small><b class="jmXY">'+e(o.coord)+'</b> 第'+'一二三四五'[o.year-1]+'年 · '+e(o.place)+' · '+state+'</small><h3>'+e(o.no+' '+o.title)+'</h3></div></section>':
  '<div class="jmUnseen">'+(preview?'全胜图景 · 含剧透':stuck.length?'点选图景，重温旧事':'在城中留下你的足迹')+'</div>';
 $('jmSide').innerHTML='<div class="jmCount"><div><b>'+(preview?a.length:stuck.length)+'</b> / '+a.length+' 张</div><small>'+(preview?'预览不计入存档':'已胜 '+won.length+' 场　待贴 '+pending.length+' 张')+'</small></div>'+
  '<div class="jmMeter"><i style="width:'+100*(preview?1:stuck.length/a.length)+'%"></i></div>'+
  (freeMode?'<div class="jmTabs">'+act('actual','本档实绩',preview?'':'on')+act('preview','全胜预览 · 剧透',preview?'on':'')+'</div>':'')+
  detail+journeyCluster(o,preview?a:stuck)+'<p class="jmNote" role="status">'+e(notice||guidance)+'</p>'+
  (!preview&&entitled&&!day?act('stick,'+o.k,'贴上这张图景','jmMain'):'')+
  '<div class="jmChoose"><label for="jmPicker">查找已解锁的图景</label><div class="jmRow"><select id="jmPicker" aria-label="按关号或坐标找图景" '+(available.length?'':'disabled')+'>'+picker+'</select>'+btn('journey:locate',o?'定位 '+e(o.coord):'定位','jmFind',!o)+'</div></div>'+
  (!preview&&pending.length&&(pending.length>1||pending[0].k!==o?.k)?'<div class="jmRow">'+act('next','找待贴的图')+(pending.length>1?act('all','补贴 '+pending.length+' 张'):'')+'</div>':'')+
  '<div class="jmFoot">'+act('print',preview?'打印全胜预览':'打印我的行旅图','jmPrint')+'<small>A4 横向 · 原尺寸打印 · 关闭页眉页脚</small></div>';
 $('jmPicker').onchange=ev=>{if(ev.target.value)journeyFocus(+ev.target.value)}
}
function journeyZoom(change){
 const u=journeySession,m=$('jmSheet');
 u.zoom=change===0?1:Math.max(1,Math.min(4,u.zoom+change));
 m.style.width=100*u.zoom+'%';$('jmScale').textContent=Math.round(100*u.zoom)+'%';
 $('jmWindow').classList.toggle('zoomed',u.zoom>1);
 $('jmMinus').disabled=u.zoom===1;$('jmPlus').disabled=u.zoom===4;
 journeyCenter()
}
function journeyCenter(){
 const u=journeySession,m=$('jmSheet'),p=$('jmWindow'),z=u.items.find(o=>o.k===u.focus);
 p.scrollLeft=u.zoom===1?0:(z?.bx??148.5)/297*m.offsetWidth-p.clientWidth/2;
 p.scrollTop=u.zoom===1?0:(z?.by??105)/210*m.offsetHeight-p.clientHeight/2
}
function journeyLocate(){
 const u=journeySession,z=u.items.find(item=>item.k===u.focus);
 clearTimeout(u.findTimer);$('jmPointer')?.remove();
 if(!z||!(u.preview||journeyWon(z.k)))return;
 // 只短暂标出事件的编号位置，不勾整格，不在未通关地点留下任何标记。
 const locator=document.createElement('span');
 locator.id='jmPointer';locator.setAttribute('aria-hidden','true');
 locator.style.left=z.bx/297*100+'%';locator.style.top=z.by/210*100+'%';
 $('jmOver').append(locator);u.findTimer=setTimeout(()=>locator.remove(),1900)
}
function journeyFocus(k){
 const u=journeySession,z=u.items.find(item=>item.k===k);
 if(!z||!(u.preview||journeyWon(k)))return;
 const prev=u.items.find(item=>item.k===u.focus),focused=document.activeElement;
 const neighbor=focused?.matches('[data-neighbor]'),picker=focused?.id==='jmPicker';
 u.focus=k;
 for(const cell of $('jmOver').querySelectorAll('.jmScene'))cell.setAttribute('aria-pressed',String(+cell.dataset.event===k));
 journeyPanel();
 if(neighbor)$('jmSide').querySelector('[data-neighbor="'+k+'"]')?.focus({preventScroll:true});
 if(picker)$('jmPicker').focus({preventScroll:true});
 // 切换同处图景不重绘地图，也不自动移图。仅在目标离开当前视窗时移动。
 if(u.zoom>1&&prev?.coord!==z.coord){
  const view=$('jmWindow').getBoundingClientRect(),paper=$('jmSheet').getBoundingClientRect();
  const visible=(x,y)=>{const px=paper.left+paper.width*x/297,py=paper.top+paper.height*y/210;return px>view.left&&px<view.right&&py>view.top&&py<view.bottom};
  if(!visible(z.bx,z.by))journeyCenter()
 }
 journeyLocate()
}
function openJourney(k){
 if(journeySession&&$('jmSheet'))return;
 const p=$('pop'),items=journeyItems(),arg=k==null?null:Number(k);
 const from=items.find(z=>z.k===arg),candidate=(from&&journeyWon(arg)?from:null)||items.find(z=>journeyWon(z.k)&&!journeyInk(z.k));
 const old=p.hidden?null:p.firstElementChild;
 const u=journeySession={items,store,lab:freeMode===true,preview:false,focus:candidate?.k??null,zoom:1,old,dismiss:p.dataset.close,scroll:old?.scrollTop,active:document.activeElement};
 const closeLabel=from?'返回战报':old?'返回上页':'返回航图';
 popup('广州城行旅图','<style>@page { size:A4 landscape; margin:0 }</style>'+
  '<header class="jmHead"><div><small>广州无潮　／　'+(u.lab?'测试模式':'正式模式')+'</small><strong>广州城行旅图</strong></div>'+btn('journey:back','‹ '+closeLabel,'jmBack')+'</header>'+
  '<div class="jmGrid"><div class="jmStage"><div class="jmFrame"><div id="jmWindow" tabindex="0" aria-label="可放大及滚动的行旅图"><div id="jmSheet"><img id="jmDelta" alt="广州城及近郊山川水道"><div id="jmOver"></div></div></div></div>'+
  '<div class="jmTools"><small>点选图景或编号 · 放大后拖动</small><button data-act="journey:out" id="jmMinus" aria-label="缩小" disabled>−</button><button data-act="journey:fit" aria-label="恢复全图" id="jmScale">100%</button><button data-act="journey:in" id="jmPlus" aria-label="放大">＋</button></div></div><div id="jmSide"></div></div>',false);
 const d=p.firstChild;d.classList.add('jmDlg');
 // 读内嵌底图作为图像元素，关闭“打印背景图形”时也能留住河流和山色。
 $('jmDelta').src=$('cityAsset').src;
 const frame=$('jmWindow');
 let drag=null,blocked=false;
 frame.addEventListener('pointerdown',ev=>{
  if(ev.pointerType!=='mouse'||ev.button!==0||u.zoom===1)return;
  drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,left:frame.scrollLeft,top:frame.scrollTop}
 });
 frame.addEventListener('pointermove',ev=>{
  if(!drag||drag.id!==ev.pointerId)return;
  const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
  if(!blocked&&Math.hypot(dx,dy)<5)return;
  if(!blocked)frame.setPointerCapture(ev.pointerId);
  blocked=true;frame.scrollLeft=drag.left-dx;frame.scrollTop=drag.top-dy
 });
 const release=()=>{drag=null;setTimeout(()=>{blocked=false},0)};
 frame.onpointerup=frame.onpointercancel=release;
 frame.addEventListener('click',ev=>{if(blocked)ev.stopPropagation()},true);
 d.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.stopPropagation();journeyAction('journey','back')}});
 journeyPaper();journeyPanel();d.querySelector('.jmBack').focus({preventScroll:true})
}
async function journeyPrint(session){
 // 只等这次上图的图景。SVG use 引用的图片在隐藏的全局 defs 中，不能只等底图。
 const photos=new Set($('jmSheet').querySelectorAll('img,image'));
 for(const node of $('jmArtwork').querySelectorAll('use')){
  const ref=node.href?.baseVal;
  if(!ref?.startsWith('#'))continue;
  const source=document.getElementById(ref.slice(1));
  if(!source){toast('一幅图景没有载入，请刷新后重试。');return}
  if(source.localName==='image')photos.add(source);
  else for(const pic of source.querySelectorAll('image'))photos.add(pic)
 }
 try{
  await Promise.all([...photos].map(pic=>{
   if(typeof pic.decode==='function')return pic.decode();
   const image=new Image();image.src=pic.href.baseVal;return image.decode()
  }));
  if(journeySession===session)window.print()
 }catch{if(journeySession===session)toast('图画尚未载入，请稍后重试。')}
}
function journeyAction(act,arg){
 if(act!=='journey')return false;
 const u=journeySession,[cmd,n]=String(arg||'').split(','),k=Number(n);
 if(!u||!$('jmSheet')){
  if(!arg||arg==='open')openJourney();
  else if(/^\d+$/.test(arg))openJourney(+arg);
  else return false;
  return true
 }
 if(cmd==='back'){
  clearTimeout(u.findTimer);journeySession=null;
  if(u.old){
   const p=$('pop');p.replaceChildren(u.old);p.dataset.close=u.dismiss;u.old.scrollTop=u.scroll||0
  }else closePop();
  u.active?.focus?.({preventScroll:true});return true
 }
 if(cmd==='in'||cmd==='out'||cmd==='fit'){journeyZoom(cmd==='fit'?0:cmd==='in'?0.5:-0.5);return true}
 if(cmd==='print'){journeyPrint(u);return true}
 if(cmd==='see'){journeyFocus(k);return true}
 if(cmd==='locate'){
  if(u.focus===null)return true;
  journeyLocate();
  const minZoom=$('jmWindow').clientWidth<530?3:2;
  if(minZoom>u.zoom)journeyZoom(minZoom-u.zoom);else journeyCenter();
  $('jmWindow').scrollIntoView({block:'nearest'});
  return true
 }
 if(cmd==='preview'||cmd==='actual'){
  const show=freeMode===true&&cmd==='preview';
  if(u.preview===show)return true;
  u.preview=show;
  if(!show&&!journeyWon(u.focus))u.focus=null;
  journeyPaper();journeyPanel();journeyZoom(0);return true
 }
 const {pending,preview}=journeyStatus();
 if(cmd==='next'&&pending.length){
  const j=pending.findIndex(o=>o.k===u.focus);
  journeyFocus(pending[(j+1)%pending.length].k);return true
 }
 if(preview)return true;
 if(cmd==='stick'||cmd==='all'){
  const todo=cmd==='all'?pending:pending.filter(o=>o.k===k&&k===u.focus);
  if(!todo.length)return true;
  journeyRecord(todo.map(o=>o.k));journeyPaper();
  const total=journeyStatus().stuck.length;
  journeyPanel(store.error?'浏览器未能保存，请保持此页开启。':total===u.items.length?'四十六张图景已集齐，可以打印装框。':cmd==='all'?'已补贴 '+todo.length+' 张。':'这张图景已贴好。');

  return true
 }
 return true
}
