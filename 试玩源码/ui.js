const $=id=>document.getElementById(id),icon=(k)=>'<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="'+(icons[k]||icons.book)+'"/></svg>';
const icons={
 crew:'M11 15a5 5 0 1 1 .01 0 M2 26c0-11 18-11 18 0v1H2ZM20 5a5 5 0 1 1 0 10M22 18q8 1 8 9h-6',
 bridge:'M2 16Q16 6 30 16V21H25Q16 9 7 21H2ZM4 15V10M10 12V7M16 11V6M22 12V7M28 15V10M2 24q4-3 7 0t7 0 7 0 7 0M8 28h16',
 tower:'M16 2V6M4 11Q11 11 16 5Q21 11 28 11L24 13H8ZM10 13V16L3 19L7 21H25L29 19L22 16V13M10 16H22M9 21V27M23 21V27M4 28H28M14 27V23H18V27M14 13V16M18 13V16',
 mount:'M2 25L12 6L19 19L22 12L30 25ZM8 14L12 16L15 12M3 28H29M22 5a2.5 2.5 0 1 0 .1 0M16 24Q11 21 13 18',
 boat:'M3 21Q15 24 30 18L25 25H7ZM15 22V3L7 7L5 12L4 19L15 17M6 13L15 11M20 20V6Q26 10 27 16L20 17M20 12L25 11M4 28H25',
 wave:'M2 23C10 26 8 9 19 7Q27 5 30 14C24 10 23 15 22 18Q18 13 15 20T2 23ZM2 27Q10 31 16 25T30 24M19 28Q23 24 29 28M5 12L8 10M9 6L12 4',
 sound:'M5 12H10L17 6V26L10 20H5ZM21 11Q26 16 21 21M24 7Q33 16 24 25',
 mute:'M5 12H10L17 6V26L10 20H5ZM21 13L28 20M28 13L21 20',
 book:'M3 6Q10 4 16 8Q22 4 29 6V25Q22 23 16 27Q10 23 3 25ZM16 8V27M7 11L12 12M7 16L12 17M20 12L25 11M20 17L25 16',
 full:'M5 13V5H13M19 5H27V13M27 19V27H19M13 27H5V19',
 reset:'M7 11A11 11 0 1 1 6 21M6 4V12H14',
 log:'M7 5H26V25H7ZM7 25A3 3 0 0 0 7 31H26M7 5A3 3 0 0 0 7 11M12 11H22M12 16H22M12 21H18',
 fast:'M4 6L16 16L4 26ZM17 6L29 16L17 26Z',
 map:'M3 7L12 4L21 7L29 4V25L21 28L12 25L3 28ZM12 4V25M21 7V28',
 undo:'M11 6L4 13L11 20M4 13H20A8 8 0 0 1 28 21V25',
 attack:'M6 4L11 6L26 22L23 25L7 10ZM5 27L11 21M21 27L28 20M6 21L12 27M27 27L24 24M13 20L10 17M19 12L25 5L28 4L27 9L22 14',
 help:'M12 4H20V12H28V20H20V28H12V20H4V12H12Z',
 guard:'M16 3Q22 7 28 7C28 19 24 25 16 29C8 25 4 19 4 7Q10 7 16 3ZM16 8V23',
 move:'M8 20C6 16 4 12 7 7C10 2 14 8 13 12L12 19ZM8 23L13 22V25Q11 30 8 26ZM20 14C18 9 18 3 22 3C26 4 29 11 26 15ZM20 17L26 18Q25 25 21 22Z',
 flag:'M7 29V4M7 5Q13 2 18 6T29 5V19Q23 22 18 19T7 18',
 close:'M8 8L24 24M8 24L24 8',check:'M5 16L13 24L27 8',clock:'M16 4A12 12 0 1 1 15.999 4M16 9V16L21 19',mark:'M5 25L8 18L23 3L29 9L14 24L5 25ZM8 18L14 24M20 6L26 12M5 29H27'
};
const modeKey='gz-huitou-mode-v1',freeMode=(()=>{try{return localStorage.getItem(modeKey)==='free'}catch{return false}})();
const key='gz-huitou-v1'+(freeMode?'':'-priced'),getStore=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}};
let store=getStore(),sel=store.level??0,s=null,mode='move',undo=[],locked=false,gen=0,timer,sound=!!store.sound,quick=!!store.quick,ac;
const save=()=>{try{localStorage.setItem(key,JSON.stringify(store));delete store.error}catch{store.error=true}};
const sync=()=>{store.level=sel;if(s){if(s.result)saveVictory();if(!store.games)store.games={};store.games[s.k]=structuredClone(s)}save()};
const fmt=i=>['一','二','三','四','五','六','七','八'][i];
// Orient the portrait layer only. Health, names and position markers stay upright.
const portraits=[
 {look:'right',story:'姐姐把绳结绕上手腕，先替船客试了试桥板。',tip:'防御四骰，适合守住任务点，持盾时可掩护身边的队友。'},
 {look:'left',story:'弟弟把纸举到灯下。姐姐让他空着的地方，透出了一行小字。',tip:'最远可隔三格攻击。从夏季起，未移动且距离至少两格时可重掷一枚失败的攻击骰。'},
 {look:'right',story:'珠江缆工，九岁随父进蒲涧，父亲死于单耳虎。十三年后，为了一个落水的孩子，她终于回头。',tip:'夏季能隔两格传递湿册。装备角弓后射程为三格。'},
 {look:'left',story:'',tip:''},
 {look:'left'},{look:'left'}
];
function face(i){
 const atlas=patrolAtlas(i);
 if(atlas){
  const [file,w,h,base]=atlas,n=i-base;
  return '<span aria-hidden="true" class="face '+file.split('/')[1]+'" data-pic="'+i+'" style="--pos:'+(n%w*100/(w-1))+'% '+(Math.floor(n/w)*100/(h-1))+'%"></span>'
 }
 if(i===heroPic(4))return '<span aria-hidden="true" class="face persian" data-pic="'+i+'"></span>'
 if(i===heroPic(8))return '<span aria-hidden="true" class="face shouchao" data-pic="'+i+'"></span>'
 if(i>=28){const n=i-28;return '<span aria-hidden="true" class="face outsider" data-pic="'+i+'" style="--pos:'+((n%3)*50)+'% '+(n>=3?100:0)+'%"></span>'}
 if(i>=22){const n=i-22;return '<span aria-hidden="true" class="face newcrew" data-pic="'+i+'" style="--pos:'+((n%3)*50)+'% '+(n>=3?100:0)+'%"></span>'}
 if(i>=6){let n=i-6;return '<span aria-hidden="true" class="face monster" style="--pos:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%"></span>'}
 return '<span aria-hidden="true" class="face look-'+portraits[i].look+'" data-pic="'+i+'" style="--pos:'+((i%3)*50)+'% '+(i>=3?100:0)+'%"></span>'
}
const btn=(id,t,cl='mutebtn',disabled=false)=>'<button class="'+cl+'" data-act="'+id+'" '+(disabled?'disabled':'')+'>'+t+'</button>';
const round=(id,k,t,cl='')=>'<button data-act="'+id+'" class="round '+cl+'" title="'+t+'" aria-label="'+t+'">'+icon(k)+'</button>';
const pause=ms=>new Promise(r=>setTimeout(r,quick?Math.max(70,ms*.24):ms));
function audio(freq=440,sec=.19,type='sine',vol=.055){
 if(!sound)return;
 try{ac??=new AudioContext();if(ac.state=='suspended')ac.resume();let os=ac.createOscillator(),g=ac.createGain();os.type=type;os.frequency.value=freq;os.connect(g).connect(ac.destination);g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(vol,ac.currentTime+.012);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+sec);os.start();os.stop(ac.currentTime+sec)}catch{}
}
function chord(win=true){(win?[392,523,587,784]:[393,349,262,196]).forEach((v,i)=>setTimeout(()=>audio(v,.95),i*140))}
function toast(t){clearTimeout(timer);$('toast').innerText=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2700)}
function tools(){
 $('tools').innerHTML=(s?btn('slots','存档','slotControl')+round('log','log','航行记录')+round('quick','fast',quick?'恢复正常速度':'快速演出',quick?'on':'')+round('restart','reset','重新挑战'):'')+round('rules','book','游玩指南')+round('sound',sound?'sound':'mute',sound?'关闭音效':'开启音效')+round('fullscreen','full','切换全屏','fullsize')
}
function menu(){
 setRiverMap();
 gen++;locked=false;s=null;mode='move';closePop();$('effect').hidden=true;$('game').hidden=true;$('atlas').hidden=false;$('toast').hidden=true;tools();mapSelect()
}
function popup(title,content,dismiss=true){
 $('toast').hidden=true;
 $('game').inert=$('atlas').inert=$('tools').inert=true;
 $('pop').hidden=false;$('pop').innerHTML='<div class="dialog" role="dialog" aria-modal="true" aria-label="'+title+'">'+(dismiss?btn('close',icon('close'),'close'):'')+'<h2>'+title+'</h2>'+content+'</div>';$('pop').dataset.close=+dismiss
}
function closePop(){$('game').inert=$('atlas').inert=$('tools').inert=false;$('pop').hidden=true;$('pop').innerHTML=''}
function rules(){
 let l=CASES[sel];if(sel===12){command('ruleCourt');return}
 popup('行舟手记',lessons(sel,false)+'<p class="story">'+OPENINGS[sel].split('|').join('<br>')+'<br>'+l.story+'</p><h3>'+icon(l.em)+l.title+' · '+l.turns+' 轮</h3><div class="stack paper">'+l.guide.map((p,i)=>'<p>'+fmt(i)+'　'+p+'</p>').join('')+'</div><div class="stack rule paper"><h3>桌边速查</h3><p>点击青色格移动。走一步花 1 点，赶路两三步花 2 点。可穿队友和倒地者，落点须空。每次移动最远三格。任务交互在右侧或地图下方出现。点头像可查人物。</p>'+
 (sel==4?'<p>本关没有常规战斗。仅洗船员牌。岸上红线格将在本轮末被淹。先接 F3 和 E7 的两棚，记得轮换解束的人。</p>':
 '<p>点「攻击」选择武器，再点红格。也可以先点敌人，查看各武器的实际命中要求和精力消耗。徒手只需 1 精力，射程 1 格。只掷玩家的十面骰（1 至 10）。攻击时，每颗达到敌人命中要求的骰子造成 1 伤。防御时，每颗达到 6 抵消 1 点固定威力，余伤先扣护再扣血。岩阻挡视线，擦边可见。主手或副手装备藤牌才能举盾。花 1 点自守或掩护相邻同伴，获得 1 护。护最多 2，下次轮到自己时清除。只有医者陶阿慈能救起倒地队友。点「救治」，花 2 点扶起相邻同伴，恢复至 3 血。错过的行动不补。</p><p>初始每人 4 点，随全队升级增长。'+cardRules+'携物只能逐格走，梁穗仍可赶路，梁穗夏秋可隔两格递物。沈砚未移动时隔两格以上自动重掷一枚失败攻击骰。第 3 关起单次对抗失血至少 2 则失衡，下次防御少一骰。</p>')+
 '<p>每关过关得一枚印记。全员未倒地（特别篇为无人落水）再得一枚。'+(sel===4?'两棚获救且放归母鳄':sel===1?'两路查清且抄名':'提前至少一轮过关')+'再得一枚。</p><p>商城买入船仓，角色页选择穿戴。开荒从零文起步，船仓的钱匣可切换无限钱练习档。战斗中点个人栏使用，使用后不能撤回。遇游魂或普通泥地即停。标有「涉水」的困难格也会截步；获得第二道红线后可照常穿过。每个主线节点首次胜利全队同步成长，互斥路线共用等级进度和首胜铜钱。等级达到 7、10 时技能可用一次、两次，同轮限一次。每关分别自动保存，同一人行动时可以撤回移动或互动，掷骰和换人后不能撤回。空格结束行动，Esc 关闭窗口。</p></div>'+btn('close','明白了','mainbtn wide'))
}
function openLevel(k,again=false,confirmed=false){
 if(!again&&!confirmed){showDraft(k);return}
 mapDetails=false;setBank(false);sel=k;gen++;locked=false;closePop();undo=[];mode='move';s=again?upgradeSave(structuredClone(store.games[sel]),book):newGame(sel,book);
 $('atlas').hidden=true;$('game').hidden=false;$('toast').hidden=true;$('effect').hidden=true;$('board').innerHTML='';
 if(s.phase==='hero'&&s.ap===0&&!s.prompts?.length)next(s);
 $('app').scrollTop=0;$('game').scrollTop=0;$('panel').scrollTop=0;tools();render();sync();
 if(s.prompts?.length||!['hero','plan','court'].includes(s.phase))drive();
 if(store.error)toast('浏览器未允许本地保存，关闭页面后进度会丢失。')
}
function objectives(){
 if(s.tower)return '<section class="mission"><h3>胜利条件</h3><p>5 轮内击退登楼鳄，鳄首抵达 C5 就失败。提前击退首胜多 100 文。</p></section>'+tidePanel(s);
 let d=s.done,r=s.round,arr=[];
 if(!s.k)arr=[['抄旧刻 D2',has(s,'D2')],['抄木尺 F2',has(s,'F2')],['抄水印 F5'+(r>=3?' · 须站本格':''),has(s,'F5')],['回旗台 B6 报旗',s.result?.win]];
 if(s.k==1)arr=[['二选一 · 陆路勘验 D2 和 F2　'+d.filter(a=>['D2','F2'].includes(a)).length+'/2',landDone(s)],['或水路 · '+(s.items.湿册?'取 '+s.items.湿册+' 湿册，送到 B6':bookDone(s)?'已交湿册':s.crew.some(p=>p.cargo)?'送湿册至 B6':'湿册已冲走'),bookDone(s)],['守帐 B6 抄名',has(s,'名')]];
 if(s.k==2)arr=[['点灯 C3，系缆 E1 和 F5　'+d.length+'/3',d.length==3],['轮末两人各守一缆　'+s.pulls+'/2',s.pulls==2],['岸亭 B6 安置两户',s.result?.win]];
 if(s.k==3)arr=[['取 C3 舟簿',s.crew.some(p=>p.cargo)],['旧棚 B6 · '+(dist(s.boat,'B6')<=3?'可交簿':'等粮舟靠近'),dist(s.boat,'B6')<=3],['或在 E1 立旗　'+s.flags+'/2，再交粮舟 '+s.boat,s.flags==2]];
 if(s.k>=5)arr=tasks();
 if(s.b)arr=[['送到 B5 至少一棚，可选救两棚　'+d.length+'/2',d.length>=1],['放归路线 · 解束 D3　'+s.bonds.D3.length+'/2　D7　'+s.bonds.D7.length+'/2',s.out=='放归'],[s.out?'母鳄已'+s.out:'城弩 '+s.bell+'/3　潮位 '+s.tide+'/3',s.out]];
 return '<section class="mission"><h3>'+icon('flag')+'胜利条件 · '+CASES[s.k].turns+' 轮内</h3><p class="winLine">'+(s.k===48&&s.redTideRevision!==2?redTideOldPierGoal:passTerms[s.k])+'</p><div class="checklist">'+arr.map(([v,on])=>'<div class="task '+(on?'done':'')+'"><i></i>'+v+'</div>').join('')+'</div>'+(bonusGoals[s.k]?'<details class="optTask" '+(s.k===29?'open':'')+'><summary>可选任务和奖励</summary>'+bonusGoals[s.k].join('<br>')+'</details>':'')+'</section>'
}
function promptText(){
 const p=actor(s),c=p?.c;
 if(mode!='move')return {guard:'举盾 · 点自己防守，或点相邻同伴掩护。花 1 点，护 +1。',attack:strikeName(selectedStrike||'徒')+' · '+attacks[selectedStrike||'徒'][0]+' 精力。点红格攻击，重新点攻击可换武器。'}[mode];
 const nearby=interactions(s);
 if(nearby.some(a=>a.cost<=s.ap))return '已到任务位置。点击金色操作按钮执行，也可继续走格。';
 if(nearby.length)return '余下的行动点不够互动，可以撤回上一步，或结束行动等下一轮。';
 if(s.k>=5)return guidance();
 if(!s.k&&!s.done.length&&p.id==0&&c=='A2'&&s.round==1)return '先点 D1 赶路，再抄相邻的旧刻。青色格都可以走。';
 if(s.b&&p.cargo)return '正带着'+p.cargo+'，每次点相邻空格走一步，靠近 B5 后送到渡口。';
 if(s.b&&s.round===1&&p.id===0&&c==='B3'&&s.items.甲棚)return '先走到 E3 接甲棚，F3 轮末就要被淹了。看牌序安排接力。';
 if(s.b)return s.round<4?'红色边格轮末被淹。'+(!s.committed&&s.ap==s.startAP?'依牌序安排接力。':'同一束须换人、跨轮解开。'):'最后一轮，尽快把棚送到渡口。';
 if(s.k==2&&s.pulls==2)return '同拉已完成，任一队员都可以去 B6 或邻格安置。';
 if(s.k==2&&s.pulls<2)return '双缆要站本格系。第 2、4 轮末 D5 和 F5 会受浪伤。';
 if(s.k==1&&has(s,'名'))return '已抄好人名。现在可收下基本胜利，也可补齐另一条路线。';
 if(s.k==1&&(bookDone(s)||landDone(s)))return '线索已经到手，去 B6 或邻格抄名。';
 if(s.k==1&&s.round<4&&!bookDone(s))return '地上湿册第 2 轮漂到 E6，第 4 轮被冲走。也可走陆路。';
 if(s.k==3&&p.cargo)return (p.hid===2?'梁穗可携簿赶路。':'携簿每次走一格。')+(s.flags==2?'可交给 '+s.boat+' 的粮舟。':dist(s.boat,'B6')<=3?'可去 B6 交簿。':'可去 B6 等粮舟靠岸。');
 if(s.k==3)return '立旗每轮一次。粮舟在 '+s.boat+'，与旧棚相距 '+dist(s.boat,'B6')+' 格。';
 if(!s.k&&s.done.length===1&&has(s,'D2')&&p.hid===1&&c==='A4')return '沈砚持弓时可隔三格攻击。也可以沿下方绕行，去 F5 抄水印。';
 if(!s.k&&s.done.length==3)return '三处已齐！在 B6 或旁边报旗，任一队员都可以。';
 return '点亮格移动。相邻目标可互动，敌人占着的目标要先清空。'
}
function panel(){
 let p=actor(s),planMode=s.phase=='plan',m=objectives(),u='';
 if(planMode){
 u=showOrder(s);
 }else if(s.phase=='hero'){
 const living=s.foes.some(e=>allCells(e).some(c=>canHit(s,p,e,c)));
 u='<div class="crew">'+s.crew.map(h=>'<button class="member '+(h==p?'active':!s.wait.includes(h.id)?'spent':'')+(h.hp?'':' dead')+'" data-act="unit:'+h.id+'">'+face(h.pic)+'<small>'+h.name+'</small><span class="bar"><b style="width:'+h.hp/h.max*100+'%"></b></span></button>').join('')+'</div>'+
 queueBar(s)+'<p class="queueHint">'+(s.b&&!s.cards?'旧局可换人。':'头像看资料。花完精力或点「结束行动」后换人。')+'</p><div class="turncard"><div class="unit-title"><h2>'+p.name+' <small class="minor">'+p.c+(p.aide?' · '+p.aide+'随行':'')+'</small></h2><span class="ap">'+Array.from({length:Math.max(s.ap,s.startAP)},(_,i)=>'<i class="'+(i<s.ap?'full':'')+'"></i>').join('')+' '+s.ap+' 精力</span></div>'+
 (!s.b?'<div class="stats"><span>生命 <b>'+p.hp+'/'+p.max+'</b></span><span>攻击骰 <b>'+methods(p).map(id=>profile(p,id).dice).sort((a,b)=>b-a)[0]+'</b></span><span>防御 <b>'+p.def+'</b></span><span>射程 <b>'+p.r+'</b></span><span>护盾 <b>'+p.g+'</b></span></div>':'')+
 tideAbilityPanel(s,p)+skillLabel(p)+kitbar(p)+'<div class="tip" id="tip">'+(p.focus?'雁翎刀 · 下次用此刀 +2 骰。':p.charm?'桃木剑 · 下次用此剑对鬼妖命中要求 −2。':'')+promptText()+'</div></div><div class="verbs">'+
 (s.b?'':[['move','移动','1–2',0],['attack','攻击','选武器',false],['guard','举盾',hasShield(p)?'1':'需盾',!s.crew.some(t=>canCover(s,p,t))]].map(([id,t,n,x])=>btn('mode:'+id,icon(id)+t+' <small>'+n+'</small>','verb '+(mode==id?'sel':''),x)).join(''))+
 interactions(s).map(a=>btn('do:'+a.id,icon('mark')+mapWords(a.t)+(intercept(s,p)&&!/^递[0-3]$|^dive/.test(a.id)?' ⚠ 阻截 2 伤':'')+' <small>'+a.cost+' 点</small>','verb job',a.cost>s.ap)).join('')+
 (s.basic||s.k==1&&has(s,'名')?btn('settle','收下基本胜利','verb job'):'')+'</div>'+
 '<div id="endbar">'+btn('undo',icon('undo')+'撤回','mini',!undo.length)+btn('end','结束行动','mainbtn')+'</div>'
 }else u='<div class="startnote">'+(s.phase=='enemy'?'敌方行动 · '+INTENTS[s.intent]:s.result?'航行结束':'潮水变化')+'</div>';
 $('panel').innerHTML=m+u;
}
function tideAbilityPanel(g,h){
 const route=tidePassages[g.k],stage=g.curseStage||0;
 let parts=[];
 if(stage>=1)parts.push(h.softSpent?'软甲 · 本场已抵伤':btn('softHold',h.softHeld?'软甲已保留 · 恢复自动抵伤':'软甲待用 · 暂缓自动抵伤','mini'));
 if(hasWaterCombat(g,h))parts.push('水下战斗 · 进入水域困难格可继续移动或赶路。');
 if(route&&breathingLevel(g,h)>=2){
  let line='水道 '+route.banks.join(' ↔ ')+' · 在入口花 1 精力潜行。';
  if(route.banks.includes(h.c)){
   const far=route.banks.find(c=>c!==h.c),blocking=at(g,far);
   if(blocking)line+=' '+far+' 由'+blocking.name+'占据，出口空出后才能穿行。'
  }
  if(route.deep&&breathingLevel(g,h)>=3)line+='可停在 '+route.deep+' 船底，从下方开舱，避开甲板守敌。';
  parts.push(line)
 }
 return parts.length?'<div class="tip">'+parts.join('　')+'</div>':''
}
const XY=(c)=>[75+100*cache[c][0],83.5+100*cache[c][1]];
function hex(x,y,r=57.735){return Array.from({length:6},(_,i)=>{let a=(30+60*i)*Math.PI/180;return (x+r*Math.cos(a)).toFixed(2)+','+(y+r*Math.sin(a)).toFixed(2)}).join(' ')}
function water(){
 let seam=['10% 0%'],a='';
 for(let j=0;j<9;j++){
  let y=148.5+(j-4)*16*Math.sqrt(3),k=j%2,x=21-16*k;
  for(let u of [-1,1])seam.push(x/2.1+'% '+(y+u*16/Math.sqrt(3))/2.97+'%');
  for(let i=0;i<5+k;i++){
   let z=x+16+32*i;
   a+='<polygon points="'+hex(z,y,32/Math.sqrt(3))+'" fill="none" stroke="#d2f8e276" stroke-width=".32"/><text x="'+z+'" y="'+(y-10)+'" fill="#e4ecce" font-size="3.6" text-anchor="middle">'+('HIJKLM'[i])+(j+1)+'</text>'
  }
 }
 return '<div class="ocean" style="clip-path:polygon('+seam.join(',')+',10% 100%,100% 100%,100% 0%)"><svg viewBox="0 0 210 297">'+a+'</svg></div>'
}
function rock(x,y){return '<g transform="translate('+x+' '+y+')" stroke="#2b3432" stroke-width="1.6"><path d="M-41 17L-35 -3L-23 -25L-4 -33L17 -24L35 -5L38 19L11 31L-20 29Z" fill="#626253"/><path fill="#c1ad82" d="M-23 -25L-4 -33L17 -24L2 -5L-35 -3Z"/><path fill="#928369" d="M2 -5L17 -24L35 -5L25 10L6 17Z"/><path fill="#41443f" d="M-35 -3L2 -5L6 17L-20 29L-41 17Z"/><path fill="#888471" d="M-40 17L-27 4L-14 8L-9 26L-21 31Z M11 3L26 -4L41 12L36 25L15 30L6 16Z"/><path fill="#c2ba96" d="M11 3L26 -4L41 12L21 14Z"/></g>'}
function mapBoard(){
 const el=$('board'),b=s.b,p=actor(s),available=s.phase=='hero',mv=available?moves(s):{},f=fields[s.k],W=b?387:f.W,H=b?297:f.H;
 $('field').dataset.kind=f?.kind||'';
 $('field').querySelector('.fieldLabel')?.remove();
 if(!b){
  el.style.setProperty('--shape',W+'/'+H);el.style.setProperty('--fit',96*W/H+'cqh');el.style.setProperty('--piece',7100/W+'%');
  $('field').insertAdjacentHTML('beforeend','<div class="fieldLabel">'+f.name+' · '+f.cells.length+' 格 <button data-act="details">'+(mapDetails?'简图':'详图')+'</button><button data-act="landInfo">图例</button><button data-act="lens">'+($('field').dataset.zoom==='on'?'全景':'放大')+'</button></div>')
 }
 el.className=b?'flood':s.tower?'coast river':'coast';$('field').className=['spring','summer','autumn','winter','high'][s.k]||(s.k>=14?'siege':s.k===13?'summer':'autumn');
 let land='',text='',cells='',tokens='',objects={...s.obj};
 for(const [k,c] of Object.entries(s.items))objects[c]=k;
 if(s.k==18)for(const c of ['D1','C6','B2'])if(has(s,objects[c]))delete objects[c];
 if(s.k==8&&!s.items.搭单)objects[s.boat]=(objects[s.boat]||'')+'船';
 if(s.k==3)objects[s.boat]=objects[s.boat]?objects[s.boat]+'·舟':'粮舟';
 for(const c of s.ghosts)objects[c]='溺影';
 if(b){if(s.white)delete objects.A5;if(s.out){delete objects.D3;delete objects.D7}}
 limitMarks(s,objects);
 const passage=tidePassages[s.k];
 const waterShown=passage?.deep&&(s.curseStage>=2||s.crew.some(h=>h.hid===9));
 const visibleCells=waterShown?[...new Set([...fieldCells(s),passage.deep])]:fieldCells(s);
 for(const c of visibleCells){
  if(b&&loss(c)<=s.tide)continue;
  let [a,d]=XY(c),x=b?22+cache[c][0]*32:a,y=b?148.5+(+c[1]-5)*16*Math.sqrt(3):d,t=at(s,c),o=objects[c],wall=wallList(s).includes(c),hot=available&&mode=='attack'&&t?.enemy&&canHit(s,p,t,c,selectedStrike);
  if(!b)land+=s.tower?riverTile(s,c,x,y):groundArt(s,c,x,y);
  const bright=available&&(mode=='move'&&mv[c]||mode=='guard'&&canCover(s,p,t));
  const point=marker(s,c,o);o=point?.text;
  let cls=wall?'blocked':hot?'danger':t&&p===t&&available?'current':bright?'allowed':'';
  let title=c+(wall?' · '+stoneName(s,c):o?' · '+point.title:'')+(t?' · '+t.name+' '+t.hp+' 血 / '+t.g+' 护':mv[c]?' · 移动 '+mv[c].cost+' 点':'');
  const hazard=s.traps.includes(c)?'伏':s.danger===c?'污水':soul(s,c)?'游魂'+(soul(s,c)>1?'×'+soul(s,c):''):waterDifficulty(s,c)?'涉水':s.mud.includes(c)?s.k===17?'壕':'泥':'';
  if(t?.enemy)title+=' · '+rankOf(t.type)+'敌群 · 威力 '+t.atk+' · 命中 '+t.ac+'+';
  if(t?.soaked)title+=' · 落水，首次行动减 2 精力';
  const waterLabel=passage?.deep===c?'水下船底':passage?.banks.includes(c)?'水道口':'';
  if(waterLabel)title+=' · '+waterLabel;
  const shoreLabel=s.k===48&&s.redTideRevision===2?({D1:'北泥脊',D6:'南跳板'})[c]:null;
  if(shoreLabel)title+=' · '+shoreLabel;
  if(waterDifficulty(s,c))title+=' · 水域困难地形（'+(hasWaterCombat(s,p)?'水下战斗生效，可连续移动':'进入即停，第二道红线起可正常移动')+'）';
  if(hazard)title+=' · '+hazard;
  cells+='<polygon role="button" tabindex="0" aria-label="'+title+'" class="hex '+cls+(hazard?' hazard':'')+'" data-cell="'+c+'" points="'+hex(x,y,b?32/Math.sqrt(3):57.735)+'"><title>'+title+'</title></polygon>';
  const red=b&&loss(c)==s.tide+1&&s.round<4;
  text+='<g transform="translate('+x+' '+y+') scale('+(b?.32:1)+')">'+(red?'<polygon points="'+hex(0,0,54)+'" stroke="#ff9c79" fill="#c7502329" stroke-width="3" stroke-dasharray="6 4"/>':'')+
  (!t?'<text text-anchor="middle" y="-32" class="coord">'+c+'</text>':'');
  if(wall)text+=obstacle(s,c);
  else if(!t&&o){
   text+=point.icon+'<text text-anchor="middle" y="37" class="pt pointLabel" style="fill:'+point.clr+'">'+o+'</text>'
  }else if(!t&&bright)text+='<circle r="5" fill="#caffedba"/>';

  if(shoreLabel)text+='<text x="0" y="24" class="shoreCrossing">'+shoreLabel+'</text>';
  if(waterLabel)text+='<text x="0" y="22" text-anchor="middle" style="fill:#abfff2;paint-order:stroke;stroke:#173e49;stroke-width:4px;font-size:16px">'+waterLabel+'</text>';
  if(hazard)text+='<text x="-47" y="-19" class="terrainTag">'+hazard+'</text>';
  text+='</g>';
  if(s.tower&&t?.type==='鳄'){
   const part=allCells(t).indexOf(c),label=part===0?'鳄首':part===2?'背楼':part===4?'鳄尾':'';
   if(label)text+='<text class="riverMark" text-anchor="middle" x="'+x+'" y="'+(y+34)+'">'+label+'</text>';
   continue
  }
  if(t&&t.c!==c){
   tokens+='<div class="token tail" style="left:'+x/W*100+'%;top:'+y/H*100+'%">'+(t.type==='虎'?'虎尾':t.tail[0]===c?'鳄身':'鳄尾')+'</div>';continue
  }
  if(t){
   tokens+='<div class="token '+(t.soaked?'adrift ':'')+(t.enemy?'enemy ':'')+(p===t&&available?'active ':'')+(t.hp?'':'down ')+(b?'flooder':'')+'" data-id="'+t.id+'" style="left:'+x/W*100+'%;top:'+y/H*100+'%;'+(t.enemy?foeStyle(t.type):'')+'" '+(t.enemy?'data-kind="'+t.type+'" data-next="'+(s.phase==="enemy"&&s.fighting[0]===t.id)+'"':'')+'>'+unitPortrait(t)+'<span class="who">'+(t.enemy?t.type:t.name[0]=='沈'?t.name.slice(-1):t.name[0])+'</span>'+
   (!b?'<div class="hpbar"><b style="width:'+t.hp/t.max*100+'%"></b></div>':'')+'<div class="badges">'+(t.enemy?(hot?'<b>'+aim(s,p,t,c,selectedStrike).ac+'+</b>':'<b>'+t.hp+'</b>'):'')+(!t.enemy&&sighted(s,t)?'<b class="spotted">被盯上</b>':'')+(t.soaked?'<b class="wetBadge">落水</b>':'')+(t.g?'<b>护'+t.g+'</b>':'')+(t.off?'<b>失衡</b>':'')+(t.cargo?'<b class="item">'+mapWords(t.cargo)+'</b>':'')+'</div>'+(o?'<div class="badgeText">'+o+'</div>':'')+'</div>'
  }
 }
 const old=el.querySelector('.ocean'),prev=old?.style.left;
 const prior=el.querySelector('.tidePage')?.style.left;
 el.innerHTML=(s.tower?riverPage(s,W):'')+'<svg class="map" viewBox="0 0 '+W+' '+H+'">'+land+cells+text+'<g id="path"></g></svg>'+tokens+(b?water():'');
 if(s.tower&&prior){const page=el.querySelector('.tidePage'),dest=page.style.left;if(prior!==dest){page.style.left=prior;page.getBoundingClientRect();page.style.left=dest}}
 if(b){let a=el.querySelector('.ocean');if(quick)a.style.transitionDuration='.38s';if(prev){a.style.left=prev;a.getBoundingClientRect()}a.style.left=(177-32*s.tide)/3.87+'%'}
}
function render(){
 if(!s)return;
 if(s.phase==='court'){$('gamehead').innerHTML=btn('home',icon('map')+' 航图','back')+'<h2>'+label(s.k)+'　开港听证</h2>';court();return}
 let phase={relay:'接应时机',hero:s.b?'船员行动':'我方行动',enemy:'敌方行动',plan:'查看行动牌',result:'结算',end:'轮末'}[s.phase];
 $('gamehead').innerHTML=btn('home',icon('map')+' 航图','back')+'<div class="divider"></div><h2>'+label(s.k)+'　'+CASES[s.k].title+'</h2><div class="turn"><span>第 <i>'+s.round+'</i> / '+CASES[s.k].turns+' 轮</span><span class="tide '+(s.phase=='enemy'?'alert':'')+'">'+phase+(s.k&&!s.b&&s.phase!='plan'&&!s.result?' · '+INTENTS[s.intent]:'')+'</span></div>';
 panel();mapBoard()
}
function showLog(){
 popup('航行记录','<div class="logs">'+s.log.map(v=>'<p><b>第'+v.r+'轮</b>'+v.t+'</p>').join('')+'</div>'+btn('close','回到战场','mainbtn'))
}
function info(t){
 if(t.enemy){enemyInfo(t);return}
 const bio=traitText(t.hid,s.level);
 popup(t.name+(t.role?' · '+t.role:''),'<div class="flex">'+face(t.pic)+'<div class="stack"><b>'+t.c+'　'+(t.hp?'血 '+t.hp+' / '+t.max:'倒地')+'　护 '+t.g+'</b><span>攻 '+t.atk+'　防 '+t.def+'　距离 '+t.r+'</span></div></div><p class="paper">'+(s.b?'按翻牌顺序行动。紧邻溺影或落水后下一轮少 1 点。':t.enemy?'按本轮意图自动行动。红色血条清空时退场。':bio)+'</p><p>'+bagText(t)+'</p>'+btn('close','返回战场','mainbtn wide'))
}
function dice(v,dc){
 return '<div class="pool">'+(v.length?v.map(n=>'<span class="ten '+(n>=dc?'hit':'')+'">'+n+'</span>').join(''):'没有防御骰')+'</div>'
}
async function showEffect(html,ms=900){
 const n=gen,el=$('effect');el.hidden=false;el.innerHTML=html;await pause(ms);if(n==gen)el.hidden=true
}
async function showDice(d){
 if(!d)return;
 [0,95,160].forEach(dt=>setTimeout(()=>audio(260+Math.random()*170,.09,'triangle',.11),dt));
 let fixed=d.defend?'固定威力 '+d.power:'命中要求 '+d.dc+'+';
 await showEffect('<div class="dicebox"><h2>'+d.a+' → '+d.b+'</h2><div class="formula">'+fixed+'　·　'+(d.defend?'防御 6+':'攻击')+'　'+d.rolls.length+'D10</div>'+dice(d.rolls,d.dc)+'<div class="outcome">'+d.detail+(d.defend?'抵消 ':'命中 ')+d.success+'　'+(d.absorb?'护抵 '+d.absorb+'　':'')+(d.damage?d.b+' 失去 '+d.damage+' 血':'未造成伤害')+'</div></div>',1600)
}
function saveVictory(){
 const l=CASES[s.k],v=s.result;let score=0;
 if(v.win){
  score=1+Number(!s.crew.some(h=>h.fell||h.everWet))+Number(s.b?s.done.length==2&&s.out=='放归':s.k==1?bookDone(s)&&landDone(s):s.round<l.turns);
  store.wins??={};store.wins[s.k]=Math.max(store.wins[s.k]||0,score);
 }
 stampResults(s,book);return score
}
function victory(){
 const l=CASES[s.k],v=s.result,score=saveVictory();
 sync();chord(v.win);
 const options=ROUTE[s.k],proceed=v.win||freeMode&&s.k===17;
 let ep=s.k===17&&!v.win&&!freeMode?'主祭遁入雾里。城门还没有打开，整队后再试一次。':s.k===17&&!v.win?'主祭遁入雾里，守军已把施粥簿当作从乱名册。现在去救人。':v.win?l.win:l.lose;
 popup(v.win?'过关 · '+v.why:'未竟 · '+v.why,'<div class="eyebrow">'+label(s.k)+'　'+l.title+(s.k==12?'':'　·　第 '+v.round+' 轮')+(score?'　'+('◆'.repeat(score)+'◇'.repeat(3-score)):'')+'</div><div class="story">'+ep+'</div>'+afterBattle()+'<p class="reward">'+(v.income?'钱匣 +'+money(v.income*100)+'　':'')+(v.up?'全队升至 Lv.'+v.level+'　':v.level?'全队 Lv.'+v.level+'　':'')+v.gifts.join(' · ')+'</p><div class="flex">'+btn('home','返回航图')+btn('start','再试一次')+'</div>'+(proceed?options.map((k,j)=>btn(options.length>1?'advance:'+k:'next',(options.length>1?'二选一 · ':k===18?'后日谈 · ':'下一关 · ')+label(k)+'　'+CASES[k].title,'mainbtn wide')).join(''):''),false)
}
async function drive(){
 const n=gen;locked=true;undo=[];mode='move';
 while(n==gen){
  if(s.prompts?.length&&typeof trainingResponse==='function'){
   await trainingResponse();if(n!==gen)return;
   if(s.phase==='hero'&&s.ap===0)next(s)
  }
  render();sync();
  if(s.phase=='result'){locked=false;victory();return}
  if(s.phase=='relay'||s.phase=='hero'||s.phase=='plan'){locked=false;$('panel').scrollTop=0;return}
  if(s.phase=='enemy'){
   if(!s.fighting.length){next(s);continue}
   if(s.reserve&&s.foes.some(e=>e.id===s.fighting[0]&&e.hp))await showEffect(groupMessage(s),600);
   if(gen!=n)return;
   const {e,from,roll}=enemyStep(s);render();sync();audio(168,.16);
   if(e&&from!==e.c){
    const chip=$('board').querySelector('[data-id="'+e.id+'"]'),unit=$('board').clientWidth*100/(fields[s.k]?.W||800);
    if(chip&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
     chip.animate([{translate:(cache[from][0]-cache[e.c][0])*unit+'px '+(cache[from][1]-cache[e.c][1])*unit+'px'},{translate:'0px 0px'}],{duration:quick?80:265,easing:'ease-out'});
     await pause(280);if(n!==gen)return
    }
   }
   if(roll)await showDice(roll);else await pause(430)
  }else if(s.phase=='end'){
   const b=s.b,last=s.round;if(b&&last<=3)await showEffect('<div class="startnote">涨潮 · 第'+fmt(last-1)+'潮</div>',650);
   if(n!=gen)return;
   endRound(s);render();sync();
   if(s.tower)await pause(900);
   if(b&&last<=3&&!s.result)await new Promise(r=>setTimeout(r,quick?410:1520));
   if(n!=gen)return;
   if(!s.result)await showEffect('<div class="startnote">第 '+fmt(s.round-1)+' 轮　'+'　洗牌翻开'+'</div>',740)
  }
 }
}
async function perform(kind,arg,claw){
 if(locked||!s||s.phase!='hero')return;
 if(kind==='attack'&&claw==null&&canChange(s,actor(s),at(s,arg))&&canHit(s,actor(s),at(s,arg),arg,selectedStrike)){clawPicker(arg);return}
 const old=structuredClone(s),n=gen,p=actor(s),before=p.c;
 const status=kind=='do'?interact(s,arg):action(s,kind==='attack'?'attack@'+selectedStrike:kind,arg,claw);
 if(!status){toast('此处无法执行，选择亮起的格子。');return}
 locked=true;mode='move';if(kind=='attack')undo=[];else undo.push(old);
 render();sync();
 if(kind=='attack'){$('toast').hidden=true;await showDice(status)}
 else if(kind=='move'){
  audio(314,.14);const piece=$('board').querySelector('[data-id="'+p.id+'"]'),w=$('board').clientWidth/(s.b?387:fields[s.k].W)*(s.b?32:100);
  if(piece&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let path=[before,...moves(old)[arg].path];piece.animate(path.map(c=>({translate:(cache[c][0]-cache[arg][0])*w+'px '+(cache[c][1]-cache[arg][1])*w+'px'})),{duration:quick?90:300,easing:'ease-out'})}await pause(310)
 }else{audio(657,.35);if(!s.result)toast(s.log[0].t)}
 if(n===gen&&s.prompts?.length&&typeof trainingResponse==='function')await trainingResponse();
 if(n!=gen)return;locked=false;
 if(s.result||s.ap==0){if(!s.result)next(s);drive()}else render()
}
function selectCell(c){
 if(!s||locked)return;
 let t=at(s,c);
 if(s.phase=='plan'){if(t)info(t);return}
 if(s.phase!='hero')return;
 if(mode!='move'){perform(mode,c);return}
 if(t){
  if(t.enemy&&canHit(s,actor(s),t,c)){strikeMenu(c);return}
  if(!s.cards&&s.b&&s.wait.includes(t.id)&&!s.committed&&s.ap==s.startAP){command('unit:'+t.id);return}
  info(t);return
 }
 if(moves(s)[c])perform('move',c);
 else if(wallList(s).includes(c))toast(stoneName(s,c)+'挡路，也阻挡视线。');
 else if(s.ghosts.includes(c))toast('走到旁边，再花 1 点叫魂。');
 else toast(s.b&&actor(s).cargo?'带棚每次只能走一步。':'暂时走不到这里，先走青色格。')
}
function setBank(on){
 $('field').dataset.zoom=on?'on':'off';
 $('bank').textContent=on?'查看全景':'放大岸边';
 $('bank').setAttribute('aria-pressed',String(on))
}
function command(key){
 const [act,arg]=key.split(':'),i=+arg;
 if(!locked&&returnCommand(act,arg))return;
 if(!locked&&crewCommand(act,arg))return;
 if(act==='slots'){saveRoom();return}
 if(act==='slotConfirm'){commitSlot();return}
 if(['writeSlot','eraseSlot','readSlot','resetRun'].includes(act)){slotPrompt(act,i);return}
 if(act==='details'&&s&&fields[s.k]){mapDetails=!mapDetails;mapBoard();return}
 if(act==='lens'&&s&&fields[s.k]){setBank($('field').dataset.zoom!=='on');mapBoard();return}
 if(act==='landInfo'&&s&&fields[s.k]){const f=fields[s.k];popup(f.name,'<p class="paper">'+f.tip+'</p>'+mapKey(s)+'<p>障碍挡路并遮挡视线。泥地和壕沟会让人停步。详图会显示原名和已完成的地点。</p>'+btn('close','返回战场','mainbtn wide'));return}
 if(act=='bank'&&s?.b){setBank($('field').dataset.zoom!=='on');return}
 if(act=='sound'){sound=!sound;store.sound=sound;save();audio(566,.32);tools();return}
 if(act=='fullscreen'){try{let req=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();req.catch(()=>toast('请用浏览器全屏功能'))}catch{toast('请用浏览器全屏功能')}return}
 if(act=='quick'){quick=!quick;store.quick=quick;save();tools();toast(quick?'快速演出已开启':'已恢复正常速度');return}
 if(act=='home'){menu();return}
 if(act=='close'){closePop();return}
 if(locked)return;
 audio(436,.095);
 if(dockCommand(act,arg)||partyCommand(act,arg)||extraCommand(act,arg))return;
 if(act=='rules'){rules();return}
 if(act=='cast'){castBook();return}
 if(act=='case'){store.folio='main';book.openedMap=true;sel=i;mapSelect();store.level=i;save();readScene(i);return}
 if(act=='restart'){popup('重新挑战','<p class="paper">本关当前进度会被替换，已获得的通关印记保留。</p><div class="actions">'+btn('close','取消')+btn('start','重新开始','mainbtn')+'</div>');return}
 if(act=='next'){goOn(ROUTE[sel][0]);return}
 if(act=='start'||act=='resume'){readScene(sel,sideKey(sel)?'ledger':'map',act==='start');return}
 if(!s)return;
 if(act=='log'){showLog();return}
 if(act=='plan'&&s.phase=='plan'){plan(s);sync();if(s.intent)toast(INTENTS[s.intent]+' · '+intentLine(s));drive();return}
 if(s.phase!='hero')return;
 if(act=='unit'){
  if(!s.cards&&s.b&&s.wait.includes(i)&&!s.committed&&s.ap==s.startAP){chooseCrew(s,i);render();sync()}
  else info(s.crew[i]);return
 }
 if(act==='weapon'&&!s.b){
  const id=arg[0],c=arg.slice(1),h=actor(s);
  if(!methods(h).includes(id)||s.ap<attacks[id][0])return;
  selectedStrike=id;closePop();
  if(c)perform('attack',c);else{mode='attack';render()}
  return
 }
 if(act==='mode'&&arg==='attack'&&!s.b){strikeMenu();return}
 if(act=='mode'){if(!['move','attack','guard'].includes(arg))return;if(arg==='guard'&&!hasShield(actor(s)))return;mode=arg;render();return}
 if(act=='do'){perform('do',arg);return}
 if(act==='softHold'&&!locked&&s?.phase==='hero'&&s.curseStage>=1&&!actor(s).softSpent){
  const p=actor(s);p.softHeld=!p.softHeld;sync();render();return
 }
 if(act=='undo'&&undo.length){s=undo.pop();mode='move';render();sync();return}
 if(act=='end'){next(s);drive();return}
 if(act=='settle'&&(s.basic||has(s,'名'))){finish(s,true,(s.basic||'抄得人名')+' · 基本胜');drive()}
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-act]'),cell=e.target.closest('[data-cell]');
 if(button&&!button.disabled)command(button.dataset.act);
 else if(cell)selectCell(cell.dataset.cell);
 else if(e.target==$('pop')&&$('pop').dataset.close=='1')closePop()
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('pop').hidden){if($('pop').dataset.close=='1')closePop()}else if(s&&!locked){mode='move';render()}return}
 if(!$('pop').hidden||locked||e.repeat)return;
 if(e.key==='Enter'&&e.target.dataset.cell)selectCell(e.target.dataset.cell);
 if(e.key==' '&&s?.phase=='hero'&&e.target.tagName!='BUTTON'){e.preventDefault();command('end')}
 if(!s&&store.folio==='main'&&/^[1-6]$/.test(e.key)){let k=YEARS[yearOf(sel)][+e.key-1];if(k!==undefined)command('case:'+k)}
});
$('board').addEventListener('pointerover',e=>{
 let c=e.target.dataset.cell,path=$('path');
 if(!path||!s||s.phase!='hero'||locked||mode!='move')return;
 path.innerHTML='';
 if(!c)return;
 let option=moves(s)[c],p=actor(s);
 if(!option)return;
 let get=c=>s.b?[22+cache[c][0]*32,148.5+(+c[1]-5)*16*Math.sqrt(3)]:XY(c);
 path.innerHTML='<polyline class="guide" points="'+[p.c,...option.path].map(a=>get(a).join(',')).join(' ')+'" style="stroke-width:'+(s.b?1:3)+'"/>';
});
$('board').addEventListener('pointerleave',()=>{if($('path'))$('path').innerHTML=''});
$('dust').innerHTML=Array.from({length:49},()=>'<i style="left:'+Math.random()*100+'%;top:'+(25+Math.random()*80)+'%;animation-delay:-'+Math.random()*11+'s;animation-duration:'+(6+Math.random()*9)+'s"></i>').join('');
window.addEventListener('resize',()=>{if(!s)mapSelect()});

