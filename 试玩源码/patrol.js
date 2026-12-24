// 同阵营只换指定位置。保留载人、守渡、登楼鳄和首领的剧本触发角色。
const patrolCasts={
 29:'H4斥 I3斥 J4斥 J2弓 I5弓',
 0:'I3乱',1:'H3斥 H5弓',33:'G2弓 G5斥',2:'H6乡 E5乱',3:'F1盾 H1斥 G1弓',
 34:'F4盾 H5旗',5:'J3盾 I3乡',6:'D3盾 A3乡',44:'I3逃 E6逃',35:'G3乡 H2乡 G4乡',
 45:'G5逃 H4逃',7:'H5乡 F6乡',8:'H5斥 G4斥 D1弓',36:'H3巡 F4弓',
 9:'B3逃',38:'F2盾 H6逃',11:'E2巡 I3弓',39:'E2盾 H4巡',40:'F2巡 H4盾 H2乱 G6乱',
 41:'G2旗 H5逃',14:'J2弓 H2斥',15:'D6乱 H6乱 I6乱',16:'B5逃 G4逃 H2逃',
 42:'H3都 F5斥 I4斥 G4旗 I3弓',43:'E4盾 H3都 G2旗 H5弓 G4弓',
 19:'G2乡 G4乡',20:'I6弓 G3斥',21:'H3乡 I4逃',22:'J2斥 E2弓',
 26:'H4巡 H3盾',27:'H5乡',28:'H2巡 H3弓'
};
for(const [id,cast] of Object.entries(patrolCasts)){
 const changes=new Map(words(cast).map(c=>[c.slice(0,2),c]));
 const l=CASES[id];
 l.en=words(l.en).map(c=>changes.get(c.slice(0,2))||c).join(' ')
}
const isolated=(g,h)=>!g.crew.some(p=>p!==h&&p.hp&&dist(h.c,p.c)===1);
const sighted=(g,h)=>h.hp&&h.spottedAt===g.round&&isolated(g,h);
const nearestUnit=(e,a,b)=>dist(a.c,e.c)-dist(b.c,e.c)||a.id-b.id;
function patrolTurn(g,e){
 const from=e.c,alive=g.crew.filter(h=>h.hp),gap=h=>dist(h.c,e.c);
 const priority=h=>e.type==='斥'?isolated(g,h):e.type==='弓'?sighted(g,h):e.type==='巡'?!!h.cargo:false;
 const targets=alive.sort((a,b)=>Number(priority(b))-Number(priority(a))||nearestUnit(e,a,b));
 const friends=r=>g.foes.filter(f=>f!==e&&f.race==='人'&&f.hp&&gap(f)<=r).sort((a,b)=>nearestUnit(e,a,b));
 const note=t=>log(g,e.name+' · '+t);
 e.g=Number(e.type==='盾'&&!e.off);
 if(e.type==='逃'&&e.hp<e.max){
  const space=c=>Math.min(...alive.map(h=>dist(c,h.c)));
  const c=near[from].filter(c=>passable(g,e,c)&&space(c)>space(from)).sort((a,b)=>space(b)-space(a))[0];
  if(c){e.c=c;caught(g,e);note('负伤撤退 '+from+' → '+c);return {e,from}}
 }
 const target=targets.find(h=>(e.type!=='乡'||gap(h)<=2)&&approach(g,e,h.c,stepLimit(g,e),e.spd));
 if(!target&&e.type==='乡')addGuard(e);
 note(from+(from===e.c?' 驻守':' → '+e.c));
 let roll;
 if(target&&canHit(g,e,target)){
  const power=e.atk;
  let reason='';
  if(e.type==='弓'){
   if(gap(target)===1){e.atk=1;reason='贴身 · 威力 1'}
   else if(sighted(g,target)&&!e.off){e.atk++;reason='斥候指引 · 威力 +1'}
  }
  if(e.type==='巡'&&!e.off&&target.cargo&&target.g){target.g--;reason='追查 · '+target.name+' 失去 1 护'}
  if(reason)note(reason);
  try{roll=attack(g,e,target);if(reason)roll.detail=reason+'　'+roll.detail}finally{e.atk=power}
 }
 if(!e.off&&!g.result){
  if(e.type==='斥'){
   const h=targets.find(h=>h.hp&&isolated(g,h)&&gap(h)<=2&&visible(e.c,h.c,g.walls));
   if(h){h.spottedAt=g.round;note('盯住 '+h.name+' 至轮末')}
  }
  if(e.type==='盾'){
   const f=friends(1).sort((a,b)=>a.g-b.g)[0];
   if(f&&f.g<2){addGuard(f);note('掩护 '+f.name+'，护 +1')}
  }
  if(e.type==='旗'){
   const f=friends(2).find(f=>f.off);
   if(f){f.off=false;addGuard(f);note(f.name+' 解除失衡，护 +1')}
  }
  if(e.type==='都'){
   const f=friends(2).find(f=>rankOf(f.type)==='普通'&&f.spd>0);
   if(f){
    const dest=alive.filter(h=>h.hp).sort((a,b)=>nearestUnit(f,a,b))[0],old=f.c;
    if(dest)approach(g,f,dest.c,1,1);
    if(f.c!==old)note('调动 '+f.name+' '+old+' → '+f.c)
   }
  }
 }
 return {e,from,roll}
}
const originalEnemyTurn=enemyStep;
enemyStep=function(g){
 const e=g.foes.find(f=>f.id===g.fighting[0]);
 if(!e?.hp||!patrolRoles[e.type])return originalEnemyTurn(g);
 g.fighting.shift();return patrolTurn(g,e)
};
const restorePatrol=upgradeSave;
upgradeSave=function(g){
 const v=restorePatrol(g);
 for(const e of v.foes||[]){
  if(!BEST[e.type])continue;
  const row=BEST[e.type],img=row[2]+6;
  if(!patrolAtlas(img)&&!Object.hasOwn(dutyPortraits,e.type))continue;
  e.pic=img;e.name=e.name.replace(e.title,row[0]);e.title=row[0];e.skill=row[9]
 }
 return v
};
function patrolMuster(k){
 const pack=new Map();
 words(CASES[k].en).forEach((code,i)=>{
  const e=npc({k},i,code);
  if(!pack.has(e.type))pack.set(e.type,{...e,count:0});
  pack.get(e.type).count++
 });
 return [...pack.values()]
}
function intentLine(g){
 const unique=g.foes.filter(e=>e.hp&&patrolRoles[e.type]);
 if(!unique.length)return INTEXT[g.intent];
 if(!g.foes.some(e=>e.hp&&!patrolRoles[e.type]))return '各敌群按自己的牌面行动。';
 return INTEXT[g.intent]+' '+[...new Set(unique.map(e=>e.title))].join('、')+'按自己的牌面行动。'
}
