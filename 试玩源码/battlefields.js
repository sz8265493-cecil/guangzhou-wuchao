// 每行以两字母标出岸线，多个区间表示栈桥断口。只给地图内的格子寻路。
const country={
 堤:'AG AI AJ AI AH AH BH CF',峡:'AI AH AG AG AH AJ CI DH',渡:'AH AJ AI AI AH AH BH DG',
 石:'AI AK AK AI AH AI CI FH',泉:'AI AJ AH AH AI AJ CG DF',港:'AI AJ AK AI AJ AI CH DE',
 鳄:'BI AK AL AK AJ AK BJ CH',钟:'AH AJ AK AI AJ AK BH CE',巷:'AG AI AH AK AJ AI BH DF',
 门:'AI AK AJ AI AK AJ BI EH',野:'AJ AL AL AL AK AL AK BI DH',营:'AK AL AK AJ AL AK BJ EG',
 祠:'BH AI AK AJ AI AI CH DF',溪:'AI AJ AG AI AK AJ BI DG',林:'AG AJ AK AI AJ AK CI FH',
 岸:'BH AJ AK AK AJ AJ AG BD',船:'BG AJ AL AK AI AH BG CE',井:'AI AK AJ AI AH AJ BI DG',帆:'AJ AK AI AH AJ AI BH EG',滩:'AH AJ AK AI AJ AK BJ DH'
};
const fieldPlan=[
 // 地貌、地点、实心障碍、缓行格、不可落脚的水面或缺口、额外部署、走法提示
 ['堤','石门斜堤','H2 H6','G5','H4','2I3','沿堤抄尺，南侧浅滩可以绕过乱石。'],
 ['堤','退潮尺滩','G1 H6','H3 G6','I2 H4','1I3 3H5','湿册向南漂，滩泥会截断赶路。'],
 ['峡','双缆峡口','H1 G6','F6','F3 G4','1I1 3H6','峡心断开，两端各有一段背水小径。'],
 ['峡','梆楼旧渡','H6 G3','G5','F3','1I6 2H1','北路上梆楼，沿南岸等粮舟。'],
 null,
 ['石','端溪采石场','H2 I4 F7','G5 H6','I2','0I1 1J3 3H4','东坡能绕过工头，碎石坡走不快。'],
 ['石','石场绞盘道','G3 H5 I2','H4 F7','K3','','从东坡下矿，石楔拆开后可抄近路。'],
 ['渡','新会灯埠','G3 H6','F6','H2 H3','1J2 2H5','北栈桥断了，灯旁有近路。'],
 ['渡','渡牌双栈','H2 H6','G5','F3 G3','1J2 3H5','栈桥分叉，粮舟沿南岸逐轮靠近。'],
 ['泉','蒲涧泉眼','G2 G5 H6','I2','F3','1I6 3H4','两股溪水在合瓮处汇合，泥岸会截步。'],
 ['泉','石沟回水湾','G1 G4 G5','G3 H6','G2','','污水轮流漫过上下游，利用东边坡道。'],
 ['港','雾港长栈','I2 H4 H6','G6','F3 H3','0I1 1J5 3I3','中段栈道缺口可从上下两侧绕行。'],
 null,
 ['鳄','披楼鳄 · 两岸急汛','H1 I6 J3','F7 I2','D7 E7 J4 K3','1G1 2F6','北、南两束分列断闸。第 2、4 轮第 2、4 行向西冲。第 2 轮末 D 列以东含 D 列受浪伤。'],
 ['钟','双钟城楼','G3 H4 H6','F6','I3','0H3 2J2','沿钟楼两翼绕行，回更台时留人接应。'],
 ['巷','水巷双门','C1 F3 G4 G2 H5','G6','I4','0H4 1I2 3J5','横巷受阻，上下两户各走一座门。'],
 ['门','倒城井道','G2 H4 F7','H6','I3','0G3 2J2 3I5','避开塌墙与积水，从两翼赶往井口。'],
 ['野','破城 · 外郭旷野','D1 F4 G2 H5 J3 J7','E2 G6 H4 I4 I5','K2 L6','0J2 1I7 2H3 3I3','拒马挡路且遮挡视线。中路有壕沟，进入即停。北侧缺口与南翼长道可绕到主祭身后。'],
 ['营','护民 · 城南军营','F2 H4 I6 J2','G4 H6','J3','0F4 1F5 2I2 3H7 4I4 5H3','营垒分隔追兵，前哨在 F4、F5。西巷通往 B3 小渡和 B6 递状处。'],
 ['堤','石门修堤','H2 H6','F6','H4','0G1 1H5 2I3','同一条堤，退水后尺座旁露出新泥。'],
 ['峡','石峡浮桥','G2 H6','G5','E3','1I6','自南向北登桥，过河后回守桥头。'],
 ['石','灰窑缺口','G4 H1 I3','F7','H5','0H3 1G6 2J2','坡顶能下到两道石缝，避开灰坑。'],
 ['渡','断绳船坞','H2 G5','H3','F3','0H5 1I2','顺绳找断口，南路会被潮水浸湿。'],
 ['祠','双廊祠堂','H2 G5 G6','F6','I4','','两廊通往后院，断门是否打开取决于旧证。'],
 ['溪','单耳虎 · 隔溪','G1 H5','G6','D7 D8','','溪心只有两处浅口，可在两处岸头堵截。'],
 ['林','单耳虎 · 榕林','F1 H3 F6 H5','E7 F3','I5','','榕根形成遮挡，留意猛虎掉头。'],
 ['港','夜泊双锚','G3 H5','I2','F3 I3','0H4 1I5 3J3','锚地间有断栈，分两路靠近。'],
 ['渡','两岸药埠','H2 G3','G5','D3 D4','0H3 1H5 2I2','河心缺两段桥，沿两座桥头同时送药。'],
 ['港','舶窗旧栈','G3 H5','G6','F3 I3','0H3 1J5 3I1','旧锚地再访，窗边滩泥已经退去。'],
 ['岸','扶胥潮滩 · 左海右岸','','','','','A 列为浅海，B、C 列为沙滩。绿边是集合区，追兵从右侧岸上逼近。'],
 ['井','庙井月台','F2 H5','I3','G4','0J2 1I6 2H3','井台遮挡视线，绕廊取簿，退回庙前。'],
 ['帆','帆棚织坊','H2 G4','G6','H5','0I3 1G1 2H6','帆架之间留有斜巷，带梭从南面折回。'],
 ['滩','潮退沙洲','G2 H6','G5 H3','F3 G3','0I2 1I7 2H5','中央深水不能落脚，从两座沙洲接近。']
];
const words=x=>x?x.split(' '):[];
const fields=fieldPlan.map((row,k)=>{
 if(!row)return null;
 const [kind,name,block,soft,gaps,deploy,tip]=row,rows=country[kind].split(' ');
 const cells=lands[0].filter(c=>{const span=rows[c[1]-1];return span&&span[0]<=c[0]&&span[1]>=c[0]&&!words(gaps).includes(c)});
 const W=Math.max(...cells.map(c=>cache[c][0]))*100+150,H=(rows.length-1)*86.603+167;
 return {kind,name,cells,W,H,tip,block:words(block),soft:words(soft),deploy:words(deploy)}
});
const fieldCells=s=>s.b?lands[1]:fields[s.k]?.cells||lands[0].filter(c=>c[0]<='G'&&+c[1]<=6);
const coastalSetup=setupScene;
setupScene=function(g){
 coastalSetup(g);
 const f=fields[g.k];if(!f)return;
 g.walls=[...new Set([...g.walls,...f.block])].filter(c=>f.cells.includes(c));g.mud=[...new Set([...g.mud,...f.soft])];
 g.fieldVersion=1
};
for(const [k,f] of fields.entries())if(f){
 const roster=words(CASES[k].en);
 for(const code of f.deploy)roster[+code[0]]=code.slice(1)+roster[+code[0]][2];
 CASES[k].en=roster.join(' ')
}

