// 岸上来客不是新船员。救助凭据沿用沉船夜和雾港原有的结算，只有胜利才在案簿勾销。
const echoPeople={
 paper:{name:'殓布单原件',earned:b=>!!b?.wreck?.殓布单,need:'00 在 D2 取回原单，抄本只能追查线索。',offer:'02 湿册被冲走后凭原单补录，或 31 当场验印，让小渡同轮再送一户。原单只能交一次。'},
 boat:{name:'老船工',earned:b=>!!b?.wreck?.船工,
  need:'00 沉船夜，在 E5 接老船工一起登船。',
  offer:'01 抄水印的距离放宽一格，或 04 代守南缆一轮。两处共一次。'},
 dock:{name:'雾港船工',earned:b=>!!b?.records?.[11]?.双工,
  need:'20 雾中三盏灯，将 E5 和 G5 的两名船工都送到栈口并过关。',
  offer:'21 开舱少花 1 精力，或 23 留住一页粥簿一轮。两处共一次。'}
};
const echoStops={
 1:['paper','02 换尺的人','补录湿册'],18:['paper','31 第二份名簿','小渡加开一趟'],
 0:['boat','01 石门换潮','稳船抄水印'],
 2:['boat','04 逆水递灯','代守南缆'],
 39:['dock','21 船底的活口','合力开舱'],
 40:['dock','23 粥簿留白','留住粥簿']
};
const echoFamily=k=>echoStops[k]?.[0];
const echoSpent=(b,key)=>Object.hasOwn(b?.echoSpent||{},key);
function echoBook(b){
 return Object.entries(echoPeople).map(([key,p])=>{
  const stop=echoStops[b?.echoSpent?.[key]];
  if(key==='paper')return {name:p.name,detail:stop?'已在'+stop[1]+'交出原单 · '+stop[2]+'。':p.earned(b)?p.offer:p.need};
  const detail=echoSpent(b,key)?(stop?'已在'+stop[1]+'帮过一次 · '+stop[2]+'。':'已帮过一次。'):
   p.earned(b)?'可请一次 · '+p.offer:p.need;
  return {name:p.name,detail}
 })
}
// 保留每场的开局条件。中途去补救不改变已打开的战场。弱引用只用于并存战局间的核对。
const echoAccounts=new WeakMap();
const beforeEchoGame=newGame,beforeEchoResume=upgradeSave;
newGame=function(k,b=initBook(),party=b.party){
 const g=beforeEchoGame(k,b,party),key=echoFamily(k);
 if(key){
  g.echo={key,open:echoPeople[key].earned(b)&&!echoSpent(b,key)};
  echoAccounts.set(g,b)
 }
 return g
};
upgradeSave=function(g,b){
 const key=echoFamily(g.k);
 if(!key||!g.echo||g.result)return beforeEchoResume(g);
 const denied=!b||!echoPeople[key].earned(b)||echoSpent(b,key)||g.echo.key!==key;
 // 两关都可以中途返回航图。若另一关已经核销，本关回到上次请求之前，保留更早的进度。
 if(denied&&g.echo.before){
  g=g.echo.before;
  log(g,echoPeople[key].name+'已无法应约，回到请他帮忙之前。')
 }
 if(denied)g.echo={key,open:false};
 const v=beforeEchoResume(g);
 if(b)echoAccounts.set(v,b);
 return v
};
function echoReady(g,b=echoAccounts.get(g)){
 const key=echoFamily(g.k);
 return !!(key&&g.echo?.key===key&&g.echo.open&&!g.echo.used&&!g.echo.wait&&
  (!b||echoPeople[key].earned(b)&&!echoSpent(b,key)))
}
function echoUse(g,line){
 delete g.echo.wait;g.echo.used=true;log(g,line)
}
function echoNote(g,b=echoAccounts.get(g)){
 const source=g.k===29?'boat':g.k===11?'dock':'',key=source||echoFamily(g.k);
 if(!key)return '';
 const r=g.result;
 if(g.k===1||g.k===18){
  if(echoSpent(b,'paper'))return '殓布单原件已交给'+(b.echoSpent.paper===1?'石门抄手':'小渡船户')+'，抄本仍可追查。';
  if(!g.echo?.open)return '';
  if(g.echo.used)return r&&!r.win?'原单仍在。重试可用。':'本场已出示原单，胜利后交出。';
  return g.k===1?'第 4 轮起，若湿册已冲走，可在 B6 或邻格用原单补录，花 2 精力。也可留给 31。':'一户渡过后，可交出原单让同轮第二户在 B3 再渡，仍花 1 精力。';
 }
 const p=echoPeople[key];
 if(echoSpent(b,key))return p.name+'已在'+(echoStops[b.echoSpent[key]]?.[1]||'此前的渡口')+'帮过一次，重打不会重领。';
 if(source){
  if(p.earned(b))return p.name+'已上岸。'+p.offer;
  if(r)return '这趟没有接齐。可重打补救，不影响主线。';
  return p.need+' '+p.offer
 }
 if(r&&!r.win&&g.echo?.used)return p.name+'仍在等你，重试不消耗约定。';
 if(!g.echo?.open)return p.earned(b)?'本场出发时未约好，重开本关可请'+p.name+'帮忙。':p.need;
 if(g.echo.used){
  if(g.k===40&&pendingPoints(g).length===1)return '港工已帮过一次，换另一人趁本轮结束前补抄。';
  return p.name+'本场已'+echoStops[g.k][2]+'，胜利后记入案簿。'
 }
 if(r)return p.name+'仍可帮忙。'+p.offer;
 if(g.k===0)return has(g,'F5')?'水印已抄，老船工还能在 04 代守南缆。':
  '距 F5 恰好 '+(g.round<3?2:1)+' 格时可请老船工稳船，抄水印原价 2 精力。也可留到 04。';
 if(g.k===2){
  if(g.echo.wait)return '老船工已应声。轮末北端有人、南端无人时，他替守南缆一次，其他情况不消耗。';
  return g.pulls>=2||g.round+2-g.pulls>CASES[2].turns?'老船工仍在岸上，已过本场接缆时机。':
   '系好 F5 后可花 0 精力请老船工代守。轮末三处齐备且仅北端有人时，替守南端一次。'
 }
 if(g.k===39)return has(g,'G3')?'舱门已开，换另一人到 C5 安置。船工可留到 23。':
  '在 G3 或邻格请港工合力开舱只花 1 精力，仍须另一人去 C5 安置。也可留到 23。';
 if(g.echo.wait)return '港工守着第一页。若本轮没抄齐，能留到下一轮末，仍须换另一人。';
 if(g.round>=CASES[40].turns)return '最后一轮，须在轮末前抄齐两处。';
 if(g.done.includes('E2')||g.done.includes('F5'))return '须换另一人抄余下的一处。下一次从头抄时才可约港工。';
 return '抄第一处时选「港工留页」，照付 2 精力，本轮未抄齐可留到下轮末，仍须两人接力。'
}

