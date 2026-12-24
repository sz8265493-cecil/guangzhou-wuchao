// 广州城行旅图 · 桌面印张与本地相册共用的 A4 矢量框。
// 全部位置用毫米表示。图心透明，外部先铺底画，之后按 stampList() 单独落印。
// 仅用 SVG、g、path、circle、text。字重由纸版和网页按照同一个 data-face 属性选择。
function stampPlace(name){
 const labels={'州衙':'州衙','施粥棚':'施粥棚','东濠口':'東濠口','端溪石场':'端溪石場','石门':'石門','蒲涧':'蒲澗','西水闸':'西水閘','西濠':'西濠','县廨听证':'縣廨聽證','惠爱坊':'惠愛坊','东水关':'東水關','城外望楼':'城外望樓','南海神庙':'南海神廟','扶胥港':'扶胥港','封舶码头':'封舶碼頭','帆铺':'帆鋪','港外潮滩':'港外潮灘','清远峡':'清遠峽','端溪':'端溪','新会':'新會','新州城':'新州城','广州城':'廣州城'};
 return Object.hasOwn(labels,name)?labels[name]:name
}
function stampFrame({counts=[],done=false}={}){
 const {x,y,w,h,cw,ch,rows,cols}=stampGrid();
 const forest='#414b39',dark='#2c362d',jade='#596145';
 const bronze='#ad8952',gold='#c9a66b',light='#e0c38b',ivory='#f5e5bf',paper='#d8bf8d',red='#963a26';
 const v=['<svg xmlns="http://www.w3.org/2000/svg" width="297mm" height="210mm" viewBox="0 0 297 210" role="img" aria-label="廣州城行旅圖，橫九列縱六行"><title>廣州城行旅圖</title>'];
 const clean=s=>String(s??'').replace(/[\u0000-\u001f]/g,'').replace(/[&<>"']/g,q=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[q]));
 const n=f=>Math.round(f*1000)/1000;
 const push=s=>v.push(s);
 const group=(transform,draw)=>{push('<g transform="'+transform+'">');draw();push('</g>')};
 const path=(d,fill='none',line='none',lw=.2,more='')=>push('<path d="'+d+'" fill="'+fill+'" stroke="'+line+'" stroke-width="'+lw+'" stroke-linejoin="round" stroke-linecap="round"'+more+'/>');
 const rule=(x1,y1,x2,y2,color,lw=.2)=>path('M'+x1+' '+y1+'L'+x2+' '+y2,'none',color,lw);
 const box=(a,b,c,d,fc,sc='none',lw=.2)=>path('M'+a+' '+b+'h'+c+'v'+d+'h-'+c+'Z',fc,sc,lw);
 const dot=(a,b,r,fc,sc='none',lw=.22)=>push('<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="'+fc+'" stroke="'+sc+'" stroke-width="'+lw+'"/>');
 const text=(a,b,t,z,c,face='Bold')=>{
  if(!t)return;
  push('<text x="'+n(a)+'" y="'+n(b)+'" font-family="Songti SC, STSong, SimSun, Noto Serif CJK SC, serif" font-size="'+z+'" text-anchor="middle" font-weight="'+(face==='Black'?900:face==='Song'?500:700)+'" data-face="'+face+'" fill="'+c+'">'+clean(t)+'</text>')
 };
 // 锦地做成四条实布，保留图画透明窗口，不依赖遮罩和偶奇填充。
 function surround(left,top,right,bottom,c){
  box(left,top,right-left,y-top,c);box(left,y,x-left,h,c);
  box(x+w,y,right-x-w,h,c);box(left,y+h,right-left,bottom-y-h,c)
 }
 surround(0,0,297,210,paper);
 surround(3.75,3.75,293.25,206.25,forest);
 // 固定经纬疏密、断丝和脱色点，翻册或打印都不改变纹理，也不消耗战役乱数。
 let patina=107609;
 const thread=()=>((patina=Math.imul(patina,1664525)+1013904223>>>0)>>>8)/16777216;
 function silk(a,b,w,h){
  const bands=['','','',''];
  for(let i=.08;i<w-.05;i+=.37+thread()*.13){
   const len=n(h*(.67+thread()*.32));
   bands[thread()>.47?0:1]+='M'+n(a+i)+' '+n(b+(h-len)*thread())+'v'+len
  }
  for(let i=.1;i<h-.1;i+=.32+thread()*.11){
   const len=n(w*(.77+thread()*.22));
   bands[thread()>.51?2:3]+='M'+n(a+(w-len)*thread())+' '+n(b+i)+'h'+len
  }
  bands.forEach((d,j)=>path(d,'none',j%2?'#f5d596':'#543419',j<2?0.105:0.15,' opacity="'+(j<2?'.17':'.13')+'"'))
 }
 silk(0,0,297,y-.2);silk(0,y+h+.25,297,20.75);
 silk(0,y,x-.2,h);silk(x+w+.2,y,x-.2,h);
 function wearEdge(length){
  const fade=['','',''];
  for(let j=0;j<length*1.18;j++){
   const p=n(thread()*(length-5)+.1),q=n(thread()**2*7+.04),len=n(thread()*thread()*4+.2);
   fade[j%3]+='M'+p+' '+q+'l'+len+' '+n(thread()*.14-.07)
  }
  fade.forEach((d,j)=>path(d,'none',j===1?'#f6dba3':'#624421',[.18,.28,.5][j],' opacity="'+['.35','.24','.19'][j]+'"'));
  path('M.18 .33H'+(length-.18),'none','#886038',.55,' opacity=".65"');
  path('M.3 1.2H'+(length-.3),'none','#b28b51',.22,' opacity=".7"')
 }
 wearEdge(297);
 group('translate(0 210) scale(1 -1)',()=>wearEdge(297));
 group('translate(0 210) rotate(-90 0 0)',()=>wearEdge(210));
 group('translate(297 0) rotate(90 0 0)',()=>wearEdge(210));
 box(3.22,3.22,290.56,203.56,'none',bronze,.28);
 box(4.22,4.22,288.56,201.56,'none',gold,.27);
 // 上下的连续回纹带。横向两条分别向里折返，山水一侧始终留出细金边。
 function meander(length){
  const repeats=Math.floor(length/5.1),step=length/repeats;
  let d='';
  for(let i=0;i<repeats;i++)d+='M'+n(i*step)+' 0v1.7h2.75V.5h-1.9v.55h1.13M'+n(i*step+2.75)+' 1.7h'+n(step-2.75)+'V0h-1.42v1';
  path(d,'none',gold,.18);
  rule(0,-.39,length,-.39,bronze,.16);rule(0,2.1,length,2.1,bronze,.16)
 }
 group('translate(14 5.18)',()=>meander(269));
 group('translate(14 196.56) scale(1 -1)',()=>meander(269));
 // 侧边织带采用两股交菱，内收一线，给甲乙和列签让出字口。
 for(const [a,sx] of [[4.88,1],[292.12,-1]])group('translate('+a+' 14) scale('+sx+' 1)',()=>{
  let t='';
  for(let i=0;i<46;i++)t+='M0 '+n(i*3.8)+'l1.72 1.9l-1.72 1.9M1.72 '+n(i*3.8)+'l-1.72 1.9l1.72 1.9';
  path(t,'none',bronze,.2);rule(2.11,0,2.11,174.8,gold,.17)
 });
 // 四角海棠花心，云肩顺两边织带展开，所有装饰都止于画心之外。
 for(const [px,py,sx,sy] of [[4.6,4.6,1,1],[292.4,4.6,-1,1],[4.6,196.85,1,-1],[292.4,196.85,-1,-1]]){
  group('translate('+px+' '+py+') scale('+sx+' '+sy+')',()=>{
   path('M.1 .1H8.9V2.25C6.25 2.25 6.6 4.75 8.45 4.75H10.2C10.2 7.4 8.55 9.1 5.32 9.1C3.65 6.5 2.34 7.1 2.34 9.65H.1Z',jade,gold,.25);
   path('M1.1 8.9V1.05H8.4M8.95 5.75C8.75 7.55 6.08 8.55 5.05 7.02C4.43 6.09 5.29 5.37 6.15 5.95C6.52 6.2 6.63 6.6 6.2 6.8','none',light,.23);
   group('translate(3.8 3.8)',()=>{
    for(const angle of [0,90,180,270])group('rotate('+angle+' 0 0)',()=>path('M0 0C-1.18 -.95 -1.01 -1.8 0 -2.29C1.01 -1.8 1.18 -.95 0 0Z',light,bronze,.12));
    dot(0,0,.85,red,light,.22);dot(0,0,.28,light)
   })
  })
 }
 // 编号以暖白大字为主，两边如意头只绘在留白；旁列以菱花分行。
 function cloud(){
  path('M0 0C.8 -.4 1.12 -1.45 2.12 -1.48C3.58 -1.51 4.21 .3 3.17 .71C2.46 1 2.03 .38 2.47 -.01C2.7 -.2 2.94 -.16 3.04 .06M.24 .34C2.02 2.08 4 1.94 4.84 .44C5.63 -.72 6.93 -.68 7.61 -.12M4.86 .6H7.43','none',bronze,.24);
  path('M6.14 -1.34C7.29 -1.8 8.22 -1.62 9.1 -.53C7.89 -.94 6.97 -.68 6.14 -1.34Z',gold)
 }
 for(const [i,t] of [...cols].entries()){
  const px=x+(i+.5)*cw;
  for(const py of [10.89,192.04]){
   for(const sx of [-1,1])group('translate('+n(px+sx*4.46)+' '+py+') scale('+sx+' 1)',cloud);
   text(px,py+1.61,t,4.9,ivory,'Black')
  }
 }
 for(const [i,t] of [...rows].entries()){
  const py=y+(i+.5)*ch;
  for(const px of [10.14,286.86]){
   for(const sy of [-1,1])group('translate('+px+' '+n(py+sy*4.56)+') rotate('+(sy*90)+' 0 0)',cloud);
   text(px,py+1.56,t,4.83,ivory,'Black')
  }
 }
 box(x-.42,y-.43,w+.84,h+.86,'none',gold,.31);
 box(x,y,w,h,'none',dark,.32);
 // 内格双线共用同一套短划，对岸边高光及深色屋顶保持可见。
 let grid='';
 for(let j=1;j<cols.length;j++)grid+='M'+(x+cw*j)+' '+y+'v'+(j===cols.length-1?h-ch:h);
 for(let i=1;i<rows.length;i++)grid+='M'+x+' '+(y+ch*i)+'h'+w;
 path(grid,'none',ivory,.58,' opacity=".32" stroke-dasharray=".96 1.4"');
 path(grid,'none',dark,.255,' opacity=".38" stroke-dasharray=".96 1.4"');
 for(let j=1;j<cols.length;j++)for(let i=1;i<rows.length;i++){
  const a=x+cw*j,b=y+ch*i;
  dot(a,b,.85,ivory,dark,.16);dot(a,b,.48,forest)
 }
 // 横地签仅使用 stampRegions 提供的裁定尺寸，避免与关号相撞。
 for(const r of stampRegions()){
  const {x:a,y:b,name,w:rw,h:rh}=r,A=n(a-rw/2),B=n(b-rh/2),special=!r.ks.length;
  box(A,B,rw,rh,special?red:dark,light,.28);
  box(n(A+.47),n(B+.45),n(rw-.94),n(rh-.9),'none',special?ivory:bronze,.14);
  text(a,b+1.04,stampPlace(name),3.06,ivory,'Black')
 }
 // 题签与方位盘共占己八、己九。北针落朱砂，字始终正立。
 group('translate(225 162.35)',()=>{
  path('M2 0H29.5Q29.5 2 31.5 2V22.3Q29.5 22.3 29.5 24.3H2Q2 22.3 0 22.3V2Q2 2 2 0Z',dark,light,.38);
  path('M2.9 1.02H28.6Q28.6 2.9 30.47 2.9V21.4Q28.6 21.4 28.6 23.28H2.9Q2.9 21.4 1.02 21.4V2.9Q2.9 2.9 2.9 1.02Z',ivory,bronze,.24);
  silk(2.1,2.2,27.3,19.8);
  rule(2.75,6.57,28.75,6.57,bronze,.19);
  rule(2.75,13.77,28.75,13.77,bronze,.19);
  // 双侧卷潮托住小印。
  for(const [a,sx] of [[3.5,1],[28,-1]])group('translate('+a+' 18.55) scale('+sx+' 1)',()=>{
   path('M0 1.43C1.67 .92 2.17 -2.65 5.07 -2.17C7.03 -1.87 7.06 .29 5.72 .72C4.5 1.1 3.73 -.27 4.71 -.86C5.09 -1.09 5.6 -.93 5.59 -.48M.42 2.18C2.94 1.97 3.22 -1.81 4.76 -2M2.15 2.62C2.97 2.6 3.43 1.53 4.02 1.54C5.14 1.58 5.84 3.02 8.12 -.6M.24 -.03C.4 -1.2 1.25 -2.09 2.51 -2.5','none',bronze,.25);
   dot(1.85,-1.21,.27,red);dot(6.87,1.78,.35,red)
  });
  box(12.07,14.71,7.36,7.39,red);
  box(12.42,15.06,6.66,6.69,'none',ivory,.16)
 });
 text(240.75,167.81,'同 舟 五 年',2.94,'#78512e');
 text(240.75,174.15,'廣州城行旅圖',4.53,dark,'Black');
 for(const [j,c] of [...'廣州無潮'].entries())text(242.22-2.96*Math.floor(j/2),180.38+(j%2)*2.96,c,2.76,ivory,'Black');
 const cx=269.86,cy=174.5;
 group('translate('+cx+' '+cy+')',()=>{
  dot(0,0,12.84,'#493d2b',ivory,.3);
  dot(0,0,12.43,bronze,dark,.2);
  dot(0,0,12.02,'#26352d',light,.18);
  dot(0,0,6.86,'#a88041',paper,.23);
  dot(0,0,6.34,'#e9d49f',dark,.18);
  for(let j=0;j<32;j++)group('rotate('+(j*11.25)+' 0 0)',()=>{
   rule(0,-6.06,0,j%4?-5.45:-5.04,forest,j%4?0.16:0.28)
  });
  for(let j=0;j<4;j++)group('rotate('+(45+j*90)+' 0 0)',()=>{
   path('M0 -11.42L.78 -9.59L0 -7.5L-.78 -9.59Z',bronze,light,.19);
   dot(0,-9.53,.3,dark);
   for(const s of [-1,1])group('scale('+s+' 1)',()=>{
    path('M3.17 -10.92C1.88 -10.51 .49 -9.2 1.85 -8.18C2.72 -7.53 4.24 -8.66 3.25 -9.18C2.9 -9.35 2.43 -9 2.58 -8.65','none',gold,.18)
   });
   path('M0 -4.41L1.06 -1.24L0 -.28L-1.06 -1.24Z',bronze,dark,.14)
  });
  for(let j=0;j<4;j++)group('rotate('+(90*j)+' 0 0)',()=>{
   path('M0 -6.14L1.28 -1.32L0 0Z',j===0?'#c0492b':dark,dark,.11);
   path('M0 -6.14L-1.28 -1.32L0 0Z',j===0?red:light,dark,.11)
  });
  dot(0,0,1.41,dark,gold,.3);dot(0,0,.76,red,paper,.16)
 });
 text(cx,cy-7.73,'北',4.52,'#ffe3a6','Black');
 text(cx,cy+11.02,'南',4.52,ivory,'Black');
 text(cx-9.49,cy+1.51,'西',4.39,ivory,'Black');
 text(cx+9.49,cy+1.51,'東',4.39,ivory,'Black');
 // 只保留五年行程。印本留线待记，完成当年主线方可钤记，分支任选其一，委托不作前置。
 box(4.56,197.22,287.88,8.69,'#eddbb1',bronze,.28);silk(4.8,197.5,287.4,8.1);
 
 for(let j=0;j<5;j++){
  const a=33.5+j*57.5;
  if(j){
   group('translate('+n(a-28.75)+' 201.55)',()=>{
    path('M0 -3.28V-1.48M0 1.48V3.28','none',bronze,.26);
    path('M0 -1.48L.91 0L0 1.48L-.91 0Z',forest,bronze,.19);dot(0,0,.32,ivory)
   })
  }
  for(const side of [-1,1])group('translate('+n(a+side*22.55)+' 201.55) scale('+(-side*.69)+' .69)',cloud);

  text(a-7.85,202.84,'第'+'一二三四五'[j]+'年',3.93,dark,'Black');
  dot(a,201.55,.77,stampInk(j+1),bronze,.16);
  if(done||counts[j]){
   box(a+3,198.45,11,6.1,red,bronze,.2);
   box(a+3.35,198.8,10.3,5.4,'none',ivory,.13);
   text(a+8.5,202.74,'已渡',3.56,ivory,'Black')
  }else rule(a+2.3,203.42,a+14.65,203.42,bronze,.19)
 }
 push('</svg>');return v.join('')
}

