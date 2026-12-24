// 航程使用内部关卡键。展示编号始终交给 label；甲、乙路线共享一个关位。
// 正式档只读真实结案记录。测试直达只设置本场提示和必要的代办动作。
function modeLab(b){return b?.vault?.free===true}
function modeOwner(b,k){return modeLab(b)?-1:taleOwner(k)}
function modeCrossing(b,k){return !modeLab(b)&&k===25?b?.crossing||null:null}
const modeRoute=[29,...mainPath,18];
function modePassed(b,k){
 if(k===29)return !!b.harbor?.[29];
 if(k===18)return !!(b.storyFinal||b.records?.[18]);
 return cleared(b,k)
}
function modeNext(b){
 return modeRoute.find(k=>!modePassed(b,k))??null
}
const originalChapterLock=chapterLock;
function modeLock(b,k){
 if(!Number.isInteger(k)||!CASES[k])return '未找到这场任务';
 if(modeLab(b))return '';
 if(k===29)return '';
 if(!modePassed(b,29))return '先通过序章「沉船夜」';
 if(curseMission(k))return curseStage(b)>=k-46?'':'先完成「'+CASES[k-1].title+'」';
 const pos=modeRoute.indexOf(forkOf(k));
 // 个人篇按所属年开放。文榫委托、断缆与虎战、井边辨声仍走原有剧情条件。
 const start=pos>=0?pos:modeRoute.indexOf(YEARS[yearOf(k)][0]);
 const next=modeNext(b);
 if(next!==null&&modeRoute.indexOf(next)<start){
  return '先通过 '+label(next)+(forkOptions(next).length===2?' 或 '+label(next+1):'「'+CASES[next].title+'」')
 }
 return originalChapterLock(b,k)
}
chapterLock=modeLock;
const modeCampaignAway=awayReason,modeCampaignMuster=muster;
awayReason=function(k,i,b){
 if(!activeCrew.includes(i))return '不在出战名册';
 return modeLab(b)?'':modeCampaignAway(k,i,b)
};
allowedCrew=function(k,i,b){return activeCrew.includes(i)&&!awayReason(k,i,b)};
muster=function(k,team,b){
 if(!Array.isArray(team)||!validParty(team)||modeLock(b,k))return false;
 if(modeLab(b))return team.length>=minimumTeam(k)&&team.every(i=>allowedCrew(k,i,b));
 return modeCampaignMuster(k,team,b)
};
const modeLaunch=newGame,modeScenes=sceneActions,modeSettle=stampResults;
newGame=function(k,b=initBook(),party=b.party){
 const why=modeLock(b,k);if(why)throw Error(why);
 if(!modeLab(b)){
  const g=modeLaunch(k,b,party);g.curseStage=curseStage(b);return g
 }
 // 旧版会在入口自动套用上场队伍及剩余血量。仅本次直达忽略，保留原始快照。
 const g=modeLaunch(k,k===25&&b.crossing?{...b,crossing:null}:b,party);
 g.curseStage=curseMission(k)?k-46:curseStage(b);
 if(k===25&&!party.includes(2)){
  g.labWhistle=true;log(g,'测试直达 · 梁穗未出战，由首位站立船员代吹竹哨并回应。')
 }
 if(k===32&&!b.harbor?.voice)log(g,'测试直达 · 本场按逐户辨声，轮换两人应名。');
 return g
};
// 同一档可在几处战场之间往返；恢复未完战场时使用全队当前能力。
const resumeBeforeRedTide=upgradeSave;
upgradeSave=function(g,b){
 const restored=resumeBeforeRedTide(g,b);
 if(b&&!restored.result)restored.curseStage=modeLab(b)&&curseMission(restored.k)?restored.k-46:curseStage(b);
 return restored
};
sceneActions=function(g,add){
 modeScenes(g,add);
 if(g.k!==25||!g.labWhistle||actor(g)!==g.crew.find(h=>h.hp))return;
 if(!has(g,'D2'))add('D2','代吹竹哨','D2',1);
 else if(!has(g,'E5'))add('E5','代为回应','E5',2)
};
// 直达个人下章且未打前章时允许查看本场分歧，不伪造上章战绩、个人结局或永久奖励。
stampResults=function(g,b){
 const v=g.result;if(!v||v.paid)return;
 if(curseMission(g.k)){
  const k=g.k,expected=k-46,stage=curseStage(b);
  Object.assign(v,{paid:true,income:0,gifts:[],level:teamLevel(b),up:false});
  if(!v.win)return;
  if(stage===expected){
   b.records[k]={红线:expected+1};
   v.gifts.push(['第一道红线 · 全队习得软甲防护','第二道红线 · 习得水下战斗，水域困难格按平地移动；可闭气穿越水道','第三道红线成鳃 · 异化稳定，全队可在深水停留办事'][expected]);
  }else if(stage>expected)v.gifts.push('重温 · 本关红线已记，数量保持');
  else v.gifts.push('单关试演 · 请按顺序完成三关以保留能力');
  return
 }
 const autoVoice=modeLab(b)&&g.k===32&&!b.harbor?.voice;
 modeSettle(g,b);
 // 逐户只为本局提供默认动作，返港后仍可在井边自由选择辨声方式。
 if(autoVoice&&b.harbor)delete b.harbor.voice;
 if(!modeLab(b)||!v.win||![25,32].includes(g.k))return;
 const i=taleOwner(g.k),t=tales[i];
 if(!g.crew.some(h=>h.hid===i)||taleEnd(b,i))return;
 const branch=t.test(g)?0:1;
 v.labEnding=t.ends[branch][1];
 v.gifts=v.gifts.filter(s=>s!=='请先携主角完成个人上章，再挑战下章');
 v.gifts.push('测试直达 · '+v.labEnding+'。完成个人前章后再结案可领取奖励。')
};

