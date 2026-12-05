// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import type {AncientProfile} from './ancient-rules';
export const ARTIFACTS={
 elements:{zh:'元素之心',en:'Heart of Elements',level:150,targets:['crystal_fire','crystal_water','crystal_wood','crystal_metal','crystal_earth'],job:'elementalist',color:'#ffbf65'},
 void:{zh:'虚空断刃',en:'Blade of the Void',level:150,targets:['emptyking','starbound_heart','sky_sovereign'],job:'voidsword',color:'#c086ff'},
 abyss:{zh:'深渊之心',en:'Abyssal Heart',level:150,targets:['blight_lord','immaculate_judge','furnace_regent'],job:'abyssal',color:'#ff577c'},
 hourglass:{zh:'永恒沙漏',en:'Eternal Hourglass',level:150,targets:['hourglass_regent','thunder_warden','frost_crowned'],job:'chrono',color:'#67e9ed'},
 crown:{zh:'不朽王冠',en:'Immortal Crown',level:200,targets:['buried_marshal','sky_sovereign','frost_crowned'],job:'',color:'#ffe491'},
 origin:{zh:'起源',en:'The Origin',level:270,targets:['hourglass_regent','starbound_heart','sky_sovereign'],job:'',color:'#fff7d6'},
 divinity:{zh:'破碎神格',en:'Shattered Divinity',level:240,targets:['hourglass_regent','buried_marshal','sky_sovereign','starbound_heart','furnace_regent'],job:'',color:'#f8ace9'},
};
export type ArtifactId=keyof typeof ARTIFACTS;
export type ArtifactRecord={stage:number;fragments?:Record<string,boolean>;trail?:number;marks:Record<string,number>;revision?:number;clue?:boolean;legacy?:{trail:number;marks:Record<string,number>;ready:boolean;credit:number};tasks?:Record<string,number>};
export const ARTIFACT_STAGES=[['沉睡','Dormant'],['觉醒','Awakened'],['超越','Transcendent'],['神化','Divine']];
export function artifactStage(p:AncientProfile){return p.artifactEquipped?p.artifacts?.[p.artifactEquipped]?.stage||0:0}
export function recordArtifactVictory(p:AncientProfile,kind:string,share:number){
 if(share<.35)return;
 for(const [key,spec] of Object.entries(ARTIFACTS)){
  if(p.level<spec.level||!spec.targets.includes(kind)||!artifactClueFound(p,key as ArtifactId))continue;
  const id=key as ArtifactId;
  const record=((p.artifacts??={})[id]??={stage:0,marks:{}});
  if(record.stage>0)continue;
  record.marks[kind]=Math.min(artifactRequirement(record.stage),(record.marks[kind]||0)+1);
 }
}
export function artifactRequirement(stage:number){return stage===0?1:0}
function originEligible(p:AncientProfile){
 return Object.keys(ARTIFACTS).filter(id=>id!=='origin'&&p.artifacts?.[id as ArtifactId]?.stage===4).length>=2
  &&Object.values(p.mastery||{}).filter(skill=>skill.level>=ARTIFACT_ROUTES.origin.mastery).length>=4
  &&Object.values(p.secrets||{}).filter(value=>value===2).length>=3;
}
export function completeArtifactTrial(p:AncientProfile,id:ArtifactId,expectedStage:number,legacy=false){
 const spec=Object.hasOwn(ARTIFACTS,id)?ARTIFACTS[id]:null, record=spec&&p.artifacts?.[id];
 if(!spec||!record||record.stage!==expectedStage||!legacy&&!canStartArtifactTrial(p,id))return false;
 record.stage++;record.tasks={};record.revision=2;return true;
}

