import {meleeLevelBaseDamage} from './ancient-melee-balance';
import {tickArtifactCast,ARTIFACT_ACTIVE_SECONDS,type ArtifactCast} from './ancient-artifact-active';
import {chapterPath} from './ancient-geography';
import {ORIGIN_SPAWNS,ORIGIN_BOSSES} from './ancient-origin';
import {communityCeiling} from './ancient-community';
import {TERMINUS_SPAWNS,TERMINUS_BOSSES,TERMINUS_RECORDS,terminusMonsterHP,terminusPath,terminusCanEnter} from './ancient-terminus';
import {xpNeeded as growthXPNeeded,versionFourXPNeeded,versionThreeXPNeeded,versionTwoXPNeeded,previousXPNeeded,legacyXPNeeded} from './ancient-rules';
import {potionIncomingMultiplier} from './ancient-potion-effects';
import {levelPressure,monsterGrowth,reductionCap,cappedIncoming} from './ancient-combat-balance';
import {artifactRelicPoint} from './ancient-artifact-locations';
import {artifactPresence} from './ancient-artifact-discovery';
import {ARTIFACT_ELEMENTS,artifactEncounter,artifactObjectivesComplete,recordArtifactHit,newArtifactEvidence} from './ancient-artifact-trials';
import {recordMasteryDamage,contributedMastery,contributionMasterySkills} from './ancient-mastery';
import {communityAIUpdates} from './ancient-community-ai';
import {useSkillChoices,SKILL_CHOICE_KEY} from './ancient-book-choices';
import {communityPlatformCarry} from './ancient-community';
import {areaContains,cleanComponents} from './ancient-community-v2';
import {AncientWorkshop} from './ancient-workshop';
import {runCommunityEvent,initialEventState,type EventState} from './ancient-community-events';
import {applyElementPotionHit} from './ancient-potion-combat';
import {validateAncientPreferences} from './ancient-preferences';
import {AncientBattleLedger} from './ancient-battle-ledger';
import {growthOutlook} from './ancient-journey';
import {migrateAncientGrowth,ancientMonsterCoinXP,ancientCommunityBossXP} from './ancient-rules';
import {AUTHORITY_JOBS,AUTHORITY_MAPS,AUTHORITY_BALANCE,authorityProgress,authorityRequirements,authorityTrialError,authorityDay,authoritySafePattern,isAuthorityJob,migrateTimeLord} from './ancient-authority';
import {authorityTokens} from './ancient-authority-tokens';
import {recordAuthorityHit,restoreAuthorityAttributes,absorbTimeShield,authorityClientRuntime} from './ancient-authority-combat';
import {rollAncientMeleeCritical} from './ancient-gear';
import {migrateFusionAdvancementProfiles} from './ancient-fusion-rollback';
import {runAncientStartupMigration} from './ancient-startup-migrations';
import {advancementAttack} from './ancient-advancement-combat';
import {TEMPORAL_DISORDER,voidDomainExtraReduction} from './ancient-fusion-passives';
import {igniteFusionPassive,passiveLevel,trainFusionPassive} from './ancient-fusion-passives';
import {FUSION_DAMAGE_SCALE,masteryLevel} from './ancient-mastery';
import {advancementCastKey} from './ancient-advanced-professions';
import {retireFusionAdvancements,advancementRoute,awardAdvancementMastery,chooseAdvancement} from './ancient-advancement-progress';
import {ADVANCEMENT_COMBAT_ROUTES,consumeBloodRebirth,queueVoltCounter,winterProjectileBlocked,recordPactHit,recordPactDamage,hexTetherTargets,queueLineCounter,noteLineOpening,absorbStoneArmor,stoneWallsBlock,recordNecromancerKill,riftDuelModifiers,queueRiftRiposte,recordAdvancedAbyssHit,noteAdvancedTimeDamage,reconcileAdvancementRuntime} from './ancient-advancement-combat';
import {migrateArtifacts,ARTIFACT_ACTIVE_COOLDOWNS,ARTIFACT_COMBAT,ARTIFACT_TRACE_COUNT,ARTIFACT_CLUES,artifactClueFound,ARTIFACTS,ARTIFACT_ROUTES,canStartArtifactTrial,completeArtifactTrial,recordArtifactVictory,artifactStage,type ArtifactId} from './ancient-artifacts';
import {awardMastery,masteryReward} from './ancient-mastery';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {ancientSkinInspectionDuration,grantRequestedAncientSkins,ancientSkinProfession,ownedAncientSkins,equippedAncientSkin,drawAncientSkinFragments,unlockAncientSkin} from './ancient-skins';
import {PUZZLE_FLOORS,newPuzzleState,upgradePuzzleState,expireTimedPuzzle,puzzleOperate,puzzleRoomGold,puzzleView,type PuzzleState} from './ancient-puzzle';
import {gearHuntEligible,gearHuntCounts,gearHuntQuota,gearRerollQuote,gearPromotion,GEAR_LEVELS} from './ancient-gear';
import {CLIENT_OUTDATED,currentClient,worldActionRequiresVersion} from './client-version';
import {traceCommunityLight} from './ancient-community-optics';
import {CommunityAmenities} from './ancient-community-amenities';
import {findAmenity} from './ancient-community-uses';
import type {AmenityPose} from './ancient-amenity-defs';
import type {MapStats} from './ancient-map-gameplay';
import {CHAPTER_FEATURES,useChapterFeature,questChapterFeature} from './ancient-chapter-features';
import {CHAPTER_ROUTES,chapterPoint,chapterHeight,chapterSafe,setChapterState,chapterMovementScale,type ChapterState} from './ancient-geography';
import {DUNES_SPAWNS,DUNES_BOSSES,dunesPath,dunesMonsterHP} from './ancient-dunes';
import {towerEnemy,towerMilestone,towerGear} from './ancient-tower';
import {CommunityMapRuntime} from './ancient-map-runtime';
import {AncientCommunityStore} from './ancient-community-store';
import {MAP_LIMITS,insideBoundary,communityClear,communityBlocked,communityPlayerHeight,communityHeight,communityRoute,communityLineWalk,communityId,setCommunityMap,getCommunityMap,type CommunityMap} from './ancient-community';
import {movementStall,nearestRecovery,type StallState} from './ancient-stuck-recovery';
import {communityModelBounds} from './ancient-community-models';
import {beginPotionDrink,finishPotionDrink} from './ancient-potion-drink';
import {beginMonsterAttack,monsterMeleeConnect,rangedMonster,monsterProjectileRadius,monsterAttackCycle,type MonsterWindup} from './ancient-monster-attack';
import {priceJadeCollection} from './ancient-jade-quality';
import {nearestChapterPoint} from './ancient-chapter-layouts';
import {beginForcedMotion,tickForcedMotion,type ForcedMotion} from './ancient-forced-motion';
import {cleanMailRewards,grantMailRewards,mailBookChoices} from './admin-rewards';
import {initPuzzleRanking,creditPuzzleRooms,settlePuzzleRanking,readPuzzleTitle,puzzleLeaderboard} from './ancient-puzzle-ranking';
import {irvineDay,nextIrvineMidnight,flushPlaySessions,initJoinLog,recordMapJoin,recordPlayHeartbeat,endPlaySession,joinLogCommand} from './ancient-joinlog';
import {ancientLevelLeaderboard} from './ancient-leaderboard';
import {isAncientTestAccount,isAncientSandboxAccount} from './ancient-test-accounts';
import {applyAncientDamage,type AncientDeathCause} from './ancient-damage-source';
import {chooseBranch} from './ancient-branches';
import {mobRespawnDelay,safeMobRespawn,tribeRespawnFloor} from './ancient-population';
import {AncientResearch} from './ancient-research';
import {AncientProfessionTrials} from './ancient-profession-trials';
import {setTestSkillLevels,setTestPlayerLevel,supplyTestBossCards,restoreTestProfessions,setTestHoly} from './ancient-test-skills';
import {AncientFriends} from './ancient-friends';
import {DUNGEON_CONTROLS,useDungeonMechanism,dungeonPuzzleGate} from './ancient-dungeon-mechanisms';
import {AncientVisits,ANCIENT_MAP_LEVELS} from './ancient-visits';
import {spaceAncientUnits} from './ancient-unit-spacing';
import {ancientHitbox,combatBodyFeet,skeletonBodyScale,summonBodyHeight} from './ancient-hitboxes';
import {ascensionStartError,consumeAscensionAttempt,grantAscension,ascensionKill,isHoly} from './ancient-ascension';
import {BESTIARY,bestiarySlot,bestiaryHP,bestiaryIncoming,prepareBestiary,tickBestiary,type BestiaryActor} from './ancient-bestiary';
import {SANCTUM_KINDS,SANCTUM_LEVEL,SANCTUM_MIRRORS,sanctumPath,sanctumMonsterHP,sanctumGateBlocks,sanctumGateCrosses,newSanctumOptics,traceSanctumLight,rotateSanctumMirror,type SanctumOptics} from './ancient-sanctum';
import {collectionCommand} from './ancient-collections';
import {fuseJade,type JadeFusionResult} from './ancient-jade-fusion';
import {equippedJade,jadeWearRefs} from './ancient-jade-wear';
import {AncientMarket} from './ancient-market';
import {stoneworkCommand,stoneworkView,updateStoneworkAssays,type StoneworkState} from './ancient-stonework';
import {groundRough,roughShopCommand,roughShopView,type RoughShopState} from './ancient-rough-shop';
import {ancientShopDay} from './ancient-commerce';
import {makeDailyShop,dailyShopBuy,type DailyShop} from './ancient-daily-shop';
import {sellSkillBooks} from './ancient-book-sales';
import {LEISURE_FOODS,LEISURE_NODES,leisureNear,leisureCommand,leisureView,leisureRecipe,sellLeisure,type LeisureSession,type LeisureMapState} from './ancient-leisure';
import {BLIGHT_KINDS,BLIGHT_LEVEL,BLIGHT_CRYSTALS,blightPath,blightMonsterHP,blightCrystalXP,blightCanFight,corruptionMapEntry} from './ancient-blight';
import {tickWander,wanderAllowed,type Wanderer} from './ancient-wander';
import {roomChat} from './content-safety';
import {ancientMobHP} from './ancient-mob-stats';
import {AncientDungeonStore} from './ancient-dungeon-store';
import {dungeonId,isDungeonMap,DUNGEON_TIERS,DUNGEON_PILLARS,setDungeonGeometry,dungeonHealthScale,dungeonDamageScale,dungeonTraps,dungeonPath,dungeonRubbleBlocked,dungeonControlClear,type DungeonRun} from './ancient-dungeon';
import {ancientBossHP} from './ancient-boss-stats';
import {AncientTrade} from './ancient-trade';
import {splitContribution,contributionOwner,topContributor,type Contribution} from './ancient-contribution';
import {activeBossForm,bossFormStats,healBossCard,craftBossCard,useBossCard} from './ancient-boss-cards';
import {CITY_KINDS,cityMonsterHP,cityMap,cityWorldId,cityPath,cityCeiling} from './ancient-city';
import {DurableObject} from 'cloudflare:workers';
import {dungeonEliteXP} from './ancient-dungeon';
import {ancientKillExperience,ancientStandardKillXP} from './ancient-rules';
import {SKYREACH_SPAWNS,skyreachPath,skyreachMonsterHP} from './ancient-skyreach';
import {FROSTCOURT_SPAWNS,frostcourtPath,frostcourtMonsterHP} from './ancient-frostcourt';
import {STARFALL_SPAWNS,starfallPath,starfallMonsterHP} from './ancient-starfall';

