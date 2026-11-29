import type {QuestStep} from './ancient-quests';
import {mapChapterNPCs} from './ancient-geography.js';
type Text=[string,string];
export const TERMINUS_NPCS={
 echoCaptain:{name:'迦恩的记忆影像',en:'Caen’s Recorded Echo',map:'terminus',x:8,z:175,role:['古代守军记录','Ancient Garrison Record'] as Text},
 thronekeeperseal:{name:'前庭记录终端',en:'Forecourt Record Terminal',map:'terminus',x:-10,z:480,role:['前庭记录','Forecourt Record'] as Text},
 terminusAsur:{name:'阿苏尔',en:'Asur',map:'terminus',x:-8,z:18,role:['记忆追索者','Seeker of Lost Memory'] as Text},
 archivist:{name:'守录者伊瑟',en:'Iset, Keeper of Records',map:'terminus',x:10,z:300,role:['碑林守录者','Memorial Archivist'] as Text},
 memorialseal:{name:'无名史碑',en:'Nameless Chronicle',map:'terminus',x:-12,z:95,role:['调查碑文','Read the inscription'] as Text},
 foundingseal:{name:'初建记忆水晶',en:'Founding Memory Crystal',map:'terminus',x:12,z:120,role:['记忆共鸣','Memory Resonance'] as Text},
 warseal:{name:'战场记忆水晶',en:'Battlefield Memory Crystal',map:'terminus',x:-12,z:225,role:['记忆共鸣','Memory Resonance'] as Text},
 archiveseal:{name:'原初记忆水晶',en:'Primordial Memory Crystal',map:'terminus',x:12,z:335,role:['记忆共鸣','Memory Resonance'] as Text},
 archivecore0seal:{name:'五行档案核心',en:'Elemental Archive Core',map:'terminus',x:-20,z:400,role:['档案核心','Archive Core'] as Text},
 archivecore1seal:{name:'净化档案核心',en:'Purification Archive Core',map:'terminus',x:20,z:410,role:['档案核心','Archive Core'] as Text},
 archivecore2seal:{name:'星时档案核心',en:'Stellar-Time Archive Core',map:'terminus',x:0,z:430,role:['档案核心','Archive Core'] as Text},
 witnessseal:{name:'见证者的残留意志',en:'The Witness’s Remaining Will',map:'terminus',x:0,z:575,role:['封存历史','Sealed History'] as Text}
};mapChapterNPCs(TERMINUS_NPCS);
const reward={xpFraction:.02,coins:300},talk=(id:string,npc:string,title:Text,dialogue:Text,extra:Partial<QuestStep>={}):QuestStep=>({id:'terminus-'+id,title,goal:['调查记录','Investigate the record'],kind:'talk',map:npc==='duneelder'?'dunes':'terminus',npc,dialogue,reply:['继续','Continue'],reward,...extra});
const kill=(id:string,kind:string,count:number,region:number,title:Text):QuestStep=>({id:'terminus-'+id,title,goal:[`击败${count}个敌人`,`Defeat ${count} enemies`],kind:'kill',map:'terminus',kinds:[kind],count,region,reward});
const level=(n:number):QuestStep=>({id:'terminus-level'+n,title:['沉淀记忆的力量','Grow into the Memory'],goal:[`达到${n}级`,`Reach level ${n}`],kind:'level',level:n,reward:{}});
export const TERMINUS_QUESTS:QuestStep[]=[
 talk('signal','duneelder',['比祭坛更古老的记忆','A Memory Older Than the Altars'],['砂钟恢复流动时，放出了一段早于五行祭坛建立的记忆。它指向终界碑林。我会先到那里等你；我们要找的是证据，不是另一道命令。','When the hourglass resumed, it released a memory older than the Five Altars. It points to the Terminus of Eternity. I will meet you there. We seek evidence, not another order.'],{reward:{unlockTerminus:true}}),
 level(300),{id:'terminus-enter',title:['终界碑林','The Terminus of Eternity'],goal:['进入终界碑林','Enter the Terminus of Eternity'],kind:'enter',map:'terminus',reward},
 talk('arrival','terminusAsur',['没有名字的守望','A Watch Without Names'],['这些碑没有刻下君主的名字，却保留了每一次装置启用的日期。先调查史碑，再让水晶中的守卫认出你。','These monuments name no rulers, yet preserve every activation date. Read the chronicle, then face the guardians within the crystal.']),
 kill('sentinels','runic_sentinel',18,0,['碑文之间','Between the Inscriptions']),
 talk('inscription','memorialseal',['最初的约定','The First Covenant'],['五行祭坛最初不是武器。它们调节土地与水脉；净化装置则清理能量回流的残余。两者曾共同维护一个脆弱的平衡。','The Five Altars were not built as weapons. They regulated soil and waterways; purification devices cleared the residue of returning energy. Together they maintained a fragile balance.']),
 talk('founding','foundingseal',['让石头作证','Let the Stones Testify'],['激活水晶，击败三名碑文守卫，才能释放初建记录。发起者需要留在附近；队友可以协助。','Activate the crystal and defeat three Runic Sentinels to release the founding record. The initiator must remain nearby; allies may help.'],{resonance:'founding',reply:['激活记忆共鸣','Activate Memory Resonance']}),
 talk('first-record','terminusAsur',['同一套装置','One Network'],['记录把祭坛与净化装置称为“同一条回路的两端”。星核为它们供能，星仪分配负载；砂钟只负责记录与校准，并非灾难的起点。','The record calls the altars and purifiers the two ends of one circuit. Star cores supplied power, observatories distributed the load, and hourglasses recorded and calibrated it. The hourglass was not the origin of the disaster.']),
 level(310),kill('echoes','history_echo',20,1,['未结束的战争','The Unfinished War']),
 talk('war','warseal',['战场不再重演','End the Battlefield’s Refrain'],['这不是过去与现在的切换。水晶只存储了当年的守军指令。激活它，击败三道历史残影，让未读完的战报继续。','This is no passage between past and present. The crystal holds the soldiers’ orders. Activate it and defeat three echoes so the interrupted report may continue.'],{resonance:'war',reply:['激活记忆共鸣','Activate Memory Resonance']}),
 talk('war-record','echoCaptain',['被改写的负载','The Altered Load'],['战争中，有人把民用回路改作武器，并要求净化装置吞下超出设计的回流。记录没有留下下令者的名字；我们不能替缺失的证据编造答案。','During the war, someone weaponized the civilian circuit and demanded that purifiers absorb more feedback than they could withstand. The issuer’s name is missing. We cannot invent an answer for lost evidence.']),
 level(320),talk('archive','archivist',['仍在守护的档案','An Archive Still Guarded'],['我不是守护王朝，我守护未经删改的记录。星核与星仪失去同步时，砂钟被迫反复校准同一瞬间。断忆者仍在执行删除异常的命令。','I guard unaltered records, not a dynasty. When cores and observatories lost synchronization, hourglasses were forced to recalibrate the same instant. The Severer still executes an order to erase anomalies.']),
 kill('weavers','memory_weaver',18,2,['解开记忆之网','Unweave the Memory']),
 talk('archive-memory','archiveseal',['删去之前','Before the Erasure'],['击败三个记忆编织者，取回删除指令发出之前的记录。','Defeat three Memory Weavers to recover the record from before the erasure order.'],{resonance:'archive',reply:['激活记忆共鸣','Activate Memory Resonance']}),
 kill('severer','memory_severer',1,2,['留下无法删去的证明','Leave Proof That Cannot Be Erased']),
 ...[0,1,2].map(i=>talk('core'+i,'archivecore'+i+'seal',([['归还五行记录','Restore the Elemental Record'],['归还净化记录','Restore the Purification Record'],['归还星时记录','Restore the Stellar-Time Record']] as Text[])[i],([['祭坛负责分流，不负责裁决。','The altars divided the flow; they did not pass judgment.'],['净化装置的失败来自过载，而非净化本身的恶意。','The purifiers failed under overload, not through malice.'],['星核、星仪与砂钟的记录重新吻合。三个核心同意开放通往终界之座的道路。','Core, observatory and hourglass records agree again. The three cores open the road to the Throne of Eternity.']] as Text[])[i],{terminusCore:i})),
 level(330),kill('wardens','terminus_warden',20,3,['最后一道命令','The Last Order']),level(340),
 talk('warning','terminusAsur',['见证并不等于宽恕','Witness Is Not Absolution'],['最初见证者记得全部灾难，却认定封存历史才能避免重演。我们必须证明，后来者有能力承担真相，而不是再次利用它。','The First Witness remembers the entire disaster, but believes only secrecy can prevent its return. We must show that those who come after can bear the truth without turning it into another weapon.']),
 kill('witness','first_witness',1,3,['最初见证者','The First Witness']),
 talk('truth','witnessseal',['被封存的黎明','The Sealed Dawn'],['我曾看见回路崩塌，也曾把幸存者的名字从记录里删去。我以为遗忘能够止住灾难。带走这些记录吧。关于神器与权柄的第一份注记仍残缺：那是人们为保存与约束力量付出的代价，不是一道任你索取的赐予。','I saw the circuit fall, and erased survivors’ names from its record. I thought forgetting could end the disaster. Take these records. The first note on artifacts and authorities remains incomplete: they arose from a price paid to preserve and constrain power, not a gift to be claimed at will.']),
 talk('end','terminusAsur',['让历史属于后来者','History Belongs to Those Who Follow'],['我们知道了装置为何建立，也知道它们为何失控。但第一份注记仍然缺页。先让这些记录回到世人手中，下一步由证据决定。','We know why the devices were built and why they failed. The first note is still missing pages. Let these records return to the world; the evidence will decide what comes next.'],{reward:{xpFraction:.05,coins:3000,materials:{core:30,'supply:skill-choice':1}}})
];