export const ARTIFACT_ROUTES:Record<ArtifactId,{clue:string;mastery:number;minutes:number;guardian:string;final:string}>={
 elements:{clue:'forest',mastery:8,minutes:12,guardian:'crystal_earth',final:'crystal_fire'},
 void:{clue:'starfall',mastery:10,minutes:10,guardian:'emptyking',final:'starbound_heart'},
 abyss:{clue:'blight',mastery:10,minutes:12,guardian:'blight_lord',final:'furnace_regent'},
 hourglass:{clue:'dunes',mastery:12,minutes:5,guardian:'hourglass_regent',final:'thunder_warden'},
 crown:{clue:'frostcourt',mastery:12,minutes:12,guardian:'frost_crowned',final:'buried_marshal'},
 divinity:{clue:'skyreach',mastery:15,minutes:9,guardian:'sky_sovereign',final:'starbound_heart'},
 origin:{clue:'sanctum',mastery:15,minutes:8,guardian:'hourglass_regent',final:'starbound_heart'},
};
export function artifactMasteryRequirement(id:ArtifactId,stage:number){return ARTIFACT_ROUTES[id].mastery+Math.max(0,Math.min(3,stage))*3}
export function artifactClueFound(p:AncientProfile,id:ArtifactId){
 if(!Object.hasOwn(ARTIFACTS,id))return false;
 return !!p.artifacts?.[id]?.stage||!!p.artifacts?.[id]?.clue||(id==='origin'?p.secrets?.sanctum===2&&originEligible(p):p.secrets?.[ARTIFACT_ROUTES[id].clue]===2);
}
export function artifactMastery(p:AncientProfile,id:ArtifactId){
 const ids:Record<string,string[]>={elements:['prism','judgment','erosion','siphon'],void:['voidslash','riftassault','voiddomain','execution'],abyss:['abysstouch','devour','descent','avatar'],hourglass:['temporalrift','chronoshift','rewind','stasis']};
 return Math.max(0,...Object.entries(p.mastery||{}).filter(([skill])=>!ids[id]||ids[id].includes(skill)).map(([,v])=>v.level));
}
export function canStartArtifactTrial(p:AncientProfile,id:ArtifactId){
 if(!Object.hasOwn(ARTIFACTS,id)||!artifactClueFound(p,id))return false;
 const spec=ARTIFACTS[id],record=p.artifacts?.[id],stage=record?.stage||0;
 if(p.level<spec.level||stage>=4)return false;
 if(stage===0&&record?.legacy?.ready)return true;
 if(stage>0&&!artifactFragmentsReady(p,id))return false;
 return (stage>0||(record?.trail||0)>=ARTIFACT_TRACE_COUNT)
  &&artifactMastery(p,id)>=artifactMasteryRequirement(id,stage)
  &&(id!=='origin'||originEligible(p));
}
// A profile revision and archived evidence make migration repeatable and preserve every earned stage.
export function migrateArtifacts(p:AncientProfile){
 if(p.artifactRevision===2)return false;
 const oldLevels:Record<ArtifactId,number>={elements:150,void:170,abyss:170,hourglass:190,crown:210,divinity:240,origin:270};
 for(const id of Object.keys(ARTIFACTS) as ArtifactId[]){
  const old=p.artifacts?.[id],discovered=!!old||p.secrets?.[ARTIFACT_ROUTES[id].clue]===2||(id!=='origin'&&p.level>=oldLevels[id]);
  if(!discovered)continue;
  const record=((p.artifacts??={})[id]??={stage:0,marks:{}}),marks={...record.marks},trail=record.trail||0;
  const done=ARTIFACTS[id].targets.filter(kind=>(marks[kind]||0)>=1).length;
  const ready=trail>=ARTIFACT_TRACE_COUNT&&done===ARTIFACTS[id].targets.length&&Math.max(0,...Object.values(p.mastery||{}).map(v=>v.level))>=ARTIFACT_ROUTES[id].mastery;
  record.clue=true;record.revision=2;record.legacy={trail,marks,ready,credit:Math.min(1,(Math.min(1,trail)+done)/(1+ARTIFACTS[id].targets.length))};
  // Existing boss effort becomes permanent stage-I task progress, never a second reward.
  record.tasks??={};record.tasks.legacy=done;if(ready)record.trail=Math.max(1,record.trail||0);
 }
 p.artifactRevision=2;return true;
}

export const ARTIFACT_COMBAT={
 survivalCooldown:180000,crownWeakness:6000,crownDamageScale:.75,
 voidRiftRadius:6,voidRiftTicks:3,voidRiftInterval:700,voidRiftDamage:.42,
 chronoAnchorExtension:2000,chronoEchoMultiplier:1.3,
 abyssHealingDuration:5000,abyssHealingMultiplier:1.12,
};

