// 一名船员一张，每个怪物兵种一张。牌序是战局的一部分，重绘和读取不消耗随机数。
const cardRules='每轮先让增援入场，再将站立的每名船员各一张、可行动的每种敌人各一张混洗，全部翻开。从第一张开始，连续抽到同一方也照常行动。船员自己分配精力，同种敌人从离船员最近的开始依次行动，同距先上后左。';
const cardTitle=(g,c)=>c.type?BEST[c.type][0]:g.crew[c.seat].name;
const readyFoes=(g,c)=>g.foes.filter(e=>e.hp&&e.type===c.type&&e.rest!==g.round&&c.ids.includes(e.id));
function groupOrder(g,c){
 const range=e=>Math.min(...g.crew.filter(h=>h.hp).map(h=>dist(h.c,e.c)));
 return readyFoes(g,c).sort((a,b)=>range(a)-range(b)||a.c[1]-b.c[1]||a.c.charCodeAt(0)-b.c.charCodeAt(0))
}
function syncCards(g){
 const rest=g.cards.slice(g.cursor);
 g.wait=rest.filter(c=>!c.type).map(c=>c.seat);
 g.reserve=rest.flatMap(c=>c.type?readyFoes(g,c).map(e=>e.id):[]);
 g.order=g.cards.filter(c=>!c.type).map(c=>c.seat)
}
function dealOrder(g){
 if(g.cards&&g.drawnRound===g.round)return;
 const cards=g.crew.filter(h=>h.hp).map(h=>({seat:h.id}));
 for(const e of g.foes){
  if(!e.hp||e.rest===g.round)continue;
  let card=cards.find(c=>c.type===e.type);
  if(!card){card={type:e.type,ids:[]};cards.push(card)}
  card.ids.push(e.id)
 }
 for(let i=cards.length-1;i>0;i--){const j=draw(i+1);[cards[j],cards[i]]=[cards[i],cards[j]]}
 if(g.k===29&&g.round===1)for(const h of g.crew)h.soaked=h.c[0]==='A';
 g.cards=cards;g.cursor=0;g.drawnRound=g.round;g.phase='plan';g.turn=-1;
 g.cardSpends??={};g.swap=null;g.choices=[];g.fighting=[];g.fast=[];g.ap=0;
 syncCards(g);
 if(g.b)g.intent=0;
 else if(g.k===0||tiger(g))g.intent=1;
 else if(g.k===30)g.intent=2;
 else{
  if(!g.deck.length)g.deck=INTENTS.slice(1,g.k===1?3:g.k===2?5:9).map((_,i)=>i+1);
  g.intent=g.deck.splice(draw(g.deck.length),1)[0];
  if(g.k===17)g.intent=({1:4,3:2,5:1})[g.round]||g.intent
 }
 log(g,'翻牌 · '+cards.map(c=>cardTitle(g,c)+(c.ids?.length>1?' ×'+c.ids.length:'')).join(' → '));
 if(g.intent)log(g,'敌方意图 · '+INTENTS[g.intent]+'　'+intentLine(g))
}
function shiftOptions(g){
 if(g.phase!=='plan'||!g.cards||g.swap)return [];
 const offers=[];
 g.cards.forEach(({seat},i)=>{
  const h=g.crew[seat];if(!h?.hp)return;
  const option=(key,delta,title)=>{
   const to=i+delta;
   if(g.cards[to]&&!g.cardSpends[key])offers.push({key,from:i,to,title,who:h.name,other:cardTitle(g,g.cards[to])})
  };
  if(h.kit.防==='篷')option('coat',-1,'油篷短褂 · 提前一位');
  if(h.hid===2&&isHunterStage(g.k)&&g.level>=3){
   if(!g.cardSpends.trail)option('trail',1,'猎径 · 等一位')
  }
 });
 return offers
}
function shiftOrder(g,key){
 if(g.phase!=='plan')return false;
 if(key==='undo'&&g.swap){
  const {from,to}=g.swap;[g.cards[from],g.cards[to]]=[g.cards[to],g.cards[from]];g.swap=null;syncCards(g);return true
 }
 const o=shiftOptions(g).find(x=>x.key===key);if(!o)return false;
 g.swap=o;[g.cards[o.from],g.cards[o.to]]=[g.cards[o.to],g.cards[o.from]];syncCards(g);return true
}
function stepCard(g){
 if(g.result||g.fighting.length)return;
 while(g.cursor<g.cards.length){
  if(typeof relayPause==="function"&&relayPause(g))return;
  const card=g.cards[g.cursor++];syncCards(g);
  if(card.type){
   g.fighting=groupOrder(g,card).map(e=>e.id);
   if(!g.fighting.length)continue;
   g.phase='enemy';g.turn=-1;log(g,'敌方牌 · '+cardTitle(g,card)+' ×'+g.fighting.length);return
  }
  const h=g.crew[card.seat];if(!h.hp)continue;
  g.phase='hero';g.turn=h.id;
  if(!h.fresh)h.g=0;h.fresh=false;
  g.startAP=g.ap=g.b?h.limit:maxAP(h.hid,g.level);
  if(h.soaked){h.soaked=false;g.ap=g.startAP=Math.max(1,g.ap-2);log(g,h.name+' 从水中爬起，花去 2 精力')}
  g.moved=g.committed=h.drug=h.hunted=h.human=h.follow=h.pickup=false;
  log(g,'船员牌 · '+h.name+'　'+g.ap+' 精力');return
 }
 if(typeof relayPause==='function'&&relayPause(g))return;
 g.phase='end';g.turn=-1
}
const legacyUpgrade=upgradeSave;
upgradeSave=function(g){
 const v=legacyUpgrade(g);
 if(v.k===29&&!v.obj.B7&&!v.result){v.obj={B7:'接应船'};delete v.basic;v.attendant=false;v.walls=['D4','F3','F6'].filter(c=>!at(v,c));v.mud=['C2'];
  for(const h of units(v))if(!fields[29].cells.includes(h.c))h.c=fields[29].cells.filter(c=>passable(v,h,c)).sort((a,b)=>dist(a,h.c)-dist(b,h.c))[0];
  for(const [name,c] of Object.entries(v.items))if(['殓布单','船工'].includes(name))v.items[name]=name==='船工'?'E5':'D2'
 }
 if(v.phase==='plan'&&!v.cards)dealOrder(v);
 return v
};
plan=function(g){
 if(g.phase!=='plan')return;
 if(!g.cards)dealOrder(g);
 if(g.swap){g.cardSpends[g.swap.key]=true;log(g,g.swap.who+' · '+g.swap.title+'，与'+g.swap.other+'换位')}
 next(g)
};
function joinOrder(g,e){
 const c=g.cards.slice(g.cursor).find(c=>c.type===e.type);
 if(c)c.ids.push(e.id);else e.rest=g.round;
 syncCards(g)
}
