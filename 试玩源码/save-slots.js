// 三个独立手动档。只在确认读取时复制回对应模式的自动档。
const manualKey=i=>'gz-huitou-manual-v1-'+(freeMode?'lab-':'campaign-')+i;
const modeTitle=free=>free?'测试模式':'正式模式';
const slotText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function readManual(raw){
 if(raw===null)return null;
 try{
  const f=JSON.parse(raw),b=f.state?.book;
  if(f.version!==1||!b||b.vault?.free!==freeMode||!Array.isArray(b.party)||!b.party.length||b.party.length>4||new Set(b.party).size!==b.party.length||!b.party.every(i=>Number.isInteger(i)&&i>=0&&i<10)||!Array.isArray(b.bags)||!b.nodes||!Number.isFinite(f.when)||!CASES[f.state.level])return false;
  if(f.battle!=null){
   const g=f.state.games?.[f.battle];
   if(!g||g.k!==f.battle||!Array.isArray(g.crew)||!['hero','plan','court','relay'].includes(g.phase))return false
  }
  return f
 }catch{return false}
}
function describeManual(f){
 const b=f.state.book,g=f.state.games?.[f.battle],l=CASES[f.state.level];
 const spot=g?label(g.k)+' '+l.title+' · 第 '+g.round+' 轮 · '+(g.phase==='hero'?actor(g).name+' '+g.ap+' 精力':g.phase==='plan'?'翻牌':g.phase==='relay'?'接应':'听证'):'航图 · '+(f.state.folio==='tales'?'个人剧情':f.state.folio==='prologue'||!f.state.folio&&!b.openedMap&&!Object.keys(f.state.games||{}).length?'沉船夜':l.title);
 return '<b>'+slotText(f.note||spot)+'</b><small>'+(f.note?slotText(spot)+'　':'')+modeTitle(b.vault.free)+' · '+teamLevel(b)+' 级 · '+(b.vault.free?'不限钱':money(funds(b)))+'</small><small>'+new Date(f.when).toLocaleString('zh-CN',{hour12:false})+'</small>'
}
let slotSnapshot=[],slotPending=null;
function saveRoom(message=''){
 if(locked){toast('行动结算完再存档');return}
 slotPending=null;
 try{slotSnapshot=[1,2,3].map(n=>localStorage.getItem(manualKey(n)))}
 catch{popup('无法访问本地存档','<p>当前浏览器禁用了本地存储。允许保存网站数据后再试。</p>');return}
 const rows=slotSnapshot.map((raw,j)=>{
  const f=readManual(raw),n=j+1;
  return '<article class="saveRow"><strong>0'+n+'</strong><div>'+(f?describeManual(f):raw===null?'<b>空存档</b><small>可以保存当前进度</small>':'<b>存档损坏或版本不兼容</b>')+'</div><div class="saveActions">'+btn('writeSlot:'+n,raw===null?'保存':'覆盖','brass')+btn('readSlot:'+n,'读取','mainbtn',!f)+btn('eraseSlot:'+n,'删除','eraseBtn',raw===null)+'</div></article>'
 }).join('');
 popup('本地存档','<div class="saveIntro"><b>'+modeTitle(freeMode)+' · '+(s?CASES[s.k].title+'　第 '+s.round+' 轮':'航图')+'</b><p>两种模式各有三个独立位置。自动保存不会改写手动档。请用同一浏览器和同一路径的文件读取，清除网站数据会删除存档。</p></div><div role="status" class="saveNotice">'+slotText(message)+'</div>'+rows+'<div class="saveFoot">'+btn('resetRun','初始化当前进度','eraseBtn')+btn('close',s?'返回战场':'返回航图','mutebtn')+'</div>');
 $('pop').firstChild.classList.add('saveRoom')
}
function slotPrompt(act,n){
 const reset=act==='resetRun',raw=slotSnapshot[n-1],f=readManual(raw);
 if(!reset&&![1,2,3].includes(n))return;
 const write=act==='writeSlot',read=act==='readSlot',erase=act==='eraseSlot';
 if(read&&!f||erase&&raw===null)return;
 const title=reset?'初始化当前进度':(write?(raw===null?'保存':'覆盖'):read?'读取':'删除')+'存档 0'+n;
 const desc=reset?'将清空「'+modeTitle(freeMode)+'」的自动进度，重新从沉船夜开始。保留三个手动档和另一种模式的进度。':
 write?'保存当前战役、全部关卡、队伍、装备和钱物。'+(raw!==null?'原手动档会被覆盖。':''):
 read?'将恢复到这个时间点，替换「'+modeTitle(f.state.book.vault.free)+'」的自动进度。'+'如需保留现在的进度，请先存入其他位置。':
 '只删除这个手动档，当前进度保持不变。删除后无法撤销。';
 slotPending={act,n,raw};
 popup(title,(f?'<div class="oldSlot">'+describeManual(f)+'</div>':'')+'<p>'+desc+'</p>'+(write?'<label>存档备注（可选）<input id="saveNote" maxlength="28" placeholder="例如　试用新队伍前"></label>':'')+'<div class="saveFoot">'+btn('slots','取消','mutebtn')+btn('slotConfirm','确认'+(reset?'初始化':title.slice(0,2)),erase||reset?'eraseBtn':'mainbtn')+'</div>',false);
 $('pop').firstChild.classList.add('saveConfirm')
}
function commitSlot(){
 if(!slotPending||locked)return;
 const {act,n,raw}=slotPending;slotPending=null;
 try{
  if(act==='resetRun'){
   localStorage.setItem(key,JSON.stringify({sound,quick}));location.reload();return
  }
  const id=manualKey(n);
  if(localStorage.getItem(id)!==raw)return saveRoom('这个存档刚被修改，请重新选择。');
  if(act==='eraseSlot'){
   localStorage.removeItem(id);saveRoom('已删除存档 0'+n);return
  }
  if(act==='writeSlot'){
   const state=structuredClone(store);
   state.level=s?.k??sel;delete state.error;
   if(s)(state.games??={})[s.k]=structuredClone(s);
   const data=JSON.stringify({version:1,when:Date.now(),note:$('saveNote').value.trim(),battle:s?.k??null,state});
   if(!readManual(data))return saveRoom('请等待当前行动结算后再试。');
   localStorage.setItem(id,data);saveRoom('已保存到 0'+n);return
  }
  const f=readManual(raw);
  if(!f)return saveRoom('无法读取，当前进度未改变。');
  const free=f.state.book.vault.free,auto='gz-huitou-v1'+(free?'':'-priced');
  const prior=localStorage.getItem(auto);
  f.state.manualResume={n,k:f.battle};
  localStorage.setItem(auto,JSON.stringify(f.state));
  try{localStorage.setItem(modeKey,free?'free':'priced')}
  catch(e){if(prior===null)localStorage.removeItem(auto);else localStorage.setItem(auto,prior);throw e}
  location.reload()
 }catch{saveRoom('未能写入。请检查本地存储权限或剩余空间。')}
}
if(store.manualResume){
 const {n,k}=store.manualResume;delete store.manualResume;save();
 if(k!=null&&unplayed(k))openLevel(k,true,true);
 toast('已读取存档 0'+n)
}
