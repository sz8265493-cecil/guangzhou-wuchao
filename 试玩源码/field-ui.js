traitText=function(i,l,branch=branchNow(i)){
 const [role,title,desc]=inheritance[i],[adv,description]=studyOf(i,branch);
 const row=(n,name,body)=>'<span class="learnRow '+(l<n?'waiting':'')+'"><b>'+n+' 级 · '+name+(l<n?'（未解锁）':'')+'</b>　'+body+'</span>';
 return row(1,TRAITS[i][1]+' · '+role,TRAITS[i][2])+row(3,title+' · 被动',desc)+row(7,adv,description+' 每场一次，10 级可分两轮用两次。')
};
function queueBar(g){
 if(g.cards)return orderPreview(g);
 if(g.b||g.k===12)return '';
 const prep=g.phase==='plan';
 if(!prep&&!g.reserve)return '';
 const {crew,reserve}=prep?initiative(g):{crew:g.wait.slice(),reserve:g.reserve.slice()};
 const names=[],ally=crew.map(i=>g.crew[i]).filter(h=>h.hp),foe=reserve.map(i=>g.foes.find(e=>e.id===i)).filter(e=>e?.hp&&e.rest!==g.round);
 let red=prep?g.round%2===0:g.enemyDue;
 while(ally.length||foe.length){
  let t=(red&&foe.length||!ally.length?foe:ally).shift();
  names.push('<span class="'+(t.enemy?'rival':'')+'">'+(t.enemy?t.title+' '+t.c:t.name)+'</span>');red=!t.enemy
 }
 return '<div class="turnLine">'+(prep?'本轮':'下一位')+'　'+(names.join(' › ')||'轮末结算')+'</div>'
}
const symbols={
 马:'<path fill="#14140f80" d="M-41 21L-21 10 42 19 30 33-36 34Z"/><g stroke="#341f13" stroke-width="3" fill="#bd8a4d"><path d="M-37 -27L-28 -24 -4 24 -13 26Z M8 -28L17 -26 39 24 30 27Z M-11 -30L-4 -22 -31 30 -38 27Z M34 -28L39 -22 15 27 7 25Z"/><path d="M-45 0L42 -6 46 3 -44 9Z" fill="#dbab67"/></g><path stroke="#fff4bd" stroke-width="3" d="M-28 -2L-24 8M-23 -2L-19 8M19 -6L24 4M24 -6L29 4"/>',
 木:'<ellipse rx="39" ry="18" cy="18" fill="#071b19a0"/><path d="M-19 29L-6 10 -8 -25 9 -24 6 11 22 28 -2 21Z" fill="#947550"/><g stroke="#142d25" stroke-width="3"><circle r="21" cx="-17" cy="-4" fill="#406950"/><circle r="23" cx="16" cy="-2" fill="#244839"/><circle r="22" cy="-17" fill="#598066"/></g><path stroke="#afbc71" stroke-width="3" fill="none" d="M-33 -7Q-28 -18 -21 -15M-16 -23Q-6 -39 7 -32M12 -8Q20 -13 27 -7"/>',
 垒:'<path d="M-34 -21H34V20L23 31H-34Z" fill="#443d32" stroke="#222"/><path d="M-34 -21L-24 -30H40L33 -21Z M-29 -4L-20 -12H38L31 -4Z M-34 13L-27 5H32L23 13Z" fill="#cfbf95"/><path d="M-34 -21H34V-12H-34Z M-29 -4H31V5H-29Z M-34 13H23V25H-34Z" fill="#817663" stroke="#433326" stroke-width="2"/><path stroke="#443a32" stroke-width="3" d="M-12 -22V-12M16 -22V-12M4 -4V5M-17 14V24 M10 14V24"/>',
 舟:'<g transform="rotate(-22)" fill="#986343" stroke="#422c24" stroke-width="3"><path d="M-30 -26L-12 -29 -6 25 -26 27Z M-7 -32H11L8 14 1 8 -3 24Z M15 -16L30 -23 28 27 12 29Z"/><path d="M-37 -11H33V1H-35Z" fill="#c28c58"/></g>',
 浪:'<path fill="none" stroke="#98ded6" stroke-width="2.6" d="M-35 -7Q-22 -14 -8 -7T22 -7 M-24 2Q-9 -4 4 2T32 2 M-36 13Q-21 6 -10 13T19 13"/>',
 沟:'<path d="M-42 1L-23 -14 29 -20 42 -4 16 13 -32 17Z" fill="#291e13" stroke="#ad8957" stroke-width="3"/><path d="M-40 2L31 -9 M-25 11L24 4" stroke="#715536" stroke-width="5"/>'
};
function stoneName(g,c){
 const kind=fields[g.k]?.kind;
 if(g.k===48&&g.redTideRevision===2&&g.walls.includes(c))return '断栈';
 if(kind==='野'&&fields[g.k].block.includes(c)||kind==='营')return '拒马';
 if('林溪泉'.includes(kind))return '榕树';
 if('门祠钟巷井野鳄'.includes(kind))return '断墙';
 if('岸港船帆渡'.includes(kind))return '断桅';
 return '岩障'
}
function obstacle(g,c){
 const sig=({拒马:'马',断墙:'垒',榕树:'木',断桅:'舟',断栈:'舟'})[stoneName(g,c)];
 return symbols[sig]||rock(0,2)
}
function groundArt(g,c,x,y){
 const f=fields[g.k],kind=f.kind,[i,j]=[c.charCodeAt(0)-65,+c[1]],n=(i*7+j*11)%5;
 if(g.k===48&&g.redTideRevision===2&&c[0]==='D'){
  const crossing=c==='D1'||c==='D6';
  const mark=crossing?'<path d="M-43 -7H43V8H-43Z" fill="#c8a26a" stroke="#5c4635" stroke-width="3"/><path d="M-29 -7V8m16 -15V8m16 -15V8m16 -15V8m16 -15V8" stroke="#715336" stroke-width="2"/>':symbols.浪;
  return '<g transform="translate('+x+' '+y+')" pointer-events="none"><polygon points="'+hex(0,0,57)+'" fill="'+(crossing?'#997549':'#175063')+'" opacity=".8"/>'+mark+'</g>'
 }
 if(kind==='岸'){
  const beach=i===1||i===2,sea=i===0,clear=dist(c,'B7')<=1;
  return '<g transform="translate('+x+' '+y+')" pointer-events="none"><polygon points="'+hex(0,0,55)+'" fill="'+(clear?'#2bb788':sea?'#117c99':beach?'#bf985d':'#56663c')+'" fill-opacity="'+(sea?.9:beach?.56:.38)+'" '+(clear?'stroke="#87ffca" stroke-width="4"':'')+'/>'+(sea?symbols.浪:beach?'<path d="M-25 18l23 3m-8 6h26" stroke="#ffde9a" stroke-width="2" opacity=".7"/>':'')+'</g>'
 }
 const water=kind==='鳄'?i>=3&&i<=7:'堤峡渡港溪滩'.includes(kind)?i===3||i===4&&j%3!==0:kind==='船'&&i>=7;
 const ford=water&&kind!=='鳄'&&j%3!==0&&kind!=='船';
 const walk=kind==='船'&&!water||ford||'港渡帆'.includes(kind)&&j===6;
 const way='营野门'.includes(kind)&&Math.abs(j-4)<=1;
 const fill=walk?'#a57c51':water?'#147d89':way?'#b88446':'#877f52';
 const texture=walk?'<path d="M-28 -27H28M-39 -14H39M-42 0H42M-39 14H39M-28 27H28" stroke="#ecd19b80" stroke-width="3"/>':water?symbols.浪:way?'<path d="M-46 -9L46 -12M-42 10L41 5" stroke="#deb27588" stroke-width="5"/>':'';
 return '<g transform="translate('+x+' '+y+')" pointer-events="none"><polygon points="'+hex(0,0,57)+'" fill="'+fill+'" opacity="'+((walk||water?.52:way?.35:.12)+n*.035)+'"/>'+texture+(kind==='野'&&g.mud.includes(c)?symbols.沟:'')+'</g>'
}
