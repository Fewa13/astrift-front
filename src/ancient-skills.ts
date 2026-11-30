import {potionDamageMultiplier,potionSpeedMultiplier,potionIncomingMultiplier,potionMeleeMultiplier,potionRangeMultiplier} from './ancient-potion-effects.js';
import {AUTHORITY_JOBS,AUTHORITY_SKILLS,AUTHORITY_DESCRIPTIONS,isAuthorityJob} from './ancient-authority.js';
import {ARTIFACT_COMBAT} from './ancient-artifacts.js';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {bossFormStats} from './ancient-boss-cards.js';
import type {AncientProfile,AncientWeapon} from './ancient-rules';

export const VOID_HURT_HASTE={chance:.25,multiplier:1.2,duration:3000};
export const BOSS_BOOK_DROP={extraChance:.3,guaranteedLevelGap:5};
export const PROFESSIONS:Record<string,{name:string;en:string;icon:string;skills:string[]}>= {
 shadowblade:{name:'影刃行者',en:'Shadowblade',icon:'◈',skills:['shadowstep','shadowreturn','nightfall','riftblade']},
 stonewright:{name:'岩铸师',en:'Stonewright',icon:'⬟',skills:['faultline','stoneprison','mountainfall','stonefist']},
 swordsman:{name:'剑术师',en:'Swordmaster',icon:'⚔',skills:['triplecut','swordrain','phantomblade','swordwave']},
 warrior:{name:'战士',en:'Warrior',icon:'⚔',skills:['vitality','power','rage','slash']},
 summoner:{name:'召唤师',en:'Summoner',icon:'♜',skills:['summon','weaken','transform','soulbolt']},
 ice:{name:'冰雪法师',en:'Frost Mage',icon:'❄',skills:['icebolt','icearmor','blizzard','frostburst']},
 fire:{name:'火焰法师',en:'Fire Mage',icon:'✹',skills:['firewave','firestorm','inferno','firebolt']},
 lightning:{name:'雷电法师',en:'Lightning Mage',icon:'ϟ',skills:['chain','haste','storm','tempest']},
 curse:{name:'诅咒法师',en:'Curse Mage',icon:'☽',skills:['hex','drain','doom']}
};
export const PROFESSION_FUSIONS = {
 elementalist: {name:'元素战士',en:'Elemental Warrior',sources:['lightning','fire','ice','curse','warrior','stonewright']},
 voidsword: {name:'虚空剑圣',en:'Void Swordmaster',sources:['swordsman','shadowblade']},
 abyssal: {name:'深渊领主',en:'Abyssal Overlord',sources:['warrior','curse']},
 necromancer: {name:'死灵法师',en:'Necromancer',sources:['summoner','curse']},
 chrono: {name:'时空行者',en:'Chrono Walker',sources:['lightning','ice']},
} as const;
export const FUSION_SKILL_REQUIREMENT = 5;

