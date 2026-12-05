// The final direction of later chapters is deliberately not fixed here.
import {chapterPoint,chapterSafe,chapterHeight,chapterBlocked,chapterClear,chapterPath} from './ancient-geography.js';
import {ancientBaseAttack,ancientBaseHealth} from './ancient-gear.js';
import {ancientMobHealth,ancientMobDamageScale} from './ancient-mob-stats.js';
export const TERMINUS_LEVEL=300;
export const TERMINUS_KINDS:Record<string,{name:string;en:string;size:number;range:number;speed:number;boss:boolean}>={
 oath_drudge:{name:'负誓劳役',en:'Oathbound Drudge',size:1.5,range:3.2,speed:3.5,boss:false},
 forge_bound:{name:'缚炉铸卫',en:'Furnacebound Guardian',size:1.9,range:4,speed:3,boss:false},
 relic_keeper:{name:'遗器看守',en:'Relic Keeper',size:1.5,range:23,speed:3.1,boss:false},
 covenant_guard:{name:'初誓执卫',en:'Covenant Warden',size:2,range:4.8,speed:3.3,boss:false},
 first_artificer:{name:'初代铸权者',en:'The First Artificer',size:3.6,range:9,speed:3.4,boss:true},
 covenant_heart:{name:'初誓之心',en:'Heart of the First Covenant',size:4.5,range:19,speed:3,boss:true},
 runic_sentinel:{name:'碑文守卫',en:'Runic Sentinel',size:1.65,range:3.2,speed:3.3,boss:false},
 history_echo:{name:'历史残影',en:'Echo of History',size:1.35,range:4,speed:4.2,boss:false},
 memory_weaver:{name:'记忆编织者',en:'Memory Weaver',size:1.5,range:23,speed:3.1,boss:false},
 terminus_warden:{name:'终界执卫',en:'Terminus Warden',size:2.1,range:4.8,speed:2.7,boss:false},
 memory_severer:{name:'断忆者',en:'The Memory Severer',size:3.5,range:9,speed:3.3,boss:true},
 first_witness:{name:'最初见证者',en:'The First Witness',size:4.6,range:19,speed:3.1,boss:true}
};
export const TERMINUS_AREAS=[['无名碑原','Nameless Memorial',300,309,65],['残忆战场','Battlefield of Echoes',310,319,200],['原初档案库','Primordial Archive',320,329,345],['终界之座','Throne of Eternity',330,340,530]] as const;
export const terminusHeight=(x:number,z:number)=>chapterHeight('terminus',x,z);
export const terminusBlocked=(x:number,z:number,r=.6,feet=terminusHeight(x,z))=>chapterBlocked('terminus',x,z,r,feet);
export const terminusLineClear=(ax:number,ay:number,az:number,bx:number,by:number,bz:number)=>chapterClear('terminus',ax,ay,az,bx,by,bz);
export const terminusPath=(ax:number,az:number,bx:number,bz:number)=>chapterPath('terminus',ax,az,bx,bz);
export function terminusMonsterHP(kind:string,level:number){const d=TERMINUS_KINDS[kind];if(!d)return 0;const factor=kind==='terminus_warden'?1.35:kind==='memory_weaver'?.9:1,base=ancientMobHealth(level,ancientBaseAttack(level)*12*factor)*.75;return Math.round(base*(kind==='memory_severer'?7:kind==='first_witness'||kind==='covenant_heart'?10:d.boss?7:1));}
export function terminusMonsterDamage(kind:string,level:number){const d=TERMINUS_KINDS[kind];return d?Math.round(ancientBaseHealth(level)*(d.boss?(kind==='first_witness'?.18:.16):kind==='terminus_warden'?.065:kind==='memory_weaver'?.045:.05)*(d.boss?1:ancientMobDamageScale(level))):0;}
export const TERMINUS_SPAWNS=Array.from({length:24},(_,i)=>{const region=Math.floor(i/6),slot=i%6,kind=['runic_sentinel','history_echo','memory_weaver','terminus_warden'][region],p=chapterPoint('terminus',[-24,-9,9,24][slot%4],[45,180,320,485][region]+Math.floor(slot/4)*22);return {kind,level:300+region*10+Math.floor(slot*10/6),...chapterSafe('terminus',p.x,p.z,2.1),region};});
export const TERMINUS_BOSSES=[{kind:'memory_severer',level:320,...chapterPoint('terminus',0,380),region:2},{kind:'first_witness',level:340,...chapterPoint('terminus',0,550),region:3}];
export type TerminusProgress={unlocked?:boolean;records?:Record<string,boolean>;cores?:number;pending?:{record:string;ids:string[];until:number}};
export const TERMINUS_RECORDS=['founding','war','archive'] as const;
export const TERMINUS_SKILLS:Record<string,[string,string,string,string]>={
 archiveRay:['封存射线','Archival Ray','躲开已锁定的直线射线。','Step out of the locked straight ray.'],
 severingSweep:['断忆横扫','Severing Sweep','离开断刃正面的扇形范围。','Move out of the blade’s frontal sector.'],
 brokenRecord:['交错断层','Broken Record','两道断层之间留有空隙，切勿沿线逃跑。','Use the gap between the two fault lines; do not run along them.'],
 firstSun:['最初日轮','The First Sun','日轮锁定方向后横向躲避。','Dodge sideways after the sunray locks its direction.'],
 witnessSeal:['见证封印','Witness Seal','离开脚下的封存圆环。','Leave the seal beneath your feet.'],
 sealedHorizon:['封存地平线','Sealed Horizon','进入内圈或退到外缘以外。','Enter the inner circle or move beyond the outer edge.'],
 memoryCollapse:['记忆坍缩','Memory Collapse','避开两处锁定落点。','Avoid the two locked impact sites.'],
 lastTestimony:['最后的证词','Last Testimony','三道扇区之间仍有安全通道。','Safe lanes remain between the three sectors.'],
 unwrittenDawn:['未写的黎明','Unwritten Dawn','同时避开脚下圆区与横向射线。','Avoid both the ground circle and the crosswise ray.']
};
export function terminusCanEnter(p:{level:number;terminus?:TerminusProgress}){return p.level>=300&&p.terminus?.unlocked===true;}
