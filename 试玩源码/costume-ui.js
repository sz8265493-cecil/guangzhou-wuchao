// 人物册、故事栏与随行档案共享当前正面稿。
fullPlate=costumePlate;
function costumeFolio(id,mode='one'){
 const c=costumes[id], [group,ids]=costumeSheets[c.key];
 const pair=mode==='group'&&ids.length>1;
 const title=pair?group:c.name+' · 行装';
 const art=pair?'<span role="img" aria-label="'+group+'" class="paintGroup '+c.key+'" style="aspect-ratio:'+c.width+'/'+c.height+'"></span>':
  costumePlate(id);
 const detail=pair?ids.map(i=>'<p><b>'+costumes[i].name+'</b>　'+costumes[i].mark+'</p>').join('')+
  (c.key==='siblings'?'<p>小时候，姐姐在弟弟腕上打过一个活扣。如今两人各系一段朱绳，沈砚左腕与沈照泉右腕的半枚铜扣，靠在一起恰好合圆。</p>':''):
  '<h3>'+c.mark+'</h3><p>'+c.note+'</p><div class="paintPalette">'+costumeSwatches(c)+'</div><p>'+c.brush+'</p>';
 const go=(m,t)=>btn('coat:'+id+','+m,t);
 const controls=(ids.length<2?'':pair?go('one','单人正面'):go('group',c.key==='siblings'?'姐弟合扣':'查看合图'))+
  btn('person:'+(id==='aide'?4:id),'返回角色','mainbtn');
 popup(title,'<div class="paintLayout">'+art+'<div class="paintCopy"><small>'+(pair?'同舟人物　／　正面合图':'模型手涂　／　正面')+'</small>'+detail+'<div class="paintActions">'+controls+'</div></div></div>',false);
 const el=$('pop').firstElementChild;
 el.classList.add('folio','paintFolio');
 el.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();command('person:'+(id==='aide'?4:id))}};
 el.querySelector('button').focus({preventScroll:true})
}
