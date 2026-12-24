const book=prepareVault(hydrate(store.book??=initBook()),freeMode);
let catalog='人';
const posNames=['初航学艺','各有来处','背楼入城','替谁应名','破城护民'];
function mapSelect(){
 if(s)return;
 const year=yearOf(sel),ids=YEARS[year],narrow=matchMedia('(max-aspect-ratio:1/1)').matches;
 const locations={8:narrow?[[14,34],[14,52],[38,34],[62,34],[86,34],[62,52],[86,52],[38,52]]:[[10,32],[10,54],[26,43],[42,32],[57,47],[73,30],[73,54],[89,42]],6:narrow?[[17,34],[50,34],[83,34],[83,53],[50,53],[17,53]]:[[12,51],[27,33],[42,52],[57,33],[72,52],[87,33]]};
 const prelude=store.folio==='prologue';
 const shown=prelude?[29]:ids.flatMap(forkOptions),loc=prelude?[[49,48]]:locations[shown.length];
 let line='';
 for(const [i,k] of shown.entries())for(const target of ROUTE[k]){
  const j=shown.indexOf(target);if(j<0)continue;
  const [x,y]=loc[j],[a,b]=loc[i];
  line+=' M'+a*10+' '+b*10+' C'+(x+a)*5+' '+b*10+' '+(x+a)*5+' '+y*10+' '+x*10+' '+y*10
 }
 const svg='<svg viewBox="0 0 1000 1000" preserveAspectRatio="none">'+['#1c170e','#ffe6a3'].map((c,i)=>'<path d="'+line+'" fill="none" stroke="'+c+'" stroke-width="'+(i?2.5:5)+'" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>').join('')+'</svg>';
 $('route').innerHTML=svg+shown.map((k,j)=>'<button class="pin '+((prelude?29:sel)==k?'active':'')+'" aria-pressed="'+((prelude?29:sel)==k)+'" data-act="'+(k===29?'prelude:':'case:')+k+'" style="left:'+loc[j][0]+'%;top:'+loc[j][1]+'%"><i></i><span class="disc">'+icon(CASES[k].em)+'</span><span class="label"><em>'+label(k)+'</em>'+CASES[k].title+'</span>'+(store.wins?.[k]?'<span class="stamp">通</span>':store.games?.[k]&&!store.games[k].result?'<span class="stamp rest">续</span>':'')+'</button>').join('');
 $('years').innerHTML=btn('folio:prologue','<small>序章</small><b>沉船夜</b>',prelude?'currentYear':'year')+YEARS.map((a,i)=>btn('year:'+i,'<small>第'+fmt(i)+'年</small><b>'+posNames[i]+'</b>',!prelude&&store.folio!=='tales'&&i===year?'currentYear':'year')).join('')+btn('folio:tales','<small>分支剧情</small><b>个人剧情</b>',store.folio==='tales'?'currentYear':'year');
 $('atlas').dataset.year=year;
 $('quay').innerHTML=dockNav();
 $('atlas').dataset.page=store.folio;
 if(store.folio==='tales')return taleMap();
 const active=prelude?29:sel,l=CASES[active],best=store.wins?.[active],resume=unplayed(active);
 $('voyage').innerHTML='<div class="synopsis"><div class="eyebrow">'+label(active)+'　'+sceneTime(prelude?29:sel)+'　/　'+l.place+'</div><h1>'+l.title+' <span class="tag">'+icon('clock')+(sel==12?'四签':l.turns+' 轮')+'</span>'+(best?'<small class="best">'+('◆'.repeat(best)+'◇'.repeat(3-best))+'</small>':'')+'</h1><p>'+l.sub+'</p></div><button class="squad" data-act="cast" title="同舟人物">'+book.party.map(atlasFace).join('')+'</button><div class="saveBtns">'+btn(prelude?'prelude:29':resume?'resume':'start',icon('boat')+(prelude?(resume?'继续序章':best?'重温序章':'从沉船开始'):resume?'续读剧本':'阅读剧本'),'mainbtn sail')+(resume&&!prelude?btn('restart','重新挑战','saveOption'):'')+'</div>'
}
function bagText(h){
 return Object.entries(h.kit).map(([slot,x])=>slot+' · '+(x?SHOP[x][0]:'空')).join('　')
}
function bestiary(){
 const entries=Object.entries(BEST).filter(([,a])=>a[1]===catalog);
 popup('百怪渡 · '+label(sel)+' 关强度 · 首领以实战为准','<div class="slots">'+['人','鬼','妖'].map(t=>btn('beast:'+t,t,t==catalog?'chosen':'')).join('')+'</div><div class="foelist">'+entries.map(([id,a])=>{
  const e=npc({k:sel},0,'A1'+id);return '<article>'+unitPortrait(e)+'<div><h3>'+a[0]+'　<small>'+rankOf(id)+'</small></h3><span>血 '+e.max+'　威力 '+e.atk+'　命中 '+e.ac+'+　移 '+e.spd+'　距 '+a[7]+'</span><p>'+a[9]+'</p>'+patrolAdvice(e)+'</div></article>'
 }).join('')+'</div>'+btn('close','合上图鉴','mainbtn wide'));
 $('pop').firstChild.classList.add('shop')
}
function kitbar(p){
 return '<div class="kitbar">'+Object.entries(p.kit).filter(([,id])=>id).map(([slot,id])=>{
  const qty=slotGroup(slot)=='物'?supply(book,id):p.charges[id];
  return btn('gear:'+slot,'<small>'+handSlots[slot]+'</small>'+(id?SHOP[id][0]+(charges[id]===0?'':(' ×'+qty)):'空位'),id&&ready(s,id,book)?'ready':'')
 }).join('')+'</div>'
}
function kitInfo(slot){
 const h=actor(s),id=h.kit[slot],item=SHOP[id],qty=slotGroup(slot)=='物'?supply(book,id):h.charges[id];
 const message=!item?'下次出战前，在角色页从船仓配装。':charges[id]===0?'常驻效果自动生效。':!qty?'已用尽。':slotGroup(slot)=='物'?'团队余量 '+qty+' 份。':'本场还能发动 '+qty+' 次。';
 popup(h.name+' · '+(item?item[0]:'空位'),'<p class="paper">'+(item?itemMark(id)+item[3]:'')+'</p><p>'+message+'</p><div class="flex">'+btn('close','返回')+(id&&charges[id]!==0?btn('use:'+id,ready(s,id,book)?'使用 · 0 点':'条件未满足','mainbtn',!ready(s,id,book)):'')+'</div>')
}
function court(){
 const desc=['在借声关中，首位船员从 B2 起步。','终局出示口供。','在阴街、倒城各拦下一次添魂或移魂。','主祭战开场持拘押册，终局出示押册。'];
 $('field').querySelector('.fieldLabel')?.remove();$('field').dataset.kind='';$('field').className='court';$('board').className='courtBoard';
 $('board').innerHTML='<article class="petition"><h2>开港听证</h2><p>'+CASES[12].story+'</p><div class="signs">'+[1,2,3,4].map(i=>'<i class="'+(s.seals>=i?'full':'')+'">签</i>').join('')+'</div><div class="petitions">'+hearingOpts.map((x,i)=>btn('petition:'+i,'<b>'+x+'　'+hearingFee(s,i)+' 签'+(has(s,x)?' ✓':'')+'</b><span>'+desc[i]+'</span>',has(s,x)?'chosen':'',!has(s,x)&&s.seals<hearingFee(s,i))).join('')+'</div></article>';
 $('panel').innerHTML='<section class="mission"><h3>胜利条件 · 堂前四签</h3><p>'+passTerms[12]+'</p><p>点选要办理的事务，再点可撤回。此前带回的证物可减免签数。</p><p>本次办理　'+(s.done.join('、')||'尚未选择')+'</p><p>再次结案将替换上次听证决定。已开局的战斗沿用当时的证物。</p></section>'+btn('ruleCourt','证物与减费')+btn('seal','结案 · 领底册','mainbtn wide',s.done.length===0)
}
function tasks(){
 let k=s.k,arr=[];
 const d=(...a)=>a.every(x=>has(s,x)),task=(name,done)=>arr.push([name,!!done]);
 const items=(names,c)=>{for(const name of names){let carrier=s.crew.find(x=>x.cargo==name);task(name+' '+(carrier?carrier.name:s.items[name]||'')+' → '+c,has(s,name))}};
 if(k==5){items(['上棚工','下棚工'],'B6');task('可选 · 先交 C3 石契',d('石契'))}
 if(k==6){items(['姓名牌'],'B6');task('可选 · 上楔 D2 '+numberDone(s,'上楔1','上楔2')+'/2 · 下楔 E5 '+numberDone(s,'下楔1','下楔2')+'/2',d('上楔2','下楔2'))}
 if(k==7){task('点灯 C3、E5　'+numberDone(s,'C3','E5')+'/2',d('C3','E5'));task('送一客至 B6 即可，可选救两客　'+numberDone(s,'近客','远客')+'/2',d('近客')||d('远客'))}
 if(k==8){task('勘 B2 或 E5，领 B6 审印',d('B6'));task('第 5 轮起两人开舱 '+s.boat+'　'+s.hands.length+'/2',s.hands.length===2);task('取搭单，到 C5 本格交',d('搭单'))}
 if(k==9){items(['上泉','下泉'],'C3');task('合瓮 C3 → B6',d('合瓮'))}
 if(k==10){items(['守泉人'],'B6');task('可选 · E1 开闸、E5 拔塞 '+numberDone(s,'拔塞','E5')+'/2，C4 抄号',d('C4'))}
 if(k==11){task('点 D2、E3、F5　'+numberDone(s,'D2','E3','F5')+'/3',d('D2','E3','F5'));task('送船工或封匣至 '+(s.port||'B6')+'　'+Math.min(2,numberDone(s,'甲工','乙工','封匣'))+'/2',numberDone(s,'甲工','乙工','封匣')>=2);task('齐备后下轮到栈口本格问名',d('问名'))}
 if(k===13){task(s.out?'母鳄已'+s.out:'换人隔轮解 E2、E4 或使母鳄搁浅',s.out);if(s.docked===s.round)task('泊位已用 · 下轮再送',true);if(s.knot&&!s.out)task('次束 · 换下'+s.crew[s.knot.seat].name+'，第 '+(s.knot.round+1)+' 轮起，鳄失 3 血或第 4 轮',canLoosen(s)&&s.round>s.knot.round);items(['甲棚','乙棚'],'B3');task('全胜 · 救两棚，第 3 轮内退鳄或无伤放归',s.result?.why.includes('全胜'));task('基本胜 · 退鳄、救一棚，第 4 或 5 轮末守住 B3 或邻格',s.ebbHeld)}
 if(k===14){task('隔轮换人验 F5、F2　'+numberDone(s,'F5','F2')+'/2',d('F5','F2'));task((s.port||'B3')+' 本格印更，换人报更',d('报更'))}
 if(k===15){items(['老妇','孩子'],'B1 / B4');task('须送至不同出口',d('老妇','孩子'))}
 if(k===16){task('封井 B2、F5　'+numberDone(s,'B2','F5')+'/2',d('B2','F5'));task('一人站 D1，另一人落 F2 闩',d('F2'))}
 if(k>=14&&k<=16)task('阻止敌据 A / B 列　城压 '+s.gate+'/'+(k==14?2:3),false);
 if(k===17){const chief=s.foes.find(x=>x.type=='祭');task('擒主祭　血 '+chief.hp+'/'+chief.max+'　签 '+(marks(s).join('')||'无'),!chief.hp);task('或交 B1 拘押册至 B6',d('拘押册'));task('第 3 轮起站 E3 劝离　'+s.calls+'/'+callGoal(s),s.calls>=callGoal(s))}
 if(k===18){
  for(let x of residents)task('救'+(plainNames[18][x]||x)+' · '+(d(x)?'已过渡':s.lost.includes(x)?'遇害':(s.items[x]||s.crew.find(h=>h.cargo===x)?.name||'止杀')+'　'+s.people[x]+' 血'),d(x));
  if(s.ferryAt===s.round)task('小渡已开船 · 下轮再送',true);task('在 B3 送走三户　'+numberDone(s,...residents)+'/3',numberDone(s,...residents)===3);if(witness(s))task('可选 · 第 2 轮起 B6 递状，证据 '+numberDone(s,...proofs)+'/3',d('递状'));if(d('递状'))task('B6 及邻格 · 守力 '+atPetition(s).def+' 须大于敌数 '+atPetition(s).opp+'，守至敌方行动结束',s.petitionHeld)
 }
 return arr
}
function guidance(){
 const h=actor(s),k=s.k;
 if(s.basic)return '已达基本胜，可收工或继续争取全胜。';
 if(k===18&&!witness(s))return '先击退 B3 的守卒，接应一户送到渡口。送过江的人可以作证。点「详图」查看取证地点。';
 if(k===18)return 'B3 清空后每轮安置一户。清空 B6 可递状，安置一户且三证齐，初递引捕役。B6 及邻格的人数与护之和须大于敌数。';
 if(k===17)return '主祭身边的石影会代受。清 E3 可压住回声。站在格内才能劝离。';
 if(s.k>=14&&s.k<=16)return ['钟要换人隔轮验，东钟最早第 2 轮。','先在旁边清魂，再接人。','井口和门闩有魂，清完再办。'][k-14];
 if(s.tower)return '攻击亮起的任意一段都能伤到巨鳄。避开下一格，挡路会被撞开并受 2 伤。';
 if(k==13)return 'B3 每轮一棚，第 2 轮初溺影袭渡。第 2 轮末 D–L 列各受 2 伤，护可抵挡。第 3 轮末未接的棚冲走。';
 if(h.cargo)return h.cargo+'由'+h.name+'携带，靠近目的地交付。';
 if(k===8)return '船在 '+s.boat+'。船靠岸后，不同两人各花 1 点开舱。';
 if(k===11&&s.lit)return '已备齐，下一轮起站 '+(s.port||'B6')+' 问名。';
 return CASES[k].guide[1]
}
function enemyInfo(e){
 popup(e.name+' · '+rankOf(e.type)+'敌群 ×'+s.foes.filter(f=>f.hp&&f.type===e.type).length+' · '+e.race,'<div class="flex">'+unitPortrait(e)+'<div class="stack"><b>'+e.c+'　血 '+e.hp+'/'+e.max+'　护 '+e.g+'</b><span>固定威力 '+e.atk+'　命中 '+e.ac+'+</span><span>移 '+e.spd+'　距 '+e.r+'</span></div></div><p class="paper">'+e.skill+(e.broken?'　已破位。':'')+'</p>'+patrolAdvice(e)+btn('close','返回战场','mainbtn wide'))
}
function afterBattle(){
 let k=s.k,v=s.result;
 if(s.tower)return '<div class="paper">鳄首 '+tideBoss(s).c+'　·　巨鳄剩 '+tideBoss(s).hp+' 血　·　打退援兵 '+s.foes.filter(e=>e.spawned&&!e.hp).length+' 名</div>';
 if(k===18)return '<div class="paper">安置 · '+(residents.filter(n=>has(s,n)).join('、')||'无')+'<br>遇害 · '+(s.lost.join('、')||'无')+'<br>'+(has(s,'递状')?'递状保住':'离散')+' · '+(residents.filter(n=>!has(s,n)&&!s.lost.includes(n)).join('、')||'无')+'</div>';
 if(k===12)return '<p>已办　'+s.done.join('、')+'</p>';
 return '<div class="paper">'+(s.b?'救回 '+s.done.length+' 棚　·　母鳄'+(s.out||'仍在水中'):'击退 '+s.foes.filter(h=>!h.hp).length+' 人　·　曾倒地 '+s.crew.filter(h=>h.fell).length+' 人')+'</div>'
}
function goOn(k){readScene(k,sideKey(k)?'ledger':'map')}
function extraCommand(act,arg){
 const i=Number(arg);
 switch(act){
 case 'prelude':readScene(29,'map');break;
 case 'year':store.folio='main';sel=YEARS[i][0];store.level=sel;save();mapSelect();break;
 case 'shop':shop();break;
 case 'bestiary':bestiary();break;
 case 'beast':catalog=arg;bestiary();break;
 case 'gear':kitInfo(arg);break;
 case 'use':if(useGear(s,arg,book)){closePop();undo=[];mode='move';sync();render();toast(s.log[0].t);audio(780,.3)}break;
 case 'petition':if(takeSign(s,i)){sync();court()}break;
 case 'seal':if(s.phase==='court'&&s.done.length){finish(s,true,'听证已结');victory()}break;
 case 'ruleCourt':popup('时签减免','<p class="paper">每项原价两签。归舟减开链，救两船工减护证，送封匣减追押。潮刻、船簿、匠契、渡名、泉帖集齐三枚减核印。每项最多减一签。</p>'+btn('close','回到堂前','mainbtn'));break;
 case 'advance':goOn(i);break;
 case 'continueOld':openLevel(i,true);break;
 case 'enterNew':openLevel(i);break;
 default:return false
 }
 return true
}
