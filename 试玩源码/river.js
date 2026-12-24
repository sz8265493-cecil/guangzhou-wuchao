// 保留角色编号，旧存档的先后顺序、装备、技能与分支不变。
// 第十八关。鳄首格决定胜负。到达 C5 前，头、背、尾共用一条血量。
const riverPath=['H5','G5','F5','E5','D5','C5'];
const tides=[[],['蛙'],['蟆'],['蛙','蛙'],['教','蟆'],['蛙','蛙','教']];
const tideBoss=g=>g.foes.find(e=>e.type==='鳄');
const bodyAt=head=>Array.from({length:5},(_,i)=>String.fromCharCode(head.charCodeAt(0)+i)+'5');
const tideGuard=g=>Math.min(3,g.foes.filter(x=>x.spawned&&x.hp).length);
const oldShore=fields[13],oldFlood=CASES[13];
const tideField={kind:'闸',name:'西岸闸口 · 江上浮楼',cells:lands[0].slice(),W:1300,H:860,
 block:['C2','C8','F3','F7'],soft:['E2','E8','G4','G6'],deploy:[],
 tip:'左页是守闸的石岸，右页是登楼鳄。每轮末鳄首左移一格，碰到 C5 城闸就输。挡路会被撞开，损失 2 血，可用护抵挡。'};
const tideCase={...oldFlood,title:'大汛 · 登楼鳄',time:'第三年 · 冬 · 年终首领',place:'西水闸',turns:5,start:'D4 C6 C4 D6',
 walls:[],mud:[],items:{},souls:[],en:'H5鳄',obj:{C5:'城闸'},
 story:'第一只蛙人从楼檐跳进水里。守闸人把最后一根横木扛上肩，扭头喊道：「它若撞上这道闸，后头三条街都要灌水！」',
 sub:'守住 C5 城闸。击退从右页逼近的登楼鳄，留意背楼跳下的援兵。',
 guide:['鳄首从 H5 出发，每轮末向左移一格。第五轮末抵达 C5 时失守。提前把血量打到 0 就获胜，无须清场。','鳄首至鳄尾五格共用血量，任选射程内的一格攻击。每轮鳄首攻击相邻的一人。挡在前面会被撞开并受 2 伤，可用护抵挡。','三至四人出战时，每轮从背楼召来 1、1、2、2、3 名援兵。一至二人时每轮一名。击退一名扯断一根系绳，巨鳄失 1 血。每个活着的援兵使攻击巨鳄的命中要求提高 1，最高提高 3。先击退援兵更容易命中。'],
 win:'闸木没有断。巨鳄伏入江底，背楼散了架。一只踩得发亮的铜镫顺着石阶滚了下来。',lose:'浮楼压上闸顶。闸后的船被卷进长街，堤上的人只来得及喊出半声。'};
