// 与港口的整队、角色页共用一个存档，浏览故事不消耗或改写进度。
LIVES[9]='阿绡在庙井边收线。江风吹热了，众人都解了衣领，只有她把那条软巾又绕了一圈。';
const crewFace=face,crewPlate=fullPlate;
face=function(i){
 if(i!==heroPic(9))return crewFace(i);
 return '<span aria-hidden="true" class="face ax-ordinary" data-pic="27"></span>'
};
fullPlate=function(i){
 return i===9?'<span role="img" aria-label="阿绡全身像" class="standing ax-full"></span>':crewPlate(i)
};
function branchNow(i){
 if(draft?.study)return draft.study[i];
 if(!book.vault.free&&s&&!s.result)return Number(!!s.crew.find(p=>p.hid===i)?.branch);
 return studySet(book)[i]
}
traitText=function(i,l){
 const [,name,text]=TRAITS[i],[adv,desc]=studyOf(i,branchNow(i));
 return '<b>'+name+'</b>　'+text+'<br><b>'+(l>=7?'进修':'七级')+' · '+adv+'</b>　'+desc
};
function coursePanel(i){
 const active=branchNow(i),fixed=studyLocked(book,i),relay=!book.vault.free&&draft?.k===25&&book.crossing;
 const note=relay?'沿用上场的进修':fixed?'已定修 · 本存档沿用此路':book.vault.free?'测试模式 · 满级，两路任选，出战前可改':teamLevel(book)<7?'七级生效 · 预选可改，船队七级后随出战定修':'下次出战定修 · 定修后本存档不可更换';
 return '<section class="courses"><div><b>第 3 项技能 · 二选一</b><small>'+note+'</small></div><div class="courseRow">'+[0,1].map(c=>{
  const [name,text]=studyOf(i,c),on=active===c;
  return '<button data-act="learn:'+i+','+c+'" aria-pressed="'+on+'" '+((fixed||relay)?'disabled':'')+'><b>'+(on?'◆ ':'◇ ')+name+'</b><span>'+text+'</span></button>'
 }).join('')+'</div></section>'
}
const baseCharacter=character;
character=function(...args){
 baseCharacter(...args);
 const hero=$('pop').querySelector('.heroPage');
 if(!hero)return;
 const i=profileId;
 hero.querySelector('.charStats').insertAdjacentHTML('afterend',storyMarkup(i)+(i===4?merchantMate():'')+(i===9?'<p class="axJoining">'+(book.vault.free?'测试模式可直接选阿绡，行装可在下方配备。':book.harbor?.[30]?'阿绡已入队。她出战时不再提供场外支援，初次出战可从船仓调入装备。':'通关「井边夺簿」后可上场。随船时，她可在专长页替同伴唤名醒神。')+'</p>':''));
 hero.querySelector('.traitBody').insertAdjacentHTML('afterend',coursePanel(i))
};
const firstDraft=drawDraft;
drawDraft=function(){
 const d=draft,i=d.focus;
 d.study??=studySet(book).slice();d.pack??='';
 if(!book.vault.free&&d.k===25&&book.crossing)book.crossing.party.forEach((id,j)=>d.study[id]=book.crossing.gear[j].branch??studySet(book)[id]);
 firstDraft();
 const pop=$('pop'),pane=pop.querySelector('.profile');
 if(!pane)return;
 pane.querySelector('p').insertAdjacentHTML('afterend',coursePanel(i));
 for(const card of pop.querySelectorAll('.recruit:not([disabled])')){
  const h=+card.dataset.act.split(':')[1];card.querySelector('em').textContent+=' · '+studyOf(h,d.study[h])[0]
 }
 if(canSupply(d.k)){
  const choices=['',...Object.keys(RATIONS)].map(key=>{
   const [n,c]=RATIONS[key]||['轻装',0];
   return '<button data-act="provision:'+key+'" aria-pressed="'+(d.pack===key)+'" '+(!book.vault.free&&c>funds(book)?'disabled':'')+'>'+n+'</button>'
  }).join('');
  const price=book.vault.free?'测试模式 · 本场免费':'余 '+money(funds(book))+' · 每套 200 文';
  pop.querySelector('.draftTip').insertAdjacentHTML('afterend','<section class="outfit"><div><b>本场行装</b><small>'+price+'</small></div><div class="outfitRow">'+choices+'</div><p>'+(d.pack?RATIONS[d.pack][2]+'　出战时领取，重开需另取。':'轻装免费。行装全队共用，仅本场有效。')+'</p></section>');
  if(d.pack&&!book.vault.free&&funds(book)<RATIONS[d.pack][1])pop.querySelector('[data-act="deploy"]').disabled=true
 }
};
const crewSkill=skillLabel;
skillLabel=function(h){
 let out=crewSkill(h);
 const show=[s.level>=7?studyOf(h.hid,h.branch)[0]:'',s.pack?RATIONS[s.pack][0]+' ×'+s.left:''].filter(Boolean);
 return show.length?out.replace('<span>',' · '+show.join(' · ')+'<span>'):out
};
const beforeCommand=partyCommand;
partyCommand=function(act,arg){
 if(act==='aidePage'){
  if(profileId===4&&$('pop').querySelector('.heroPage'))aideFolio();
  return true
 }
 if(storyCommand(act,arg))return true;
 const pop=$('pop'),top=pop.firstElementChild?.scrollTop||0;
 if(act==='learn'){
  const [i,c]=arg.split(',').map(Number);
  if(!studyAllowed(book,i,c)||(!book.vault.free&&draft?.k===25&&book.crossing))return true;
  if(draft)draft.study[i]=c;else{studySet(book)[i]=c;save()}
  if(pop.querySelector('.heroPage'))character();else drawDraft();
  pop.firstElementChild.scrollTop=top;return true
 }
 if(act==='provision'&&draft){
  if(!arg||RATIONS[arg])draft.pack=arg||'';
  drawDraft();pop.firstElementChild.scrollTop=top;return true
 }
 if(act==='reviewCourse'&&draft){drawDraft();return true}
 if((act==='deploy'||act==='sealCourse')&&draft){
  const d=draft;
  if(!muster(d.k,d.team,book))return true;
  const seal=d.team.filter(i=>!studyLocked(book,i));
  if(act==='deploy'&&!book.vault.free&&d.k!==12&&teamLevel(book)>=7&&seal.length){
   popup('确认定修','<p class="paper">船队已到七级。以下船员的进修在本存档内将固定，本次确认后立即出战。</p><div class="courseConfirm">'+seal.map(i=>'<p>'+ROSTER[i][0]+'　·　'+studyOf(i,d.study[i])[0]+'</p>').join('')+'</div>'+(d.pack?'<p>'+RATIONS[d.pack][0]+'　−200 文</p>':'')+'<div class="flex">'+btn('reviewCourse','返回调整')+btn('sealCourse','定修并出战','mainbtn')+'</div>',false);
   return true
  }
  if(!enroll(book,d.k,d.team,d.study,d.pack)){drawDraft();toast('请核对本场人选、进修与余款。');return true}
  act='deploy'
 }
 return beforeCommand(act,arg)
};
async function trainingResponse(){
 const game=s;
 while(game===s&&!game.result&&game.prompts?.length){
  const q=game.prompts[0],h=game.crew[q.by];
  await new Promise(resolve=>{
   const keys=q.options.map((o,j)=>'<button class="mutebtn" data-reply="'+j+'">'+o.label+'</button>').join('');
   popup(h.name+' · '+q.name,'<p class="paper">'+studyOf(h.hid,h.branch)[1]+'</p><div class="skillchoices">'+keys+'</div><button class="mainbtn wide" data-reply="-1">放弃本次机会 · 保留次数</button>',false);
   for(const el of $('pop').querySelectorAll('[data-reply]'))el.onclick=e=>{
    e.stopPropagation();studyReply(game,+el.dataset.reply);closePop();render();sync();resolve()
   }
  })
 }
}

