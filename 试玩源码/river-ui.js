// 简图用动作和图形区分人物、物品与地点。完整模式仍可核对原称和格号。
let mapDetails=false;
function mapWords(text){
 if(s.k!==18||mapDetails)return text;
 return text.replaceAll('汤妇','卖汤人').replaceAll('旧识','老相识').replaceAll('更簿','值班簿').replaceAll('押册','拘押册')
}
const evacuees=new Set(['上棚工','下棚工','近客','远客','守泉人','甲工','乙工','老妇','孩子','汤妇','阿庆','旧识','证人','船工','生还者','帆匠','甲棚','乙棚']);
const plainNames={
 0:{旧刻:'抄刻度',木尺:'抄木尺',水印:'抄水位',旗台:'报旗'},
 1:{旧尺:'查旧尺',刻楔:'查木楔',守帐:'抄名'},2:{北缆:'系北缆',南缆:'系南缆',缆灯:'点灯',岸亭:'安置'},
 3:{梆楼:'立旗',旧棚:'交簿'},5:{泊岸:'送上岸',上棚工:'北棚工',下棚工:'南棚工'},
 6:{上楔:'拆上楔',下楔:'拆下楔'},7:{近灯:'点近灯',远灯:'点远灯',渡棚:'送客'},
 8:{渡审:'盖印'},9:{试泉:'合水样'},10:{泉闸:'开闸',木塞:'拔塞',沟石:'抄号'},
 11:{甲工:'船工甲',乙工:'船工乙'},14:{东钟:'验东钟',西钟:'验西钟',更台:'报更'},
 15:{小院:'撤离',渡口:'撤离'},16:{北井:'封北井',南井:'封南井',门闩:'落闩',铜铃:'守铃'},
 17:{放归台:'交册',喊话:'劝离'},18:{汤妇:'卖汤人',旧识:'老相识',小渡:'送过江',递状:'交状纸',更簿:'值班簿',押册:'拘押册'},
 23:{西门:'送出门'},29:{船工:'老船工'},30:{庙门:'送回庙'}
};
function marker(g,c,o){
 if(!o)return null;
 const person=evacuees.has(o),item=g.items[o]===c||g.k===18&&proofs.includes(o);
 const name=plainNames[g.k]?.[o]||o;
 const done=has(g,c)||g.b&&g.bonds[c]?.length===2;
 if(done&&!mapDetails&&!item)return null;
 const kind=person?'人':item?'物':g.ghosts.includes(c)?'险':'地';
 const role=person?'待救':item?'可取':kind==='险'?'危险':'地点';
 const clr=({人:'#86f1c9',物:'#a8d9ff',地:'#ffda93',险:'#f69d86'})[kind];
 const shape=({人:'M16 3a6 6 0 1 0 0 12a6 6 0 1 0 0-12M5 29v-5c0-10 22-10 22 0v5Z',物:'M6 2h14l6 6v22H6ZM20 2v7h6M11 15h10M11 21h8',地:icons.flag,险:icons.wave})[kind];
 const icon='<g transform="translate(-16,-20)" stroke="'+clr+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="20" fill="#102727"/><path fill="none" d="'+(done?icons.check:shape)+'"/></g>';
 return {kind,role,clr,icon,title:role+' · '+o+(name!==o?'（'+name+'）':''),text:mapDetails?o:name};
}
function mapKey(g){
 const entries=[...Object.entries(g.obj),...Object.entries(g.items).map(([o,c])=>[c,o])];
 const groups={};
 for(const [c,o] of entries){
  if(g.k===18&&proofs.includes(o)&&has(g,o))continue;
  const m=marker(g,c,o);if(!m)continue;
  const key=m.kind==='人'?'要救的人':m.kind==='物'?'可以拿取':'任务地点';
  (groups[key]??=[]).push(c+' '+o+(o===m.text?'':'（'+m.text+'）'))
 }
 return Object.entries(groups).map(([name,items])=>'<p><b>'+name+'</b>　'+items.join('、')+'</p>').join('')+
 (spiritCells(g).length?'<p>游魂会让人停步，靠近后花 1 精力清除一枚。当前格位　'+spiritCells(g).join('、')+'</p>':'')
}
function limitMarks(g,objects){
 if(mapDetails)return;
 if(g.k===18&&!has(g,'递状')){
  // 去救人时先看三户和渡口。首次送达后再显示递状线，详图随时可查看。
  if(!witness(g))for(const c of ['D1','C6','B2','B6'])delete objects[c]
 }
 if(g.k===17)delete objects.F3;
 if(g.k===24)for(const c of Object.keys(objects))if(objects[c]?.endsWith('桥'))delete objects[c];
 if(g.k===14&&!has(g,'F2')&&!has(g,'F5'))delete objects[g.port||'B3'];
}
function tidePanel(g){
 const boss=tideBoss(g),step=g.tower.step,target=riverPath[step+1];
 const arriving=tideWave(g,g.round+1).map(t=>BEST[t][0]).join('、');
 return '<section class="mission surge"><h3>击退登楼鳄 <b>'+boss.hp+' / '+boss.max+' 血</b></h3>'+
 '<div class="tideHp"><i style="width:'+100*boss.hp/boss.max+'%"></i></div>'+
 '<div class="riverRoute">'+riverPath.map((c,i)=>'<b class="'+(step===i?'here':i===5?'gate':i<step?'past':'')+'">'+c+'</b>').join('')+'</div>'+
 '<p>'+(g.result?g.result.why:target==='C5'?'本轮最后机会！轮末城闸失守。':'轮末移到 '+target+'，到 C5 就输。')+'</p>'+
 '<p>攻击巨鳄需 '+boss.ac+'+　·　'+(tideGuard(g)?'击退援兵，巨鳄也失 1 血':'援兵已清')+'</p>'+
 (arriving?'<small>下轮　'+arriving+'</small>':'')+'</section>'
}
function riverPage(g,W){
 const e=tideBoss(g),x=XY(e.c)[0];
 return '<div class="sluice" aria-hidden="true"><div class="tidePage" style="left:'+(x-146)/W*100+'%"></div></div>'
}
function riverTile(g,c,x,y){
 const e=tideBoss(g),i=riverPath.indexOf(c),next=i===g.tower.step+1;
 let shape='';
 if(i>g.tower.step){
  shape='<polygon points="'+hex(0,0,54)+'" fill="'+(next?'#bb361983':'#ce6c291d')+'" stroke="'+(next?'#ffaf82':'#f5cc7a9c')+'" stroke-width="3"/>';
  if(c!=='C5')shape+='<path d="M15 -12L-5 0 15 12M-7 -12L-27 0 -7 12" fill="none" stroke="#ffcf9e" stroke-width="5"/>';
  if(next&&c!=='C5'&&!at(g,c))shape+='<text class="pt" text-anchor="middle" y="38">下一格</text>'
 }else if(e.hp&&allCells(e).includes(c)){
  shape='<polygon points="'+hex(0,0,54)+'" fill="#e29e3012" stroke="#e98b5c" stroke-dasharray="9 4" stroke-width="2"/>'
 }else if(g.mud.includes(c))shape=symbols.浪;
 return '<g transform="translate('+x+' '+y+')">'+shape+'</g>'
}
