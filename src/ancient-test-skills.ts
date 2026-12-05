import {isAuthorityJob} from './ancient-authority';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {PROFESSIONS, PROFESSION_FUSIONS, SKILLS} from './ancient-skills';
import {BOSS_CARDS,bossCardKey} from './ancient-boss-cards';
import type {AncientProfile} from './ancient-rules';
import {isAncientTestAccount,isAncientSandboxAccount} from './ancient-test-accounts';
export function setTestSkillLevels(name:string,p:AncientProfile,value:unknown,sandbox=false):string|null{
 if(!(sandbox?isAncientSandboxAccount(name):isAncientTestAccount(name)))return 'AdminTest only';
 if(!value||typeof value!=='object'||Array.isArray(value))return 'Invalid skill levels';
 const entries=Object.entries(value);
 if(!entries.length||entries.length>Object.keys(SKILLS).length)return 'Invalid skill levels';
 for(const [id,level]of entries)if(!Object.hasOwn(SKILLS,id)||typeof level!=='number'||!Number.isSafeInteger(level)||level<1)return 'Skill levels must be integers that can be represented exactly and are at least 1';
 p.skills={...p.skills,...Object.fromEntries(entries)};
 return null;
}
export function setTestPlayerLevel(name:string,p:AncientProfile,value:unknown,sandbox=false):string|null{
 if(!(sandbox?isAncientSandboxAccount(name):isAncientTestAccount(name)))return 'AdminTest only';
 if(typeof value!=='number'||!Number.isSafeInteger(value)||value<1)return 'Player level must be a positive safe integer';
 p.level=value;p.xp=0;return null;
}
export function supplyTestBossCards(name:string,p:AncientProfile,sandbox=false):string|null{
 if(!(sandbox?isAncientSandboxAccount(name):isAncientTestAccount(name)))return 'AdminTest only';
 for(const kind of Object.keys(BOSS_CARDS))p.materials[bossCardKey(kind)]=Math.max(999,p.materials[bossCardKey(kind)]||0);
 return null;
}

export function restoreTestProfessions(name:string,p:AncientProfile,sandbox=false){
 if(!(sandbox?isAncientSandboxAccount(name):isAncientTestAccount(name)))return false;
 p.ascension??={day:'',attempts:0,jobs:{}};
 p.fusedJobs??={};
 p.consumedJobs??={};
 for(const [job,definition] of Object.entries(PROFESSIONS)){
  delete p.consumedJobs[job];
  if(isAuthorityJob(job)){const progress=(p.authority??={})[job]??={tokens:[]};progress.submitted=true;progress.unlocked=true;for(const id of definition.skills){(p.skills??={})[id]=Math.max(6,p.skills?.[id]||0);(p.mastery??={})[id]??={level:1,points:0};}continue;}
  const progress=p.ascension.jobs[job]??={permit:true,step:3,count:0,holy:true};
  Object.assign(progress,{permit:true,step:3,holy:true});
  if(Object.hasOwn(PROFESSION_FUSIONS,job))p.fusedJobs[job]=true;
  for(const id of definition.skills){(p.skills??={})[id]=Math.max(6,p.skills?.[id]||0);if(Object.hasOwn(PROFESSION_FUSIONS,job))(p.mastery??={})[id]??={level:1,points:0};}
 }
 return true;
}

export function setTestHoly(name:string,p:AncientProfile,value:unknown,sandbox=false):string|null{
 if(!(sandbox?isAncientSandboxAccount(name):isAncientTestAccount(name)))return 'AdminTest only';
 if(typeof value!=='boolean')return 'Holy state must be true or false';
 if(!p.profession||!Object.hasOwn(PROFESSIONS,p.profession))return 'Choose a profession first';
 p.ascension??={day:'',attempts:0,jobs:{}};
 const progress=p.ascension.jobs[p.profession]??={permit:true,step:3,count:0,holy:false};
 progress.holy=value;
 return null;
}
