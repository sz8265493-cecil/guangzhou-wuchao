// The runner has no privileged actions. It proposes visible commands for each hero
// from a snapshot, and can drive the engine or click the same controls in Chrome.
const api=new Function('crypto',require('./source.cjs')+';return {newGame,initBook,interactions,interact,action,moves,actor,at,dist,canHit,plan,next,enemyStep,endRound,finish,has,near,allCells,useGear,ready,ground,stampResults}')(require('crypto').webcrypto);
const {newGame,initBook,interactions,interact,action,moves,actor,at,dist,canHit,plan,next,enemyStep,endRound,finish,has,near,allCells,useGear,ready,ground,stampResults}=api;
function propose(s,book,alt=false){
 const k=s.k,p=actor(s),r=s.round,i=s.turn,H=x=>has(s,x);
 if(s.basic||k===1&&H("名"))return 'settle';
 const opts=interactions(s),alive=s.foes.filter(e=>e.hp);
 const act=x=>opts.find(t=>t.id===x&&t.cost<=s.ap);
 if(s.ap===0)return 'end';
 const attack=e=>e&&s.ap>=2&&allCells(e).find(x=>canHit(s,p,e,x));
 const hit=e=>ready(s,'锋',book)?'use:锋':attack(e);
 function goal(c,range,what=''){
  if(!c)return;
  if(act('清'+c))return 'do:清'+c;
  if(act(what))return 'do:'+what;
  let target=at(s,c);
  if(target?.enemy&&attack(target))return hit(target);
  if(dist(p.c,c)<=range&&!target?.enemy)return '';
  const queue=[[p.c,0]],cost=new Map(),first=new Map();
  cost.set(p.c,0);
  while(queue.length){
   queue.sort((a,b)=>a[1]-b[1]);let [x,n]=queue.shift();
   if(x!==p.c&&dist(x,c)<=range)return first.get(x);
   const probe={...s,ap:n?2:s.ap,crew:s.crew.map(h=>h===p?{...p,c:x}:h)};
   for(const [cell,move] of Object.entries(moves(probe))){
    const value=n+move.cost;
    if(value>=(cost.get(cell)??Infinity))continue;
    cost.set(cell,value);first.set(cell,n?first.get(x):cell);queue.push([cell,value])
   }
  }
 }
 const planById={
  5:[['上棚工','B6'],['石契','B6'],[],['下棚工','B6']],
  6:[['姓名牌','B6'],[],[],[]],
  7:[['近客','B6'],[],[],['远客','B6']],
  8:[['搭单','C5'],['搭单','C5'],[],[]],
  9:[[],['合瓮','B6'],[],[]],
  10:[['守泉人','B6'],[],[],[]],
  11:[['甲工',s.port||'B6'],['封匣',s.port||'B6'],[],['乙工',s.port||'B6']],
  13:[['甲棚','B3'],[],[],['乙棚','B3']],
  15:[['老妇','B1'],[],[],['孩子','B4']],
  18:[['汤妇','B3'],[],['阿庆','B3'],['旧识','B3']]
 };
 function fetch(name,to){
  let c=s.items[name];
  if(p.cargo){const dest=k==9&&p.cargo!='合瓮'?'C3':to;return goal(dest,k==8?0:1,'送'+p.cargo+dest)}
  if(c)return goal(c,['石契','姓名牌','拘押册'].includes(name)&&!at(s,c)?0:1,'取'+name)
 }
 const mark=(c,dist=1,id=c)=>goal(c,dist,id);
 function decide(){
  if(k===0){
   if(i===3)return mark('B6',1,'旗');
   const c=['D2','F5','F2'][i];
   if(!H(c))return mark(c,c==='F5'&&r>=3?0:1)
  }
  if(k===1){
   if(i===3){
    if(p.cargo)return mark('B6',1,'交册');
    if(!H('交册')&&s.items.湿册)return goal(r===1?'E6':s.items.湿册,0,'取湿册');
    return mark('B6',1,'名')
   }
   if(i===0&&!H('D2'))return mark('D2');
   if(i===2&&!H('F2'))return mark('F2');
   if(i===1)return mark('B6',1,'名');
  }
  if(k===2){
   if(i===1)return mark('B6',1,'安');
   if(i===2&&H('C3')&&s.pulls<2)return goal('F5',1);
   const c=['E1',null,'C3','F5'][i];
   if(!H(c)||i!==2)return mark(c,i===2?1:H(c)?1:0)
  }
  if(k===3&&i===0)return p.cargo?mark('B6',1,'公开'):goal('C3',0,'取舟簿');

  if(k===6){
   if(i===1)return goal('B6',1);
   if(i===2&&!H('上楔2'))return mark('D2',0,H('上楔1')?'上楔2':'上楔1');
   if(i===3&&!H('下楔2'))return mark('E5',0,H('下楔1')?'下楔2':'下楔1')
  }
  if(k===7){if(i===1&&!H('E5'))return mark('E5');if(i===2&&!H('C3'))return mark('C3')}
  if(k===8){
   if(i===2&&!H('B2'))return mark('B2');
   if(i===3&&!H('B6'))return mark('B6');
   if(i<2&&s.hands.length<2)return goal('B6',1,'开舱');
  }
  if(k===9){
   if(i===0&&!H('E1'))return mark('E1',1,'采上泉');
   if(i===3&&!H('E5'))return mark('E5',1,'采下泉');
  }
  if(k===11){
   if(s.lit&&act('问名'))return 'do:问名';
   if(i===2){if(s.lit)return mark(s.port||'B6',0,'问名');if(!H('E3'))return mark('E3')}
   if(i===0&&!H('D2'))return mark('D2');
   if(i===3&&!H('F5'))return mark('F5')
  }
  if(k===13&&!s.out&&(i===2||i===1)){
   const c=i===2?'E2':'E4',e=alive.find(x=>x.type==='鳄');
   if(!H(c)&&act(c))return mark(c);
   if(e&&s.knot&&r<4&&e.hp>e.max-3&&attack(e))return hit(e);
   if(!H(c))return mark(c)
  }
  if(k===14){
   if(i===0&&!H('F2'))return mark('F2');
   if(i===3&&!H('F5'))return mark('F5');
   const desk=s.port||'B3',on=at(s,desk);
   if(!H('印更')&&(p.c===desk||i===2&&!on?.hp))return mark(desk,0,'印更');
   if(H('印更')&&s.printWho!==i)return mark(desk,1,'报更')
  }
  if(k===16){
   if(i===2&&!H('B2'))return mark('B2');
   if(i===0)return mark('D1',0,'姓名');
   if(i===3&&!H('F5'))return mark('F5');
   if(i===1)return mark('F2')
  }
  if(k===17&&alt){
   if(i===3&&!H('拘押册'))return fetch('拘押册','B6');
   if(i===0){
    if(ready(s,'灯',book)&&r>=3)return 'use:灯';
    if(act('喊话'))return 'do:喊话';
    if(act('清E3'))return 'do:清E3';
    if(p.c!=='E3')return goal('E3',0);
    if(p.g<2&&[p.kit.武,p.kit.副].includes('盾'))return 'guard:E3'
   }
   if(act('清E3'))return 'do:清E3';
   if(p.hid===6&&dist(p.c,'E3')===1&&at(s,'E3')?.hp===0&&s.ap>=2)return 'help:E3';
   const e=alive.find(x=>x.type==='铃')||alive.find(x=>x.type!=='祭');
   if(e){
    if(attack(e))return hit(e);
    if(i!==0)return goal(e.c,1)
   }
   return 'end'
  }
  if(k===17){
   const e=alive.find(x=>x.type==='祭');
   if(attack(e))return hit(e);return goal(e.c,1)
  }
  if(k===18&&!alt&&i===0&&!H('汤妇')){
   if(p.cargo)return mark('B6',1,'递状');
   if(s.items.汤妇)return goal(s.items.汤妇,1,'取汤妇')
  }
  if(k===18&&i===1&&alt)return mark('B3',1,'封渡');
  if(k===18&&i===1){
   for(let [id,c] of [['押册','C6'],['口供','B2'],['更簿','D1'],['递状','B6']])if(!H(id))return mark(c,1,id)
  }
  if(planById[k])return fetch(...planById[k][i])
 }
 let cmd=decide();
 if(cmd)return cmd;
 if(!s.ap)return 'end';
 const t=alive.filter(e=>!(k===17&&alt&&e.type==='祭')).filter(attack).sort((a,b)=>a.hp-b.hp)[0];
 if(t)return hit(t);
 if(k>=14&&k<=16&&i===1&&k!==16){
  const e=alive.slice().sort((a,b)=>a.c.localeCompare(b.c))[0];
  if(e&&dist(e.c,p.c)>3){let c=goal(e.c,2);if(c)return c}
 }
 if(s.ap<2&&ready(s,'桨',book))return 'use:桨';
 if(s.ap<2&&ready(s,'鞋',book)&&s.round<3)return 'use:鞋';
 return 'end'
}
function tryCase(k,debug=false){
 const book=initBook(),s=newGame(k,book);let seq=[];
 for(let n=0;n<220&&!s.result;n++){
 if(s.phase==='plan'){s.choices=[0,1,2,3];plan(s);continue}
 if(s.phase==='enemy'){if(s.fighting.length)enemyStep(s);else next(s);continue}
 if(s.phase==='end'){endRound(s);continue}
 let cmd=propose(s,book,!!process.argv[3]);seq.push(cmd);
 if(debug)console.log(s.round,s.turn,actor(s).c,s.ap,cmd);
 let [act,arg]=cmd.split(':'),ok=true;
 if(act=='do')ok=interact(s,arg);
 else if(act==='guard'||act==='help')ok=action(s,act,arg);
 else if(act=='use')ok=useGear(s,arg,book);
 else if(act=='settle')finish(s,true,s.basic);
 else if(act=='end')next(s);
 else ok=action(s,at(s,act)?.enemy?'attack':'move',act);
 if(!ok)throw Error('Bad command '+cmd);
 if(s.phase=='hero'&&s.ap===0)next(s)
 }
 if(debug)console.log(s.done,s.result,s.items,s.foes.map(x=>[x.type,x.c,x.hp]));
 return s.result?.win?1:0
}
module.exports=propose;
if(require.main===module)for(let k=5;k<=18;k++)if(k!==12&&(!process.argv[2]||k==process.argv[2])){
 let n=0;const count=process.argv[2]?1:6;for(let i=0;i<count;i++)n+=tryCase(k,count===1);console.log(k,n+'/'+count)
}
