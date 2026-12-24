// 先核对每个片段的触发条件，再用真实互动和战后核销复查关键分路。
const assert=require('node:assert/strict'),fs=require('node:fs');
const source=require('./current.cjs');
const script=source+(source.includes('function wakeScript(')?'':'\n'+fs.readFileSync('wake-script.js','utf8'));
const api=new Function('crypto',script+'\nreturn {initBook,hydrate,prepareVault,newGame,stampResults,interact,endRound,finish,wakeArchive,wakeHands,wakeScript,relayResolve}')(require('node:crypto').webcrypto);
const {initBook,hydrate,prepareVault,newGame,stampResults,interact,endRound,finish,wakeArchive,wakeHands,wakeScript,relayResolve}=api;
const piece=(k,key)=>wakeArchive[k][key],seen=new Set();
const variants=Object.values(wakeArchive).flatMap(group=>Object.values(group));
for(const [when,title,body] of variants){
 assert(when&&title&&body);
 assert(!/沈照泉|沈砚|梁穗|哈米德|宰娜卜|刘玄真|陶阿慈|林守潮|阿绡|黎巧|文榫/.test(body),title+' 不可假定英雄在场');
 for(const [,coda] of Object.values(wakeHands))assert([...title+body+coda].length<=100,title+' 过长')
}
const empty=()=>prepareVault(hydrate(initBook()),true);
const used=key=>({echo:{key,open:true,used:true}}),kept=key=>({echo:{key,open:true}});
function verify(g,key,b={},tail=''){
 const initial=structuredClone([g,b]),[,title,body]=piece(g.k,key);
 const result=wakeScript(g,b);
 assert.deepEqual(result,{title,body:body+(tail?wakeHands[tail][1]:'')},g.k+' '+key);
 assert.deepEqual(wakeScript(g,b),result);
 assert.deepEqual([g,b],initial,'战报不能改写战场或存档');
 seen.add(g.k+':'+key)
}
function fixture(k,key,done,extra={},why='过关'){
 verify({k,result:{win:true,why},done,...extra},key)
}
assert.equal(wakeScript(null),null);
assert.equal(wakeScript({k:29,done:['登船']}),null);
assert.equal(wakeScript({k:29,done:['登船'],result:{win:false}}),null);
for(const k of [29,0,1,2,11,39,40,18,32])assert.equal(wakeScript({k,done:[],result:{win:true}}),null);
for(const [key,...items] of [['both','船工','殓布单'],['boat','船工'],['paper','殓布单'],['bare']])fixture(29,key,['登船',...items]);
fixture(0,'used',['F5'],used('boat'));
fixture(0,'held',['F5'],kept('boat'));
fixture(0,'alone',['F5']);
fixture(1,'copy',['名','交册'],used('paper'));
fixture(1,'wetBoth',['名','D2','F2','交册'],kept('paper'));
fixture(1,'wet',['名','交册']);
fixture(1,'held',['名','D2','F2'],kept('paper'));
fixture(1,'land',['名','D2','F2']);
fixture(2,'used',[],{pulls:2,...used('boat')});
fixture(2,'pair',[],{pulls:2,...kept('boat')});
fixture(11,'all',['甲工','乙工','封匣']);
fixture(11,'both',['甲工','乙工']);
for(const worker of ['甲工','乙工'])fixture(11,'chest',[worker,'封匣']);
for(const [k,done,base] of [[39,['G3','C5'],'team'],[40,['E2','F5'],'pair']]){
 fixture(k,'used',done,used('dock'));
 fixture(k,base,done,{echo:{key:'dock',open:true,wait:1}})
}
const two=['汤妇','阿庆'],all=[...two,'旧识'];
fixture(18,'all',all);fixture(18,'paperAll',all,used('paper'));
fixture(18,'paperTwo',two,used('paper'));
fixture(18,'apart',two);fixture(18,'lost',two,{lost:['旧识']});
fixture(18,'petition',['递状','汤妇'],{},'递状止杀 · 保住 3 户');
fixture(18,'paperPetition',['递状',...two],used('paper'),'递状止杀 · 保住 3 户');
fixture(18,'apart',['递状',...two],{},'两户脱险 · 基本胜');
assert.equal(seen.size,variants.length);
// 已经领过、已经用过，不能让这次没救过人也显示接回；拿过、掉落、交到岸上是三件事。
const old={wreck:{船工:true,殓布单:true},records:{11:{双工:1}},echoSpent:{paper:1,dock:40,boat:0}};
const bare={k:29,result:{win:true},done:['登船'],crew:[{cargo:'船工'}],items:{殓布单:'D2'}};
verify(bare,'bare',old);
verify({k:11,result:{win:true},done:['甲工','封匣']},'chest',old);
verify({k:0,result:{win:true},done:['F5'],...kept('boat')},'alone',old);
verify({k:0,result:{win:true,paid:true},done:['F5'],...kept('boat')},'held',{echoSpent:{boat:2}});
verify({k:1,result:{win:true,paid:true},done:['D2','F2','名'],...kept('paper')},'held',{echoSpent:{paper:18}});
verify({...bare,relay:{state:'done',choice:'swap-2'}},'bare');
verify({...bare,relay:{state:'waiting'}},'bare');
verify({...bare,relay:{state:'lost'}},'bare',{},'lost');
verify({...bare,log:[{t:'接应 · 把船工交给陶阿慈'}]},'bare',{},'hand');
verify({...bare,log:[{t:'接应 · 陶阿慈接过沈照泉的船工'}]},'bare',{},'hand');
verify({...bare,log:[{t:'沈照泉 · 递给陶阿慈　E3'}]},'bare',{},'hand');
verify({...bare,log:[{t:'放弃本轮接应 · 不返还精力'}]},'bare',{},'pass');
// 可重现的中局，控制位置、牌序和敌人，只走真实选项。
function act(g,n,c,id){
 g.phase='hero';g.turn=n;g.ap=4;g.crew[n].c=c;
 assert(interact(g,id),g.k+' '+id)
}
function start(k,b){
 const g=newGame(k,b);g.foes=[];g.souls={};return g
}
function pay(g,b,key,tail=''){
 assert(g.result?.win);verify(g,key,b,tail);
 stampResults(g,b);verify(g,key,b,tail);
 verify(JSON.parse(JSON.stringify(g)),key,JSON.parse(JSON.stringify(b)),tail)
}
function rescue(choice){
 const b=empty(),g=start(29,b);
 act(g,0,'E5','取船工');g.crew[1].c='D5';
 g.cards=[];g.cursor=0;g.phase='relay';g.fighting=[];
 g.relay={round:g.round,state:'pending',donor:1,at:0};
 assert(relayResolve(g,choice));
 assert.equal(g.crew[choice==='pass'?0:1].cargo,'船工');
 act(g,2,'D2','取殓布单');
 g.crew.forEach((h,i)=>{h.c=['B7','A7','B6','C7'][i]});
 act(g,3,'C7','登船');
 pay(g,b,'both',choice==='pass'?'pass':'hand');
 return b
}
rescue('pass');
const b=rescue('take-0'),late=structuredClone(b);
const ledger=start(1,b);ledger.round=4;delete ledger.items.湿册;
act(ledger,0,'B6','echoCopy');act(ledger,0,'B6','名');finish(ledger,true,'抄得人名 · 基本胜');
pay(ledger,b,'copy');assert.equal(b.echoSpent.paper,1);
const shore=start(18,late);
shore.crew[0].cargo='汤妇';act(shore,0,'A3','送汤妇B3');
shore.crew[0].cargo='阿庆';act(shore,0,'A3','echoBoat');
shore.round++;shore.crew[0].cargo='旧识';act(shore,0,'A3','送旧识B3');
pay(shore,late,'paperAll');assert.equal(late.echoSpent.paper,18);
const ruler=start(0,b);
act(ruler,0,'D5','echoF5');act(ruler,1,'D2','D2');act(ruler,2,'F2','F2');act(ruler,3,'B6','旗');
pay(ruler,b,'used');
const south=start(2,late);
act(south,0,'F5','F5');act(south,1,'E1','E1');act(south,2,'C3','C3');
south.crew[3].c='B6';endRound(south);
act(south,0,'B5','echoSouth');endRound(south);act(south,3,'B6','安');pay(south,late,'used');
const port=start(11,b);
for(const c of ['D2','E3','F5'])act(port,0,c,c);
for(const item of ['甲工','乙工']){act(port,0,port.items[item],'取'+item);act(port,0,'B6','送'+item+'B6')}
endRound(port);act(port,0,'B6','问名');pay(port,b,'both');
const other=structuredClone(b),ship=start(39,b),soup=start(40,other);
act(ship,0,'G3','echoG3');act(ship,1,'C5','C5');pay(ship,b,'used');
act(soup,0,'E2','echoE2');endRound(soup);act(soup,1,'F5','F5');pay(soup,other,'used');
console.log('渡口回声 · '+seen.size+' 篇，交手、放手与落空，8 关实行动、战后核销、读档和无副作用断言通过。');