function setRiverMap(legacy=false){
 fields[13]=legacy?oldShore:tideField;CASES[13]=legacy?oldFlood:tideCase
}
setRiverMap();
CASES[4].title='大汛吞岸 · 救援';
oldFlood.time=tideCase.time;
BEST.鳄=[...BEST.鳄];BEST.鳄[0]='登楼鳄';BEST.鳄[3]=32;BEST.鳄[5]=6;BEST.鳄[6]=1;
BEST.鳄[9]='每轮末向城闸前进一格。鳄首攻击邻格，五格共用血量。每名援兵使攻击它的命中要求提高 1，最多提高 3。';
const riverSetup=setupScene,riverNpc=npc,riverStart=roundStart,riverEnd=sceneEnd;
const riverActions=sceneActions,riverCheck=checkScene,riverStep=enemyStep;
const riverNew=newGame,riverUpgrade=upgradeSave,riverHarm=harm;
newGame=function(k,...args){
 if(k===13)setRiverMap();
 return riverNew(k,...args)
};
upgradeSave=function(g){
 if(g.k===13)setRiverMap(!g.tower);
 for(const h of g.crew)if(h.hid===8)h.name=ROSTER[8][0];
 for(const entry of g.log||[])entry.t=entry.t.replaceAll('韩震江',ROSTER[8][0]);
 if(g.k!==18)delete g.people;
 return riverUpgrade(g)
};
setupScene=function(g){
 riverSetup(g);
 if(g.k!==18)delete g.people;
 if(g.k===13)g.tower={step:0,wave:0};
};
npc=function(g,i,code){
 const e=riverNpc(g,i,code);
 if(g.tower&&e.type==='鳄'){
  e.tail=bodyAt(e.c).slice(1);
  e.hp=e.max=[0,9,21,36,49][g.crew.length];
  e.atk=g.crew.length<3?2:3
 }
 return e
};
const refreshGuard=g=>{const boss=tideBoss(g);boss.ac=BEST.鳄[5]+tideGuard(g)};
function tideWave(g,r){
 const wave=tides[r]||[];
 return g.crew.length<3?wave.slice(0,1):wave
}
roundStart=function(g){
 if(!g.tower)return riverStart(g);
 const r=g.round;if(g.tower.wave===r)return;
 g.tower.wave=r;g.spoken=[];
 const boss=tideBoss(g),wave=tideWave(g,r);
 for(const [i,type] of wave.entries()){
  const anchor=boss.tail[Math.floor(i/2)][0]+((i+r)%2?'4':'6');
  const n=g.foes.length;reinforce(g,anchor,type);
  if(g.foes[n])g.foes[n].spawned=r
 }
 refreshGuard(g);
 log(g,'第 '+r+' 轮 · 背楼跃下 '+wave.length+' 名援兵，鳄首在 '+boss.c)
};
sceneActions=function(g,add){if(!g.tower)return riverActions(g,add)};
enemyStep=function(g){
 const e=g.foes.find(x=>x.id===g.fighting[0]);
 if(!g.tower||e?.type!=='鳄')return riverStep(g);
 g.fighting.shift();
 if(!e.hp)return {};
 const target=g.crew.filter(p=>p.hp&&dist(e.c,p.c)===1).sort((a,b)=>a.hp-b.hp)[0];
 if(!target)log(g,'鳄首前方无人，轮末继续逼近城闸');
 return {e,from:e.c,roll:target?attack(g,e,target):undefined}
};
harm=function(g,p,n,flat=false){
 const wasAlive=p.hp>0,hit=riverHarm(g,p,n,flat);
 if(g.tower&&wasAlive&&!p.hp&&p.enemy){
  if(p.spawned){
   const boss=tideBoss(g);refreshGuard(g);
   if(boss.hp){log(g,'背楼系绳扯断 · 巨鳄失 1 血，攻击它需 '+boss.ac+'+');harm(g,boss,1,true)}
  }
  if(p.type==='鳄')checkScene(g)
 }
 return hit
};
checkScene=function(g){
 if(!g.tower)return riverCheck(g);
 if(tideBoss(g).hp===0){
  g.out='击退';if(!g.result)finish(g,true,'守住城闸 · 击退登楼鳄'+(g.round<5?' · 全胜':''))
 }
};
sceneEnd=function(g){
 if(!g.tower)return riverEnd(g);
 if(g.result)return;
 const boss=tideBoss(g),next=riverPath[++g.tower.step],hit=at(g,next);
 if(hit){
  const free=fieldCells(g).filter(c=>ground(g,c)&&!at(g,c)&&!bodyAt(next).includes(c));
  free.sort((a,b)=>dist(next,a)-dist(next,b)||Number(a[1]==='5')-Number(b[1]==='5')||a.localeCompare(b));
  hit.c=free[0];log(g,hit.name+' 被撞至 '+hit.c);
  if(hit.hp)physicalHarm(g,hit,2)
 }
 boss.c=next;boss.tail=bodyAt(next).slice(1);
 log(g,'右页推进 · 鳄首到达 '+next);
 if(next===riverPath.at(-1))finish(g,false,'鳄首抵达 C5 · 城闸失守')
};
// 只有借声、阴街、倒城和主祭战保留游魂。移除与当下目标无关的起始魂标。
CASES[14].souls=[];
CASES[15].souls=['E2','F5'];
CASES[17].souls=['D3'];
delete CASES[17].obj.G3;