export const FUSION_SKILLS = {
 necromancer: [['raiseSkeleton','召唤','Raise Skeleton','X',.6],['unleashLegion','释放','Unleash','Q',10],['consumeSoul','吞噬','Consume','Z',18],['necropolis','合成','Skeleton Fusion','C',32]],
 elementalist: [['judgment','神罚','Divine Judgment','Q',18],['erosion','元素侵蚀','Elemental Erosion','Z',22],['siphon','元素窃取','Elemental Siphon','C',26],['prism','元素弹','Prismatic Bolt','X',5]],
 voidsword: [['riftassault','裂空突袭','Rift Assault','Q',8],['voiddomain','虚空领域','Void Domain','Z',20],['execution','次元终结','Dimensional Execution','C',28],['voidslash','虚空斩','Void Slash','X',3.5]],
 abyssal: [['devour','灵魂吞噬','Soul Devour','Q',10],['descent','深渊降临','Abyssal Descent','Z',24],['avatar','深渊化身','Avatar of the Abyss','C',34],['abysstouch','深渊之触','Abyssal Touch','X',5]],
 chrono: [['chronoshift','时空跃迁','Chrono Shift','Q',8],['rewind','时间回溯','Time Rewind','Z',22],['stasis','时间静止','Chronostasis','C',30],['temporalrift','时间裂隙','Temporal Rift','X',3.5]],
} as const;
export function isFusionJob(id:string){return Object.hasOwn(PROFESSION_FUSIONS,id)}
export const SKILLS:Record<string,{job:string;name:string;en:string;unlock:number;key:string;duration:number;cooldown:number}>={
 firebolt:{job:'fire',name:'余烬弹',en:'Ember Bolt',unlock:0,key:'X',duration:5,cooldown:5},
 firewave:{job:'fire',name:'燎原火浪',en:'Wildfire Wave',unlock:0,key:'Q',duration:6,cooldown:9},
 firestorm:{job:'fire',name:'熔火涡流',en:'Molten Vortex',unlock:5,key:'Z',duration:8,cooldown:18},
 inferno:{job:'fire',name:'焚天陨星',en:'Solar Cataclysm',unlock:20,key:'C',duration:2,cooldown:32},
 tempest:{job:'lightning',name:'九霄雷罚',en:'Heavenfall Judgment',unlock:25,key:'X',duration:0,cooldown:34},
 riftblade:{job:'shadowblade',name:'裂影刃',en:'Rift Blades',unlock:0,key:'X',duration:0,cooldown:4},
 shadowstep:{job:'shadowblade',name:'穿影',en:'Shadowstep',unlock:0,key:'Q',duration:0,cooldown:7},
 shadowreturn:{job:'shadowblade',name:'影返',en:'Shadow Recall',unlock:5,key:'Z',duration:6,cooldown:18},
 nightfall:{job:'shadowblade',name:'夜幕追猎',en:'Nightfall Hunt',unlock:20,key:'C',duration:8,cooldown:30},
 stonefist:{job:'stonewright',name:'碎岩拳',en:'Shatter Fist',unlock:0,key:'X',duration:0,cooldown:5},
 faultline:{job:'stonewright',name:'地脉震',en:'Faultline',unlock:0,key:'Q',duration:0,cooldown:10},
 stoneprison:{job:'stonewright',name:'岩牢',en:'Stone Prison',unlock:5,key:'Z',duration:3,cooldown:18},
 mountainfall:{job:'stonewright',name:'山岳坠',en:'Mountainfall',unlock:20,key:'C',duration:0,cooldown:26},
 frostburst:{job:'ice',name:'霜棱迸射',en:'Frost Shard Volley',unlock:0,key:'X',duration:0,cooldown:5},
 swordwave:{job:'swordsman',name:'翠锋剑气',en:'Jade Sword Wave',unlock:0,key:'X',duration:0,cooldown:5},
 triplecut:{job:'swordsman',name:'碧影三连斩',en:'Emerald Triple Slash',unlock:0,key:'Q',duration:0,cooldown:9},
 swordrain:{job:'swordsman',name:'青穹剑雨',en:'Verdant Sword Rain',unlock:5,key:'Z',duration:3,cooldown:18},
 phantomblade:{job:'swordsman',name:'苍翠天剑',en:'Celestial Phantom Blade',unlock:20,key:'C',duration:0,cooldown:24},
 slash:{job:'warrior',name:'裂地斩',en:'Sundering Slash',unlock:0,key:'X',duration:0,cooldown:6},
 soulbolt:{job:'summoner',name:'灵魂弹',en:'Soul Bolt',unlock:0,key:'X',duration:0,cooldown:6},
 vitality:{job:'warrior',name:'体质强化',en:'Vitality',unlock:0,key:'Q',duration:20,cooldown:100},
 power:{job:'warrior',name:'伤害强化',en:'Power',unlock:5,key:'Z',duration:20,cooldown:100},
 rage:{job:'warrior',name:'狂暴',en:'Berserk',unlock:20,key:'C',duration:20,cooldown:80},
 summon:{job:'summoner',name:'召唤',en:'Summon',unlock:0,key:'Q',duration:100,cooldown:100},
 weaken:{job:'summoner',name:'削弱',en:'Weaken',unlock:5,key:'Z',duration:0,cooldown:12},
 transform:{job:'summoner',name:'变身',en:'Beast Form',unlock:20,key:'C',duration:60,cooldown:120},
 icebolt:{job:'ice',name:'寒冰箭',en:'Ice Lance',unlock:0,key:'Q',duration:6,cooldown:6},
 icearmor:{job:'ice',name:'冰晶护体',en:'Ice Ward',unlock:5,key:'Z',duration:15,cooldown:50},
 blizzard:{job:'ice',name:'暴风雪',en:'Blizzard',unlock:20,key:'C',duration:6,cooldown:24},
 chain:{job:'lightning',name:'连锁闪电',en:'Chain Lightning',unlock:0,key:'Q',duration:0,cooldown:7},
 haste:{job:'lightning',name:'雷霆疾行',en:'Thunderstride',unlock:5,key:'Z',duration:10,cooldown:45},
 storm:{job:'lightning',name:'雷暴',en:'Thunderstorm',unlock:20,key:'C',duration:4,cooldown:24},
 hex:{job:'curse',name:'衰弱印记',en:'Frailty Hex',unlock:0,key:'Q',duration:10,cooldown:8},
 drain:{job:'curse',name:'生命汲取',en:'Life Drain',unlock:5,key:'Z',duration:0,cooldown:10},
 doom:{job:'curse',name:'灾厄领域',en:'Doom Field',unlock:20,key:'C',duration:8,cooldown:28}
};
for(const job of Object.keys(FUSION_SKILLS) as (keyof typeof FUSION_SKILLS)[]){
 const recipe=PROFESSION_FUSIONS[job];
 PROFESSIONS[job]={name:recipe.name,en:recipe.en,icon:'✦',skills:FUSION_SKILLS[job].map(skill=>skill[0])};
 for(const [id,name,en,key,cooldown] of FUSION_SKILLS[job])SKILLS[id]={job,name,en,key,cooldown,unlock:0,duration:0};
}
for(const job of Object.keys(AUTHORITY_JOBS) as (keyof typeof AUTHORITY_JOBS)[]){
 PROFESSIONS[job]={...AUTHORITY_JOBS[job],skills:AUTHORITY_SKILLS[job].map(s=>s[0])};
 for(const [id,name,en,key,cooldown]of AUTHORITY_SKILLS[job])SKILLS[id]={job,name,en,key,cooldown,unlock:0,duration:0};
}
export function isFusionSkill(id:string){return isFusionJob(SKILLS[id]?.job||'')}
export const ELEMENTAL_IMPACTS:Record<string,{hit:number;growth:number;burn:number;burnGrowth:number;seconds:number}>={
 firebolt:{hit:0.75,growth:0.07,burn:0.42,burnGrowth:0.04,seconds:4},
 firewave:{hit:1,growth:0.09,burn:0.62,burnGrowth:0.055,seconds:5},
 firestorm:{hit:0.9,growth:0.08,burn:0.7,burnGrowth:0.065,seconds:7},
 inferno:{hit:4.5,growth:0.375,burn:0,burnGrowth:0,seconds:0},
 tempest:{hit:8,growth:0.65,burn:0,burnGrowth:0,seconds:0},
};
export type SkillRuntime={authority?:import("./ancient-authority-combat").AuthorityRuntime;advancementReworkVersion?:number;freeProjectiles?:import("./ancient-skill-combat").FreeProjectile[];bloodCharge?:{map:string;target:string;x:number;y:number;z:number;power:number;until:number};bloodRevenge?:{attacker:string;until:number};advancementIdentity?:string;advancedTime?:import("./ancient-advancement-combat").TimeAdvancementRuntime;advancedAbyss?:import("./ancient-advancement-combat").AbyssAdvancementRuntime;advancedRift?:import("./ancient-advancement-combat").RiftRuntime;advancedElements?:import("./ancient-advancement-combat").ElementalAdvancementRuntime;advancedPriority?:string;advancedSummon?:import("./ancient-advancement-combat").SummonAdvancementRuntime;advancedStone?:import("./ancient-advancement-combat").StoneAdvancementRuntime;advancedShadow?:import("./ancient-advancement-combat").AdvancedShadowRuntime;advancedSword?:import("./ancient-advancement-combat").SwordAdvancementRuntime;advancedCurse?:import("./ancient-advancement-combat").CurseAdvancementRuntime;advancedFire?:import("./ancient-advancement-combat").AdvancedFireRuntime;winter?:import("./ancient-advancement-combat").WinterRuntime;crystal?:import("./ancient-advancement-combat").CrystalRuntime;volt?:import("./ancient-advancement-combat").VoltRuntime;stormcaller?:import("./ancient-advancement-combat").StormRuntime;paladin?:import("./ancient-advancement-combat").PaladinRuntime;fusion?:import("./ancient-fusion-combat").FusionRuntime;fireFields?:{id:string;map:string;x:number;y?:number;z:number;radius:number;next:number;until:number;hit:number;damage:number}[];branch?:import('./ancient-branch-combat').BranchRuntime;relic?:import('./ancient-relic-combat').RelicRuntime;gearChain?:{key:string;until:number};shadowAnchor?:{map:string;x:number;y:number;z:number;until:number};bossForm?:import('./ancient-boss-cards').BossForm;cooldowns:Record<string,number>;effects:Record<string,{until:number;level:number;starts?:number}>;mode:number;lastAux:number;baseHp?:number;summon?:{x:number;z:number;hp:number;maxHp:number;damage:number;until:number;attackAt:number;target:string;level:number;path?:{x:number;z:number}[];pathAt?:number;pathX?:number;pathZ?:number};lastRegen?:number};
export type SkillActor={pvpEffects?:{timeDistortion?:{until:number};weak?:number;weakUntil?:number;slow?:number;slowUntil?:number};advancement?:string;holy?:boolean;corrupted?:boolean;name:string;x:number;y:number;z:number;hp:number;maxHp?:number;weapon:AncientWeapon;profession?:string;skills?:Record<string,number>;skillRuntime?:SkillRuntime;gearReduction?:number;boosts?:Record<string,number>;skillBaseHp?:number};
export function runtime(a:SkillActor){return a.skillRuntime??={cooldowns:{},effects:{},mode:1,lastAux:0}}
export function hasSkillBook(id:string){return Object.hasOwn(SKILLS,id)&&!isFusionSkill(id)&&!isAuthorityJob(SKILLS[id].job)}
export function skillBook(id:string){return 'skillbook:'+id}
export function skillBookName(key:string,english=false){const id=key.slice(10);if(!key.startsWith('skillbook:')||!Object.hasOwn(SKILLS,id))return null;const s=SKILLS[id];return (english?PROFESSIONS[s.job].en:PROFESSIONS[s.job].name)+'-'+(english?s.en:s.name)+(english?' Skill Book':'技能书')}
const targetedSkillRanges = new Map([
 ['slash',12], ['triplecut',15], ['drain',20], ['riftblade',20], ['stonefist',20],
 ['faultline',25], ['stoneprison',25], ['mountainfall',25],
 ...[...Object.keys(ELEMENTAL_IMPACTS),'frostburst','swordwave','swordrain','phantomblade','soulbolt','icebolt','blizzard','chain','storm','hex','doom'].map(id=>[id,30] as const),
]);
export function skillTravelRange(level:number,a:{boosts?:Record<string,number>}={},now=Date.now()){return Math.min(100,50+Math.max(0,level-1)*2)*potionRangeMultiplier(a,now)}
export function skillCastRange(id:string,level:number){
 const base=targetedSkillRanges.get(id);
 return base===undefined?0:skillTravelRange(level);
}
export function skillRadius(id:string,level:number,holy=false){const base:Record<string,number>={firewave:4,firestorm:6,inferno:8,tempest:8,riftblade:2,shadowstep:2,shadowreturn:3,nightfall:5,stonefist:2,faultline:4,stoneprison:4,mountainfall:6,frostburst:2,slash:4,power:7,rage:7,icearmor:6,blizzard:6,haste:6,storm:5,doom:6,swordwave:2,swordrain:3,phantomblade:5};return base[id]===undefined?0:(base[id]+Math.max(0,level-1)*.5)*(holy?1.5:1)}
// Shared by authoritative combat and bilingual descriptions. No cooldown or healing amplification.
export function curseHitMultiplier(id:'hex'|'drain',level:number,hexed=false){return id==='hex'?(3.2+.3*level)*1.2:(4+.4*level)*(hexed?1.5:1)}
export function skillCooldown(id:string,level:number){return id==='vitality'||id==='power'?Math.max(50,100-level*2):SKILLS[id]?.cooldown||0}
export function ensureBasicSkills(p:AncientProfile){const id=p.profession==='fire'?'firebolt':p.profession==='shadowblade'?'riftblade':p.profession==='stonewright'?'stonefist':p.profession==='swordsman'?'swordwave':p.profession==='warrior'?'slash':p.profession==='summoner'?'soulbolt':p.profession==='ice'?'frostburst':null;if(!id||p.skills?.[id]!==undefined)return false;(p.skills??={})[id]=1;return true}
export function skillTrainingCost(current:number){const next=current+1;return {books:2**current,cores:current>0?next:0,coins:current>0?50*next**2:0}}
export function trainSkill(p:AncientProfile,id:string){const s=Object.hasOwn(SKILLS,id)?SKILLS[id]:undefined;if(!s||isFusionSkill(id)||isAuthorityJob(s.job)||p.profession!==s.job)return '职业不匹配';if(p.level<s.unlock)return '玩家等级不足';const next=(p.skills?.[id]||0)+1,cost=skillTrainingCost(next-1);if(!Object.values(cost).every(Number.isSafeInteger))return '技能等级已达上限';const key=skillBook(id);if((p.materials[key]||0)<cost.books)return '技能书不足';if((p.materials.core||0)<cost.cores)return '相位核心不足';if((p.coins||0)<cost.coins)return '远古金币不足';p.materials[key]-=cost.books;if(cost.cores)p.materials.core-=cost.cores;if(cost.coins)p.coins=Math.round((p.coins-cost.coins)*100)/100;(p.skills??={})[id]=next;return null}
// Damage coefficients shared by combat and the unbuffed skill preview.
export function skillDirectMultiplier(id:string, level:number){
 const impact=ELEMENTAL_IMPACTS[id];
 if(impact)return impact.hit+impact.growth*level;
 switch(id){
  case 'haste': case 'power': case 'icearmor': case 'icebolt': case 'chain': return 3+.3*level;
  case 'rage': case 'drain': return 4+.4*level;
  case 'riftblade': return (3+.25*level)*.5;
  case 'stonefist': return 3.2+.3*level;
  case 'slash': return (3.2+.3*level)*.9;
  case 'soulbolt': return 3.3+.3*level;
  case 'frostburst': return 2.6+.25*level;
  case 'swordwave': return 3+.25*level;
  case 'phantomblade': return (6.5+.6*level)*1.3;
  case 'triplecut': return 3.3+.3*level;
  case 'swordrain': return 1.4+.16*level;
  case 'hex': return curseHitMultiplier('hex',level);
  case 'weaken': return 2.8+.3*level;
  default: return 0;
 }
}
export function skillDamagePreview(id:string, level:number){
 const direct=skillDirectMultiplier(id,level);
 const impact=ELEMENTAL_IMPACTS[id];
 if(impact)return {direct,tick:impact.burn+impact.burnGrowth*level};
 switch(id){
  case 'blizzard': return {tick:1.25+.1*level};
  case 'storm': return {tick:1.6+.15*level};
  case 'doom': return {tick:.8+.08*level};
  case 'riftblade': return {direct:(3+.25*level)*.5};
  case 'shadowstep': return {direct:2.6+.22*level};
  case 'shadowreturn': return {direct:2.2+.2*level,conditional:(2.2+.2*level)*1.1};
  case 'nightfall': return {direct:4+.35*level};
  case 'stonefist': return {direct:3.2+.3*level};
  case 'stoneprison': return {direct:3+.3*level};
  case 'faultline': return {direct:1.8+.15*level};
  case 'mountainfall': return {direct:7+.6*level};
  case 'drain': return {direct,conditional:direct*1.5};
  case 'transform': return {direct:1.25+.1*level};
  default: return {direct};
 }
}
export function skillDescription(id:string,n:number,en=false){if(AUTHORITY_DESCRIPTIONS[id])return AUTHORITY_DESCRIPTIONS[id][en?1:0];const level=Math.max(1,n),cd=skillCooldown(id,level),range=skillCastRange(id,level);const texts:Record<string,[string,string]>={
 riftblade:[`${range}米裂影双刃，总计${300+25*level}%基础攻击伤害；冷却4秒。自带1级，按X使用。`,`${range}m twin rift blades: ${300+25*level}% base attack damage in total. Cooldown 4s. Starts at level 1; press X.`],
 shadowstep:[`沿朝向突进最多10米，沿途敌人各受一次${260+22*level}%基础攻击伤害；不能穿墙，冷却7秒。`,`Dash up to 10m forward; each enemy along the path takes ${260+22*level}% base attack damage once. Cannot cross walls. Cooldown 7s.`],
 shadowreturn:[`留下6秒残影并向后闪避最多9米，周围造成${220+20*level}%基础攻击伤害；6秒内再次按Z或到期自动返回，回拉速度翻倍，终点斩击伤害高10%。墙体会阻挡返回；冷却18秒。`,`Leave a 6s afterimage and retreat up to 9m, dealing ${220+20*level}% base attack damage nearby. Recast Z or wait 6s to return at double speed and slash for 10% more damage. Walls stop the return. Cooldown 18s.`],
 nightfall:[`周围斩击造成${400+35*level}%基础攻击伤害；8秒内伤害+25%、移速+30%，使用穿影后冷却降为3秒；冷却30秒。`,`Nearby slashes deal ${400+35*level}% base attack damage. For 8s: +25% damage, +30% speed, Shadowstep cooldown becomes 3s. Cooldown 30s.`],
 stonefist:[`${range}米碎岩重拳，造成${320+30*level}%基础攻击范围伤害；冷却5秒。自带1级，按X使用。`,`${range}m stone fist: ${320+30*level}% base attack area damage. Cooldown 5s. Starts at level 1; press X.`],
 faultline:[`锁定${range}米内敌人，地脉连续爆发3次，每次${180+15*level}%基础攻击伤害；冷却10秒。`,`Lock an enemy within ${range}m: three ground eruptions, each ${180+15*level}% base attack damage. Cooldown 10s.`],
 stoneprison:[`${range}米岩牢造成${300+30*level}%基础攻击伤害，减速60%持续3秒（头目减半）；3秒后坍塌再造成${200+20*level}%伤害。岩柱不阻挡玩家；冷却18秒。`,`${range}m stone prison: ${300+30*level}% base attack damage and 60% slow for 3s (half on bosses), then collapses for ${200+20*level}%. Pillars do not block players. Cooldown 18s.`],
 mountainfall:[`锁定${range}米内敌人，巨岩手臂蓄势0.65秒后砸下，造成${700+60*level}%基础攻击伤害，随后3次裂地震荡各${80+6*level}%；冷却26秒。`,`Lock an enemy within ${range}m: a colossal stone arm slams after 0.65s for ${700+60*level}% base attack damage, followed by three fractures at ${80+6*level}% each. Cooldown 26s.`],
 swordwave:[`${range}米剑气，造成${300+25*level}%基础攻击伤害；冷却5秒。转职后自带1级，按X使用`,`${range}m sword wave: ${300+25*level}% base attack damage. Cooldown 5s. Starts at level 1; press X.`],
 triplecut:[`锁定${range}米内敌人连斩3次，首刀${330+30*level}%基础攻击伤害，第二刀50%、第三刀25%首刀伤害；冷却9秒`,`Lock an enemy within ${range}m: three slashes. First: ${330+30*level}% base attack damage; second: 50%, third: 25% of the first. Cooldown 9s.`],
 swordrain:[`锁定${range}米内敌人，3秒内落下6轮剑雨，每轮${140+16*level}%基础攻击伤害；冷却18秒`,`Lock an enemy within ${range}m: six sword-rain strikes over 3s, each ${140+16*level}% base attack damage. Cooldown 18s.`],
 phantomblade:[`锁定${range}米内敌人，巨剑投影蓄势0.5秒后斩下，造成${845+78*level}%基础攻击伤害；冷却24秒`,`Lock an enemy within ${range}m: a giant spectral sword strikes after 0.5s for ${845+78*level}% base attack damage. Cooldown 24s.`],
 slash:[`${range}米裂地斩，目标周围${skillRadius('slash',level)}米造成${288+27*level}%基础攻击伤害；冷却6秒。转职后自带1级，按X使用`,`${range}m slash: ${288+27*level}% base attack damage in a ${skillRadius('slash',level)}m area. Cooldown 6s. Starts at level 1; press X.`],
 soulbolt:[`${range}米灵魂弹，造成${330+30*level}%基础攻击伤害，同时指挥召唤兽追击；冷却6秒。转职后自带1级，按X使用`,`${range}m soul bolt: ${330+30*level}% base attack damage; marks the target for your beast. Cooldown 6s. Starts at level 1; press X.`],
 frostburst:[`${range}米霜棱迸射，造成${260+25*level}%基础攻击伤害，半径${skillRadius('frostburst',level)}米；冷却5秒。自带1级，按X使用。`,`${range}m shard volley: ${260+25*level}% base attack damage in a ${skillRadius('frostburst',level)}m radius. Cooldown 5s. Starts at level 1; press X.`],
 vitality:[`20秒内血量上限 +${3*level}%，每秒恢复最大血量 ${level}%；冷却 ${cd}秒`,`20s: +${3*level}% max HP, heal ${level}% max HP/s. Cooldown ${cd}s.`],
 power:[`释放时${skillRadius('power',level)}米震荡，造成${300+30*level}%基础攻击伤害；20秒内伤害 +${2*level}%；冷却 ${cd}秒`,`${skillRadius('power',level)}m shockwave: ${300+30*level}% base attack damage. 20s: +${2*level}% damage. Cooldown ${cd}s.`],
 rage:[`释放时${skillRadius('rage',level)}米震荡，造成${400+40*level}%基础攻击伤害；20秒内受伤 +100%，伤害 +${30*level}%，速度 +${20*level}%；冷却80秒`,`${skillRadius('rage',level)}m shockwave: ${400+40*level}% base attack damage. 20s: +100% incoming damage, +${30*level}% damage, +${20*level}% speed. Cooldown 80s.`],
 summon:[`铁甲兽血量和攻击为玩家基础值 ${75+5*level}%，在场100秒。按1主手/2锁定印记，射中怪物指挥铁甲兽攻击。消失后冷却100秒`,`Armored Beast: ${75+5*level}% base player HP and base attack damage, lasts 100s. 1 melee / 2 command sigil; hit a monster to mark it. Cooldown 100s after it disappears.`],
 weaken:[`削弱印记命中：造成${280+30*level}%基础攻击伤害，攻击 -${Math.min(80,5*level)}%，持续${level*8}秒，冷却12秒。按1主手/2削弱印记；有召唤兽时削弱印记为3`,`Weakening sigil: ${280+30*level}% base attack damage, -${Math.min(80,5*level)}% enemy damage for ${level*8}s. Cooldown 12s. 1 melee / 2 weakening sigil (3 while beast is active).`],
 transform:[`60秒兽形态，血量上限 +${Math.min(100,20+4*level)}%，爪伤为基础攻击伤害 ${125+10*level}%，速度 +${Math.min(40,10+2*level)}%，受伤 -${Math.min(35,10+level)}%。禁用枪械，1为爪子；冷却120秒`,`60s beast form: +${Math.min(100,20+4*level)}% max HP, claws ${125+10*level}% base attack damage, +${Math.min(40,10+2*level)}% speed, -${Math.min(35,10+level)}% incoming damage. No firearms; 1 claws. Cooldown 120s.`],
 icebolt:[`${range}米寒冰箭，造成${300+30*level}%基础攻击伤害，减速${Math.min(60,20+2*level)}%持续6秒，冷却6秒`,`${range}m ice lance: ${300+30*level}% base attack damage, ${Math.min(60,20+2*level)}% slow for 6s. Cooldown 6s.`],
 icearmor:[`释放时${skillRadius('icearmor',level)}米冰霜新星，造成${300+30*level}%基础攻击伤害，减速35%持续4秒（头目减半）；15秒内受伤 -${Math.min(50,15+2*level)}%，冷却50秒`,`${skillRadius('icearmor',level)}m frost nova: ${300+30*level}% base attack damage, 35% slow for 4s (half on bosses). 15s: -${Math.min(50,15+2*level)}% incoming damage. Cooldown 50s.`],
 blizzard:[`${range}米目标周围${skillRadius('blizzard',level)}米暴风雪6秒，每秒${125+10*level}%基础攻击伤害，减速${Math.min(60,25+level)}%（头目减半）；冷却24秒`,`${range}m target: ${skillRadius('blizzard',level)}m blizzard for 6s, ${125+10*level}% base attack damage/s, ${Math.min(60,25+level)}% slow (half on bosses). Cooldown 24s.`],
 chain:[`${range}米首目标，连锁最多${level+2}个目标、连锁直径${16+level-1}米，首个${300+30*level}%基础攻击伤害，后续跳跃各减25%；冷却7秒`,`${range}m first target: up to ${level+2} enemies, ${16+level-1}m chain diameter, ${300+30*level}% base attack damage on the first, -25% each jump. Cooldown 7s.`],
 haste:[`向前突进最多15米，沿途半径${skillRadius('haste',level)}米内每个怪物受击一次，造成${300+30*level}%基础攻击伤害；10秒速度 +${Math.min(40,15+2*level)}%，攻击间隔 -${Math.min(25,8+level)}%；冷却45秒`,`Dash forward up to 15m; hit each enemy within ${skillRadius('haste',level)}m of the path once: ${300+30*level}% base attack damage. 10s: +${Math.min(40,15+2*level)}% speed, -${Math.min(25,8+level)}% attack interval. Cooldown 45s.`],
 storm:[`${range}米目标周围${skillRadius('storm',level)}米雷暴4秒，每秒${160+15*level}%基础攻击伤害；冷却24秒`,`${range}m target: ${skillRadius('storm',level)}m storm for 4s, ${160+15*level}% base attack damage/s. Cooldown 24s.`],
 hex:[`${range}米目标受到${Math.round(curseHitMultiplier('hex',level)*100)}%基础攻击伤害；10秒攻击 -${Math.min(40,10+2*level)}%，受伤 +${Math.min(30,8+level)}%；冷却8秒`,`${range}m hex: ${Math.round(curseHitMultiplier('hex',level)*100)}% base attack damage; -${Math.min(40,10+2*level)}% enemy damage, +${Math.min(30,8+level)}% damage taken for 10s. Cooldown 8s.`],
 drain:[`${range}米汲取，造成${400+40*level}%基础攻击伤害，目标带有衰弱印记时伤害额外+50%，回复实际伤害30%（最多最大血量20%）；冷却10秒`,`${range}m drain: ${400+40*level}% base attack damage, +50% damage against a target with an active Frailty Hex; heal 30% actual damage (max 20% max HP). Cooldown 10s.`],
 doom:[`${range}米目标周围${skillRadius('doom',level)}米领域8秒，每秒${80+8*level}%基础攻击伤害，攻击 -${Math.min(40,10+level)}%；冷却28秒`,`${range}m target: ${skillRadius('doom',level)}m field for 8s, ${80+8*level}% base attack damage/s, -${Math.min(40,10+level)}% enemy damage. Cooldown 28s.`]
 };const impact=ELEMENTAL_IMPACTS[id],hit=impact&&Math.round((impact.hit+impact.growth*level)*100),burn=impact&&Math.round((impact.burn+impact.burnGrowth*level)*100);
 const text=impact?(en?`Hit: ${hit}% base attack. ${range}m targeting. Cooldown ${cd}s.`+(impact.seconds?` ${id==='firebolt'?'Burns the target':'Burns enemies in the area'} for ${impact.seconds}s at ${burn}% per second, even after the cast ends.`:''):`命中造成${hit}%基础攻击伤害，锁定距离${range}米，冷却${cd}秒。`+(impact.seconds?`${id==='firebolt'?'目标':'区域内敌人'}燃烧持续${impact.seconds}秒，每秒${burn}%基础攻击伤害，施法结束后仍生效。`:'')):texts[id]?.[en?1:0]||'',radius=skillRadius(id,level);return text+(radius?(en?` Area radius: ${radius}m (+0.5m per skill level).`:` 作用半径：${radius}米（每升一级+0.5米）。`):'')}
