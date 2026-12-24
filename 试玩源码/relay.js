// 一轮一张「留一步」。对象以船员席号绑定，时机以公开翻牌位置绑定。
// 在该张牌排序前结算。只改变站位或持有人，不触发自己的主动行动/拿取/攻击。
function relayWindows(g){
 if(!g.cards||g.result||g.phase!=='hero'||g.relay?.round===g.round||g.ap<1||
    !actor(g)?.hp||!g.crew.some(h=>h.hp&&h!==actor(g))||g.prompts?.length)return [];
 const a=[];
 for(let index=g.cursor;index<g.cards.length;index++){
  const c=g.cards[index];
  if(c.type&&readyFoes(g,c).length)a.push({index,when:'第 '+(index+1)+' 张 · '+cardTitle(g,c)+'前'})
 }
 return a.concat({index:g.cards.length,when:'轮末 · 潮水结算前'})
}
function relayReserve(g,index){
 const slot=relayWindows(g).find(x=>x.index===index);
 if(!slot)return false;
 const h=actor(g);
 g.relay={round:g.round,donor:h.id,at:index,when:slot.when,state:'waiting'};
 g.ap--;g.committed=true;
 log(g,h.name+' 预留 1 精力 · '+slot.when+'接应');
 return true
}
function relayOptions(g){
 const r=g.relay,d=g.crew[r?.donor],opts=[];
 if(!r||r.round!==g.round||!d?.hp||g.result||r.state!=='pending'||g.phase!=='relay')return opts;
 const tag=(o,h)=>opts.push({...o,seat:h.id});
 for(const h of g.crew){
  if(h===d||!h.hp||dist(h.c,d.c)>2)continue;
  if(dist(h.c,d.c)===1){
   if(h.cargo&&!d.cargo)tag({id:'take-'+h.id,label:d.name+'接过'+h.name+'的'+h.cargo,kind:'take'},h);
   if(!h.cargo&&d.cargo)tag({id:'give-'+h.id,label:'把'+d.cargo+'交给'+h.name,kind:'give'},h);
   if(ground(g,h.c)&&ground(g,d.c))tag({id:'swap-'+h.id,label:'与'+h.name+'换位 · '+d.c+' ⇄ '+h.c,kind:'swap'},h)
  }
  for(const c of near[h.c]||[]){
   if(dist(c,d.c)!==1||!passable(g,h,c))continue;
   tag({id:'step-'+h.id+'-'+c,label:h.name+'靠拢 · '+h.c+' → '+c,kind:'step',to:c},h)
  }
 }
 return opts
}
function relayPause(g){
 const r=g.relay;
 if(!r||r.round!==g.round||r.at!==g.cursor||g.result||g.fighting.length)return false;
 if(r.state==='pending')return true;
 if(r.state!=='waiting')return false;
 r.state='pending';g.phase='relay';g.turn=-1;g.ap=0;
 if(relayOptions(g).length){log(g,r.when+' · '+g.crew[r.donor].name+'接应');return true}
 r.state='lost';log(g,'接应落空 · '+(g.crew[r.donor].hp?'没有符合条件的同伴或落点':'留步者已倒下')+'，本轮不返还精力');
 return false
}
function relayResolve(g,id){
 const r=g.relay;
 if(!r||r.round!==g.round||r.at!==g.cursor||g.phase!=='relay'||g.result||r.state!=='pending')return false;
 const o=relayOptions(g).find(x=>x.id===id);
 if(!o&&id!=='pass')return false;
 if(o){
  const d=g.crew[r.donor],h=g.crew[o.seat];
  if(o.kind==='swap')[d.c,h.c]=[h.c,d.c];
  if(o.kind==='step')h.c=o.to;
  if(o.kind==='give'||o.kind==='take')[d.cargo,h.cargo]=[h.cargo||'',d.cargo||''];
  r.choice=id;r.state='done';log(g,'接应 · '+o.label)
 }else{r.state='passed';log(g,'放弃本轮接应 · 不返还精力')}
 // 原来的牌尚未消耗。按新队形再排行动顺序，不消耗随机数。
 stepCard(g);return true
}