function merchantMate(h){
 const inPlay=!!h,ready=inPlay?h.pairAt!==s.round:true;
 const kit=h?.kit||book.bags[4].slots;
 const label=inPlay?(ready?(s.level>=3?'双铃或连击 · 本轮可用':'双铃 · 本轮可用'):'本轮已协作'):'随行侍女 · 同格同行';
 const accent=staffReady({hid:4,kit})?'星衡杖可用':'双手已占用，星衡杖收起';
 const text='<span class="face persian zaynab" aria-hidden="true"></span><span><small>'+label+'</small><b>宰娜卜　·　双铃索</b><small>'+accent+(inPlay&&ready&&!skillOptions(s).some(o=>o.bell)?' · 暂无响铃目标':'')+'</small></span>';
 return inPlay?'<section class="mateCard">'+text+'</section>':btn('aidePage',text+'<strong>查看立绘 ›</strong>','mateCard')
}
function aideFolio(){
 popup('宰娜卜 · 随行侍女','<div class="mateSpread">' + costumePlate('aide') + '<article><small>法尔斯　／　宝石商船</small><h3>两声过埠</h3><p>跳板上挤满了抢着卸货的脚夫。她把账簿往腋下一夹，摇了两声铃。人群朝两边让开，最先下船的却是个抱着孩子的妇人。哈米德从舷边探出头，放下手杖，替她接过了包袱。</p><dl><dt>随行</dt><dd>随哈米德同格出战，共享行动与状态，不占队伍名额。哈米德倒地时暂停协作。</dd><dt>双铃索 · 引声</dt><dd>普通战中点「调度 · 双铃」，花 1 精力，使两格内一名可见、尚未失衡的敌人失衡。下次攻击它时命中要求降低 1。</dd><dt>三级 · 连击</dt><dd>本轮尚未协作时，首次相邻攻击自动加 1 枚骰。与引声每轮二选一。</dd><dt>商人的星衡杖</dt><dd>留一只手就可使用。花 2 精力，距离 1 格，掷 2 枚骰，对失衡目标多掷 1 枚。双手占满时自动收起。</dd></dl>'+btn('coat:aide,one','全身像与手涂配色','brass')+'</article></div>'+btn('person:4','‹ 返回哈米德','mainbtn wide'),false);
 $('pop').firstElementChild.classList.add('mateFolio')
}
