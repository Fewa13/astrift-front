// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {ARTIFACTS,type ArtifactId} from './ancient-artifacts.js';
import type {DungeonRun} from './ancient-dungeon';
export const ARTIFACT_ELEMENTS=['fire','water','wood','metal','earth'] as const;
export type ArtifactEvidence={elements:string[];skills:string[];combos:number;healed:number;fragments:number;kills:number;damage:number;lastCombo?:Record<string,number>;attunement?:string;phaseAt?:number;deaths:number;reactions?:string[];consumedKills?:number;comboTargets?:string[];defenses?:Record<number,number>;defenseAt?:number};
export const ARTIFACT_CHALLENGES:Record<ArtifactId,readonly [string,string][]>={
 elements:[['五元素守卫','Five Element Guardians'],['元素共鸣仪式','Rite of Resonance'],['五行交错','Elemental Crossfire'],['元素源核','Primal Element Core']],
 void:[['裂痕连招','Fracture Combination'],['裂隙追猎','Rift Hunt'],['虚空交锋','Void Duel'],['断刃守护者','Guardian of the Broken Blade']],
 abyss:[['深渊求生','Abyssal Survival'],['噬魂仪式','Soul Feast'],['濒危反击','Last Stand'],['深渊君王','Sovereign of the Abyss']],
 hourglass:[['时序竞速','Race Against Time'],['回溯解局','Rewind the Sequence'],['逆时追猎','Counterclock Hunt'],['永恒守时者','Keeper of Eternity']],
 crown:[['不朽试炼','Trial of Endurance'],['王冠守誓','Crown Oath'],['最后防线','Last Defense'],['不朽守护者','Immortal Guardian']],
 divinity:[['收集神格碎片','Collect Divine Shards'],['破碎诸相','Shattered Aspects'],['诸神交锋','Clash of Divinities'],['神格重铸','Reforge Divinity']],
 origin:[['起源之门','Gate of Origin'],['原初诸相','Primordial Aspects'],['万象归一','Convergence'],['起源最终守护者','Final Guardian of Origin']],
};
// Every ownership stage has a different encounter roster, rather than replaying one scaled dungeon.
const roster:Record<ArtifactId,string[][][]>={
 elements:[[['crystal_fire','crystal_water'],['crystal_wood','crystal_metal'],['crystal_earth']],[['crystal_earth','crystal_water'],['crystal_fire','crystal_wood'],['crystal_metal','crystal_earth']],[['crystal_fire','crystal_metal'],['crystal_water','crystal_earth'],['crystal_wood','rootwarden']],[['crystal_wood','crystal_water'],['crystal_fire','crystal_metal'],['crystal_earth','starbound_heart']]],
 void:[[['hunter','hunter'],['emptyking'],['starbound_heart']],[['hunter','emptyking'],['sky_sovereign'],['emptyking']],[['starbound_heart'],['emptyking','hunter'],['sky_sovereign']],[['emptyking','hunter'],['sky_sovereign','hunter'],['starbound_heart']]],
 abyss:[[['grox','hunter'],['blight_lord'],['furnace_regent']],[['blight_lord','hunter'],['immaculate_judge'],['blight_lord']],[['furnace_regent'],['blight_lord','hunter'],['immaculate_judge']],[['immaculate_judge'],['furnace_regent'],['blight_lord']]],
 hourglass:[[['hunter','hunter'],['thunder_warden'],['hourglass_regent']],[['hourglass_regent'],['frost_crowned'],['thunder_warden']],[['thunder_warden','hunter'],['hourglass_regent'],['frost_crowned']],[['frost_crowned'],['thunder_warden'],['hourglass_regent']]],
 crown:[[['chief'],['frost_crowned'],['buried_marshal']],[['buried_marshal','hunter'],['frost_crowned'],['chief','lord']],[['frost_crowned','hunter'],['buried_marshal'],['sky_sovereign']],[['sky_sovereign'],['frost_crowned'],['buried_marshal']]],
 divinity:[[['furnace_regent'],['buried_marshal','sky_sovereign'],['starbound_heart','hourglass_regent']],[['hourglass_regent','hunter'],['furnace_regent'],['sky_sovereign','starbound_heart']],[['buried_marshal','furnace_regent'],['hourglass_regent'],['starbound_heart','sky_sovereign']],[['sky_sovereign','hourglass_regent'],['buried_marshal','furnace_regent'],['starbound_heart']]],
 origin:[[['emptyking','crystal_earth'],['hourglass_regent','furnace_regent'],['starbound_heart']],[['blight_lord','crystal_fire'],['frost_crowned','sky_sovereign'],['hourglass_regent']],[['buried_marshal','immaculate_judge'],['emptyking','thunder_warden'],['sky_sovereign']],[['hourglass_regent','emptyking'],['furnace_regent','frost_crowned'],['starbound_heart','sky_sovereign']]],
};
export function artifactEncounter(id:ArtifactId,stage:number,phase:number){return roster[id][stage]?.[phase]||[];}
export function newArtifactEvidence():ArtifactEvidence{return {elements:[],skills:[],combos:0,healed:0,fragments:0,kills:0,damage:0,deaths:0};}
export function artifactObjectives(run:DungeonRun){
 const a=run.artifact!,e=a.evidence||newArtifactEvidence(),stage=a.stage,legacy=stage===0?a.legacyCredit||0:0;
 const objective=(zh:string,en:string,value:number,total:number)=>({zh,en,value:Math.min(value,total),total});
 const list=a.id==='elements'?[objective('以对应元素击败五行守卫','Defeat guardians with matching elemental attunement',e.elements.length,5)]:a.id==='void'?[objective('完成标记引爆连招','Detonate marked targets',e.combos+legacy,2+stage)]:a.id==='abyss'?[objective('通过战斗恢复生命','Restore health through combat',e.healed,a.healthGoal||1)]:a.id==='hourglass'?[objective('限时完成战斗阶段','Complete phases before the deadline',run.stage,2),...(stage>0?[objective('成功回溯生命或位置','Successfully rewind health or position',a.rewound?1:0,1)]:[])]:a.id==='crown'?[objective('存活并守住三道防线（仅一次保命）','Survive three defenses (one safety charge)',e.kills+legacy,3)]:a.id==='divinity'?[objective('收集精英神格碎片','Collect guardian shards',e.fragments+legacy,5)]:[objective('通过多阶段守护者战','Defeat the multi-phase guardians',e.kills+legacy,5),objective('使用四种技能造成有效伤害','Deal effective damage with four skills',e.skills.length,4)];
 if(stage===1){
  if(a.id==='elements')list.push(objective('在燃烧与减速共存时命中不同敌人','Hit distinct burning and slowed enemies',e.reactions?.length||0,2));
  else if(a.id==='void')list.push(objective('在不同目标上完成引爆','Detonate distinct marked targets',e.comboTargets?.length||0,2));
  else if(a.id==='abyss')list.push(objective('吞噬标记完成击杀','Kill by consuming abyss marks',e.consumedKills||0,1));
  else if(a.id==='crown')list.push(objective('战斗中守住三座王冠祭坛（每座10秒）','Defend each crown altar in combat for 10 seconds',Object.values(e.defenses||{}).filter(v=>v>=10000).length,3));
  else if(a.id==='divinity')list.push(objective('以两种技能破除神格诸相','Strike the divine aspects with two skills',e.skills.length,2));
 }
 if(stage===2&&a.id==='crown')list.push(objective('不消耗试炼保命机会','Preserve the trial safety charge',a.safetyUsed?0:1,1));
 if(stage===2)list.push(objective('无倒地完成高难挑战','Clear the challenge without falling',e.deaths===0?1:0,1));
 return list;
}
export function artifactObjectivesComplete(run:DungeonRun){return artifactObjectives(run).every(v=>v.value>=v.total);}
export function recordArtifactHit(run:DungeonRun,input:{id:string;kind:string;target:string;actual:number;maxHp:number;killed:boolean;combo:boolean;reacting?:boolean;consumed?:boolean;now:number}){
 const a=run.artifact;if(!a||run.status!=='active'||!(input.actual>0))return false;
 const e=a.evidence??=newArtifactEvidence();e.damage+=input.actual;
 if(input.id&&!['melee','weapon'].includes(input.id)&&!input.id.startsWith('artifact:')&&!input.id.startsWith('potion:')&&!e.skills.includes(input.id))e.skills.push(input.id);
 if(input.reacting&&!(e.reactions||[]).includes(input.target))(e.reactions??=[]).push(input.target);
 if(input.combo){if(!(e.comboTargets||[]).includes(input.target))(e.comboTargets??=[]).push(input.target);const stamps=e.lastCombo??={};if(input.now-(stamps[input.target]||0)>=1000){e.combos++;stamps[input.target]=input.now;}}
 if(input.killed){e.kills++;if(input.consumed)e.consumedKills=(e.consumedKills||0)+1;if(a.id==='elements'&&['prism','judgment','erosion','siphon'].includes(input.id)&&input.kind==='crystal_'+a.attunement&&!e.elements.includes(a.attunement||''))e.elements.push(a.attunement!);if(a.id==='divinity')e.fragments++;}
 return true;
}
export function artifactTrialJob(id:ArtifactId){return ARTIFACTS[id].job;}