export function activeSkill(a:SkillActor,id:string,now=Date.now()){const e=a.skillRuntime?.effects[id];return e&&e.until>now&&(e.starts??0)<=now?e.level:0}
export function skillDamageMultiplier(a:SkillActor,now=Date.now()){const blood=a.advancement==='berserker'?1+.35*Math.max(0,1-a.hp/(a.maxHp||100)):1;const legion=a.profession==='necromancer'?a.skillRuntime?.advancedSummon?.legion.reduce((count,pet)=>count+(pet.until>now?pet.count??1:0),0)||0:0;return (1-((a.pvpEffects?.weakUntil||0)>now?a.pvpEffects?.weak||0:0))*(a.skillRuntime?.authority?.bonusUntil!>now?1+(a.skillRuntime?.authority?.bonus||0):1)*(activeSkill(a,'lifeChargedAttack',now)?1+activeSkill(a,'lifeChargedAttack',now):1)*(activeSkill(a,'lifeAnchorBuff',now)?1.2:1)*(activeSkill(a,'swordEmpower',now)?1.4+Math.min(100,activeSkill(a,'swordEmpower',now))*.025:1)*(activeSkill(a,'abyssKingForm',now)?1.3:1)*(activeSkill(a,'riftDomain',now)?1.35:1)*(activeSkill(a,'elementCycle',now)?1.15:1)*(activeSkill(a,'elementFire',now)?1.18:1)*(1+legion*.025)*(activeSkill(a,'spiritAscendant',now)?1.5:1)*(activeSkill(a,'radiantRecovery',now)?1.3:1)*blood*(1+Math.min(1.5,activeSkill(a,'bloodSacrifice',now)*.04))*(activeSkill(a,'crownWeakness',now)?ARTIFACT_COMBAT.crownDamageScale:1)*(activeSkill(a,'abyssHealing',now)?ARTIFACT_COMBAT.abyssHealingMultiplier:1)*(activeSkill(a,'voiddomain',now)?1.4:1)*(activeSkill(a,'avatar',now)?1.35:1)*(a.corrupted?1.3:1)*potionDamageMultiplier(a,now)*(activeSkill(a,'nightfall',now)?1.25:1)*(1+activeSkill(a,'power',now)*.02)*(1+activeSkill(a,'rage',now)*.3)*(1+(bossFormStats(a,now)?.damage||0))}
export function skillSpeedMultiplier(a:SkillActor,now=Date.now()){const t=activeSkill(a,'transform',now),h=activeSkill(a,'haste',now);return (activeSkill(a,'voidHurtHaste',now)?VOID_HURT_HASTE.multiplier:1)*(1-((a.pvpEffects?.slowUntil||0)>now?a.pvpEffects?.slow||0:0))*potionSpeedMultiplier(a,now)*((a.pvpEffects?.timeDistortion?.until||0)>now?0:1)*(activeSkill(a,'lifeAnchorBuff',now)?1.2:1)*(activeSkill(a,'riftDomain',now)?1.2:1)*(activeSkill(a,'swordEmpower',now)?1.2+Math.min(100,activeSkill(a,'swordEmpower',now))*.005:1)*(activeSkill(a,'elementStorm',now)?1.2:1)*(activeSkill(a,'spiritAscendant',now)?1.2:1)*(activeSkill(a,'shadowStride',now)?1.25:1)*(activeSkill(a,'voiddomain',now)?1.3:1)*(activeSkill(a,'nightfall',now)?1.3:1)*(1+activeSkill(a,'rage',now)*.2)*(t?1+Math.min(.4,.1+.02*t):1)*(h?1+Math.min(.4,.15+.02*h):1)*(1+(bossFormStats(a,now)?.speed||0))}
export function skillFireMultiplier(a:SkillActor,now=Date.now()){const h=activeSkill(a,'haste',now);return potionMeleeMultiplier(a,now)*(h?1-Math.min(.25,.08+.01*h):1)}
export function skillIncoming(a:SkillActor,now=Date.now()){const t=activeSkill(a,'transform',now),i=activeSkill(a,'icearmor',now);return potionIncomingMultiplier(a,now)*(activeSkill(a,'beastGuard',now)?.72:1)*(activeSkill(a,'riftGuard',now)?.4:1)*(activeSkill(a,'elementEarth',now)?.8:1)*(activeSkill(a,'elementIce',now)?.9:1)*(activeSkill(a,'lineGuard',now)?.35:1)*(activeSkill(a,'winterShield',now)?.75:1)*(activeSkill(a,'voltGuard',now)?.7:1)*(a.advancement==='paladin'?.85:1)*(activeSkill(a,'radiantRecovery',now)?.8:1)*(activeSkill(a,"execution",now)?0:1-activeSkill(a,"prism",now)/100)*((a.boosts?.defense||0)>now?.5:1)*(1-(a.gearReduction||0))*(activeSkill(a,'rage',now)?2:1)*(t?1-Math.min(.35,.1+.01*t):1)*(i?1-Math.min(.5,.15+.02*i):1)*(1-(bossFormStats(a,now)?.reduction||0))}
export function skillHealth(a:SkillActor,base:number,now:number){const t=activeSkill(a,'transform',now);a.skillBaseHp=base;runtime(a).baseHp=base;a.maxHp=Math.floor(base*(1+activeSkill(a,'vitality',now)*.03+(t?Math.min(1,.2+.04*t):0))*(1+(bossFormStats(a,now)?.health||0))*(activeSkill(a,'bloodSacrifice',now)?.7:1));a.hp=Math.min(a.hp,a.maxHp)}
export function skillDrops(kind:string,random=Math.random,job?:string,monsterLevel=0,playerLevel=0){const boss=kind==='buried_marshal'||kind==='hourglass_regent'||kind==='sky_sovereign'||kind==='thunder_warden'||kind==='frost_crowned'||kind==='furnace_regent'||kind==='starbound_heart'||kind==='immaculate_judge'||kind==='blight_lord'||kind==='oathknight'||kind==='emptyking'||kind==='chief'||kind==='lord'||kind==='rootwarden'||['metal','wood','water','fire','earth'].some(e=>kind==='crystal_'+e);if(!boss)return {};const ids=Object.keys(SKILLS).filter(hasSkillBook);
const weight=(id:string)=>SKILLS[id].job===job?2:1;
const drops:Record<string,number>={};const count=monsterLevel>=playerLevel+BOSS_BOOK_DROP.guaranteedLevelGap?2:random()<BOSS_BOOK_DROP.extraChance?2:1;for(let n=0;n<count;n++){let roll=random()*ids.reduce((sum,id)=>sum+weight(id),0);
let selected=ids[ids.length-1];
for(const id of ids){roll-=weight(id);if(roll<0){selected=id;break;}}
const key=skillBook(selected);drops[key]=(drops[key]||0)+1;}return drops}