import {AncientPartyStore,ancientPartyShare} from './ancient-party';
import {rollGearItem,craftAncientGear,ancientCraftMaterials,ensureAncientGear,equipAncientGear,gearKeys,equippedGear,ancientGearStats,ancientProfileHealth,ancientBaseAttack,ancientMeleeDamage,ancientMeleeInterval,ancientGearLoot,ancientFieldReward,salvageAncientGear,ANCIENT_FORGE,GROWTH_MATERIALS,gearDefinition} from './ancient-gear';
import {tickAncientBoss,bossAreaHit,isAncientBoss,type BossCast} from './ancient-boss';
import {selectSkillTarget,clearPendingSkillDamage} from './ancient-skill-combat';
import {QUEST_NPCS,MAIN_QUESTS,advanceQuest,currentQuest,questCanTalk,mapSecret,questState,questMapUnlocked} from './ancient-quests';
import {mapObjects,canUseMapObject,grantMapObject} from './ancient-interactables';
import {VOID_HURT_HASTE,PROFESSIONS,SKILLS,ensureBasicSkills,trainSkill,isFusionJob,hasSkillBook,skillDrops,runtime,activeSkill,skillHealth,skillIncoming,skillDamageMultiplier,skillSpeedMultiplier,skillFireMultiplier,type SkillRuntime} from './ancient-skills';
import {castAncientSkill,ancientAuxShot,tickAncientSkills,monsterIncoming,monsterOutgoing,monsterSpeed,skillAreaHits,type SkillMonster} from './ancient-skill-combat';
import {spawnHunt,tickBeaconRaider} from './ancient-hunt-combat';
import {nemesisGearQuality,huntDefinition,huntTokens,RELICS,RELIC_COST,HUNT_SLOTS} from './ancient-hunts';
import {ANCIENT_KINDS,TRIBE_LAYOUT,tribeCompactZ,tribeSafePosition,ancientMapHeight,GUNS,RECIPES,weaponLootInfo,ancientWeaponLoot,ANCIENT_POTIONS,ancientCoinReward,ancientAddCoins,ancientMonsterXP,newAncientProfile,upgradeCost,weaponDamage,gainXP,blocked,lineClear,ancientTarget,ancientAttackReady,ancientAttackCooldown,ancientMaxHealth,ancientSyncHealth,ancientMonsterDamage,ancientMoveCredit,boundedAncientDamage,ancientMovementPath,type AncientProfile,type AncientWeapon} from './ancient-rules';
import {FOREST_KINDS,FOREST_ALTARS,forestHeight,forestMonsterHP,forestPath,forestCompactPoint,forestSafePosition} from './ancient-forest.js';
type Monster=SkillMonster & {resonanceOwner?:string;resonanceRecord?:string;aiUpdatedAt?:number;spawnPoint?:string;spawnRespawn?:number;spawnAggro?:number;spawnLeash?:number;spawnPatrol?:{x:number;z:number}[];patrolIndex?:number;dormant?:boolean} & Partial<Pick<BestiaryActor,'special'|'recoverUntil'|'buffUntil'|'buffPower'|'linked'|'air'|'step'|'facing'|'patron'>> & Partial<Pick<Wanderer,'wander'|'wanderAt'>> & {huntBoss?:boolean;huntRaider?:boolean;title?:[string,string];dungeonPower?:number;attackWindup?:MonsterWindup;attackFacing?:number;contributions?:Contribution[];id:string;map?:string;kind:string;level:number;hp:number;maxHp:number;x:number;z:number;homeX:number;homeY?:number;homeZ:number;region:number;action:string;actionAt:number;attackAt:number;respawnAt:number;target:string;temporary?:boolean;scripted?:boolean;expiresAt?:number;roarAt?:number;bossCast?:BossCast;bossStep?:number;path?:{x:number;z:number}[];pathAt?:number;pathX?:number;pathZ?:number;};
type Player={artifactCast?:ArtifactCast;skinInspectAt?:number;testFlight?:boolean;advancement?:string;puzzleTitle?:import('./ancient-puzzle-ranking').PuzzleTitle;skin?:string;clientVersion?:string;amenityPose?:AmenityPose;amenityWork?:{kind:string;started:number;until:number;anchor:{x:number;y:number;z:number}};mapModifiers?:MapStats;chapterActionAt?:number;chapterLayout?:number;deathCause?:AncientDeathCause;movementStall?:StallState;drinking?:import('./ancient-potion-drink').PotionDrink;forcedMotion?:ForcedMotion;jadeWear?:ReturnType<typeof jadeWearRefs>;jadeDisplay?:{until:number;id:string};jadeShowAt?:number;trialBadge?:string;level?:number;leisure?:LeisureSession;leisureAt?:number;visitPass?:string;connectionId?:string;holy?:boolean;hinderedUntil?:number;tribeLayout?:number;mirrorAt?:number;corrupted?:boolean;defenseUntil?:number;pvpEffects?:Partial<SkillMonster>;savedPosition?:string;name:string;map?:string;x:number;z:number;y:number;yaw:number;hp:number;maxHp?:number;moveSeq?:number;moveCredit?:number;weapon:AncientWeapon;ammo:number;lastShot:number;reloadAt:number;lastMove:number;seen:number;deadAt:number;savedHp?:number;savedMaxHp?:number;savedDeadAt?:number;profession?:string;skills?:Record<string,number>;skillRuntime?:SkillRuntime;skillBaseHp?:number;savedSkills?:string;gear?:Record<string,string>;gearReduction?:number;boosts?:Record<string,number>;gearSpeed?:number;};
const ancientFirearmsEnabled=()=>false;
const rand=(a:number,b:number)=>a+Math.random()*(b-a);
export class AncientWorld extends DurableObject<Env>{
 enableSandbox(){this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_sandbox(flag INTEGER PRIMARY KEY)');this.ctx.storage.sql.exec('INSERT OR IGNORE INTO ancient_sandbox VALUES(1)');}
 private sandbox(){return this.ctx.storage.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='ancient_sandbox'").toArray().length>0;}
 private testAccount(name:string){return this.sandbox()?isAncientSandboxAccount(name):isAncientTestAccount(name);}

 // Operations-only preflight: returns counts, never persisted locations.
 prepareArtifactDiscovery(){
  const points=(Object.keys(ARTIFACTS) as ArtifactId[]).map(id=>artifactRelicPoint(id,this.ctx.storage.sql));
  if(points.some(p=>!p||blocked(p.x,p.z,.9,p.map,p.y)))throw Error('Hidden relic placement unavailable');
  return {placements:points.length,walkable:true,coordinateProtocol:'band-only-v1'};
 }
 private startTerminusResonance(ws:WebSocket,a:Player,p:AncientProfile,q:import('./ancient-quests').QuestStep){
 const npc=q.npc&&QUEST_NPCS[q.npc],now=Date.now();if(a.map!=='terminus'||a.hp<=0||!npc||Math.hypot(a.x-npc.x,a.z-npc.z)>3.8||Math.abs(a.y-1.7-ancientMapHeight('terminus',a.x,a.z))>2||now-a.seen>15000)return;
 const state=p.terminus??={};if(state.records?.[q.resonance!])return;const old=state.pending,world=this.world('terminus');
 if(old&&old.until>now){this.send(ws,{type:'questUpdate',profile:p,completed:[]});this.send(ws,{type:'communityMessages',messages:[['击败当前共鸣召唤的守卫，记录才会解封。','Defeat the guardians summoned by this resonance to release its record.']]});return;}
 if(old)world.monsters=world.monsters.filter(m=>m.resonanceOwner!==a.name);world.monsters=world.monsters.filter(m=>!m.resonanceOwner||m.hp>0&&(m.expiresAt||0)>now);
 const record=q.resonance!,index=TERMINUS_RECORDS.indexOf(record as typeof TERMINUS_RECORDS[number]),kind=['runic_sentinel','history_echo','memory_weaver'][index],level=300+index*10;
 if(index<0)return;const ids:string[]=[];
 for(let i=0;i<3;i++){const angle=i*Math.PI*2/3,x=npc.x+Math.sin(angle)*6,z=npc.z+Math.cos(angle)*6,safe=chapterSafe('terminus',x,z,2),m={...this.makeMonster(kind,level,safe.x,safe.z,index),map:'terminus',resonanceOwner:a.name,resonanceRecord:record,temporary:true,scripted:true,expiresAt:now+300000,respawnAt:Number.MAX_SAFE_INTEGER};ids.push(m.id);world.monsters.push(m);}
 state.pending={record,ids,until:now+300000};this.save(a.name,p);this.persist(world);for(const peer of this.connections())if(this.readSocket(peer)?.map==='terminus')this.send(peer,{type:'terminusResonance',x:npc.x,z:npc.z,record});this.send(ws,{type:'questUpdate',profile:p,completed:[]});
 }
 private recordTerminusKill(m:Monster,attacker:Player){
 if(!m.resonanceOwner||!m.resonanceRecord)return;const peer=this.connections().find(ws=>{const a=this.readSocket(ws);return !!a&&a.name===m.resonanceOwner&&a.map==='terminus'&&a.hp>0&&Math.hypot(a.x-m.x,a.z-m.z)<70;});if(!peer)return;
 const a=attacker.name===m.resonanceOwner?attacker:this.readSocket(peer)!,p=this.read(a.name),pending=p.terminus?.pending;if(!pending||pending.record!==m.resonanceRecord||!pending.ids.includes(m.id)||pending.until<Date.now())return;
 pending.ids=pending.ids.filter(id=>id!==m.id);let completed:string[]=[];if(!pending.ids.length){(p.terminus!.records??={})[pending.record]=true;const q=currentQuest(p);if(q?.resonance===pending.record)completed=advanceQuest(p,{kind:'talk',npc:q.npc,map:'terminus'});delete p.terminus!.pending;}
 this.save(a.name,p);this.syncQuestHealth(a,p);this.writeSocket(peer,a);this.send(peer,{type:'questUpdate',profile:p,completed});
 }
 private backupGrowthProfile(name:string,data:string){this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_growth_v3_backup(name TEXT PRIMARY KEY,data TEXT NOT NULL,migrated INTEGER NOT NULL)');this.ctx.storage.sql.exec('INSERT OR IGNORE INTO ancient_growth_v3_backup VALUES(?,?,?)',name,data,Date.now());}
 auditGrowthProfiles(){const rows=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_profiles').toArray();return {profiles:rows.length,migrated:rows.filter(row=>(JSON.parse(row.data).growthVersion||0)>=5).length,totalLevels:rows.reduce((sum,row)=>sum+JSON.parse(row.data).level,0)};}
 migrateGrowthProfiles(){return this.ctx.storage.transactionSync(()=>{const rows=this.ctx.storage.sql.exec<{name:string;data:string}>("SELECT name,data FROM ancient_profiles WHERE json_extract(data,'$.growthVersion') IS NULL OR json_extract(data,'$.growthVersion')<5 ORDER BY name LIMIT 100").toArray();let maxProgressError=0;for(const row of rows){const p=JSON.parse(row.data) as AncientProfile,oldNeeded=p.growthVersion===4?versionFourXPNeeded(p.level):p.growthVersion===3?versionThreeXPNeeded(p.level):p.growthVersion===2?versionTwoXPNeeded(p.level):p.growthVersion===1?previousXPNeeded(p.level):legacyXPNeeded(p.level),fraction=p.xp/oldNeeded,protectedState=(v:AncientProfile)=>{const copy:Partial<AncientProfile>={...v};delete copy.xp;delete copy.growthVersion;return JSON.stringify(copy);},before=protectedState(p);migrateAncientGrowth(p);if(before!==protectedState(p))throw Error('Growth migration changed protected progress');maxProgressError=Math.max(maxProgressError,Math.abs(p.xp/growthXPNeeded(p.level)-fraction));this.backupGrowthProfile(row.name,row.data);this.ctx.storage.sql.exec('UPDATE ancient_profiles SET data=? WHERE name=?',JSON.stringify(p),row.name);}return {processed:rows.length,more:rows.length===100,maxProgressError};});}
 auditArtifacts(){
  const profiles=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_profiles').toArray();
  const summary={profiles:profiles.length,recordedArtifactProfiles:0,recordedArtifactEntries:0,engaged:0,clues:0,partial:0,ready:0,owned:0,stages:[0,0,0,0],bossMarks:0,trials:0,completedTrials:0,migrated:0,materialCostRecorded:false,coinCostRecorded:false};
  for(const row of profiles){const p=JSON.parse(row.data) as AncientProfile;if(Object.keys(p.artifacts||{}).length){summary.recordedArtifactProfiles++;summary.recordedArtifactEntries+=Object.keys(p.artifacts||{}).length;}if(p.artifactRevision===2)summary.migrated++;else migrateArtifacts(p);let engaged=false;for(const r of Object.values(p.artifacts||{})){if(!r)continue;engaged=true;summary.clues++;summary.bossMarks+=Object.values(r.marks||{}).reduce((a,b)=>a+b,0);if(r.stage){summary.owned++;summary.stages[r.stage-1]++;}else if(r.legacy?.ready)summary.ready++;else summary.partial++;}if(engaged)summary.engaged++;}
  if(this.ctx.storage.sql.exec("SELECT name FROM sqlite_master WHERE name='ancient_dungeon_runs'").toArray().length)for(const row of this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_dungeon_runs').toArray()){const run=JSON.parse(row.data) as DungeonRun;if(run.artifact){summary.trials++;if(run.status==='complete')summary.completedTrials++;}}
  return summary;
 }
 // Operations-only RPC, additive migration in bounded atomic batches. No email or public action.
 migrateArtifactProfiles(){
  return this.ctx.storage.transactionSync(()=>{
   this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_artifact_migration_backup(name TEXT PRIMARY KEY,data TEXT NOT NULL,migrated INTEGER NOT NULL)');
   const rows=this.ctx.storage.sql.exec<{name:string;data:string}>("SELECT name,data FROM ancient_profiles WHERE json_extract(data,'$.artifactRevision') IS NULL OR json_extract(data,'$.artifactRevision')<2 ORDER BY name LIMIT 100").toArray();
   for(const row of rows){const p=JSON.parse(row.data) as AncientProfile,protectedState=(v:AncientProfile)=>JSON.stringify([v.coins,v.materials,v.mastery,v.artifactEquipped,Object.entries(v.artifacts||{}).filter(([,r])=>r?.stage).map(([id,r])=>[id,r!.stage])]),before=protectedState(p);if(!migrateArtifacts(p))continue;if(protectedState(p)!==before)throw Error('Artifact migration attempted to change protected progress');this.ctx.storage.sql.exec('INSERT OR IGNORE INTO ancient_artifact_migration_backup VALUES(?,?,?)',row.name,row.data,Date.now());this.ctx.storage.sql.exec('UPDATE ancient_profiles SET data=? WHERE name=?',JSON.stringify(p),row.name);}
   return {processed:rows.length,more:rows.length===100};
  });
 }
 adminPlayers():{name:string;level:number}[]{return this.ctx.storage.sql.exec<{name:string;data:string}>('SELECT name,data FROM ancient_profiles ORDER BY name').toArray().map(r=>({name:r.name,level:JSON.parse(r.data).level||1}))}
 // Server-to-server inventory audit only; intentionally absent from public command actions.
 auditHighGear(){
  const players:{name:string;level:number;items:{name:string;en:string;quality:number;slot:string;location:string;equipped:boolean}[]}[]=[],profiles=this.ctx.storage.sql.exec<{name:string;data:string}>('SELECT name,data FROM ancient_profiles').toArray();
  const add=(name:string,p:any,item:any,location:string)=>{const d=gearDefinition(item?.key);if(!d||d.quality<=6)return;let row=players.find(v=>v.name===name);if(!row){row={name,level:p?.level||0,items:[]};players.push(row)}row.items.push({name:d.name,en:d.en,quality:d.quality,slot:d.slot,location,equipped:Object.values(p?.gearEquipped||{}).includes(item.id)})};
  const byName=new Map(profiles.map(r=>[r.name,JSON.parse(r.data)]));for(const [name,p]of byName)for(const item of p.gear||[])add(name,p,item,'inventory');
  if(this.ctx.storage.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='ancient_market'").toArray().length)for(const r of this.ctx.storage.sql.exec<{seller:string;data:string}>('SELECT seller,data FROM ancient_market').toArray()){const item=JSON.parse(r.data);add(r.seller,byName.get(r.seller),item.gear||item,'market')}
  return {checkedAt:new Date().toISOString(),profiles:profiles.length,players:players.sort((a,b)=>a.name.localeCompare(b.name))};
 }
 private communityStore?:AncientCommunityStore;
 private community(){return this.communityStore??=new AncientCommunityStore(this.ctx.storage.sql,map=>this.componentWorldMap(this.mapRuntime().worldMap(map)))}

 adminCommunityReports(){return this.community().reports()}
 adminCommunityMaps(){return this.community().reviewList()}
 adminCommunityReview(id:number,revision:number,approve:boolean,reason:string){return this.ctx.storage.transactionSync(()=>{this.community().review(id,revision,approve,reason);if(approve){this.ctx.storage.sql.exec('DELETE FROM ancient_abilities WHERE name=?','communityMirrors:'+id);for(const ws of this.connections()){const p=this.readSocket(ws) as Player;if(p.map==='community:'+id){this.send(ws,{type:'communityUpdated'});this.retire(ws)}}this.ctx.storage.sql.exec('DELETE FROM ancient_world WHERE id IN (?,?)',cityWorldId('community:'+id),cityWorldId('community:'+id)+1)}return {ok:true}})}
 private communityWorld(map:string){const definition=this.community().load(communityId(map));if(!definition)throw Error('Map not published');const id=cityWorldId(map),row=this.ctx.storage.sql.exec<{data:string;tick:number}>('SELECT data,tick FROM ancient_world WHERE id=?',id).toArray()[0],old:Monster[]=row?JSON.parse(row.data):[],players=this.connections().map(ws=>this.readSocket(ws) as Player).filter(p=>p.map===map),centers=players.length?players:[definition.spawn],distance=(s:{x:number;z:number})=>Math.min(...centers.map(p=>Math.hypot(p.x-s.x,p.z-s.z))),oldById=new Map(old.map(m=>[m.id,m]));
 this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS community_mob_cooldowns(map TEXT NOT NULL,spawn TEXT NOT NULL,until INTEGER NOT NULL,PRIMARY KEY(map,spawn))');const cooldowns=new Map(this.ctx.storage.sql.exec<{spawn:string;until:number}>('SELECT spawn,until FROM community_mob_cooldowns WHERE map=? AND until>?',map,Date.now()).toArray().map(r=>[r.spawn,r.until]));
 const componentRow=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','componentState:'+definition.id).toArray()[0],componentState=componentRow?JSON.parse(componentRow.data):{started:Date.now(),vars:{}};const selected=definition.spawns.filter(s=>s.enabled!==false&&(!s.condition||componentState.vars[s.condition])&&Date.now()>=componentState.started+(s.delay||0)*1000).flatMap(s=>Array.from({length:Math.min(s.count||1,s.maximumAlive||s.count||1)},(_,i)=>({...s,source:s.id,id:i?s.id+'-'+i:s.id,x:s.x+(i?Math.cos(i*2.399)*(s.radius||0):0),z:s.z+(i?Math.sin(i*2.399)*(s.radius||0):0)}))).filter(s=>insideBoundary(definition.boundary,s.x,s.z,1)&&!communityBlocked(map,s.x,s.z,.65,s.y||0,'monster')).sort((a,b)=>Number(!!oldById.get('c'+b.id)?.target)-Number(!!oldById.get('c'+a.id)?.target)||distance(a)-distance(b)),world={map,monsters:selected.map(s=>{const existing=oldById.get('c'+s.id);if(existing)return existing;const pool=(s.pool||[]).filter(kind=>['grox','hunter','chief','lord',...Object.keys(ANCIENT_KINDS)].includes(kind)),kind=pool.length?pool[Math.floor(Math.random()*pool.length)]:s.kind;const m={...this.makeMonster(kind,s.level,s.x,s.z,0),id:'c'+s.id,spawnPoint:s.source,spawnRespawn:s.respawn,spawnAggro:s.aggro,spawnLeash:s.leash,spawnPatrol:s.patrol,map,...(definition.preview?{scripted:true,temporary:true,expiresAt:Number.MAX_SAFE_INTEGER}:{}),y:s.y??communityHeight(map,s.x,s.z,0,'monster'),homeY:s.y??communityHeight(map,s.x,s.z,0,'monster')};if(cooldowns.has(m.id)){m.hp=0;m.respawnAt=cooldowns.get(m.id)!}return m}).concat(old.filter(m=>m.scripted&&m.id.startsWith('script-')&&m.hp>0&&(m.expiresAt||0)>Date.now())),tick:row?.tick||Date.now()};if(!row)this.persist(world);return world}

 private restoreCommunityMonster(map:string,m:Monster){
  const fresh=this.makeMonster(m.kind,m.level,m.homeX,m.homeZ,m.region);
  Object.assign(m,fresh,{id:m.id,map,y:m.homeY||0,homeY:m.homeY||0});delete (m as Monster&{balanceHealthScale?:number}).balanceHealthScale;
  for(const key of ['wander','path','special','attackWindup','bossCast','frozenUntil','frozenDamage','charm','judgment','timeDistortion','temporalDisorder','temporalSlowUntil','authorityCurse','authorityFracture','authorityDeprivedUntil','authorityOriginalHp','recoverUntil','linked'] as const)delete m[key];
  delete m.masteryDamage;delete m.masteryMarks;delete m.contributionsForMastery;m.target='';m.action='idle';m.respawnAt=0;m.pathAt=0;
  this.ctx.storage.sql.exec('DELETE FROM community_mob_cooldowns WHERE map=? AND spawn=?',map,m.id);
 }

 private communityOpticsCache=new Map<string,{at:number;key:string}>();
 private syncCommunityOptics(map:string,force=false){const id=communityId(map);if(!id)return;const now=Date.now(),prev=this.communityOpticsCache.get(map);if(!force&&prev&&now-prev.at<750)return;const def=this.community().load(id);if(!def)return;const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','communityMirrors:'+id).toArray()[0],angles:Record<string,number>=row?JSON.parse(row.data):{},result=traceCommunityLight(def,angles,(...p)=>communityClear(map,...p)),changed=this.mapRuntime().opticalDoors(def,[...new Set([...result.doors,...def.objects.filter(o=>o.model==='lightGate'&&o.scriptOpen&&this.connections().some(ws=>{const a=this.readSocket(ws) as Player;if(a.map!==map||a.hp<=0)return false;const dx=a.x-o.x,dz=a.z-o.z,c=Math.cos(o.rotation),s=Math.sin(o.rotation),floor=o.y;return Math.abs(c*dx-s*dz)<o.w*.5+.7&&Math.abs(s*dx+c*dz)<o.d*.5+.7&&a.y>floor&&a.y-1.7<floor+o.h})).map(o=>o.id)])]);if(changed){const updated=this.community().load(id)!;for(const ws of this.connections())if((this.readSocket(ws) as Player)?.map===map)this.send(ws,this.mapRuntime().snapshot(updated))}const key=JSON.stringify([angles,result.powered,result.segments]);if(this.communityOpticsCache.size>64)this.communityOpticsCache.clear();this.communityOpticsCache.set(map,{at:now,key});if(force||prev?.key!==key)for(const ws of this.connections())if((this.readSocket(ws) as Player)?.map===map)this.send(ws,{type:'communityMirrors',angles,powered:result.powered})}
 private amenityStore?:CommunityAmenities;
 private amenities(){return this.amenityStore??=new CommunityAmenities(this.ctx.storage.sql,this.mapRuntime())}
 private amenityUpdates=new Map<string,{at:number;data:string}>();
 private syncAmenities(ws:WebSocket,a:Player,force=false){const id=communityId(a.map);if(!id)return;const key=a.name+':'+a.connectionId,previous=this.amenityUpdates.get(key),now=Date.now();if(!force&&previous&&now-previous.at<1000)return;const def=this.community().load(id);if(!def)return;const finished=this.ctx.storage.transactionSync(()=>this.amenities().settle(id,a.name,now));if(finished)this.send(ws,{type:'communityBag',bag:this.mapRuntime().bag(def,a.name)});const state=this.amenities().snapshot(def,a,now),data=JSON.stringify({...state,time:0});if(this.amenityUpdates.size>512)this.amenityUpdates.clear();this.amenityUpdates.set(key,{at:now,data});if(force||data!==previous?.data)this.send(ws,state)}
 private standAmenity(ws:WebSocket,a:Player){const pose=a.amenityPose;if(!pose)return;delete a.amenityPose;const map=a.map!,def=this.community().load(communityId(map));let to=pose.returnTo;if(def){const points=[to,...Array.from({length:24},(_,i)=>({x:pose.anchor.x+Math.sin(i*Math.PI/4)*(1.2+Math.floor(i/8)),z:pose.anchor.z+Math.cos(i*Math.PI/4)*(1.2+Math.floor(i/8)),y:pose.anchor.y+1.7,yaw:to.yaw}))];const safe=points.find(p=>{const feet=communityHeight(map,p.x,p.z,p.y-1.7);return Math.abs(feet-(p.y-1.7))<2&&!communityBlocked(map,p.x,p.z,.6,feet)});to=safe?{...safe,y:communityHeight(map,safe.x,safe.z,safe.y-1.7)+1.7}:{x:def.spawn.x,z:def.spawn.z,y:communityHeight(map,def.spawn.x,def.spawn.z,0)+1.7,yaw:to.yaw}}Object.assign(a,to,{moveCredit:0,lastMove:Date.now()});this.send(ws,{type:'amenityPose',pose:null,x:a.x,y:a.y,z:a.z});this.scriptEvent(ws,a,'stand',pose.id.split(':')[0],{object:pose.id.split(':')[0]})}
 private amenityCommand(name:string,data:Record<string,unknown>,meal=false){const ws=this.connections().find(peer=>(this.readSocket(peer) as Player|null)?.name===name),a=this.readSocket(ws) as Player|undefined,id=communityId(a?.map),now=Date.now();if(!ws||!a||!id||a.hp<=0)throw Error('请先进入社区地图 / Enter a community map first');const def=this.community().load(id);if(!def)throw Error('Map unavailable');const op=String(data.op||'open');if(op==='stand'){this.standAmenity(ws,a);this.writeSocket(ws,a);return {ok:true}}if(a.drinking||a.forcedMotion||activeSkill(a,'transform')||activeBossForm(a))throw Error('请先结束当前动作 / Finish the current action first');const key='amenity:'+name;if(op!=='open'){if(now-(this.scriptClocks.get(key)||0)<300)throw Error('请稍候 / Please wait');this.scriptClocks.set(key,now);}
 if(meal){if(a.hp>=(a.maxHp||100))throw Error('血量已满 / Health is full');const heal=this.ctx.storage.transactionSync(()=>this.amenities().eat(id,name,String(data.id),now));const amount=Math.min((a.maxHp||100)-a.hp,Math.ceil((a.maxHp||100)*heal));a.hp+=amount;this.persistHealth(a);this.send(ws,{type:'healed',hp:a.hp,maxHp:a.maxHp,amount})}
 else{const anchor=findAmenity(def,String(data.id));if(!anchor||Math.hypot(anchor.x-a.x,anchor.z-a.z)>4.5||Math.abs(anchor.y-a.y)>3||!communityClear(a.map!,a.x,a.y-.1,a.z,anchor.x,anchor.y+.22,anchor.z))throw Error('靠近并看向交互点 / Move closer to the interaction point');if(op==='sit'||op==='lie'){if(a.amenityPose||anchor.kind!==(op==='sit'?'seat':'bed'))throw Error('无法使用 / Cannot use this furniture');if(this.connections().some(peer=>{const other=this.readSocket(peer) as Player;return other.map===a.map&&other.amenityPose?.id===anchor.id}))throw Error('已经有人在使用 / Already occupied');const returnTo={x:a.x,y:a.y,z:a.z,yaw:a.yaw};let x=anchor.x,z=anchor.z,y=anchor.y+1.0;const camera={x,y,z};if(op==='lie'){const dx=Math.sin(anchor.yaw),dz=Math.cos(anchor.yaw);x-=dx*anchor.d*.38;z-=dz*anchor.d*.38;y=anchor.y+1.78;Object.assign(camera,{x:anchor.x+dx*anchor.d*.28,y:anchor.y+.26,z:anchor.z+dz*anchor.d*.28})}a.amenityPose={id:anchor.id,kind:anchor.kind as 'seat'|'bed',started:now,yaw:anchor.yaw,anchor:{x:anchor.x,y:anchor.y,z:anchor.z},camera,returnTo};Object.assign(a,{x,y,z,yaw:anchor.yaw,moveCredit:0});delete a.jadeDisplay;this.send(ws,{type:'amenityPose',pose:a.amenityPose,x,y,z});this.scriptEvent(ws,a,op==='sit'?'sit':'lie',anchor.object,{object:anchor.object})}
 else if(op!=='open'){const result=this.ctx.storage.transactionSync(()=>this.amenities().act(def,name,anchor.id,op,String(data.value||''),now));a.amenityWork={kind:op,started:now,until:now+(op==='cook'?2500:1100),anchor:{x:anchor.x,y:anchor.y,z:anchor.z}};if(result)this.scriptEvent(ws,a,result.event,result.arg,{amount:result.amount,object:anchor.object,slot:anchor.id})}}
 this.writeSocket(ws,a);this.syncAmenities(ws,a,true);const bag=this.mapRuntime().bag(def,name);this.send(ws,{type:'communityBag',bag});return {ok:true,amenities:this.amenities().snapshot(def,a,now),bag,pose:a.amenityPose||null}}
 private scriptUIUpdates=new Map<string,{at:number;data:string}>();
 private syncScriptUI(ws:WebSocket,a:Player,force=false){const id=communityId(a.map);if(!id)return;const key=a.name+':'+(a.connectionId||''),last=this.scriptUIUpdates.get(key),now=Date.now();if(!force&&last&&now-last.at<500)return;const map=this.community().load(id);if(!map?.code?.trim())return;const state=this.mapRuntime().ui(map,Object.assign(a,{level:this.read(a.name).level})),game=this.mapRuntime().gameplay(map,a),data=JSON.stringify([state,game]);if(this.scriptUIUpdates.size>512)this.scriptUIUpdates.clear();this.scriptUIUpdates.set(key,{at:now,data});if(data!==last?.data){this.send(ws,state);this.send(ws,game)}}
 private scriptClocks=new Map<string,number>();
 private mapRuntimeStore?:CommunityMapRuntime;
 private mapRuntime(){return this.mapRuntimeStore??=new CommunityMapRuntime(this.ctx.storage.sql)}
 private componentAreaCache=new Map<string,{until:number;areas:Record<string,any>[]}>();
 private communityNoCombat(a:{map?:string;x:number;y?:number;z:number}){if(!communityId(a.map))return false;let entry=this.componentAreaCache.get(a.map!);if(!entry||entry.until<Date.now()){if(this.componentAreaCache.size>32)this.componentAreaCache.clear();entry={until:Date.now()+100,areas:this.community().load(communityId(a.map))?.v2?.areas||[]};this.componentAreaCache.set(a.map!,entry)}return entry.areas.some(area=>area.enabled!==false&&['safe','noCombat'].includes(area.type)&&areaContains(area,{x:a.x,y:(a.y??1.7)-1.7,z:a.z}))}
 private componentCheckpoint(map:import('./ancient-community').CommunityMap,name:string){const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','componentState:'+map.id).toArray()[0],p=row?JSON.parse(row.data).checkpoints?.[name]:null;return p&&Number.isFinite(p.x+p.y+p.z)&&!communityBlocked('community:'+map.id,p.x,p.z,.6,p.y)?p:null}
 private componentViews=new Map<number,{source:import('./ancient-community').CommunityMap;revision:number;map:import('./ancient-community').CommunityMap}>();
 private componentWorldMap(base:import('./ancient-community').CommunityMap){const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','componentState:'+base.id).toArray()[0];if(!base.v2)return base;const saved=row?JSON.parse(row.data):null,state=saved?.mapRevision===base.revision?saved:{...initialEventState(base.v2,Date.now()),mapRevision:base.revision};if(!row||saved?.mapRevision!==base.revision)this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','componentState:'+base.id,JSON.stringify(state));const old=this.componentViews.get(base.id);if(old?.source===base&&old.revision===(state.revision||0))return old.map;const map={...base,v2:{...base.v2,epoch:state.started,environment:{...base.v2.environment,...state.environment},groups:base.v2.groups.map(g=>state.objects?.[g.id]?{...g,...state.objects[g.id]}:g),areas:base.v2.areas.map(area=>state.areas?.[area.id]===undefined?area:{...area,enabled:state.areas[area.id]})},spawns:base.spawns.map(spawn=>state.spawns?.[spawn.id]===undefined?spawn:{...spawn,enabled:state.spawns[spawn.id]}),objects:base.objects.map(o=>state.objects?.[o.id]?{...o,...state.objects[o.id]}:o)};if(this.componentViews.size>64)this.componentViews.clear();this.componentViews.set(base.id,{source:base,revision:state.revision||0,map});return map}
 private componentEvent(ws:WebSocket,a:Player,map:import('./ancient-community').CommunityMap,event:string,arg:string){if(!map.v2)return;const now=Date.now(),key='componentState:'+map.id,row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0],state:EventState=row?JSON.parse(row.data):initialEventState(map.v2,now);if(event==='heartbeat'&&map.v2.areas.length){const stamp='area:'+a.name,prior=state.timers[stamp]||0;if(now-prior>=1000){state.timers[stamp]=now;let speed=1,jump=1,damage=1;for(const area of [...map.v2.areas].sort((x,y)=>(x.priority||0)-(y.priority||0))){if(area.enabled===false||!areaContains(area,{x:a.x,y:a.y-1.7,z:a.z}))continue;const strength=Math.max(0,Math.min(2,Number(area.strength)||1));if(area.type==='kill'&&a.hp>0)this.applyMapDamage(a,(a.maxHp||100)*2,{type:'environment',name:'Community kill zone',attack:'killZone'},now);else if(area.type==='damage'&&a.hp>0)this.applyMapDamage(a,Math.min(a.maxHp||100,(a.maxHp||100)*Math.min(.1,strength*.02)),{type:'environment',name:'Community area',attack:'damageZone'},now);else if(area.type==='healing'&&a.hp>0)a.hp=Math.min(a.maxHp||100,a.hp+(a.maxHp||100)*Math.min(.03,strength*.01));else if(area.type==='speed')speed=Math.max(.25,Math.min(2,strength));else if(area.type==='jump'||area.type==='gravity'||area.type==='antiGravity')jump=Math.max(.25,Math.min(2,strength));else if(area.type==='buff')damage=Math.max(1,Math.min(2,strength));else if(area.type==='debuff')damage=Math.max(.25,Math.min(1,strength));else if(area.type==='teleport'){const x=Number(area.to?.x),y=Number(area.to?.y)||0,z=Number(area.to?.z);if([x,y,z].every(Number.isFinite)&&!communityBlocked(a.map!,x,z,.6,y)){a.x=x;a.y=y+1.7;a.z=z;this.send(ws,{type:'mapResize',x:a.x,y:a.y,z:a.z})}}}a.mapModifiers={...a.mapModifiers,speed,jump,damage};this.persistHealth(a)}}if(event==='interact'){const object=map.objects.find(o=>o.id===arg),interaction=object?.components?.interaction;if(interaction){const key='interact:'+a.name+':'+arg,last=state.timers[key]||0;if(now-last<Math.max(300,(Number(interaction.cooldown)||1)*1000))return;state.timers[key]=now;if(interaction.trigger)state.queue.push({at:now,action:{type:'trigger',target:interaction.trigger}})}}runCommunityEvent(map.v2,state,event,{...a,__boss:event==='kill'&&isAncientBoss(arg)},arg,now,action=>{const target=[...map.objects,...map.v2!.groups].find(o=>o.id===action.target);if(action.type==='spawn'){const kind=String(action.kind||'grox'),level=Math.max(1,Math.min(300,Math.round(Number(action.level)||1))),x=Number(action.x),y=Number(action.y)||0,z=Number(action.z);if(!['grox','hunter','chief','lord',...Object.keys(ANCIENT_KINDS)].includes(kind)||![x,y,z].every(Number.isFinite)||!insideBoundary(map.boundary,x,z,2)||communityBlocked(a.map!,x,z,.65,y,'monster'))return;const world=this.world(a.map!);const original=world.monsters.find(m=>m.spawnPoint&&m.hp<=0&&m.kind===kind&&m.level===level&&Math.hypot(m.homeX-x,m.homeZ-z)<.05&&Math.abs((m.homeY||0)-y)<.05);if(original){this.restoreCommunityMonster(a.map!,original);this.persist(world);return}world.monsters.push({...this.makeMonster(kind,level,x,z,0),id:'script-'+crypto.randomUUID(),map:a.map,y,homeY:y,temporary:true,scripted:true,expiresAt:now+300000});this.persist(world)}else if(action.type==='despawn'){const world=this.world(a.map!);for(const m of world.monsters)if(m.id===action.target&&m.temporary)m.hp=0;this.persist(world)}else if(action.type==='message')this.send(ws,{type:'communityMessages',messages:[[String(action.zh||action.text||'').slice(0,500),String(action.en||action.text||'').slice(0,500)]]});else if(action.type==='teleport'){const x=Number(action.x),y=Number(action.y),z=Number(action.z);if([x,y,z].every(Number.isFinite)&&insideBoundary(map.boundary,x,z,1)&&!communityBlocked(a.map!,x,z,.6,y)){a.x=x;a.y=y+1.7;a.z=z;this.send(ws,{type:'mapResize',x:a.x,y:a.y,z:a.z})}}else if(action.type==='area'||action.type==='spawnPoint'){const s=state as any,key=action.type==='area'?'areas':'spawns';s[key]??={};s[key][action.target]=action.enabled!==false;s.revision=(s.revision||0)+1}else if(action.type==='resetEncounter'){const world=this.world(a.map!);for(const m of world.monsters)if(m.spawnPoint)this.restoreCommunityMonster(a.map!,m);this.persist(world)}else if(action.type==='checkpoint'){const x=a.x,y=a.y-1.7,z=a.z;(state as any).checkpoints??={};(state as any).checkpoints[a.name]={x,y,z}}else if(action.type==='complete'){(state as any).completed??={};(state as any).completed[a.name]=now;this.send(ws,{type:'communityMessages',messages:[['地图挑战完成','Map challenge completed']]})}else if(['light','particles','sound','music','shake','screen','weather','time'].includes(action.type)){if(action.type==='weather'||action.type==='time'){(state as any).environment??={};(state as any).environment[action.type==='weather'?'weather':'time']=action.value;(state as any).revision=((state as any).revision||0)+1}for(const peer of this.connections())if((this.readSocket(peer) as Player)?.map===a.map)this.send(peer,{type:'communityComponentAction',map:map.id,action})}else if(target){if(action.type==='show'||action.type==='hide')target.scriptHidden=action.type==='hide';else if(action.type==='collision')target.solid=action.enabled!==false;else if(['start','stop','pause','resume','reverse','reset','speed'].includes(action.type))for(const m of target.components?.motions||[]){if(action.type==='reverse')m.reverse=!m.reverse;else if(action.type==='speed')m.speed=Math.max(0,Math.min(10,Number(action.value)||1));else{const clock=now/1000-(map.v2?.epoch||0)/1000;if(action.type==='pause'){m.frozenTime=clock;m.autoplay=false}else if(action.type==='resume'){m.startedAt=(m.startedAt||0)+clock-(m.frozenTime??clock);delete m.frozenTime;m.autoplay=true}else if(action.type==='stop'){m.frozenTime=m.resetOnStop?0:clock;m.autoplay=false}else{m.startedAt=clock;delete m.frozenTime;m.autoplay=true;m.enabled=true}}}else if(action.type==='material')target.components={...target.components,material:cleanComponents({material:action.value&&typeof action.value==='object'?action.value:{...target.components?.material,color:action.color||target.color,opacity:action.opacity??target.components?.material?.opacity??1}})?.material};const shared=state as EventState&{objects?:Record<string,unknown>;revision?:number};shared.objects??={};shared.objects[target.id]=structuredClone(target);shared.revision=(shared.revision||0)+1;for(const peer of this.connections())if((this.readSocket(peer) as Player)?.map===a.map)this.send(peer,{type:'communityObjects',map:map.id,revision:now,objects:[target]})}});this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(state));}
 private scriptEvent(ws:WebSocket,a:Player,event='heartbeat',arg='',eventData:Record<string,import('./ancient-map-script').MapValue>={}){const id=communityId(a.map);if(!id||a.hp<=0&&!['hurt','death','respawn'].includes(event))return;const map=this.community().load(id);if(map){const componentKey='components:'+a.name,last=this.scriptClocks.get(componentKey)||0;if(event!=='heartbeat'||Date.now()-last>=500){this.scriptClocks.set(componentKey,Date.now());this.componentEvent(ws,a,map,event,arg)}}if(!map?.code?.trim()||event==='hurt'&&!this.mapRuntime().hasEvent(map,'hurt'))return;const now=Date.now(),clockKey=a.name+':'+(a.connectionId||'');if(event==='heartbeat'){if(now-(this.scriptClocks.get(clockKey)||0)<1000)return;if(this.scriptClocks.size>512)this.scriptClocks.clear();this.scriptClocks.set(clockKey,now)}const beforeHP=a.hp,before=[a.x,a.y,a.z],spawn=(kind:string,level:number,x:number,y:number,z:number)=>{const limit=MAP_LIMITS[map.tier],boss=isAncientBoss(kind);if(!['grox','hunter','chief','lord',...Object.keys(ANCIENT_KINDS)].includes(kind)||!Number.isInteger(level)||level<1||level>(boss?limit.bossLevel:limit.level)||![x,y,z].every(Number.isFinite)||y<0||y>500||!insideBoundary(map.boundary,x,z,2)||communityBlocked(a.map!,x,z,.65,y,'monster'))return;const world=this.world(a.map!);const original=world.monsters.find(m=>m.spawnPoint&&m.hp<=0&&m.kind===kind&&m.level===level&&Math.hypot(m.homeX-x,m.homeZ-z)<.05&&Math.abs((m.homeY||0)-y)<.05);if(original){this.restoreCommunityMonster(a.map!,original);this.persist(world);return}const m={...this.makeMonster(kind,level,x,z,0),id:'script-'+crypto.randomUUID(),map:a.map,y,homeY:y,temporary:true,scripted:true,expiresAt:Date.now()+300000};world.monsters.push(m);this.persist(world)};const runtime=this.mapRuntime(),version=runtime.snapshot(map).revision;try{const players=this.connections().map(peer=>this.readSocket(peer) as Player).filter(p=>p.map===a.map),actor=Object.assign(a,{level:this.read(a.name).level});const messages=event==='heartbeat'?runtime.heartbeat(map,actor,spawn,players):runtime.execute(map,actor,event,arg,spawn,players,eventData);if(messages.length)this.send(ws,{type:'communityMessages',messages});this.send(ws,{type:'communityBag',bag:runtime.bag(map,a.name)})}catch(e){this.send(ws,{type:'communityMessages',messages:[['地图脚本错误：'+(e as Error).message,'Map script error: '+(e as Error).message]]})}finally{if(before.some((v,i)=>v!==[a.x,a.y,a.z][i])){if(a.amenityPose){delete a.amenityPose;this.send(ws,{type:'amenityPose',pose:null,x:a.x,y:a.y,z:a.z})}a.moveCredit=0;this.send(ws,{type:'mapResize',x:a.x,y:a.y,z:a.z})}if(beforeHP!==a.hp)this.persistHealth(a);const updated=this.community().load(id)!;if(runtime.snapshot(updated).revision!==version)for(const peer of this.connections())if((this.readSocket(peer) as Player)?.map===a.map)this.send(peer,runtime.snapshot(updated));this.send(ws,runtime.tasks(updated,Object.assign(a,{level:this.read(a.name).level})));this.syncScriptUI(ws,a,true)}}

 private marketStore?:AncientMarket;
 private stones(name:string):RoughShopState{const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','stonework:'+name).toArray()[0];return row?JSON.parse(row.data):{stones:[],receipts:[]};}
 private saveStones(name:string,state:StoneworkState){this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','stonework:'+name,JSON.stringify(state));}
 private market(){return this.marketStore??=new AncientMarket(this.ctx.storage.sql,n=>this.read(n),(n,p)=>this.save(n,p),(n,id,asset)=>this.trades().reservedItem(n,id,asset||'collection'),n=>this.stones(n),(n,s)=>this.saveStones(n,s));}
 private visitStore?:AncientVisits;private friendStore?:AncientFriends;
 private researchStore?:AncientResearch;private trialStore?:AncientProfessionTrials;
 private research(){return this.researchStore??=new AncientResearch(this.ctx.storage.sql)}
 private trials(){return this.trialStore??=new AncientProfessionTrials(this.ctx.storage.sql)}
 private visits(){return this.visitStore??=new AncientVisits(this.ctx.storage.sql)}
 private friendActivity(name:string):import('./ancient-friends').FriendActivity|undefined{const now=Date.now(),editor=this.ctx.storage.sql.exec<{map:number}>('SELECT map FROM community_editors WHERE name=? AND seen>? ORDER BY seen DESC LIMIT 1',name,now-15000).toArray()[0];if(editor&&this.community().role(name,editor.map)){const row=this.community().row(editor.map);if(row)return {kind:'editor',map:'community:'+editor.map,title:JSON.parse(row.data).name}}const actor=this.connections().map(ws=>this.readSocket(ws) as Player|null).find(p=>p?.name===name&&now-p.seen<=15000);if(!actor)return;const map=actor.map||'tribe';if(communityId(map)){const row=this.community().row(communityId(map));return {kind:'community',map,title:row?.published?JSON.parse(row.published).name:undefined}}return {kind:isDungeonMap(map)?'dungeon':'map',map}}
 voiceFriendAllowed(a:string,b:string){this.friends();return !!this.ctx.storage.sql.exec('SELECT friend FROM ancient_friends WHERE owner=? AND friend=?',a,b).toArray()[0]}
 private friends(){return this.friendStore??=new AncientFriends(this.ctx.storage.sql,()=>this.connections().map(ws=>this.readSocket(ws) as Player).filter(p=>Date.now()-p.seen<=15000).map(p=>({name:p.name,map:p.map||'tribe',seen:p.seen,connectionId:p.connectionId})),this.visits(),name=>this.friendActivity(name))}
 private opticsCache?:SanctumOptics;
 private optics(){if(!this.opticsCache){const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','sanctumOptics').toArray()[0];this.opticsCache=row?JSON.parse(row.data):newSanctumOptics()}if(this.opticsCache!.opened&&!traceSanctumLight(this.opticsCache!).solved){Object.assign(this.opticsCache!,{angles:{'mirror-a':1,'mirror-b':3,'mirror-c':1},revision:this.opticsCache!.revision+1});this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','sanctumOptics',JSON.stringify(this.opticsCache))}return this.opticsCache!}
 private dungeonStore?:AncientDungeonStore;
 private dungeons(){return this.dungeonStore??=new AncientDungeonStore(this.ctx.storage.sql,n=>this.read(n),n=>this.parties().get(n),()=>this.parties().online(),n=>{const live=this.allSockets().find(ws=>(this.readSocket(ws) as Player|null)?.name===n);if(live)return (this.readSocket(live) as Player).hp>0;const row=this.ctx.storage.sql.exec<{hp:number}>('SELECT hp FROM ancient_health WHERE name=?',n).toArray()[0];return !row||row.hp>0})}
 private dungeonFor(map:string){const run=isDungeonMap(map)?this.dungeons().read(dungeonId(map)):undefined;if(run)setDungeonGeometry(map,run.collapsed,run.gateZ,run.mechanisms,!!run.tower,run.artifact?.id,!!run.authority);return run}
 private dungeonSpawn(run:DungeonRun,stage:number):Monster[]{
  if(run.authority){const level=run.level+AUTHORITY_BALANCE.trialOffsets[run.authority.round],kind=run.authority.job==='timelord'?'emptyking':'oathknight',m=this.makeMonster(kind,level,0,78,0);return [{...m,id:'authority-'+run.id+'-'+run.authority.round,map:run.map,scripted:true,homeX:0,homeZ:78,respawnAt:Number.MAX_SAFE_INTEGER}];}
  if(run.tower){const floor=run.tower.floor,e=towerEnemy(floor),m=this.makeMonster(e.kind,e.level,0,30,0);return [{...m,id:'tower-'+run.id+'-'+floor,map:run.map,scripted:true,homeX:0,homeZ:30,respawnAt:Number.MAX_SAFE_INTEGER}];}
  if(run.artifact){
   const {id,stage:awakening}=run.artifact,route=ARTIFACT_ROUTES[id];
   const kinds=run.artifact.revision===2?artifactEncounter(id,awakening,stage):stage===0?ARTIFACTS[id].targets.slice(0,3):[stage===1?route.guardian:route.final];
   return kinds.map((kind,index)=>{
    const x=(index-(kinds.length-1)/2)*8,z=stage*60+32;
    const mob=this.makeMonster(kind,run.level+awakening*8,x,z,stage);
    mob.map=run.map;mob.scripted=true;mob.dungeonPower=1.45+awakening*.3;
    mob.maxHp=Math.max(mob.maxHp,ancientMobHP('grox',mob.level)*(stage===2?16:8));
    mob.hp=mob.maxHp;return mob;
   });
  }
  if(run.hunt)return spawnHunt(run,(...args)=>this.makeMonster(...args));
  let seed=(run.seed+stage*173)>>>0;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  const count=stage===0?6:stage===1?4:2,result:Monster[]=[];
  for(let i=0;i<count;i++){let x=0,z=0;for(let n=0;n<60;n++){x=(random()-.5)*36;z=stage*60+25+random()*(stage===2&&run.mechanisms?8:27);if(!blocked(x,z,1.6,run.map))break}const kind=random()<.35?'hunter':'grox',m=this.makeMonster(kind,run.level+Math.floor(random()*3),x,z,stage);m.map=run.map;m.maxHp=Math.round(m.maxHp*dungeonHealthScale(run.members.length));m.hp=m.maxHp;m.dungeonPower=dungeonDamageScale(run.members.length);result.push(m)}
  if(stage>0){const m=this.makeMonster(stage===1?'chief':'lord',run.level+2,0,stage===1?104:174,stage);m.map=run.map;m.maxHp=Math.round(ancientMobHP('grox',m.level)*(stage===1?2.8:10)*dungeonHealthScale(run.members.length));m.hp=m.maxHp;m.dungeonPower=dungeonDamageScale(run.members.length)*(stage===1?.7:1);if(run.ascensionJob){m.maxHp=Math.round(m.maxHp*1.7);m.hp=m.maxHp;m.dungeonPower*=1.3}result.push(m)}return result;
 }
 private awardTowerBlankMap(name:string,best:number){if(best<20||this.ctx.storage.sql.exec('SELECT name FROM ancient_tower_blank_rewards WHERE name=?',name).toArray().length)return false;const store=this.community(),wallet=store.wallet(name);wallet.blank++;store.saveWallet(name,wallet);this.ctx.storage.sql.exec('INSERT INTO ancient_tower_blank_rewards(name) VALUES(?)',name);return true}
 private towerTick(run:DungeonRun,world:{map?:string;monsters:Monster[];tick:number},pairs:{ws:WebSocket;p:Player}[],now:number){
  if(!run.tower||run.status!=='active'||!pairs.some(v=>v.p.hp>0)||world.monsters.some(m=>m.hp>0))return;
  if(!run.tower.nextAt){
   const floor=run.tower.floor;let notice:Record<string,unknown>|undefined;
   this.ctx.storage.transactionSync(()=>{
    const p=this.read(run.leader);p.tower??={best:0,books:0};
    if(floor>p.tower.best){const reward=towerMilestone(floor),gear=reward.gear?towerGear(floor):undefined;p.tower.best=floor;p.tower.books+=reward.books;
     if(gear){p.gear??=[];p.gear.push(gear)}const store=this.community(),w=store.wallet(run.leader);w.medium+=reward.medium;w.advanced+=reward.advanced;if(reward.slots)w.publishSlots=Math.max(1,w.publishSlots||1)+reward.slots;store.saveWallet(run.leader,w);this.awardTowerBlankMap(run.leader,floor);this.save(run.leader,p);notice={type:'towerReward',floor,reward,gear,profile:p};
    }
    if(floor===100){run.status='complete';run.rewarded=true;run.finished=now}else run.tower!.nextAt=now+2200;
    this.dungeons().save(run);this.persist(world);
   });
   if(notice)for(const {ws}of pairs)this.send(ws,notice);return;
  }
  if(now<run.tower.nextAt)return;
  this.ctx.storage.transactionSync(()=>{run.tower!.floor++;delete run.tower!.nextAt;delete run.tower!.runes;run.level=run.tower!.floor*5;world.monsters=this.dungeonSpawn(run,0);this.ctx.storage.sql.exec('DELETE FROM ancient_world WHERE id=?',cityWorldId(run.map)+1);for(const {p}of pairs){p.x=0;p.y=1.7;p.z=9;p.yaw=Math.PI;p.moveCredit=0;delete p.forcedMotion;delete p.movementStall;if(p.skillRuntime){delete p.skillRuntime.summon;delete p.skillRuntime.branch;delete p.skillRuntime.relic;delete p.skillRuntime.gearChain;}run.positions[p.name]={x:p.x,y:p.y,z:p.z,hp:p.hp}}this.dungeons().save(run);this.persist(world)});
  for(const {ws,p}of pairs){this.writeSocket(ws,p);this.send(ws,{type:'mapResize',x:p.x,y:p.y,z:p.z});this.send(ws,{type:'towerFloor',floor:run.tower!.floor})}
 }
 private authorityTick(run:DungeonRun,world:{map?:string;monsters:Monster[];tick:number},pairs:{ws:WebSocket;p:Player}[],now:number){
  const state=run.authority!;if(run.status!=='active')return;
  const actor=pairs.find(v=>v.p.name===run.leader);if(!actor)return;
  const a=actor.p;
  if(a.hp<=0||now>=run.expires||a.profession!==state.source){run.status='failed';run.finished=now;run.reason='authority';this.dungeons().save(run);return;}
  run.positions[a.name]={x:a.x,y:a.y,z:a.z,hp:a.hp};
  if(!world.monsters.some(m=>m.hp>0)){
   if(state.round===3){this.ctx.storage.transactionSync(()=>{const latest=this.dungeons().read(run.id);if(latest?.status!=='active'||latest.rewarded)return;const p=this.read(a.name),progress=authorityProgress(p,state.job);progress.unlocked=true;for(const id of PROFESSIONS[state.job].skills){(p.skills??={})[id]=1;(p.mastery??={})[id]??={level:1,points:0};}p.ascension??={day:'',attempts:0,jobs:{}};p.ascension.jobs[state.job]={holy:true,permit:true,step:3,count:0};this.save(a.name,p);run.status='complete';run.rewarded=true;run.finished=now;this.dungeons().save(run);this.send(actor.ws,{type:'profile',profile:p});});return;}
   if(!state.nextAt){state.nextAt=now+5000;delete state.pattern;}
   if(now>=state.nextAt){state.round++;delete state.nextAt;state.nextAttack=now+6000;world.monsters=this.dungeonSpawn(run,0);this.persist(world);}
   this.dungeons().save(run);return;
  }
  if(state.pattern&&now>=state.pattern.hitAt){const safe=state.pattern.safe.some(v=>Math.hypot(a.x-v.x,a.z-v.z)<=state.pattern!.radius-.45);if(!safe)this.applyMapDamage(a,(a.maxHp||100)*(state.round===3?.95:.45)*skillIncoming(a,now),{type:'environment',attack:'authority-collapse'},now);delete state.pattern;state.nextAttack=now+2000;}
  if(!state.pattern&&now>=state.nextAttack){state.pattern=authoritySafePattern(a.x,a.z,state.round+Math.floor(now/1000),now);if(state.round<3)state.pattern.radius=4;}
  // This boss has deliberate, non-overlapping attacks, so a safety warning is never contradicted by another hit.
  const boss=world.monsters.find(m=>m.hp>0);if(boss&&!state.pattern&&now<state.nextAttack&&Math.hypot(a.x-boss.x,a.z-boss.z)<5&&now-(boss.attackAt||0)>2000){boss.attackAt=now;this.applyMapDamage(a,ancientMonsterDamage(boss.kind,boss.level)*.5,{type:'monster',kind:boss.kind,level:boss.level,attack:'melee'},now);}
  this.dungeons().save(run);
 }
 private dungeonTick(run:DungeonRun,world:{map?:string;monsters:Monster[];tick:number},pairs:{ws:WebSocket;p:Player}[],now:number){
  if(run.authority){this.authorityTick(run,world,pairs,now);return;}
  if(run.artifact){
   const latest=this.dungeons().read(run.id);
   if(latest?.artifact){run.artifact=latest.artifact;run.status=latest.status;run.reason=latest.reason;}
  }
  if(run.status!=='active')return;
  if(run.artifact?.revision===2){
   if(run.artifact.id==='crown'&&run.artifact.stage===1){const e=run.artifact.evidence??=newArtifactEvidence(),actor=pairs.find(v=>v.p.name===run.leader)?.p,dt=Math.min(250,Math.max(0,now-(e.defenseAt||now)));e.defenseAt=now;if(actor&&actor.hp>0&&Math.hypot(actor.x,actor.z-(run.stage*60+32))<=8&&world.monsters.some(m=>m.hp>0)){const defended=e.defenses??={};defended[run.stage]=Math.min(10000,(defended[run.stage]||0)+dt);}}
   const job=ARTIFACTS[run.artifact.id].job;if(job&&pairs.some(v=>v.p.name===run.leader&&v.p.profession!==job)){run.status='failed';run.reason='profession';this.dungeons().save(run);return;}}
  if(run.artifact&&now>=run.expires){run.status='failed';run.reason='timeout';run.finished=now;this.dungeons().save(run);return;}
  for(const {p}of pairs){run.positions[p.name]={x:p.x,y:p.y,z:p.z,hp:p.hp};if(p.hp<=0&&!run.fallen.includes(p.name))run.fallen.push(p.name)}
  if(run.joined.length>0&&run.joined.every(n=>run.fallen.includes(n)||run.abandoned?.includes(n))){run.status='failed';run.reason='wipe';if(run.hunt)run.traps=[];run.finished=now;this.dungeons().save(run);return}
  if(run.tower){this.towerTick(run,world,pairs,now);return;}
  if(run.hunt){this.huntTick(run,world,pairs,now);return;}
  run.gateZ=dungeonPuzzleGate(run,world.monsters.some(m=>m.hp>0));setDungeonGeometry(run.map,run.collapsed,run.gateZ,run.mechanisms,false,run.artifact?.id);const alive=pairs.filter(v=>v.p.hp>0);if(!world.monsters.some(m=>m.hp>0)){
   if(run.stage===2){if(!run.mechanisms||run.mechanisms.solved[2])this.completeDungeon(run);else this.dungeons().save(run);return}
   if((!run.mechanisms||run.mechanisms.solved[run.stage])&&alive.some(v=>v.p.z>=(run.stage+1)*60+7)){run.stage++;run.gateZ=dungeonPuzzleGate(run,true);setDungeonGeometry(run.map,run.collapsed,run.gateZ,run.mechanisms,false,run.artifact?.id);world.monsters=this.dungeonSpawn(run,run.stage);run.traps=[];run.trapAt=now+3000}
  }
  if(run.stage===1&&alive.length&&now>=run.trapAt&&now>=(run.mechanisms?.trapUntil||0)){run.traps=dungeonTraps(run.seed).map(p=>({...p,started:now,hitAt:now+1100}));run.trapAt=now+6000}
  for(const trap of run.traps)if(trap.hitAt<=now){for(const {p}of alive)if(Math.hypot(p.x-trap.x,p.z-trap.z)<2.8&&p.y<2.8)this.applyMapDamage(p,ancientMonsterDamage('grox',run.level)*1.6*skillIncoming(p,now),{type:'environment',attack:'trap'},now);trap.hitAt=0}run.traps=run.traps.filter(t=>t.hitAt>0);
  const boss=world.monsters.find(m=>m.kind==='lord');if(run.stage===2&&boss&&boss.hp>0){const next=run.collapsed.length;if(next<3&&!run.collapse&&boss!.hp/boss!.maxHp<1-(next+1)*.22)run.collapse={index:next,hitAt:now+1400};if(run.collapse&&now>=run.collapse.hitAt){const index=run.collapse.index,pillar=DUNGEON_PILLARS[index];run.collapsed.push(index);for(const {p}of alive)if(Math.hypot(p.x-pillar.x,p.z-pillar.z)<8)this.applyMapDamage(p,ancientMonsterDamage('lord',run.level)*.8*skillIncoming(p,now),{type:'environment',attack:'collapse'},now);delete run.collapse;for(const {p}of pairs)if(dungeonRubbleBlocked(run,p.x,p.z)){const old=run.positions[p.name];p.x=0;p.z=Math.min(183,Math.max(132,old.z));this.send(pairs.find(v=>v.p===p)!.ws,{type:'skillDash',x:p.x,y:p.y,z:p.z})}for(const m of world.monsters){m.path=[];if(dungeonRubbleBlocked(run,m.x,m.z,1))m.x=0}}}
  for(const {p}of pairs)run.positions[p.name]={x:p.x,y:p.y,z:p.z,hp:p.hp};  setDungeonGeometry(run.map,run.collapsed,run.gateZ,run.mechanisms,false,run.artifact?.id);this.dungeons().save(run);
 }
 private completeDungeon(run:DungeonRun){
  if(run.status!=='active'||run.rewarded)return;
  if(run.hunt){this.completeHunt(run);return;}
  if(run.artifact){
   this.ctx.storage.transactionSync(()=>{
    const latest=this.dungeons().read(run.id);
    if(!latest||latest.rewarded||latest.status!=='active'||Date.now()>=latest.expires)return;
    const p=this.read(run.leader),{id,stage}=run.artifact!;
    const used=latest.artifact?.skills||[];
    const required=id==='elements'?3:id==='divinity'||id==='origin'?4:0;
    if(latest.artifact?.revision===2?!artifactObjectivesComplete(latest):(stage>0&&used.length<required)||(stage>0&&((id==='hourglass'&&!latest.artifact?.rewound)||(id==='crown'&&(latest.artifact?.challenge||0)<stage*3)))){
     latest.status='failed';latest.reason='objectives';latest.finished=Date.now();this.dungeons().save(latest);return;
    }
    if(!completeArtifactTrial(p,id,stage,true))return;
    this.save(run.leader,p);
    latest.status='complete';latest.rewarded=true;latest.finished=Date.now();this.dungeons().save(latest);
    if(id==='origin'&&stage===0){
     this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS artifact_first (id TEXT PRIMARY KEY, name TEXT NOT NULL, found INTEGER NOT NULL)');
     const first=this.ctx.storage.sql.exec<{name:string}>("INSERT INTO artifact_first VALUES ('origin',?,?) ON CONFLICT(id) DO NOTHING RETURNING name",run.leader,Date.now()).toArray()[0];
     if(first)for(const ws of this.allSockets())this.send(ws,{type:'artifactDiscovery',name:first.name});
    }
    for(const ws of this.allSockets())if((this.readSocket(ws) as Player|null)?.name===run.leader)this.send(ws,{type:'artifactReward',id,stage:stage+1,profile:p});
   });return;
  }

  if(run.ascensionJob){this.ctx.storage.transactionSync(()=>{const latest=this.dungeons().read(run.id);if(!latest||latest.rewarded||latest.status!=='active')return;const p=this.read(run.leader);if(!grantAscension(p,run.ascensionJob!,run.tier==='ascensionFinal'))return;advanceQuest(p);run.status='complete';run.rewarded=true;run.finished=Date.now();this.save(run.leader,p);this.dungeons().save(run);for(const ws of this.allSockets()){const a=this.readSocket(ws) as Player|null;if(a?.name===run.leader){a.holy=isHoly(p);this.writeSocket(ws,a);this.send(ws,{type:'profile',profile:p});this.send(ws,{type:'ascensionComplete',holy:a.holy,job:run.ascensionJob,x:a.x,z:a.z})}}});return}
  this.ctx.storage.transactionSync(()=>{const latest=this.dungeons().read(run.id);if(!latest||latest.rewarded||latest.status!=='active')return;const tier=DUNGEON_TIERS.find(t=>t.id===run.tier)!;run.status='complete';run.rewarded=true;run.finished=Date.now();this.dungeons().save(run);
   for(const name of run.joined.filter(n=>!run.abandoned?.includes(n))){const p=this.read(name),drops={[tier.material]:1},gearDrops:import('./ancient-gear').AncientGear[]=[];p.materials[tier.material]=(p.materials[tier.material]||0)+1;
    for(const slot of ['weapon','armor'])if(Math.random()<.2&&p.gear!.length<1000){const item=rollGearItem('hollow_'+tier.quality+'_'+slot);p.gear!.push(item);gearDrops.push(item)}this.save(name,p);
    for(const ws of this.allSockets())if((this.readSocket(ws) as Player|null)?.name===name)this.send(ws,{type:'dungeonReward',drops,gearDrops,profile:p});
   }
  });
 }
 private huntTick(run:DungeonRun,world:{map?:string;monsters:Monster[];tick:number},pairs:{ws:WebSocket;p:Player}[],now:number){
  const h=run.hunt!,def=huntDefinition(h.id)!,alive=pairs.filter(v=>v.p.hp>0);run.gateZ=62;
  if(h.device&&h.device.hp<=0){run.traps=[];run.status='failed';run.reason='beacon';run.finished=now;this.dungeons().save(run);return;}
  const boss=world.monsters.find(m=>m.huntBoss&&m.hp>0);
  if(def.kind==='nemesis'&&boss&&boss.target){
   if(h.rank>=1&&now>=run.trapAt){run.traps=alive.slice(0,3).map(({p})=>({x:p.x,z:p.z,started:now,hitAt:now+1400}));run.trapAt=now+7000;}
   if(h.rank>=2&&!h.adds&&boss.hp<boss.maxHp*.55){h.adds=true;for(const x of [-8,8]){const m=this.makeMonster(h.id==='serahn'?'thorn':'hunter',run.level,x,53,0);m.map=run.map;m.hp=m.maxHp=Math.round(m.maxHp*dungeonHealthScale(run.members.length));m.target=alive[0]?.p.name||'';world.monsters.push(m);}}
  }
  for(const trap of run.traps)if(trap.hitAt<=now){for(const {p}of alive)if(Math.hypot(p.x-trap.x,p.z-trap.z)<2.8&&p.y<2.8)this.applyMapDamage(p,ancientMonsterDamage(def.id==='serahn'?'rootwarden':'chief',run.level)*.7*skillIncoming(p,now),{type:'environment',attack:'trap'},now);trap.hitAt=0;}run.traps=run.traps.filter(t=>t.hitAt>0);
  if(!world.monsters.some(m=>m.hp>0)){
   const final=def.kind==='nemesis'||h.round>=(h.id==='quarry'?1:2);
   if(final){this.completeHunt(run);return;}
   h.round++;world.monsters=this.dungeonSpawn(run,0);run.traps=[];
   for(const {ws}of pairs)this.send(ws,{type:'huntWave',round:h.round+1});
  }
  setDungeonGeometry(run.map,run.collapsed,62);this.dungeons().save(run);
 }
 private completeHunt(run:DungeonRun){
  const notices:{name:string;body:Record<string,unknown>}[]=[];
  this.ctx.storage.transactionSync(()=>{
   const latest=this.dungeons().read(run.id);if(!latest?.hunt||latest.status!=='active'||latest.rewarded)return;
   const h=run.hunt!,def=huntDefinition(h.id)!;run.traps=[];run.status='complete';run.rewarded=true;run.finished=Date.now();this.dungeons().save(run);
   for(const name of run.joined.filter(n=>!run.abandoned?.includes(n))){const p=this.read(name),slot=h.choices[name]||'weapon',key=h.id+':'+h.rank,first=def.kind==='nemesis'&&!(p.huntClears?.[key]),tokens=def.kind==='nemesis'&&!first?0:huntTokens(h)+(first?2:0),material='fieldSalvage'+(h.quality===2?2:3),count=slot==='weapon'?6:slot==='armor'?5:4,drops:Record<string,number>={[material]:count,...(tokens?{huntToken:tokens}:{})},gearDrops:import('./ancient-gear').AncientGear[]=[];
    for(const [id,n]of Object.entries(drops))p.materials[id]=(p.materials[id]||0)+n;
    const gearQuality=def.kind==='nemesis'?nemesisGearQuality(h.rank,huntDefinition(h.id)!.level+([0,10,25][h.rank]||0)):0;
    if(gearQuality){if(p.gear!.length<1000){const item=rollGearItem('field_'+slot+gearQuality);p.gear!.push(item);gearDrops.push(item);}else{p.materials[material]+=6;drops[material]+=6;}}
    p.huntClears??={};p.huntClears[key]=(p.huntClears[key]||0)+1;this.save(name,p);notices.push({name,body:{type:'huntReward',profile:p,drops,gearDrops,first}});
   }
  });
  for(const n of notices)for(const ws of this.allSockets())if((this.readSocket(ws) as Player|null)?.name===n.name)this.send(ws,n.body);
 }
 private partyStore?:AncientPartyStore;private tradeStore?:AncientTrade;
 private trades(){return this.tradeStore??=new AncientTrade(this.ctx.storage.sql,n=>this.read(n),(n,p)=>this.save(n,p),()=>Array.from(this.parties().online(),([name,map])=>({name,map,seen:Date.now()})));}
 private parties(){return this.partyStore??=new AncientPartyStore(this.ctx.storage.sql,()=>this.allSockets().map(ws=>this.readSocket(ws) as Player|null).filter((p):p is Player=>!!p).map(p=>({name:p.name,map:p.map||'tribe',seen:p.seen})))}
 private httpPeers=new Map<string,WebSocket>();
 private httpSocket(id:string){
  const cached=this.httpPeers.get(id);if(cached)return cached;
  const sql=this.ctx.storage.sql;
  const socket={
   get readyState(){return sql.exec('SELECT id FROM ancient_http_sessions WHERE id=?',id).toArray().length?1:3;},
   deserializeAttachment(){const row=sql.exec<{data:string}>('SELECT data FROM ancient_http_sessions WHERE id=?',id).toArray()[0];return row?JSON.parse(row.data):null;},
   serializeAttachment(data:unknown){if(data===null){sql.exec('DELETE FROM ancient_http_sessions WHERE id=?',id);sql.exec('DELETE FROM ancient_http_messages WHERE session=?',id);return;}sql.exec('UPDATE ancient_http_sessions SET data=? WHERE id=?',JSON.stringify(data),id);},
   send(data:string){
    const type=JSON.parse(data).type;
    if(['state','heartbeatAck','playerMove'].includes(type))sql.exec('DELETE FROM ancient_http_messages WHERE session=? AND type=?',id,type);
    sql.exec('INSERT INTO ancient_http_messages(session,type,data) VALUES(?,?,?)',id,type,data);
    sql.exec('DELETE FROM ancient_http_messages WHERE session=? AND seq < (SELECT COALESCE(MAX(seq),0)-256 FROM ancient_http_messages WHERE session=?)',id,id);
   },
   close(){sql.exec('DELETE FROM ancient_http_sessions WHERE id=?',id);sql.exec('DELETE FROM ancient_http_messages WHERE session=?',id);}
  } as unknown as WebSocket;
  this.httpPeers.set(id,socket);return socket;
 }
 private allSockets(){
  const rows=this.ctx.storage.sql.exec<{id:string}>('SELECT id FROM ancient_http_sessions').toArray();
  const live=new Set(rows.map(row=>row.id));
  for(const id of this.httpPeers.keys())if(!live.has(id))this.httpPeers.delete(id);
  return [...this.ctx.getWebSockets(),...rows.map(row=>this.httpSocket(row.id))];
 }
 async httpConnect(name:string,data:Record<string,unknown>):Promise<{ok:boolean;connection?:string;error?:string;code?:string}>{
  if(!currentClient(data.clientVersion))return CLIENT_OUTDATED;
  const ticket=String(data.ticket||'');
  const row=this.ctx.storage.sql.exec<{name:string}>('SELECT name FROM ancient_tickets WHERE ticket=?',ticket).toArray()[0];
  if(row?.name!==name)return {ok:false,error:'Connection ticket expired'};
  const url=new URL('https://internal/api/ancient/connect');
  url.search=new URLSearchParams({ticket,map:String(data.map||'tribe'),resume:data.resume?'1':'0',clientVersion:String(data.clientVersion),transport:'http'}).toString();
  const response=await this.fetch(new Request(url,{headers:{Upgrade:'websocket'}}));
  return await response.json() as {ok:boolean;connection?:string;error?:string;code?:string};
 }
 async httpExchange(name:string,data:Record<string,unknown>){
  const id=String(data.connection||''),ws=this.httpSocket(id),actor=this.readSocket(ws);
  if(!actor||actor.name!==name)return {ok:false,error:'Connection expired'};
  const messages=Array.isArray(data.messages)?data.messages:[];
  if(messages.length>64||messages.some(message=>JSON.stringify(message).length>3000))return {ok:false,error:'Too many commands'};
  const ack=Number(data.ack);
  if(Number.isSafeInteger(ack)&&ack>=0)this.ctx.storage.sql.exec('DELETE FROM ancient_http_messages WHERE session=? AND seq<=?',id,ack);
  for(const message of messages)await this.webSocketMessage(ws,JSON.stringify(message));
  if(this.readSocket(ws))await this.webSocketMessage(ws,JSON.stringify({type:'heartbeat'}));
  const rows=this.ctx.storage.sql.exec<{seq:number;data:string}>('SELECT seq,data FROM ancient_http_messages WHERE session=? ORDER BY seq LIMIT 256',id).toArray();
  return {ok:true,messages:rows.map(row=>({seq:row.seq,data:JSON.parse(row.data)}))};
 }
 // Keep only routing identity here, never a mutable combat/player snapshot.
 // Attachments are restored lazily after hibernation; every authoritative write
 // updates this index synchronously, including retirement and overflow storage.
 private socketIdentities=new WeakMap<WebSocket,{name:string;seen:number;map:string}|null>();
 private socketIdentity(ws:WebSocket){
  if(!this.socketIdentities.has(ws)){const p=this.readSocket(ws);this.socketIdentities.set(ws,p?{name:p.name,seen:p.seen,map:p.map||'tribe'}:null);}
  return this.socketIdentities.get(ws);
 }
 private readSocket(ws?:WebSocket):Player|null{
  const attachment=ws?.deserializeAttachment() as Player|{overflow:string}|null|undefined;
  if(!attachment)return null;
  if(!('overflow' in attachment))return attachment;
  const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_socket_state WHERE id=?',attachment.overflow).toArray()[0];
  return row?JSON.parse(row.data) as Player:null;
 }
 private writeSocket(ws:WebSocket,player:Player|null){
  const previous=ws.deserializeAttachment() as {overflow?:string}|null;
  if(!player){
   ws.serializeAttachment(null);
   this.socketIdentities.set(ws,null);
   if(previous?.overflow)this.ctx.storage.sql.exec('DELETE FROM ancient_socket_state WHERE id=?',previous.overflow);
   return;
  }
  if(!previous?.overflow){
   try{ws.serializeAttachment(player);this.socketIdentities.set(ws,{name:player.name,seen:player.seen,map:player.map||'tribe'});return;}
   catch(error){if(!String(error).includes('attachment')||!String(error).includes('16384'))throw error;}
  }
  const id=previous?.overflow||player.connectionId||crypto.randomUUID();
  this.ctx.storage.sql.exec('INSERT INTO ancient_socket_state VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data',id,JSON.stringify(player));
  if(!previous?.overflow)ws.serializeAttachment({overflow:id});
  this.socketIdentities.set(ws,{name:player.name,seen:player.seen,map:player.map||'tribe'});
 }
 constructor(ctx:DurableObjectState,env:Env,private readonly offlinePreview=false){super(ctx,env);const initializedAt=Date.now();
ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_http_sessions(id TEXT PRIMARY KEY,data TEXT NOT NULL)');
ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_http_messages(seq INTEGER PRIMARY KEY AUTOINCREMENT,session TEXT NOT NULL,type TEXT NOT NULL,data TEXT NOT NULL)');
ctx.storage.sql.exec('CREATE INDEX IF NOT EXISTS ancient_http_queue ON ancient_http_messages(session,seq)');
ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_socket_state(id TEXT PRIMARY KEY,data TEXT NOT NULL)');initJoinLog(ctx.storage.sql);initPuzzleRanking(ctx.storage.sql);ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_death_causes(name TEXT PRIMARY KEY,data TEXT NOT NULL)');this.community();ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_positions(name TEXT NOT NULL,map TEXT NOT NULL,data TEXT NOT NULL,PRIMARY KEY(name,map))');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_artifact_locations(id TEXT PRIMARY KEY,x REAL NOT NULL,y REAL NOT NULL,z REAL NOT NULL)');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_profiles(name TEXT PRIMARY KEY,data TEXT NOT NULL)');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_tickets(ticket TEXT PRIMARY KEY,name TEXT,expires INTEGER)');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_abilities(name TEXT PRIMARY KEY,data TEXT NOT NULL)');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_health(name TEXT PRIMARY KEY,hp REAL NOT NULL,maxHp REAL NOT NULL,deadAt INTEGER NOT NULL)');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_world(id INTEGER PRIMARY KEY,data TEXT NOT NULL,tick INTEGER NOT NULL)');ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_tower_blank_rewards(name TEXT PRIMARY KEY)');ctx.storage.transactionSync(()=>runAncientStartupMigration(ctx.storage.sql,'requested-celestial-skins-v1',()=>{for(const name of ['dragonheart','龙情问悦']){const row=ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_profiles WHERE name=?',name).toArray()[0];if(row){const profile=JSON.parse(row.data) as AncientProfile;if(grantRequestedAncientSkins(profile,name))ctx.storage.sql.exec('UPDATE ancient_profiles SET data=? WHERE name=?',JSON.stringify(profile),name);}}}));ctx.storage.transactionSync(()=>runAncientStartupMigration(ctx.storage.sql,'fusion-retirement-v1',()=>migrateFusionAdvancementProfiles(ctx.storage.sql,Date.now())));ctx.storage.transactionSync(()=>runAncientStartupMigration(ctx.storage.sql,'tower-blank-reward-v1',()=>{for(const row of ctx.storage.sql.exec<{name:string}>("SELECT name FROM ancient_profiles WHERE json_extract(data,'$.tower.best')>=20 AND name NOT IN (SELECT name FROM ancient_tower_blank_rewards)").toArray())this.awardTowerBlankMap(row.name,20)}));console.log(JSON.stringify({event:'ancient_init_context',durationMs:Date.now()-initializedAt}));}
private previewId(name:string){const peer=this.connections().find(ws=>this.socketIdentity(ws)?.name===name),id=communityId((this.readSocket(peer) as Player|null)?.map);return id>=50000000?id:0}
private read(name:string,preview=0){const id=preview||this.previewId(name);if(id){const row=this.ctx.storage.sql.exec<{profile:string}>('SELECT profile FROM community_previews WHERE id=? AND name=?',id,name).toArray()[0];if(row){const profile=JSON.parse(row.profile) as AncientProfile;if([migrateAncientGrowth(profile),migrateArtifacts(profile),retireFusionAdvancements(profile)].some(Boolean))this.ctx.storage.sql.exec('UPDATE community_previews SET profile=? WHERE id=? AND name=?',JSON.stringify(profile),id,name);return profile}}const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_profiles WHERE name=?',name).toArray()[0];if(row){const p=JSON.parse(row.data) as AncientProfile;const growthChanged=migrateAncientGrowth(p);if(growthChanged)this.backupGrowthProfile(name,row.data);p.puzzleTitle=readPuzzleTitle(this.ctx.storage.sql,name,Date.now());p.coins??=0;p.potions??={};p.skills??={};const oldQuest=JSON.stringify(p.quest);currentQuest(p);let changed=JSON.stringify(p.quest)!==oldQuest;changed=growthChanged||changed;changed=grantRequestedAncientSkins(p,name)||changed;changed=migrateArtifacts(p)||changed;changed=migrateTimeLord(p)||changed;changed=retireFusionAdvancements(p)||changed;const oldSummoner=p.advancements?.summoner;if(oldSummoner?.route==='necromancer'){oldSummoner.route='beastlord';changed=true;}for(const item of p.collections||[])changed=priceJadeCollection(item)||changed;changed=ensureAncientGear(p)||changed;changed=ensureBasicSkills(p)||changed;if(!p.profession&&currentQuest(p)?.kind==='profession'&&!(p.materials['supply:transfer']>0)){p.materials['supply:transfer']=1;changed=true}if(changed)this.save(name,p);return p}const p=newAncientProfile();ensureAncientGear(p);this.save(name,p);return p}
 private save(name:string,p:AncientProfile){if(this.previewId(name)){this.ctx.storage.sql.exec('UPDATE community_previews SET profile=? WHERE name=?',JSON.stringify(p),name);return}this.ctx.storage.sql.exec('INSERT INTO ancient_profiles VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',name,JSON.stringify(p))}
 private persistHealth(a:Player){if(communityId(a.map)>=50000000){if(a.hp<=0&&!a.deadAt)a.deadAt=Date.now();if(a.hp>0)a.deadAt=0;return}if(a.savedHp!==undefined&&a.hp<a.savedHp)delete a.jadeDisplay;if(a.hp<=0){delete a.drinking;delete a.pvpEffects;delete a.defenseUntil}if(a.hp<=0&&a.corrupted){const p=this.read(a.name);p.corrupted=false;delete p.corruptedMap;this.save(a.name,p);a.corrupted=false;delete a.pvpEffects;delete a.defenseUntil;for(const ws of this.allSockets())if((this.readSocket(ws) as Player|null)?.name===a.name)this.send(ws,{type:'profile',profile:p});}if(a.hp<=0&&a.skillRuntime?.bossForm){delete a.skillRuntime.bossForm;skillHealth(a,a.skillRuntime.baseHp||a.skillBaseHp||100,Date.now());this.persistAbilities(a)}if(a.hp<=0&&!a.deadAt)a.deadAt=Date.now();if(a.hp<=0&&(a.savedHp||0)>0)this.battle().death(a.name,a.profession||'adventurer');if(a.hp>0){a.deadAt=0;delete a.deathCause}const maxHp=a.maxHp??100;if(a.savedHp===a.hp&&a.savedMaxHp===maxHp&&a.savedDeadAt===a.deadAt)return;this.ctx.storage.sql.exec('INSERT INTO ancient_health VALUES(?,?,?,?) ON CONFLICT(name) DO UPDATE SET hp=excluded.hp,maxHp=excluded.maxHp,deadAt=excluded.deadAt',a.name,a.hp,maxHp,a.deadAt);if(a.hp<=0&&a.deathCause)this.ctx.storage.sql.exec('INSERT INTO ancient_death_causes VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',a.name,JSON.stringify(a.deathCause));else if(a.hp>0)this.ctx.storage.sql.exec('DELETE FROM ancient_death_causes WHERE name=?',a.name);a.savedHp=a.hp;a.savedMaxHp=maxHp;a.savedDeadAt=a.deadAt}
 private ensureTribeLayout(a:Player){if((a.map||'tribe')!=='tribe'||a.tribeLayout===TRIBE_LAYOUT)return;const safe=tribeSafePosition(a.x,tribeCompactZ(a.z),.6);a.x=safe.x;a.z=safe.z;a.y=ancientMapHeight('tribe',a.x,a.z)+1.7;a.tribeLayout=TRIBE_LAYOUT;a.moveCredit=2;const pet=a.skillRuntime?.summon;if(pet){Object.assign(pet,tribeSafePosition(pet.x,tribeCompactZ(pet.z),.8));pet.path=[]}delete a.savedPosition;}
 private persistPosition(a:Player){this.ensureTribeLayout(a);const map=a.map||'tribe';if(isDungeonMap(map)||![a.x,a.y,a.z,a.yaw].every(Number.isFinite))return;const data=JSON.stringify({x:a.amenityPose?.returnTo.x??(a.forcedMotion?.aerial?a.forcedMotion.from.x:a.x),y:a.amenityPose?.returnTo.y??(a.forcedMotion?.aerial?a.forcedMotion.from.y:a.y),z:a.amenityPose?.returnTo.z??(a.forcedMotion?.aerial?a.forcedMotion.from.z:a.z),yaw:a.amenityPose?.returnTo.yaw??a.yaw,...(CHAPTER_ROUTES[map]?{chapterLayout:2}:{}),...(map==='tribe'?{layout:TRIBE_LAYOUT}:{})});if(a.savedPosition===data)return;this.ctx.storage.sql.exec('INSERT INTO ancient_positions VALUES(?,?,?) ON CONFLICT(name,map) DO UPDATE SET data=excluded.data',a.name,map,data);a.savedPosition=data;}
 private restorePosition(a:Player){const map=a.map||'tribe';if(isDungeonMap(map))return;const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_positions WHERE name=? AND map=?',a.name,map).toArray()[0];if(!row)return;const pos=JSON.parse(row.data);if(CHAPTER_ROUTES[map]&&pos.chapterLayout!==2){const p=chapterPoint(map,pos.x,pos.z);Object.assign(pos,chapterSafe(map,p.x,p.z));pos.y=chapterHeight(map,pos.x,pos.z)+1.7;pos.chapterLayout=2;}if(![pos.x,pos.y,pos.z,pos.yaw].every(Number.isFinite))return;if(map==='tribe'&&pos.layout!==TRIBE_LAYOUT){pos.z=tribeCompactZ(pos.z);Object.assign(pos,tribeSafePosition(pos.x,pos.z,.6));pos.y=ancientMapHeight(map,pos.x,pos.z)+1.7;pos.layout=TRIBE_LAYOUT;this.ctx.storage.sql.exec('INSERT INTO ancient_positions VALUES(?,?,?) ON CONFLICT(name,map) DO UPDATE SET data=excluded.data',a.name,map,JSON.stringify(pos))}if(![pos.x,pos.y,pos.z,pos.yaw].every(Number.isFinite)||blocked(pos.x,pos.z,.6,map,pos.y-1.7))return;Object.assign(a,pos);a.y=Math.max(a.y,ancientMapHeight(map,a.x,a.z,a.y-1.7)+1.7);return true;}
 private restoreDeathCause(name:string):AncientDeathCause|undefined{const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_death_causes WHERE name=?',name).toArray()[0];try{return row?JSON.parse(row.data):undefined}catch{return undefined}}
 private restoreHealth(name:string,profile:AncientProfile){const row=this.ctx.storage.sql.exec<{hp:number;maxHp:number;deadAt:number}>('SELECT hp,maxHp,deadAt FROM ancient_health WHERE name=?',name).toArray()[0],base=ancientProfileHealth(profile);if(!row)return {hp:base,maxHp:base,deadAt:0};const abilities=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',name).toArray()[0],r=abilities?JSON.parse(abilities.data) as SkillRuntime:undefined,now=Date.now(),n=(id:string)=>r?.effects[id]?.until!>now?r!.effects[id].level:0,t=n('transform'),maxHp=Math.floor(base*(1+n('vitality')*.03+(t?Math.min(1,.2+.04*t):0))*(1+(bossFormStats({skillRuntime:r},now)?.health||0)));return {hp:row.hp>0?Math.min(maxHp,Math.max(0,row.hp+Math.min(0,base-(r?.baseHp||row.maxHp)))):0,maxHp,deadAt:row.deadAt,deathCause:row.hp<=0?this.restoreDeathCause(name):undefined};}
 async joinLog(action:string,data:Record<string,unknown>){return joinLogCommand(this.ctx.storage.sql,action,data);}
 async command(name:string,action:string,data:Record<string,unknown>){
  if(this.sandbox()&&!isAncientSandboxAccount(name))return {ok:false,error:'Test server access denied'};
  if(this.sandbox()&&['mailRead','mailClaim'].includes(action))return {ok:false,error:'Official mail is unavailable on the test server'};
  if(this.sandbox()&&action==='mailList')return {ok:true,mailState:{messages:[],bookChoices:[]}};
  if(action==='resetDungeon')return this.ctx.storage.transactionSync(()=>{this.dungeons().reset(name);this.trials().leave(name);return {ok:true,profile:this.read(name)};});
  const p=this.read(name);if(this.sandbox()&&isAncientSandboxAccount(name)&&action==='profile'&&!p.materials['sandbox:origin-ready']){p.sandbox=true;p.level=340;p.xp=0;p.profession='swordsman';restoreTestProfessions(name,p,true);p.terminus={unlocked:true,cores:7,records:{founding:true,war:true,archive:true}};p.quest={revision:8,step:MAIN_QUESTS.findIndex(q=>q.id==='origin-enter'),count:0};p.materials['sandbox:origin-ready']=1;p.potions.major=999;this.save(name,p);}if(this.sandbox()&&isAncientSandboxAccount(name)&&action==='profile'){p.sandbox=true;for(const id of Object.keys(ARTIFACTS) as ArtifactId[])(p.artifacts??={})[id]={...(p.artifacts?.[id]||{marks:{}}),stage:4};this.save(name,p);}const fail=(error:string)=>({ok:false,error});if(this.previewId(name)&&!['profile','ticket','leaveWorld','usePotion','useBossCard','communityBag','communityNPC','communityInteract','communityAmenity','communityMeal','communityPreviewEnd'].includes(action))return fail('试玩中请先返回编辑器 / Return to the editor first');if(action==='communityPreviewEnd'){const peer=this.connections().find(ws=>(this.readSocket(ws) as Player|null)?.name===name),actor=this.readSocket(peer) as Player|null;if(actor&&communityId(actor.map)>=50000000)await this.disconnect(name,actor.connectionId);return {ok:true,profile:this.read(name)}}
  const authorityRun=this.dungeons().get(name);
  if(authorityRun?.authority&&authorityRun.status==='active'&&(['usePotion','useSupply','useLeisureFood','useBossCard','chooseProfession','fuseProfession','chooseAdvancement','equipGear','equipArtifact','equip','collectionEquip','collectionUnequip','relicEquip'].includes(action)))return fail('权柄试炼中禁止消耗品、转职及更换装备 / No consumables, profession or equipment changes during the authority trial');
  if(action==='authoritySubmit'||action==='authorityStart')return this.ctx.storage.transactionSync(()=>{
   const job=String(data.job||'');if(!isAuthorityJob(job))return fail('权柄不存在 / Unknown authority');const fresh=this.read(name),requirements=authorityRequirements(fresh,job,PROFESSIONS),progress=authorityProgress(fresh,job);
   if(action==='authoritySubmit'){if(!requirements.tokens||!requirements.trained||!requirements.holy)return fail('信物、融合圆满及普通职业圣级条件尚未达成 / Complete the token, mastery and Holy requirements');progress.submitted=true;this.save(name,fresh);return {ok:true,profile:fresh};}
   const existing=this.dungeons().get(name);if(existing?.authority?.job===job&&existing.status==='active')return {ok:true,profile:fresh,dungeonState:this.dungeons().state(name)};const error=authorityTrialError(fresh,job);if(error)return fail(error);const created=this.dungeons().createAuthority(name,job,AUTHORITY_JOBS[job].source,fresh.level);if(created)return fail(created);
   const day=authorityDay();progress.attempts=progress.day===day?(progress.attempts||0)+1:1;progress.day=day;fresh.boosts={};this.save(name,fresh);this.trials().leave(name);
   for(const ws of this.allSockets()){const a=this.readSocket(ws) as Player|null;if(a?.name===name){a.boosts={};delete a.drinking;delete a.leisure;a.skillRuntime={cooldowns:{},effects:{},mode:1,lastAux:0};this.persistAbilities(a);this.writeSocket(ws,a);}}
   return {ok:true,profile:fresh,dungeonState:this.dungeons().state(name)};
  });
  if(action==='saveQuickbar'){
   const slots=data.slots;
   if(!Array.isArray(slots)||slots.length!==6||slots.some(key=>typeof key!=='string'||key.length>100||key!==''&&!/^(potion|supply|bossCard|meal):[a-zA-Z0-9_:-]+$/.test(key)))return fail('快捷栏无效 / Invalid quickbar');
   p.quickbar=[...slots];
   p.quickbarVersion=(p.quickbarVersion||0)+1;
   this.save(name,p);
   return {ok:true,slots:p.quickbar,version:p.quickbarVersion};
  }
  if(action==='savePreferences'){
   const preferences=validateAncientPreferences(data.preferences);if(!preferences)return fail('设置无效 / Invalid preferences');
   p.preferences=preferences;p.preferencesVersion=(p.preferencesVersion||0)+1;this.save(name,p);return {ok:true,preferences,version:p.preferencesVersion};
  }
  if(action==='journeyStatus')return {ok:true,growth:growthOutlook(p),battle:this.battle().read(name),routes:Object.fromEntries(Object.entries(p.advancements||{}).map(([job,value])=>[job,value.route]))};
  if(['usePotion','useBossCard'].includes(action)){const peer=this.connections().find(ws=>(this.readSocket(ws) as Player|null)?.name===name),actor=this.readSocket(peer) as Player|undefined;if(peer&&actor?.amenityPose){this.standAmenity(peer,actor);this.writeSocket(peer,actor)}}
  if(!['profile','leaveWorld'].includes(action)&&this.connections().some(ws=>{const a=this.readSocket(ws) as Player|null;return a?.name===name&&!!a.drinking}))return fail('正在喝药');
  if(action==='puzzleLeaderboard'||action==='puzzleEnter'||action==='puzzleTitle'){
   const now=Date.now();
   if(await this.ctx.storage.getAlarm()===null)await this.ctx.storage.setAlarm(nextIrvineMidnight(now));
   this.settlePuzzleDay(now);
   if(action==='puzzleTitle')return {ok:true,title:readPuzzleTitle(this.ctx.storage.sql,name,now)};
   if(action==='puzzleLeaderboard')return {ok:true,leaderboard:puzzleLeaderboard(this.ctx.storage.sql,data.page,now),title:readPuzzleTitle(this.ctx.storage.sql,name,now)};
  }
  if(action==='equipPuzzleTitle'){
   const now=Date.now(),sql=this.ctx.storage.sql;
   this.settlePuzzleDay(now);
   const title=readPuzzleTitle(sql,name,now);
   if(!title)return fail('称号已过期或尚未获得 / No active puzzle title');
   sql.exec('UPDATE ancient_puzzle_titles SET worn=? WHERE name=? AND expires=?',data.worn===true?1:0,name,title.expires);
   const fresh=this.read(name);
   for(const peer of this.connections()){
    const actor=this.readSocket(peer) as Player|null;
    if(actor?.name===name){const hp=actor.hp;this.syncQuestHealth(actor,fresh);actor.hp=Math.min(hp,actor.hp);this.persistHealth(actor);this.writeSocket(peer,actor);this.send(peer,{type:'profile',profile:fresh});}
   }
   return {ok:true,profile:fresh,title:fresh.puzzleTitle};
  }
  if(['puzzleEnter','puzzleState','puzzleOperate','puzzleClaim','puzzleLeave','puzzleChat'].includes(action)){
   return this.ctx.storage.transactionSync(()=>{
    const sql=this.ctx.storage.sql,now=Date.now(),key='personal-puzzle-v1:'+name;
    sql.exec('CREATE TABLE IF NOT EXISTS ancient_puzzle_presence(name TEXT PRIMARY KEY, seen INTEGER NOT NULL, floor INTEGER NOT NULL, x REAL NOT NULL, z REAL NOT NULL)');
    const row=sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0];
    let state:PuzzleState=row?upgradePuzzleState(JSON.parse(row.data)):newPuzzleState(),notice='';
    if(action==='puzzleLeave'){sql.exec('DELETE FROM ancient_puzzle_presence WHERE name=?',name);return {ok:true};}
    const presence=sql.exec<{seen:number;floor:number;x:number;z:number}>('SELECT seen,floor,x,z FROM ancient_puzzle_presence WHERE name=?',name).toArray()[0];
    if((action==='puzzleOperate'||action==='puzzleChat')&&(!presence||presence.seen<now-15000))return fail('请先进入解谜地图 / Enter the puzzle map first');
    sql.exec('CREATE TABLE IF NOT EXISTS ancient_puzzle_chat(id INTEGER PRIMARY KEY, name TEXT NOT NULL, text TEXT NOT NULL)');
    if(action==='puzzleChat'){
     const result=roomChat(this.ctx,'puzzle:'+name,name,-1,data.text);if(result.error||!result.message)return fail(result.error||'消息无效');
     sql.exec('INSERT INTO ancient_puzzle_chat(name,text) VALUES(?,?)',name,result.message.text);
     sql.exec('DELETE FROM ancient_puzzle_chat WHERE id<=(SELECT MAX(id)-24 FROM ancient_puzzle_chat)');
    }
    if(action==='puzzleState'||action==='puzzleEnter'){
     const refreshed=expireTimedPuzzle(state,now);
     if(refreshed!==state){
      state=refreshed;notice='timedReset';
      sql.exec('UPDATE ancient_abilities SET data=? WHERE name=?',JSON.stringify(state),key);
     }
    }
    let gold=0;
    if(action==='puzzleOperate'){
     if(state.pendingBooksFloor)return fail('请先领取本层的三本技能书 / Claim this floor’s three skill books first');
     const next=puzzleOperate(state,data,now);notice=next.notice;
     if(state!==next.state){
      const before=puzzleView(state),after=puzzleView(next.state);
      const previous=before.complete?0:before.banks.filter(bank=>bank.done).length;
      const completed=next.state.floor!==state.floor?(!before.complete?before.banks.length-previous:0):
       (!after.complete?after.banks.filter(bank=>bank.done).length-previous:0);
      creditPuzzleRooms(sql,name,completed,now);
      for(let i=1;i<=completed;i++)gold+=puzzleRoomGold(state.floor,previous+i);
      if(gold){p.coins+=gold;this.save(name,p);}
      const clearedFloor=state.floor;
      state=next.state;
      if(notice==='clear')state.pendingBooksFloor=clearedFloor;
      sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(state));
     }
    }
    if(action==='puzzleClaim'){
     if(!state.pendingBooksFloor||data.floor!==state.pendingBooksFloor)return fail('没有待领取奖励 / No rewards to claim');
     const error=grantMailRewards(p,[{key:'skill-choice',quantity:3}],data.selection);
     if(error)return fail(error);
     delete state.pendingBooksFloor;
     sql.exec('UPDATE ancient_abilities SET data=? WHERE name=?',JSON.stringify(state),key);
     this.save(name,p);
    }
    const position=data.position as {x?:unknown;z?:unknown}|undefined;
    const valid=action==='puzzleState'&&data.floor===state.floor&&typeof position?.x==='number'&&typeof position.z==='number'&&Number.isFinite(position.x+position.z);
    const x=valid?Math.max(8,Math.min(92,position.x as number)):presence?.floor===state.floor?presence.x:50;
    const z=valid?Math.max(-1200,Math.min(90,position.z as number)):presence?.floor===state.floor?presence.z:80;
    sql.exec('INSERT INTO ancient_puzzle_presence VALUES(?,?,?,?,?) ON CONFLICT(name) DO UPDATE SET seen=excluded.seen,floor=excluded.floor,x=excluded.x,z=excluded.z',name,now,state.floor,x,z);
    sql.exec('DELETE FROM ancient_puzzle_presence WHERE seen<?',now-15000);
    const players=sql.exec<{name:string;x:number;z:number}>('SELECT name,x,z FROM ancient_puzzle_presence WHERE floor=? ORDER BY name LIMIT 40',state.floor).toArray();
    const chat=sql.exec<{id:number;name:string;text:string}>('SELECT id,name,text FROM ancient_puzzle_chat ORDER BY id DESC LIMIT 24').toArray().reverse();
    return {ok:true,puzzle:{...puzzleView(state,now),notice,players,chat,serverTime:now,total:PUZZLE_FLOORS,gold,pendingBooksFloor:state.pendingBooksFloor},...(action==='puzzleClaim'||gold?{profile:p}:{})};
   });
  }
  if(action==='sellSkillBooks')return this.ctx.storage.transactionSync(()=>{const key=String(data.key||''),quantity=Number(data.quantity),id=String(data.requestId||''),signature=JSON.stringify([key,quantity]);if(!/^[a-zA-Z0-9-]{16,80}$/.test(id))return fail('请求无效');this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_book_sales(name TEXT NOT NULL,id TEXT NOT NULL,signature TEXT NOT NULL,PRIMARY KEY(name,id))');const receipt=this.ctx.storage.sql.exec<{signature:string}>('SELECT signature FROM ancient_book_sales WHERE name=? AND id=?',name,id).toArray()[0];if(receipt)return receipt.signature===signature?{ok:true,profile:p}:fail('请求内容已更改');const error=sellSkillBooks(p,key,quantity,this.trades().reservedItem(name,key,'material'));if(error)return fail(error);this.save(name,p);this.ctx.storage.sql.exec('INSERT INTO ancient_book_sales VALUES(?,?,?)',name,id,signature);return {ok:true,profile:p};});
  if(action==='dailyShopList'||action==='dailyShopBuy')return this.ctx.storage.transactionSync(()=>{const key='dailyShop:'+name,row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0];let state:DailyShop=row?JSON.parse(row.data):makeDailyShop();if(state.day!==ancientShopDay())state=makeDailyShop();if(action==='dailyShopBuy'){const error=dailyShopBuy(p,state,data);if(error)return fail(error);}this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(state));this.save(name,p);return {ok:true,profile:p,dailyShop:{day:state.day,offers:state.offers.filter(o=>o.kind!=='book'||hasSkillBook(o.key.slice(10))).map(({requestId,...o})=>o)}};});
  if(action==='marketRoughProbe'){const result=this.market().probe(name,data);return result.error?fail(result.error):{ok:true,probe:result.probe};}
  if(action==='marketRoughInventory')return {ok:true,stones:stoneworkView(this.stones(name)).filter(s=>!s.cut&&!s.window)};
  if(['roughShopList','roughShopRefresh','roughShopBuy','roughShopProbe'].includes(action))return this.ctx.storage.transactionSync(()=>{const state=this.stones(name),r=roughShopCommand(p,state,action,data);if(r.error)return fail(r.error);if(action==='roughShopProbe')return {ok:true,...r};this.saveStones(name,state);this.save(name,p);return {ok:true,profile:p,offers:roughShopView(state)};});
  if(['marketList','marketInspect','marketSell','marketBuy','marketCancel'].includes(action)){
   const market=this.market(),result=this.ctx.storage.transactionSync(()=>market.command(name,action,data));if(result.error)return fail(result.error);
   for(const n of result.changed||[]){this.cancelJadeDisplay(n);if(n!==name)for(const ws of this.connections())if((this.readSocket(ws) as Player)?.name===n){this.send(ws,{type:'profile',profile:this.read(n)});this.send(ws,{type:'marketChanged'});}}
   return {ok:true,profile:this.read(name),marketState:market.state(name,action==='marketSell'?{...data,own:true,kind:'',page:0}:data),marketItem:result.selected?market.inspect(result.selected):null};
  }
  if(['stoneDiscard','stoneList','stoneProbe','stoneTake','stoneLight','stoneWindow','stoneCut','stoneRecut','stonePose','stoneSell','stoneCraft','stoneProductSell','stoneCollect','stoneCollectAll','stoneString','stoneStringAll'].includes(action))return this.ctx.storage.transactionSync(()=>{const key='stonework:'+name,row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0],state:StoneworkState=row?JSON.parse(row.data):{stones:[],receipts:[]};const migrated=action!=='stoneProbe'&&updateStoneworkAssays(state),result=stoneworkCommand(p,state,action,data);if(result.error)return fail(result.error);if(action==='stoneProbe')return {ok:true,probe:result.probe};if(action!=='stoneList'||migrated){this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(state));this.save(name,p);}return {ok:true,profile:p,stones:stoneworkView(state),collection:state.collection||{},selected:result.selected};});
  if(action==='collectionShow'){
   const item=p.collections?.find(i=>i.id===data.id),peer=this.connections().find(ws=>(this.readSocket(ws) as Player)?.name===name),a=this.readSocket(peer) as Player|undefined;
   if(!item)return fail('Collection item not found');if(!a||a.hp<=0)return fail('Show collections while alive in a map');
   if(activeSkill(a,'transform')||activeBossForm(a,Date.now())||(a.skillRuntime?.mode||1)!==1)return fail('End transformation before showing a collection');
   const now=Date.now();if(now-(a.jadeShowAt||0)<2000)return fail('Please wait before showing another item');
   a.jadeShowAt=now;a.jadeDisplay={until:now+6000,id:item.id};delete a.leisure;this.writeSocket(peer!,a);
   const display={type:'jadeDisplay',name,until:a.jadeDisplay.until,item:structuredClone(item)};for(const ws of this.connections())if((this.readSocket(ws) as Player)?.map===a.map)this.send(ws,display);
   return {ok:true,profile:p,display};
  }
  if(action==='collectionFuse'){
   const result:JadeFusionResult=this.ctx.storage.transactionSync(()=>{
    const id=String(data.requestId||''),signature=JSON.stringify([data.id,Array.isArray(data.ids)?[...data.ids].sort():data.ids]);
    if(!/^[a-zA-Z0-9-]{16,80}$/.test(id))return {error:'Invalid fusion request'};
    this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS ancient_jade_fusions(name TEXT NOT NULL,id TEXT NOT NULL,signature TEXT NOT NULL,result TEXT NOT NULL,PRIMARY KEY(name,id))');
    const receipt=this.ctx.storage.sql.exec<{signature:string;result:string}>('SELECT signature,result FROM ancient_jade_fusions WHERE name=? AND id=?',name,id).toArray()[0];
    if(receipt)return receipt.signature===signature?JSON.parse(receipt.result) as JadeFusionResult:{error:'Fusion request has changed'};
    const reserved=this.trades().reservedCollections(name),r=fuseJade(p,data,id=>reserved.has(id));if(r.error)return r;
    this.save(name,p);this.ctx.storage.sql.exec('INSERT INTO ancient_jade_fusions VALUES(?,?,?,?)',name,id,signature,JSON.stringify(r));return r;
   });
   if(result.error)return fail(result.error);this.cancelJadeDisplay(name);this.syncJadeWear(name,p);return {ok:true,profile:p,...result};
  }
  if(action==='collectionEquip'||action==='collectionUnequip'||action==='collectionList'||action==='collectionSell'||action==='collectionString'||action==='collectionAutoString'){
   const result=this.ctx.storage.transactionSync(()=>{let reserved:Set<string>|undefined;const result=collectionCommand(p,action,data,id=>(reserved??=this.trades().reservedCollections(name)).has(id));if(!result.error&&action!=='collectionList')this.save(name,p);return result;});
   if(result.error)return fail(result.error);if(action!=='collectionList')this.cancelJadeDisplay(name);if(action==='collectionEquip'||action==='collectionUnequip')this.syncJadeWear(name,p);return {ok:true,profile:p,...result};
  }
  if(action==='communityAmenity'||action==='communityMeal'){try{return this.amenityCommand(name,data,action==='communityMeal')}catch(e){return fail((e as Error).message)}}
  if(action.startsWith('workshop')){const workshop=new AncientWorkshop(this.ctx.storage.sql);if(action==='workshopList')return {ok:true,items:workshop.list(String(data.kind||''),String(data.query||''))};if(action==='workshopGet')return {ok:true,data:workshop.get(String(data.id||''))};if(action==='workshopSave')return {ok:true,id:workshop.save(name,String(data.title||''),String(data.kind||''),data.data)};if(action==='workshopDelete'){workshop.remove(name,String(data.id||''));return {ok:true}}}
  if(action==='communityBag'||action==='communityNPC'){try{const peer=this.connections().find(ws=>(this.readSocket(ws) as Player)?.name===name),a=this.readSocket(peer) as Player|undefined,id=communityId(a?.map);if(!a||!id||a.hp<=0)return fail('Enter a community map first');const def=this.community().load(id);if(!def)return fail('Map not published');if(action==='communityBag'){this.ctx.storage.transactionSync(()=>this.amenities().settle(id,name));return {ok:true,bag:this.mapRuntime().bag(def,name)}}const result=this.ctx.storage.transactionSync(()=>this.mapRuntime().npc(def,a,data));if(data.reply===true&&peer){this.scriptEvent(peer,a,'npc',String(data.npc));this.writeSocket(peer,a)}return {ok:true,...result,bag:this.mapRuntime().bag(def,name)}}catch(e){return fail((e as Error).message)}}
  if(action==='communityInteract'){const peer=this.connections().find(ws=>(this.readSocket(ws) as Player)?.name===name),actor=this.readSocket(peer) as Player|undefined,id=communityId(actor?.map);if(!actor||actor.hp<=0||!id)return fail('Enter a community map first');const def=this.community().load(id),object=def?.objects.find(o=>o.id===data.object&&o.model==='mirror');if(!object||object.scriptHidden||Math.hypot(object.x-actor.x,object.z-actor.z)>4)return fail('Move closer to the mirror');const key='communityMirrors:'+id,row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0],angles:Record<string,number>=row?JSON.parse(row.data):{};const clock='mirror:'+name,now=Date.now();if(now-(this.scriptClocks.get(clock)||0)<220)return fail('请稍候 / Please wait');if(!communityClear(actor.map!,actor.x,actor.y-.1,actor.z,object.x,object.y+object.h*.5,object.z,[object.id]))return fail('请走到镜子前 / Move in front of the mirror');this.scriptClocks.set(clock,now);angles[object.id]=((angles[object.id]||0)+1)%8;this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(angles));this.syncCommunityOptics(actor.map!,true);return {ok:true,profile:p};}
  if(action==='dailyLeaderboard'){if(await this.ctx.storage.getAlarm()===null)await this.ctx.storage.setAlarm(nextIrvineMidnight(Date.now()));return {ok:true,profile:p,leaderboard:this.ctx.storage.transactionSync(()=>{flushPlaySessions(this.ctx.storage.sql);return this.community().daily(data.page)})};}
  if(action==='communityCodeLogs'){try{const id=Number(data.id),role=this.community().role(name,id);if(!role||data.clear===true&&role==='view')return fail('Map permission denied');const preview=this.ctx.storage.sql.exec<{id:number;data:string}>('SELECT id,data FROM community_previews WHERE name=?',name).toArray()[0],previewId=preview&&JSON.parse(preview.data).sourceMap===id?preview.id:0;return {ok:true,logs:[...this.mapRuntime().logs(id,data.clear===true),...(previewId?this.mapRuntime().logs(previewId,data.clear===true):[])].sort((a:any,b:any)=>b.at-a.at).slice(0,100)}}catch(e){return fail((e as Error).message)}}
  if(action==='communityEditorSync'){try{return {ok:true,...this.ctx.storage.transactionSync(()=>this.community().editorSync(name,Number(data.id),Number(data.revision),data.position,data.leave===true))}}catch(e){return fail(e instanceof Error?e.message:'Map permission denied')}}
  if(action==='communityShare'&&data.role!=='remove'){const target=String(data.target||'').trim().toLowerCase();if(!/^[-_\p{L}\p{N}]{2,14}$/u.test(target))return fail('Invalid account name');if(!await this.env.PLAYER_ACCOUNTS.getByName('account:'+target).exists())return fail('Account not found')}
  if(action.startsWith('community')){try{return this.ctx.storage.transactionSync(()=>{const store=this.community();store.settle();const mapWallet=store.wallet(name);let receivedMaps=false;for(const tier of [1,2,3] as const){const count=p.materials['blank-map:'+tier]||0;if(count>0){if(tier===1)mapWallet.blank+=count;else if(tier===2)mapWallet.blank2=(mapWallet.blank2||0)+count;else mapWallet.blank3=(mapWallet.blank3||0)+count;delete p.materials['blank-map:'+tier];receivedMaps=true}}if(receivedMaps){store.saveWallet(name,mapWallet);this.save(name,p)}this.ctx.waitUntil(this.ctx.storage.getAlarm().then(alarm=>{if(alarm===null)return this.ctx.storage.setAlarm(nextIrvineMidnight(Date.now()))}));const id=Number(data.id),revision=Number(data.revision);let result:Record<string,unknown>={};
   if(action==='communityFavorite')result={favorite:store.favorite(name,id)};else if(action==='communityReport'){store.report(name,id,String(data.reason||''));result={received:true}}else if(action==='communityHistory')result={history:store.history(name,id,Number(data.revision)||0)};else if(action==='communityAccess')result=store.access(name,id);
   else if(action==='communityShare')result=store.share(name,id,String(data.target||''),String(data.role||''));
   else if(action==='communityModelList')result={models:store.models(name)};
   else if(action==='communityModelGet')result={model:store.model(name,String(data.modelId||''),Number(data.mapId))};
   else if(action==='communityModelSave')result={model:store.saveModel(name,Number(data.mapId),data.modelName,data.parts)};
   else if(action==='communityModelDelete'){store.deleteModel(name,String(data.modelId||''));result={models:store.models(name)};}
   else if(action==='communityList')result={...store.list(name,data.mine===true,Number(data.page)||1,String(data.code||'').slice(0,40)),wallet:store.wallet(name)};
   else if(action==='communityGet'){const map=store.load(id);if(!map||!store.canPlay(name,id))throw Error('Map not published');result={map};}
   else if(action==='communityCreate')result={map:store.create(name,Number(data.tier||1) as 1|2|3,data.setup)};
   else if(action==='communitySave')result=data.base?store.saveMerged(name,id,data.map,revision,data.base,(kind,boss)=>['grox','hunter',...Object.keys(ANCIENT_KINDS),'chief','lord'].includes(kind)&&isAncientBoss(kind)===boss):{map:store.save(name,id,data.map,revision,(kind,boss)=>['grox','hunter',...Object.keys(ANCIENT_KINDS),'chief','lord'].includes(kind)&&isAncientBoss(kind)===boss)};
   else if(action==='communityPreview'){this.mapRuntime();const map=store.preview(name,id,p);this.ctx.storage.sql.exec('DELETE FROM ancient_world WHERE id IN (?,?)',cityWorldId('community:'+map.id),cityWorldId('community:'+map.id)+1);for(const table of ['community_script_shared','community_player_items'])this.ctx.storage.sql.exec('DELETE FROM '+table+' WHERE map=?',map.id);this.ctx.storage.sql.exec('DELETE FROM ancient_positions WHERE map=?','community:'+map.id);if(this.ctx.storage.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='community_mob_cooldowns'").toArray().length)this.ctx.storage.sql.exec('DELETE FROM community_mob_cooldowns WHERE map=?','community:'+map.id);result={map};}
   else if(action==='communitySubmit')store.submit(name,id,revision);
   else if(action==='communityUnpublish')store.unpublish(name,id);
   else if(action==='communityWithdraw')store.withdraw(name,id);
   else if(action==='communityUpgrade')store.upgrade(name,id,Number(data.tier) as 2|3);
   else if(action==='communityRedrawBuy')result={boundaryRedrawFree:true};
   else if(action==='communityVote')result={rating:store.vote(name,id,data.positive===true,String(data.device||''))};
   else throw Error('Unknown community action');return {ok:true,profile:p,wallet:store.wallet(name),...result};
  });}catch(e){return fail(e instanceof Error?e.message:'Map operation failed')}}
  if(action==='levelLeaderboard')return {ok:true,profile:p,leaderboard:ancientLevelLeaderboard(this.ctx.storage.sql,data.page)};
  if(action==='researchList'||action==='researchClaim'){
   if(action==='researchClaim'){const error=this.ctx.storage.transactionSync(()=>{const reward=this.research().claim(name,String(data.kind||''));if(!reward)return 'No research reward available.';p.coins=Math.round((p.coins+reward.coins)*100)/100;p.materials.core=(p.materials.core||0)+reward.cores;this.save(name,p);return null;});if(error)return fail(error);}
   return {ok:true,profile:p,research:this.research().list(name)};
  }
  if(['trialState','trialStart','trialInput','trialLeave','trialEquip'].includes(action)){
   return this.ctx.storage.transactionSync(()=>{const store=this.trials();let effects:unknown[]=[];let error:string|null|undefined;
    if(action==='trialStart'){error=store.start(name,p,String(data.tier||''),Date.now(),true);if(!error)this.dungeons().reset(name);}
    if(action==='trialInput'){const result=store.input(name,data);error=result.error;effects=result.effects||[];}
    if(action==='trialLeave')store.leave(name);
    if(action==='trialEquip'){const badge=String(data.badge||''),[job,tier]=badge.split(':');if(badge&&!store.mastery(name).some(m=>m.job===job&&m.tier===tier&&badge===job+':'+tier))return fail('Complete this trial to unlock its badge.');p.trialBadge=badge;}
    if(error&&action!=='trialInput')return fail(error);const state=store.state(name);store.settle(name,p);this.save(name,p);const current=store.read(name);return {ok:true,profile:p,trialState:{...state,run:current?store.view(current):null,effects:[...effects,...state.effects],error}};
   });
  }
  if(this.testAccount(name)&&action==='profile'&&!this.previewId(name)){
   const marker=name==='admintest'?'adminProfessionRestoreV2':`adminProfessionRestoreV2:${name}`;
   this.ctx.storage.transactionSync(()=>{
    const sql=this.ctx.storage.sql;
    if(sql.exec('SELECT name FROM ancient_abilities WHERE name=?',marker).toArray().length)return;
    const backup=JSON.stringify(p);restoreTestProfessions(name,p,this.sandbox());
    this.save(name,p);
    sql.exec('INSERT INTO ancient_abilities VALUES(?,?)',marker,backup);
   });
  }
  if(this.testAccount(name)&&action==='profile'&&!this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',name==='admintest'?'adminBossCards20261015':`adminBossCards20261015:${name}`).toArray()[0]){
   this.ctx.storage.transactionSync(()=>{supplyTestBossCards(name,p,this.sandbox());this.save(name,p);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?)',name==='admintest'?'adminBossCards20261015':`adminBossCards20261015:${name}`,'1')});
  }
  // Owner-requested test-account preview, once only; never applies to other saves.
  if(name==='admintest'&&action==='profile'&&!this.offlinePreview&&!this.previewId(name)){
   this.ctx.storage.transactionSync(()=>{
    const sql=this.ctx.storage.sql,marker='adminTerminusPreview20261129V2';
    if(sql.exec('SELECT name FROM ancient_abilities WHERE name=?',marker).toArray().length)return;
    const backup=JSON.stringify(p),q=questState(p),entry=MAIN_QUESTS.findIndex(q=>q.id==='terminus-enter');
    if(entry<0)throw Error('Terminus entry quest missing');
    if(q.step<entry){q.step=entry;q.count=0;}
    if(p.level<300){const progress=Math.max(0,Math.min(1,p.xp/growthXPNeeded(p.level)));p.level=300;p.xp=Math.floor(growthXPNeeded(300)*progress);}
    (p.terminus??={}).unlocked=true;this.save(name,p);
    sql.exec('INSERT INTO ancient_abilities VALUES(?,?)',marker,JSON.stringify({profile:JSON.parse(backup),at:Date.now()}));
   });
  }
  if(action==='mailRead')return await this.env.ACCOUNT_SESSIONS.getByName('global-v1').officialMailRead(name,String(data.id||''));
  if(action==='mailList'||action==='mailClaim'){
   const messages=await this.env.ACCOUNT_SESSIONS.getByName('global-v1').officialInbox(name),sql=this.ctx.storage.sql;
   sql.exec('CREATE TABLE IF NOT EXISTS ancient_mail_claims(name TEXT NOT NULL,id TEXT NOT NULL,claimedAt INTEGER NOT NULL,PRIMARY KEY(name,id))');
   if(action==='mailClaim'){
    const mail=messages.find(m=>m.id===data.id),rewards=mail&&cleanMailRewards(mail.rewards);
    if(!mail||!rewards?.length)return fail('Mail not found');
    const error=this.ctx.storage.transactionSync(()=>{if(sql.exec('SELECT id FROM ancient_mail_claims WHERE name=? AND id=?',name,mail.id).toArray().length)return 'This mail has already been claimed.';const fresh=this.read(name),issue=grantMailRewards(fresh,rewards,data.selection);if(issue)return issue;this.save(name,fresh);sql.exec('INSERT INTO ancient_mail_claims VALUES(?,?,?)',name,mail.id,Date.now());return null});if(error)return fail(error);
    const fresh=this.read(name);for(const ws of this.allSockets()){const player=this.readSocket(ws) as Player|null;if(player?.name===name){this.syncQuestHealth(player,fresh);this.persistHealth(player);this.writeSocket(ws,player)}}
   }
   const claims=new Map(sql.exec<{id:string;claimedAt:number}>('SELECT id,claimedAt FROM ancient_mail_claims WHERE name=?',name).toArray().map(r=>[r.id,r.claimedAt]));
   return {ok:true,profile:this.read(name),mailState:{messages:messages.map(m=>({...m,claimedAt:claims.get(m.id)||0})),profession:p.profession||'',choices:[],bookChoices:mailBookChoices()}};
  }
  if(action.startsWith('friend')){
   const target=String(data.target||'').trim().toLowerCase();
   if(action==='friendAdd'&&(!/^[-_\p{L}\p{N}]{2,14}$/u.test(target)||!await this.env.PLAYER_ACCOUNTS.getByName('account:'+target).exists()))return fail('Account not found');
   const friends=this.friends(),sender=action==='friendInviteRespond'?this.ctx.storage.sql.exec<{sender:string}>('SELECT sender FROM ancient_friend_invites WHERE id=? AND target=?',String(data.id||''),name).toArray()[0]?.sender:undefined;
   const result=this.ctx.storage.transactionSync(()=>friends.command(name,action,data));if(result.error)return fail(result.error);
   const affected=new Set([name,target,sender]);
   if(action!=='friendState'&&action!=='friendMessages'&&action!=='friendRead')for(const ws of this.connections())if(affected.has((this.readSocket(ws) as Player).name))this.send(ws,{type:'friendChanged'});
   return {ok:true,...result,friendState:this.friends().state(name)};
  }
  if(action==='leaveWorld'){if(typeof data.connectionId!=='string'||!data.connectionId)return fail('连接标识无效');await this.disconnect(name,data.connectionId);return {ok:true,profile:p}}
  if(action==='onlinePlayers'){const peers=this.allSockets().map(ws=>this.readSocket(ws) as Player|null).filter((a):a is Player=>!!a&&Date.now()-a.seen<=15000),self=peers.find(a=>a.name===name);return {ok:true,profile:p,players:self?peers.filter(a=>(a.map||'tribe')===(self.map||'tribe')).map(a=>({name:a.name,level:this.read(a.name).level})).sort((a,b)=>b.level-a.level||a.name.localeCompare(b.name)):[]};}
  if(action==='ascensionStart'||action==='ascensionFinalStart'){
   const final=action==='ascensionFinalStart';let error:string|null=null;
   this.ctx.storage.transactionSync(()=>{const fresh=this.read(name),existing=this.dungeons().get(name);if(existing?.status==='active'&&existing.ascensionJob===fresh.profession&&existing.tier===(final?'ascensionFinal':'ascensionTrial'))return;error=ascensionStartError(fresh,final);if(error)return;error=this.dungeons().createAscension(name,fresh.profession!,final);if(error)return;this.trials().leave(name);if(!final)consumeAscensionAttempt(fresh);this.save(name,fresh)});
   if(error)return fail(error);return {ok:true,profile:this.read(name),dungeonState:this.dungeons().state(name)};
  }
  if(action==='huntCreate'){
   this.parties().touch(name);const members=huntDefinition(data.hunt)?.kind==='nemesis'?[name]:(this.parties().get(name)?.members||[name]);
   if(members.some(n=>{const t=this.trials().read(n);return t?.status==='active'&&t.ends>Date.now()}))return fail('Finish or leave the profession trial first.');
   const error=this.ctx.storage.transactionSync(()=>this.dungeons().createHunt(name,data));if(error)return fail(error);
   for(const ws of this.allSockets())if(members.includes((this.readSocket(ws) as Player|null)?.name||''))this.send(ws,{type:'dungeonChanged'});
   return {ok:true,profile:this.read(name),dungeonState:this.dungeons().state(name)};
  }
  if(action==='relicCraft'||action==='relicEquip'){
   const error=this.ctx.storage.transactionSync(()=>{const fresh=this.read(name),id=String(data.relic||'');
    if(action==='relicCraft'){if(!RELICS.some(r=>r.id===id))return 'Unknown relic.';if(fresh.relics?.includes(id))return 'Relic already owned.';if((fresh.materials.huntToken||0)<RELIC_COST)return 'Not enough Hunt Seals.';fresh.materials.huntToken-=RELIC_COST;(fresh.relics??=[]).push(id);}
    else{const run=this.dungeons().get(name);if(run&&['active','preparing'].includes(run.status))return 'Change relics after leaving the challenge.';if(id&&(!fresh.relics?.includes(id)||id!==fresh.profession))return 'This relic belongs to another profession or is not owned.';if((fresh.relicChangedAt||0)+10000>Date.now())return 'Wait 10 seconds before changing relics again.';fresh.relic=id;fresh.relicChangedAt=Date.now();}
    this.save(name,fresh);return null;});if(error)return fail(error);
   for(const ws of this.allSockets())if((this.readSocket(ws) as Player|null)?.name===name){const a=this.readSocket(ws) as Player;if(a.skillRuntime)delete a.skillRuntime.relic;this.writeSocket(ws,a);this.persistAbilities(a);this.send(ws,{type:'profile',profile:this.read(name)});}
   return {ok:true,profile:this.read(name)};
  }
  if(action==='towerStart'){const error=this.ctx.storage.transactionSync(()=>{const error=this.dungeons().createTower(name);if(!error)this.trials().leave(name);return error;});if(error)return fail(error);return {ok:true,profile:this.read(name),dungeonState:this.dungeons().state(name)}}
  if(action==='towerClaimBooks')return this.ctx.storage.transactionSync(()=>{const fresh=this.read(name),n=fresh.tower?.books||0;if(!n)return fail('No selectable skill book available');fresh.materials[SKILL_CHOICE_KEY]=(fresh.materials[SKILL_CHOICE_KEY]||0)+n;fresh.tower!.books=0;this.save(name,fresh);return {ok:true,profile:fresh}});
  if(action==='towerBook')return this.ctx.storage.transactionSync(()=>{const fresh=this.read(name),id=String(data.id||'');if(!fresh.tower||fresh.tower.books<1||!hasSkillBook(id))return fail('No selectable skill book available');fresh.tower.books--;const key='skillbook:'+id;fresh.materials[key]=(fresh.materials[key]||0)+1;this.save(name,fresh);return {ok:true,profile:fresh}});
  if(action.startsWith('dungeon')){this.parties().touch(name);const error=this.ctx.storage.transactionSync(()=>this.dungeons().command(name,action,data));if(error)return fail(error);if(action!=='dungeonState')for(const ws of this.allSockets())this.send(ws,{type:'dungeonChanged'});return {ok:true,profile:p,dungeonState:this.dungeons().state(name)}}
  if(action.startsWith('trade')){this.parties().touch(name);const trade=this.trades();const error=this.ctx.storage.transactionSync(()=>trade.command(name,action,data));if(error)return fail(error);if(action==='tradeConfirm')for(const peer of this.connections()){const a=this.readSocket(peer) as Player;if(a.jadeDisplay&&!this.read(a.name).collections?.some(i=>i.id===a.jadeDisplay!.id))this.cancelJadeDisplay(a.name);}if(action!=='tradeState')for(const peer of this.allSockets()){const player=this.readSocket(peer) as Player|null;if(player)this.send(peer,{type:'tradeChanged'})}return {ok:true,profile:this.read(name),tradeState:trade.state(name)}}
  if(action.startsWith('party')){const parties=this.parties(),error=parties.command(name,action,data);if(error)return fail(error);if(action!=='partyState')for(const ws of this.allSockets())this.send(ws,{type:'partyChanged'});return {ok:true,profile:p,partyState:parties.state(name)}}
  if(action==='chooseBranch'){const error=this.ctx.storage.transactionSync(()=>{const fresh=this.read(name),error=chooseBranch(fresh,String(data.job||''),String(data.id||''));if(error)return error;this.save(name,fresh);return null;});if(error)return fail(error);Object.assign(p,this.read(name));}
  else if(action==='testPlayerLevel'){const error=setTestPlayerLevel(name,p,data.level,this.sandbox());if(error)return fail(error);this.save(name,p);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',name,JSON.stringify({cooldowns:{},effects:{},mode:1,lastAux:0}));}
  else if(action==='testFlight'){
   if(!this.testAccount(name))return fail('AdminTest only');if(typeof data.enabled!=='boolean')return fail('Invalid flight state');
   const ws=this.connections().find(peer=>this.readSocket(peer)?.name===name),a=this.readSocket(ws);
   if(!ws||!a){if(data.enabled)return fail('Enter a map while alive to use test flight');p.testFlight=false;this.save(name,p);return {ok:true,profile:p};}if(a.hp<=0||a.forcedMotion||a.drinking)return fail('Enter a map while alive to use test flight');
   const map=a.map||'tribe',floor=ancientMapHeight(map,a.x,a.z,a.y-1.7)+1.7;
   p.testFlight=data.enabled;this.save(name,p);a.testFlight=data.enabled;a.y=data.enabled?Math.max(a.y,Math.min(floor+8,map==='city'?cityCeiling(a.x,a.z,a.y-1.7)-.2:communityId(map)?communityCeiling(map,a.x,a.z,a.y)-.08:500)):floor;
   a.moveCredit=2;a.lastMove=Date.now();delete a.movementStall;this.persistPosition(a);this.writeSocket(ws,a);
   const flight={type:'testFlightState',id:crypto.randomUUID(),connectionId:a.connectionId,enabled:a.testFlight,x:a.x,y:a.y,z:a.z};this.send(ws,flight);return {ok:true,profile:p,testFlight:flight};
  }
  else if(action==='testHoly'){const error=setTestHoly(name,p,data.holy,this.sandbox());if(error)return fail(error);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',name,JSON.stringify({cooldowns:{},effects:{},mode:1,lastAux:0}));}
  else if(action==='testProfessions'){if(!restoreTestProfessions(name,p,this.sandbox()))return fail('AdminTest only');}
  else if(action==='testBossCards'){const error=supplyTestBossCards(name,p,this.sandbox());if(error)return fail(error);this.save(name,p)}
  else if(action==='testSkillLevels'){const error=setTestSkillLevels(name,p,data.levels,this.sandbox());if(error)return fail(error);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',name,JSON.stringify({cooldowns:{},effects:{},mode:1,lastAux:0}));}
  else if(action==='artifactTrail'){
   const id=String(data.id||'') as ArtifactId;
   if(!Object.hasOwn(ARTIFACTS,id)||!artifactClueFound(p,id))return fail('Artifact clue not discovered.');
   const clue={id,map:ARTIFACT_ROUTES[id].clue,...ARTIFACT_CLUES[id]};
   if(data.check!==true)return {ok:true,artifactTrail:null,artifactClue:clue};
   if(data.fragment){const actor=this.connections().map(ws=>this.readSocket(ws) as Player|null).find(a=>a?.name===name&&a.hp>0&&Date.now()-a.seen<=15000),presence=actor&&artifactPresence(this.ctx.storage.sql,p,actor);if(presence?.id!==id||presence.fragment!==data.fragment||presence.band!==4)return fail('碎片不在交互范围 / Fragment is not within reach');const record=p.artifacts?.[id];if(!record||record.stage<1||record.stage>=4)return fail('Invalid artifact stage');(record.fragments??={})[presence.fragment]=true;this.save(name,p);return {ok:true,profile:p,discovered:true};}
   const record=p.artifacts?.[id];if((record?.trail||0)>=ARTIFACT_TRACE_COUNT)return {ok:true,profile:p,artifactTrail:null,discovered:true};
   const actor=this.connections().map(ws=>this.readSocket(ws) as Player|null).find(a=>a?.name===name&&a.map===clue.map&&a.hp>0&&Date.now()-a.seen<=15000),presence=actor&&artifactPresence(this.ctx.storage.sql,p,actor);
   if(!actor||presence?.id!==id||presence.band!==4)return fail('附近没有可交互的遗物 / No relic is within reach');
   const found=((p.artifacts??={})[id]??={stage:0,marks:{}});found.trail=ARTIFACT_TRACE_COUNT;this.save(name,p);
   return {ok:true,profile:p,artifactTrail:null,discovered:true};
  }
  else if(action==='artifactAttune'){
   const run=this.dungeons().get(name),element=String(data.element||'');
   if(!run?.artifact||run.artifact.id!=='elements'||run.status!=='active'||run.leader!==name||!ARTIFACT_ELEMENTS.includes(element as typeof ARTIFACT_ELEMENTS[number]))return fail('Invalid elemental attunement');
   run.artifact.attunement=element;this.dungeons().save(run);return {ok:true,dungeonState:this.dungeons().state(name)};
  }
  else if(action==='equipArtifact'||action==='startArtifactTrial'){
   const id=String(data.id||'') as ArtifactId;
   if(action==='startArtifactTrial'){
    if(!canStartArtifactTrial(p,id))return fail('Artifact requirements not met.');
    if(ARTIFACTS[id].job&&p.profession!==ARTIFACTS[id].job)return fail('请装备对应的融合职业 / Equip the matching fusion profession');
    const error=this.ctx.storage.transactionSync(()=>{const error=this.dungeons().createArtifactTrial(name,id,p.artifacts?.[id]?.stage||0,ARTIFACTS[id].level,ARTIFACT_ROUTES[id].minutes);if(!error)this.trials().leave(name);return error;});
    if(error)return fail(error);
    return {ok:true,profile:p,dungeonState:this.dungeons().state(name)};
   }
   else if(!id)delete p.artifactEquipped;
   else {if(!p.artifacts?.[id]?.stage)return fail('Artifact not owned.');p.artifactEquipped=id;}
   if(action==='equipArtifact'&&id)for(const peer of this.allSockets()){
    const actor=this.readSocket(peer) as Player|null;
    if(actor?.name===name){this.artifactFx(actor,id);break;}
   }
   this.save(name,p);
  }
  else if(action==='chooseProfession'||action==='fuseProfession'){const trial=this.dungeons().get(name);if(trial?.ascensionJob&&trial.status==='active')return fail('Finish or abandon your ascension trial before changing profession.');const job=String(data.job||'');if(!Object.hasOwn(PROFESSIONS,job))return fail('职业不存在');const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',name).toArray()[0];const state=row?JSON.parse(row.data) as SkillRuntime:null;if(state&&(activeBossForm({skillRuntime:state})||state.summon&&state.summon.until>Date.now()||Object.values(state.effects).some(e=>e.until>Date.now())))return fail('技能效果结束后才能切换职业');const error=action==='fuseProfession'?fuseAncientProfession(p,job):chooseAncientProfession(p,job);if(error)return fail(error);this.save(name,p)}
  else if(action==='craftLeisure'){const error=leisureRecipe(p,String(data.id||''));if(error)return fail(error);this.save(name,p)}
  else if(action==='sellLeisure'){const error=sellLeisure(p,String(data.key||''),Number(data.quantity));if(error)return fail(error);this.save(name,p)}
  else if(action==='useLeisureFood'){
   const trial=this.dungeons().get(name);
   if(trial?.status==='active'&&trial.artifact?.id==='abyss')return fail('Food healing is disabled during the Abyssal trial.');
const key=String(data.key||'meal:grilled'),food=Object.hasOwn(LEISURE_FOODS,key)?LEISURE_FOODS[key]:undefined;if(!food)return fail('Not enough food');const ws=this.connections().find(ws=>(this.readSocket(ws) as Player).name===name),a=this.readSocket(ws) as Player|null;if(!ws||!a||a.hp<=0)return fail('Use food while alive');if((p.leisureFoodAt||0)>Date.now())return fail('Food is cooling down');if((p.materials[key]||0)<1)return fail('Not enough food');if(a.hp>=(a.maxHp||100))return fail('Health is already full');p.materials[key]--;p.leisureFoodAt=Date.now()+60000;const amount=Math.min((a.maxHp||100)-a.hp,Math.max(1,Math.floor((a.maxHp||100)*food.healPercent/100)));a.hp+=amount;this.save(name,p);this.persistHealth(a);this.writeSocket(ws,a);this.send(ws,{type:'healed',hp:a.hp,maxHp:a.maxHp,amount})}
  else if(action==='buySupply'){const error=buyAncientSupply(p,String(data.id||''),Number(data.quantity??1));if(error)return fail(error);this.save(name,p)}
  else if(action==='useSkillChoices'){const error=useSkillChoices(p,data.selection);if(error)return fail(error);this.save(name,p);}
  else if(action==='useSupply'){
   const id=String(data.id||''),quantity=Number(data.quantity??1);
   if(!Number.isSafeInteger(quantity)||quantity<1||quantity>999)return fail('使用数量无效 / Invalid quantity');
   if(quantity>1&&(!Object.hasOwn(ANCIENT_SUPPLIES,id)||ANCIENT_SUPPLIES[id].kind!=='book'))return fail('只能批量使用技能书 / Only skill books can be used in bulk');
   if((p.materials['supply:'+id]||0)<quantity)return fail('物品不足 / Not enough items');
   for(let i=0;i<quantity;i++){const error=useAncientSupply(p,id);if(error)return fail(error);}
   this.save(name,p);
  }
  else if(action==='drawSkinFragments'||action==='unlockSkin'){
   return this.ctx.storage.transactionSync(()=>{
    const fresh=this.read(name);
    if(action==='drawSkinFragments'){
     const result=drawAncientSkinFragments(fresh);
     if(result.error)return fail(result.error);
     this.save(name,fresh);
     return {ok:true,profile:fresh,fragments:result.fragments};
    }
    const error=unlockAncientSkin(fresh,String(data.id||''));
    if(error)return fail(error);
    this.save(name,fresh);
    return {ok:true,profile:fresh};
   });
  }
  else if(action==='equipSkin'){
   const id=String(data.id||'');
   if(ancientSkinProfession(id)&&ancientSkinProfession(id)!==p.profession)return fail('职业不匹配 / Wrong profession');
   if(!ownedAncientSkins(p).includes(id))return fail('尚未获得该皮肤 / Skin not owned');
   (p.ancientSkinByJob??={})[p.profession||'adventurer']=id;
  }
  else if(action==='equipGear'){const error=equipAncientGear(p,String(data.slot||''),String(data.id||''));if(error)return fail(error);this.save(name,p)}
  else if(action==='craftPurification'){if(!p.purificationUnlocked)return fail('尚未学会净化');if((p.materials.verdictShard||0)<1||(p.materials.core||0)<30)return fail('合成材料不足');const key='supply:purity';if((p.materials[key]||0)>=999999)return fail('数量已达上限');p.materials.verdictShard--;p.materials.core-=30;p.materials[key]=(p.materials[key]||0)+1;this.save(name,p)}
  else if(action==='craftBossCard'){const error=craftBossCard(p,String(data.kind||''));if(error)return fail(error);this.save(name,p)}
  else if(action==='useBossCard'){const ws=this.allSockets().find(ws=>(this.readSocket(ws) as Player|null)?.name===name),a=this.readSocket(ws) as Player|null;if(!ws||!a||a.hp<=0)return fail('请在存活时使用变身卡');const error=useBossCard(p,a,String(data.kind||''));if(error)return fail(error);const now=Date.now(),base=ancientProfileHealth(p);skillHealth(a,base,now);healBossCard(a,Math.floor(base*(1+activeSkill(a,'vitality',now)*.03))); this.save(name,p);this.persistHealth(a);this.persistAbilities(a);this.writeSocket(ws,a);this.send(ws,{type:'bossForm',kind:a.skillRuntime!.bossForm!.kind,until:a.skillRuntime!.bossForm!.until})}
  else if(action==='lockGear'){const item=p.gear?.find(g=>g.id===String(data.id||''));if(!item)return fail('装备不存在');item.locked=data.locked===true;this.save(name,p)}
  else if(action==='craftGear'){const error=craftAncientGear(p,String(data.key||''));if(error)return fail(error);if(p.gearGoal===String(data.key))delete p.gearGoal;this.save(name,p)}
  else if(action==='gearHuntSet'||action==='gearHuntClaim'){
   return this.ctx.storage.transactionSync(()=>{
    if(action==='gearHuntSet'){
     const key=String(data.key||'');
     if(!gearHuntEligible(key)||p.level<GEAR_LEVELS[gearDefinition(key)!.quality-1])return fail('此装备暂不能追踪 / Equipment unavailable');
     if(p.gearHunt?.key!==key)p.gearHunt={key,count:0};
    }else{
     const hunt=p.gearHunt;if(!hunt||!gearHuntEligible(hunt.key)||hunt.count<gearHuntQuota(hunt.key))return fail('狩猎进度不足 / Hunt incomplete');
     if((p.gear?.length||0)>=1000)return fail('装备栏已满 / Equipment inventory full');
     (p.gear??=[]).push(rollGearItem(hunt.key));delete p.gearHunt;
    }
    this.save(name,p);return {ok:true,profile:p};
   });
  }
  else if(action==='gearRerollStart'||action==='gearRerollChoose'){
   return this.ctx.storage.transactionSync(()=>{
    const id=String(data.id||''),item=p.gear?.find(v=>v.id===id),pending=p.gearReroll;
    if(action==='gearRerollChoose'&&data.replace===false&&pending?.id===id){delete p.gearReroll;this.save(name,p);return {ok:true,profile:p};}
    if(!item||item.locked||this.trades().reservedItem(name,id,'gear'))return fail('请先解锁装备并从交易撤下 / Unlock and remove the item from trade');
    if(action==='gearRerollStart'){
     if(pending)return {ok:true,profile:p};
     const index=data.index;
     if(typeof index!=='number'||!Number.isSafeInteger(index)||index<0)return fail('词条无效 / Invalid affix');
     const quote=gearRerollQuote(item,index);if(!quote)return fail('没有可改造的词条 / No eligible affix');
     if((p.materials[quote.material]||0)<quote.cost)return fail('分解残材不足 / Insufficient salvage');
     const promoted=gearPromotion(item);
     p.materials[quote.material]-=quote.cost;
     p.gearReroll={id,index,original:{...item.affixes![index]},candidate:quote.candidate,...(promoted?{promoted}:{})};
     if(promoted){
      item.key=promoted;
      const definition=gearDefinition(promoted)!;
      if(p.gearEquipped?.[definition.slot]===id&&p.level<GEAR_LEVELS[definition.quality-1])delete p.gearEquipped[definition.slot];
      for(const peer of this.connections()){const actor=this.readSocket(peer) as Player|null;if(actor?.name===name){this.syncQuestHealth(actor,p);this.writeSocket(peer,actor);}}
     }
    }else{
     const line=pending&&item.affixes?.[pending.index];
     if(!pending||pending.id!==id||data.replace!==true||!line||line.key!==pending.original.key||line.value!==pending.original.value)return fail('装备词条已经变化 / Affix changed');
     item.affixes![pending.index]=pending.candidate;delete p.gearReroll;
     for(const peer of this.connections()){const actor=this.readSocket(peer) as Player|null;if(actor?.name===name){this.syncQuestHealth(actor,p);this.writeSocket(peer,actor);}}
    }
    this.save(name,p);return {ok:true,profile:p};
   });
  }
  else if(action==='gearGoal'){const key=String(data.key||'');if(key&&!Object.hasOwn(ANCIENT_FORGE,key))return fail('配方不存在');p.gearGoal=key;this.save(name,p)}
  else if(action==='salvageGear'){const id=String(data.id||'');const deal=this.trades().state(name).deal;if(deal?.offers[name]?.items.some(i=>i.type==='gear'&&i.id===id))return fail('请先从交易中移除此装备');const error=salvageAncientGear(p,id);if(error)return fail(error);this.save(name,p)}
  else if(action==='igniteFusionPassive'){
   return this.ctx.storage.transactionSync(()=>{
    const fresh=this.read(name),result=igniteFusionPassive(fresh,Number(data.index),String(data.scroll||''));
    if(result.error)return fail(result.error);
    this.save(name,fresh);
    return {ok:true,profile:fresh,ignited:result.ignited};
   });
  }
  else if(action==='chooseAdvancement'){
   const route=String(data.route||'');
   if(isFusionJob(p.profession||''))return fail('融合职业不再选择升华路线 / Fusion professions no longer have advancement branches');
   if(!ADVANCEMENT_COMBAT_ROUTES.includes(route))return fail('该升华路线尚不可用 / This advancement is unavailable');
   if(advancementRoute(p)?.id===route)return {ok:true,profile:p};
   const run=this.dungeons().get(name);
   if(run?.status==='active')return fail('请先离开当前挑战 / Leave the active challenge first');
   if(this.connections().some(ws=>{
    const live=this.readSocket(ws) as Player|null;
    return live?.name===name&&(!live.hp||!!live.skillRuntime?.summon||Object.values(live.skillRuntime?.effects||{}).some(effect=>effect.until>Date.now()));
   }))return fail('角色须存活且技能效果结束 / Be alive and wait for active effects to end');
   if(!chooseAdvancement(p,route))return fail('须达到圣级且尚未选择路线 / Holy status and an unselected route are required');
   this.save(name,p);
  }
  else if(action==='trainSkill'){if(advancementRoute(p)&&SKILLS[String(data.id||'')]?.job===p.profession)return fail('升华技能通过战斗升级 / Advanced skills grow through combat');const error=trainSkill(p,String(data.id||''));if(error)return fail(error);this.save(name,p)}
  else if(action==='buyPotion'){const id=String(data.id||''),potion=Object.hasOwn(ANCIENT_POTIONS,id)?ANCIENT_POTIONS[id]:undefined,quantity=Number(data.quantity??1);if(!potion||!Number.isSafeInteger(quantity)||quantity<1||quantity>999)return fail('购买数量无效');const cost=potion.price*quantity,count=(p.potions[id]||0)+quantity;if(!Number.isSafeInteger(count))return fail('数量已达上限');if(p.coins<cost)return fail('远古金币不足');p.coins=Math.round(p.coins*100-cost*100)/100;p.potions[id]=count;this.save(name,p)}
  else if(action==='usePotion'){const activeRun=this.dungeons().get(name);if(activeRun?.status==='active'&&activeRun.artifact?.id==='abyss')return fail('Health potions are disabled during the Abyssal trial.');const id=String(data.id||''),potion=Object.hasOwn(ANCIENT_POTIONS,id)?ANCIENT_POTIONS[id]:undefined;if(!potion||(p.potions[id]||0)<1)return fail('没有这种血瓶');const ws=this.allSockets().find(ws=>(this.readSocket(ws) as Player|null)?.name===name),a=this.readSocket(ws) as Player|null;if(!ws||!a||a.hp<=0)return fail('请在存活时使用血瓶');const maxHp=a.maxHp??ancientMaxHealth(p.level);if((a.pvpEffects?.timeDistortion?.until||0)>Date.now())return fail('时间扭曲期间无法使用药品 / Potions are suspended by time distortion');if(a.hp>=maxHp)return fail('生命值已满');a.maxHp=maxHp;const error=beginPotionDrink(a,id,potion.heal);if(error)return fail(error);delete a.leisure;delete a.jadeDisplay;p.potions[id]--;this.save(name,p);this.writeSocket(ws,a);this.send(ws,{type:'potionStart',drinking:a.drinking})}
  else if(action==='craft'){const gun=String(data.gun||''),recipe=Object.hasOwn(RECIPES,gun)?RECIPES[gun]:undefined;if(!recipe)return fail('配方不存在');if(p.weapons.length>=1000)return fail('武器数量已达上限');if(Object.entries(recipe).some(([k,n])=>(p.materials[k]||0)<n))return fail('合成材料不足');for(const [k,n]of Object.entries(recipe))p.materials[k]-=n;p.weapons.push({id:crypto.randomUUID(),gun,quality:1,level:1,stars:1});this.save(name,p)}
  else if(action==='upgrade'){const w=p.weapons.find(w=>w.id===data.id);if(!w)return fail('武器不存在');const cost=upgradeCost(w);if(!Number.isSafeInteger(cost)||w.level>=100)return fail('已达到等级上限');if((p.materials.core||0)<cost)return fail('相位核心不足');if(w.stars===5){const copy=p.weapons.find(c=>c.id!==w.id&&c.gun===w.gun&&c.quality===w.quality&&c.level===w.level&&c.stars===5);if(!copy)return fail('需要同品质、同大等级、同武器的五星副本');p.weapons=p.weapons.filter(c=>c.id!==copy.id);if(p.equipped===copy.id)p.equipped=w.id;w.level++;w.stars=1}else w.stars++;p.materials.core-=cost;this.save(name,p)}
  else if(action==='ascend'){const w=p.weapons.find(w=>w.id===data.id);if(!w)return fail('武器不存在');const quality=w.quality+1;if(quality>3)return fail('当前品阶已达上限');const key='ascend:'+quality+':'+w.gun,blueprint='blueprint:'+quality+':'+w.gun;if((p.materials[blueprint]||0)<1)return fail('缺少对应品质图纸');if((p.materials[key]||0)<1)return fail('缺少对应枪械升阶材料');p.materials[key]--;p.materials[blueprint]--;w.quality=quality;this.save(name,p)}
  else if(action==='equip'){const w=p.weapons.find(w=>w.id===data.id);if(!w)return fail('武器不存在');p.equipped=w.id;this.save(name,p)}
  else if(action==='ticket'){if(isDungeonMap(data.map)){const r=this.dungeonFor(String(data.map));if(!r||!r.members.includes(name)||r.status!=='active'||r.abandoned?.includes(name))return fail('副本无法进入')}const map=String(data.map||'');if(map==='origin'&&!this.sandbox())return fail('New chapter is available on the test server');if(Object.hasOwn(ANCIENT_MAP_LEVELS,map)&&!questMapUnlocked(p,map))return fail('主线尚未到达该地图 / Reach this map in the main story first');if(map==='terminus'&&!terminusCanEnter(p))return fail('需要300级并完成阿苏尔的古代记忆指引 / Requires Lv.300 and Asur’s ancient-memory lead');if(communityId(map)?!this.community().canPlay(name,communityId(map))||!this.community().load(communityId(map)):!isDungeonMap(map)&&!this.visits().allowed(name,map,p.level))return fail('Map level requirement not met');const ticket=crypto.randomUUID();this.ctx.storage.sql.exec('DELETE FROM ancient_tickets WHERE expires<?',Date.now());this.ctx.storage.sql.exec('INSERT INTO ancient_tickets VALUES(?,?,?)',ticket,name,Date.now()+30000);this.visits().bind(ticket,map,p.level<(ANCIENT_MAP_LEVELS[map]||0)?this.visits().pass(name,map)?.id:'');return {ok:true,profile:p,ticket}}
  else if(action!=='profile')return fail('操作无效');
  if(!action.startsWith('test'))advanceQuest(p,{kind:action});this.save(name,p);
  // Keep the equipped copy authoritative on every connected session.
  for(const ws of this.allSockets()){const a=this.readSocket(ws) as Player|null;if(a?.name===name){const next=p.weapons.find(w=>w.id===p.equipped)!;if(a.weapon.id!==next.id)a.ammo=GUNS[next.gun].mag;a.weapon={...next};a.profession=p.profession;a.holy=isHoly(p);a.skills={...p.skills};if(action==='testHoly'||action==='testProfessions'||action==='testSkillLevels'||action==='testPlayerLevel'||action==='chooseProfession'||action==='fuseProfession'||action==='chooseAdvancement'||action==='useSupply'&&data.id==='rollback'){const world=this.world(a.map||'tribe');clearPendingSkillDamage(name,world.monsters);this.persist(world);a.skillRuntime={cooldowns:{},effects:{},mode:1,lastAux:0};}const previousHp=a.hp;this.syncQuestHealth(a,p);if(action==='equipGear')a.hp=Math.min(a.hp,previousHp);this.persistHealth(a);this.persistAbilities(a);this.writeSocket(ws,a);this.send(ws,{type:"skillState",profession:a.profession,holy:a.holy,skills:a.skills});this.send(ws,{type:'profile',profile:p})}}
  return {ok:true,profile:p};
 }
 private combatPolicy(map='tribe'){
 const run=isDungeonMap(map)?this.dungeonFor(map):undefined;
 const fixed=!!(run&&(run.artifact||run.authority||run.ascensionJob||run.tower||run.mechanisms));
 return {suppression:!fixed,growth:!fixed};
 }
 private monsterBaseHealth(m:Monster){return terminusMonsterHP(m.kind,m.level)||dunesMonsterHP(m.kind,m.level)||skyreachMonsterHP(m.kind,m.level)||frostcourtMonsterHP(m.kind,m.level)||starfallMonsterHP(m.kind,m.level)||bestiaryHP(m.kind,m.level)||sanctumMonsterHP(m.kind,m.level)||blightMonsterHP(m.kind,m.level)||ancientBossHP(m.kind,m.level)||ancientMobHP(m.kind,m.level)||(CITY_KINDS[m.kind]?cityMonsterHP(m.kind,m.level):FOREST_KINDS[m.kind]?forestMonsterHP(m.kind,m.level):0);}
 private balanceWorld(w:{map?:string;monsters:Monster[]}){
  const policy=this.combatPolicy(w.map),official=!communityId(w.map)&&!isDungeonMap(w.map);
  for(const m of w.monsters){
   const tracked=m as Monster&{balanceHealthScale?:number},target=(policy.growth?monsterGrowth(m.level).health:1)*(isAncientBoss(m.kind)?4:1),prior=tracked.balanceHealthScale||1;
   // Official monsters use immutable species/level data, never their previously scaled maxHp.
   // Instances and authored community monsters retain their own base stats and mechanics.
   const base=official&&!m.judgment&&!m.authorityOriginalHp?this.monsterBaseHealth(m):0;
   const expected=base?Math.max(1,Math.round(base*target)):target!==prior?Math.max(1,Math.round(m.maxHp*target/prior)):m.maxHp;
   if(expected!==m.maxHp){const ratio=Math.max(0,Math.min(1,m.hp/Math.max(1,m.maxHp)));m.maxHp=expected;m.hp=m.hp<=0?0:Math.max(1,Math.round(expected*ratio));}
   tracked.balanceHealthScale=target;
  }
 }
 private world(map='tribe'){const w=this.worldLegacy(map);this.balanceWorld(w);return w;}
 private worldLegacy(map='tribe'){if(CHAPTER_ROUTES[map])this.chapterState(map);if(communityId(map))return this.communityWorld(map);if(isDungeonMap(map)){const run=this.dungeonFor(map);if(!run)throw new Error('Dungeon not found');const row=this.ctx.storage.sql.exec<{data:string;tick:number}>('SELECT data,tick FROM ancient_world WHERE id=?',cityWorldId(map)).toArray()[0];if(row)return {map,monsters:JSON.parse(row.data) as Monster[],tick:row.tick};const world={map,monsters:this.dungeonSpawn(run,0),tick:Date.now()};if(!run.tower&&!run.authority)this.mixBestiary(world);this.persist(world);return world}const id=cityWorldId(map),row=this.ctx.storage.sql.exec<{data:string;tick:number}>('SELECT data,tick FROM ancient_world WHERE id=?',id).toArray()[0];if(row){const world={map,monsters:JSON.parse(row.data) as Monster[],tick:row.tick};this.repairChapterLayout(world);let changed=false;
// Apply the population budget to saved worlds as well as newly created worlds.
if(map==='terminus'){const counts=new Map<number,number>();const before=world.monsters.length;world.monsters=world.monsters.filter(m=>{if(m.temporary||m.resonanceOwner||isAncientBoss(m.kind))return true;const n=counts.get(m.region)||0;counts.set(m.region,n+1);return n<6;});changed=world.monsters.length!==before;}
if(map==='tribe'&&!this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','tribeLayout2').toArray()[0]){for(const m of world.monsters){m.z=tribeCompactZ(m.z);m.homeZ=tribeCompactZ(m.homeZ);m.path=[];delete m.wander;delete m.bossCast;delete m.attackWindup;}this.mixBestiary(world);this.persist(world);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','tribeLayout2','2');changed=true}if(map==='forest'&&world.monsters.some(m=>m.kind.startsWith('crystal_')&&FOREST_ALTARS.some(a=>m.kind==='crystal_'+a.element&&(Math.abs(m.homeX-a.x)>.01||Math.abs(m.homeZ-a.z)>.01)))){for(const m of world.monsters)if(m.region===2){const altar=FOREST_ALTARS.find(a=>m.kind==='crystal_'+a.element),home=altar||forestCompactPoint(m.homeX,m.homeZ),point=forestCompactPoint(m.x,m.z);Object.assign(m,forestSafePosition(point.x,point.z));const safe=forestSafePosition(home.x,home.z);m.homeX=safe.x;m.homeZ=safe.z;m.path=[];delete m.bossCast;delete m.attackWindup;changed=true}for(const ws of this.allSockets()){const a=this.readSocket(ws) as Player|null;if(a?.map==='forest'&&a.z>=205){const point=forestCompactPoint(a.x,a.z);Object.assign(a,forestSafePosition(point.x,point.z,.6));a.y=ancientMapHeight(map,a.x,a.z)+1.7;a.moveCredit=2;a.lastMove=Date.now();this.writeSocket(ws,a);this.send(ws,{type:'mapResize',x:a.x,y:a.y,z:a.z})}}}if(map==='tribe')for(const m of world.monsters){if(blocked(m.x,m.z,1)){Object.assign(m,tribeSafePosition(m.x,m.z,1));m.path=[];changed=true}if(blocked(m.homeX,m.homeZ,1)){const pos=tribeSafePosition(m.homeX,m.homeZ,1);m.homeX=pos.x;m.homeZ=pos.z;changed=true}}if(map==='tribe')for(const [i,m]of world.monsters.entries())if(!m.judgment&&(m.kind==='grox'||m.kind==='hunter')&&((m.region===1&&m.homeZ>=tribeCompactZ(350))||m.region===2)&&(m.level<(m.region===2?20:10)||m.level>(m.region===2?25:15))){const ratio=m.maxHp>0?m.hp/m.maxHp:0;if(m.region===1)m.kind=i%2?'grox':'hunter';m.level=m.region===2?Math.floor(rand(20,26)):Math.floor(rand(10,16));m.maxHp=ancientMobHP(m.kind,m.level);m.hp=m.hp>0?Math.max(1,Math.round(m.maxHp*ratio)):0;changed=true}this.mixBestiary(world);if(changed)this.persist(world);return world;}if(map==='origin'){const monsters:Monster[]=[...ORIGIN_SPAWNS,...ORIGIN_BOSSES].map(v=>({...this.makeMonster(v.kind,v.level,v.x,v.z,v.region),map}));const world={map,monsters,tick:Date.now()};this.markChapterLayout(map);this.persist(world);return world}if(map==='terminus'){const monsters:Monster[]=[...TERMINUS_SPAWNS,...TERMINUS_BOSSES].map(v=>({...this.makeMonster(v.kind,v.level,v.x,v.z,v.region),map}));const world={map,monsters,tick:Date.now()};this.markChapterLayout(map);this.persist(world);return world}if(map==='dunes'){const monsters:Monster[]=[...DUNES_SPAWNS,...DUNES_BOSSES].map(v=>({...this.makeMonster(v.kind,v.level,v.x,v.z,v.region),map}));const world={map,monsters,tick:Date.now()};this.markChapterLayout(map);this.persist(world);return world}if(map==='skyreach'){const monsters:Monster[]=SKYREACH_SPAWNS.map(s=>({...this.makeMonster(s.kind,s.level,s.x,s.z,s.region),map}));monsters.push({...this.chapterMonster('skyreach','thunder_warden',240,26,148,1),map},{...this.chapterMonster('skyreach','sky_sovereign',260,0,352,3),map});const world={map,monsters,tick:Date.now()};this.markChapterLayout(map);this.persist(world);return world}if(map==='frostcourt'){const monsters:Monster[]=FROSTCOURT_SPAWNS.map(s=>({...this.makeMonster(s.kind,s.level,s.x,s.z,s.region),map}));monsters.push({...this.chapterMonster('frostcourt','furnace_regent',200,27,154,1),map},{...this.chapterMonster('frostcourt','frost_crowned',220,0,360,3),map});const world={map,monsters,tick:Date.now()};this.markChapterLayout(map);this.persist(world);return world}if(map==='starfall'){const monsters:Monster[]=STARFALL_SPAWNS.map(s=>({...this.makeMonster(s.kind,s.level,s.x,s.z,s.region),map}));monsters.push({...this.chapterMonster('starfall','starbound_heart',180,0,378,2),map});const world={map,monsters,tick:Date.now()};this.markChapterLayout(map);this.persist(world);return world}if(map==='sanctum'){const monsters:Monster[]=[];for(let i=0;i<24;i++){const region=Math.floor(i/8),kind=region===0?'sanctum_sentinel':region===1?'mirror_wraith':'seal_warden';let x=0,z=0;for(let n=0;n<100;n++){x=rand(-30,30);z=region===0?rand(55,165):region===1?rand(265,390):rand(480,590);if(!blocked(x,z,1.8,map))break}monsters.push({...this.makeMonster(kind,Math.floor(rand(120+region*10,130+region*10)),x,z,region),map})}monsters.push({...this.makeMonster('immaculate_judge',150,0,555,2),map});const world={map,monsters,tick:Date.now()};this.mixBestiary(world);this.mixBestiary(world);this.persist(world);return world}if(map==='blight'){const monsters:Monster[]=[];for(let i=0;i<27;i++){const region=Math.floor(i/9),kind=region===0?'blight_beast':region===1?'blight_stalker':'rift_maw';let x=0,z=0;for(let n=0;n<100;n++){x=rand(-35,35);z=region===0?rand(60,180):region===1?rand(215,380):rand(440,580);if(!blocked(x,z,1.8,map))break}monsters.push({...this.makeMonster(kind,Math.floor(rand(90+region*10,100+region*10)),x,z,region),map})}monsters.push({...this.makeMonster('blight_lord',120,0,600,2),map});const world={map,monsters,tick:Date.now()};this.mixBestiary(world);this.persist(world);return world}if(map==='city'){const monsters:Monster[]=[];for(let i=0;i<27;i++){const region=Math.floor(i/9),kind=region===0?'city_husk':region===1?'city_guard':'city_acolyte';let x=0,z=0;for(let n=0;n<200;n++){x=rand(-17,17);z=region===0?rand(50,172):region===1?rand(198,345):rand(425,548);if(!blocked(x,z,1.8,map))break}monsters.push({...this.makeMonster(kind,Math.floor(rand(70+region*10,80+region*10)),x,z,region),map})}monsters.push({...this.makeMonster('oathknight',88,0,335,1),map},{...this.makeMonster('emptyking',100,0,520,2),map});const world={map,monsters,tick:Date.now()};this.mixBestiary(world);this.persist(world);return world}if(map==='forest'){const monsters:Monster[]=[];for(let i=0;i<30;i++){const region=i<10?0:i<20?1:2,kind=region===0?'mossling':region===1?'thorn':'sentinel';let x=0,z=0;do{x=region<2?rand(-27,27):rand(0,162);z=region===0?rand(38,100):region===1?rand(148,183):rand(218,383)}while(blocked(x,z,1.8,'forest')||region===1&&Math.hypot(x-25.5,z-165)<11);monsters.push({...this.makeMonster(kind,Math.floor(rand(30+region*11,41+region*10)),x,z,region),map})}const warden={...this.makeMonster('rootwarden',Math.floor(rand(40,51)),0,115,0),map};warden.hp=0;warden.respawnAt=Date.now()+rand(30000,90000);monsters.push(warden);for(const altar of FOREST_ALTARS)monsters.push({...this.makeMonster('crystal_'+altar.element,Math.floor(rand(60,71)),altar.x,altar.z,2),map});const world={map,monsters,tick:Date.now()};this.mixBestiary(world);this.persist(world);return world}const monsters:Monster[]=[];for(let i=0;i<36;i++){const region=i<12?0:i<24?1:2,kind=region===0?'grox':region===1?'hunter':i%2?'grox':'hunter';let x=rand(-22,22),z=tribeCompactZ(region===0?rand(45,190):region===1?rand(225,490):rand(530,930));while(blocked(x,z,1.4)){x=rand(-22,22)}const outerBand=region===2||(region===1&&z>=tribeCompactZ(350)),spawnKind=outerBand?(i%2?'grox':'hunter'):kind,level=region===2?Math.floor(rand(20,26)):outerBand?Math.floor(rand(10,16)):kind==='grox'?Math.floor(rand(1,6)):Math.floor(rand(6,11));monsters.push(this.makeMonster(spawnKind,level,x,z,region))}monsters.push(this.makeMonster('chief',Math.floor(rand(20,26)),0,tribeCompactZ(440),1),this.makeMonster('lord',30,0,tribeCompactZ(945),2));const world={map,monsters,tick:Date.now()};this.mixBestiary(world);this.persist(world);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','tribeLayout2','2');return world}
 private chapterState(map:string):ChapterState{const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','chapter-features:'+map).toArray()[0],state=row?JSON.parse(row.data):{};setChapterState(map,state);return state}
 private saveChapterState(map:string,state:ChapterState){setChapterState(map,state);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','chapter-features:'+map,JSON.stringify(state));for(const ws of this.connections())if((this.readSocket(ws) as Player)?.map===map)this.send(ws,{type:'chapterState',state})}
 private markChapterLayout(map:string){this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','chapter-layout-v2:'+map,'2')}
 private chapterMonster(map:string,kind:string,level:number,x:number,z:number,region:number){const p=chapterPoint(map,x,z),safe=chapterSafe(map,p.x,p.z,1.8);return {...this.makeMonster(kind,level,safe.x,safe.z,region),map}}
 private repairChapterLayout(world:{map:string;monsters:Monster[];tick:number}){
  if(!CHAPTER_ROUTES[world.map]||this.ctx.storage.sql.exec('SELECT data FROM ancient_abilities WHERE name=?','chapter-layout-v2:'+world.map).toArray().length)return;
  for(const m of world.monsters){const p=chapterPoint(world.map,m.x,m.z),h=chapterPoint(world.map,m.homeX,m.homeZ);Object.assign(m,chapterSafe(world.map,p.x,p.z,1.8));const home=chapterSafe(world.map,h.x,h.z,1.8);m.homeX=home.x;m.homeZ=home.z;m.path=[];delete m.wander;delete m.bossCast;delete m.attackWindup;}
  this.ctx.storage.transactionSync(()=>{this.persist(world);this.ctx.storage.sql.exec('DELETE FROM ancient_world WHERE id=?',cityWorldId(world.map)+1);this.markChapterLayout(world.map)});
  for(const ws of this.allSockets()){const a=this.readSocket(ws) as Player|null;if(!a||a.map!==world.map||a.chapterLayout===2)continue;const p=chapterPoint(world.map,a.x,a.z);Object.assign(a,chapterSafe(world.map,p.x,p.z));a.y=chapterHeight(world.map,a.x,a.z)+1.7;a.chapterLayout=2;delete a.forcedMotion;if(a.skillRuntime)delete a.skillRuntime.summon;a.moveCredit=2;a.lastMove=Date.now();this.writeSocket(ws,a);this.send(ws,{type:'mapResize',x:a.x,y:a.y,z:a.z});}
 }
 private makeMonster(kind:string,level:number,x:number,z:number,region:number):Monster{const maxHp=terminusMonsterHP(kind,level)||dunesMonsterHP(kind,level)||skyreachMonsterHP(kind,level)||frostcourtMonsterHP(kind,level)||starfallMonsterHP(kind,level)||bestiaryHP(kind,level)||sanctumMonsterHP(kind,level)||blightMonsterHP(kind,level)||ancientBossHP(kind,level)||ancientMobHP(kind,level)|| (CITY_KINDS[kind]?cityMonsterHP(kind,level):ANCIENT_KINDS[kind]?forestMonsterHP(kind,level):kind==='grox'?level*100:kind==='hunter'?level*120:kind==='chief'?level*900:50000);return {id:crypto.randomUUID(),kind,level,hp:maxHp,maxHp,x,z,homeX:x,homeZ:z,region,action:'idle',actionAt:0,attackAt:0,respawnAt:0,target:''}}
 private persist(w:{map?:string;monsters:Monster[];tick:number}){this.balanceWorld(w);if(communityId(w.map)){const row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_world WHERE id=?',cityWorldId(w.map!)).toArray()[0];if(row){const ids=new Set(w.monsters.map(m=>m.id)),extra=(JSON.parse(row.data) as Monster[]).filter(m=>m.scripted&&m.hp>0&&(m.expiresAt||0)>Date.now()&&!ids.has(m.id));w.monsters.push(...extra)}}this.ctx.storage.sql.exec('INSERT INTO ancient_world VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,tick=excluded.tick',cityWorldId(w.map||'tribe'),JSON.stringify(w.monsters),w.tick)}
 private mixBestiary(world:{map?:string;monsters:Monster[];tick:number}){const map=world.map||'tribe';if(isDungeonMap(map)||communityId(map))return;if(map==='tribe'){let count=world.monsters.filter(m=>m.region===0&&!m.temporary&&!isAncientBoss(m.kind)).length;let added=false;for(let i=0;i<24&&count<18;i++){const x=[-16,0,16][i%3],z=48+Math.floor(i/3)*12;if(blocked(x,z,1.8,map)||world.monsters.some(m=>m.region===0&&Math.hypot(m.homeX-x,m.homeZ-z)<6))continue;const extra=this.makeMonster('grox',1+count%5,x,z,0);extra.hp=0;extra.respawnAt=Date.now();world.monsters.push(extra);count++;added=true;}if(added)this.persist(world);}const key='bestiary1:'+map;if(this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0])return;const counts=new Map<number,number>();for(const m of world.monsters){if(isAncientBoss(m.kind)||m.temporary)continue;const i=counts.get(m.region)||0;counts.set(m.region,i+1);const kind=bestiarySlot(map,m.region,i);if(!kind)continue;const ratio=m.maxHp?m.hp/m.maxHp:1;m.kind=kind;m.maxHp=bestiaryHP(kind,m.level);m.hp=ratio>0?Math.max(1,Math.round(m.maxHp*ratio)):0;m.path=[];delete m.attackWindup;if(kind==='noble_echo'){m.hp=0;m.respawnAt=Number.MAX_SAFE_INTEGER}}for(const echo of world.monsters.filter(v=>v.kind==='noble_echo')){echo.patron=world.monsters.find(v=>v.kind==='hollow_noble'&&v.region===echo.region)?.id;}const twins=world.monsters.filter(m=>m.kind==='refract_twin');for(let i=0;i+1<twins.length;i+=2){const a=twins[i],b=twins[i+1];for(const dx of [4,-4,0]){const x=a.homeX+dx,z=a.homeZ+(dx?0:4);if(!blocked(x,z,1.8,map)){Object.assign(b,{x,z,homeX:x,homeZ:z});break}}}this.persist(world);this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,'1');}
 private syncJadeWear(name:string,p:AncientProfile){for(const ws of this.connections()){const a=this.readSocket(ws) as Player;if(a.name!==name)continue;const hp=a.hp;this.syncQuestHealth(a,p);a.hp=Math.min(hp,a.hp);this.persistHealth(a);this.writeSocket(ws,a);const message={type:'jadeWear',name,items:equippedJade(p)};for(const peer of this.connections())if((this.readSocket(peer) as Player).map===a.map)this.send(peer,message);}}
 private cancelJadeDisplay(name:string){for(const ws of this.connections()){const a=this.readSocket(ws) as Player;if(a.name!==name||!a.jadeDisplay)continue;delete a.jadeDisplay;this.writeSocket(ws,a);for(const peer of this.connections())if((this.readSocket(peer) as Player).map===a.map)this.send(peer,{type:'jadeDisplay',name,until:0,item:null});}}
 private connections(){
  const byName=new Map<string,{ws:WebSocket;seen:number}>();
  for(const ws of this.allSockets()){
   if(ws.readyState===2||ws.readyState===3)continue;
   const p=this.socketIdentity(ws);if(!p)continue;
   if(!byName.has(p.name)||p.seen>=byName.get(p.name)!.seen)byName.set(p.name,{ws,seen:p.seen});
  }
  return [...byName.values()].map(v=>v.ws);
 }
 private retire(ws:WebSocket,reason='Left world'){
  this.battleStore?.flush(true);
  const a=this.readSocket(ws) as Player|null;
  if(a&&this.connections().includes(ws)){this.persistPosition(a);this.persistHealth(a);this.persistAbilities(a)}
  if(a?.connectionId)endPlaySession(this.ctx.storage.sql,a.name,a.connectionId,true);
  if(a?.visitPass)this.visits().revoke(a.name,a.visitPass);
  if(a)this.friends().offline(a.name);
  this.writeSocket(ws,null);try{ws.close(1000,reason)}catch{}
 }
 async disconnect(name:string,connectionId?:string){this.mapRuntime().leave(name,connectionId);
  if(!connectionId)this.visits().revoke(name);
  const matches=(ws:WebSocket)=>{const p=this.readSocket(ws) as Player|null;return p?.name===name&&(!connectionId||p.connectionId===connectionId)};
  const current=this.connections().find(matches);
  if(current){if(!connectionId)this.send(current,{type:'sessionEnded'});this.retire(current)}
  for(const ws of this.allSockets())if(matches(ws))this.retire(ws);
 }
 private send(ws:WebSocket,data:unknown){try{ws.send(JSON.stringify(data))}catch{/* closed */}}
 private chat(ws:WebSocket,a:Player,text:unknown){const result=roomChat(this.ctx,a.name,a.name,-1,text);if(result.error){this.send(ws,{type:'chatError',message:result.error});return}for(const peer of this.allSockets())if((this.readSocket(peer) as Player|null)?.map===a.map)this.send(peer,result.message);this.writeSocket(ws,a)}
 async fetch(request:Request){const url=new URL(request.url),map=communityId(url.searchParams.get('map'))||isDungeonMap(url.searchParams.get('map'))?url.searchParams.get('map')!:cityMap(url.searchParams.get('map')),ticket=url.searchParams.get('ticket')||'',row=this.ctx.storage.sql.exec<{name:string;expires:number}>('SELECT name,expires FROM ancient_tickets WHERE ticket=?',ticket).toArray()[0];if(row&&this.sandbox()&&!isAncientSandboxAccount(row.name))return Response.json({error:'Test server access denied'},{status:403});if(!row||row.expires<Date.now())return Response.json({error:'登录凭证已过期'}, {status:401});if(request.headers.get('Upgrade')!=='websocket')return new Response('WebSocket required',{status:426});if(await this.env.ACCOUNT_SESSIONS.getByName('global-v1').banState(row.name))return Response.json({error:'账号已被封禁 / Account banned'},{status:403});if(!this.ctx.storage.sql.exec('SELECT ticket FROM ancient_tickets WHERE ticket=? AND expires>?',ticket,Date.now()).toArray().length)return Response.json({error:'登录凭证已过期'},{status:401});if(Object.hasOwn(ANCIENT_MAP_LEVELS,map)&&!questMapUnlocked(this.read(row.name),map))return Response.json({error:'Main story has not reached this map'},{status:403});if(map==='terminus'&&!terminusCanEnter(this.read(row.name)))return Response.json({error:'Terminus is not unlocked'},{status:403});const access=this.visits(),binding=access.binding(ticket),level=this.read(row.name).level,pass=level<(ANCIENT_MAP_LEVELS[map]||0)?access.pass(row.name,map):undefined;if(binding&&binding.map!==map)return Response.json({error:'Map ticket mismatch'},{status:403});if(communityId(map)?!this.community().canPlay(row.name,communityId(map))||!this.community().load(communityId(map)):!isDungeonMap(map)&&(!access.allowed(row.name,map,level)||level<ANCIENT_MAP_LEVELS[map]&&(!binding||binding.pass!==pass?.id)))return Response.json({error:'Map level requirement not met'},{status:403});const dungeon=this.dungeonFor(map);if(isDungeonMap(map)&&(!dungeon||!dungeon.members.includes(row.name)||dungeon.status!=='active'||dungeon.abandoned?.includes(row.name)))return Response.json({error:'副本无法进入'},{status:403});this.ctx.storage.sql.exec('DELETE FROM ancient_tickets WHERE ticket=?',ticket);access.consume(ticket);const existing=this.connections().find(peer=>(this.readSocket(peer) as Player|null)?.name===row.name);if(existing){const previous=this.readSocket(existing) as Player;this.persistPosition(previous);this.persistHealth(previous);this.persistAbilities(previous)}for(const old of this.allSockets()){const previous=this.readSocket(old) as Player|null;if(previous?.name===row.name){this.writeSocket(old,null);old.close(1000,'Replaced')}};const http=url.searchParams.get('transport')==='http',httpId=crypto.randomUUID();
const pair=http?undefined:Object.values(new WebSocketPair());
const client=pair?.[0],server=http?this.httpSocket(httpId):pair![1];
if(http)this.ctx.storage.sql.exec('INSERT INTO ancient_http_sessions VALUES(?,?)',httpId,'null');
else this.ctx.acceptWebSocket(server);const p=this.read(row.name,communityId(map)>=50000000?communityId(map):0);if(communityId(map)<50000000)corruptionMapEntry(p,map);const questCompleted=advanceQuest(p,{kind:'enter',map});if(communityId(map)<50000000)this.save(row.name,p);const weapon=p.weapons.find(w=>w.id===p.equipped)!;if(pass)access.renew(row.name,pass.id);else access.revoke(row.name);const a:Player={testFlight:this.testAccount(row.name)&&p.testFlight===true,clientVersion:url.searchParams.get('clientVersion')||undefined,visitPass:pass?.id,connectionId:crypto.randomUUID(),name:row.name,map,tribeLayout:TRIBE_LAYOUT,x:rand(-8,8),z:10,y:1.7,yaw:Math.PI,...this.restoreHealth(row.name,p),moveSeq:0,moveCredit:2,weapon:{...weapon},ammo:GUNS[weapon.gun].mag,lastShot:0,reloadAt:0,lastMove:Date.now(),seen:Date.now()};const restoredPosition=this.restorePosition(a);if(CHAPTER_ROUTES[map]&&a.chapterLayout!==2){Object.assign(a,chapterPoint(map,0,10));a.y=chapterHeight(map,a.x,a.z)+1.7;a.chapterLayout=2;}if(communityId(map)>=50000000){a.hp=a.maxHp=ancientProfileHealth(p);a.deadAt=0}a.profession=p.profession;a.holy=isHoly(p);a.skills={...p.skills};const abilities=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',row.name).toArray()[0];if(abilities)a.skillRuntime=JSON.parse(abilities.data);if(a.skillRuntime)delete a.skillRuntime.relic;const restrictions=communityId(map)?this.community().load(communityId(map))?.rules:undefined;if(communityId(map)>=50000000||restrictions?.disableSkills)a.skillRuntime=undefined;if(restrictions?.disableSkills)a.skills={};this.mapRuntime().enter(communityId(map),a.name,a.connectionId,url.searchParams.get('resume')==='1');this.syncQuestHealth(a,p);if(dungeon){if(dungeon.tower&&dungeon.fallen.includes(a.name))return Response.json({error:'This tower run has ended. Start a new run.'},{status:403});const pos=dungeon.positions[a.name];if(pos){Object.assign(a,{x:pos.x,y:pos.y,z:pos.z,hp:Math.min(a.hp,pos.hp)})}else{a.x=dungeon.tower?0:(dungeon.members.indexOf(a.name)-1)*3;a.z=9;a.y=1.7}if(dungeon.tower)a.yaw=Math.PI;if(!dungeon.joined.includes(a.name))dungeon.joined.push(a.name);this.dungeons().save(dungeon)}this.persistHealth(a);if(communityId(map)&&(url.searchParams.get('resume')!=='1'||!restoredPosition)){const def=getCommunityMap(map)!;a.x=def.spawn.x;a.z=def.spawn.z;a.y=communityHeight(map,a.x,a.z,0)+1.7;}this.writeSocket(server,a);this.syncJadeWear(a.name,p);this.world(map);recordMapJoin(this.ctx.storage.sql,a.name,map,Date.now(),a.connectionId!);this.send(server,{type:'welcome',chapterState:CHAPTER_ROUTES[map]?this.chapterState(map):undefined,dungeon:dungeon?this.dungeons().state(a.name).run:undefined,community:communityId(map)?getCommunityMap(map):undefined,communityMirrors:communityId(map)?JSON.parse(this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','communityMirrors:'+communityId(map)).toArray()[0]?.data||'{}'):undefined,jadeWears:this.connections().map(ws=>this.readSocket(ws) as Player).filter(v=>v.map===a.map).map(v=>({name:v.name,items:equippedJade(this.read(v.name))})),you:{...a,savedSkills:undefined,skillRuntime:authorityClientRuntime(a),jadeDisplay:undefined},jadeDisplays:this.connections().map(ws=>this.readSocket(ws) as Player).filter(p=>p.jadeDisplay&&p.jadeDisplay.until>Date.now()&&p.map===a.map).map(p=>({name:p.name,...p.jadeDisplay,item:this.read(p.name).collections?.find(i=>i.id===p.jadeDisplay!.id)})),profile:p,questCompleted});this.syncCommunityOptics(map,true);this.syncAmenities(server,a,true);if(communityId(map))this.send(server,this.mapRuntime().tasks(getCommunityMap(map)!,{...a,level:p.level}));await this.ctx.storage.setAlarm(Date.now()+200);return http?Response.json({ok:true,connection:httpId}):new Response(null,{status:101,webSocket:client})}
 private networkTraceMove=0;
 // Workers clocks freeze during synchronous CPU work; correlate context with platform CPU metrics.
 async webSocketMessage(ws:WebSocket,message:string|ArrayBuffer){
 const started=Date.now(),trace={type:'other',map:'other',skill:''};
 try{return await this.handleWorldMessage(ws,message,trace)}finally{const durationMs=Date.now()-started;if(durationMs>=100)console.warn(JSON.stringify({event:'ancient_slow_message',...trace,durationMs}));}
 }
 private async handleWorldMessage(ws:WebSocket,message:string|ArrayBuffer,trace:{type:string;map:string;skill:string}){if(typeof message!=='string'||message.length>3000)return;let d:Record<string,unknown>;try{d=JSON.parse(message)}catch{return};const a=this.readSocket(ws) as Player|null;if(!a)return;const connections=this.connections();if(!connections.includes(ws))return;trace.type=['move','heartbeat','skill','slot','auxShot','melee','respawn','communityAction','communityUI','questTalk','questAccept','mapInteract','leave','chat'].includes(String(d.type))?String(d.type):'other';trace.map=communityId(a.map)?'community':isDungeonMap(a.map)?'dungeon':cityMap(a.map);trace.skill=typeof d.id==='string'&&(Object.hasOwn(SKILLS,d.id)||/^advanced:[XQZC]$/.test(d.id))?d.id:'';if(trace.type!=='move'||(this.networkTraceMove=(this.networkTraceMove||0)+1)%64===1)console.log(JSON.stringify({event:'ancient_handler_context',...trace,connections:connections.length}));if(worldActionRequiresVersion(d?.type,d?.action)&&!currentClient(a.clientVersion)){this.send(ws,{type:'clientUpdateRequired',...CLIENT_OUTDATED});this.send(ws,{type:'skillError',error:CLIENT_OUTDATED.error});return;}if((a.map||'tribe')==='tribe'&&a.tribeLayout!==TRIBE_LAYOUT){this.ensureTribeLayout(a);this.send(ws,{type:'mapResize',x:a.x,y:a.y,z:a.z})}const now=Date.now(),map=a.map||'tribe';const ground=(x:number,z:number)=>ancientMapHeight(map,x,z);const optics=map==='sanctum'?this.optics():undefined;const solid=(x:number,z:number,r=.6)=>blocked(x,z,r,map,a.y-1.7);const clear=(ax:number,ay:number,az:number,bx:number,by:number,bz:number)=>lineClear(ax,ay,az,bx,by,bz,map)&&(!optics||optics.opened||!sanctumGateCrosses(ax,az,bx,bz));if(d.type==='leave'){this.mapRuntime().leave(a.name,a.connectionId);this.retire(ws);return}a.seen=now;if(d.type==='amenityStand'){this.standAmenity(ws,a);this.writeSocket(ws,a);return}if(a.amenityPose&&['move','melee','skill','shot','shoot','auxShot','slot','respawn'].includes(String(d.type))){this.writeSocket(ws,a);return}const restrictions=communityId(map)?this.community().load(communityId(map))?.rules:undefined;if(restrictions?.disableSkills&&['skill','slot','auxShot'].includes(String(d.type))||restrictions?.disableWeapons&&['melee','shot','shoot','reload'].includes(String(d.type)))return;if(a.drinking&&!['move','heartbeat','leave'].includes(String(d.type))&&!(d.type==='communityUI'&&['hide','show'].includes(String(d.action)))){this.writeSocket(ws,a);return}if(['melee','skill','auxShot','skillMode','leisureStart'].includes(String(d.type)))delete a.jadeDisplay;if(d.type==='heartbeat'){await this.heartbeat(ws,a,now);if(typeof d.token==='string'&&this.env?.PLAYER_ACCOUNTS){try{const valid=await this.env.PLAYER_ACCOUNTS.getByName('account:'+a.name).validate(d.token,String(d.device||''));if(!valid&&(this.readSocket(ws) as Player|null)?.name===a.name){this.send(ws,{type:'sessionEnded'});this.retire(ws,'Session expired')}}catch{/* Retry validation at the next heartbeat; transient auth errors must not erase a live player. */}}return;}if(d.type==='chat'){this.chat(ws,a,d.text);return}const dungeon=this.dungeonFor(map);if(dungeon&&(dungeon.status!=='active'||dungeon.fallen.includes(a.name))){this.writeSocket(ws,a);return;}
  if(d.type==='communityUI'){
   if(!communityId(map)||a.hp<=0||typeof d.id!=='string'||!['click','hide','show','input'].includes(String(d.action)))return;
   const key='ui:'+a.name;if(['click','input'].includes(String(d.action))&&now-(this.scriptClocks.get(key)||0)<300)return;if(['click','input'].includes(String(d.action)))this.scriptClocks.set(key,now);
   if(['click','input'].includes(String(d.action))){try{const definition=this.community().load(communityId(map));if(!definition)return;this.mapRuntime().submitInputs(definition,a,d.id,d.values,d.action==='input'?'input':'button')}catch(e){this.send(ws,{type:'communityMessages',messages:[[(e as Error).message,(e as Error).message]]});return}}
   this.scriptEvent(ws,a,d.action==='hide'?'uiClose':d.action==='show'?'uiShow':d.action==='input'?'input':'button',d.id,{value:typeof d.value==='string'||typeof d.value==='number'||typeof d.value==='boolean'?d.value:''});this.writeSocket(ws,a);return;
  }
  if(d.type==='authorityToken'){const token=authorityTokens(map).find(v=>v.job===d.job);if(!token||a.hp<=0||Math.hypot(a.x-token.x,a.z-token.z)>3||Math.abs(a.y-token.y)>3||!lineClear(a.x,a.y,a.z,token.x,token.y+.7,token.z,map))return;const p=this.read(a.name),r=authorityProgress(p,token.job);if(!r.tokens.includes(map)){r.tokens.push(map);this.save(a.name,p);this.send(ws,{type:'profile',profile:p});this.send(ws,{type:'authorityFound',job:token.job,map});}return;}
  if(d.type==='communityAction'){if(!communityId(map)||a.hp<=0||!['key','interact'].includes(String(d.action))||typeof d.id!=='string')return;const key='action:'+a.name;if(now-(this.scriptClocks.get(key)||0)<300)return;this.scriptClocks.set(key,now);try{const definition=this.community().load(communityId(map));if(!definition)return;this.mapRuntime().validateAction(definition,a,String(d.action),d.id);this.scriptEvent(ws,a,String(d.action),d.id,{key:d.id,object:d.id})}catch(e){this.send(ws,{type:'communityMessages',messages:[[(e as Error).message,(e as Error).message]]})}this.writeSocket(ws,a);return}
  if(d.type==='chapterFeature'){
   const feature=CHAPTER_FEATURES.find(f=>f.id===d.id&&f.map===map);if(!feature||a.hp<=0||a.forcedMotion||a.drinking||Math.hypot(a.x-feature.x,a.z-feature.z)>5||now-(a.chapterActionAt||0)<900)return;a.chapterActionAt=now;
   if(feature.kind==='wind'&&feature.to){const to={...feature.to,y:chapterHeight(map,feature.to.x,feature.to.z)+1.7},motion=beginForcedMotion(a,to,now);motion.aerial=true;motion.arc=14;motion.duration=2200;this.send(ws,{type:'forcedMotion',motion});}
   else this.saveChapterState(map,useChapterFeature(this.chapterState(map),feature));
   this.writeSocket(ws,a);return;
  }
  if(d.type==='leisure'){
   if(activeSkill(a,'transform',now)||activeBossForm(a,now)||(a.skillRuntime?.mode||1)!==1){delete a.leisure;this.writeSocket(ws,a);this.send(ws,{type:'leisureState',session:null});return;}
   const key='leisure:'+map,row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0],state:LeisureMapState=row?JSON.parse(row.data):{ready:{}},p=this.read(a.name);
   if(LEISURE_NODES.some(n=>n.id===d.id&&['roughStone','roughDark','roughMoon'].includes(n.material||''))&&this.stones(a.name).stones.length>=60){this.send(ws,{type:'error',message:'Rough stone inventory is full'});return;}const result=leisureCommand(a,p,d,state,now,clear);
   if(result.changed){this.ctx.storage.transactionSync(()=>{this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(state));if(result.reward&&["roughStone","roughDark","roughMoon"].includes(result.reward)){const stones=this.stones(a.name);p.materials[result.reward]=Math.max(0,(p.materials[result.reward]||0)-1);stones.stones.push(groundRough(crypto.getRandomValues(new Uint32Array(1))[0]));this.saveStones(a.name,stones);}this.save(a.name,p)});this.send(ws,{type:'leisureReward',key:result.reward,weight:result.weight,profile:p});}
   this.writeSocket(ws,a);this.send(ws,{type:'leisureState',session:leisureView(a.leisure)||null,ready:state.ready});
   if(result.animation)for(const peer of this.connections())if((this.readSocket(peer) as Player).map===map)this.send(peer,{type:'leisureAnimation',name:a.name,node:d.id,animation:result.animation,fish:result.reward,weight:result.weight});
   if(result.changed)for(const peer of this.connections())if((this.readSocket(peer) as Player).map===map)this.send(peer,{type:'leisureNodes',ready:state.ready});
   return;
  }
  if(d.type==='towerRune')return; // Retired input from an older client; never blocks floor completion.
  if(d.type==='dungeonMechanism'){
   if(!dungeon?.mechanisms||dungeon.ascensionJob||a.hp<=0)return;
   const control=DUNGEON_CONTROLS.find(c=>c.id===d.id&&c.stage===dungeon.stage);if(!control||!dungeonControlClear(a.x,a.y,a.z,control.x,2.7,control.z,map))return;
   const peers=this.connections().map(peer=>({ws:peer,p:peer===ws?a:this.readSocket(peer) as Player})).filter(v=>v.p.map===map);
   if(!useDungeonMechanism(dungeon.mechanisms,dungeon.stage,control.id,a,now,(x,z)=>peers.some(v=>v.p.hp>0&&Math.abs(v.p.x-x)<1.8&&Math.abs(v.p.z-z)<1.8)))return;
   const world=this.world(map);dungeon.gateZ=dungeonPuzzleGate(dungeon,world.monsters.some(m=>m.hp>0));if(control.type==='lever')dungeon.traps=[];
   setDungeonGeometry(map,dungeon.collapsed,dungeon.gateZ,dungeon.mechanisms,!!dungeon.tower,dungeon.artifact?.id);for(const m of world.monsters)if(blocked(m.x,m.z,1,map)){m.x=0;m.path=[]}
   this.dungeons().save(dungeon);this.persist(world);this.writeSocket(ws,a);
   for(const peer of peers)this.send(peer.ws,{type:'dungeonMechanismState',mechanisms:dungeon.mechanisms,gateZ:dungeon.gateZ});return;
  }
  if(d.type==='rotateMirror'){const m=map==='sanctum'?SANCTUM_MIRRORS.find(m=>m.id===d.id):undefined;if(m&&a.hp>0&&Math.hypot(m.x-a.x,m.z-a.z)<4&&now-(a.mirrorAt||0)>=250&&clear(a.x,a.y,a.z,m.x,ground(m.x,m.z)+3.5,m.z)){const next=structuredClone(this.optics());if(rotateSanctumMirror(next,m.id)){this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data','sanctumOptics',JSON.stringify(next));this.opticsCache=next;a.mirrorAt=now;for(const peer of this.allSockets())if((this.readSocket(peer) as Player|null)?.map===map)this.send(peer,{type:'sanctumOptics',optics:next})}}this.writeSocket(ws,a);return;}
  if(d.type==='absorbCrystal'){
   const c=map==='blight'?BLIGHT_CRYSTALS.find(c=>c.id===d.id):undefined,dir=Array.isArray(d.direction)?d.direction.map(Number):[],key='blightCrystals',row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0],ready:Record<string,number>=row?JSON.parse(row.data):{};
   if(c&&a.hp>0&&dir.length===3&&dir.every(Number.isFinite)&&Math.abs(Math.hypot(...dir)-1)<.05&&Math.hypot(c.x-a.x,c.z-a.z)<4&&(ready[c.id]||0)<=now&&clear(a.x,a.y,a.z,c.x,ground(c.x,c.z)+1.3,c.z)){
    const dx=c.x-a.x,dy=ground(c.x,c.z)+1.3-a.y,dz=c.z-a.z,distance=Math.hypot(dx,dy,dz);
    if((dx*dir[0]+dy*dir[1]+dz*dir[2])/Math.max(.1,distance)>.88){const p=this.read(a.name),xp=blightCrystalXP();ready[c.id]=now+180000;p.corrupted=!!p.corrupted||Math.random()<.2;if(p.corrupted)p.corruptedMap=map;a.corrupted=p.corrupted;gainXP(p,xp,false);const completed=advanceQuest(p,{kind:'absorb',map});this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(ready));this.save(a.name,p);this.syncQuestHealth(a,p);for(const peer of this.allSockets())if((this.readSocket(peer) as Player|null)?.map===map)this.send(peer,{type:'blightAbsorbFx',x:c.x,y:ground(c.x,c.z)+1.3,z:c.z,source:{x:a.x,y:a.y-.3,z:a.z}});this.send(ws,{type:'blightAbsorbed',id:c.id,xp,corrupted:a.corrupted,completed,profile:p});}
   }this.persistHealth(a);this.writeSocket(ws,a);return;
  }
  if(d.type==='blightDefend'){const p=this.read(a.name);if(map==='blight'&&a.hp>0&&currentQuest(p)?.id==='blight-defend'&&Math.hypot(a.x,a.z-275)<5&&!a.defenseUntil){a.defenseUntil=now+30000;const world=this.world(map);for(const [dx,dz]of [[-8,-7],[8,-7],[-8,7],[8,7]])if(world.monsters.length<36)world.monsters.push({...this.makeMonster('blight_stalker',100,dx,275+dz,1),map,temporary:true,expiresAt:now+60000,target:a.name});this.persist(world);}this.writeSocket(ws,a);return;}
  if(d.type==='mapInteract'){const o=mapObjects(map).find(o=>o.id===d.id),key='mapObjects:'+map,row=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?',key).toArray()[0],ready:Record<string,number>=row?JSON.parse(row.data):{};if(o&&canUseMapObject(a,o,now,ready[o.id]||0,clear)){const p=this.read(a.name),reward=grantMapObject(p,o.kind);ready[o.id]=now+180000;this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',key,JSON.stringify(ready));this.save(a.name,p);this.send(ws,{type:'mapObjectReward',id:o.id,readyAt:ready[o.id],reward,profile:p});for(const peer of this.allSockets())if(((this.readSocket(peer) as Player|null)?.map||'tribe')===map)this.send(peer,{type:'mapObjects',ready});}this.writeSocket(ws,a);return;}
  if(d.type==='branchMentor'){const p=this.read(a.name);if(p.level>=30&&p.profession&&map==='tribe'&&a.hp>0&&Math.hypot(a.x+10,a.z-14)<=7&&clear(a.x,a.y,a.z,-10,ground(-10,14)+1.5,14)){(p.branchGuides??={})[p.profession]=true;this.save(a.name,p);this.send(ws,{type:'branchGuided',profile:p});}return;}
  if(d.type==='mapSecret'){
   const secret=mapSecret(map),p=this.read(a.name);
   if(!secret||a.hp<=0||questState(p).step<=secret.index||Math.hypot(a.x-secret.x,a.z-secret.z)>2.6)return;
   if(!clear(a.x,a.y,a.z,secret.x,ground(secret.x,secret.z)+.5,secret.z))return;
   const progress=p.secrets?.[map];
   if(!progress){
    (p.secrets??={})[map]=1;
    this.save(a.name,p);
   }else if(progress===1&&d.choice===secret.story.answer){
    p.secrets![map]=2;
    this.save(a.name,p);
   }
   this.send(ws,{type:'mapSecret',profile:p,solved:p.secrets?.[map]===2,wrong:progress===1&&typeof d.choice==='number'&&d.choice!==secret.story.answer});
   return;
  }
  if(d.type==='artifactUse'){
   if(!this.sandbox()||!isAncientSandboxAccount(a.name)||a.hp<=0||a.drinking||a.forcedMotion||this.communityNoCombat(a))return;
   const profile=this.read(a.name),id=profile.artifactEquipped,stage=artifactStage(profile),r=runtime(a);if(!id||!stage)return;
   if(a.artifactCast||(r.cooldowns['artifactActive:'+id]||0)>now){this.send(ws,{type:'skillError',error:'神器冷却中 / Artifact cooling down'});return;}
   const direction=Array.isArray(d.direction)&&d.direction.length===3&&d.direction.every(Number.isFinite)?d.direction as number[]:null;if(!direction)return;
   const world=this.world(map),target=selectSkillTarget(a,direction,60,{...this.skillContext(ws,a,world.monsters,map),monsters:world.monsters.filter(m=>!m.dormant)});if(!target||target.id.startsWith('@player:')||target.hp<=0){this.send(ws,{type:'skillError',error:'请瞄准60米内可见的敌人 / Aim at a visible enemy within 60m'});return;}
   const base=meleeLevelBaseDamage(ancientBaseAttack(profile.level),equippedGear(profile,'weapon')?.damage||0);if(!(base>0))return;
   a.artifactCast={id,stage,map,started:now,next:now,step:0,base,x:target.x,y:(target.y||0)+(target.air||0),z:target.z,target:target.id,source:{x:a.x,y:a.y-1.7,z:a.z},direction,victims:this.world(map).monsters.filter(m=>m.hp<=0).map(m=>m.id)};r.cooldowns['artifactActive:'+id]=now+(ARTIFACT_ACTIVE_SECONDS[id]+ARTIFACT_ACTIVE_COOLDOWNS[id])*1000;
   for(const peer of this.connections())if(this.readSocket(peer)?.map===map)this.send(peer,{type:'artifactActive',id,stage,owner:a.name,started:now,x:target.x,y:(target.y||0)+(target.air||0),z:target.z,target:target.id,source:{x:a.x,y:a.y-1.7,z:a.z},direction});this.persistAbilities(a);this.writeSocket(ws,a);return;
  }
  if(d.type==='skinInspect'){if(a.hp>0&&ancientSkinProfession(a.skin||'')===a.profession&&!a.drinking){a.skinInspectAt=a.skinInspectAt&&now-a.skinInspectAt<ancientSkinInspectionDuration(a.skin)?undefined:now;this.writeSocket(ws,a);}return;}
  if(d.type==='questTalk'||d.type==='questAccept'){const p=this.read(a.name),npc=String(d.npc||''),q=currentQuest(p);if(q&&questCanTalk(p,npc,a,(ax,az,bx,bz)=>clear(ax,ground(ax,az)+1.5,az,bx,ground(bx,bz)+1.5,bz))){if(d.type==='questTalk')this.send(ws,{type:'questDialogue',id:q.id,npc,profile:p});else if(d.id===q.id){if(q.resonance){this.startTerminusResonance(ws,a,p,q);return;}if(q.terminusCore!==undefined){if(map!=='terminus'||!TERMINUS_RECORDS.every(id=>p.terminus?.records?.[id])){this.send(ws,{type:'questSync',profile:p});return;}p.terminus!.cores=(p.terminus!.cores||0)|(1<<q.terminusCore);const state=this.chapterState(map);state.terminusCores=(state.terminusCores||0)|(1<<q.terminusCore);this.saveChapterState(map,state);}const feature=questChapterFeature(map,npc);if(feature)this.saveChapterState(map,useChapterFeature(this.chapterState(map),feature,true));const completed=advanceQuest(p,{kind:'talk',npc,map});this.save(a.name,p);this.syncQuestHealth(a,p);this.send(ws,{type:'questUpdate',profile:p,completed});}else this.send(ws,{type:'questSync',profile:p});}else this.send(ws,{type:'questSync',profile:p});this.persistAbilities(a);this.persistHealth(a);this.writeSocket(ws,a);return;}
  if(['skill','slot','auxShot','melee','respawn'].includes(String(d.type))){delete a.leisure;delete a.skinInspectAt;}
  if(d.type==='skill'||d.type==='slot'||d.type==='auxShot'){const p=this.read(a.name),oldPosition={x:a.x,y:a.y,z:a.z},oldHealth=a.hp,world=this.world(map),c=this.skillContext(ws,a,world.monsters,map);let error:string|null|undefined;if(d.type==='skill'){
   const skill=String(d.id||'');
   const route=advancementRoute(p);
   const slot=advancementCastKey(skill);
   const advancedRewind=slot==='Z'&&(route?.id==='time-sovereign'||route?.id==='time-weaver');
   const rewind=advancedRewind?a.skillRuntime?.advancedTime?.rewind:a.skillRuntime?.fusion?.rewind;
   const rewindReady=rewind!==undefined&&rewind.until>now;
   error=castAncientSkill(a,p,skill,d.direction,c,now);
   if(!error&&p.profession==='chrono'&&passiveLevel(p,1)&&
    (skill==='chronoshift'||skill==='rewind'||slot==='Q'||slot==='Z')){
    runtime(a).effects.temporalBuffer={until:now+4000,level:1};
   }
   if(!error&&skill==='raiseSkeleton'&&!communityId(map)){
    const upgraded=awardMastery(p,skill,3);
    this.save(a.name,p);
    this.send(ws,{type:'profile',profile:p});
    if(upgraded)this.send(ws,{type:'skillMastery',id:skill});
   }
   if(!error&&skill==='timeflow'&&a.hp>oldHealth&&world.monsters.some(m=>m.hp>0&&Math.min(Math.hypot(m.x-a.x,m.z-a.z),Math.hypot(m.x-oldPosition.x,m.z-oldPosition.z))<35)){const latest=this.read(a.name),up=awardMastery(latest,skill,Math.max(1,Math.ceil((a.hp-oldHealth)/(a.maxHp||100)*5)));this.save(a.name,latest);this.send(ws,{type:'profile',profile:latest});if(up)this.send(ws,{type:'skillMastery',id:skill});}
   if(!error&&dungeon?.artifact&&dungeon.status==='active'){
    const skills=dungeon.artifact.skills??=[];
    const credited=slot&&route?'advancement:'+route.id+':'+slot:Object.hasOwn(SKILLS,skill)?skill:'';
    const rewindFinished=rewindReady&&(advancedRewind?!a.skillRuntime?.advancedTime?.rewind:skill==='rewind'&&!a.skillRuntime?.fusion?.rewind);
    let changed=false;
    if(credited&&!skills.includes(credited)){skills.push(credited);changed=true;}
    if(dungeon.artifact.id==='hourglass'&&rewindFinished&&(dungeon.artifact.revision!==2||a.hp>oldHealth||Math.hypot(a.x-oldPosition.x,a.z-oldPosition.z)>.5||Math.abs(a.y-oldPosition.y)>.3)&&!dungeon.artifact.rewound){dungeon.artifact.rewound=true;changed=true;}
    if(changed)this.dungeons().save(dungeon);
   }
  }else if(d.type==='auxShot')error=ancientAuxShot(a,p,d.direction,c,now);else{const slot=Number(d.slot),r=runtime(a);if(slot===1)r.mode=1;else if(!a.advancement&&!activeSkill(a,'transform',now)&&p.profession==='summoner'&&(slot===2&&r.summon))r.mode=slot;}if(optics&&!optics.opened&&sanctumGateCrosses(oldPosition.x,oldPosition.z,a.x,a.z))Object.assign(a,oldPosition);if(dungeon&&dungeonRubbleBlocked(dungeon,a.x,a.z)){const safe=dungeon.positions[a.name];if(safe){a.x=safe.x;a.z=safe.z}}if(!error&&d.type==='skill'&&(a.x!==oldPosition.x||a.y!==oldPosition.y||a.z!==oldPosition.z))this.send(ws,{type:'skillDash',x:a.x,y:a.y,z:a.z});if(error)this.send(ws,{type:'skillError',error});else if(d.type==='skill'){for(const peer of this.allSockets())if((this.readSocket(peer) as Player|null)?.map===map)this.send(peer,{type:'skillGesture',owner:a.name,id:String(d.id),holy:!!a.holy});const latest=this.read(a.name),completed=advanceQuest(latest,{kind:'skill',id:String(d.id||''),map});if(completed.length){this.save(a.name,latest);this.syncQuestHealth(a,latest);this.send(ws,{type:'questUpdate',profile:latest,completed})}}this.persist(world);c.flush();this.persistAbilities(a);this.persistHealth(a);this.writeSocket(ws,a);return;}
  if(['melee','skill','auxShot','skillMode','leisureStart'].includes(String(d.type)))delete a.jadeDisplay;
  if(d.type==='move'&&a.forcedMotion){a.seen=now;this.writeSocket(ws,a);return;}
  if(d.type==='move'&&a.hp>0&&this.testAccount(a.name)&&a.testFlight===true){
   const x=Number(d.x),y=Number(d.y),z=Number(d.z),yaw=Number(d.yaw),seq=Number(d.seq);if(!Number.isSafeInteger(seq)||seq<=(a.moveSeq??0))return;
   a.moveCredit=ancientMoveCredit(a.moveCredit??2,(now-a.lastMove)/1000,3.2);const distance=Math.hypot(x-a.x,y-a.y,z-a.z);
   if([x,y,z,yaw].every(Number.isFinite)&&Math.abs(x)<=10000&&Math.abs(z)<=10000&&y>=1.7&&y<=600&&distance<=a.moveCredit+.05){Object.assign(a,{x,y,z,yaw});a.moveCredit=Math.max(0,a.moveCredit-distance)}a.moveSeq=seq;a.lastMove=now;this.persistPosition(a);this.writeSocket(ws,a);
   for(const peer of this.allSockets())if(peer!==ws&&(this.readSocket(peer)?.map||'tribe')===map)this.send(peer,{type:'playerMove',name:a.name,x:a.x,y:a.y,z:a.z,yaw:a.yaw,seq:a.moveSeq});return;
  }
  if(d.type==='move'&&a.hp>0){const riding=this.testAccount(a.name)&&a.testFlight===true||a.advancement==='blademaster'&&a.skillRuntime?.advancedSword?.map===map&&Math.max(a.skillRuntime.advancedSword.flightUntil||0,a.skillRuntime.advancedSword.formUntil||0)>now;const flightRecovery=a.advancement==='blademaster'&&!!(a.skillRuntime?.advancedSword?.flightUntil||a.skillRuntime?.advancedSword?.formUntil);if(communityId(map)){const carry=communityPlatformCarry(map,{x:a.x,y:a.y-1.7,z:a.z},now/1000-Math.min(.25,Math.max(0,(now-a.lastMove)/1000)),now/1000);if(!communityBlocked(map,a.x+carry.x,a.z+carry.z,.6,a.y-1.7+carry.y)){a.x+=carry.x;a.y+=carry.y;a.z+=carry.z}}const x=Number(d.x),z=Number(d.z),y=Number(d.y),yaw=Number(d.yaw),seq=Number(d.seq),distance=Math.hypot(x-a.x,z-a.z);if(Number.isSafeInteger(seq)&&seq<=(a.moveSeq??0))return;let accepted=false;if((a.pvpEffects?.timeDistortion?.until||0)>now)a.moveCredit=0;a.moveCredit=ancientMoveCredit(a.moveCredit??2,(now-a.lastMove)/1000,((a.pvpEffects?.timeDistortion?.until||0)>now?0:1)*(riding?1.5:1)*chapterMovementScale(map,a.x,a.z)*skillSpeedMultiplier(a,now)*((a.hinderedUntil||0)>now?.8:1)*(1+(a.gearSpeed||0))*(communityId(map)?a.mapModifiers?.speed??1:1));if(!((a.pvpEffects?.timeDistortion?.until||0)>now&&distance>.001)&&[x,z,y,yaw].every(Number.isFinite)&&distance<=a.moveCredit+.05&&(!dungeon||!dungeonRubbleBlocked(dungeon,x,z))&&(!optics||optics.opened||!sanctumGateCrosses(a.x,a.z,x,z))&&!blocked(x,z,.6,map,Math.max(a.y,y)-1.7)&&y>=(communityId(map)?communityPlayerHeight(map,x,z,Math.max(a.y,y)-1.7,.02):ancientMapHeight(map,x,z,Math.max(a.y,y)-1.7))+1.65&&y<=(riding?a.y+Math.min(1,Math.max(0,(now-a.lastMove)/1000))*20+.3:Math.max(flightRecovery?a.y:0,ancientMapHeight(map,x,z,a.y-1.7)+1.7+2.8*(communityId(map)?a.mapModifiers?.jump??1:1)**2,communityId(map)||map==='city'||map==='blight'||map==='sanctum'?a.y+.25:0))&&(map!=='city'||y<=cityCeiling(x,z,a.y-1.7)-.2)&&ancientMovementPath(a.x,a.z,x,z,map,Math.max(a.y,y)-1.7)){accepted=true;a.x=x;a.z=z;a.y=y;a.yaw=yaw;a.moveCredit=Math.max(0,a.moveCredit-distance)}if(Number.isSafeInteger(seq)&&seq>(a.moveSeq??0))a.moveSeq=seq;a.lastMove=now;if([x,y,z].every(Number.isFinite)){const stall=movementStall(a.movementStall,{x,y,z},accepted,now);a.movementStall=stall.state;if(stall.recover&&!riding){let area:((x:number,z:number)=>boolean)|undefined;if(communityId(map)){const definition=getCommunityMap(map);for(const o of definition?.objects||[]){const b=communityModelBounds(o.model,o.w,o.h,o.d,o.rotation);if(a.x>=o.x+b.minX&&a.x<=o.x+b.maxX&&a.z>=o.z+b.minZ&&a.z<=o.z+b.maxZ){area=(x,z)=>x>=o.x+b.minX&&x<=o.x+b.maxX&&z>=o.z+b.minZ&&z<=o.z+b.maxZ;break}}}const currentFloor=ancientMapHeight(map,a.x,a.z,a.y-1.7-(communityId(map)?.49:0)),alreadySafe=Math.abs(a.y-1.7-currentFloor)<.12&&!blocked(a.x,a.z,.65,map,currentFloor);let safe=alreadySafe?{x:a.x,y:currentFloor+1.7,z:a.z}:nearestRecovery(a,(sx,sz,feet)=>ancientMapHeight(map,sx,sz,feet),(sx,sz,feet)=>blocked(sx,sz,.65,map,feet)||ancientMapHeight(map,sx,sz,feet+.04)>feet+.5,area);if(!safe&&communityId(map)){const spawn=getCommunityMap(map)?.spawn;if(spawn&&!blocked(spawn.x,spawn.z,.65,map,0))safe={x:spawn.x,y:ancientMapHeight(map,spawn.x,spawn.z,0)+1.7,z:spawn.z}}if(safe){Object.assign(a,safe);a.moveCredit=2;this.send(ws,{type:'mapResize',...safe})}}}}
  if(d.type==='move'){this.scriptEvent(ws,a);this.persistPosition(a);this.writeSocket(ws,a);for(const peer of this.allSockets()){if(peer===ws)continue;const p=this.socketIdentity(peer);if(p&&p.map===map)this.send(peer,{type:'playerMove',name:a.name,x:a.x,y:a.y,z:a.z,yaw:a.yaw,seq:a.moveSeq});}return;}
  if(ancientFirearmsEnabled()&&d.type==='reload'&&a.hp>0&&a.ammo<GUNS[a.weapon.gun].mag&&!a.reloadAt)a.reloadAt=now+GUNS[a.weapon.gun].reload;
  if(!dungeon&&d.type==='respawn'&&a.hp<=0&&now-a.deadAt>=3000){const definition=communityId(map)?this.community().load(communityId(map)):null,checkpoint=definition?this.mapRuntime().checkpoint(definition,a):null;a.x=checkpoint?.x??(definition?definition.spawn.x:rand(-8,8));a.z=checkpoint?.z??(definition?definition.spawn.z:10);a.maxHp=a.mapModifiers?.health||ancientProfileHealth(this.read(a.name));a.hp=a.maxHp;a.moveCredit=2;a.lastMove=now;a.y=(checkpoint?.y??(definition?communityHeight(map,a.x,a.z,500):0))+1.7;delete a.forcedMotion;a.testFlight=this.testAccount(a.name)&&this.read(a.name).testFlight===true;a.reloadAt=0;a.ammo=GUNS[a.weapon.gun].mag;this.scriptEvent(ws,a,'respawn');this.send(ws,{type:'respawn',you:a})}
  if(d.type==='melee'&&a.hp>0&&!activeSkill(a,'transform',now)&&runtime(a).mode===1){const p=this.read(a.name),damage=ancientMeleeDamage(p);if(damage>0&&now-a.lastShot>=ancientMeleeInterval(p)*skillFireMultiplier(a,now)-4){const world=this.world(map),c=this.skillContext(ws,a,world.monsters,map),hit=selectSkillTarget(a,d.direction,4.5,c);a.lastShot=now;if(hit){const def=equippedGear(p,'weapon')!,boost=hit.hp/hit.maxHp<.3?1+(def.execute||0):1,crit=rollAncientMeleeCritical(p);if(hit.id.startsWith('@player:'))c.damage(hit,damage*boost*skillDamageMultiplier(a,now)*crit.multiplier,undefined,'melee',crit.critical);else this.damageMonster(ws,a,hit as Monster,damage*boost*skillDamageMultiplier(a,now)*crit.multiplier,'body',a.name,'weapon',undefined,world.monsters,crit.critical);const slow=def.slow?Math.min(.7,def.slow+ancientGearStats(p).slow):0;if(slow){hit.slow=slow*(ANCIENT_KINDS[hit.kind]?.boss||hit.kind==='chief'||hit.kind==='lord'?.5:1);hit.slowUntil=now+2000}c.flush();this.persist(world)}for(const peer of this.allSockets())if(peer!==ws&&((this.readSocket(peer) as Player|null)?.map||'tribe')===map)this.send(peer,{type:'melee',name:a.name});}}
  if(ancientFirearmsEnabled()&&d.type==='shot'&&!activeSkill(a,'transform',now)&&(runtime(a).mode===1)&&a.hp>0&&!a.reloadAt&&a.ammo>0&&now-a.lastShot>=GUNS[a.weapon.gun].interval*skillFireMultiplier(a,now)-4){a.lastShot=now;a.ammo--;const world=this.world(map),dir=Array.isArray(d.direction)?d.direction.map(Number):[];if(dir.length===3&&dir.every(Number.isFinite)&&Math.abs(Math.hypot(...dir)-1)<.05){const g=GUNS[a.weapon.gun],candidates=world.monsters.filter(m=>m.hp>0).map(m=>{const size=ANCIENT_KINDS[m.kind]?.size??(m.kind==='lord'?3.4:m.kind==='chief'?2.7:1),base=ground(m.x,m.z),height=m.kind==='grox'?1.65:m.kind==='hunter'?2.1:size*1.65;const dx=m.x-a.x,dy=base+height*.5-a.y,dz=m.z-a.z,t=dx*dir[0]+dy*dir[1]+dz*dir[2];return {m,size,height,t,hitY:a.y+dir[1]*t-base,off:Math.hypot(dx-dir[0]*t,dz-dir[2]*t)}}).filter(c=>c.t>0&&c.t<=g.range&&c.off<c.size*.55&&c.hitY>=0&&c.hitY<=c.height&&clear(a.x,a.y,a.z,c.m.x,c.hitY+ground(c.m.x,c.m.z),c.m.z)).sort((u,v)=>u.t-v.t);const hit=candidates[0];if(hit){const zone=hit.hitY>hit.height*.78?'head':hit.off>hit.size*.34?'arm':'body',damage=weaponDamage(a.weapon,zone)*(g.pellets?Math.max(1,Math.floor(g.pellets*(1-hit.t/g.range))):1);this.damageMonster(ws,a,hit.m,damage*skillDamageMultiplier(a,now),zone);this.persist(world)}}for(const peer of this.allSockets())if(peer!==ws&&((this.readSocket(peer) as Player|null)?.map||'tribe')===map)this.send(peer,{type:'shot',name:a.name,x:a.x,y:a.y,z:a.z,direction:dir});}
  this.persistAbilities(a);this.persistHealth(a);this.persistPosition(a);this.writeSocket(ws,a);
 }
 private puzzleSettledDay='';
 private settlePuzzleDay(now:number){
  const day=irvineDay(now);
  if(this.puzzleSettledDay===day)return;
  this.ctx.storage.transactionSync(()=>settlePuzzleRanking(this.ctx.storage.sql,now));
  this.puzzleSettledDay=day;
 }
 async alarm(){
  try{try{this.settlePuzzleDay(Date.now());this.ctx.storage.transactionSync(()=>{flushPlaySessions(this.ctx.storage.sql);this.community().settle()})}catch(error){console.error('ancient_settlement_failed',error instanceof Error?error.message:String(error))}const maps=new Set(this.connections().map(ws=>(this.readSocket(ws) as Player|null)?.map||'tribe'));for(const map of maps){const started=Date.now();try{await this.tickMap(map)}catch(error){console.error(JSON.stringify({event:'ancient_tick_failed',map,error:error instanceof Error?error.message:String(error)}))}finally{const durationMs=Date.now()-started;if(durationMs>=100)console.warn(JSON.stringify({event:'ancient_slow_tick',map:communityId(map)?'community':isDungeonMap(map)?'dungeon':cityMap(map),durationMs}));}}}
  finally{this.battleStore?.flush();await this.ctx.storage.setAlarm(this.connections().length?Date.now()+200:nextIrvineMidnight(Date.now()))}
 }
 private findMobRespawn(m:Monster,map:string,players:Player[]){for(const [dx,dz]of [[0,0],[10,0],[-10,0],[0,10],[0,-10],[12,8],[-12,8],[12,-8],[-12,-8],[0,18],[0,-18]]){const x=m.homeX+dx,z=m.homeZ+dz;if(((dx||dz)||map==='forest')&&!wanderAllowed(map,m.region,x,z))continue;if(!(communityId(map)?communityBlocked(map,x,z,.65,m.homeY||0,'monster'):blocked(x,z,1.8,map,m.homeY))&&(!communityId(map)||Math.abs(communityHeight(map,x,z,m.homeY||0,'monster')-(m.homeY||0))<.5)&&safeMobRespawn(x,z,players))return {x,z};}return undefined;}
 private chapterPathBudget=2;
 private async tickMap(map:string){this.chapterPathBudget=2;this.syncCommunityOptics(map);const ground=(x:number,z:number)=>{const mob=communityId(map)?world.monsters.find(m=>m.x===x&&m.z===z):undefined,player=communityId(map)?pairs.find(v=>v.p.x===x&&v.p.z===z)?.p:undefined;return ancientMapHeight(map,x,z,mob?.y??(player?player.y-1.7:undefined))};const clear=(ax:number,ay:number,az:number,bx:number,by:number,bz:number)=>lineClear(ax,ay,az,bx,by,bz,map)&&(map!=='sanctum'||this.optics().opened||!sanctumGateCrosses(ax,az,bx,bz));const now=Date.now(),optics=map==='sanctum'?this.optics():undefined,world=this.world(map),dt=Math.min(.5,(now-world.tick)/1000),pairs=this.connections().map(ws=>({ws,p:this.readSocket(ws) as Player|null})).filter((v):v is {ws:WebSocket;p:Player}=>!!v.p&&(v.p.map||'tribe')===map);const dungeon=this.dungeonFor(map);for(const {ws,p}of pairs){if(map==='tribe'&&p.tribeLayout!==TRIBE_LAYOUT){this.ensureTribeLayout(p);this.send(ws,{type:'mapResize',x:p.x,y:p.y,z:p.z})}if(map==='tribe'&&blocked(p.x,p.z,.6,'tribe',p.y-1.7)){Object.assign(p,tribeSafePosition(p.x,p.z,.6));p.y=1.7}if(now-p.seen>15000){if(p.connectionId)endPlaySession(this.ctx.storage.sql,p.name,p.connectionId,false,p.seen);this.persistPosition(p);this.persistHealth(p);this.persistAbilities(p);this.writeSocket(ws,null);ws.close(1000,'Idle');continue}if(!p.maxHp)ancientSyncHealth(p,this.read(p.name).level);if(p.reloadAt&&now>=p.reloadAt){p.ammo=GUNS[p.weapon.gun].mag;p.reloadAt=0}}
  for(let i=pairs.length-1;i>=0;i--)if(!this.readSocket(pairs[i].ws))pairs.splice(i,1);for(const {p}of pairs)this.research().observe(p.name,world.monsters,p,now);
  if(map==='tribe'||map==='terminus'||map==='origin')for(const mob of world.monsters){
   const radius=mob.dormant?95:115;
   const x=mob.hp>0?mob.x:mob.homeX,z=mob.hp>0?mob.z:mob.homeZ;
   const pending=mob.strikes?.length||mob.dots?.length||mob.authorityCurse||mob.resonanceOwner||(mob.frozenUntil||0)>now;
   if(!mob.temporary&&!pending&&!pairs.some(({p})=>(p.x-x)**2+(p.z-z)**2<=radius**2)){
    mob.dormant=true;
    mob.target='';
    mob.action='idle';
    delete mob.attackWindup;
    delete mob.bossCast;
   }else delete mob.dormant;
  }
  // Retain accepted hits through slow ticks, but never accumulate abandoned casts.
  const casters=new Set(pairs.map(v=>v.p.name));
  for(const m of world.monsters){if(m.strikes)m.strikes=m.strikes.filter(v=>casters.has(v.owner));if(m.dots)m.dots=m.dots.filter(v=>casters.has(v.owner));}
  for(const {ws,p:a}of pairs){if(a.puzzleTitle&&a.puzzleTitle.expires<=now){const profile=this.read(a.name);this.syncQuestHealth(a,profile);this.send(ws,{type:'profile',profile});}if(a.leisure){const n=LEISURE_NODES.find(n=>n.id===a.leisure!.node);if(activeSkill(a,'transform',now)||activeBossForm(a,now)||(a.skillRuntime?.mode||1)!==1||!n||a.leisure.expires<=now||!leisureNear(a,n,(...v)=>lineClear(...v,map)))delete a.leisure;}const p=this.read(a.name);if(optics?.opened&&currentQuest(p)?.kind==='mirrors'){const completed=advanceQuest(p,{kind:'mirrors',map});this.save(a.name,p);this.send(ws,{type:'questUpdate',profile:p,completed})}this.syncQuestHealth(a,p);if(!dungeon||dungeon.status==='active'&&!dungeon.fallen.includes(a.name)){
   tickAncientSkills(a,p,this.skillContext(ws,a,world.monsters,map,pairs),dt,now);
   if(p.profession==='necromancer'&&a.hp>0&&!communityId(map)&&passiveLevel(p,0)){
    const r=runtime(a),state=r.advancedSummon??={map,reserve:[],legion:[]};
    const level=masteryLevel(p,'raiseSkeleton'),interval=Math.max(500,2200/(1+(passiveLevel(p,0)-1)*.17));
    if(state.map===map){
     state.autoRaiseAt=Math.min(state.autoRaiseAt??now+interval,now+interval);
     if(now>=state.autoRaiseAt){
      state.autoRaiseAt=now+interval;
      if((state.reserveCount||0)+state.reserve.length<level**2){
       state.reserveCount=(state.reserveCount||0)+1;
       state.reservePower=(state.reservePower||0)+1+(level-1)*.055;
       this.creditFusionPassive(a,p,0,1);
      }
     }
    }
   }
  }}
  for(const {p}of pairs)if(p.hp<=0)clearPendingSkillDamage(p.name,[...world.monsters,...pairs.map(v=>v.p.pvpEffects).filter((v):v is Partial<SkillMonster>=>!!v)]);
  const summonBodies=pairs.flatMap(({p})=>{
   if(p.hp<=0)return [];
   const summon=p.skillRuntime?.summon,legion=p.skillRuntime?.advancedSummon;
   const active:{position:{x:number;z:number};floor:number;radius:number}[]=summon&&summon.hp>0&&summon.until>now?[{position:summon,floor:ground(summon.x,summon.z),radius:.68}]:[];
   if(legion?.map===map)for(const skeleton of legion.legion)if(skeleton.until>now&&skeleton.hp!==0){
    active.push({position:skeleton,floor:ground(skeleton.x,skeleton.z),radius:.35*(skeleton.merged?skeletonBodyScale(skeleton.merged):1)});
   }
   return active;
  });
  const monsterBodies=()=>world.monsters.filter(m=>m.hp>0&&!m.dormant).map(m=>({
   position:m,floor:combatBodyFeet(m,ground(m.x,m.z)),radius:ancientHitbox(m.kind).radius,
  }));
  const separateUnits=()=>spaceAncientUnits([...monsterBodies(),...summonBodies],(body,x,z)=>
   communityId(map)?!communityBlocked(map,x,z,body.radius,body.floor,'monster')&&communityLineWalk(map,body.position.x,body.position.z,x,z,body.radius,body.floor,'monster'):
   !blocked(x,z,body.radius,map,body.floor)&&clear(body.position.x,body.floor+.5,body.position.z,x,body.floor+.5,z));
  separateUnits();
  const pets=pairs.flatMap(({p:owner,ws})=>{
   if(owner.hp<=0)return [];
   const create=(id:string,x:number,z:number,hp:number,maxHp:number,storeHealth:(hp:number)=>void)=>({
    summonOwner:owner.name,ws,storeHealth,
    p:{...owner,name:id,x,z,y:ground(x,z)+1.4,hp,maxHp,skillRuntime:undefined},
   });
   const summon=owner.skillRuntime?.summon;
   const targets=summon&&summon.hp>0&&summon.until>now?[create('@pet:'+owner.name,summon.x,summon.z,summon.hp,summon.maxHp,hp=>{summon.hp=hp;})]:[];
   const state=owner.skillRuntime?.advancedSummon;
   if(owner.profession==='necromancer'&&state?.map===map){
    for(const squad of state.legion){
     if(squad.until<=now||squad.hp===0)continue;
     const count=squad.count??1;
     const unitHp=squad.unitHp??=Math.max(1,Math.floor((owner.maxHp||100)*.1));
     const before=squad.hp??unitHp*count;
     targets.push(create('@skeleton:'+owner.name+':'+squad.slot,squad.x,squad.z,before,unitHp*count,hp=>{
      if(hp<before)this.hurtSkeletonSquad(owner,squad,before-hp,now);
     }));
    }
   }
   return targets;
  });
  for(const {p}of pairs)tickForcedMotion(p,now,(x,z,feet)=>blocked(x,z,.6,map,feet)||!!dungeon&&dungeonRubbleBlocked(dungeon,x,z)||!!optics&&!optics.opened&&sanctumGateCrosses(p.x,p.z,x,z));const combatPairs=[...pairs,...pets];
  if(map==='forest')for(const [i,m]of world.monsters.entries())if(!isAncientBoss(m.kind)&&Math.hypot(m.homeX-25.5,m.homeZ-165)<11){m.homeX=-4-(i%3)*4;m.homeZ=150+(i%6)*5;delete m.wander;if(!m.target){m.x=m.homeX;m.z=m.homeZ;}}
  const communityAI=communityId(map)?communityAIUpdates(world.monsters,pairs.map(({p})=>p),now,dt):null;
  const sandboxArtifacts=this.sandbox();if(sandboxArtifacts)for(const {ws,p:a}of pairs){const cast=a.artifactCast;if(!cast)continue;if(a.hp<=0||cast.map!==map){delete a.artifactCast;continue;}cast.source={x:a.x,y:a.y-1.7,z:a.z};const tracked=world.monsters.find(m=>m.id===cast.target&&m.hp>0);if(tracked){cast.x=tracked.x;cast.y=(tracked.y||0)+(tracked.air||0);cast.z=tracked.z;}const done=tickArtifactCast(cast,world.monsters,now,a.name,(m,n)=>this.damageMonster(ws,a,m as Monster,n,'body',a.name,'skill','artifact:active:'+cast.id,world.monsters));if(done){runtime(a).cooldowns['artifactActive:'+cast.id]=Math.max(runtime(a).cooldowns['artifactActive:'+cast.id]||0,now+ARTIFACT_ACTIVE_COOLDOWNS[cast.id]*1000);delete a.artifactCast;}}
  let mobRespawns=0;const livingByRegion=tribeRespawnFloor(world.monsters,isAncientBoss);prepareBestiary(map==='tribe'?world.monsters.filter(m=>!m.dormant):communityAI?world.monsters.filter(m=>communityAI.has(m.id)):world.monsters,now,(ax,az,bx,bz)=>clear(ax,ground(ax,az)+1.5,az,bx,ground(bx,bz)+1.5,bz));world.monsters=world.monsters.filter(m=>!m.temporary||(m.hp>0&&(m.expiresAt||0)>now));for(const m of world.monsters){restoreAuthorityAttributes(m,now);if(dungeon?.authority){m.action='idle';continue;}if(m.dormant)continue;if(sandboxArtifacts&&((m as Monster&{artifactHoldUntil?:number}).artifactHoldUntil||0)>now){m.action='idle';delete m.attackWindup;delete m.bossCast;continue;}if(m.judgment&&m.judgment.until<=now){m.maxHp=m.judgment.maxHp;delete m.judgment}if(m.charm&&m.charm.until<=now)delete m.charm;if(m.hp>0&&m.charm){m.action='idle';continue}if((m.frozenUntil||0)>now&&!isAncientBoss(m.kind))continue;if(m.frozenUntil&&m.frozenUntil<=now){delete m.frozenUntil;const queued=m.frozenDamage;delete m.frozenDamage;for(const hit of queued||[]){const caster=pairs.find(v=>v.p.name===hit.owner);if(caster)this.damageMonster(caster.ws,caster.p,m,hit.amount,'body',hit.owner,'skill',hit.attack,world.monsters);}}if(m.kind==='noble_echo'&&(!m.patron||!world.monsters.some(v=>v.id===m.patron&&v.hp>0))){m.hp=0;m.respawnAt=Number.MAX_SAFE_INTEGER;}if(dungeon&&(dungeon.status!=='active'))continue;if(m.hp<=0){delete m.special;delete m.recoverUntil;delete m.linked;delete m.attackWindup;delete m.bossCast;m.target='';const floorNeeded=map==='tribe'&&!m.temporary&&!isAncientBoss(m.kind)&&(livingByRegion[m.region]||0)<6;const spawnPoint=isAncientBoss(m.kind)?{x:m.homeX,z:m.homeZ}:(now>=m.respawnAt||floorNeeded)?this.findMobRespawn(m,map,pairs.map(v=>v.p)):undefined;if(!dungeon&&(now>=m.respawnAt||floorNeeded)&&(isAncientBoss(m.kind)||mobRespawns<(map==='tribe'?6:2)&&!!spawnPoint)){if(!isAncientBoss(m.kind)){mobRespawns++;livingByRegion[m.region]=(livingByRegion[m.region]||0)+1;}m.hp=m.maxHp;delete m.masteryDamage;delete m.masteryMarks;delete m.contributionsForMastery;m.x=spawnPoint!.x;m.z=spawnPoint!.z;if(communityId(map))m.y=m.homeY||0;m.action='idle';delete m.timeDistortion;delete m.temporalDisorder;delete m.temporalSlowUntil;delete m.authorityCurse;delete m.authorityFracture;delete m.authorityDeprivedUntil;delete m.authorityOriginalHp;delete m.wander;m.wanderAt=now+1000+Math.random()*5000;m.attackAt=0;m.bossStep=0;m.dots=[];m.strikes=[];m.contributions=[];m.slowUntil=m.weakUntil=m.vulnerableUntil=0}continue}const aiDt=communityAI?.get(m.id)??dt;if(communityAI&&!communityAI.has(m.id))continue;if(dungeon?.hunt&&tickBeaconRaider(m,dungeon,dt,now,(x,z,step)=>this.moveMonster(m,x,z,step)))continue;if(m.spawnLeash&&Math.hypot(m.x-m.homeX,m.z-m.homeZ)>m.spawnLeash){m.target='';this.moveMonster(m,m.homeX,m.homeZ,aiDt*5);m.action='walk';continue}const target=ancientTarget(m,m.spawnAggro?combatPairs.filter(pair=>Math.hypot(pair.p.x-m.x,pair.p.z-m.z)<=m.spawnAggro!||pair.p.name===m.target):combatPairs);if(!target){delete m.attackWindup;delete m.bossCast;m.target='';m.action='idle';if(m.spawnPatrol?.length){const point=m.spawnPatrol[(m.patrolIndex||0)%m.spawnPatrol.length];if(Math.hypot(point.x-m.x,point.z-m.z)<1)m.patrolIndex=((m.patrolIndex||0)+1)%m.spawnPatrol.length;else this.moveMonster(m,point.x,point.z,aiDt*3)}else if(!dungeon&&!isAncientBoss(m.kind)&&!m.temporary){tickWander(m,map,now,aiDt,(x,z)=>communityId(map)?communityBlocked(map,x,z,.65,m.y||0,'monster')||!communityLineWalk(map,m.x,m.z,x,z,.65,m.y||0,'monster'):blocked(x,z,1,map,m.y));if(communityId(map))m.y=communityHeight(map,m.x,m.z,m.y||0,'monster')}else if(Math.hypot(m.x-m.homeX,m.z-m.homeZ)>1)this.moveMonster(m,m.homeX,m.homeZ,aiDt*2);continue}delete m.wander;m.wanderAt=now+2000;m.target=target.p.name;if(!m.attackWindup&&tickBestiary(m,target.p,{now,dt:aiDt,monsters:world.monsters,victims:combatPairs.map(v=>v.p),ground,solid:(x,z,feet)=>communityId(map)?communityBlocked(map,x,z,1,feet||0,'monster'):blocked(x,z,1,map,feet),clear:(ax,az,bx,bz)=>clear(ax,ground(ax,az)+1.5,az,bx,ground(bx,bz)+1.5,bz),move:(v,x,z,amount)=>this.moveMonster(v as Monster,x,z,amount),hit:(v,p,power)=>{this.applyMapDamage(p,ancientMonsterDamage(v.kind,v.level)*power*monsterOutgoing(v as Monster,now),{type:'monster',kind:v.kind,monsterId:v.id,title:(v as Monster).title,level:v.level,attack:(v as Monster).special?.id||'melee'},now)},pull:(p,x,z)=>{const dx=x-p.x,dz=z-p.z,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.2));let tx=p.x,tz=p.z;for(let i=1;i<=n;i++){const nx=p.x+dx*i/n,nz=p.z+dz*i/n;if(blocked(nx,nz,.6,map))break;tx=nx;tz=nz}for(const {ws,p:a}of pairs)if(a.name===p.name){const motion=beginForcedMotion(a,{x:tx,y:ground(tx,tz)+1.7,z:tz},now);a.moveCredit=2;this.send(ws,{type:'forcedMotion',motion})}},fx:(v,id,stage,areas,started,hitAt,extra)=>{for(const {ws}of pairs)this.send(ws,{type:'bestiaryFx',boss:v.id,kind:v.kind,id,stage,areas,started,hitAt,...extra})}}))continue;if(isAncientBoss(m.kind)&&tickAncientBoss(m,target.p,now,(stage,c)=>{for(const {ws}of pairs)this.send(ws,{type:'bossFx',stage,boss:m.id,...c})},c=>{if(!dungeon?.tower&&c.id==='blightMuster'&&world.monsters.length<36){for(const [dx,dz]of [[-6,0],[6,0],[0,7]]){const x=m.x+dx,z=m.z+dz;if(!blocked(x,z,1.8,map)&&world.monsters.length<36)world.monsters.push({...this.makeMonster('rift_maw',112,x,z,2),map,temporary:true,expiresAt:now+45000,target:target.p.name})}}if(!dungeon?.tower&&c.id==='royalMuster'&&world.monsters.length<32){for(const [dx,dz]of [[-7,0],[7,0],[0,7]]){const x=m.x+dx,z=m.z+dz;if(!blocked(x,z,1.8,map)&&world.monsters.length<32)world.monsters.push({...this.makeMonster('city_guard',90,x,z,2),map,temporary:true,expiresAt:now+45000,target:target.p.name})}}if(c.id==='oathCharge'){const area=c.areas[0];for(let d=1;d<area.length!;d+=.5){const x=c.x+Math.sin(area.angle||0)*d,z=c.z+Math.cos(area.angle||0)*d;if(communityId(map)?communityBlocked(map,x,z,1,m.y||0,'monster')||!communityLineWalk(map,m.x,m.z,x,z,1,m.y||0,'monster'):blocked(x,z,1,map))break;m.x=x;m.z=z;if(communityId(map))m.y=communityHeight(map,x,z,m.y||0,'monster')}}for(const {p}of combatPairs)if(p.hp>0&&c.areas.some(area=>bossAreaHit(area,p.x,p.z))&&Math.abs(p.y-ground(p.x,p.z))<(c.basic&&c.id==='bossBasicStrike'?2.8:10)&&clear(c.x,ground(c.x,c.z)+2,c.z,p.x,p.y,p.z))this.applyMapDamage(p,ancientMonsterDamage(m.kind,m.level)*(m.dungeonPower||1)*c.power*monsterOutgoing(m,now),{type:'monster',kind:m.kind,monsterId:m.id,title:m.title||(m.kind==='lord'&&isDungeonMap(map)&&!dungeon?.tower?['守穴酋长·碎骨','Bonebreaker, Hollow Warden']:undefined),level:m.level,attack:c.id},now)},clear(m.x,ground(m.x,m.z)+2,m.z,target.p.x,target.p.y,target.p.z)))continue;if(isAncientBoss(m.kind)){if(m.action==='attack'&&now-m.actionAt<450)continue;this.moveMonster(m,target.p.x,target.p.z,aiDt*(ANCIENT_KINDS[m.kind]?.speed||4)*monsterSpeed(m,now));m.action='walk';continue}const range=ANCIENT_KINDS[m.kind]?.range??(m.kind==='hunter'?20:m.kind==='lord'?8:m.kind==='chief'?6:2.3),dist=Math.hypot(target.p.x-m.x,target.p.z-m.z);if(m.attackWindup){const cast=m.attackWindup;if(now>=cast.hitAt){delete m.attackWindup;m.action='attack';m.actionAt=now;const victim=combatPairs.find(v=>v.p.name===cast.target)?.p;if(rangedMonster(m.kind)){const tx=cast.tx??target.p.x,tz=cast.tz??target.p.z;const project={kind:m.kind,monsterId:m.id,level:m.level,title:m.title,x:m.x,y:ground(m.x,m.z)+1.5,z:m.z,target:cast.target,hitAt:now+Math.max(m.kind==='ember_mason'?650:250,Math.hypot(tx-m.x,tz-m.z)/25*1000),tx,tz,damage:ancientMonsterDamage(m.kind,m.level)*(m.dungeonPower||1)*monsterOutgoing(m,now)};const shots=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_world WHERE id=?',cityWorldId(map)+1).toArray()[0];const list=shots?JSON.parse(shots.data):[];list.push(project);this.ctx.storage.sql.exec('INSERT INTO ancient_world VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data',cityWorldId(map)+1,JSON.stringify(list),now);for(const {ws}of pairs)this.send(ws,{type:'spear',...project})}else if(victim&&victim.hp>0&&monsterMeleeConnect(m,cast,victim,range)&&victim.y<ground(victim.x,victim.z)+2.8&&clear(m.x,ground(m.x,m.z)+1.5,m.z,victim.x,victim.y,victim.z)){this.applyMapDamage(victim,ancientMonsterDamage(m.kind,m.level)*(m.dungeonPower||1)*monsterOutgoing(m,now)*(cast.echo?.35:1),{type:'monster',kind:m.kind,monsterId:m.id,title:m.title,level:m.level,attack:'melee'},now);if(m.kind==='history_echo'&&!cast.echo&&victim.hp>0){m.attackWindup={...cast,started:now,hitAt:now+600,echo:true};m.action='windup';m.actionAt=now;}}}continue}if(m.action==='attack'&&now-m.actionAt<250)continue;if(dist>range||!clear(m.x,ground(m.x,m.z)+1.5,m.z,target.p.x,target.p.y,target.p.z)){const x=m.x,z=m.z;this.moveMonster(m,target.p.x,target.p.z,aiDt*(ANCIENT_KINDS[m.kind]?.speed??(m.kind==='grox'?3.3:4))*monsterSpeed(m,now));if(pairs.some(({p})=>p.hp>0&&stoneWallsBlock(p,map,{x,z},m,now))){m.x=x;m.z=z;m.path=[];m.action='idle'}else m.action='walk'}else if(ancientAttackReady(m.attackAt,now)&&(rangedMonster(m.kind)||target.p.y<ground(target.p.x,target.p.z)+2.8)){m.attackWindup=beginMonsterAttack(m,target.p,now);m.attackFacing=m.attackWindup.angle;m.action='windup';m.actionAt=now;m.attackAt=now+monsterAttackCycle(m.kind,ancientAttackCooldown(m.kind))}else if(m.action==='attack'&&now-m.actionAt>500)m.action='idle';
  }
  const shotsRow=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_world WHERE id=?',cityWorldId(map)+1).toArray()[0];if(shotsRow){const list=JSON.parse(shotsRow.data) as {kind?:string;monsterId?:string;level?:number;title?:[string,string];target:string;hitAt:number;tx:number;tz:number;x:number;z:number;damage?:number}[];for(const s of list)if(s.hitAt<=now){const target=combatPairs.find(v=>v.p.name===s.target);if(target&&target.p.hp>0&&Math.hypot(target.p.x-s.tx,target.p.z-s.tz)<monsterProjectileRadius(s.kind||'hunter')&&target.p.y<ground(target.p.x,target.p.z)+2.8&&clear(s.x,ground(s.x,s.z)+1.5,s.z,target.p.x,target.p.y,target.p.z)&&!pairs.some(({p})=>p.hp>0&&(winterProjectileBlocked(p,map,s,target.p,now)||stoneWallsBlock(p,map,s,target.p,now))))this.applyMapDamage(target.p,(s.damage??25),{type:'monster',kind:s.kind||'hunter',monsterId:s.monsterId,level:s.level,title:s.title,attack:'projectile'},now)}this.ctx.storage.sql.exec('UPDATE ancient_world SET data=? WHERE id=?',JSON.stringify(list.filter(s=>s.hitAt>now)),cityWorldId(map)+1)}
  for(const {storeHealth,p}of pets)storeHealth(p.hp);
  separateUnits();
for(const {ws,p:a}of pairs)if(a.defenseUntil){if(a.hp<=0||Math.hypot(a.x,a.z-275)>12){delete a.defenseUntil;}else if(now>=a.defenseUntil){delete a.defenseUntil;const p=this.read(a.name),completed=advanceQuest(p,{kind:'defend',map});this.save(a.name,p);this.syncQuestHealth(a,p);this.send(ws,{type:'questUpdate',profile:p,completed})}}if(dungeon)this.dungeonTick(dungeon,world,pairs,now);const objectRow=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','mapObjects:'+map).toArray()[0];const objectReady=objectRow?JSON.parse(objectRow.data):{};const leisureRow=this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','leisure:'+map).toArray()[0],leisureReady=leisureRow?(JSON.parse(leisureRow.data) as LeisureMapState).ready:{};const crystalRow=map==='blight'?this.ctx.storage.sql.exec<{data:string}>('SELECT data FROM ancient_abilities WHERE name=?','blightCrystals').toArray()[0]:undefined;const crystalReady=crystalRow?JSON.parse(crystalRow.data):{};world.tick=now;this.persist(world);for(const {ws,p}of pairs){if(p.drinking&&(p.pvpEffects?.timeDistortion?.until||0)>now)p.drinking.ends+=200;const healed=finishPotionDrink(p,now);if(healed!==null)this.send(ws,{type:'healed',hp:p.hp,maxHp:p.maxHp,amount:healed});if(p.jadeDisplay&&(p.hp<=0||p.jadeDisplay.until<=now))delete p.jadeDisplay;if(p.hp<=0&&!p.deadAt)p.deadAt=now;if(p.hp>0)p.deadAt=0;this.persistAbilities(p);this.persistHealth(p);this.persistPosition(p);this.writeSocket(ws,p);if(p.amenityPose){const def=this.community().load(communityId(map)),anchor=def&&findAmenity(def,p.amenityPose.id);if(p.hp<=0||p.drinking||p.forcedMotion||activeBossForm(p)||activeSkill(p,'transform')||!anchor||Math.hypot(anchor.x-p.amenityPose.anchor.x,anchor.y-p.amenityPose.anchor.y,anchor.z-p.amenityPose.anchor.z)>.05)this.standAmenity(ws,p);}if(p.amenityWork&&p.amenityWork.until<now)delete p.amenityWork;this.writeSocket(ws,p);this.syncAmenities(ws,p);this.syncScriptUI(ws,p);this.send(ws,{type:'state',time:now,artifactDiscovery:artifactPresence(this.ctx.storage.sql,this.read(p.name),p,now),chapterState:CHAPTER_ROUTES[map]?this.chapterState(map):undefined,leisureReady,crystalReady,sanctumOptics:optics,dungeon:dungeon?this.dungeons().state(p.name).run:undefined,objectReady,you:{...p,savedSkills:undefined,skillRuntime:authorityClientRuntime(p),jadeDisplay:p.jadeDisplay&&p.jadeDisplay.until>now?{id:p.jadeDisplay.id,until:p.jadeDisplay.until}:undefined,leisure:leisureView(p.leisure)},players:pairs.filter(v=>v.p.name!==p.name).map(v=>({artifactCast:this.sandbox()?v.p.artifactCast:undefined,name:v.p.name,level:v.p.level||1,x:v.p.x,z:v.p.z,y:v.p.y,yaw:v.p.yaw,hp:v.p.hp,maxHp:v.p.maxHp,gun:'',gear:v.p.gear,lastShot:v.p.lastShot,corrupted:v.p.corrupted,profession:v.p.profession,advancement:v.p.advancement,skin:v.p.skin,skinInspectAt:v.p.skinInspectAt,puzzleTitle:v.p.puzzleTitle,amenityPose:v.p.amenityPose,amenityWork:v.p.amenityWork,drinking:v.p.drinking,jadeWear:v.p.jadeWear,trialBadge:v.p.trialBadge,holy:v.p.holy,jadeDisplay:v.p.jadeDisplay&&v.p.jadeDisplay.until>now?{id:v.p.jadeDisplay.id,until:v.p.jadeDisplay.until}:undefined,leisure:leisureView(v.p.leisure),skillRuntime:authorityClientRuntime(v.p)})),monsters:world.monsters.filter(m=>!m.dormant&&Math.hypot(m.x-p.x,m.z-p.z)<150).map(({path,pathAt,pathX,pathZ,wander,wanderAt,contributions,contributionsForMastery,masteryMarks,masteryDamage,strikes,...m})=>m),summons:pairs.flatMap(({p})=>{
 const runtime=p.skillRuntime;
 const guardian=runtime?.summon?[{owner:p.name,holy:p.holy,model:p.advancement==='spiritcaller'?'spirit':'beast',...runtime.summon}]:[];
 const skeletons=p.profession==='necromancer'&&runtime?.advancedSummon?.map===map?runtime.advancedSummon.legion.filter(pet=>pet.until>now).map(pet=>({owner:p.name,id:p.name+':'+pet.slot,model:'skeleton',count:pet.count??1,x:pet.x,z:pet.z,scale:pet.merged?skeletonBodyScale(pet.merged):1,hp:pet.hp??(pet.unitHp??1)*(pet.count??1),maxHp:(pet.unitHp??1)*(pet.count??1),attackAt:pet.next-100})):[];return [...guardian,...skeletons];
}),count:world.monsters.filter(m=>m.hp>0).length})}
 }
private syncQuestHealth(a:Player,p:AncientProfile){if(a.map&&p.corrupted&&corruptionMapEntry(p,a.map)){delete a.pvpEffects;this.save(a.name,p);}const leveledUp=a.level!==undefined&&p.level>a.level&&a.hp>0;a.level=p.level;reconcileAdvancementRuntime(a,p,a.map||'tribe',a.hp<=0);a.puzzleTitle=p.puzzleTitle;a.skin=equippedAncientSkin(p);a.jadeWear=jadeWearRefs(p);a.trialBadge=p.trialBadge;const stats=ancientGearStats(p);a.corrupted=!!p.corrupted;a.boosts={...p.boosts};a.gear=gearKeys(p);a.gearReduction=stats.reduction;a.gearSpeed=stats.speed;const mapId=communityId(a.map);a.mapModifiers=mapId?this.mapRuntime().modifiers({id:mapId},a):undefined;const base=a.mapModifiers?.health||ancientProfileHealth(p),previous=a.skillBaseHp||a.skillRuntime?.baseHp||a.maxHp||100;if(a.hp>0)a.hp+=Math.max(0,base-previous);skillHealth(a,base,Date.now());if(leveledUp)a.hp=a.maxHp!;}
 private battleStore?:AncientBattleLedger;
 private battle(){return this.battleStore??=new AncientBattleLedger(this.ctx.storage.sql);}
 private async heartbeat(ws:WebSocket,a:Player,now:number){
  // Commit liveness before any await. Never write this snapshot after yielding:
  // combat and movement may have advanced the socket in the meantime.
  this.scriptEvent(ws,a);this.writeSocket(ws,a);
  this.send(ws,{type:'heartbeatAck',time:now,moveSeq:a.moveSeq||0});
  recordPlayHeartbeat(this.ctx.storage.sql,a.name,a.map||'tribe',a.connectionId||'',now);
  if(a.visitPass)this.visits().renew(a.name,a.visitPass);
  try{const alarm=await this.ctx.storage.getAlarm?.();if(alarm==null||Math.abs(alarm-now)>2000)await this.ctx.storage.setAlarm(now+200)}catch(error){console.error('ancient_alarm_wake_failed',error instanceof Error?error.message:String(error))}
 }
 private potionHit(a:Player,m:SkillMonster,amount:number,attack:string|undefined,source:string,monsters:SkillMonster[]){
  const map=a.map||'tribe',r=applyElementPotionHit(a,m,amount,attack|| (source==='summon'?'summon':undefined),source,monsters,Date.now(),(x,z)=>skillAreaHits(x,z,6,map));
  for(const id of r.fx)for(const peer of this.allSockets())if((this.readSocket(peer)?.map||'tribe')===map)this.send(peer,{type:'skillFx',id,x:m.x,z:m.z,radius:2,owner:a.name,target:m.id,holy:false,source:{x:m.x,y:ancientMapHeight(map,m.x,m.z)+1.4,z:m.z},...(id==='chain'&&r.chains.length?{links:r.chains.map(({target})=>({x:target.x,y:ancientMapHeight(map,target.x,target.z)+1.4,z:target.z,height:1.4,target:target.id}))}:{})});
  return r;
 }
 private persistAbilities(a:Player){if(communityId(a.map)>=50000000||communityId(a.map)&&this.community().load(communityId(a.map))?.rules?.disableSkills)return;const data=JSON.stringify(runtime(a));if(data===a.savedSkills)return;this.ctx.storage.sql.exec('INSERT INTO ancient_abilities VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data',a.name,data);a.savedSkills=data;}
 private skillContext(ws:WebSocket,a:Player,monsters:Monster[],map:string,pairs?:{ws:WebSocket;p:Player}[]){
  const peers=pairs||this.connections().map(peer=>({ws:peer,p:peer===ws?a:this.readSocket(peer) as Player})).filter(v=>v.p?.map===map);
  const gateClosed=map==='sanctum'&&!this.optics().opened;const victims=peers.filter(v=>blightCanFight(a,v.p)&&(!gateClosed||!sanctumGateCrosses(a.x,a.z,v.p.x,v.p.z))),targets=victims.map(({p})=>{p.pvpEffects??={};const target={id:'@player:'+p.name,kind:'player',x:p.x,y:p.y,z:p.z,maxHp:p.maxHp||100} as SkillMonster;Object.defineProperty(target,'hp',{get:()=>p.hp,set:n=>{p.hp=n},enumerable:true});for(const key of ['dots','strikes','slow','slowUntil','weak','weakUntil','vulnerable','vulnerableUntil','timeDistortion','potionProcAt'] as const)Object.defineProperty(target,key,{get:()=>p.pvpEffects![key],set:v=>{Object.assign(p.pvpEffects!,{[key]:v})},enumerable:true});return target});
  return {healing:(amount:number)=>{const run=this.dungeonFor(map);if(run?.artifact?.revision===2&&run.artifact.id==='abyss'&&run.leader===a.name&&amount>0){(run.artifact.evidence??=newArtifactEvidence()).healed+=amount;this.dungeons().save(run);}},map,motion:(to:{x:number;y:number;z:number},speed:number)=>{const motion=beginForcedMotion(a,to,Date.now());motion.duration/=speed;this.send(ws,{type:'forcedMotion',motion});},canMove:(x:number,z:number,nx:number,nz:number)=>!(gateClosed&&sanctumGateCrosses(x,z,nx,nz))&&!(isDungeonMap(map)&&dungeonRubbleBlocked(this.dungeonFor(map)!,nx,nz)),monsters:[...monsters.filter(m=>!gateClosed||!sanctumGateCrosses(a.x,a.z,m.x,m.z)),...targets],flush:()=>{if(!pairs)for(const v of victims){this.persistHealth(v.p);this.persistAbilities(v.p);this.writeSocket(v.ws,v.p)}},damage:(m:SkillMonster,n:number,source?:'summon',attack?:string,critical=false,origin?:{x:number;y:number;z:number})=>{
   const victim=victims.find(v=>m.id==='@player:'+v.p.name);
   if(victim){if(isFusionJob(a.profession||'')&&attack?.startsWith('advancement:'))return 0;if(attack==='melee'&&isFusionJob(a.profession||''))n*=FUSION_DAMAGE_SCALE;if(!blightCanFight(a,victim.p)||!(n>0)||!lineClear(origin?.x??a.x,origin?.y??a.y,origin?.z??a.z,victim.p.x,victim.p.y,victim.p.z,map))return 0;const potion=this.potionHit(a,m,n,attack,source==='summon'?'summon':attack==='melee'?'weapon':'skill',monsters);n*=1+potion.bonus;const revenge=a.skillRuntime?.bloodRevenge,multiplier=revenge?.attacker===m.id&&revenge.until>Date.now()?1.3:1;n=advancementAttack(a,this.read(a.name),m,n,attack,{map,monsters:[],damage:()=>0,fx:(id,x,z,radius,details)=>{for(const peer of this.connections())if(this.readSocket(peer)?.map===map)this.send(peer,{type:'skillFx',id,x,z,radius,owner:a.name,...details})}},Date.now());const amount=boundedAncientDamage(n*multiplier*skillIncoming(victim.p,Date.now())*monsterIncoming(m,Date.now()),victim.p.hp),actual=amount;if(!actual)return 0;this.applyMapDamage(victim.p,amount,{type:'player',name:a.name,level:a.level,attack:source==='summon'?'summon':attack||'ability'});this.send(ws,{type:'hit',id:m.id,damage:actual,zone:'body',source:attack==='melee'?'weapon':source||'skill',critical});for(const chain of potion.chains)this.damageMonster(ws,a,chain.target as Monster,chain.damage,'body',a.name,'skill','potion:lightning',monsters);return actual}
   const actual=this.damageMonster(ws,a,m as Monster,n,'body',source==='summon'?'@pet:'+a.name:a.name,source==='summon'?'summon':'skill',attack,monsters);
   if(actual>0){
    const id=noteAdvancedTimeDamage(a,map,m.id,actual/levelPressure(this.read(a.name).level,(m as Monster).level,this.combatPolicy(map).suppression).outgoing,attack,Date.now());
    const linked=id&&monsters.find(v=>v.id===id&&v.hp>0);
    if(linked&&Math.hypot(linked.x-m.x,linked.z-m.z)<=22)this.damageMonster(ws,a,linked,actual*.3/levelPressure(this.read(a.name).level,(m as Monster).level,this.combatPolicy(map).suppression).outgoing,'body',a.name,'skill','advancement:time-weaver:link',monsters);
   }
   if(actual>0)for(const id of hexTetherTargets(a,map,m.id,attack,Date.now())){
    const linked=monsters.find(v=>v.id===id&&v.hp>0);
    if(linked&&Math.hypot(linked.x-m.x,linked.z-m.z)<=18)this.damageMonster(ws,a,linked,actual*.25/levelPressure(this.read(a.name).level,(m as Monster).level,this.combatPolicy(map).suppression).outgoing,'body',a.name,'skill','advancement:hexweaver:Q',monsters);
   }
   if(attack==='siphon'&&actual>0)a.hp=Math.min(a.maxHp||100,a.hp+actual*.1875);
   return actual;
  },fx:(id:string,x:number,z:number,radius:number,details?:import('./ancient-skill-combat').SkillFXDetails)=>{for(const peer of this.connections())if(((this.readSocket(peer) as Player).map||'tribe')===map)this.send(peer,{type:'skillFx',id,x,z,radius,owner:a.name,holy:a.holy,source:{x:a.x,y:a.y-.25,z:a.z},...details})}};
 }
 private artifactFx(a:Player,id:ArtifactId,x=a.x,z=a.z){
  for(const peer of this.allSockets())if((this.readSocket(peer) as Player|null)?.map===a.map)this.send(peer,{type:'artifactFx',id:'artifact-'+id,x,z,radius:3,owner:a.name});
 }
 private creditFusionPassive(a:Player,p:AncientProfile,index:number,points:number){
  if(!passiveLevel(p,index)||communityId(a.map))return;
  const upgraded=trainFusionPassive(p,index,points);
  this.save(a.name,p);
  const peer=this.connections().find(ws=>(this.readSocket(ws) as Player|null)?.name===a.name);
  if(peer){this.send(peer,{type:'profile',profile:p});if(upgraded)this.send(peer,{type:'skillMastery',id:'fusion-passive:'+index});}
 }
 private hurtSkeletonSquad(a:Player,squad:NonNullable<SkillRuntime['advancedSummon']>['legion'][number],damage:number,now:number,p?:AncientProfile){
  if(!(damage>0)||squad.until<=now)return 0;
  const before=squad.count??1,unit=squad.unitHp??=Math.max(1,Math.floor((a.maxHp||100)*.1));
  const hp=squad.hp??before*unit,absorbed=Math.min(hp,damage);
  const retired=squad.revived||0,revivalHp=squad.revivalHp||0,freshHp=Math.max(0,hp-revivalHp);
  const freshAfter=Math.max(0,freshHp-absorbed);
  let revivalAfter=Math.max(0,revivalHp-Math.max(0,absorbed-freshHp));
  const freshCount=Math.min(before-retired,Math.ceil(freshAfter/unit));
  const reviveUnit=squad.revivalUnitHp??unit;
  let revivedCount=Math.min(retired,Math.ceil(revivalAfter/reviveUnit));
  const fallen=before-freshCount-revivedCount;
  if(!fallen){squad.hp=freshAfter+revivalAfter;squad.revivalHp=revivalAfter;return absorbed;}
  p??=this.read(a.name);
  const level=passiveLevel(p,2);
  if(level&&(a.skillRuntime?.cooldowns.necromancerDeathless||0)<=now){
   const reviveCount=before-retired-freshCount;
   const added=reviveCount*unit*Math.min(.85,.35+(level-1)*.005);
   revivalAfter+=added;
   revivedCount+=reviveCount;
   if(revivedCount)squad.revivalUnitHp=((revivedCount-reviveCount)*reviveUnit+added)/revivedCount;
  }
  squad.revived=revivedCount;
  squad.revivalHp=revivalAfter;
  squad.count=freshCount+revivedCount;
  squad.hp=freshAfter+revivalAfter;
  squad.scale*=squad.count/before;
  if(!squad.count)squad.until=now;
  this.creditFusionPassive(a,p,2,fallen);
  return absorbed;
 }
 private applyMapDamage(target:Parameters<typeof applyAncientDamage>[0],amount:number,cause:Parameters<typeof applyAncientDamage>[2],now=Date.now()){const a=target as Player;if(cause.type!=='environment'&&this.communityNoCombat(a))return 0;const before=a.hp,shield=a.skillRuntime?.authority?.shield,monster=cause.type==='monster',policy=this.combatPolicy(a.map),owner=(a.name?.startsWith('@pet:')||a.name?.startsWith('@skeleton:'))?this.connections().map(ws=>this.readSocket(ws)).find(p=>p?.name===a.name.split(':').slice(1).join(':')):undefined;
 const raw=amount*(monster&&policy.growth?monsterGrowth(cause.level||1).damage:1);
 const exposedRaw=raw*potionIncomingMultiplier(a,now)*(activeSkill(a,'rage',now)?2:1),snowProtected=monster&&this.connections().some(ws=>{const p=this.readSocket(ws);return p&&p.map===a.map&&p.hp>0&&activeSkill(p,'snowVeil',now)&&Math.hypot(p.x-a.x,p.z-a.z)<=9;});if(monster)amount=raw*skillIncoming(a,now)*(snowProtected?.75:1);let shieldBlocked=0;if(!monster){const unshielded=amount;amount=absorbTimeShield(a,amount,now);shieldBlocked=unshielded-amount;}


 if(a.name?.startsWith('@pet:')||a.name?.startsWith('@skeleton:'))return applyAncientDamage(target,(monster?cappedIncoming(exposedRaw,amount,reductionCap(a.profession,a.advancement)):amount)*(monster?levelPressure(owner?.level||a.level||1,cause.level||1,policy.suppression).incoming:1),cause,now);
 if(a.profession&&isFusionJob(a.profession)&&before>0&&amount>0&&Number.isFinite(amount)){
  const p=this.read(a.name),level=passiveLevel(p,1);
  if(a.profession==='necromancer'){
   if(level){
    amount/=level;
    const squads=(a.skillRuntime?.advancedSummon?.legion||[]).filter(squad=>squad.until>now&&squad.hp!==0)
     .map(squad=>({squad,capacity:squad.hp??(squad.count??1)*(squad.unitHp??Math.max(1,Math.floor((a.maxHp||100)*.1)))}))
     .sort((left,right)=>left.capacity-right.capacity);
    let remaining=amount*.8;
    for(const [index,{squad}] of squads.entries()){
     const absorbed=this.hurtSkeletonSquad(a,squad,remaining/(squads.length-index),now,p);
     remaining-=absorbed;amount-=absorbed;
    }
    this.creditFusionPassive(a,p,1,1);
   }
  }else if(level&&a.profession!=='elementalist'){
   const low=1-a.hp/(a.maxHp||100);
   const recent=runtime(a).effects;
   const reduction=a.profession==='chrono'?(recent.temporalBuffer?.until>now?.38:.22):
    a.profession==='voidsword'?(activeSkill(a,'riftDomain',now)||activeSkill(a,'voiddomain',now)?.46:.26):
    a.profession==='abyssal'?.24+low*.31:.29;
   const domain=runtime(a).fusion?.zone;
   const inVoid=p.profession==='voidsword'&&domain?.id==='voiddomain'&&domain.until>now&&Math.hypot(a.x-domain.point.x,a.z-domain.point.z)<=domain.radius;
   amount*=1-Math.min(.65,reduction+(level-1)*.004)-(inVoid?voidDomainExtraReduction(level):0);
  }
 }
 if(monster){
  const temporary=['beastGuard','riftGuard','elementEarth','elementIce','lineGuard','winterShield','voltGuard','radiantRecovery','prism','voiddomain','transform','icearmor'].some(id=>!!activeSkill(a,id,now))||(a.boosts?.defense||0)>now||(a.skillRuntime?.effects.temporalBuffer?.until||0)>now||snowProtected||(a.skillRuntime?.bossForm?.until||0)>now||riftDuelModifiers(a,a.map||'tribe',cause.monsterId,now).incoming<1;
  // Genuine zero-damage invulnerability remains zero; regular stacking is capped before level pressure.
  const immune=!!activeSkill(a,'execution',now);
  amount=(immune?0:cappedIncoming(exposedRaw,amount*riftDuelModifiers(a,a.map||'tribe',cause.monsterId,now).incoming,reductionCap(a.profession,a.advancement,temporary)))*levelPressure(a.level||1,cause.level||1,policy.suppression).incoming;
  const unshielded=amount;amount=absorbTimeShield(a,amount,now);shieldBlocked=unshielded-amount;
 }
 if(shield&&shieldBlocked>0&&!shield.credited&&a.profession==='timelord'){shield.credited=true;const p=this.read(a.name),up=awardMastery(p,'timeflow',1);this.save(a.name,p);for(const ws of this.allSockets())if(this.readSocket(ws)?.name===a.name){this.send(ws,{type:'profile',profile:p});if(up)this.send(ws,{type:'skillMastery',id:'timeflow'});}}
 if(a.profession==='necromancer'&&before>0&&amount>0){const p=this.read(a.name);
   const deathless=passiveLevel(p,2);
   if(deathless&&amount>=before&&(a.skillRuntime?.cooldowns.necromancerDeathless||0)<=now){
    runtime(a).cooldowns.necromancerDeathless=now+Math.max(20,60-(deathless-1)*.35)*1000;
    a.hp=Math.max(1,(a.maxHp||before)*.35);
    this.creditFusionPassive(a,p,2,10);
    this.artifactFx(a,'crown');
    return 0;
   }

 }
 amount=absorbStoneArmor(a,a.map||'tribe',amount*(monster?1:riftDuelModifiers(a,a.map||'tribe',cause.monsterId,now).incoming),now);
 if(a.name&&before>0&&amount>=before&&Number.isFinite(amount)){
  if(consumeBloodRebirth(a,now,cause.monsterId||(cause.type==='player'&&cause.name?'@player:'+cause.name:undefined))){
   const map=a.map||'tribe';
   for(const peer of this.connections()){
    const observer=this.readSocket(peer) as Player;
    if((observer.map||'tribe')===map)this.send(peer,{type:'skillFx',id:'berserker-revival',x:a.x,z:a.z,radius:5,owner:a.name,holy:a.holy});
   }
   return 0;
  }
  const artifact=profileArtifact(this.read(a.name)),r=runtime(a);
  if(artifact.stage&&(artifact.id==='hourglass'||artifact.id==='crown')&&(r.cooldowns.artifactSurvival||0)<=now){
   r.cooldowns.artifactSurvival=now+ARTIFACT_COMBAT.survivalCooldown;
   this.artifactFx(a,artifact.id);
   if(artifact.id==='hourglass'){a.hp=Math.max(1,(a.maxHp||before)*(.18+artifact.stage*.04));return 0;}
   r.effects.immortalCrown={until:now+2000+artifact.stage*500,level:1};
   r.effects.crownWeakness={until:r.effects.immortalCrown.until+ARTIFACT_COMBAT.crownWeakness,level:1,starts:r.effects.immortalCrown.until};
  }
  if(activeSkill(a,'immortalCrown',now))amount=Math.max(0,before-1);
  else if(a.map&&isDungeonMap(a.map)){
   const run=this.dungeonFor(a.map);
   if(run?.artifact?.id==='crown'&&run.status==='active'&&!run.artifact.safetyUsed){
    run.artifact.safetyUsed=true;
    this.dungeons().save(run);
    amount=Math.max(0,before-1);
    this.artifactFx(a,'crown');
   }
  }
 }
 const result=applyAncientDamage(a,amount,cause,now);if(result>0&&a.hp>0&&a.profession==='voidsword'&&Math.random()<VOID_HURT_HASTE.chance)runtime(a).effects.voidHurtHaste={until:now+VOID_HURT_HASTE.duration,level:1};
 if(result>0&&a.hp>0&&cause.monsterId){queueVoltCounter(a,cause.monsterId,now);queueRiftRiposte(a,a.map||'tribe',cause.monsterId,now);queueLineCounter(a,a.map||'tribe',cause.monsterId,now);recordPactHit(a,a.map||'tribe',cause.monsterId,result,now);}
 if(a.map&&isDungeonMap(a.map)&&a.hp>0&&a.hp<before&&a.hp<(a.maxHp||100)*.35){
  const run=this.dungeonFor(a.map);
  if(run?.artifact?.id==='crown'&&run.status==='active'){run.artifact.challenge=(run.artifact.challenge||0)+1;this.dungeons().save(run);}
 }if(a.hp<before&&a.profession==='abyssal'&&a.skillRuntime?.fusion){const fusion=a.skillRuntime.fusion;fusion.energy=Math.min(100,fusion.energy+3);}if(communityId(a.map)&&before>a.hp){const ws=this.connections().find(peer=>(this.readSocket(peer) as Player|null)?.name===a.name);if(ws){if(a.amenityPose)this.standAmenity(ws,a);this.scriptEvent(ws,a,'hurt','',{amount:before-a.hp,source:cause.type});if(a.hp<=0)this.scriptEvent(ws,a,'death','',{amount:before-a.hp,source:cause.type});this.writeSocket(ws,a)}}return result}
 private damageMonster(ws:WebSocket,a:Player,m:Monster,amount:number,zone='body',attacker=a.name,source:'weapon'|'skill'|'summon'='weapon',attack?:string,nearbyMonsters?:Monster[],critical=false){if(this.communityNoCombat(a)||this.communityNoCombat({map:a.map,x:m.x,y:(m.y||0)+1.7,z:m.z}))return 0;if(m.dormant||m.hp<=0||!(amount>0))return 0;if((m.frozenUntil||0)>Date.now()&&!isAncientBoss(m.kind)){const queue=m.frozenDamage??=[];const entry=queue.find(hit=>hit.owner===a.name&&hit.attack===attack);if(entry)entry.amount+=amount;else if(queue.length<64)queue.push({owner:a.name,amount,attack});return 0;}if(a.map==='sanctum'&&!this.optics().opened&&sanctumGateCrosses(a.x,a.z,m.x,m.z))return 0;let artifactWard=false;const artifactRun=this.dungeonFor(a.map||'tribe'),elementalReaction=artifactRun?.artifact?.id==='elements'&&(m.slowUntil||0)>Date.now()&&m.dots?.some(d=>d.owner===a.name&&d.until>Date.now()&&['prism','judgment','firebolt','firewave','firestorm','inferno','potion:fire'].includes(d.skillId||''));if(artifactRun?.artifact?.revision===2){const trial=artifactRun.artifact;
  if(trial.id==='elements'&&m.kind.startsWith('crystal_')&&m.kind!=='crystal_'+trial.attunement)return 0;
  const mark=a.skillRuntime?.fusion?.marks[m.id],finishingCombo=attack==='voidslash'&&mark&&mark.until>Date.now()||attack==='artifact:voidslash';
  const reacting=elementalReaction;
  const ward=trial.id==='void'&&!finishingCombo||trial.id==='elements'&&trial.stage===1&&(trial.evidence?.reactions?.length||0)<2&&!reacting||trial.id==='crown'&&trial.stage===1&&(trial.evidence?.defenses?.[artifactRun.stage]||0)<10000;
  artifactWard=!!ward;if(ward)amount=Math.min(amount,Math.max(0,m.hp-1),m.maxHp*.45);
 }const profile=this.read(a.name),replay=attack==='timeresurrection'&&a.profession==='timelord',artifact=replay?{id:undefined,stage:0}:profileArtifact(profile);if(isFusionJob(profile.profession||'')&&attack?.startsWith('advancement:'))return 0;if(source==='weapon'&&isFusionJob(profile.profession||''))amount*=FUSION_DAMAGE_SCALE;if(!replay&&(a.skillRuntime?.stormcaller?.attraction||a.skillRuntime?.advancedRift?.domain||m.timeDistortion))amount=advancementAttack(a,profile,m,amount,attack,{map:a.map||'tribe',monsters:nearbyMonsters||this.world(a.map).monsters,damage:()=>0,fx:(id,x,z,radius,details)=>{for(const peer of this.connections())if(this.readSocket(peer)?.map===a.map)this.send(peer,{type:'skillFx',id,x,z,radius,owner:a.name,...details})}},Date.now());
 const potion=this.potionHit(a,m,amount,attack,source,nearbyMonsters||[]);amount*=1+potion.bonus;
 if(profile.profession!=='necromancer'){
  const second=passiveLevel(profile,0),fourth=passiveLevel(profile,2);
  const low=1-a.hp/(a.maxHp||100);
  if(second&&profile.profession==='chrono'&&Number.isFinite(amount)&&Math.random()<TEMPORAL_DISORDER.chance(second)){
   const now=Date.now();
   if(m.temporalDisorder?.owner===a.name&&m.temporalDisorder.until>now){
    delete m.temporalDisorder;
    m.temporalSlowUntil=now+TEMPORAL_DISORDER.slowDuration;
    amount*=1+TEMPORAL_DISORDER.explosion;
    for(const peer of this.connections())if(this.readSocket(peer)?.map===a.map)this.send(peer,{type:'skillFx',id:'temporalrift',x:m.x,z:m.z,radius:4,owner:a.name,target:m.id});
   }else m.temporalDisorder={owner:a.name,until:now+TEMPORAL_DISORDER.duration};
  }
  if(second&&source!=='weapon'&&profile.profession==='abyssal')amount*=1+.24+low*.42+second*.012;
  if(fourth){
   const bonus=profile.profession==='elementalist'?((m.weakUntil||0)>Date.now()?.92:.65):
    profile.profession==='voidsword'?((attack==='execution'||attack?.endsWith(':C'))?1.1:.65):
    profile.profession==='abyssal'?.65+low*.55:((m.slowUntil||0)>Date.now()?.92:.65);
   amount*=1+bonus+fourth*.02;
  }
 }
const revenge=a.skillRuntime?.bloodRevenge;if(revenge&&revenge.attacker===m.id&&revenge.until>Date.now())amount*=1.3;if(!replay)amount*=riftDuelModifiers(a,a.map||'tribe',m.id,Date.now()).out;
 const procAt=Date.now(),cooldowns=runtime(a).cooldowns;
 const trigger=(id:ArtifactId,seconds:number)=>{
  if((cooldowns['artifact:'+id]||0)>procAt)return false;
  cooldowns['artifact:'+id]=procAt+seconds*1000;
  this.artifactFx(a,id,m.x,m.z);return true;
 };
 if(artifact.id==='origin'&&attack&&trigger('origin',20))amount*=1.4+artifact.stage*.1;
 if(artifact.id==='abyss')amount*=1+(.08+artifact.stage*.04)*(1-a.hp/(a.maxHp||100));
 const artifactHit=attack?.startsWith('artifact:')||attack?.startsWith('potion:');
 if(!artifactHit&&artifact.id==='void'&&Math.random()<.08+artifact.stage*.02&&trigger('void',3)){
  m.strikes??=[];
  if(m.strikes.length<64)m.strikes.push({owner:a.name,skillId:'artifact:void',at:procAt+350,damage:amount*(.2+artifact.stage*.05)});
 }
 if(!artifactHit&&artifact.id==='elements'&&[Math.max(m.slowUntil||0,m.judgment?.until||0),Math.max(m.weakUntil||0,m.judgment?.until||0),m.vulnerableUntil].filter(until=>(until||0)>procAt).length>=2&&trigger('elements',4)){
  amount*=1.10+artifact.stage*.05;
  if(artifact.stage>=3&&a.profession==='elementalist'){
   for(const neighbor of this.world(a.map).monsters.filter(v=>v!==m&&v.hp>0&&Math.hypot(v.x-m.x,v.z-m.z)<=7).slice(0,3)){
    neighbor.slow=Math.max(neighbor.slow||0,.2);neighbor.slowUntil=Math.max(neighbor.slowUntil||0,procAt+2500);
   }
  }
 }
 if(!replay)amount*=communityId(a.map)?a.mapModifiers?.damage??1:1;if(!(amount>0))return 0;const now=Date.now(),stats=ancientGearStats(profile),scaledDamage=(replay?amount:amount*(source!=='weapon'?(1+((ANCIENT_KINDS[m.kind]?.boss||m.kind==='chief'||m.kind==='lord')?stats.bossSkill:0))*(1+(m.hp/m.maxHp<.3?stats.finisherSkill:0)):1)*bestiaryIncoming(m,a.x,a.z,now)*monsterIncoming(m,now)*(m.slowUntil&&m.slowUntil>now?1+stats.slowedBonus:1))*(replay?1:levelPressure(profile.level,m.level,this.combatPolicy(a.map).suppression).outgoing),actual=boundedAncientDamage(scaledDamage,artifactWard?Math.max(0,m.hp-1):m.hp);if(!actual)return 0;const fusion=a.skillRuntime?.fusion;const healingBefore=a.hp;
 if(fusion&&a.profession==='abyssal'){
  fusion.energy=Math.min(100,fusion.energy+2);
  if((fusion.avatar||0)>now){
   a.hp=Math.min(a.maxHp||100,a.hp+actual*(activeSkill(a,'avatar',now)>1?.35:.25));
   if(m.hp<=actual){fusion.avatar=Math.min(now+15000,fusion.avatar!+1500);a.skillRuntime!.effects.avatar.until=fusion.avatar;}
  }else if(m.dots?.some(dot=>dot.owner===a.name&&dot.skillId==='abysstouch'))a.hp=Math.min(a.maxHp||100,a.hp+actual*.08);
 }
 const damage=Number.isFinite(scaledDamage)?Math.max(1,Math.floor(scaledDamage)):actual;const entries=m.contributions??=[];const credit=entries.find(e=>e.name===a.name);if(credit)credit.damage+=actual;else entries.push({name:a.name,damage:actual});if(!m.scripted&&!communityId(a.map))(m.contributionsForMastery??={})[a.name]=1;const life=source==='weapon'?(equippedGear(profile,'weapon')?.lifesteal||0)+stats.lifesteal:0;if(life&&a.hp>0)a.hp=Math.min(a.maxHp||100,a.hp+Math.floor(actual*life));
 if(artifactRun?.artifact?.revision===2&&artifactRun.leader===a.name){
  const mark=fusion?.marks[m.id],combo=attack==='voidslash'&&!!mark&&mark.until>now||attack==='artifact:voidslash';
  recordArtifactHit(artifactRun,{id:attack||'',kind:m.kind,target:m.id,actual,maxHp:m.maxHp,killed:actual>=m.hp,combo,reacting:!!elementalReaction,consumed:attack==='devour'&&!!m.masteryMarks?.[a.name+':abysstouch:devour'],now});
  artifactRun.artifact.evidence!.healed+=Math.max(0,a.hp-healingBefore);this.dungeons().save(artifactRun);
 }
 recordMasteryDamage(m,a.name,attack,actual);recordAuthorityHit(a,m,actual,attack,now);m.target=attacker;m.hp=Math.max(0,m.hp-actual);for(const chain of potion.chains)this.damageMonster(ws,a,chain.target as Monster,chain.damage,'body',a.name,'skill','potion:lightning',nearbyMonsters);recordAdvancedAbyssHit(a,m,actual,attack,a.map||'tribe',now);if(a.advancement==='spiritcaller'&&source!=='summon')runtime(a).advancedPriority=m.id;noteLineOpening(a,a.map||'tribe',m,now);recordPactDamage(a,a.map||'tribe',m.id,actual,attack,now);

 if(m.hp===0&&m.judgment?.owner===a.name&&m.judgment.until>now){
  for(const nearby of nearbyMonsters||[]){
   if(nearby.dormant||!skillAreaHits(m,nearby,8,a.map||'tribe'))continue;
   if((nearby.weakUntil||0)>now&&(nearby.weak||0)>.2)continue;
   nearby.weak=.2;
   nearby.weakUntil=Math.max(nearby.weakUntil||0,now+4500);
  }
 }
 if(m.scripted&&m.hp<=m.maxHp*.45){
 const trial=this.dungeons().get(a.name);
 if(trial&&trial.map===a.map&&trial.status==='active'&&trial.stage===2&&trial.artifact?.id==='hourglass'&&!trial.artifact.bossRewound){
  trial.artifact.bossRewound=true;this.dungeons().save(trial);
  m.hp=Math.round(m.maxHp*.72);this.artifactFx(a,'hourglass',m.x,m.z);
 }
}if(!m.scripted&&communityId(a.map)<50000000)this.battle().hit(a.name,a.profession||'adventurer',source,actual,m.hp===0,attack);this.send(ws,{type:'hit',id:m.id,damage,zone,source,critical,lethal:m.hp===0});if(m.hp===0){this.recordTerminusKill(m,a);m.respawnAt=m.resonanceOwner?Number.MAX_SAFE_INTEGER:m.kind==='noble_echo'?Number.MAX_SAFE_INTEGER:now+(ANCIENT_KINDS[m.kind]?.boss?m.kind==='rootwarden'?rand(90000,180000):120000:m.kind==='lord'?120000:m.kind==='chief'?90000:mobRespawnDelay(new Set(this.allSockets().map(peer=>this.readSocket(peer) as Player|null).filter(p=>p&&(p.map||'tribe')===(a.map||'tribe')&&p.hp>0&&now-p.seen<=15000).map(p=>p!.name)).size));m.action='dead';if(m.spawnRespawn)m.respawnAt=now+m.spawnRespawn*1000;if(communityId(a.map)){this.ctx.storage.sql.exec('INSERT INTO community_mob_cooldowns VALUES(?,?,?) ON CONFLICT(map,spawn) DO UPDATE SET until=excluded.until',a.map!,m.id,m.respawnAt)}if(isAncientBoss(m.kind))for(const peer of this.allSockets()){const observer=this.readSocket(peer) as Player|null;if(observer&&(observer.map||'tribe')===(a.map||'tribe'))this.send(peer,{type:'bossDeath',id:m.id});}if(m.scripted&&(this.dungeonFor(a.map||'tribe')?.artifact||this.dungeonFor(a.map||'tribe')?.authority)){m.contributions=[];return actual;}if(communityId(a.map)>=50000000||this.dungeonFor(a.map||'tribe')?.tower){this.send(ws,{type:'kill',id:m.id,boss:isAncientBoss(m.kind),monster:{kind:m.kind,level:m.level,title:m.title},xp:0,coins:0,drops:{},gearDrops:[],profile:this.read(a.name)});m.contributions=[];return actual;}const xp=Math.floor((communityId(a.map)&&isAncientBoss(m.kind)?ancientCommunityBossXP(m.kind,m.level):ancientMonsterXP(m.kind,m.level))*(m.scripted&&!communityId(a.map)?0:m.temporary?.25:1)*(m.level>200?.85:m.level>=150?.95:1)),coins=m.scripted&&!communityId(a.map)?0:ancientCoinReward(ancientMonsterCoinXP(m.kind,m.level,!!communityId(a.map)&&isAncientBoss(m.kind))*(m.temporary?.25:1)),entries=m.contributions||[{name:a.name,damage:actual}],names=entries.map(e=>e.name),xpParts=splitContribution(m.scripted&&!communityId(a.map)?0:(!isDungeonMap(a.map)?Math.floor(ancientStandardKillXP(m.kind,m.level)*(m.temporary?.25:1)):isAncientBoss(m.kind)?Math.floor(ancientStandardKillXP(m.kind,m.level)*(m.temporary?.25:1)):ancientKillExperience(dungeonEliteXP(xp,m.kind,m.level,this.dungeonFor(a.map||'tribe')),m.level)),entries),coinParts=splitContribution(Math.round(coins*100),entries),loot=new Map(names.map(name=>[name,{drops:{} as Record<string,number>,gear:[] as import('./ancient-gear').AncientGear[]}]));const boss=isAncientBoss(m.kind),winner=topContributor(entries)!;const field=!boss&&!m.temporary&&!isDungeonMap(a.map)?ancientFieldReward(m.level,a.map||'tribe',Math.random,m.kind):{drops:{},gear:[]};const drops=m.temporary||isDungeonMap(a.map)?{}:{...(communityId(a.map)?{}:ancientCraftMaterials(m.kind)),...field.drops};if(!m.temporary)Object.assign(drops,skillDrops(m.kind,Math.random,this.read(winner).profession,m.level,this.read(winner).level));for(const [key,count]of Object.entries(drops))for(let i=0;i<count;i++){const reward=loot.get(boss&&key.startsWith('skillbook:')?winner:contributionOwner(entries))!;reward.drops[key]=(reward.drops[key]||0)+1;}for(const item of m.temporary||isDungeonMap(a.map)?[]:ancientGearLoot(m.kind,Math.random,m.level,a.map||'tribe'))loot.get(boss?winner:contributionOwner(entries))!.gear.push(item);for(const item of field.gear){const owner=contributionOwner(entries),reward=loot.get(owner)!;if((this.read(owner).gear?.length||0)<1000)reward.gear.push(item);else{const q=gearDefinition(item.key)!.quality,key=GROWTH_MATERIALS[q-1];reward.drops[key]=(reward.drops[key]||0)+[2,3,4][q-1];}}for(const name of names){const p=this.read(name),personalXP=xpParts.find(v=>v.name===name)!.amount,personalCoins=coinParts.find(v=>v.name===name)!.amount/100,reward=loot.get(name)!;p.coins=Math.round((p.coins+personalCoins)*100)/100;const masteryUps:string[]=[];
 if(boss&&!m.scripted&&!m.temporary&&!communityId(a.map))recordArtifactVictory(p,m.kind,entries.find(entry=>entry.name===name)!.damage/entries.reduce((sum,entry)=>sum+entry.damage,0));
 if(!m.scripted&&!m.temporary&&!communityId(a.map)){
  const route=advancementRoute(p);
  const points=masteryReward(p.level,m.level,boss,m.kind==='chief');
  if(p.profession!=='necromancer')for(const index of [0,1,2])if(trainFusionPassive(p,index,points))masteryUps.push('fusion-passive:'+index);

  const candidates=new Set<string>(),advancedSlots=new Set<string>();
  const prefix=route?'advancement:'+route.id+':':'';
  if(name===a.name&&attack)candidates.add(attack==='artifact:voidslash'?'voidslash':attack);
  for(const id of contributedMastery(m,name))candidates.add(id);
  const strengthBefore=p.necromancerStrength||0;

  if(name===a.name&&recordNecromancerKill(a,p,m,now)){
   const consumed=Math.max(1,Math.ceil((p.necromancerStrength||0)-strengthBefore));
   if(awardMastery(p,'consumeSoul',consumed))masteryUps.push('consumeSoul');
  }
  for(const [key,mark] of Object.entries(m.masteryMarks||{}))if(mark.owner===name&&mark.until>now&&(!contributionMasterySkills.includes(mark.id as typeof contributionMasterySkills[number])||key===name+':abysstouch:devour'))candidates.add(mark.id);
  if(route){
   for(const id of candidates)if(id.startsWith(prefix))advancedSlots.add(id.endsWith(':link')?'Q':id.slice(prefix.length,prefix.length+1));
   for(const key of advancedSlots)if(awardAdvancementMastery(p,route.id,key,points))masteryUps.push(prefix+key);
  }
  if(name===a.name)for(const id of ['avatar','voiddomain'])if(activeSkill(a,id,now))candidates.add(id);
  for(const id of candidates)if(SKILLS[id]?.job===p.profession&&awardMastery(p,id,points))masteryUps.push(id);
 }
 const awardedXP=gainXP(p,personalXP);p.gear??=[];p.gear.push(...reward.gear);for(const [key,count]of Object.entries(reward.drops))p.materials[key]=(p.materials[key]||0)+count;if(!m.scripted)advanceQuest(p,{kind:'kill',map:a.map||'tribe',monster:m});if(!m.temporary&&!isDungeonMap(a.map))this.research().kill(name,m.kind);if(boss&&!m.scripted&&!m.temporary&&name===winner&&p.gearHunt&&gearHuntCounts(p.gearHunt.key,m.kind,a.map||'tribe',m.level))p.gearHunt.count=Math.min(gearHuntQuota(p.gearHunt.key),p.gearHunt.count+1);if(!m.scripted)ascensionKill(p,a.map||'tribe',m.kind,m.level);this.save(name,p);for(const peer of this.allSockets()){const player=peer===ws?a:this.readSocket(peer) as Player|null;if(player?.name!==name)continue;this.syncQuestHealth(player,p);this.persistHealth(player);this.writeSocket(peer,player);this.send(peer,{type:'kill',masteryUps,id:m.id,boss,monster:{kind:m.kind,level:m.level,title:m.title},xp:awardedXP,coins:personalCoins,drops:reward.drops,gearDrops:reward.gear,contribution:entries.find(e=>e.name===name)!.damage/entries.reduce((sum,e)=>sum+e.damage,0),profile:p})}this.sharePartyRewards(name,personalXP,personalCoins,boss?Object.fromEntries(Object.entries(reward.drops).filter(([key])=>!key.startsWith('skillbook:'))):reward.drops,boss?[]:reward.gear,names)}m.contributions=[];delete m.masteryDamage;delete m.contributionsForMastery;delete m.masteryMarks;this.scriptEvent(ws,a,'kill',m.kind);}return actual;}
 private sharePartyRewards(killer:string,xp:number,coins:number,drops:Record<string,number>,gearDrops:import('./ancient-gear').AncientGear[],exclude:string[]=[]){for(const name of this.parties().recipients(killer).filter(name=>!exclude.includes(name))){const p=this.read(name),reward=ancientPartyShare(p,xp,coins,drops,gearDrops);gainXP(p,reward.xp);advanceQuest(p,{kind:'partyReward'});this.save(name,p);for(const ws of this.allSockets()){const a=this.readSocket(ws) as Player|null;if(a?.name===name){this.syncQuestHealth(a,p);this.persistHealth(a);this.writeSocket(ws,a);this.send(ws,{type:'partyReward',killer,...reward,profile:p})}}}}
 private moveMonster(m:Monster,x:number,z:number,step:number){if(m.kind==='brokenwing'&&(m.air??9)>2.5){const map=m.map||'blight',dx=x-m.x,dz=z-m.z,n=Math.hypot(dx,dz),travel=Math.min(n,step),sx=m.x,sz=m.z;for(let d=.25;d<=travel+.25;d+=.25){const t=Math.min(travel,d)/(n||1),nx=sx+dx*t,nz=sz+dz*t,feet=combatBodyFeet(m,ancientMapHeight(map,nx,nz,m.y));if(communityId(map)?communityBlocked(map,nx,nz,ancientHitbox(m.kind).radius,feet,'monster'):blocked(nx,nz,ancientHitbox(m.kind).radius,map,feet))break;m.x=nx;m.z=nz;}m.path=[];return;}if(communityId(m.map)||isDungeonMap(m.map)||m.map==='forest'||m.map==='city'||m.map==='blight'||m.map==='origin'||m.map==='terminus'||m.map==='dunes'||m.map==='skyreach'||m.map==='frostcourt'||m.map==='starfall'||m.map==='sanctum'){const now=Date.now();if(now>=(m.pathAt||0)||Math.hypot(x-(m.pathX??x),z-(m.pathZ??z))>(communityId(m.map)?2.5:8)){if((m.map==='terminus'||m.map==='origin')&&this.chapterPathBudget--<=0){m.pathAt=now+250;return;}if(communityId(m.map)){const route=communityRoute(m.map!,m.x,m.z,x,z,now,m.y||0);if(!route.deferred)m.path=route.points;m.pathAt=now+(route.deferred?200:1200);}else{m.path=isDungeonMap(m.map)?dungeonPath(m.x,m.z,x,z,m.map):(m.map==='origin'?((ax:number,az:number,bx:number,bz:number)=>chapterPath('origin',ax,az,bx,bz)):m.map==='terminus'?terminusPath:m.map==='dunes'?dunesPath:m.map==='skyreach'?skyreachPath:m.map==='frostcourt'?frostcourtPath:m.map==='starfall'?starfallPath:m.map==='sanctum'?sanctumPath:m.map==='blight'?blightPath:m.map==='city'?cityPath:forestPath)(m.x,m.z,x,z);m.pathAt=now+4000;}m.pathX=x;m.pathZ=z}while(m.path?.length&&Math.hypot(m.path[0].x-m.x,m.path[0].z-m.z)<.7)m.path.shift();if(m.path?.length){x=m.path[0].x;z=m.path[0].z}}const dx=x-m.x,dz=z-m.z,d=Math.hypot(dx,dz)||1;step=Math.min(step,d);const nx=m.x+dx/d*step,nz=m.z+dz/d*step;const run=m.map&&this.dungeonFor(m.map),solid=(x:number,z:number)=>(communityId(m.map)?communityBlocked(m.map!,x,z,.65,m.y||0,'monster'):blocked(x,z,1,m.map,m.y))||(m.map==='sanctum'&&!this.optics().opened&&sanctumGateCrosses(m.x,m.z,x,z))||!!run&&dungeonRubbleBlocked(run,x,z,1);const canStep=(x:number,z:number)=>!solid(x,z)&&(!communityId(m.map)||communityLineWalk(m.map!,m.x,m.z,x,z,.65,m.y||0,'monster'));const oldX=m.x,oldZ=m.z;if(canStep(nx,nz)){m.x=nx;m.z=nz}else if(canStep(m.x,nz))m.z=nz;else if(canStep(nx,m.z))m.x=nx;if(communityId(m.map))m.y=communityHeight(m.map!,m.x,m.z,m.y||0,'monster');if(step>.01&&Math.hypot(m.x-oldX,m.z-oldZ)<.001&&m.path?.length){m.path=[];m.pathAt=0}}
 webSocketClose(ws:WebSocket){this.battleStore?.flush(true);const a=this.readSocket(ws) as Player|null;if(a?.connectionId)endPlaySession(this.ctx.storage.sql,a.name,a.connectionId,false,Math.min(Date.now(),a.seen+5000));if(a&&!this.connections().some(peer=>peer!==ws&&(this.readSocket(peer) as Player|null)?.name===a.name)){this.persistPosition(a);this.persistHealth(a);this.persistAbilities(a)}this.writeSocket(ws,null)} webSocketError(ws:WebSocket){this.webSocketClose(ws);try{ws.close(1011,'Connection error')}catch{}}
}
import {ANCIENT_SUPPLIES,buyAncientSupply,useAncientSupply,chooseAncientProfession,fuseAncientProfession} from './ancient-commerce';

function profileArtifact(p:AncientProfile){return {id:p.artifactEquipped,stage:artifactStage(p)};}
