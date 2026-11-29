// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import type {AncientProfile} from './ancient-rules';

export const FUSION_DAMAGE_SCALE=.765;
export const FUSION_DAMAGE_MULTIPLIER=2.8*FUSION_DAMAGE_SCALE;
const fusionDamageByJob: Record<string,number>={elementalist:3.2,voidsword:3.5,abyssal:3.35,chrono:3.15};
export function fusionDamageMultiplier(job?:string){
 return fusionDamageByJob[job||'']===undefined?FUSION_DAMAGE_MULTIPLIER:Math.round(fusionDamageByJob[job||'']*FUSION_DAMAGE_SCALE*1000000)/1000000;
}

const growth: Record<string,number> = {timecurse:.04,timedominion:.035,timeflow:.025,timeresurrection:.03,spacefracture:.045,spacefold:.035,spaceswap:.035,spacecollapse:.03,
 raiseSkeleton:.055,consumeSoul:.04,necropolis:.04,
 prism:.045,judgment:.035,erosion:.06,siphon:.05,
 voidslash:.05,riftassault:.045,voiddomain:.03,execution:.032,
 abysstouch:.045,devour:.05,descent:.037,avatar:.03,
 temporalrift:.045,chronoshift:.04,rewind:.025,stasis:.022,
};
export const masteryLevel=(p:AncientProfile,id:string)=>p.mastery?.[id]?.level||1;
export const skeletonLimit=(level:number)=>level**2+2;
export const skeletonAttackEfficiency=(slots:number)=>slots<=48?1:(slots<=96?48+(slots-48)*.5:72+48*Math.log(slots/96))/slots;
export function skeletonFormation(index:number){
 const angle=index*2.399963229728653;
 const radius=.62*Math.sqrt(index);
 return {x:Math.cos(angle)*radius,z:Math.sin(angle)*radius};
}
export const skeletonSlots=(pet:{count?:number;merged?:number})=>pet.merged??pet.count??1;
export function releasableSkeletons(p:AncientProfile,state:{reserve:number[];reserveCount?:number;legion:{until:number;hp?:number;count?:number;merged?:number}[]}|undefined,now=Date.now()){
 if(!state)return 0;
 const active=state.legion.reduce((total,pet)=>total+(pet.until>now&&pet.hp!==0?skeletonSlots(pet):0),0);
 const reserve=(state.reserveCount||0)+state.reserve.length;
 return Math.max(0,Math.min(reserve,skeletonLimit(masteryLevel(p,'raiseSkeleton'))-active));
}
export const masteryExponent:Readonly<Record<string,number>>={prism:1.6,voidslash:1.5,abysstouch:1.4,temporalrift:1.5,raiseSkeleton:1.8};
export const masteryCost=(id:string,level:number)=>Math.ceil((25+12*Math.pow(level,masteryExponent[id]??2))*(1+(growth[id]||0)*4));
export const contributionMasterySkills=['prism','voidslash','abysstouch','temporalrift'] as const;
export type MasteryDamage=Record<string,Record<string,number>>;
export function recordMasteryDamage(target:{masteryDamage?:MasteryDamage},owner:string,id:string|undefined,actual:number){
 if(!id||!contributionMasterySkills.includes(id as typeof contributionMasterySkills[number])||!Number.isFinite(actual)||actual<=0)return;
 const damage=target.masteryDamage??={};if(!Object.hasOwn(damage,owner))Object.defineProperty(damage,owner,{value:{},enumerable:true,writable:true,configurable:true});const skills=damage[owner];skills[id]=(skills[id]||0)+actual;
}
export function contributedMastery(target:{maxHp:number;masteryDamage?:MasteryDamage},owner:string){
 return target.masteryDamage&&Object.hasOwn(target.masteryDamage,owner)?contributionMasterySkills.filter(id=>(target.masteryDamage?.[owner]?.[id]||0)>=target.maxHp*.2):[];
}
export const masteryPower=(p:AncientProfile,id:string)=>1+(growth[id]||0)*Math.min(99,masteryLevel(p,id)-1);
export function masteryReward(player:number,monster:number,boss:boolean,elite:boolean){
 const difference=monster-player;
 if(difference<-Math.max(8,Math.ceil(player*.15)))return 0;
 const points=difference<-3?1:difference<=3?4:Math.min(10,5+Math.floor(difference/4));
 return points*(boss?8:elite?3:1);
}
export function awardMastery(p:AncientProfile,id:string,points:number){
 if(!growth[id]||points<=0)return false;
 const record=((p.mastery??={})[id]??={level:1,points:0});
 const before=record.level;
 record.points+=points;
 while(record.level<100&&record.points>=masteryCost(id,record.level)){
  record.points-=masteryCost(id,record.level++);
 }
 if(record.level>=100)record.points=0;
 return record.level>before;
}
