// 航图的三个入口分别管理采购、全队资产、个人配装。
const tabName={武:'武器与工具',防:'防具',物:'道具'};
const dockGlyphs={
 存档:'M5 5H22L27 10V27H5Z M10 5V14H21V5M10 27V19H22V27',
 商城:'M5 9h22v18H5z M3 9l4-5h18l4 5 M4 10q2 9 8 1 4 8 8 0 5 8 8-1 M12 27v-8h8v8',
 船仓:'M4 14V9q0-5 6-5h12q6 0 6 5v5z M4 14v13h24V14 M9 4v23m14-23v23 M14 14v5h4v-5',
 角色:'M21 10a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M5 27c0-13 22-13 22 0z M10 18l6 6 6-6',
 案簿:'M6 5h19v23H6z M10 5v23 M14 11h7 M14 16h7',
 图鉴:'M4 6q5-2 12 2 6-4 12-2v19q-7-2-12 2-7-4-12-2z M16 8v19'
};
const glyph=n=>'<svg class="icon" viewBox="0 0 32 32"><path d="'+dockGlyphs[n]+'"/></svg>';
const dockNav=()=>[['ledger','案簿'],['cast','角色'],['hold','船仓'],['shop','商城'],['bestiary','图鉴'],['slots','存档']].map(([a,n])=>btn(a,glyph(n)+'<b>'+n+'</b>','dockbtn')).join('');
let dockTab='武',holdTab='货物',profileId=0,slotTab='武';
const smallTabs=(key,items,active)=>'<div class="slipTabs">'+Object.entries(items).map(([id,t])=>btn(key+':'+id,t,id===active?'selTab':'plainTab')).join('')+'</div>';
const modeName=()=>book.vault.free?'测试模式 · 免费领取':'正式模式 · '+money(funds(book));
function room(title,content,style=''){
 const old=$('pop').firstChild,scroll=old?.classList.contains('dockRoom')&&old.getAttribute('aria-label')===title?old.scrollTop:0;
 popup(title,content,!draft);const d=$('pop').firstChild;d.classList.add('dockRoom',style||'basicRoom');d.scrollTop=scroll
}
const plates={篷:'armor0',藤:'armor1',绡:'rare4',甲:'armor2',弩:'rare1',矛:'arms0',弓:'arms1',匕:'arms2',剑:'arms3',桨:'arms6',衣:'armor0',盾:'armor1',衬:'rare4',锋:'rare2',鞋:'rare5',灯:'trade0',桃:'trade1',绳:'trade2',带:'trade3',糕:'trade4',纸:'trade5',茶:'trade6',刀:'trade7'};
function itemMark(id){
 const key=plates[id],n=+key.slice(-1);
 return '<i class="engrave '+key.slice(0,-1)+'" role="img" data-item="'+id+'" aria-label="'+SHOP[id][0]+'" style="--tile:'+n%4*100/3+'% '+(n>=4?100:0)+'%"></i>'
}
function fullPlate(i){
 if(i===4)return '<span role="img" aria-label="哈米德手持星衡杖与小秤" class="standing persian"></span>'
 if(i===8)return '<span role="img" aria-label="林守潮全身像，戴木龙盔，手持两根鳞纹爪木，背缚两根" class="standing shouchao"></span>'
 return '<span role="img" aria-label="'+ROSTER[i][0]+'全身像" class="standing" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>'
}
function gearLabel(id){return (attacks[id]?attacks[id][0]+' 精力 · '+attacks[id][1]+' 格 · ':'')+(SHOP[id][1]==='武'?(paired(id)?'双手 · 占两格':id==='弓'?'携行 · 弓':'单手 · 一格'):SHOP[id][1]==='防'?'防具 · 一格':'消耗品')}
function marketAdvice(){
 if(book.vault.free)return '<p class="caption">全部装备和道具已在船仓，首胜奖励也能直接领取。到「角色」选格位配装。部分装备仅限指定角色。</p>';
 const hasRack=supply(book,'绳')>0;
 const offers=[
   ['鞋','任意行动加 2 精力，用完消失'],
   ['绳',hasRack?'已经持有，可在角色页给陶阿慈配副手':'负重才可用，每场两次，可放陶阿慈副手'],
   ['衣','防具每场可自保一次']
 ];
 const tip=offers.map(([id,text])=>SHOP[id][0]+' '+money(PRICE(id))+'，'+text+'。').join('');
 return '<p class="caption">'+(!book.paid?.[0]?'沉船后从 0 文出发。石门换潮首胜得 200 文和一颗珍珠。':'钱留到下场也能用。')+tip+'新档全队共用一双草鞋，现余 '+supply(book,'鞋')+' 双。</p>'
}
function shop(){
 const v=book.vault;
 // 先显示第一份工钱买得起、且立即能改变动作的东西。
 const first={武:'绳',防:'衣',物:'鞋'}[dockTab];
 const cards=Object.entries(SHOP).filter(([,a])=>(v.free||a[2]>0)&&a[1]===dockTab)
 .sort(([a],[b])=>Number(b===first)-Number(a===first)||PRICE(a)-PRICE(b)).map(([id,[name,slot,price,effect]])=>{
  const disabled=q=>!v.free&&funds(book)<PRICE(id)*q;
  return '<article class="goodsCard">'+itemMark(id)+'<div><small>'+gearLabel(id)+'</small><h3>'+name+'</h3><p>'+effect+'</p><small>全队持有 '+supply(book,id)+(v.free?'　·　'+(price===0?'首胜装备 · 免费':'免费'):'　·　单价 '+money(PRICE(id)))+'</small></div><div class="payRow">'+btn('purchase:'+id+',1',v.free?'领取一件':disabled(1)?'钱不足':'买一件','brass',disabled(1))+(slot==='物'?btn('purchase:'+id+',5',v.free?'领取五份':'买五份','mutebtn',disabled(5)):'')+'</div></article>'
 }).join('');
 room('扶胥市集','<p class="caption">'+modeName()+(v.free?'':'　·　买后进船仓，在角色页配装。')+'</p>'+marketAdvice()+smallTabs('shelf',tabName,dockTab)+'<section class="stockGrid">'+cards+'</section>','marketRoom')
}
function hold(){
 const v=book.vault;
 let html='';
 if(holdTab==='货物'){
  const have=Object.keys(SHOP).filter(id=>supply(book,id)>0);
  html='<p class="caption">仓容不限。装备按件分配，道具从全队余量中消耗。'+(v.free?'测试模式读档或确认出战时，每种装备补足八件，道具各补至 99 份。':'开局多人可用的草鞋共一双，谁先用就扣掉这双。')+'点角色头像可调整穿戴。</p>'+have.map(id=>{
   const [name,slot,,effect]=SHOP[id],o=owners(book,id);
   return '<div class="stockLine">'+itemMark(id)+'<div><b>'+name+'　× '+supply(book,id)+'</b><p>'+effect+'</p><small>'+(slot==='物'?'共享余量 '+supply(book,id):'仓中可用 '+spare(book,id))+'　'+(o.length?o.map(i=>ROSTER[i][0]).join('、'):'无人配备')+'</small></div><div class="miniOwners">'+o.map(i=>btn('owner:'+i+','+Object.keys(book.bags[i].slots).find(t=>book.bags[i].slots[t]===id),atlasFace(i),'miniOwner')).join('')+'</div></div>'
  }).join('')+(!have.length?'<p>货架空着，去市集看看。</p>':'')
 }else if(holdTab==='珍货'){
  html='<p class="caption">每件珍货可折钱或加工，二选一。折钱能自由买东西。加工后按配方逐件制作，成品入仓。</p>'+Object.entries(GOODS).map(([id,[value,mat,count,made,cost]])=>
  '<article class="craftLine"><div><b>'+id+' × '+v.loot[id]+'</b><p>'+mat+' × '+(v.raw[mat]||0)+'</p><small>每件可制 '+SHOP[made][0]+' ×'+Math.floor(count/cost)+'，市价共 '+money(Math.floor(count/cost)*PRICE(made))+'</small></div><div class="inlineBtns">'+btn('value:'+id,'折 '+money(value),'mutebtn',!v.loot[id])+btn('cut:'+id,'制 '+count+' 份'+mat,'mutebtn',!v.loot[id])+btn('craft:'+id,cost+' 份换'+SHOP[made][0],'brass',!(v.raw[mat]>=cost))+'</div></article>'
  ).join('')+'<p class="caption">'+(v.free?'测试模式读档或确认出战时，各类珍货和素材补至 99 份。':'开局没有珍货。石门、峡口、大汛、雾港、阴街、主祭及护民战首次胜利可补充珍货。')+'</p>'
 }else if(holdTab==='钱匣'){
  html='<div class="denoms">'+Object.keys(RATE).map((n,i)=>'<div>'+['铜钱 · 文','贯钱 · 贯','白银 · 两'][i]+'<strong>'+v.cash[n]+'</strong></div>').join('')+'</div><p class="caption">合计 '+funds(book).toLocaleString()+' 文。'+(v.free?'测试模式领取物品、租用本场行装都不扣钱。':'正式模式购买先用零钱，再自动找零。')+'以下是游戏内约定的比价。</p>'+
  [['文','贯','一贯兑一千文'],['贯','银','一两银兑两贯']].map(([a,z,t])=>'<div class="craftLine"><b>'+t+'</b><div class="inlineBtns">'+btn('fx:'+a+','+z,'兑成'+z,'mutebtn',v.cash[a]*RATE[a]<RATE[z])+btn('fx:'+z+','+a,'拆为'+a,'mutebtn',!v.cash[z])+'</div></div>').join('')+
  '<p class="caption">'+(v.free?'读档及确认出战时，测试钱匣补足十万文。购买与租用免费，可试验兑换和加工。':'正式新档 0 文。常规主战首胜 200 文，结算标「全胜」再加 100 文。登楼鳄加银一两，主祭加 600 文。19 井边夺簿以阿绡入队和潮绡外衫替代钱，22 听证换取破城支援。两关都计历练。每 3 点历练全队升一级，最高 10 级。序章和个人委托不发钱。')+'</p><div class="craftLine"><b>'+modeName()+'</b>'+btn('modePortal','返回模式选择','brass')+'</div><p class="caption">正式与测试分开保存，物品和进度互不转移。</p>'
 }else html='<div class="bookLines">'+(v.log.map(t=>'<p>'+t+'</p>').join('')||'尚无收支。')+'</div>';
 room('同舟船仓','<p class="caption">'+modeName()+'　·　珍货 '+Object.values(v.loot).reduce((a,b)=>a+b,0)+' 件　·　工签 '+(book.work||0)+'</p>'+smallTabs('cargo',{货物:'货物',珍货:'珍货与加工',钱匣:'钱匣',账目:'最近收支'},holdTab)+html,'holdRoom')
}
function character(i=profileId,slot=slotTab){
 profileId=i;slotTab=slot;
 const [name,role,hp,atk,def,r]=ROSTER[i],bag=book.bags[i],l=draft?stageLevel(book,draft.k):teamLevel(book);
 const panels=[1,0,...activeCrew.slice(2)].map(j=>btn('person:'+j,atlasFace(j)+'<span>'+ROSTER[j][0]+'</span>',j===i?'crewPick current':'crewPick')).join('');
 const slots=Object.entries(handSlots).map(([type,n])=>btn('wearSlot:'+type,'<small>'+n+'</small><b>'+(type==='副'&&paired(bag.slots.武)?'双手占用':bag.slots[type]?SHOP[bag.slots[type]][0]:'空位')+'</b>',slot===type?'current':'')).join('');
 const gear=Object.entries(SHOP).filter(([id,a])=>a[1]===slotGroup(slot)&&(supply(book,id)||bag.slots[slot]===id)).map(([id,[label,type,,txt]])=>{
  const on=bag.slots[slot]===id,available=spare(book,id),o=owners(book,id);
  const reason=fitReason(i,bag.slots,id,slot,l);
  const option=reason?'<small>'+reason+'</small>':on?btn('wear:'+id,'卸下','mutebtn'):available?btn('wear:'+id,paired(id)&&bag.slots.副?'换双手并卸副手':'装备','brass'):type==='物'?'已用尽':o.map(j=>btn('transfer:'+id+','+j,'从'+ROSTER[j][0]+'调入','mutebtn')).join('');
  return '<div class="stockLine">'+itemMark(id)+'<div><b>'+label+'　<small>'+(on&&type!=='物'?'已装备 · ':'')+(type==='物'?'全队剩余 ':'仓中闲置 ')+available+'</small></b><p>'+(attacks[id]?attacks[id][0]+' 精力 · '+attacks[id][1]+' 格 · '+profile({atk},id).dice+' 骰。':'')+txt+'</p></div><div class="inlineBtns">'+option+'</div></div>'
 }).join('');
 const stats=[['生命',hp+taleLife(book,i)+hpBonus(i,l)+(bag.slots.防==='衬'?2:0)],['最多攻击骰',Math.max(...methods({hid:i,kit:bag.slots}).map(id=>profile({atk},id).dice))],['防御骰',def+1+Number(l>=3&&i===0&&bag.slots.防==='甲')],['射程',reachFor(bag.slots,i===2&&(draft?.k??sel)>=3?3:r)],['行动',draft?.k===4?'3–4':maxAP(i,l)]];
 const head='<div class="profilePaint">'+btn('portrait:'+i,fullPlate(i)+'<small>全身 · 配色</small>','figureZoom')+atlasFace(i)+'<div><small>'+(i===2?hunterRank():role)+'　·　'+(draft?'本关':'船队')+' Lv.'+l+'</small><h3>'+name+'</h3><p>'+LIVES[i]+'</p></div></div>';
 room('同舟人物',(draft?btn('backDraft','‹ 返回整队','mutebtn dockReturn'):'')+'<div class="bioGrid"><div class="crewBook">'+panels+'</div><section class="heroPage">'+head+'<div class="charStats">'+stats.map(([t,n])=>'<span>'+t+'<b>'+n+'</b></span>').join('')+'</div><p class="traitBody">'+traitText(i,l)+'</p><details><summary>等级成长　·　各级行动点</summary>'+track(i,l)+'<p>'+(book.vault.free?'测试模式全员十级，两路进修任选，确认出战时生效。':'全队同步成长。七级习得进阶，每战一次，十级可分两轮用两次。六点后的成长转为生命。')+'</p></details><div class="kitSlots">'+slots+'</div><small class="caption">先选格位，再从船仓配装。道具每格一种，共用库存。更改从下次出战生效。</small>'+(gear||'<p class="caption">仓中暂无这类物品，可到商城购买。</p>')+'</section></div>'+(draft?'':btn('close','返回航图','mutebtn wide')),'bioRoom')
}
function dockCommand(act,arg){
 const [a,z]=(arg||'').split(',');
 const commit=(ok,back,msg)=>{if(!ok){toast('物品或余额已变化，请重新选择');return}save();back();toast(store.error?'当前浏览器未能保存，关闭前请保留此页面':msg)};
 switch(act){
 case 'portrait':costumeFolio(+a);break;
 case 'coat':costumeFolio(a==='aide'?a:+a,z);break;
 case 'readParty':showDraft(+a);break;
 case 'readResume':openLevel(+a,true,true);break;
 case 'replaceScene':popup('重新挑战','<p class="paper">确认出战后将替换这一关的旧进度，通关记录保留。</p><div class="flex">'+btn('cancelReplace:'+a,'返回')+btn('readParty:'+a,'重新整队','mainbtn')+'</div>',false);break;
 case 'cancelReplace':readScene(+a,sideKey(+a)?'ledger':'map');break;
 case 'report':victory();break;
 case 'hold':hold();break;
 case 'cargo':holdTab=a;hold();break;
 case 'shelf':dockTab=a;shop();break;
 case 'purchase':commit(purchase(book,a,+z),shop,SHOP[a][0]+' ×'+z+' 已入仓');break;
 case 'owner':character(+a,z);break;
 case 'person':character(+a);break;
 case 'wearSlot':character(profileId,a);break;
 case 'wear':case 'moveKit':commit(wear(book,profileId,a,z==null?-1:+z,slotTab,draft?.k),()=>character(),'已更新'+ROSTER[profileId][0]+'的装配');break;
 case 'transfer':popup('调拨装备','<p class="paper">将从'+ROSTER[+z][0]+'身上卸下'+SHOP[a][0]+'，交给'+ROSTER[profileId][0]+'。原位置会空出。</p><div class="flex">'+btn('person:'+profileId,'取消')+btn('moveKit:'+arg,'确认调拨','mainbtn')+'</div>',false);break;
 case 'value':case 'cut':case 'craft':commit(processGood(book,a,act==='value'?'sell':act),hold,book.vault.log[0]);break;
 case 'fx':commit(changeMoney(book,a,z),hold,book.vault.log[0]);break;
 default:return false
 }
 return true
}

