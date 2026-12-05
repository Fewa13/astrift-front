import type {QuestStep} from './ancient-quests';
import {mapChapterNPCs} from './ancient-geography.js';
type Text=[string,string];
export const ORIGIN_NPCS=mapChapterNPCs({
 originAsur:{name:'阿苏尔',en:'Asur',map:'origin',x:-9,z:18,role:['追索第一份誓约','Seek the First Covenant'] as Text},
 harborseal:{name:'弃誓者的航簿',en:'Logbook of the Forsaken',map:'origin',x:12,z:110,role:['调查航簿','Read the logbook'] as Text},
 forgemaster:{name:'熔庭守匠·赫弥',en:'Hemi, Keeper of the Forge',map:'origin',x:-12,z:168,role:['最后的守匠','The Last Artificer'] as Text},
 forgeseal:{name:'初代铸权台',en:'The First Authority Anvil',map:'origin',x:12,z:285,role:['读取铸造记录','Read the forge record'] as Text},
 relicseal:{name:'无主者名册',en:'Register of the Unclaimed',map:'origin',x:-14,z:382,role:['调查遗物名册','Read the relic register'] as Text},
 covenantseal:{name:'初誓契约',en:'The First Covenant',map:'origin',x:13,z:585,role:['见证誓约','Witness the covenant'] as Text}
});
const talk=(id:string,npc:string,title:Text,dialogue:Text):QuestStep=>({id:'origin-'+id,map:'origin',kind:'talk',npc,title,goal:['调查或交谈','Investigate or talk'],dialogue,reward:{xpFraction:.025,coins:500}});
const kill=(id:string,kind:string,count:number,region:number,title:Text):QuestStep=>({id:'origin-'+id,map:'origin',kind:'kill',kinds:[kind],count,region,title,goal:[`击败${count}个${title[0]}`,`Defeat ${count} ${title[1]}`],reward:{xpFraction:.04,coins:800}});
const level=(n:number):QuestStep=>({id:'origin-level'+n,kind:'level',level:n,title:['承受誓约的重量','Bear the Covenant'],goal:[`达到${n}级`,`Reach level ${n}`]});
export const ORIGIN_QUESTS:QuestStep[]=[
 level(340),{id:'origin-enter',kind:'enter',map:'origin',title:['初誓遗庭','Court of the First Covenant'],goal:['进入初誓遗庭','Enter the Court of the First Covenant']},
 talk('arrival','originAsur',['不是神赐','No Gift of the Gods'],['碑林残页指向这座工坊。先看港口：这里运走的不是成品神器，而是撤离的人。力量的起源，也许藏在他们为何必须离开。','The missing pages lead to this workshop. The harbor shipped out people, not finished relics. Why they fled may explain where the power began.']),
 kill('harbor','oath_drudge',12,0,['负誓劳役','Oathbound Drudges']),
 talk('log','harborseal',['最后一艘船','The Last Ship'],['航簿最后一页没有货物清单，只有献出记忆者的名字。船离港后，工坊再也没有响起下工的钟。','The last page lists no cargo, only those who surrendered their memories. After that ship departed, the workshop bell never marked another shift.']),
 level(350),talk('forge','forgemaster',['代价如何铸成','How a Price Is Forged'],['神器保存力量，权柄约束力量。最初的铸造者用自己的记忆作为边界，使力量不再无限吞噬世界。熔庭守卫仍将一切来者视作夺权者。','Relics preserve power; authorities constrain it. The first artificers gave their memories to form boundaries, so power could no longer consume the world without limit. The guards still mistake every visitor for a usurper.']),
 kill('bound','forge_bound',12,1,['缚炉铸卫','Furnacebound Guardians']),
 kill('artificer','first_artificer',1,1,['初代铸权者','The First Artificer']),
 talk('anvil','forgeseal',['被保留下来的裂痕','A Fracture Left Intact'],['铸台记录显示，力量从未被创造，只被分割并封存。第一道边界留下了无法愈合的裂痕；工匠选择保留它，提醒后来者代价仍在。','The anvil records creation of no new power: it was divided and sealed. The first boundary left a fracture that could not heal. Its makers kept it as a reminder of the enduring cost.']),
 level(360),kill('keepers','relic_keeper',12,2,['遗器看守','Relic Keepers']),
 talk('register','relicseal',['没有主人的神器','Relics Without Owners'],['每一件原型器旁都刻着一个空名。它们不是等待主人，而是在纪念那些让其他人得以存活的人。权柄不是血统，而是一份必须被承担的责任。','An empty name lies beside every prototype. They do not await owners; they remember those who let others survive. Authority is no bloodline, but a responsibility to bear.']),
 level(370),kill('guards','covenant_guard',12,3,['初誓执卫','Covenant Wardens']),level(380),
 kill('heart','covenant_heart',1,3,['初誓之心','Heart of the First Covenant']),
 talk('covenant','covenantseal',['力量的边界','The Boundary of Power'],['契约重新显现：持有者不得以守护之名抹去被守护者的选择。裂痕另一端传来回应，但那不是召唤。先把这份誓约带回去，让每个持有力量的人都能读到。','The covenant reads: no bearer may erase another’s choices in the name of protection. Something answers beyond the fracture, but it is no summons. Bring this covenant home, so every bearer of power may read it.'])
];
