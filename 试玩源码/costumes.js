// 同一份图位表供人物册、素材索引与 A4 手涂小样使用。left、right 为整图横坐标，无镜像。
// 附属人物使用单独的字符串键，永远不写入可操作角色名单。
const costumeSheets={
 siblings:['沈氏姐弟 · 合扣',[1,0],1536,1024],
 river:['梁穗 · 听哨',[2],1536,1024],
 fars:['哈米德 · 双戒',[4],1024,1536],
 aider:['宰娜卜 · 月环',['aide'],1536,1024],
 ritual:['林守潮 · 听鼓',[8],1122,1402],
 silk:['阿绡 · 答哨',[9],1536,1024],
 craft:['刘玄真与陶阿慈 · 守卷与合药',[5,6],1536,1024]
};
const costumes={
 1:{name:'沈砚',bounds:[98,778,0,1024],mark:'左腕半扣 · 松绿军衣',colors:['松绿 454936','铁灰 454246','绳红 A23E28','旧铜 C99149'],
 note:'发髻下露出白领。背后露出箭羽，左腕收住半枚铜扣，直边朝向姐姐。',brush:'松绿只涂两袖和下摆。全甲一层铁灰，干扫上缘。腕绳涂红，半圆面点铜。'},
 0:{name:'沈照泉',bounds:[762,1442,0,1024],mark:'右腕半扣 · 朱红围巾',colors:['朱红 A13D26','靛墨 353242','铁灰 454246','旧铜 C99149'],
 note:'高马尾露出额角，围巾从肩上垂下。姐弟隔岸平视，矛尖比发顶高约一个头，长牌护在身侧。右腕留半枚铜扣，与弟弟左腕那半枚相合。',brush:'围巾和腕绳共用一笔朱红。披膊、身甲与腿裙连涂深铁灰，提亮最外层，省去逐片描边。'},
 2:{name:'梁穗',bounds:[0,758,0,1024],mark:'红头巾 · 膝上补布',colors:['深青 305051','赤陶 B5442C','浅赭 C28C50'],
 note:'一根粗辫垂到胸前，父亲的哨子贴着衣襟。抬腿时，膝上的补布最先露出来。',brush:'头巾整块铺红，膝上只留一方浅补布。哨子与补布同色，省掉针脚和挂线。'},
 4:{name:'哈米德',bounds:[0,1024,0,1536],mark:'巾上宝石 · 双戒',colors:['海青 163E41','骨白 E6C9A1','枣红 8D3325','旧铜 C99149'],
 note:'右手拄杖，缠巾上别一枚宝石。两枚戒指与巾石遥相呼应。',brush:'大袍一色，白巾和袖里共色。巾石留一粒青色高光，手上只点两处金色。'},
 aide:{name:'宰娜卜',bounds:[780,1536,0,1024],mark:'红披巾 · 月环',colors:['茜红 A23C27','姜黄 DB8A29','深靛 32324B','旧铜 C99149'],
 note:'披巾从头垂到身侧，短斜襟露出深靛宽裤。身侧的月环留出一道醒目的弧。',brush:'一整面茜红区分披巾和衣袖。袖口与宽裤同色，月环只扫外沿。'},
 8:{name:'林守潮',bounds:[0,1122,0,1402],mark:'木龙头 · 两执两背',colors:['砖红 9D3924','木棕 B57743','炭黑 413634'],
 note:'潮州女傩师的木龙头略宽于人头。四根龙爪木两根在手，两根贴背，短衣袖口收至手腕。',brush:'木龙头和四爪同一底色，只扫眉脊、吻端和爪尖。砖红衣身不画鳞片，绑腿和腰带同色。'},
 9:{name:'阿绡',bounds:[1024,1536,0,1024],mark:'软巾藏鳃 · 皂半臂',colors:['软白 EAD3B0','皂黑 383135','潮灰 838D86','蓝灰 3B5863'],
 note:'乌髻下留大眼睛。软巾绕过颈侧，日常把鳃藏严。乌黑短袖罩衫下露出白内袖，木梭贴在胸前。',brush:'先涂软巾和内袖，再压黑罩衫。整片裙摆只分两面明暗，鳃纹只在显形故事里出现。'},
 5:{name:'刘玄真',bounds:[0,755,0,1024],mark:'黑幞头 · 封筒',colors:['米白 E2C8A5','墨褐 493831','纸白 F7E9CE'],
 note:'幞头两翼横开，双手托住还未启封的竹筒。直缘一路落到足边。',brush:'先涂米白袍，再把幞头与直缘压深。筒口点一道浅色。'},
 6:{name:'陶阿慈',bounds:[755,1536,0,1024],mark:'艾绿外衫 · 合药臼',colors:['艾绿 75734D','麻白 E2C3A2','竹黄 C38A48','朱红 A13D26'],
 note:'乌髻收在脑后，白袖托起药臼，腰边带着药葫芦。',brush:'先把长裙和外衫连涂艾绿，内袖与围裙同色。用浅赭分别点出竹杵和葫芦。'},
};
for(const [key,[,ids,width,height]] of Object.entries(costumeSheets)){
 for(const id of ids)Object.assign(costumes[id],{key,width,height});
}
function costumeSwatches(c){
 return c.colors.map(entry=>{
  const [label,hex]=entry.split(' ');
  return '<span><i style="background:#'+hex+'"></i>'+label+'<small>#'+hex+'</small></span>'
 }).join('')
}
function costumePlate(id){
 const c=costumes[id], [x,x2]=c.bounds, w=x2-x;
 const style='--cut-w:'+w+';--cut-h:'+c.height+';--pan:'+(x/((c.width-w)||1)*100)+'%;--zoom:'+(c.width/w*100)+'%';
 const extra=id===8?' shouchao':id===9?' ax-full':id==='aide'?' zaynab':'';
 return '<span class="standing painted '+c.key+extra+'" data-costume="'+id+'" style="'+style+'" role="img" aria-label="'+c.name+'，'+c.mark+'"></span>';
}
