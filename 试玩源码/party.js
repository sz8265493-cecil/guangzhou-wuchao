const LIVES=[
 ...portraits.slice(0,4).map(x=>x.story),
 '法尔斯来的宝石商，兼做通译。他认得沿海的口音，宰娜卜认得船帆上的补丁。',
 '刘玄真袖中有两页供状。落款相同，活人的名字却差了一行。',
 '阿慈把捣好的药分成八包。有人说船上只去了四个，她说，还有四个在等。',
 '',
 '林守潮系紧木龙盔。四根鳞纹爪木，手里两根，背上两根。敲到第四声，庙门自己开了。'
];
let draft=null;
function atlasFace(i){return face(heroPic(i))}
function traitText(i,l){
 const [,name,text,adv,desc]=TRAITS[i];
 return '<b>'+name+'</b>　'+text+'<br><b>'+(l>=7?'已习':'七级')+' · '+adv+'</b>　'+desc
}
function track(i,l){
 return '<div class="lvtrack">'+Array.from({length:10},(_,n)=>'<span class="'+(l===n+1?'here':'')+'"><small>'+(n+1)+'</small>'+maxAP(i,n+1)+'</span>').join('')+'</div>'
}
function castBook(){character(profileId,slotTab)}
function showDraft(k){
 if(k===13)setRiverMap();
 const team=modeCrossing(book,k)?[...book.crossing.party]:book.party.filter(i=>allowedCrew(k,i,book));
 const lead=modeOwner(book,k);
 if(lead>=0&&!team.includes(lead)&&allowedCrew(k,lead,book)){if(team.length===4)team.pop();team.push(lead)}
 draft={k,team,claw:book.claw,focus:team[0]??0};drawDraft()
}
function drawDraft(){
 const {k,team,focus,claw}=draft,l=stageLevel(book,k),main=teamLevel(book);
 const slots=CASES[k].start.split(' '),full=muster(k,team,book);
 const cards=activeCrew.map(i=>{const [name,role,hp,atk,def,r]=ROSTER[i];
  const pos=team.indexOf(i),on=pos>=0,away=awayReason(k,i,book);
  return '<button '+(away?'disabled ':'')+'data-act="change:'+i+'" class="recruit '+(on?'chosen':'')+'" aria-pressed="'+on+'">'+atlasFace(i)+'<span><strong>'+name+'</strong><em>'+(away?'本场离队':TRAITS[i][1])+'</em><small>'+(away||(i===2&&!isHunterStage(k)?'缆工':role)+' · '+(k===4?4:maxAP(i,l))+' 点')+'</small></span><i>'+(away?'—':on?pos+1:'＋')+'</i></button>'
 }).join('');
 const i=focus,[name,role,hp,atk,def,r]=ROSTER[i],bag=modeCrossing(book,k)?{slots:book.crossing.gear[team.indexOf(i)].kit}:book.bags[i];
 const kit=Object.values(bag.slots).filter(Boolean).map(x=>x?SHOP[x][0]+(SHOP[x][1]==='物'?' ×'+(supply(book,x)):''):'空').join(' / ');
 const equipped=hp+taleLife(book,i)+hpBonus(i,l)+(bag.slots.防==='衬'?2:0);
 const pick=team.map((id,j)=>btn('inspect:'+id,ROSTER[id][0]+' <small>'+slots[j]+'</small>',id===i?'highlight':'')).join('');
 const preview='<div class="brief"><div class="eyebrow">'+(k===29?'序章':sideKey(k)?'支线':'第 '+fmt(yearOf(k))+' 年')+'　/　'+label(k)+'　'+CASES[k].title+'</div><p>'+CASES[k].sub+'</p><small>全队 Lv.'+main+(l>main?'　直达本关按 Lv.'+l+' 体验':'')+(k===4?'　滑页固定 3–4 点':'')+'</small></div>';
 const detail='<div class="profile"><div class="lead">'+atlasFace(i)+'<div><h3>'+name+'　'+(i===2&&!isHunterStage(k)?'缆工':role)+'</h3><span>血 '+equipped+'　最多 '+Math.max(...methods({hid:i,kit:bag.slots}).map(id=>profile({atk},id).dice))+' 骰　防 '+(def+1+Number(l>=3&&i===0&&bag.slots.防==='甲'))+'　距 '+reachFor(bag.slots,k>=3&&i===2?3:r)+'</span></div></div><p>'+traitText(i,l)+'</p><small>等级 / 每次行动点　·　满 6 后升血</small>'+track(i,l)+'<div class="equipmentline">'+kit+'</div>'+btn('fit:'+i,'角色面板 · 从船仓配装','mutebtn wide')+'</div>';
 const claws=team.includes(8)&&k!==4?'<div class="claws">起手爪木　'+CLAWS.map((c,j)=>btn('initClaw:'+j,c,claw===j?'highlight':'')).join('')+'<small>'+CLAW_TEXT[claw]+'</small></div>':'';
 popup('选择出战角色','<div class="draftWrap"><div>'+preview+'<div class="recruits">'+cards+'</div><p class="draftTip">本关可选 '+minimumTeam(k)+'–4 人，建议满队。灰色头像本场不可用。点已选头像撤下，按选入顺序站位。满员时点候补可查看详情。</p><div class="lineup">'+pick+'</div>'+claws+'</div>'+detail+'</div><div class="draftFoot">'+btn('cancelDraft','返回')+btn('clearParty','重选')+btn('deploy',(full?(k===12?'入席听证':'确认出战'):team.length<minimumTeam(k)?'至少再选 '+(minimumTeam(k)-team.length)+' 人':'检查必选角色')+'　'+team.length+'/4','mainbtn',!full)+'</div>',false);
 $('pop').firstElementChild.classList.add('preparation')
}
function changeParty(i){
 const d=draft;if(!d||!allowedCrew(d.k,i,book)||modeCrossing(book,d.k))return;
 d.focus=i;
 if(i===modeOwner(book,d.k)&&d.team.includes(i)){drawDraft();toast('本章需要'+ROSTER[i][0]+'同行');return}
 if(d.team.includes(i))d.team=d.team.filter(x=>x!==i);
 else if(d.team.length<4)d.team.push(i);
 drawDraft()
}
function skillLabel(h){
 let info=TRAITS[h.hid][1];
 if(h.hid===4)info+=' · 双铃'+(h.pairAt===s.round?'已用':'');
 if(h.hid===8)info+=' · '+CLAWS[h.claw];
 if(h.hid===0||h.hid===5)info+=(h.hid===0?h.brace:h.shift)?' · 开':' · 关';
 if(s.b&&h.hid!==8)return '';
 return btn('talent','<small>Lv.'+s.level+'</small> '+info+'<span>'+(skillOptions(s).some(x=>x.cost<=s.ap)?'可发动':'查看')+' ›</span>','skillbtn')
}
function skillSheet(){
 const h=actor(s),opts=skillOptions(s),id=h.hid;
 const buttons=opts.map(o=>btn('skill:'+o.id,o.label+' · '+o.cost+' 点','mutebtn',s.ap<o.cost)).join('');
 const details=id===4?merchantMate(h):id===8?'<div class="clawlist">'+CLAWS.map((x,i)=>'<p>'+(i===h.claw?'◆ ':'')+x+'　'+CLAW_TEXT[i]+'</p>').join('')+'</div>':'';
 const foot=s.level>=7?'本场进阶余 '+((s.level===10?2:1)-h.times)+' 次'+(h.last===s.round?'，本轮已用':''):'七级习得进阶';
 popup(h.name+' · '+TRAITS[id][1],'<p class="paper">'+traitText(id,s.level,h.branch)+'</p>'+details+'<small>'+foot+'</small>'+(buttons?'<div class="skillchoices">'+buttons+'</div>':'<p>被动效果自动生效。当前没有可选操作。</p>')+btn('close','返回战场','mainbtn wide'))
}
function clawPicker(c){
 const h=actor(s);
 popup('四爪 · '+at(s,c).name,'<p>本次为首次对鬼妖攻击。可免费换爪，确认即用'+strikeName(selectedStrike)+'攻击，消耗 '+attacks[selectedStrike][0]+' 精力。</p><div class="stack">'+CLAWS.map((v,i)=>btn('strike:'+c+i,(h.claw===i?'◆ ':'')+v+'　'+CLAW_TEXT[i],h.claw===i?'mainbtn':'mutebtn')).join('')+'</div>'+btn('close','取消'))
}
function partyCommand(act,arg){
 const i=Number(arg);
 switch(act){
 case 'clearParty':draft.team=modeOwner(book,draft.k)>=0?[modeOwner(book,draft.k)]:[];drawDraft();break;
 case 'inspect':draft.focus=i;drawDraft();break;
 case 'change':changeParty(i);break;
 case 'initClaw':draft.claw=i;drawDraft();break;
 case 'fit':character(i,'武');break;
 case 'backDraft':draft.focus=profileId;drawDraft();break;
 case 'cancelDraft':draft=null;if(s?.result)victory();else{closePop();if(!s)mapSelect()}break;
 case 'deploy':
  if(!draft||!muster(draft.k,draft.team,book))break;
  const k=draft.k;book.party=[...draft.team];book.claw=draft.claw;draft=null;openLevel(k,false,true);break;
 case 'talent':skillSheet();break;
 case 'skill':closePop();perform('skill',arg);break;
 case 'strike':closePop();perform('attack',arg.slice(0,2),+arg[2]);break;
 default:return false
 }
 return true
}
