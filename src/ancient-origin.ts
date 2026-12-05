// © 2026 Felix — Astrift. All rights reserved.
import {chapterPoint,chapterSafe} from './ancient-geography.js';
export const ORIGIN_AREAS=[['弃誓港','Harbor of Forsaken Oaths',340,349],['铸权熔庭','Court of the First Forge',350,359],['万器回廊','Hall of Unclaimed Relics',360,369],['初誓之心','Heart of the First Covenant',370,380]] as const;
export const ORIGIN_SPAWNS=Array.from({length:24},(_,i)=>{const region=Math.floor(i/6),slot=i%6,p=chapterPoint('origin',[-18,0,18][slot%3],[50,190,330,480][region]+Math.floor(slot/3)*23);return {kind:['oath_drudge','forge_bound','relic_keeper','covenant_guard'][region],level:340+region*10+Math.floor(slot*10/6),region,...chapterSafe('origin',p.x,p.z,2)};});
export const ORIGIN_BOSSES=[{kind:'first_artificer',level:360,region:1,...chapterPoint('origin',0,260)},{kind:'covenant_heart',level:380,region:3,...chapterPoint('origin',0,555)}];
