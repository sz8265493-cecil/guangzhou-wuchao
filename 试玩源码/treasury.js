// 价格是本作的游戏数值。计价最小单位为文，整数结算，白银按两称。
const RATE={文:1,贯:1000,银:2000};
const GOODS={
 珍珠:[300,'珠粉',4,'茶',1],珊瑚:[500,'珊瑚珠',4,'带',2],沉香:[400,'香末',5,'纸',1],琉璃:[600,'琉璃片',3,'灯',1]
};
const PRICE=id=>SHOP[id][2]*100;
const money=n=>n>=1000?Math.floor(n/1000)+' 贯'+(n%1000?' '+n%1000+' 文':''):n+' 文';
const funds=b=>Object.entries(RATE).reduce((n,[id,x])=>n+b.vault.cash[id]*x,0);
// 测试模式只给自己的仓库补齐容量。每次读档或整队补足下限，不减少既有库存。
function restockLab(b){
 const v=b.vault;
 if(!v?.free)return;
 const top=(obj,key,n)=>obj[key]=Math.max(n,obj[key]||0);
 v.raw??={};v.goods??={};v.loot??={};
 for(const [id,[,slot]] of Object.entries(SHOP))top(v.goods,id,slot==='物'?99:activeCrew.length);
 for(const [id,[,mat]] of Object.entries(GOODS)){top(v.loot,id,99);top(v.raw,mat,99)}
 // 货币仍可兑换，避免每次读取都把刚换出的面额改回去。
 const gap=100000-funds(b);
 if(gap>0){
  const silver=Math.floor(gap/5000),remaining=gap-silver*RATE.银;
  const strings=Math.floor(remaining/2000);
  v.cash.银+=silver;v.cash.贯+=strings;v.cash.文+=remaining-strings*RATE.贯
 }
}
function prepareVault(b,free){
 if(!b.vault){
  const goods={};
  for(const [i,bag] of b.bags.entries()){
   if(!ROSTER[i])continue;
   for(const id of bag.owns||[])if(SHOP[id])goods[id]=(goods[id]||0)+1;
   for(const [id,q] of Object.entries(bag.stock||{}))if(SHOP[id])goods[id]=(goods[id]||0)+q;
  }
  for(const [id,[,slot]] of Object.entries(SHOP))if(slot!=='物')
   goods[id]=Math.max(goods[id]||0,b.bags.filter((bag,i)=>ROSTER[i]&&Object.values(bag.slots).includes(id)).length);
  const wen=Number.isSafeInteger(b.coin)&&b.coin>=0?b.coin*100:0;
  b.vault={goods,cash:{文:wen%1000,贯:Math.floor(wen/1000),银:0},loot:Object.fromEntries(Object.keys(GOODS).map(id=>[id,0])),raw:{},log:[]};
  for(const bag of b.bags){delete bag.owns;delete bag.stock}
  delete b.coin
 }
 const cash=b.vault.cash;
 if(cash.金){cash.银+=5*cash.金;note(b,'旧金折银　'+cash.金+' 两金换得 '+(cash.金*5)+' 两银')}
 delete cash.金;
 for(const bag of b.bags){
  const t=bag.slots;
  if(t.防==='盾'){t.防='';if(!t.武)t.武='盾';else if(!paired(t.武)&&t.武!=='弓'&&!t.副)t.副='盾'}
  bag.slots=Object.fromEntries(Object.keys(handSlots).map(key=>[key,t[key]||'']))
 }
 // 退役席位的装备解除占用，物品所有权仍在共享仓。
 for(const i of [3,7])if(b.bags[i])for(const slot of Object.keys(b.bags[i].slots))b.bags[i].slots[slot]='';
 b.vault.free=!!free;
 if(b.vault.free)restockLab(b);
 return b
}
function note(b,msg){const a=b.vault.log;a.unshift(msg);a.length=Math.min(a.length,40)}
function changeMoney(b,from,to){
 const v=b.vault,unit=Math.max(RATE[from],RATE[to]);
 if(!unit||from===to||v.cash[from]<unit/RATE[from])return false;
 v.cash[from]-=unit/RATE[from];v.cash[to]+=unit/RATE[to];
 note(b,'兑付　'+unit/RATE[from]+from+' → '+unit/RATE[to]+to);return true
}
function pay(b,n){
 if(!Number.isSafeInteger(n)||n<0||funds(b)<n)return false;
 const c=b.vault.cash;
 for(const id of ['文','贯','银']){
  const amount=Math.min(c[id],Math.ceil(n/RATE[id]));
  c[id]-=amount;n-=amount*RATE[id];
  if(n<=0){c.文-=n;break}
 }
 return true
}
function owners(b,id){return b.bags.flatMap((bag,i)=>Object.values(bag.slots).includes(id)?[i]:[])}
function supply(b,id){return b.vault.goods[id]||0}
function spare(b,id){return supply(b,id)-(SHOP[id][1]==='物'?0:owners(b,id).length)}
function purchase(b,id,q=1){
 if(!Object.hasOwn(SHOP,id)||(!b.vault.free&&SHOP[id][2]===0)||![1,5].includes(q))return false;
 const v=b.vault,total=q*PRICE(id);
 if(!v.free&&!pay(b,total))return false;
 v.goods[id]=supply(b,id)+q;
 note(b,'购入　'+SHOP[id][0]+' ×'+q+(v.free?'　测试模式免费领取':'　−'+money(total)));return true
}
function wear(b,i,id,from=-1,target=SHOP[id]?.[1],k=null){
 if(!ROSTER[i]||!SHOP[id]||!b.bags[i])return false;
 const t=b.bags[i].slots;
 if(fitReason(i,t,id,target,k==null?teamLevel(b):stageLevel(b,k)))return false;
 if(t[target]===id){t[target]='';return true}
 if(spare(b,id)<1){
  const donor=b.bags[from]?.slots,source=donor&&Object.keys(donor).find(x=>donor[x]===id);
  if(SHOP[id][1]==='物'||from===i||!source)return false;
  donor[source]=''
 }
 if(paired(id))t.副='';
 t[target]=id;return true
}
function processGood(b,id,op){
 const g=GOODS[id],v=b.vault;
 if(!g)return false;
 const [value,mat,yieldCount,made,cost]=g;
 if(op==='craft'){
  if(!(v.raw[mat]>=cost))return false;
  v.raw[mat]-=cost;v.goods[made]=supply(b,made)+1;
  note(b,mat+' ×'+cost+' → '+SHOP[made][0]+' ×1');return true
 }
 if(!(v.loot[id]>0)||!['sell','cut'].includes(op))return false;
 v.loot[id]--;
 if(op==='sell'){v.cash.文+=value;note(b,id+' ×1　折得 '+money(value))}
 else{v.raw[mat]=(v.raw[mat]||0)+yieldCount;note(b,id+' ×1 → '+mat+' ×'+yieldCount)}
 return true
}
function awardGoods(g,b){
 const id=({0:'珍珠',3:'沉香',4:'珊瑚',13:'珊瑚',11:'琉璃',15:'沉香',17:'珍珠',18:'琉璃'})[g.k];
 const v=b.vault,r=g.result;
 v.cash.文+=r.income*100;
 if(id){v.loot[id]=(v.loot[id]||0)+1;r.gifts.push(id+' ×1')}

 if(g.k===13){v.cash.银++;r.gifts.push('银一两')}
 note(b,CASES[g.k].title+'　+'+money(r.income*100)+(id?'　'+id:'')+(g.k===13?'　银一两':''))
}
