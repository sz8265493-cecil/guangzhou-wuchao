function foeStyle(t){return '--enemy-ink:#'+tideInks[t]+';'}
function unitPortrait(h){
 if(!h?.type||!BEST[h.type])return h?face(h.pic):'';
 const t=h.type,p=BEST[t][2]+6;
 const tag=BEST[t][1]==='人'?'folk':BEST[t][1]==='妖'?'wild':'shade';
 return face(p).replace('class="face ','data-foe="'+t+'" class="face foePortrait '+tag+' ').replace('style="','style="'+foeStyle(t)).replace('</span>','<b class="kindMark">'+t+'</b></span>')
}
function groupMessage(g){
 const e=g.foes.find(x=>x.id===g.fighting[0]);if(!e)return '';
 const n=g.fighting.filter(id=>g.foes.some(t=>t.id===id&&t.hp)).length;
 return '<div class="startnote groupToast" style="'+foeStyle(e.type)+'">'+unitPortrait(e)+'<div><b>'+BEST[e.type][0]+'　'+e.c+'</b><br><small>'+(patrolRoles[e.type]?'按兵种行动':INTENTS[g.intent])+' · '+(n>1?'随后 '+g.fighting.slice(1).map(id=>g.foes.find(t=>t.id===id&&t.hp)?.c).filter(Boolean).join(' → '):'本组行动至此结束')+'</small></div></div>'
}
function yearStory(k){
 const n=coreNotes[forkOf(k)];if(!n)return '';
 return '<div class="yearBeat"><b>'+n[0]+'</b><p>'+n[1]+'</p></div>'
}
const choiceTaken=k=>book.watch?.[forkOf(k)]!=null;
const choicePending=k=>watchChoices[forkOf(k)]&&cleared(book,k)&&!choiceTaken(k);
function eventButton(){
 if(!visitReady(book))return '';
 return btn('wenVisit','渡头偶遇 · '+wenEvents[book.encounter.story][0]+'　'+(book.harbor[21]?'已完结':book.encounter.choice===1?'已送行':book.encounter.choice===0?'已接委托':'新来信'),'brass wide')
}
function visitPage(){
 if(!visitReady(book))return;
 const {story,choice}=book.encounter,[name,words]=wenEvents[story];
 const options=choice==null?btn('wenPick:0','陪他验缝 · 开放额外委托','mainbtn wide')+btn('wenPick:1','替他捎口信 · 得葛粉糕一份','mutebtn wide'):
 choice===0?'<p>文榫请大家到端溪旧石渡。完成委托后，守闸一战首位船员开场得 1 护，与还尺不叠加。</p>'+btn('job:21',unplayed(21)?'继续验缝':book.harbor[21]?'重温 · 石灰封缝':'去石渡 · 石灰封缝','mainbtn wide'):
 '<p>学徒隔天提了食盒上船。船匠没来，倒托他带了句话。下回要认得自己的工号，也要记得旁边那个人的。葛粉糕已放进船仓。</p>';
 popup('渡头偶遇 · 文榫','<h3>'+name+'</h3><p class="story">'+words+'</p><p>此行只遇一回。文榫在岸上接应，不占出战席。两种选择均不影响主线通关。</p>'+options+returnPier(),false)
}
const returnPier=()=>s?.result?btn('report','回到战报','mutebtn wide'):btn('ledger','回到案簿','mutebtn wide');
function watchPage(k){
 k=forkOf(k);
 if(!watchChoices[k]||!cleared(book,k))return;
 const [i,ask,...paths]=watchChoices[k],selected=book.watch?.[k];
 const body=paths.map(([label,text,item],j)=>selected==null?
 btn('watchPick:'+k+','+j,label+'　·　'+SHOP[item][0]+' ×1','mainbtn wide'):
 selected===j?'<div class="yearBeat"><b>'+label+'</b><p>'+text+'</p><small>已入船仓 · '+SHOP[item][0]+' ×1</small></div>':'').join('');
 popup('归港 · '+ROSTER[i][0],'<p class="story">'+ask+'</p>'+body+(selected==null?'<p>写入本档后保留这一次的选择。也可以稍后从年册回来。</p>':'')+(s?.result?btn('report','回到战报','mutebtn wide'):btn('annual:'+yearOf(k),'回到本年','mutebtn wide')),false)
}
function annualAlert(y){return YEARS[y].some(choicePending)||y===1&&visitReady(book)&&book.encounter.choice==null?' ●':''}
function annualPage(y){
 const [title,ask,ending]=yearThemes[y],ids=YEARS[y];
 const rows=ids.map((k,i)=>{
  const done=cleared(book,k),has=watchChoices[k],taken=choiceTaken(k);
  const entry=has&&done?btn('watchPage:'+k,taken?'回看 · '+has[book.watch[k]+2][0]:'归港抉择 · '+ROSTER[has[0]][0],taken?'mutebtn':'brass'):'';
  return '<article><small>第 '+(i+1)+' 关　'+(done?'已完成':'待渡')+'</small><h3>'+coreNotes[k][0]+'</h3><p>'+coreNotes[k][1]+'</p><div>'+forkOptions(k).map(n=>btn('case:'+n,label(n)+' '+CASES[n].title,'mutebtn')).join('')+entry+'</div></article>'
 }).join('');
 popup('第'+fmt(y)+'年 · '+title,'<div class="annualIntro">'+ask+'<p>'+ids.filter(k=>cleared(book,k)).length+'/6 核心关　'+(y===1?'07、11 各有两条路线，同号只计一次。':y===4?'破城后再玩 31 护民。':'支线与偶遇另计。')+'</p></div>'+(y===1?eventButton():'')+'<div class="annualRows">'+rows+'</div>'+(ids.every(k=>cleared(book,k))?'<p class="story">'+ending+'</p>':'')+(y===4?btn('case:18','31 后日谈 · 第二份名簿','mainbtn wide'):'')+btn('close','返回航图','mutebtn wide'));
 $('pop').firstElementChild.classList.add('annualBook')
}
const settleWatch=victory;
victory=function(){
 settleWatch();
 if(!s?.result?.win)return;
 const k=forkOf(s.k),dlg=$('pop').firstElementChild;
 const option=(watchChoices[k]?btn('watchPage:'+k,choiceTaken(k)?'回看归港抉择':'归港抉择 · '+ROSTER[watchChoices[k][0]][0],'mainbtn wide'):'')+(book.encounter?.at===k?eventButton():'');
 if(option)(dlg.querySelector('.reward')||dlg).insertAdjacentHTML('beforeend',option)
};
function crewCommand(act,arg){
 const [a,n]=(arg||'').split(',').map(Number);
 if(act==='annual'){annualPage(a);return true}
 if(act==='watchPage'){watchPage(a);return true}
 if(act==='watchPick'){if(decideWatch(book,a,n)){save();if(!s)mapSelect()}watchPage(a);return true}
 if(act==='wenVisit'){visitPage();return true}
 if(act==='wenPick'){if(decideVisit(book,a)){save();if(!s)mapSelect()}visitPage();return true}
 if(act==='tale'&&!activeCrew.includes(a))return true;
 if(act==='readParty'&&chapterLock(book,a)){toast(chapterLock(book,a));return true}
 if(['person','portrait','fit','inspect','learn','change'].includes(act)&&!activeCrew.includes(a))return true;
 return false
}
// 旧档按原人物键接续。含离队者的未结战局保留快照，重新选人，不冒充其他人。
function migrateBerths(state,b){
 if(b.eightBerths)return false;
 let changed=false;
 for(const [k,g] of Object.entries(state.games||{})){
  if(g.result||!g.crew?.some(h=>!activeCrew.includes(h.hid??h.id)))continue;
  (state.beforeRetirement??={})[k]=g;delete state.games[k];changed=true;
  if(state.manualResume?.k===+k)state.manualResume.k=null
 }
 if(b.crossing?.party.some(i=>!activeCrew.includes(i))){b.oldCrossing=b.crossing;delete b.crossing;changed=true}
 if(b.huntRoad&&!activeCrew.includes(b.huntRoad.friend)){b.oldRoad=b.huntRoad;delete b.huntRoad}
 if(b.personal?.[7]||b.personal?.[3]){
  b.oldCrewTales=[b.personal[3],b.personal[7]];delete b.personal[3];delete b.personal[7]
 }
 b.work=[19,20,22,23,25,26,27,28].filter(k=>b.harbor[k]).length;
 b.eightBerths=1;return changed
}
const legacyReset=migrateBerths(store,book);
planVisit(book);
save();menu();
if(legacyReset)toast('旧档保留了原战报与库存。含离队者的未结战场请重新整队。')