// Reuse the existing repeatable patrol protocol while a character approaches a level gate.
for(const [target,npc,kind,region]of [[310,'terminusAsur','runic_sentinel',0],[320,'echoCaptain','history_echo',1],[330,'archivist','memory_weaver',2],[340,'thronekeeperseal','terminus_warden',3]] as const){
 const gate='terminus-level'+target,at=TERMINUS_QUESTS.findIndex(q=>q.id===gate),patrol={gate,target},prefix=gate+'-patrol';
 const brief=talk(prefix+'-brief',npc,['守住未读完的历史','Guard the Unfinished Record'],['清理24个附近守卫，然后带回观察记录。若尚未准备好继续深入，可以再次巡逻。','Clear twenty-four nearby guardians, then return your observations. Repeat the patrol if you need more preparation.']);brief.id=prefix+'-brief';brief.patrol=patrol;
 const fight=kill(prefix+'-clear',kind,24,region,['整理共鸣噪声','Clear the Resonance Noise']);fight.id=prefix+'-clear';fight.patrol=patrol;
 const report=talk(prefix+'-report',npc,['让记录继续流传','Let the Record Continue'],['这份记录已经保存。准备好后继续前行，也可以再次守护这片碑林。','The record is safe. Continue when ready, or keep protecting the memorial.']);report.id=prefix+'-report';report.patrol={...patrol,last:true};
 TERMINUS_QUESTS.splice(at,0,brief,fight,report);
}