// 特殊按钮用独立指令，普通互动不消耗约定。沿用原动作的天赋、接力、阻截、胜负检查。
const beforeEchoOffers=interactions,beforeEchoAction=interact,echoActing=new WeakMap();
interactions=function(g){
 if(echoActing.has(g))return [echoActing.get(g)];
 const options=beforeEchoOffers(g),h=actor(g);
 if(g.result||g.phase!=='hero'||!h?.hp||g.ap<=0||!echoReady(g))return options;
 if(g.k===1&&g.round>=4&&!bookDone(g)&&!g.items.湿册&&!g.crew.some(x=>x.cargo==='湿册')&&!h.cargo&&dist(h.c,'B6')<=1&&!at(g,'B6')?.enemy)options.push({id:'echoCopy',c:'B6',as:'交册',t:'交原单 · 补录湿册',cost:2});
 if(g.k===18&&g.ferryAt===g.round&&residents.includes(h.cargo)&&dist(h.c,'B3')<=1&&!at(g,'B3')?.enemy)options.push({id:'echoBoat',c:'B3',as:'送'+h.cargo+'B3',t:'原单验印 · 再渡'+h.cargo,cost:1});
 if(g.k===0&&!has(g,'F5')&&!at(g,'F5')?.enemy&&dist(h.c,'F5')===(g.round<3?2:1)){
  const o={id:'echoF5',c:'F5',t:'抄水印 · 老船工稳船',cost:2};
  discount(g,h,o);options.push(o)
 }
 if(g.k===2&&has(g,'F5')&&g.pulls<2&&g.round+2-g.pulls<=CASES[2].turns)
  options.push({id:'echoSouth',c:'F5',t:'请老船工代守南缆',cost:0});
 if(g.k===39){
  const o=options.find(a=>a.id==='G3');
  if(o)options.push({...o,id:'echoG3',t:'港工合力开舱',cost:1})
 }
 if(g.k===40&&g.round<CASES[40].turns&&!has(g,'E2')&&!has(g,'F5')){
  for(const o of options.filter(a=>['E2','F5'].includes(a.id)))
   options.push({...o,id:'echo'+o.id,t:o.t+' · 港工留页'})
 }
 return options
};
interact=function(g,id){
 if(!String(id).startsWith('echo'))return beforeEchoAction(g,id);
 const o=interactions(g).find(a=>a.id===id);
 if(!o||o.cost>g.ap)return false;
 const before=structuredClone(g);
 if(id==='echoSouth'){
  g.echo.before=before;g.echo.wait=g.round;
  log(g,'老船工把篙横在膝上。「南缆要是没人，我来。」');return true
 }
 const underlying=o.as||o.c;echoActing.set(g,{...o,id:underlying});
 try{if(!beforeEchoAction(g,underlying))return false}finally{echoActing.delete(g)}
 g.echo.before=before;
 if(g.k===1)echoUse(g,'老抄手把原单按在窗上。透过水痕，背面还印着半页名册。');
 if(g.k===18)echoUse(g,'船户一眼认出印记。「五年前，你们船上那几个人也在这册子上。再开一趟！」');
 if(g.k===0)echoUse(g,'老船工撑住船舷。「就这儿。再往下还有一格。」');
 if(g.k===39)echoUse(g,'雾里接回来的船工也伸了手。舱门开了，底下响起第四声。');
 if(g.k===40){g.echo.wait=g.round;log(g,'港工把灯压在纸角。「你们去对岸，我再等一轮。」')}
 return true
};
const beforeEchoEnd=sceneEnd,beforeEchoRound=endRound;
sceneEnd=function(g){
 if(g.k===40&&g.echo?.wait===g.round&&pendingPoints(g).length===1){
  // 仅跳过一次本关的换册重置，原抄写人 g.clerk 一并保留。
  echoUse(g,'换册时港工按住纸页，另一位船员可在下一轮补抄。');return
 }
 return beforeEchoEnd(g)
};
endRound=function(g){
 if(g.k!==2||g.echo?.wait!==g.round||g.result)return beforeEchoRound(g);
 const pulls=g.pulls,round=g.round;
 // 原结算先处理浪伤和正常同拉。下一轮刚翻牌，船员尚未移动。
 const result=beforeEchoRound(g);
 if(!g.result&&g.pulls===pulls&&['E1','F5','C3'].every(c=>has(g,c))&&watch(g,'E1')&&!watch(g,'F5')){
  g.pulls++;echoUse(g,'老船工守住南缆，北端的船员听见他喊了一声「起！」 · 同拉 '+g.pulls+'/2')
 }else{
  delete g.echo.before;delete g.echo.wait;
  if(!g.result)log(g,'这一轮没用上老船工，约定仍在。')
 }
 // 守缆发生在上一轮末，日志应位于下一轮的翻牌记录之前。
 if(!g.result&&g.round>round){
  const line=g.log.shift();line.r=round;
  const i=g.log.findIndex(e=>e.r<=round);
  g.log.splice(i<0?g.log.length:i,0,line)
 }
 return result
};
const beforeEchoPay=stampResults;
stampResults=function(g,b){
 if(g.result.paid)return;
 const key=echoFamily(g.k),source=g.k===29?'boat':g.k===11?'dock':'';
 const had=source&&echoPeople[source].earned(b),original=!!b.wreck?.殓布单;
 beforeEchoPay(g,b);
 if(g.result.win){
  if(g.k===29&&!original&&b.wreck?.殓布单)g.result.gifts.push('殓布单原件 · '+echoPeople.paper.offer);
  if(source&&!had&&echoPeople[source].earned(b))g.result.gifts.push(echoPeople[source].name+'答应回来帮忙 · '+echoPeople[source].offer);
  if(key&&g.echo?.used&&g.echo.open&&g.echo.key===key&&echoPeople[key].earned(b)&&!echoSpent(b,key)){
   (b.echoSpent??={})[key]=g.k;
   g.result.gifts.push(key==='paper'?'原单已交出 · '+echoStops[g.k][2]:echoPeople[key].name+'已'+echoStops[g.k][2]+' · 约定已兑现')
  }
 }
 if(g.echo)delete g.echo.before
};
