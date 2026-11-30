import {FUSION_BASE,pveBalanceText} from './ancient-combat-balance.js';
import {mobileDevice} from './mobile-ui.js';
import {setTouchButtonContent,skillTouchIcon} from './touch-icons.js';
import {renderAuthorityPanel} from './ancient-authority-ui.js';
import {isAuthorityJob,AUTHORITY_DESCRIPTIONS,AUTHORITY_TYPES,AUTHORITY_BALANCE,TIME_LORD,authorityDamageCoefficients} from './ancient-authority.js';
import {FUSION_PASSIVES,FUSION_SCROLLS,FUSION_PASSIVE_REQUIREMENTS,ignitionEligible,passiveCost,passiveLevel} from './ancient-fusion-passives.js';
import {advancementDescription} from './ancient-advancement-descriptions.js';
import {ADVANCED_PROFESSIONS,ADVANCEMENT_KEYS,advancementCastKey} from './ancient-advanced-professions.js';
import {FUSION_DAMAGE_MULTIPLIER,fusionDamageMultiplier,masteryLevel,masteryCost,masteryPower,releasableSkeletons} from './ancient-mastery.js';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {ancientKeyLabel,ancientBindingVersion} from './ancient-input-settings.js';
import {renderBranchPanel} from './ancient-branch-ui.js?v=20261017-guide-position-1';
import {PROFESSIONS,PROFESSION_FUSIONS,FUSION_SKILL_REQUIREMENT,isFusionJob,isFusionSkill,SKILLS,skillBook,skillTrainingCost,skillDescription,skillDamagePreview,activeSkill} from './ancient-skills.js?v=20261109-cast-range-60';
import {renderAscensionPanel} from './ancient-ascension-ui.js?v=ascension-entry';
import {openSkillPreview} from './ancient-skill-preview.js?v=advancement';
import {isHoly,holyPower,holyName,holySkillDetails,ascensionEligible,ascensionProgress} from './ancient-ascension.js?v=20261014-new-professions-1';
import {ancientGearStats,ancientSkillDamage} from './ancient-gear.js';
import {equippedAncientSkin} from './ancient-skins.js';
export function createAncientSkillUI({getProfile,getPlayer,en,action,cast,slot,request,join,open}){
 const L=(zh,english)=>en()?english:zh,el=(tag,text,parent)=>{const n=document.createElement(tag);n.textContent=text;parent?.append(n);return n},btn=(text,fn,parent)=>{const n=el('button',text,parent);n.type='button';n.onclick=e=>{if(mobileDevice&&e.detail>0&&n.closest('#ancientSkillHud'))return;fn(e)};n.onpointerdown=e=>{if(!mobileDevice||e.pointerType!=='touch'||!n.closest('#ancientSkillHud')||n.disabled)return;e.preventDefault();e.stopPropagation();fn(e)};return n};
 const hud=el('div','',document.getElementById('ancientHud'));hud.id='ancientSkillHud';const bar=el('div','',hud);bar.className='ancientSkillBar';const buttons=new Map();const tools=el('div','',hud);tools.className='ancientSkillTools';const hint=el('small','',hud);let lastJob='',lastTools='',lastDraw=0;
 const descriptions={
  shadowblade:['位移多，能打完撤回。','需要瞄准和把握返回时机。','Dash in and retreat quickly.','Requires aim and well-timed returns.'],
  stonewright:['范围控制强，适合成群敌人。','重击有蓄力，移动目标容易躲开。','Controls groups with wide attacks.','Heavy attacks take time to land.'],
  swordsman:['连斩和巨剑能快速打出爆发。','缺少回复，打空后要等冷却。','Combines rapid cuts with heavy burst.','Little healing and costly misses.'],
  warrior:['回血和增伤适合近身作战。','狂暴时受到的伤害也会增加。','Healing and buffs support close combat.','Rage also increases damage taken.'],
  summoner:['铁甲兽能帮你打怪和吸引火力。','要管理召唤兽和技能印记。','Your beast fights alongside you.','Requires managing the beast and its marks.'],
  ice:['减速和护甲能缓解被围攻的压力。','持续范围技能需要敌人留在原地。','Slows enemies and reduces incoming damage.','Persistent attacks need enemies to stay in range.'],
  fire:['持续火焰能覆盖一片区域。','敌人离开火焰后，持续伤害会落空。','Keeps an area burning for sustained damage.','Mobile enemies can leave the flames.'],
  lightning:['连锁攻击适合成群敌人，也能快速位移。','敌人分得太开时，连锁效果会变弱。','Chains through groups and moves quickly.','Chains lose value against scattered foes.'],
  curse:['能削弱敌人，也能靠汲取回血。','先挂诅咒再输出才能发挥强度。','Weakens enemies and steals health.','Works best after setting up a curse.'],
 };
 const types={
  shadowstep:[1,3],shadowreturn:[1,3],nightfall:[1,2],riftblade:[0],
  faultline:[1],stoneprison:[1],mountainfall:[1],stonefist:[1],
  triplecut:[0],swordrain:[1],phantomblade:[0],swordwave:[0],
  vitality:[2,4],power:[1,2],rage:[1,2],slash:[1],
  summon:[2],weaken:[0],transform:[2],soulbolt:[0],
  icebolt:[0],icearmor:[1,2],blizzard:[1],frostburst:[1],
  firewave:[1],firestorm:[1],inferno:[1],firebolt:[0],
  chain:[1],haste:[1,2,3],storm:[1],tempest:[1],hex:[0],drain:[0,4],doom:[1],
 };
 const fusionDescriptions={
  raiseSkeleton:['储备一只骷髅战士并获得3点精通。储备上限为技能等级²。','Raise one reserve skeleton and gain 3 mastery. Reserve capacity is skill level².'],
  unleashLegion:['在场上限为召唤等级² + 2。骷髅必须贴近目标才能攻击，军团越大，额外攻击收益越低。','Active capacity is Raise Skeleton level squared plus 2. Skeletons attack at close range. Larger armies gain progressively less extra damage per slot.'],
  consumeSoul:['持续期间击杀符合等级条件的敌人，永久强化骷髅，并按吞噬强度获得精通。','Qualifying kills permanently strengthen your skeletons and grant mastery based on the strength gained.'],
  necropolis:['至少3只骷髅在场时，可将全部在场骷髅合成一只巨型骷髅。继承总生命上限的125%和总攻击的90%，继续占用原有名额。','Fuse all active skeletons into one giant at a minimum of three. It inherits 125% of their total max HP and 90% of their combined attack.'],
  prism:['单体 420% 攻击，概率触发多种元素，连锁余震造成75%伤害。立即回复实伤7.5%，减伤20%持续4秒。','420% single-target damage with elemental procs and a 75% Arc Echo. Heal 7.5% of damage and gain 20% reduction for 4s.'],
  judgment:[`目标周围12米造成${FUSION_BASE.judgment*100}%攻击，概率触发元素，回复实伤10%，减伤35%持续4秒。`,`${FUSION_BASE.judgment*100}% damage within 12m of the target, elemental procs, 10% healing and 35% reduction for 4s.`],
  erosion:[`立即造成${FUSION_BASE.erosion.hit*100}%攻击，随后7秒内目标受伤+20%、攻击和移速−15%，每秒造成${FUSION_BASE.erosion.tick*100}%攻击。`,`Deal ${FUSION_BASE.erosion.hit*100}% damage immediately. For 7s: target takes 20% more damage, loses 15% attack and speed, and takes ${FUSION_BASE.erosion.tick*100}% attack per second.`],
  siphon:[`持续6秒，主目标每秒受到${FUSION_BASE.siphon*100}%攻击伤害，距离自己最近的另外两只怪物各承受主目标25%的窃取伤害。实际伤害的18.75%回复生命。`,`For 6s, deal ${FUSION_BASE.siphon*100}% attack per second to the selected target and 25% of that damage to each of the two nearest other monsters. Heal for 18.75% of damage dealt.`],
  voidslash:['主目标600%攻击，周围4米受到65%溅射。标记目标，再次命中引爆为1000%。近处可自动选敌。','600% damage with 65% splash within 4m. Mark the target; the next hit detonates for 1000%. Nearby targets can be acquired automatically.'],
  riftassault:['一次突袭至目标身后，沿途550%攻击并留下印记。身后受阻时自动尝试目标前方，无目标可向前突进。','Dash once behind the target for 550% path damage and a mark. Fall back to its front if blocked, or dash forward with no target.'],
  voiddomain:['跟随自身12米领域持续8秒，每秒125%攻击，敌人减速35%，自身伤害+40%、移速+30%。','A 12m field follows you for 8s, dealing 125% damage per second. Enemies slow by 35%; gain 40% damage and 30% speed.'],
  execution:[`连续五斩，每斩${FUSION_BASE.execution.cut*100}%，期间短暂无敌。8米范围爆发${FUSION_BASE.execution.burst*100}%，每层印记额外${FUSION_BASE.execution.mark*100}%。常规单印记完整命中3750%基础倍率。`,`Five cuts for ${FUSION_BASE.execution.cut*100}% each with brief invulnerability, then a ${FUSION_BASE.execution.burst*100}% burst within 8m plus ${FUSION_BASE.execution.mark*100}% per mark. A standard single-mark combo totals 3750% base scaling.`],
  abysstouch:['360%攻击，侵蚀最多叠5层，每层每秒26%。','360% damage and up to five corruption stacks, each dealing 26% per second.'],
  devour:[`吞噬侵蚀，${FUSION_BASE.devour.hit*100}%攻击加每层${FUSION_BASE.devour.mark*100}%，回血35%；击杀传播。`,`Consume corruption for ${FUSION_BASE.devour.hit*100}% plus ${FUSION_BASE.devour.mark*100}% per stack. Heal 35% and spread on kill.`],
  descent:['消耗12%最大生命，生成8秒领域，压低敌方攻击并汲取生命。','Spend 12% max HP for an 8s field that weakens enemies and drains life.'],
  avatar:['消耗30深渊能量。化身持续10秒，持续失血并强化侵蚀与吸血。','Spend 30 Abyssal Energy. Transform for 10s, losing health while empowering corruption and lifesteal.'],
  temporalrift:['主目标480%攻击，6米内65%溅射。重复命中引爆为800%，降低攻击和移动。近处可自动选敌。','480% damage with 65% splash within 6m. Repeated hits detonate for 800% and weaken and slow the target. Nearby targeting assistance.'],
  chronoshift:['一次向前跃迁20米，起点7米范围造成340%攻击，落点8米范围造成260%攻击。','Shift forward 20m once. Deal 340% damage within 7m of departure and 260% within 8m of arrival.'],
  rewind:['立即恢复20%最大生命并造成8米范围280%攻击，然后记录状态。低于35%血量或窗口结束自动回溯，也可再次主动回溯；回溯时起点与返回位置各造成一次8米范围280%攻击伤害。','Heal 20% max HP and deal 280% damage within 8m, then record your state. Rewind automatically below 35% HP or at expiry, or recast manually. Rewinding deals one 280% damage hit within 8m at both departure and return positions.'],
  stasis:[`冻结14米内普通怪物4秒并延后结算伤害，每秒造成${FUSION_BASE.stasis*100}%攻击，完整命中2000%。首领大幅减速。`,`Freeze regular enemies within 14m for 4s and bank damage, dealing ${FUSION_BASE.stasis*100}% attack per second (2000% over all four ticks). Bosses are heavily slowed.`],
 };
 const fusionTypes={
  raiseSkeleton:['召唤','Summon'],unleashLegion:['召唤','Summon'],consumeSoul:['增益','Buff'],necropolis:['召唤','Summon'],
  prism:['单体 / 恢复 / 增益','Single target / Healing / Buff'],judgment:['群体 / 恢复 / 增益','Area / Healing / Buff'],erosion:['单体','Single target'],siphon:['群体 / 恢复','Area / Healing'],
  voidslash:['单体','Single target'],riftassault:['群体 / 位移','Area / Movement'],voiddomain:['群体 / 增益','Area / Buff'],execution:['群体 / 增益','Area / Buff'],
  abysstouch:['单体 / 恢复','Single target / Healing'],devour:['单体 / 恢复','Single target / Healing'],descent:['群体 / 恢复','Area / Healing'],avatar:['增益 / 恢复','Buff / Healing'],
  temporalrift:['单体','Single target'],chronoshift:['群体 / 位移','Area / Movement'],rewind:['恢复 / 位移','Healing / Movement'],stasis:['群体','Area'],
 };
 const selectedRoute=p=>ADVANCED_PROFESSIONS[p?.profession]?.find(route=>route.id===p.advancements?.[p.profession]?.route);
 const masteryGoal=level=>Math.ceil((25+level*level*12)*1.2);
 const fusionText=id=>L(...fusionDescriptions[id]);
 let ignitionOpen=false,otherProfessionsOpen=false;
 function renderIgnition(card,p){
  const entries=FUSION_PASSIVES[p.profession];
  if(!entries)return;
  const toggle=btn(L('被动点亮','Passive ignition'),()=>{
   ignitionOpen=!ignitionOpen;panel.hidden=!ignitionOpen;
   toggle.setAttribute('aria-expanded',String(ignitionOpen));
  },card);
  toggle.setAttribute('aria-expanded',String(ignitionOpen));
  const panel=el('section','',card);
  panel.hidden=!ignitionOpen;
  panel.className='ancientAscensionEntry';
  const art=el('div','',panel);art.className='ancientIgnitionArt';art.setAttribute('aria-hidden','true');
  const progressByStage=p.fusionPassives?.[p.profession]||{};
  const nextStage=entries.findIndex((_,index)=>!progressByStage[index]?.level);
  const grid=el('div','',panel);grid.className='ancientProfessionList';
  entries.forEach(([zh,eng,detail,detailEn],index)=>{
   const item=el('article','',grid);item.className='weaponCard';
   el('strong',L('第 '+(index+2)+' 次点亮','Ignition '+(index+2))+' · '+L(zh,eng),item);
   el('p',L(detail,detailEn),item);
   const progress=p.fusionPassives?.[p.profession]?.[index];
   if(progress){
    el('small',L('等级','Level')+' '+progress.level,item);
    if(progress.level<100){
     const bar=el('progress','',item);bar.max=passiveCost(progress.level,p.profession,index);bar.value=progress.points;
     el('small',progress.points+' / '+bar.max,item);
    }
    return;
   }
   const level=FUSION_PASSIVE_REQUIREMENTS[index];
   el('small',L('所有有等级的技能及此前点亮被动达到 '+level+' 级','All leveled skills and earlier passives must reach level '+level),item);
   if(index!==nextStage){
    el('p',L('未解锁 · 请先完成第 '+(index+1)+' 次点亮','Locked · Complete Ignition '+(index+1)+' first'),item);
    return;
   }
   const previous=FUSION_PASSIVE_REQUIREMENTS.slice(0,index).map((_,i)=>({
    name:entries[i][en()?1:0],rank:progressByStage[i]?.level||0,
   }));
   const skills=PROFESSIONS[p.profession].skills.filter(id=>id!=='unleashLegion').map(id=>({
    name:L(SKILLS[id].name,SKILLS[id].en),
    rank:p.advancements?.[p.profession]?.skills?.[SKILLS[id].key]?.level??masteryLevel(p,id),
   }));
   for(const {name,rank} of [...skills,...previous])if(rank<level)el('small',name+' · '+rank+' / '+level,item);
   const options=el('div','',item);options.className='ancientIgnitionScrolls';
   const eligible=ignitionEligible(p,index);
   for(const [id,scroll] of Object.entries(FUSION_SCROLLS)){
    const count=p.materials['supply:'+id]||0;
    const button=btn(L(scroll.name,scroll.en)+' · '+Math.round(scroll.odds[index]*100)+'% · ×'+count,async()=>{
     if(!window.confirm(L('消耗一张'+scroll.name+'尝试点亮？','Use one '+scroll.en+' to attempt ignition?')))return;
     for(const option of options.children)option.disabled=true;
     await action('igniteFusionPassive',{index,scroll:id});
    },options);
    button.disabled=!eligible||!count;
   }
  });
 }
 function renderProfessions(card){el('p',pveBalanceText(en()),card);
  const p=getProfile(), refresh=()=>{if(card.isConnected)open('professions')};
  el('h2',L('职业','Professions'),card);
  const currentJob=PROFESSIONS[p.profession],currentRoute=selectedRoute(p);
  if(currentJob){
   if(p.profession==='warrior')el('p',L('被动 · 近战专精：近战普通攻击伤害+300%（4倍），自动生效，不影响技能伤害。','Passive · Melee Mastery: melee basic attack damage +300% (4×). Always active; skill damage is unchanged.'),card);
   if(currentRoute){
    const count=p.materials['supply:rollback']||0;
    const reset=btn(L('回退当前分支','Revert current branch')+' · '+count,()=>{
     if(window.confirm(L('消耗1张职业回退卷轴，回退当前升华分支？','Use one scroll to revert your current advancement branch?')))void action('useSupply',{id:'rollback'});
    },card);
    reset.disabled=count<1;
    el('small',L('职业回退卷轴 · 商店10万远古金币','Profession Reversion Scroll · 100,000 Ancient Gold in the shop'),card);
   }
   el('h3',currentJob.icon+' '+L(currentJob.name,currentJob.en)+(currentRoute?' · '+L(...currentRoute.name):''),card);
   if(!currentRoute&&ADVANCED_PROFESSIONS[p.profession]?.length){
    el('h3',L('升华分支','Advancement paths'),card);
    const routes=el('div','',card);
    routes.className='ancientProfessionList';
    for(const route of ADVANCED_PROFESSIONS[p.profession]){
     const item=el('article','',routes);
     item.className='weaponCard';
     el('strong',L(...route.name),item);
     route.skills.forEach((name,index)=>{
      el('strong',ADVANCEMENT_KEYS[index]+' · '+L(...name),item);
      el('span',advancementDescription(route.id,index,en()),item);
     });
     el('small',advancementDescription(route.id,4,en()),item);
     btn(L('3D 技能与外观','3D skills and appearance'),()=>openSkillPreview(p.profession,{en,advancement:route}),item);
     if(isHoly(p))btn(L('选择此路线','Choose this path'),async()=>{
      if(window.confirm(L('确定选择升华路线 '+L(...route.name)+'？','Choose advancement path '+L(...route.name)+'?')))await action('chooseAdvancement',{route:route.id});
     },item);
    }
   }
  }
  if(p.profession){
   renderIgnition(card,p);
   render(card);
   btn(L('职业试炼','Profession Trials'),()=>open('trials'),card);
   if(!isAuthorityJob(p.profession)&&!ascensionProgress(p)?.holy){
    const trial=el('details','',card);trial.className='ancientAscensionEntry';trial.open=ascensionEligible(p)||!!ascensionProgress(p)?.permit;
    el('summary',L('圣级试炼','Holy Ascension Trial'),trial);
    renderAscensionPanel(trial,{getProfile,en,job:p.profession,request,join,refresh});
   }
   renderBranchPanel(card,{p,job:p.profession,en,action,refresh});
  }
  renderAuthorityPanel(card,{p,en,el,btn,action,request,join});
  const toggle=currentJob?btn(L('其他职业','Other professions'),()=>{
   otherProfessionsOpen=!otherProfessionsOpen;
   change.hidden=!otherProfessionsOpen;
   toggle.setAttribute('aria-expanded',String(!change.hidden));
  },card):null;
  const change=el('section','',card);
  change.className='ancientAscensionEntry';
  change.hidden=!!currentJob&&!otherProfessionsOpen;
  if(toggle){
   toggle.setAttribute('aria-expanded',String(!change.hidden));
   el('h3',L('转职','Change profession'),change);
   el('p',L('15级开放转职，每次消耗一本转职书。','Changing profession unlocks at level 15 and costs one change book.'),change);
  }
  const list=el('div','',change);list.className='ancientProfessionList';
  for(const [id,job] of Object.entries(PROFESSIONS)){
   if(isAuthorityJob(id)&&!p.authority?.[id]?.unlocked||id===p.profession||p.consumedJobs?.[id]||isFusionJob(id)&&!p.fusedJobs?.[id])continue;
   const item=el('article','',list);item.className='weaponCard';
   el('strong',job.icon+' '+L(job.name,job.en),item);
   const [good,bad,goodEn,badEn]=descriptions[id]||['自带圣级技能','融合会永久消耗配方职业','Holy skills unlocked','Fusion permanently consumes its source professions'];
   el('span',L('优点','Strength')+' · '+L(good,goodEn),item);
   el('small',L('缺点','Trade-off')+' · '+L(bad,badEn),item);
   const controls=el('div','',item);controls.className='ancientWorkspaceLinks';
   btn(L('3D 技能预览','3D skill preview'),()=>openSkillPreview(id,{en,level:3,skin:id===p.profession?equippedAncientSkin(p):undefined}),controls);
   const choose=btn(p.profession?L('转职','Change profession'):L('选择职业','Choose profession'),async()=>{
    choose.disabled=true;
    await action('chooseProfession',{job:id});
    if(choose.isConnected)choose.disabled=false;
   },controls);
   choose.disabled=!!p.profession&&(p.level<15||(p.materials['supply:transfer']||0)<1);
  }
  const fusion=el('details','',change);
  fusion.className='ancientAscensionEntry';
  el('summary',L('职业融合','Profession fusion'),fusion);
  const roles={
   elementalist:['多元素联动，能回血和减伤，缺少主动位移。','Combines elemental effects, healing and defense. No active dash.'],
   voidsword:['印记、突进和回撤组成爆发连招，恢复能力较弱。','Marks and dashes set up burst combos. Limited healing.'],
   necromancer:['积攒并派出骷髅军团，击杀可以永久强化骷髅。','Build a skeleton army and strengthen it permanently through kills.'],
   abyssal:['用生命换取持续输出，再从敌人身上汲取生命。','Trades health for sustained damage and steals it back.'],
   chrono:['靠时间锚点、回溯和静止改变战斗节奏，依赖释放时机。','Uses anchors, rewinds and stasis to control combat timing.'],
  };
  for(const [id, recipe] of Object.entries(PROFESSION_FUSIONS)){
   const item=el('article','',fusion);
   item.className='weaponCard';
   el('strong',L(recipe.name,recipe.en),item);
   el('span',L(...roles[id]),item);
   for(const source of recipe.sources){
    const job=PROFESSIONS[source];
    const trained=job.skills.filter(skill=>(p.skills?.[skill]||0)>=FUSION_SKILL_REQUIREMENT).length;
    el('small',L(job.name,job.en)+' · '+trained+'/'+job.skills.length+' '+L('个技能达到5级','skills at level 5'),item);
   }
   const ready=recipe.sources.every(source=>!p.consumedJobs?.[source]&&PROFESSIONS[source].skills.every(skill=>(p.skills?.[skill]||0)>=5));
   for(const skill of PROFESSIONS[id].skills)el('small',L(SKILLS[skill].name,SKILLS[skill].en)+' · '+fusionText(skill),item);
   const fuse=btn(p.fusedJobs?.[id]?L('已解锁','Unlocked'):L('融合并转职','Fuse and equip'),()=>{
    const sources=recipe.sources.map(source=>L(PROFESSIONS[source].name,PROFESSIONS[source].en)).join(' / ');
    const blocked=Object.entries(PROFESSION_FUSIONS).filter(([other,entry])=>other!==id&&!p.fusedJobs?.[other]&&entry.sources.every(source=>!p.consumedJobs?.[source])&&entry.sources.some(source=>recipe.sources.includes(source))).map(([,entry])=>L(entry.name,entry.en));
    const consequence=blocked.length?'\n'+L('将无法再融合 ','This will lock out ')+blocked.join(' / '):'';
    if(window.confirm(L('将永久消耗 ','Permanently consume ')+sources+consequence+'\n'+L('确认融合？','Continue?')))void action('fuseProfession',{job:id});
   },item);
   fuse.disabled=p.level<15||!ready||!!p.fusedJobs?.[id];
  }
 }
 function render(card){
  const p=getProfile(),job=PROFESSIONS[p.profession];
  el('h2',L('技能','Skills'),card);el('p',pveBalanceText(en()),card);
  if(!job){btn(L('选择职业','Choose profession'),()=>open('professions'),card);return}
  const list=el('div','',card);list.className='ancientSkillList';
  const route=selectedRoute(p);
  if(route){
   for(const [index,key] of ADVANCEMENT_KEYS.entries()){
    const skill=p.advancements[p.profession].skills[key],goal=masteryGoal(skill.level);
    const item=el('section','',list);item.className='weaponCard ancientSkillCard';
    el('strong',ancientKeyLabel('Key'+key,en())+' · '+L(...route.skills[index])+(route.id==='time-sovereign'&&key==='Z'?' ('+(getPlayer()?.skillRuntime?.advancedTime?.charges||0)+')':''),item);
    el('small',L('技能等级','Skill level')+' · '+skill.level,item);
    el('p',advancementDescription(route.id,index,en()),item);
    if(skill.level<100){
     const progress=el('progress','',item);progress.max=goal;progress.value=skill.points;
     progress.setAttribute('aria-label',L('技能精通进度','Mastery progress'));
     el('small',skill.points+' / '+goal,item);
    }
   }
   return;
  }

  for(const id of (isFusionJob(p.profession)?[...job.skills].sort((a,b)=>'XQZC'.indexOf(SKILLS[a].key)-'XQZC'.indexOf(SKILLS[b].key)):job.skills)){
   const skill=SKILLS[id], level=p.skills?.[id]||0, cost=skillTrainingCost(level), books=p.materials[skillBook(id)]||0;
   const item=el('section','',list);item.className='weaponCard ancientSkillCard';
   el('strong',ancientKeyLabel('Key'+skill.key,en())+' · '+holyName(L(skill.name,skill.en),en(),isHoly(p)),item);
   el('small',level?L('技能当前等级','Current skill level')+' · '+level:L('技能解锁等级','Required player level')+' · '+skill.unlock,item);
   if(isAuthorityJob(p.profession)){
    const rank=masteryLevel(p,id),points=p.mastery?.[id]?.points||0,goal=masteryCost(id,rank);item.querySelector('small').textContent=L('技能等级','Skill level')+' · '+rank;el('span',L(...AUTHORITY_TYPES[id]),item);el('p',L(...AUTHORITY_DESCRIPTIONS[id]),item);const base=ancientSkillDamage(p)*AUTHORITY_BALANCE.damage*masteryPower(p,id);if(id==='timedominion')el('small',L('领域半径 / 停滞时长','Field radius / stop duration')+' · '+TIME_LORD.stopRadius(rank).toFixed(1)+'m / '+(TIME_LORD.stopDuration(rank)/1000).toFixed(1)+'s',item);if(id==='timeresurrection')el('small',L('历史窗口 / 重演次数 / 伤害比例','History window / replay count / damage ratio')+' · '+(TIME_LORD.echoWindow(rank)/1000).toFixed(1)+'s / '+TIME_LORD.echoCopies(rank)+' / '+Math.round(TIME_LORD.echoRatio(rank)*100)+'%',item);for(const [type,value]of Object.entries(authorityDamageCoefficients(id)))el('small',L({tick:'每次周期伤害',hit:'单次命中伤害',detonation:'引爆伤害',link:'多目标附加周期伤害',splash:'溅射伤害',marked:'有效标记终结伤害',summon:'每名召唤物单次攻击'}[type],{tick:'Damage per tick',hit:'Damage per hit',detonation:'Detonation damage',link:'Extra tick damage with multiple targets',splash:'Splash damage',marked:'Finisher damage with a valid mark',summon:'Damage per summon attack'}[type])+' · '+Math.floor(base*value).toLocaleString(),item);el('small',L('技能冷却','Cooldown')+' · '+skill.cooldown+'s',item);const bar=el('progress','',item);bar.max=goal;bar.value=points;el('small',points+' / '+goal,item);continue;
   }
   if(isFusionSkill(id)){
    if(id==='unleashLegion'){
     item.querySelector('small').remove();
     el('span',L('技能类型','Skill type')+' · '+L(...fusionTypes[id]),item);
     el('p',fusionText(id),item);
     el('small',L('冷却','Cooldown')+' · '+skill.cooldown+'s',item);
     continue;
    }
    const rank=masteryLevel(p,id),points=p.mastery?.[id]?.points||0,cost=masteryCost(id,rank);
    item.querySelector('small').textContent=L('技能等级','Skill level')+' · '+rank;
    el('span',L('技能类型','Skill type')+' · '+L(...fusionTypes[id]),item);
    if(id==='raiseSkeleton')el('small',L('当前储备上限','Current reserve capacity')+' · '+(rank**2),item);
    if(rank<100){
     const bar=el('progress','',item);bar.max=cost;bar.value=points;bar.setAttribute('aria-label',L('技能精通进度','Mastery progress'));
     el('small',L('技能点','Skill points')+' · '+points+' / '+cost,item);
    }
    if(rank>=20){
     const evolutions={prism:['余震额外连锁一个目标','Arc Echo jumps to an additional target'],judgment:['余震额外连锁一个目标','Arc Echo jumps to an additional target'],voidslash:['印记爆炸波及附近敌人','Mark detonation hits nearby enemies'],abysstouch:['侵蚀可叠至7层','Corruption stacks up to seven'],stasis:['静止领域半径增加2米','Stasis radius increases by 2m']};
     if(evolutions[id])el('strong',L('机制进化','Skill evolution')+' · '+L(...evolutions[id]),item);
    }
    el('small',L('融合伤害倍率','Fusion damage multiplier')+' ×'+fusionDamageMultiplier(p.profession),item);
    el('small',L('精通强度倍率','Mastery power multiplier')+' ×'+masteryPower(p,id).toFixed(2),item);
    el('p',fusionText(id),item);
    el('small',L('冷却','Cooldown')+' · '+skill.cooldown+'s',item);
    continue;
   }
   const labels=L(['单体','群体','增益','位移','恢复'],['Single target','Area','Buff','Movement','Healing']);
   el('span',L('技能类型','Skill type')+' · '+types[id].map(index=>labels[index]).join(' / '),item);
   el('p',skillDescription(id,level,en()),item);
   const {direct,tick,conditional}=skillDamagePreview(id,level);
   if(level){
    const base=ancientSkillDamage(p)*holyPower(p);
    const amount=value=>Math.floor(base*value).toLocaleString();
    const parts=[];
    if(direct)parts.push(L('每次命中','Per hit')+' '+amount(direct));
    if(tick)parts.push(L('每秒','Per second')+' '+amount(tick));
    if(conditional)parts.push((id==='drain'?L('目标带印记','Marked target'):L('回撤斩击','Return strike'))+' '+amount(conditional));
    if(id==='summon')parts.push(L('召唤兽每次攻击','Beast attack')+' '+amount((.75+.05*level)*(1+ancientGearStats(p).pet)));
    if(parts.length)el('span',L('无药水伤害','Unbuffed damage')+' · '+parts.join(' · '),item);
   }
   if(isHoly(p))el('small',holySkillDetails(id,level,en()),item);
   else el('small',L('圣级要求 · 玩家80级，当前职业全部技能5级，通过升华试炼。','Holy requirements · Level 80, every skill at level 5, and completion of the ascension trial.'),item);
   el('small',L('技能书','Skill books')+' '+books+'/'+cost.books+(level?' · '+L('相位核心','Phase Cores')+' '+cost.cores+' · '+L('金币','Gold')+' '+cost.coins:''),item);
   const upgrade=btn(level?L('升级技能','Upgrade skill'):L('解锁技能','Unlock skill'),()=>void action('trainSkill',{id}),item);
   upgrade.disabled=p.level<skill.unlock||books<cost.books||(p.materials.core||0)<cost.cores||(p.coins||0)<cost.coins||!Number.isSafeInteger(cost.books);
  }
 }
 function update(time,paused=false){if(time-lastDraw<100)return;lastDraw=time;const p=getProfile(),a=getPlayer(),job=PROFESSIONS[p?.profession];hud.hidden=paused||!job||!a||a.hp<=0;if(!job||paused)return;const route=selectedRoute(p),key=p.profession+':'+(route?.id||'')+':'+en();if(route){
  if(key!==lastJob){lastJob=key;bar.replaceChildren();buttons.clear();tools.replaceChildren();hint.textContent='';for(const key of ADVANCEMENT_KEYS){
   const id='advanced:'+key,b=btn('',()=>cast(id),bar);b.dataset.layoutKey='skill-'+key;buttons.set(id,b);
  }}
  for(const [id,b] of buttons){
   const key=advancementCastKey(id),index=ADVANCEMENT_KEYS.indexOf(key),now=Date.now(),runtime=a.skillRuntime;
   const cd=Math.max(0,Math.ceil(((runtime?.cooldowns[id]||0)-now)/1000));
   const ready=route.id==='time-sovereign'&&key==='Z'&&(runtime?.advancedTime?.rewind?.until||0)>now||key==='Q'&&(route.id==='shadowhunter'&&runtime?.advancedShadow?.anchor||route.id==='voltstalker'&&(runtime?.volt?.followupUntil||0)>now);
   const flight=route.id==='blademaster'?runtime?.advancedSword:undefined;
   const riding=(flight?.flightUntil||0)>now;
   const name=L(...route.skills[index])+(route.id==='time-sovereign'&&key==='Z'?' ('+(runtime?.advancedTime?.charges||0)+')':'');
   const seconds=riding&&key==='X'?Math.ceil((flight.flightUntil-now)/1000):key==='Z'&&(flight?.formUntil||0)>now?Math.ceil((flight.formUntil-now)/1000):cd;
   const label=ancientKeyLabel('Key'+key,en())+' · '+name+(seconds&&!ready?' · '+seconds+'s':'');if(mobileDevice)setTouchButtonContent(b,label,skillTouchIcon(route.skills[index][1]));else b.textContent=label;
   b.disabled=riding&&key==='X'||(cd>0&&!ready);
   b.classList.toggle('selected',!!ready);
  }
  return;
 }if(key!==lastJob){lastJob=key;bar.replaceChildren();buttons.clear();for(const id of job.skills){const b=btn('',()=>cast(id),bar);b.dataset.layoutKey='skill-'+SKILLS[id].key;buttons.set(id,b)}}for(const [id,b]of buttons){const s=SKILLS[id],n=p.skills?.[id]||0,cd=Math.max(0,Math.ceil(((a.skillRuntime?.cooldowns?.[id]||0)-Date.now())/1000)),duration=Math.max(0,Math.ceil(((id==='summon'?a.skillRuntime?.summon?.until||0:id==='consumeSoul'?a.skillRuntime?.advancedSummon?.consumeUntil||0:id==='timedominion'?a.skillRuntime?.authority?.domain?.until||0:id==='timeresurrection'?a.skillRuntime?.authority?.echoUntil||0:id==='timeflow'?a.skillRuntime?.authority?.bonusUntil||0:a.skillRuntime?.effects?.[id]?.until||0)-Date.now())/1000));const available=id==='unleashLegion'?releasableSkeletons(p,a.skillRuntime?.advancedSummon):null;const charge=id==='judgment'&&passiveLevel(p,0)?Math.floor(a.skillRuntime?.fusion?.resonance||0):null;const label=`${ancientKeyLabel('Key'+s.key,en())} · ${holyName(en()?s.en:s.name,en(),!!a.holy)}${available===null?'':' ('+available.toLocaleString()+')'}${charge===null?'':' · '+L('元素','Element')+' '+charge}${duration?' · '+duration+'s':cd?' · '+cd+'s':n?'':' · Lv.0'}`;if(b.textContent!==label){if(mobileDevice)setTouchButtonContent(b,label,skillTouchIcon(fusionTypes[id]?.[1]||types[id]?.map(i=>['Single','Area','Buff','Movement','Healing'][i]).join(' / ')||s.en));else b.textContent=label;}b.disabled=n===0||(cd>0&&!((id==='shadowreturn'&&(a.skillRuntime?.shadowAnchor?.until||0)>Date.now()||false||id==='rewind'&&(a.skillRuntime?.fusion?.rewind?.until||0)>Date.now())))||!!activeSkill(a,'transform')||id==='summon'&&!!a.skillRuntime?.summon;b.classList.toggle('selected',duration>0||id==='summon'&&!!a.skillRuntime?.summon)}const pet=a.skillRuntime?.summon,form=activeSkill(a,'transform'),weaken=(p.skills?.weaken||0)>0;const toolKey=[p.profession,!!pet,form>0,weaken,en(),ancientBindingVersion()].join(':');if(lastTools!==toolKey){lastTools=toolKey;tools.replaceChildren();if(form)btn(L('1 · 爪子','1 · Claws'),()=>slot(1),tools);else if(p.profession==='summoner'){btn(L('1 · 主手','1 · Melee'),()=>slot(1),tools);if(pet)btn(L('2 · 锁定印记','2 · Command sigil'),()=>slot(2),tools);if(weaken)btn((pet?'3':'2')+' · '+L('削弱印记','Weakening sigil'),()=>slot(pet?3:2),tools)}}for(const [index,b]of [...tools.children].entries()){b.dataset.layoutKey='tool-'+index;b.dataset.toolSlot=String(index+1);const label=ancientKeyLabel('Digit'+(index+1),en())+' · '+b.textContent.split(' · ').slice(1).join(' · ');if(b.textContent!==label){if(mobileDevice)setTouchButtonContent(b,label,skillTouchIcon(b.textContent));else b.textContent=label;}}const text=form?L('变身中 · 左键爪击','BEAST FORM · LMB claw attack'):pet?`${L('铁甲兽','Armored Beast')} ${Math.ceil(pet.hp)}/${pet.maxHp} · ${Math.max(0,Math.ceil((pet.until-Date.now())/1000))}s · ${L('2锁定印记命中怪物指挥攻击','2 command sigil: hit a monster to mark it')}`:p.profession==='timelord'?(()=>{const r=a.skillRuntime?.authority,now=Date.now(),parts=[];if(r?.shield?.until>now)parts.push(L('时间护盾','Temporal shield')+' '+Math.ceil(r.shield.amount/(a.maxHp||100)*100)+'%');if(r?.domain?.id==='timedominion'&&r.domain.until>now)parts.push(L('时间停滞','Time stopped'));if(r?.echoUntil>now)parts.push(L('过去与未来正在重演攻击','Past and future attacks are replaying'));return parts.join(' · ');})():p.profession==='summoner'&&weaken?L('1主手 · 2削弱印记 · 左键命中生效','1 melee · 2 weakening sigil · LMB hit to apply'):'';const mappedText=text.replace(/LMB|左键/g,ancientKeyLabel('Mouse0',en())).replace(/([123])(?=锁定|主手|削弱| command| melee| weakening)/g,(_,n)=>ancientKeyLabel('Digit'+n,en()));if(hint.textContent!==mappedText)hint.textContent=mappedText;for(const b of tools.children){const chosen=Number(b.dataset.toolSlot)===(a.skillRuntime?.mode||1);b.classList.toggle('selected',chosen)}}
 return {render,renderProfessions,update};
}
