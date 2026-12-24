// 在试玩源码目录使用 node test/stamps.cjs。仅校验，不创建文件。
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const code=require('./current.cjs');
const src=code+(code.includes('function stampList(')?'':'\n'+fs.readFileSync('stamps.js','utf8'));
const {stampList,stampGrid,stampRegions,sceneLayer,sceneSample,sceneNumber,stampInk,CASES,yearOf,label,sideKey}=new Function(src+'\nreturn {stampList,stampGrid,stampRegions,sceneLayer,sceneSample,sceneNumber,stampInk,CASES,yearOf,label,sideKey}')();
const all=stampList();
assert.equal(all.length,46);
assert.deepEqual(all.map(s=>s.k).sort((a,b)=>a-b),Array.from({length:46},(_,i)=>i));
assert.equal(new Set(all.map(s=>s.no)).size,46);
assert.deepEqual(all.filter(s=>s.no.includes('-')).map(s=>s.no),['07-甲','07-乙','11-甲','11-乙']);
assert.equal(all[0].no,'00');assert.equal(all.at(-1).no,'31');
const years=[1,2,3,4,5];assert.deepEqual(years.map(y=>all.filter(s=>s.year===y).length),[9,11,9,10,7]);
assert.equal(new Set(years.map(stampInk)).size,5);
const g=stampGrid(),regions=stampRegions();
assert.deepEqual(g,{x:13.5,y:15,w:270,h:174,cw:30,ch:29,rows:'甲乙丙丁戊己',cols:'壹貳參肆伍陸柒捌玖'});
assert.equal(g.x*2+g.w,297);assert(g.y+g.h<210);
assert.equal(g.rows.length*g.ch,g.h);assert.equal(g.cols.length*g.cw,g.w);

// 位置来自画面，格号来自关号中心。同一格可以容纳多件事。
const cells=new Set(all.map(s=>s.coord)),numbers=new Map(all.map(o=>[o.no,o]));
assert(cells.size<all.length);
assert.equal(regions.length,18);
assert.deepEqual(regions.flatMap(a=>a.ks).sort((a,b)=>a-b),all.map(s=>s.k).sort((a,b)=>a-b));
const town=name=>regions.find(a=>a.name===name);
assert(town('新会').x<town('广州城').x && town('新会').y>town('新州城').y);
assert(town('新州城').x<town('新会').x&&town('新州城').y>town('西水闸').y);
assert(town('南海神庙').x>town('广州城').x);
assert.equal(numbers.get('18').coord,'丁貳');assert.equal(numbers.get('00').coord,'戊玖');
assert.deepEqual(all.filter(o=>o.place==='新州城').map(o=>o.no),['25','26','27','28','29','30','31']);
assert.equal(sceneLayer([]),'');
const pictures=new Set(),dims=new Map();
const dist=(a,b)=>Math.hypot(a.bx-b.bx,a.by-b.by);
let least=Infinity,across=0;
for(const [i,o] of all.entries()){
 const {k,title,no,year,x,y,art:a,row,col,coord,bx,by,box,cut,place}=o;
 assert.equal(no,label(k));assert.equal(title,CASES[k].title);
 assert.equal(year,k===29?1:k===18?5:yearOf(k)+1);
 assert.equal(place,regions.find(a=>a.ks.includes(k)).name);
 assert.equal(coord,g.rows[Math.floor((by-g.y)/g.ch)]+g.cols[Math.floor((bx-g.x)/g.cw)]);
 assert.equal(coord,g.rows[row-1]+g.cols[col-1]);
 const b={x:g.x+(col-1)*g.cw,y:g.y+(row-1)*g.ch};
 if(a.x<b.x||a.x+a.w>b.x+g.cw||a.y<b.y||a.y+a.h>b.y+g.ch)across++;
 assert(a.w>0&&a.h>0&&Math.abs(a.w/a.h-a.sw/a.sh)<1e-6);
 assert(Math.abs(a.x+a.w/2-x)<1e-4&&Math.abs(a.y+a.h/2-y)<1e-4);
 if(!dims.has(a.file)){
  const data=fs.readFileSync(a.file);dims.set(a.file,[data.readUInt32BE(16),data.readUInt32BE(20)]);
 }
 assert.deepEqual(dims.get(a.file),[a.iw,a.ih]);
 assert(a.sx>=0&&a.sy>=0&&a.sx+a.sw<=a.iw&&a.sy+a.sh<=a.ih);
 pictures.add([a.file,a.sx,a.sy].join(' '));
 assert(box.x>=g.x&&box.x+box.w<=g.x+g.w&&box.y>=g.y&&box.y+box.h<=g.y+g.h,no+' 画面越界');
 assert(box.y+box.h<161||box.x+box.w<224,no+' 侵入题签或方位盘');
 assert(cut.length>=6);
 for(const [j,[x1,y1]] of cut.entries()){
  const [x2,y2]=cut[(j+1)%cut.length];
  for(const [xx,yy] of [[bx,by],[x,y]])assert((x2-x1)*(yy-y1)>(y2-y1)*(xx-x1),no+' 裁线未包住图案或关号中心');
 }
 for(const q of all.slice(i+1)){
  least=Math.min(least,dist(o,q));assert(dist(o,q)>6,no+' 与 '+q.no+' 热区冲突');
 }
 const svg=sceneLayer([o]);
 assert(svg.includes(sceneNumber(o))&&svg.includes('data-event="'+k+'"'));
 assert(svg.includes('#sceneSheet'+a.sheet)&&sceneSample(o).includes('#sceneBackdrop'));
 assert(!/undefined|NaN|Infinity|<script|https?:/.test(svg));
}
assert.equal(pictures.size,46);
assert.equal((sceneLayer(all).match(/data-event=/g)||[]).length,46);
assert(across>0);
console.log('A4 横向，46 幅独立画贴，'+cells.size+' 个落格，'+across+' 幅跨格，编号中心最小间距 '+least.toFixed(2)+' mm。');

