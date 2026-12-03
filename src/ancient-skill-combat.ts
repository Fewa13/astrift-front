import {isAncientBoss} from './ancient-boss';
import {potionRangeMultiplier} from './ancient-potion-effects';
import {castAuthority,tickAuthority} from './ancient-authority-combat';
import {isAuthorityJob,AUTHORITY_BALANCE} from './ancient-authority';
import {SKILL_CONTACT,skillFlight,isTravelingSkill,type SkillFlight} from './ancient-skill-flight';
import {advancementCooldown,swordFormAttack,castAdvancement,castNecromancer,tickBerserker,tickPaladin,tickStormcaller,tickVoltstalker,tickCrystalist,tickWinterwarden,tickAdvancedFire,tickAdvancedCurse,tickAdvancedSword,tickAdvancedShadow,tickAdvancedStone,tickAdvancedSummon,tickAdvancedElements,tickAdvancedRift,tickAdvancedAbyss,tickAdvancedTime,reconcileAdvancementRuntime} from './ancient-advancement-combat';
import {advancementRoute} from './ancient-advancement-progress';
import {artifactStage} from './ancient-artifacts';
import {fusionDamageMultiplier,masteryPower,masteryLevel} from './ancient-mastery';
import {castFusion,tickFusion} from './ancient-fusion-combat';
import {isFusionSkill,isFusionJob} from './ancient-skills';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {skillDirectMultiplier} from './ancient-skills';
import {activeBranch,branchRadius,branchCooldown} from './ancient-branches';
import {branchContext,tickBranch,queueBranchFinisher} from './ancient-branch-combat';
import {EXPANSION_SKILLS,castExpansionSkill,shadowRecallReady} from './ancient-expansion-combat';
import {activeRelic} from './ancient-hunts';
import {queueRelic,relicCastContext,tickRelic} from './ancient-relic-combat';
import {activeBossForm} from './ancient-boss-cards';
import {rayAncientHitbox,ancientHitbox,combatBodyFeet,summonHeightContact} from './ancient-hitboxes';
import {bossBodyPathBlocked} from './ancient-boss-collision';
import {isHoly,holyPower} from './ancient-ascension';
import {ancientSkillDamage,ancientProfileHealth,ancientGearStats,equippedGear,GROWTH_COMBOS} from './ancient-gear';
import {ELEMENTAL_IMPACTS,PROFESSIONS,SKILLS,skillTravelRange,skillCastRange,skillRadius,curseHitMultiplier,runtime,activeSkill,skillCooldown,skillDamageMultiplier,skillHealth,type SkillActor} from './ancient-skills';
import {ancientMaxHealth,weaponDamage,blocked,lineClear,ancientMapHeight,type AncientProfile} from './ancient-rules';
import {ANCIENT_KINDS as FOREST_KINDS} from './ancient-rules';
import {forestPath} from './ancient-forest';
import {dunesPath} from './ancient-dunes';
import {skyreachPath} from './ancient-skyreach';
import {frostcourtPath} from './ancient-frostcourt';
import {starfallPath} from './ancient-starfall';
import {sanctumPath} from './ancient-sanctum';
import {blightPath} from './ancient-blight';
import {cityPath} from './ancient-city';
import {TEMPORAL_DISORDER} from './ancient-fusion-passives';
export type SkillMonster={masteryDamage?:import("./ancient-mastery").MasteryDamage;air?:number;potionProcAt?:Record<string,number>;authorityOriginalHp?:number;authorityDeprivedUntil?:number;authorityFracture?:{owner:string;until:number};authorityCurse?:{owner:string;id:string;next:number;until:number;interval:number;power:number};timeDistortion?:{owner:string;until:number;level:number;power:number};temporalDisorder?:{owner:string;until:number};temporalSlowUntil?:number;sanctuaryUntil?:number;charm?:{owner:string;until:number;next:number};judgment?:{owner:string;until:number;maxHp:number};contributionsForMastery?:Record<string,number>;frozenUntil?:number;frozenDamage?:{owner:string;amount:number;attack?:string}[];masteryMarks?:Record<string,{owner:string;id:string;until:number}>;buffUntil?:number;buffPower?:number;id:string;kind:string;hp:number;maxHp:number;x:number;y?:number;z:number;slow?:number;slowUntil?:number;weak?:number;weakUntil?:number;vulnerable?:number;vulnerableUntil?:number;strikes?:{skillId?:string;owner:string;at:number;damage:number}[];dots?:{skillId?:string;owner:string;until:number;next:number;damage:number;area?:{x:number;y:number;z:number;radius:number;map:string};timeRate?:{interval:number;remaining:number}}[]};
export type SkillFXDetails={target:string;projectile?:string;direction?:number[];level?:number;phase?:string;flight?:SkillFlight;source?:{x:number;y:number;z:number};links?:{x:number;y:number;z:number;target:string;height:number}[]};
export function clearPendingSkillDamage(owner:string,targets:Iterable<Partial<Pick<SkillMonster,'strikes'|'dots'|'frozenDamage'|'authorityCurse'>>>){for(const m of targets){m.strikes=(m.strikes||[]).filter(v=>v.owner!==owner);m.dots=(m.dots||[]).filter(v=>v.owner!==owner);m.frozenDamage=m.frozenDamage?.filter(v=>v.owner!==owner);if(m.authorityCurse?.owner===owner)delete m.authorityCurse;}}
export type SkillContext={healing?:(amount:number)=>void;aimTarget?:SkillMonster;hitPadding?:number;castRange?:number;projectileImpact?:boolean;motion?:(to:{x:number;y:number;z:number},speed:number)=>void;canMove?:(x:number,z:number,nx:number,nz:number)=>boolean;map:string;monsters:SkillMonster[];damage:(m:SkillMonster,n:number,source?:'summon',attack?:string,critical?:boolean,origin?:{x:number;y:number;z:number})=>number;fx:(id:string,x:number,z:number,radius:number,details?:SkillFXDetails)=>void};
function skillSourceContext(c:SkillContext,id:string):SkillContext{return {...c,damage:(m,n,source)=>c.damage(m,n,source,id)}}
export function skillAreaHits(center:{x:number;z:number;y?:number},m:SkillMonster,radius:number,map:string){
 if(m.hp<=0)return false;
 const bounds=ancientHitbox(m.kind),distance=Math.hypot(m.x-center.x,m.z-center.z);
 if(distance>radius+bounds.radius+SKILL_CONTACT.areaPadding)return false;
 const floor=combatBodyFeet(m,ancientMapHeight(map,m.x,m.z,m.y)),body=center as typeof center&{kind?:string;air?:number};
 const origin=body.kind?combatBodyFeet(body,ancientMapHeight(map,center.x,center.z,center.y))+Math.min(1.5,ancientHitbox(body.kind).height*.5): center.y??ancientMapHeight(map,center.x,center.z)+1;
 const dy=Math.max(0,floor-origin,origin-(floor+bounds.height)),horizontal=Math.max(0,distance-bounds.radius);
 if(Math.hypot(horizontal,dy)>radius+SKILL_CONTACT.areaPadding)return false;
 const near=Math.min(.8,bounds.radius/Math.max(distance,.01));
 const x=m.x+(center.x-m.x)*near,z=m.z+(center.z-m.z)*near;
 return lineClear(center.x,origin,center.z,x,Math.max(floor+.05,Math.min(floor+bounds.height-.05,origin)),z,map)
  ||lineClear(center.x,origin+.65,center.z,x,floor+bounds.height*.78,z,map);
}
export function skillAreaTargets(target:SkillMonster,radius:number,c:SkillContext){
 return c.monsters.filter(m=>skillAreaHits(target,m,radius,c.map));
}
export function monsterIncoming(m:SkillMonster,now:number){return ((m.authorityDeprivedUntil||0)>now?1.25:1)*(m.kind==='oathknight'&&(m as SkillMonster & {bossCast?:{id:string}}).bossCast?.id==='oathGuard'?.35:1)*(m.vulnerableUntil&&m.vulnerableUntil>now?1+(m.vulnerable||0):1)*((m.temporalDisorder?.until||0)>now?1+TEMPORAL_DISORDER.vulnerability:1)}
export function monsterOutgoing(m:SkillMonster,now:number){return ((m.authorityDeprivedUntil||0)>now?.8:1)*((m.sanctuaryUntil||0)>now?.8:1)*(1-Math.max((m.weakUntil||0)>now?m.weak||0:0,(m.judgment?.until||0)>now?.3:0,(m.temporalDisorder?.until||0)>now?TEMPORAL_DISORDER.weakness:0))*((m.buffUntil||0)>now?m.buffPower||1:1)}
export function monsterSpeed(m:SkillMonster,now:number){return ((m.authorityDeprivedUntil||0)>now?.8:1)*(1-Math.max((m.slowUntil||0)>now?m.slow||0:0,(m.judgment?.until||0)>now?.3:0,(m.temporalSlowUntil||0)>now?TEMPORAL_DISORDER.slow:0))}
function slow(m:SkillMonster,n:number,until:number){const amount=FOREST_KINDS[m.kind]?.boss||m.kind==='chief'||m.kind==='lord'?n/2:n;if(!m.slowUntil||m.slowUntil<=Date.now()||amount>=(m.slow||0)){m.slow=amount;m.slowUntil=until}}
function weaken(m:SkillMonster,n:number,until:number){if(!m.weakUntil||m.weakUntil<=Date.now()||n>=(m.weak||0)){m.weak=n;m.weakUntil=until}}
export function selectSkillTarget(a:SkillActor,dir:unknown,range:number,c:SkillContext){
 if(c.aimTarget)return c.aimTarget;
 range=c.castRange??range;
 if(!Array.isArray(dir)||dir.length!==3||!dir.every(Number.isFinite)||Math.abs(Math.hypot(...dir)-1)>.05)return;
 const hits=c.monsters.filter(m=>m.hp>0).map(m=>{const floor=combatBodyFeet(m,ancientMapHeight(c.map,m.x,m.z,m.y)),exact=rayAncientHitbox(a,dir,m,floor,range),hit=exact||rayAncientHitbox(a,dir,m,floor,range,c.hitPadding??SKILL_CONTACT.aimPadding);if(!hit)return;const bounds=ancientHitbox(m.kind),dx=hit.x-m.x,dz=hit.z-m.z,n=Math.hypot(dx,dz),scale=n>bounds.radius?bounds.radius/n:1;const px=m.x+dx*scale,py=Math.max(floor+.02,Math.min(floor+bounds.height-.02,hit.y)),pz=m.z+dz*scale;const visible=Math.hypot(px-a.x,py-a.y,pz-a.z)<=range+.00001&&lineClear(a.x,a.y,a.z,px,py,pz,c.map);return visible?{m,hit,exact:!!exact}:undefined;}).filter((v):v is NonNullable<typeof v>=>!!v);
 hits.sort((x,y)=>Number(y.exact)-Number(x.exact)||x.hit.t-y.hit.t);return hits[0]?.m;
}
export function skillProjectileContact(origin:{x:number;y:number;z:number},direction:number[],range:number,c:SkillContext,padding:number){
 const hits=c.monsters.filter(m=>m.hp>0&&!(m as SkillMonster&{dormant?:boolean}).dormant).map(m=>{
  const floor=combatBodyFeet(m,ancientMapHeight(c.map,m.x,m.z,m.y)),hit=rayAncientHitbox(origin,direction,m,floor,range,padding);
  if(!hit)return;
  const bounds=ancientHitbox(m.kind),dx=hit.x-m.x,dz=hit.z-m.z,length=Math.hypot(dx,dz),scale=length>bounds.radius?bounds.radius/length:1;
  const y=Math.max(floor+.05,Math.min(floor+bounds.height-.05,hit.y));
  if(!lineClear(origin.x,origin.y,origin.z,m.x+dx*scale,y,m.z+dz*scale,c.map))return;
  return {monster:m,...hit};
 }).filter((hit):hit is NonNullable<typeof hit>=>!!hit);
 return hits.sort((a,b)=>a.t-b.t)[0];
}
export function skillSurfaceContact(start:{x:number;y:number;z:number},end:{x:number;y:number;z:number},map:string){
 const distance=Math.hypot(end.x-start.x,end.y-start.y,end.z-start.z),steps=Math.max(1,Math.ceil(distance/.25));
 // Most projectiles are above clear ground; only refine a surface crossing.
 if(end.y>ancientMapHeight(map,end.x,end.z,end.y)+.06&&lineClear(start.x,start.y,start.z,end.x,end.y,end.z,map))return;
 let previous={...start};
 for(let i=1;i<=steps;i++){
  const t=i/steps,x=start.x+(end.x-start.x)*t,y=start.y+(end.y-start.y)*t,z=start.z+(end.z-start.z)*t;
  const floor=ancientMapHeight(map,x,z,y);
  if(y<=floor+.06)return {x,y:floor,z,t:distance*t};
  if(!lineClear(previous.x,previous.y,previous.z,x,y,z,map))return {x:previous.x,y:ancientMapHeight(map,previous.x,previous.z,previous.y),z:previous.z,t:distance*(i-1)/steps};
  previous={x,y,z};
 }
}
export function skillTargetError(a:SkillActor,dir:unknown,range:number,c:SkillContext){if(!Array.isArray(dir)||dir.length!==3||!dir.every(Number.isFinite))return '请瞄准可见的敌人';const hits=c.monsters.filter(m=>m.hp>0).map(m=>({m,hit:rayAncientHitbox(a,dir,m,combatBodyFeet(m,ancientMapHeight(c.map,m.x,m.z,m.y)),Math.max(60,range),SKILL_CONTACT.aimPadding)})).filter(v=>v.hit).sort((x,y)=>x.hit!.t-y.hit!.t);if(!hits.length)return '请瞄准可见的敌人';return hits[0].hit!.t>range?'目标超出技能范围':'目标被障碍物遮挡';}