// Public discovery metadata contains no location, bearing or search offsets.
export const ARTIFACT_TRACE_COUNT=1;
export const ARTIFACT_CLUES:Record<ArtifactId,{story:[string,string];riddle:[string,string]}>={
 elements:{story:['五座祭坛曾共同守护森林，水晶巨人并非自然之心的主人。','Five altars once guarded the forest together; their crystal titans do not own nature’s heart.'],riddle:['当五行的道路汇聚，别只仰望巨人的冠顶；古木环抱的空隙里，仍有未散的余息。','Where the five paths converge, look beyond the titans’ crowns. A breath of nature lingers in a clearing embraced by old trees.']},
 void:{story:['沉星的穹顶封住了潮水，却未能缝合空间留下的伤口。','The sunken domes sealed out the sea, but not the wounds in space.'],riddle:['循铜制引擎走入低处的档案回廊。书页失声之后，裂痕仍在回应第三次敲击。','Follow the copper engines into the lower archive passage. Beyond the silent pages, a fracture still answers the third knock.']},
 abyss:{story:['侵蚀吞没了旧日道路，却始终未能让深处的心跳停息。','Corruption swallowed the old roads, but never silenced the heartbeat beneath them.'],riddle:['越过腐根与旧营地，向蚀心领主守望的深处寻找。不要追逐嚎叫，留意紫色荒土中尚未熄灭的脉动。','Beyond corrupted roots and the old camp, seek the depths watched by the Blightheart Lord. Ignore the howls; listen for a pulse in the violet earth.']},
 hourglass:{story:['向导把灯留给迟归者；有些等待，从未被砂钟计入。','The guides left their lamps for late travelers. Some waiting was never counted by the hourglass.'],riddle:['商路在绿洲之后弯折。离开迎风的沙脊，在旧路背风的石影中，寻找不肯流尽的一粒沙。','Beyond the oasis the caravan road bends. Leave the windward ridge and search the sheltered stone shadows for a grain that will not fall.']},
 crown:{story:['王令已裂，铸工的誓言却仍留在冰与火之间。','The royal edict broke; the smiths’ oath remains between ice and fire.'],riddle:['越过冰堡的门影，听旧熔炉沉默的余音。王冠不在统治者头上，而在铸誓之地等待无人签署的新命令。','Beyond the icekeep gate, listen to the silence of the old furnaces. The crown waits at the oathforge for an order no ruler has signed.']},
 divinity:{story:['雷声曾被星仪收走，陨落的权能却仍系在高空的遗构上。','The astrolabes captured thunder; fallen power still clings to the structures above.'],riddle:['沿着升高的天桥，来到最高的观星台。断索与失声星仪相望之处，破碎的光还记得神明的重量。','Follow the rising bridges to the highest observatory. Where broken cables face a silent orrery, fractured light remembers the weight of a god.']},
 origin:{story:['被抹去的罪名终有尽头，被保留的名字却仍有明天。','An erased accusation has an ending; a preserved name still has a tomorrow.'],riddle:['循圣域的光走过高台，直到最后的圆环。不要只寻找审判的终点；在环外的静默里，起源等待重新开始。','Follow the sanctum’s light across the terraces to the final circle. Beyond the end of judgment, in the quiet outside the ring, Origin waits to begin again.']},
};

// Public fragment clues deliberately exclude coordinates and bearings.
export function artifactFragmentPlan(id:ArtifactId,stage:number){
 if(stage<1||stage>3)return [];
 const routes:ArtifactId[]=['elements','abyss','origin','void','crown','divinity','hourglass'];
 const offset=routes.indexOf(id),count=[0,3,5,7][stage],maps=[0,3,4,5][stage];
 return Array.from({length:count},(_,i)=>{const relic=routes[(offset+i%maps)%routes.length];return {key:stage+':'+i,relic,map:ARTIFACT_ROUTES[relic].clue,second:i>=maps,core:i===count-1&&stage>=2};});
}
export function artifactFragmentProgress(p:AncientProfile,id:ArtifactId){const stage=p.artifacts?.[id]?.stage||0,plan=artifactFragmentPlan(id,stage);return {found:plan.filter(v=>p.artifacts?.[id]?.fragments?.[v.key]).length,total:plan.length};}
export function artifactFragmentsReady(p:AncientProfile,id:ArtifactId){const v=artifactFragmentProgress(p,id);return v.total>0&&v.found===v.total;}

export const ARTIFACT_ACTIVE_COOLDOWNS:Record<ArtifactId,number>={hourglass:20,elements:30,void:25,abyss:30,crown:35,divinity:30,origin:40};