// 只显示本人本局实际携带的攻击方式。选择不扣精力，确认目标时再扣。
let selectedStrike='';
function strikeMenu(c=''){
 const h=actor(s),target=c?at(s,c):null;
 const choices=methods(h).map(id=>{
  const x=profile(h,id),blocked=target?reasonToStop(s,h,target,c,id):s.ap<x.cost?'精力不足':'';
  const info=target&&!blocked?aim(s,h,target,c,id):null;
  const stat=(info?.n??x.dice)+' 枚骰 · '+x.reach+' 格'+(info?.aide?' · 含连击':'')+(info?' · '+info.ac+'+ 命中':'');
  const stamp=id==='衡'?'<i class="fistMark">衡</i>':id==='徒'?'<i class="fistMark">手</i>':itemMark(id);
  return btn('weapon:'+id+c,stamp+'<span><b>'+strikeName(id)+'</b><small>'+stat+'</small><small>'+x.tip+'</small></span><strong>'+x.cost+' 精力'+(blocked?'<small>'+blocked+'</small>':'')+'</strong>','strikeOption',!!blocked)
 }).join('');
 popup(target?'攻击 · '+target.name:'选择攻击方式','<p class="paper">'+h.name+'　剩余 '+s.ap+' 精力　·　'+(target?'点选方式立即攻击':'选好后点红格上的敌人')+'</p><section class="strikeList">'+choices+'</section>'+btn('close','取消','mutebtn wide'))
}