export type FreeProjectile={visualId:string;id:string;job:string;route:string;map:string;x:number;y:number;z:number;direction:number[];remaining:number;last:number;until:number;cooldown:number;charge?:number;flight?:SkillFlight};
function launchSkillProjectile(a:SkillActor,p:AncientProfile,id:string,direction:unknown,c:SkillContext,now:number):string|null|undefined{
 const route=advancementRoute(p)?.id||'';
 if(c.projectileImpact||!isTravelingSkill(id,route))return;
 if(a.hp<=0)return '请在存活时使用技能';
 const key=id.startsWith('advanced:')?id.slice(-1):'',definition=SKILLS[id];
 if(route&&!key)return '技能不属于当前职业';
 const level=key?p.advancements?.[p.profession||'']?.skills[key]?.level||0:isFusionSkill(id)||isAuthorityJob(SKILLS[id]?.job||'')?masteryLevel(p,id):p.skills?.[id]||0;
 if(key?(!route||!level):(!definition||definition.job!==p.profession||!level||p.level<definition.unlock||isFusionSkill(id)&&!p.fusedJobs?.[p.profession||'']))return '技能尚未修炼';
 if(!key&&activeSkill(a,'transform',now))return '变身期间只能使用爪子';
 if((runtime(a).cooldowns[id]||0)>now)return '技能冷却中';
 if(!Array.isArray(direction)||direction.length!==3||!direction.every(Number.isFinite)||Math.abs(Math.hypot(...direction)-1)>.05)return '请瞄准可见的敌人';
 const vector=direction.map(v=>v/Math.hypot(...direction));
 const r=runtime(a),flight=skillFlight(p.profession||'',key||definition?.key||'X',route),range=skillTravelRange(level,a,now);
 const cooldown=now+(key?advancementCooldown(route,key):skillCooldown(id,level)||12)*1000*(1-ancientGearStats(p).cooldown)*(key||isFusionSkill(id)?1:branchCooldown(p,id));
 if((r.freeProjectiles?.length||0)>=12)return '飞行技能数量已满';
 const visualId=a.name+':'+now+':'+id;
 r.cooldowns[id]=cooldown;
 (r.freeProjectiles??=[]).push({visualId,id,job:p.profession||'',route,map:c.map,x:a.x,y:a.y,z:a.z,direction:vector,remaining:range,last:now,until:now+range/flight.speed*1000+500,cooldown,charge:r.effects.lifeChargedAttack?.level,flight});
 c.fx('swordwave',a.x+vector[0]*range,a.z+vector[2]*range,1,{target:'',phase:'skill-flight',flight,projectile:visualId,direction:vector,source:{x:a.x,y:a.y,z:a.z},level:range});
 return null;
}
export function castAncientSkill(a:SkillActor,p:AncientProfile,id:string,direction:unknown,c:SkillContext,now=Date.now()):string|null{
 if(/^advanced:[XQZC]$/.test(id)&&!p.advancements?.[p.profession||'']?.route){const base=PROFESSIONS[p.profession||'']?.skills.find(s=>SKILLS[s].key===id.slice(-1));if(base)id=base;}
 const level=id.startsWith('advanced:')?p.advancements?.[p.profession||'']?.skills[id.slice(-1)]?.level||1:(isFusionSkill(id)||isAuthorityJob(SKILLS[id]?.job||'')?masteryLevel(p,id):p.skills?.[id]||1);
 c={...c,castRange:skillTravelRange(level,a,now)};
 const time=a.skillRuntime?.advancedTime,charge=id!=='advanced:Z'&&a.advancement==='time-sovereign'?(time?.charges||0):0;
 const temporary=runtime(a).effects.lifeChargedAttack;
 if(charge)runtime(a).effects.lifeChargedAttack={until:now+1,level:charge};
 const launched=launchSkillProjectile(a,p,id,direction,c,now);
 const error=(launched!==undefined?launched:castAncientSkillImpl(a,p,id,direction,c,now))??null;
 if(charge&&!error&&time)time.charges=0;
 if(temporary)runtime(a).effects.lifeChargedAttack=temporary;else delete runtime(a).effects.lifeChargedAttack;
 return error;
}
function castAncientSkillImpl(a:SkillActor,p:AncientProfile,id:string,direction:unknown,c:SkillContext,now=Date.now()){
 const authority=castAuthority(a,p,id,direction,c,now);if(authority!==undefined)return authority;
 const advanced=castAdvancement(a,p,id,direction,c,now);
 if(advanced!==undefined)return advanced;
 if(isFusionSkill(id)){if(a.hp<=0||SKILLS[id].job!==p.profession||!p.fusedJobs?.[p.profession])return '技能尚未修炼';if(p.profession==='necromancer')return castNecromancer(a,p,id,direction,skillSourceContext(c,id),now);return castFusion(a,p,id,direction,skillSourceContext(c,id),now,ancientSkillDamage(p)*skillDamageMultiplier(a,now)*holyPower(p)*fusionDamageMultiplier(p.profession)*masteryPower(p,id)*(p.artifactEquipped==='divinity'&&SKILLS[id].key==='C'?1+.12*artifactStage(p):1));}
 const recalling=id==='shadowreturn'&&shadowRecallReady(a,now);
 const d=equippedGear(p,'weapon'),combo=d?.combo&&d.combo===p.profession?GROWTH_COMBOS[d.combo]:undefined,r=runtime(a),ready=!!combo&&!!r.gearChain&&r.gearChain.key===d!.combo&&r.gearChain.until>now&&id===combo.to;
 const start={x:a.x,z:a.z},relic=activeRelic(p),range=skillCastRange(id,(isFusionSkill(id)||isAuthorityJob(SKILLS[id]?.job||'')?masteryLevel(p,id):p.skills?.[id]||1)),target=['icebolt','stoneprison','storm'].includes(id)?selectSkillTarget(a,direction,range,c):undefined;
 const error=castSkillImpl(a,p,id,direction,relicCastContext(a,p,id,branchContext(a,p,id,skillSourceContext(c,id),now),now),now,ready?1+combo!.bonus:1);
 if(!error){if(!recalling&&r.cooldowns[id]>now)r.cooldowns[id]=now+(r.cooldowns[id]-now)*branchCooldown(p,id);if(id!=='weaken')queueBranchFinisher(a,p,id,target??selectSkillTarget(a,direction,range||30,c)??c.monsters.find(m=>m.hp>0&&skillAreaHits(a,m,6,c.map)&&lineClear(a.x,a.y,a.z,m.x,ancientMapHeight(c.map,m.x,m.z,m.y)+1,m.z,c.map)),now);const body=ancientSkillDamage(p)*skillDamageMultiplier(a,now)*holyPower(p);
  if(relic==='ice'&&id==='icebolt'&&target)for(let i=0;i<3;i++)queueRelic(a,p,{at:now+1000+i*1000,x:target.x,y:combatBodyFeet(target,ancientMapHeight(c.map,target.x,target.z,target.y))+1,z:target.z,radius:4,damage:body*.15,fx:'icebolt',slow:true});
  if(relic==='shadowblade'&&id==='shadowstep')queueRelic(a,p,{at:now+800,...start,radius:4,damage:body*.5,fx:'riftblade'});
  if(relic==='stonewright'&&id==='stoneprison'&&target)queueRelic(a,p,{at:now+1500,x:target.x,y:combatBodyFeet(target,ancientMapHeight(c.map,target.x,target.z,target.y))+1,z:target.z,radius:5,damage:body*.6,fx:'faultline'});
  if(relic==='lightning'&&id==='storm'&&target){const marks=r.relic?.marks||[];for(const m of skillAreaTargets(target,skillRadius(id,(isFusionSkill(id)||isAuthorityJob(SKILLS[id]?.job||'')?masteryLevel(p,id):p.skills?.[id]||1),isHoly(p)),c))if(marks.some(v=>v.id===m.id&&v.until>now)){queueRelic(a,p,{at:now+100,x:m.x,z:m.z,radius:3.5,damage:body*(1.6+.15*((isFusionSkill(id)||isAuthorityJob(SKILLS[id]?.job||'')?masteryLevel(p,id):p.skills?.[id]||1)))*.35,fx:'haste'});r.relic!.marks=r.relic!.marks.filter(v=>v.id!==m.id);}}
 }
 if(!error&&combo){if(ready)delete r.gearChain;if(id===combo.from)r.gearChain={key:d!.combo!,until:now+10000};}
 return error;
}
function castSkillImpl(a:SkillActor,p:AncientProfile,id:string,direction:unknown,c:SkillContext,now:number,gearPower:number){
 const s=Object.hasOwn(SKILLS,id)?SKILLS[id]:undefined,n=p.skills?.[id]||0,r=runtime(a);if(a.hp<=0)return '请在存活时使用技能';if(!s||s.job!==p.profession||n<=0||p.level<s.unlock)return '技能尚未修炼';if(id==='transform'&&activeBossForm(a,now))return '变身期间不能使用变身卡';if((r.cooldowns[id]||0)>now&&!(id==='shadowreturn'&&shadowRecallReady(a,now)))return '技能冷却中';if(activeSkill(a,'transform',now))return '变身期间只能使用爪子';
 if(id==='weaken'){const target=selectSkillTarget(a,direction,60*potionRangeMultiplier(a,now),c);if(!target)return '请瞄准可见的敌人';r.cooldowns.weaken=now+12000*(1-ancientGearStats(p).cooldown);c.damage(target,ancientSkillDamage(p)*(2.8+.3*n)*skillDamageMultiplier(a,now)*holyPower(p),undefined,'weaken');weaken(target,Math.min(.8,.05*n),now+n*8000);queueBranchFinisher(a,p,'weaken',target,now);c.fx('weaken',target.x,target.z,1);if(r.mode===3||r.mode===2&&!r.summon)r.mode=1;return null}
 const gear=ancientGearStats(p),body=gearPower*ancientSkillDamage(p)*skillDamageMultiplier(a,now)*holyPower(p);
 const range=skillCastRange(id,n),target=range?selectSkillTarget(a,direction,range,c):undefined;
 if(range&&!target)return skillTargetError(a,direction,range,c);
 if(EXPANSION_SKILLS.includes(id)){return castExpansionSkill(a,p,id,direction,c,now,body,target);}
 if(id==='summon'){if(r.summon)return '召唤兽已经在场';let point:{x:number;z:number}|undefined;for(const [dx,dz]of [[2,0],[-2,0],[0,2],[0,-2],[0,0]])if(!blocked(a.x+dx,a.z+dz,.8,c.map)){point={x:a.x+dx,z:a.z+dz};break}if(!point)return '没有召唤空间';const scale=.75+.05*n,hp=Math.floor(ancientProfileHealth(p)*scale*(1+gear.petHealth)*(isHoly(p)?1.5:1));r.summon={...point,hp:Math.floor(hp*(activeBranch(p)==='beastlord'?1.3:1)),maxHp:Math.floor(hp*(activeBranch(p)==='beastlord'?1.3:1)),damage:Math.max(1,Math.floor(ancientSkillDamage(p)*scale*(1+gear.pet)*holyPower(p))),until:now+100000,attackAt:0,target:'',level:n};r.mode=1;c.fx(id,point.x,point.z,2);return null}
 if(id==='haste'&&(!Array.isArray(direction)||direction.length!==3||!direction.every(Number.isFinite)||Math.hypot(direction[0],direction[2])<.001))return '请朝前方使用技能';
 r.cooldowns[id]=now+skillCooldown(id,n)*1000*(1-gear.cooldown);
 if(id==='haste'){
  const dir=direction as number[],length=Math.hypot(dir[0],dir[2]),dx=dir[0]/length,dz=dir[2]/length,startX=a.x,startZ=a.z,startY=a.y,hit=new Set<string>();
  r.effects.haste={until:now+s.duration*1000,level:n};
  for(let step=0;step<=60;step++){
   const x=startX+dx*step*.25,z=startZ+dz*step*.25,floor=ancientMapHeight(c.map,x,z,a.y-1.7),y=floor+1.7;
   if(step&&(blocked(x,z,.6,c.map,floor)||Math.abs(y-a.y)>1.2||bossBodyPathBlocked(a.x,a.z,x,z,floor,c.monsters,(bx,bz)=>ancientMapHeight(c.map,bx,bz))))break;
   a.x=x;a.z=z;a.y=y;
   for(const m of c.monsters)if(m.hp>0&&!hit.has(m.id)&&skillAreaHits({x,y,z},m,skillRadius(id,n,isHoly(p))*branchRadius(p,id),c.map)&&lineClear(x,y,z,m.x,ancientMapHeight(c.map,m.x,m.z,m.y)+1,m.z,c.map)){hit.add(m.id);c.damage(m,body*(3+.3*n))}
   if(step%8===0)c.fx(id,x,z,1,{target:'',source:{x:startX,y:startY-.25,z:startZ}});
  }
  c.fx(id,a.x,a.z,skillRadius(id,n,isHoly(p))*branchRadius(p,id),{target:'',source:{x:startX,y:startY-.25,z:startZ}});return null;
 }
 if(['vitality','power','rage','transform','icearmor'].includes(id)){r.effects[id]={until:now+s.duration*1000,level:n};if(id==='transform')r.mode=1;skillHealth(a,ancientProfileHealth(p),now);if(['power','rage','icearmor','haste'].includes(id)||id==='vitality'&&!!activeBranch(p)){const radius=(skillRadius(id,n,isHoly(p))||(id==='vitality'?4:0))*branchRadius(p,id);for(const m of c.monsters)if(skillAreaHits(a,m,radius,c.map)){c.damage(m,body*(id==='rage'?4+.4*n:3+.3*n));if(id==='icearmor')slow(m,Math.min(.7,.35+gear.slow),now+4000)}c.fx(id,a.x,a.z,radius)}else c.fx(id,a.x,a.z,2);return null}
 if(!target)return null;
 const impact=ELEMENTAL_IMPACTS[id];
 if(impact){
  const radius=skillRadius(id,n,isHoly(p))*branchRadius(p,id),delay=id==='inferno'?550:id==='tempest'?300:0;
  const damage=body*skillDirectMultiplier(id,n),burn=body*(impact.burn+impact.burnGrowth*n);
  if(radius&&(impact.seconds||id==='inferno')){
   r.fireFields=(r.fireFields||[]).filter(field=>field.until>=now&&field.map===c.map&&field.id!==id);
   r.fireFields.push({id,map:c.map,x:target.x,y:combatBodyFeet(target,ancientMapHeight(c.map,target.x,target.z,target.y))+1,z:target.z,radius,next:now+delay,until:now+delay+impact.seconds*1000,hit:damage,damage:burn});
  }else{
   if(delay){
    for(const m of skillAreaTargets(target,radius,c)){
     m.strikes??=[];
     if(m.strikes.length<64)m.strikes.push({skillId:id,owner:a.name,at:now+delay,damage});
    }
   }else c.damage(target,damage);
   if(impact.seconds&&target.hp>0){
    target.dots=(target.dots||[]).filter(dot=>dot.until>now&&(dot.owner!==a.name||dot.skillId!==id));
    if(target.dots.length>=8)target.dots.shift();
    target.dots.push({skillId:id,owner:a.name,until:now+(impact.seconds+1)*1000,next:now+1000,damage:burn});
   }
  }
  c.fx(id,target.x,target.z,radius||1,{level:n,target:radius?'':target.id,source:{x:a.x,y:a.y-.25,z:a.z}});
  return null;
 }
 if(id==='frostburst'){const radius=skillRadius(id,n,isHoly(p))*branchRadius(p,id);for(const m of skillAreaTargets(target!,radius,c))c.damage(m,body*skillDirectMultiplier(id,n));c.fx(id,target!.x,target!.z,radius,{target:target!.id});return null;}
 if(['swordwave','triplecut','swordrain','phantomblade'].includes(id)){
  if(id==='swordrain'&&activeRelic(p)==='swordsman'){const radius=skillRadius(id,n,isHoly(p))*branchRadius(p,id);for(let i=0;i<6;i++)queueRelic(a,p,{at:now+250+i*500,x:target.x,z:target.z,target:target.id,radius,damage:body*skillDirectMultiplier(id,n),fx:''});c.fx(id,target.x,target.z,radius,{target:target.id,source:{x:a.x,y:a.y,z:a.z}});return null;}
  const strikes=id==='triplecut'?[0,300,600].map((delay,i)=>({skillId:id,owner:a.name,at:now+delay,damage:body*skillDirectMultiplier(id,n)*.5**i})):id==='swordrain'?Array.from({length:6},(_,i)=>({skillId:id,owner:a.name,at:now+250+i*500,damage:body*skillDirectMultiplier(id,n)})):[{skillId:id,owner:a.name,at:now+(id==='phantomblade'?500:0),damage:body*skillDirectMultiplier(id,n)}];
  target.strikes=(target.strikes||[]);if(target.strikes.length+strikes.length>64){delete r.cooldowns[id];return '目标正在承受过多技能'}
  const radius=skillRadius(id,n,isHoly(p))*branchRadius(p,id);const victims=radius?skillAreaTargets(target,radius,c):[target];
  for(const m of victims){m.strikes=(m.strikes||[]);if(m.strikes.length+strikes.length>64)continue;for(const hit of strikes){if(hit.at>now)m.strikes.push({...hit});else if(m.hp>0)c.damage(m,hit.damage)}}c.fx(id,target.x,target.z,radius||2,{target:target.id,source:{x:a.x,y:a.y,z:a.z}});return null;
 }
 if(id==='slash')for(const m of skillAreaTargets(target,skillRadius(id,n,isHoly(p))*branchRadius(p,id),c))c.damage(m,body*skillDirectMultiplier(id,n));
 if(id==='soulbolt'){c.damage(target,body*skillDirectMultiplier(id,n));if(r.summon)r.summon.target=target.id}
 if(id==='icebolt'){c.damage(target,body*skillDirectMultiplier(id,n));slow(target,Math.min(.7,.2+.02*n+gear.slow),now+6000)}
 if(id==='hex'){c.damage(target,body*curseHitMultiplier('hex',n));weaken(target,Math.min(.4,.1+.02*n),now+10000);target.vulnerable=Math.min(.3,.08+.01*n);target.vulnerableUntil=now+10000}
 if(id==='drain'){const actual=c.damage(target,body*curseHitMultiplier('drain',n,(target.vulnerableUntil||0)>now));a.hp=Math.min(a.maxHp||100,a.hp+Math.min(actual*.3,(a.maxHp||100)*.2))}
 if(id==='chain'){const jumpRadius=(16+n-1)/2*(isHoly(p)?1.5:1)*(activeBranch(p)==='thunderfield'?1.35:1),solo=!c.monsters.some(m=>m.hp>0&&m.id!==target.id&&skillAreaHits(target,m,jumpRadius,c.map));let current=target;const seen=new Set<string>(),links:{x:number;y:number;z:number;target:string;height:number}[]=[];for(let i=0;i<Math.min(c.monsters.length,activeBranch(p)==='heavenwrath'?2:n+2+gear.chainTargets+(isHoly(p)?2:0)+(activeBranch(p)==='thunderfield'?3:0));i++){seen.add(current.id);const size=FOREST_KINDS[current.kind]?.size??(current.kind==='lord'?3.4:current.kind==='chief'?2.7:1),height=(current.kind==='hunter'?2.1:1.65)*size*.5;links.push({x:current.x,y:combatBodyFeet(current,ancientMapHeight(c.map,current.x,current.z,current.y))+height,z:current.z,target:current.id,height});c.damage(current,body*skillDirectMultiplier(id,n)*.75**i*(i===0&&solo?1.5:1));const next=c.monsters.filter(m=>m.hp>0&&!seen.has(m.id)&&skillAreaHits(current,m,(16+n-1)/2*(isHoly(p)?1.5:1)*(activeBranch(p)==='thunderfield'?1.35:1),c.map)).sort((x,y)=>Math.hypot(x.x-current.x,x.z-current.z)-Math.hypot(y.x-current.x,y.z-current.z))[0];if(!next)break;current=next}c.fx(id,target.x,target.z,1,{target:target.id,source:{x:a.x,y:a.y-.25,z:a.z},links});return null}
 if(['blizzard','storm','doom'].includes(id)){const radius=skillRadius(id,n,isHoly(p))*branchRadius(p,id);for(const m of skillAreaTargets(target,radius,c)){const amount=id==='blizzard'?1.25+.1*n:id==='storm'?1.6+.15*n:.8+.08*n;m.dots=(m.dots||[]).filter(d=>d.until>now&&(d.owner!==a.name||d.skillId!==id));if(m.dots.length>=8)m.dots.shift();m.dots.push({skillId:id,owner:a.name,until:now+s.duration*1000,next:now,damage:body*amount,area:{x:target.x,y:combatBodyFeet(target,ancientMapHeight(c.map,target.x,target.z,target.y))+1,z:target.z,radius,map:c.map}});if(id==='blizzard')slow(m,Math.min(.7,.25+.01*n+gear.slow),now+6000);if(id==='doom')weaken(m,Math.min(.4,.1+.01*n),now+8000)}}
 c.fx(id,target.x,target.z,skillRadius(id,n,isHoly(p))*branchRadius(p,id)||1);return null;
}
export function ancientAuxShot(a:SkillActor,p:AncientProfile,direction:unknown,c:SkillContext,now=Date.now()){
 if(swordFormAttack(a,p,direction,c,now))return null;
 if(p.advancements?.[p.profession||'']?.route)return '升华职业不使用旧职业印记';
 const r=runtime(a),form=activeSkill(a,'transform',now);if(form){if(now-r.lastAux<600)return;r.lastAux=now;const target=selectSkillTarget(a,direction,4.5,c);c.fx('claw',a.x,a.z,1);if(target){c.damage(target,ancientSkillDamage(p)*((125+10*form)/100)*skillDamageMultiplier(a,now)*holyPower(p),undefined,'claw');queueBranchFinisher(a,p,'claw',target,now);}return}
 if(r.mode===1)return;if(now-r.lastAux<350)return;r.lastAux=now;const target=selectSkillTarget(a,direction,60*potionRangeMultiplier(a,now),c);if(!target)return '请瞄准可见的敌人';
 if(r.mode===2&&r.summon){r.summon.target=target.id;c.fx('mark',target.x,target.z,1);return}
 return '请按技能键使用削弱';
}
export function tickAncientSkills(a:SkillActor,p:AncientProfile,c:SkillContext,dt:number,now=Date.now()){
 if(p.profession==='summoner'){const r=runtime(a);if(r.mode===3||r.mode===2&&!r.summon)r.mode=1;}
 tickAuthority(a,p,c,dt,now);
 const retiredFusion=isFusionJob(p.profession||'')&&!!runtime(a).advancementIdentity?.includes('|')&&runtime(a).advancementIdentity!.split('|')[1]!==p.profession;
 reconcileAdvancementRuntime(a,p,c.map,a.hp<=0);
 if(retiredFusion)for(const m of c.monsters){
  m.strikes=m.strikes?.filter(v=>v.owner!==a.name||!v.skillId?.startsWith('advancement:'));
  m.dots=m.dots?.filter(v=>v.owner!==a.name||!v.skillId?.startsWith('advancement:'));
  m.frozenDamage=m.frozenDamage?.filter(v=>v.owner!==a.name||!v.attack?.startsWith('advancement:'));
  if(m.timeDistortion?.owner===a.name)delete m.timeDistortion;
 }

 const pending=runtime(a).freeProjectiles||[];
 runtime(a).freeProjectiles=pending.filter(v=>{
  if(a.hp<=0||v.map!==c.map||v.job!==p.profession||v.route!==(p.advancements?.[p.profession||'']?.route||'')||now>v.until)return false;
  const step=Math.min(v.remaining,(v.flight?.speed||40)*Math.max(0,now-v.last)/1000),origin={...a,x:v.x,y:v.y,z:v.z};
  const end={x:v.x+v.direction[0]*step,y:v.y+v.direction[1]*step,z:v.z+v.direction[2]*step};
  const hit=skillProjectileContact(origin,v.direction,step,{...c,aimTarget:undefined,castRange:undefined},(v.flight?.radius||.7)+SKILL_CONTACT.lanePadding);
  const surface=skillSurfaceContact(origin,end,c.map);
  const finish=(x:number,z:number,target='')=>c.fx('swordwave',x,z,0,{target,phase:'flight-impact',projectile:v.visualId});
  if(surface&&(!hit||surface.t<=hit.t)){finish(surface.x,surface.z);return false;}
  if(hit){
   finish(hit.x,hit.z,hit.monster.id);
   const r=runtime(a),savedCooldown=r.cooldowns[v.id],savedCharge=r.effects.lifeChargedAttack;
   r.cooldowns[v.id]=0;
   if(v.charge)r.effects.lifeChargedAttack={until:now+1,level:v.charge};
   try{castAncientSkill(a,p,v.id,v.direction,{...c,aimTarget:hit.monster,projectileImpact:true},now);}
   finally{if(savedCharge)r.effects.lifeChargedAttack=savedCharge;else delete r.effects.lifeChargedAttack;if(savedCooldown===undefined)delete r.cooldowns[v.id];else r.cooldowns[v.id]=savedCooldown;}
   return false;
  }
  Object.assign(v,{...end,last:now,remaining:v.remaining-step});
  if(v.remaining<=0){finish(end.x,end.z);return false;}return true;
 });
 tickFusion(a,p,c,now,dt);
 tickBerserker(a,p,c,now);
 tickPaladin(a,p,c,now);
 tickStormcaller(a,p,c,now);
 tickVoltstalker(a,p,c,now);
 tickCrystalist(a,p,c,now);
 tickWinterwarden(a,p,c,now);
 tickAdvancedFire(a,p,c,now);
 tickAdvancedCurse(a,p,c,now);
 tickAdvancedSword(a,p,c,now);
 tickAdvancedShadow(a,p,c,now);
 tickAdvancedStone(a,p,c,now);
 tickAdvancedSummon(a,p,c,dt,now);
 tickAdvancedElements(a,p,c,now);
 tickAdvancedRift(a,p,c,now);
 tickAdvancedAbyss(a,p,c,now);
 tickAdvancedTime(a,p,c,now);
 if(a.hp<=0)clearPendingSkillDamage(a.name,c.monsters);
 const r=runtime(a);if(r.shadowAnchor&&r.shadowAnchor.until<=now){
  if(a.hp>0&&p.profession==='shadowblade'&&r.shadowAnchor.map===c.map)castExpansionSkill(a,p,'shadowreturn',undefined,skillSourceContext(c,'shadowreturn'),now,ancientSkillDamage(p)*skillDamageMultiplier(a,now)*holyPower(p),undefined,true);
  else delete r.shadowAnchor;
 }if(r.bossForm&&r.bossForm.until<=now)delete r.bossForm;skillHealth(a,ancientProfileHealth(p),now);for(const [id,e]of Object.entries(r.effects))if(e.until<=now)delete r.effects[id];if(a.hp<=0){delete r.fireFields;delete r.relic;delete r.shadowAnchor;delete r.bossForm;r.effects={};if(r.summon){delete r.summon;r.cooldowns.summon=now+100000*(1-ancientGearStats(p).cooldown)}r.mode=1;skillHealth(a,ancientProfileHealth(p),now);return}
 const vitality=activeSkill(a,'vitality',now);if(vitality)a.hp=Math.min(a.maxHp||100,a.hp+(a.maxHp||100)*vitality*.01*dt);
 tickRelic(a,p,c,now);tickBranch(a,p,c,now);
 const branchTicks=new Map<string,SkillContext>();const tickContext=(id:string)=>{if(!branchTicks.has(id))branchTicks.set(id,branchContext(a,p,id,skillSourceContext(c,id),now));return branchTicks.get(id)!;};
 if(r.fireFields){
  r.fireFields=r.fireFields.filter(field=>field.map===c.map&&p.profession==='fire'&&(field.id==='inferno'?field.hit>0:now<field.until+1000));
  for(const field of r.fireFields){
   if(field.next>now||field.next>field.until)continue;
   const amount=field.id==='inferno'&&field.damage>0?field.hit*2.5:field.hit||field.damage;
   field.hit=0;field.next=Math.min(field.until+1000,field.next+1000);
   const context=tickContext(field.id);
   for(const m of c.monsters)if(skillAreaHits(field,m,field.radius,c.map))context.damage(m,amount);
  }
 }
 for(const m of c.monsters){const due=(m.strikes||[]).filter(v=>v.owner===a.name&&v.at<=now);m.strikes=(m.strikes||[]).filter(v=>!(v.owner===a.name&&v.at<=now));for(const hit of due)if(m.hp>0){if(hit.skillId==='advancement:riftlord:Z:proc')c.fx('riftlord-strangle',m.x,m.z,3,{target:m.id,phase:'impact'});if(hit.skillId==='advancement:time-sovereign:C:proc')c.fx('time-sovereign-strangle',m.x,m.z,3,{target:m.id,phase:'impact'});tickContext(hit.skillId||'periodic').damage(m,hit.damage);}for(const d of m.dots||[])if(d.owner===a.name&&d.next<=now&&(d.timeRate?d.timeRate.remaining>0:d.until>now)&&m.hp>0){const count=d.timeRate?Math.min(d.timeRate.remaining,1+Math.floor((now-d.next)/d.timeRate.interval)):1;if(d.timeRate){d.timeRate.remaining-=count;d.next+=count*d.timeRate.interval;}else d.next=now+1000;if(!d.area||d.area.map===c.map&&skillAreaHits(d.area,m,d.area.radius,c.map)){const stormScale=d.skillId==='storm'&&d.area?(1-.15*Math.min(1,Math.hypot(m.x-d.area.x,m.z-d.area.z)/Math.max(.001,d.area.radius)))*(isAncientBoss(m.kind)?1.3:1):1;tickContext(d.skillId||'periodic').damage(m,d.damage*count*stormScale)}}m.dots=(m.dots||[]).filter(d=>d.timeRate?d.timeRate.remaining>0:d.until>now)}
 const pet=r.summon;if(pet){if(pet.hp<=0||pet.until<=now){delete r.summon;if(a.advancement!=='spiritcaller')r.cooldowns.summon=(pet.hp<=0?now:pet.until)+100000*(1-ancientGearStats(p).cooldown);r.mode=1}else{let target=c.monsters.find(m=>m.id===pet.target&&m.hp>0);const visible=(m:SkillMonster)=>summonHeightContact(ancientMapHeight(c.map,pet.x,pet.z),a.advancement==='spiritcaller'?1.9:2.2,2.8,m,ancientMapHeight(c.map,m.x,m.z,m.y))&&lineClear(pet.x,(ancientMapHeight(c.map,pet.x,pet.z))+1,pet.z,m.x,combatBodyFeet(m,ancientMapHeight(c.map,m.x,m.z,m.y))+1,m.z,c.map);if(target&&!visible(target))target=undefined;if(!target&&a.advancement!=='spiritcaller')target=c.monsters.filter(m=>m.hp>0&&Math.hypot(m.x-pet.x,m.z-pet.z)<20&&visible(m)).sort((x,y)=>Math.hypot(x.x-pet.x,x.z-pet.z)-Math.hypot(y.x-pet.x,y.z-pet.z))[0];const tx=target?.x??a.x,tz=target?.z??a.z,distance=Math.hypot(tx-pet.x,tz-pet.z);if(target&&distance<2.8&&summonHeightContact(ancientMapHeight(c.map,pet.x,pet.z),a.advancement==='spiritcaller'?1.9:2.2,2.8,target,ancientMapHeight(c.map,target.x,target.z,target.y))&&visible(target)){if(now>=pet.attackAt){pet.attackAt=now+1000;pet.damage=Math.max(1,Math.floor(ancientSkillDamage(p)*(.75+.05*pet.level)*(1+ancientGearStats(p).pet)*skillDamageMultiplier(a,now)*holyPower(p)));const key=activeBranch(p);if(a.advancement==='spiritcaller'&&(r.advancedSummon?.revivalUntil||0)>now)(target.masteryMarks??={})[a.name+':rebirth']={owner:a.name,id:'advancement:spiritcaller:C',until:now+2000};c.damage(target,pet.damage*(key==='beastlord'?1.25:key==='spiritpack'?.8:1),'summon',a.advancement==='spiritcaller'?'advancement:spiritcaller:X':a.advancement==='beastlord'?'advancement:beastlord:X':undefined,false,{x:pet.x,y:ancientMapHeight(c.map,pet.x,pet.z)+1.3,z:pet.z});if(key==='spiritpack')queueBranchFinisher(a,p,'petEcho',target,now,pet.damage);c.fx('petHit',target.x,target.z,1)}}else if(distance>2||target&&!visible(target)){if(c.map==='dunes'||c.map==='forest'||c.map==='city'||c.map==='blight'||c.map==='skyreach'||c.map==='frostcourt'||c.map==='starfall'||c.map==='sanctum'){if(now>=(pet.pathAt||0)||Math.hypot(tx-(pet.pathX??tx),tz-(pet.pathZ??tz))>5){pet.path=(c.map==='dunes'?dunesPath:c.map==='skyreach'?skyreachPath:c.map==='frostcourt'?frostcourtPath:c.map==='starfall'?starfallPath:c.map==='sanctum'?sanctumPath:c.map==='blight'?blightPath:c.map==='city'?cityPath:forestPath)(pet.x,pet.z,tx,tz);pet.pathAt=now+2000;pet.pathX=tx;pet.pathZ=tz}while(pet.path?.length&&Math.hypot(pet.path[0].x-pet.x,pet.path[0].z-pet.z)<.7)pet.path.shift()}const waypoint=pet.path?.[0],dx=(waypoint?.x??tx)-pet.x,dz=(waypoint?.z??tz)-pet.z,d=Math.hypot(dx,dz)||1,step=Math.min(d,dt*((r.relic?.petRushUntil||0)>now?11:7)*(activeSkill(a,'spiritAscendant',now)?1.2:1)),x=pet.x+dx/d*step,z=pet.z+dz/d*step;if(!blocked(x,z,.8,c.map)){pet.x=x;pet.z=z}else if(!blocked(x,pet.z,.8,c.map))pet.x=x;else if(!blocked(pet.x,z,.8,c.map))pet.z=z}}}
}