// 每人一项本领、一项传承和一项进修。二选一的进修仍沿用原有存档。
const inheritance=[
 ['防守','甲胄许可','可穿窄袖铁札甲，穿戴时多 1 枚防御骰。'],
 ['远程','弩箭许可','可用双手弩，射程 4 格，静射也对弩生效。'],
 ['牵制','猎弓','每轮首次用角弓攻击，多掷 1 骰。'],
 ['运送','接应','每轮首次拾取或接人少花 1 精力。'],
 ['辅助','侍女连击','本轮未响铃时，首次相邻攻击自动追加 1 枚命中骰。连击与双铃每轮共用一次。'],
 ['强化','镇定','开启应变时，攻击命中换取失衡后额外获得 1 护。'],
 ['治疗','药理','治疗从回复 2 血提升为 3 血，扶起仍是 3 血。'],
 ['防守','护工','每场开局为自己与相邻同伴各加 1 护。'],
 ['驱邪','识鬼','每轮首次用桃木剑攻击鬼妖，命中要求降低 1。'],
 ['辅助','听远潮','听潮距离从 2 格提升到 3 格，仍需看得见目标。']
];
TRAITS[1][2]='本次行动未移动，用弓或弩隔至少两格攻击时重掷一枚失败骰。';
TRAITS[4][2]='花 1 精力让相邻同伴走至多两格，遇困难地形或游魂即停；有水下战斗天赋的同伴可继续涉水。侍女宰娜卜同格随行，每轮可花 1 精力摇响双铃，令两格内一个可见敌人失衡。';
function permitIssue(i,id,l){
 if(id!=='甲'&&id!=='弩')return '';
 const owner=id==='甲'?0:1;
 return i!==owner?'仅限'+ROSTER[owner][0]:l<3?'需 3 级'+inheritance[i][1]:''
}
const oldFleet=loadout;
loadout=function(g,b){
 oldFleet(g,b);
 for(const p of g.crew){
  for(const [slot,id] of Object.entries(p.kit))if(permitIssue(p.hid,id,g.level))p.kit[slot]='';
  p.r=reachFor(p.kit);
  if(p.kit.防==='甲')p.def++;
  if(p.hid===4)p.aide='宰娜卜'
 }
 const joiner=g.crew.find(h=>h.hid===7);
 if(!g.b&&joiner&&g.level>=3)for(const h of [joiner,...crewNear(g,joiner)]){
  addGuard(h);h.fresh=true
 }
};
// 隔溪、登船与攻城采用不同的出发线。旧局的坐标、装备和轮次保持不变。
const landings={
 1:'A1 B5 A3 C7',2:'B1 A6 A3 C7',3:'B5 C7 A4 D6',
 5:'B2 A5 A3 C7',6:'J2 H6 F1 G7',7:'A3 B6 A1 C7',
 8:'C1 B6 A2 D7',9:'A1 B5 A3 C7',10:'F1 G6 F2 F7',11:'B2 A6 A3 C7',
 13:'B1 B5 A3 C7',14:'A2 B6 A3 D7',15:'B2 A5 A3 C7',16:'A2 B6 A4 D7',
 17:'A2 C7 B4 E8',18:'A2 B5 A4 C7',19:'B2 A6 A3 C7',21:'A2 C7 A4 B6',
 22:'A2 C7 A4 A6',24:'B1 A5 A3 B7',25:'A2 C7 A4 B6',26:'A2 C7 A4 B6',
 27:'A3 C7 B2 A6',28:'A1 C7 B3 A6',29:'B3 A3 A4 B4',30:'A2 B6 C1 C7',
 31:'A2 C7 B3 A6',32:'B1 A6 A3 C7'
};
for(const [k,start] of Object.entries(landings))CASES[k].start=start;
CASES[13].items={甲棚:'G2',乙棚:'G6'};
CASES[17].obj.F3='祭坛';
