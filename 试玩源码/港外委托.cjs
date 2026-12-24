'use strict';
const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const {curseIds,CASES,redTideCases,fields,cache,BEST,label,tidePassages,waterDifficulty}=new Function(require('./test/current.cjs')+
 '\nreturn {curseIds,CASES,redTideCases,fields,cache,BEST,label,tidePassages,waterDifficulty}')();

function placement(k){
 const level=CASES[k],field=fields[k],places={};
 for(const c of level.start.split(' '))places[c]='出战';
 for(const c of level.en.split(' '))places[c.slice(0,2)]=BEST[c[2]][0];
 Object.assign(places,level.obj);
 for(const [name,c] of Object.entries(level.items))places[c]=name;
 if(tidePassages[k])for(const c of tidePassages[k].banks)places[c]=(places[c]?places[c]+'／':'')+'水口';
 for(const c of [...Object.keys(places),...level.walls,...level.mud]){
  if(!field.cells.includes(c))throw Error(level.title+' 的 '+c+' 在地图外');
 }
 const tiles=field.cells.map(c=>{
  const [x,y]=cache[c],what=places[c]||(level.walls.includes(c)?(k===48?'断栈':'障碍'):waterDifficulty({k,mud:level.mud},c)?'涉水':level.mud.includes(c)?'泥滩':'');
  const fill=level.walls.includes(c)?'#ccbaa3':level.mud.includes(c)?'#e8debe':level.en.split(' ').some(v=>v.startsWith(c))?'#f1cac0':what?'#bddcd1':'#faf6ec';
  return '<g transform="translate('+(x*62+36)+' '+(y*62+38)+')"><path d="M0 -35.8 31 -17.9 31 17.9 0 35.8 -31 17.9 -31 -17.9Z" fill="'+fill+'" stroke="#887e66"/><text y="'+(what?-3:4)+'">'+c+'</text><text y="13" font-size="9">'+what+'</text></g>'
 });
 return '<svg role="img" aria-label="布置示意，格内标有坐标、地形与人物" viewBox="0 0 '+(Math.max(...field.cells.map(c=>cache[c][0]))*62+72)+' '+(Math.max(...field.cells.map(c=>cache[c][1]))*62+77)+'">'+tiles.join('')+'</svg>'
}
const rewards=[
 '每位船员每场一次，护与防御结算后若仍将承受物理伤害，可少受 1 点。不占装备栏。纸上用一枚标记记已用，网页默认在首次符合条件时使用，可在角色行动时保留。',
 '获得水下战斗天赋。标有「涉水」的困难格按普通地形移动或赶路；其余船员进入该格便结束本次移动。干泥、壕沟和游魂仍会截步。在标有水口的关卡，还可花 1 精力穿至另一空水口换气。阿绡的天生潜水另行结算。',
 '异化稳定。保留软甲和闭气穿行；在标有深水办事点的关卡，可下潜停留，再从水下办事。第四年《船底的活口》可以从船底拔栓，也可沿原来的甲板路线救人。阿绡原有的鳃仍在。'
];
const pages=curseIds.map((k,i)=>{
 const l=CASES[k];
 return '<article id="c'+k+'"><header>广州无潮　／　港外委托　·　'+label(k)+'</header><h1>'+l.title+'</h1><p class="by">'+l.place+'　·　'+l.turns+' 轮　·　'+(i?'接上回委托':'序章「沉船夜」胜利后可接')+'</p><p>'+redTideCases[i][8]+'</p><p>'+l.story+'</p>'+placement(k)+'<h2>上桌</h2><p>'+l.guide[0]+' 目标格有敌时须先清场。第 '+l.turns+' 轮结束时未完成或全队倒地，本场失败；可重新出航。</p><details><summary>胜利后翻读</summary><blockquote>'+l.win+'</blockquote><p><b>全队首胜记录 □</b>　'+rewards[i]+'</p></details></article>'
});
const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>广州无潮 · 港外委托剧本</title><style>*{box-sizing:border-box}body{margin:0;background:#eae1ce;color:#253934;font:17px/1.65 system-ui}main{max-width:820px;margin:auto;padding:1em}nav,article{background:#fffbef;border:1px solid #b1a68f;padding:clamp(16px,4vw,40px);margin-bottom:1em}h1,h2,header,summary{font-family:serif}h1{margin:.12em 0;font-size:2.3em}h2{font-size:1.2em;margin:.4em 0}p{margin:.45em 0}nav a{margin-right:1em;color:#19564c}header,.by{color:#785638}svg{width:100%;max-height:330px}svg text{text-anchor:middle}summary{cursor:pointer;color:#7e3728;font-weight:bold}blockquote{margin:.7em 0;padding-left:1em;border-left:3px solid #a44738}@page{size:A4;margin:14mm}@media print{body,main,article{background:white;padding:0;margin:0;border:0}nav{display:none}article{break-after:page}article:last-child{break-after:auto}svg{max-height:92mm}details::details-content{display:block;content-visibility:visible}summary{list-style:none}}</style><main><nav><b>港外委托 · 三场独立于五年主线的冒险</b><p>从第一关开始，沿用本队人物卡和常规行动。布置图按坐标摆件。每场首次胜利才勾选记录，全队共享，重玩、失败和换人均不增加红线。可以随时返回主线。</p>'+curseIds.map(k=>'<a href="#c'+k+'">'+CASES[k].title+'</a>').join('')+'</nav>'+pages.join('')+'</main></html>';
fs.writeFileSync(path.join(__dirname,'../港外委托-三关剧本.html'),html);
