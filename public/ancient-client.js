import {createArtifactActiveVisuals} from './ancient-artifact-active-visuals.js';
import {enrichAncientMap} from './ancient-map-landmarks.js';
import {buildOriginScene} from './ancient-chapter-worlds.js';
import {createAncientPerspective} from './ancient-perspective.js';
import {equippedAncientSkin,ancientSkinInspectionDuration} from './ancient-skins.js';
import {communityFlightStep} from './ancient-community-models.js';
import './desktop-ui-opacity.js';
import {chooseStartupLanguage} from './startup-language.js';
import {buildTerminusScene} from './ancient-chapter-worlds.js';
import {TERMINUS_SKILLS,terminusCanEnter} from './ancient-terminus.js';
import {AUTHORITY_MAP_NAMES} from './ancient-authority.js';
import {createArtifactDiscovery} from './ancient-artifact-discovery.js';
import {ARTIFACT_CHALLENGES,ARTIFACT_ELEMENTS} from './ancient-artifact-trials.js';
import {playAncientSound,prepareAncientAudio,resumeAncientAudio,stopAncientAudio} from './ancient-audio.js';
import {entryTimer,entryStage,yieldEntry} from './ancient-entry-performance.js';
import {createMapLoading} from './ancient-map-loading.js';
import {createAncientTouchControls} from './ancient-touch-controls.js';
import {uiHeight,uiCoord,mobileDevice} from './mobile-ui.js';
import {renderWorkshopBrowser} from './ancient-workshop-ui.js';
import {getCommunitySource} from './ancient-community.js';
import {communityPlatformCarry} from './ancient-community.js';
import {createPhotoMode} from './ancient-photo-mode.js';
import {createHUDEditor} from './astrift-hud-editor.js';
import {tutorialContext,tutorialEvent,openTutorialManager} from './smart-onboarding.js';
import {buildAuthorityScene} from './ancient-authority-scene.js';
import {createAuthorityTokens} from './ancient-authority-ui.js';
import {previewArtifact} from './ancient-artifact-model.js';
import {ARTIFACT_ACTIVE_COOLDOWNS,artifactFragmentPlan,artifactFragmentProgress,ARTIFACTS,ARTIFACT_TRACE_COUNT,ARTIFACT_CLUES,ARTIFACT_ROUTES,ARTIFACT_STAGES,artifactMastery,artifactMasteryRequirement,artifactRequirement,artifactClueFound,canStartArtifactTrial} from './ancient-artifacts.js';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {formatAncientNumber} from './ancient-number-format.js';
import {createAncientSkinUI} from './ancient-skin-ui.js?v=20261111-skin-polish-1';
import {createAncientSkinModel} from './ancient-skin-model.js?v=20261111-skin-polish-1';
import {createAncientPuzzleUI} from './ancient-puzzle-ui.js?v=20261111-puzzle-timed-1';
import {clientUpdateRequired} from './client-version.js';
import {apiURL,diagnosticFetch} from './network-diagnostics.js';
import {poseCommunityFurniture} from './ancient-community-amenities.js';
import {setChapterState,chapterMovementScale} from './ancient-geography.js';
import {createChapterFeatureUI} from './ancient-chapter-feature-ui.js';
import {buildDunesScene} from './ancient-chapter-worlds.js?v=20261107-chapter-colliders-1';
import {DUNES_LEVEL} from './ancient-dunes.js';
import {buildTowerScene} from './ancient-tower-scene.js?v=20261101-tower-2';
import {renderTowerCard} from './ancient-tower-ui.js';
// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {openGameGuide} from './game-guide.js';
import {renderAccountPanel} from './account-auth-panel.js';
import {accountEmailError} from './account-email-ui.js';
import {authenticateAccount,logoutAccount} from './account.js';
import {createAncientPotionVisuals,updateAncientRemotePotion} from './ancient-potion-visuals.js';
import {createCombatNotices} from './ancient-combat-notices.js';
import {createCommunityPlay} from './ancient-community-play.js?v=20261102-map-script-ui-2';
import {renderAncientNavigation,updateAncientFriendUnread} from './ancient-navigation.js?v=20261113-menu-2';
let friendUnread=0;
import {weaveCollections} from './ancient-collection-weave.js?v=20261020-weavefix-1';
import {createCollectionsUI} from './ancient-collections-ui.js?v=20261025-jade-fusion-1';
import {collectionName,collectionError} from './ancient-collection-label.js?v=20261021-jade-wear-1';
import {createJadeWearVisuals} from './ancient-jade-wear-visuals.js?v=20261022-world-fixes-1';
import {createCollectionDisplay} from './ancient-collection-display.js?v=20261021-jade-wear-1';
import {renderGearHunt} from './ancient-gear-workshop.js';
import {createHuntsUI} from './ancient-hunts-ui.js?v=20261018-cast-hands-1';
import {createAncientLeisure} from './ancient-leisure-ui.js?v=20261022-world-fixes-1';
import {createGrowthHud} from './ancient-growth-hud.js?v=20261016-growth-1';
import {LEISURE_ITEMS,leisureErrorText} from './ancient-leisure.js?v=20261021-skyreach-market-1';
import {createAncientFriendsUI} from './ancient-friends-ui.js?v=20261030-friend-unread-1';
import {createAncientConnectionUI} from './ancient-connection-ui.js';
import {createAncientConnection} from './ancient-connection.js?v=20261113-reconnect-1';
import {navigateWorld} from './world-navigation.js?v=20261012-ancient-auth-buttons-1';
import {createAncientDeathUI} from './ancient-death-ui.js?v=20261013-regression-fixes-1';
import {releaseAncientInstances} from './ancient-model-cleanup.js?v=20261013-regression-fixes-1';
import {combatNow,syncCombatClock} from './ancient-combat-clock.js';
import {createAncientHitFeedback} from './ancient-hit-feedback.js?v=20261025-impact-2';
import {createAncientInputSettings,ancientInputCode,ancientKeyLabel,ancientSensitivity,ancientPerspective} from './ancient-input-settings.js';
import {createAccountPreferences} from './ancient-account-preferences.js';
import {createJourneyUI} from './ancient-journey-ui.js';
import {createAncientScreenLayout} from './ancient-screen-layout.js?v=20261025-grouped-1';
import {slideAncientMove,createMeleeBuffer,monsterAttackFacing} from './ancient-control-feel.js';
import {createPanelMemory} from './ancient-panel-memory.js';
import {createCommunityMapsUI} from './ancient-community-ui.js';
import {communityCeiling,communityPlayerHeight,communityId,setCommunityMap,getCommunityMap} from './ancient-community.js';
import {buildCommunityScene,communitySkyTexture,applyCommunityMirrors} from './ancient-community-scene.js';
import {renderAncientTitles} from './ancient-titles-ui.js?v=20261109-title-gallery-1';
import {createAncientLeaderboard} from './ancient-leaderboard-ui.js?v=20261109-title-gallery-1';
import {createBranchGuide} from './ancient-branch-ui.js?v=20261017-guide-position-1';
import {isHoly,holyName} from './ancient-ascension.js?v=20261014-new-professions-1';
import {attachAdvancementRegalia} from './ancient-advancement-model.js';
import {attachHolyRegalia} from './ancient-holy-model.js?v=20261024-elemental-body-1';
import {installAdaptiveRender} from './adaptive-render.js?v=20261015-budget-1';
import {ancientPlayerLabel,puzzleTitleColor,puzzleTitleName,drawPuzzleTitleFrame} from './ancient-player-label.js?v=20261109-title-gallery-1';
import {createAncientMailUI} from './ancient-mail-ui.js?v=20261015-mail-1';
import {SKYREACH_LEVEL} from './ancient-skyreach.js?v=20261021-skyreach-market-1';
import {buildSkyreachScene} from './ancient-skyreach-scene.js?v=20261107-chapter-colliders-1';
import {FROSTCOURT_LEVEL} from './ancient-frostcourt.js?v=20261020-frostcourt-1';
import {buildFrostcourtScene} from './ancient-frostcourt-scene.js?v=20261107-chapter-colliders-1';
import {STARFALL_KINDS,STARFALL_LEVEL} from './ancient-starfall.js?v=20261015-starfall-1';
import {buildStarfallScene} from './ancient-starfall-scene.js?v=20261107-chapter-colliders-1';
import {createAscensionTracker} from './ancient-ascension-ui.js?v=20261012-ascension-1';
import {createProgressFeedback} from './ancient-progress-feedback.js?v=20261012-new-player-flow-1';
import {createStoneworkUI} from './ancient-stonework-ui.js?v=20261021-jade-wear-1';
import {createAncientInventoryUI} from './ancient-inventory-ui.js?v=20261025-navigation-1';
import {BESTIARY} from './ancient-bestiary.js?v=20261012-new-player-flow-1';
import {createBestiaryFX} from './ancient-bestiary-fx.js?v=20261025-visible-chain-1';
import {SANCTUM_KINDS,SANCTUM_LEVEL,sanctumGateBlocks,sanctumGateCrosses,newSanctumOptics} from './ancient-sanctum.js?v=20261012-new-player-flow-1';
import {buildSanctumScene} from './ancient-sanctum-scene.js?v=20261107-chapter-colliders-1';
import {createSanctumUI,renderPurification} from './ancient-sanctum-ui.js?v=20261014-dungeon-puzzles-1';
import {BLIGHT_KINDS,BLIGHT_LEVEL} from './ancient-blight.js?v=20261012-new-player-flow-1';
import {buildBlightScene} from './ancient-blight-scene.js?v=20261107-chapter-colliders-1';
import {createBlightUI,tintCorrupted} from './ancient-blight-ui.js?v=20261012-new-player-flow-1';
import {buildDungeonScene} from './ancient-dungeon-scene.js?v=20261016-hunts-1';
import {createAncientChat} from './ancient-chat.js?v=20261012-new-player-flow-1';
import {createDungeonMechanismUI} from './ancient-dungeon-mechanism-ui.js?v=20261014-dungeon-puzzles-1';
import {createDungeonUI} from './ancient-dungeon-ui.js?v=20261016-hunts-1';
import {isDungeonMap,setDungeonGeometry,dungeonRubbleBlocked,dungeonControlClear} from './ancient-dungeon.js';
import {gearAffixDescription,gearName,gearDefinition,equippedGear,ancientMeleeDamage,ancientMeleeInterval,FORGE_MATERIAL_NAMES} from './ancient-gear.js?v=20261021-skyreach-market-1';
import {createAncientGearUI} from './ancient-gear-ui.js?v=20261018-cast-hands-1';
import {createAncientCastGestures,updateAncientRemoteCast} from './ancient-cast-gestures.js?v=20261018-cast-hands-1';
import {createAncientMeleeVisuals,attachAncientRemoteGear,clearAncientRemoteGear,updateAncientRemoteMelee} from './ancient-melee-visuals.js?v=20261022-world-fixes-1';
import {createAncientBossFX} from './ancient-boss-fx.js?v=20261021-skyreach-market-1';
import {activeBossForm,BOSS_CARDS} from './ancient-boss-cards.js?v=20261015-starfall-1';
import {renderBossCards} from './ancient-boss-card-ui.js?v=20261012-new-player-flow-1';
import {buildCityScene} from './ancient-city-scene.js?v=20261012-new-player-flow-1';
import {CITY_KINDS,cityCeiling} from './ancient-city.js?v=20261022-world-fixes-1';
const ANCIENT_FIREARMS_ENABLED=false;
// The dungeon panel uses the same authenticated profile and equipment as the shared world.
import {motionPoint} from './ancient-forced-motion.js?v=20261022-world-fixes-1';
import {createMonsterProjectile} from './ancient-projectile-model.js?v=20261022-world-fixes-1';
import * as THREE from './three.module.js';
import {createMapObjectUI} from './ancient-interactable-ui.js?v=20261012-new-player-flow-1';
import {createAncientQuestUI} from './ancient-quest-ui.js?v=hidden-stories-1';
import {currentQuest,questMapUnlocked} from './ancient-quests.js?v=20261021-skyreach-market-1';
import {ancientMovementMultiplier} from './ancient-rules.js';
import {PROFESSIONS,SKILLS,skillBookName,skillDamageMultiplier,activeSkill,skillSpeedMultiplier,skillFireMultiplier} from './ancient-skills.js?v=20261109-cast-range-60';
import {createAncientSkillUI} from './ancient-skill-ui.js?v=advancement-1';
import {createResearchUI} from './ancient-research-ui.js?v=20261021-skyreach-market-1';
import {attachTrialBadge} from './ancient-trial-badge.js?v=20261016-activities-1';
import {createProfessionTrialsUI} from './ancient-trials-ui.js?v=20261017-trial-3d-1';
import {createAncientSkillVisuals} from './ancient-skill-visuals.js?v=advancement-1';
import {accountEmailUI,accountSession,accountApi as baseAccountApi} from './account.js';
import {createAncientAPI} from './ancient-api.js?v=20261111-feedback-1';
const accountApi=createAncientAPI({fallback:baseAccountApi,session:accountSession});
import {ANCIENT_KINDS,GUNS,weaponLootName,ANCIENT_POTIONS,ancientStacks,QUALITY,MATERIAL_NAMES,RECIPES,weaponDamage,upgradeCost,xpNeeded,ancientMapHeight,blocked as mapBlocked,lineClear as mapLineClear,forestHeight,FOREST_KINDS,ancientSpread,ancientSpreadOffset,ancientMoveCorrection} from './ancient-rules.js?v=20261022-world-fixes-1';
import {buildAncientScene,buildAncientSceneAsync,buildForestScene,createAncientCreature,createAncientBeast,animateCreature} from './ancient-scene.js?v=20261101-unique-chapters-4';
import {createWeaponViewModels} from './weapon-viewmodel.js?v=20261006-touch-editor-3';
import {activeSkin,applySkin,syncSkinProfile,updateSkinPulse} from './skin-system.js?v=20261009-7';
import {rebuildWeaponOptic} from './weapon-optics.js?v=20261009-7';
if(location.hostname.endsWith('.pages.dev')||location.hostname.endsWith('.github.io')){window.__ASTRIFT_API_ORIGIN__='https://play.astrift.com';const nativeFetch=window.fetch.bind(window);window.fetch=(input,init)=>nativeFetch(typeof input==='string'&&input.startsWith('/api/')?window.__ASTRIFT_API_ORIGIN__+input:input,init)}
const endEvaluation=entryTimer('startup.moduleEvaluation');
const $=id=>document.getElementById(id),en=()=>localStorage.getItem('astrift.language.v1')!=='zh',L=(zh,eng)=>en()?eng:zh;
const progressFeedback=createProgressFeedback(en);
const QUALITY_EN=['','Common','Rare','Epic','Legendary','Mythic'],MATERIAL_EN={edictCore:'Twinphase Edict Core',forgeSigil:'Oathforge Sigil',starCore:'Sunken Starcore Shard','supply:purity':'Purification Sigil',verdictShard:'Verdict Crystal',blightHeart:'Blightheart Shard',core:'Phase Core',wood:'Ancient Wood',stone:'Flint',bone:'Beast Bone',fang:'Grox Fang',spear:'Shardfang Spearhead',totem:'Chieftain Totem',crown:'Gorash Sigil',mossHide:'Mossback Hide',thornSeed:'Thorn Seed',crystalShard:'Crystal Shard',rootHeart:'Ancient Root Heart',metalCrystal:'Aurum Crystal Core',woodCrystal:'Verdant Crystal Core',waterCrystal:'Tidal Crystal Core',fireCrystal:'Ember Crystal Core',earthCrystal:'Terra Crystal Core'};
const names={...Object.fromEntries(Object.entries({...ANCIENT_KINDS,...STARFALL_KINDS,...BESTIARY,...FOREST_KINDS,...CITY_KINDS,...BLIGHT_KINDS,...SANCTUM_KINDS}).map(([k,v])=>[k,[v.name,v.en]])),grox:['穴居兽','Grox'],hunter:['碎牙猎手','Shardfang Hunter'],chief:['碎骨酋长','Bonebreaker Chieftain'],lord:['远古大酋长·戈拉什','Gorash, Ancient High Chieftain']};
const material=k=>(LEISURE_ITEMS[k]?(en()?LEISURE_ITEMS[k].en:LEISURE_ITEMS[k].name):null)||skillBookName(k,en())||weaponLootName(k,en())||FORGE_MATERIAL_NAMES[k]?.[en()?1:0]||(en()?MATERIAL_EN[k]:MATERIAL_NAMES[k])||({hollowSeal2:L('兽骨地穴印记','Bonebound Hollow Seal'),hollowSeal3:L('碎骨地穴印记','Bonebreaker Hollow Seal'),hollowSeal4:L('酋长地穴印记','Chieftain Hollow Seal')}[k])||k,label=w=>en()?`[${QUALITY_EN[w.quality]}] ${w.gun} [Lv.${w.level} · ${w.stars}★]`:`[${QUALITY[w.quality]}]${w.gun}[${w.level}级${w.stars}星]`;
let mapCategory='normal';let forcedMotion=null;let sanctumOptics=newSanctumOptics();let currentMap='tribe',dungeonRun=null,spectateName='';const blocked=(x,z,r=.6,feet=camera.position.y-1.7)=>mapBlocked(x,z,r,currentMap,feet)||(currentMap==='sanctum'&&!sanctumOptics.opened&&sanctumGateBlocks(x,z,r))||!!dungeonRun&&dungeonRubbleBlocked(dungeonRun,x,z,r),ground=(x,z,feet)=>communityId(currentMap)&&Number.isFinite(feet)?communityPlayerHeight(currentMap,x,z,feet):ancientMapHeight(currentMap,x,z,feet);
let profile=null,socket=null,worldReady=false,active=false,paused=false,view='lobby',tab='owned',busy=false,me=null,lastMove=0,lastShot=0,ammo=0,reloadAt=0,aim=false,fire=false,yaw=Math.PI,pitch=0,vy=0,kick=0,hitUntil=0,lastFrame=0;
let artifactDiscoveryUI;let artifactActiveButton=null;
let renderFrameMs=16,touchControls=null,resetCameraTouch=()=>{},lastInputReady=false;
function gameplayInputReady(){return active&&!paused&&!mapLoadingWorld&&!mapWarming&&!!me&&me.hp>0&&accountSession()?.name?.toLowerCase()===me.name?.toLowerCase()&&graphicsReady&&worldReady&&worldConnection.isReady()&&socket?.readyState===1&&!screenLayout.editing&&!accountEmailUI.isOpen&&!document.hidden&&!window.__ASTRIFT_SCENE_SUSPENDED__&&!document.querySelector('.gameGuide[open],.communityEditor:not([hidden]),#astriftNetworkFailure:not([hidden])')&&!questUI.isOpen()&&!communityPlay.isOpen()&&!(mobileDevice&&innerHeight>innerWidth)}
function resetGameplayInput(){touchControls?.reset();resetCameraTouch();touchSprint=false;stick={x:0,y:0};fire=aim=false;keys.clear();move.set(0,0,0);meleeBuffer.clear();swordLiftUntil=0;}
let premiumInspectButton;
function syncGameplayControls(){const allowed=gameplayInputReady();if(artifactActiveButton){artifactActiveButton.hidden=!allowed||!profile?.artifactEquipped;const left=Math.max(0,Math.ceil(((me?.skillRuntime?.cooldowns?.['artifactActive:'+profile?.artifactEquipped]||0)-combatNow())/1000));artifactActiveButton.textContent=left?String(left):'✦';}if(premiumInspectButton){const hidden=!allowed||!me?.skin?.startsWith('celestial-');if(premiumInspectButton.hidden!==hidden)premiumInspectButton.hidden=hidden;}artifactDiscoveryUI?.eligible(allowed);if(touchControls&&touchControls.root.hidden===allowed)touchControls.root.hidden=!allowed;if(!allowed)for(const id of ['ancientSkillHud','ancientQuickbar']){const hud=$(id);if(hud&&!hud.hidden)hud.hidden=true;}if(lastInputReady&&!allowed)resetGameplayInput();lastInputReady=allowed;}

const meleeBuffer=createMeleeBuffer(),moveCorrection=new THREE.Vector3(),panelMemory=createPanelMemory($('ancientPanel'));
const monsters=new Map(),players=new Map(),keys=new Set(),effects=[],mobile=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);let stick={x:0,y:0},touchSprint=false;
const chromebook=/\bCrOS\b/.test(navigator.userAgent);
window.ancientStartupStage?.(20,'正在创建图形设备 / Creating graphics context');
await yieldEntry();
const endContext=entryTimer('startup.webgl');
const canvas=$('ancientCanvas'),renderer=new THREE.WebGLRenderer({canvas,antialias:!chromebook,powerPreference:'high-performance'});
endContext();
const qualityLimit=()=>({smooth:.85,balanced:1.25,sharp:1.5}[localStorage.getItem('astrift.ancient.quality')]||1.25);
let lobbyNeedsPaint=true,lobbyPreparing=false,graphicsReady=true;
let maxRenderRatio=Math.min(devicePixelRatio,qualityLimit());
function applyQuality(){lobbyNeedsPaint=true;maxRenderRatio=Math.min(devicePixelRatio,qualityLimit());renderRatio=maxRenderRatio;renderer.setPixelRatio(renderRatio);}
window.addEventListener('astrift:ancient-quality-loaded',applyQuality);
const minRenderRatio=Math.min(maxRenderRatio,chromebook?.5:.65);
let renderRatio=maxRenderRatio,slowRenderFrames=0,fastRenderFrames=0;
renderer.setPixelRatio(renderRatio);
function tuneRenderResolution(frameMs){
 if(frameMs>29){slowRenderFrames++;fastRenderFrames=0}
 else if(frameMs<19){fastRenderFrames++;slowRenderFrames=0}
 else{slowRenderFrames=0;fastRenderFrames=0}
 let next=renderRatio;
 if(slowRenderFrames>=45)next=Math.max(minRenderRatio,renderRatio-0.15);
 if(fastRenderFrames>=240)next=Math.min(maxRenderRatio,renderRatio+0.15);
 if(next!==renderRatio){renderer.setPixelRatio(next);renderRatio=next;slowRenderFrames=0;fastRenderFrames=0}
}
renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
installAdaptiveRender(renderer,{maxRatio:()=>Math.min(maxRenderRatio,players.size>=2?1:maxRenderRatio),active:()=>active&&!paused});
window.ancientStartupStage?.(35,'正在初始化场景 / Initializing scene');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ab8c3);scene.fog=new THREE.FogExp2(0xc0c8b6,.005);scene.add(new THREE.HemisphereLight(0xc7dfee,0x443a29,1.5));const sun=new THREE.DirectionalLight(0xffd7a0,2.3);sun.position.set(-30,65,-20);scene.add(sun);const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.05,190);camera.rotation.order='YXZ';scene.add(camera);let world={world:new THREE.Group(),fires:[]};scene.add(world.world);window.ancientStartupStage?.(65,'正在准备角色与界面 / Preparing character & interface');const mapScenes={};let shownMap;function showMap(map){const key=communityId(map)?map:isDungeonMap(map)?(dungeonRun?.authority?dungeonRun.authority.job:dungeonRun?.tower?'tower':'dungeon'):map;if(world===mapScenes[key]&&world.world.visible&&key===shownMap)return;shownMap=key;if(!scene.background?.isColor){scene.background?.dispose?.();scene.background=new THREE.Color(0x9ab8c3)}if(!mapScenes[key])mapScenes[key]=key==='tribe'?buildAncientScene(scene):communityId(map)?buildCommunityScene(scene,getCommunitySource(map)||getCommunityMap(map)):['timelord','spacelord'].includes(key)?buildAuthorityScene(scene,key):key==='origin'?buildOriginScene(scene):key==='terminus'?buildTerminusScene(scene):key==='dunes'?buildDunesScene(scene):key==='skyreach'?buildSkyreachScene(scene):key==='frostcourt'?buildFrostcourtScene(scene):key==='starfall'?buildStarfallScene(scene):key==='tower'?buildTowerScene(scene):key==='dungeon'?buildDungeonScene(scene):map==='sanctum'?buildSanctumScene(scene):map==='blight'?buildBlightScene(scene):map==='city'?buildCityScene(scene):buildForestScene(scene);for(const [k,value]of Object.entries(mapScenes)){if(k!==key&&value.world.visible)value.onHidden?.();value.world.visible=k===key;}if(world!==mapScenes[key])bestiaryFX.clear();world=mapScenes[key];if(!communityId(map)&&!isDungeonMap(map))enrichAncientMap(world.world,map);world.onShown?.();scene.background.set(key==='origin'?0x13232d:key==='terminus'?0x171020:key==='timelord'?0x071927:key==='spacelord'?0x100a25:key==='dunes'?0xcbb28c:key==='tower'?0x101b2a:key==='skyreach'?0x203754:key==='frostcourt'?0x8598b0:key==='starfall'?0x123949:key==='dungeon'?0x273342:map==='sanctum'?0xb6d7de:map==='blight'?0x858093:map==='city'?0x778b9b:map==='forest'?0x739a93:0x9ab8c3);scene.fog.color.set(key==='origin'?0x2c4449:key==='terminus'?0x302639:key==='timelord'?0x163549:key==='spacelord'?0x261b46:key==='dunes'?0xd1b995:key==='tower'?0x1f2d43:key==='skyreach'?0x7994b3:key==='frostcourt'?0xa1a9b7:key==='starfall'?0x235665:key==='dungeon'?0x344651:map==='sanctum'?0xd1e5df:map==='blight'?0x9590a3:map==='city'?0x82909e:map==='forest'?0x9db5a3:0xc0c8b6);camera.far=key==='origin'||key==='terminus'?420:['timelord','spacelord'].includes(key)?900:190;camera.updateProjectionMatrix();scene.fog.density=key==='origin'||key==='terminus'?.0025:['timelord','spacelord'].includes(key)?.0012:key==='skyreach'?.0035:key==='frostcourt'?.0045:key==='starfall'?.006:key==='dungeon'?.009:map==='sanctum'?.0028:map==='blight'?.0035:map==='city'?.0035:map==='forest'?.004:.005;if(communityId(map)){scene.background=new THREE.Color(getCommunityMap(map).sky);if(getCommunityMap(map).skyArt?.length)scene.background=communitySkyTexture(getCommunityMap(map));scene.fog.color.set(getCommunityMap(map).sky);scene.fog.density=.002;}else if(!scene.background?.isColor){scene.background?.dispose?.();scene.background=new THREE.Color(0x9ab8c3)}}
const localCorruptionFog=new THREE.Group();scene.add(localCorruptionFog);
const gunGroup=new THREE.Group();camera.add(gunGroup);const models=ANCIENT_FIREARMS_ENABLED?createWeaponViewModels(THREE,gunGroup):{},gunKeys={R6:'revolver',V6:'redline',MP9:'smg',H8:'hammer',A8:'autoShotgun',KX:'lmg',M9:'frost'};for(const m of Object.values(models))m.visible=false;
const flash=new THREE.Mesh(new THREE.ConeGeometry(.04,.19,7),new THREE.MeshBasicMaterial({color:0xffdc90,transparent:true,opacity:0}));flash.rotation.x=-Math.PI/2;flash.position.set(.32,-.23,-1.15);gunGroup.add(flash);
const muzzleLight=new THREE.PointLight(0xffb65a,0,3);muzzleLight.position.copy(flash.position);gunGroup.add(muzzleLight);
const opticMount=new THREE.Group();
const leisureUI=createAncientLeisure({scene,camera,getMap:()=>currentMap,getPlayer:()=>me,getPlayers:()=>players,en,send,clear:(...v)=>mapLineClear(...v,currentMap)});
const screenLayout=createAncientScreenLayout({mobile,en,prepare:()=>{unlock();skillUI.update(performance.now()+200,false);quickbar.update()},onDone:()=>renderPanel()});
const perspective=createAncientPerspective({scene,eye:camera,enabled:()=>active&&(ancientPerspective()==='third'||me?.skinInspectAt&&combatNow()-me.skinInspectAt<ancientSkinInspectionDuration(me.skin))&&!photoMode?.active,blocked:p=>blocked(p.x,p.z,.22,p.y-1.7)||p.y<ground(p.x,p.z,p.y-1.7)+.2,targets:()=>[world.world,...[...monsters.values(),...players.values()].map(a=>a.mesh)],createAvatar:p=>{const boss=activeBossForm(p),mesh=p.form==='swordForm'?skillVisuals.createSwordForm():boss?createAncientCreature(boss.kind,1):p.form==='abyssAvatar'?createAncientSkinModel('void','abyssal'):p.form==='beast'?createAncientBeast():createAncientSkinModel(p.skin,p.profession);if(boss)mesh.scale.multiplyScalar(2.8/mesh.userData.height);else if(p.form==='abyssAvatar'){attachHolyRegalia(mesh,'abyssal');mesh.scale.setScalar(1.22);}else if(!mesh.userData.premium&&p.form!=='beast'&&p.form!=='swordForm'&&!attachAdvancementRegalia(mesh,p.advancement)&&p.holy)attachHolyRegalia(mesh,p.profession);return mesh},releaseAvatar:mesh=>{clearAncientRemoteGear(mesh);releaseAncientInstances(mesh)},animateAvatar:(mesh,p,time,dt,moving,attackAt)=>{mesh.userData.inspectStarted=p.skinInspectAt||0;if(p.form==='swordForm')return;animateCreature(mesh,{action:time-attackAt<400?'attack':moving?'walk':'idle',actionAt:attackAt,hp:p.hp},time,dt);if(!p.form)attachAncientRemoteGear(mesh,p.gear);updateAncientRemoteMelee(mesh,attackAt);updateAncientRemotePotion(mesh,p.drinking,combatNow());}});
function renderGameplay(time,dt){const p=me&&{...me,yaw,skin:me.skin||equippedAncientSkin(profile||{}),form:activeSkill(me,'swordForm')?'swordForm':activeBossForm(me)?.kind||(activeSkill(me,'abyssKingForm')?'abyssKing':activeSkill(me,'spiritAscendant')?'spiritAscendant':activeSkill(me,'avatar')>1?'abyssAvatar':activeSkill(me,'transform')?'beast':'')};perspective.render(renderer,p,time,dt);}
const controls=createAncientInputSettings({en,mobile,onChange:()=>{unlock();stick={x:0,y:0};updateAncientHelp();quickbar.update();screenLayout.schedule()},canLayout:()=>active&&me?.hp>0,onLayout:()=>screenLayout.open()});
const authorityTokensUI=createAuthorityTokens({scene,camera,getMap:()=>currentMap,getProfile:()=>profile,getPlayer:()=>me,send,en,clear:(...args)=>mapLineClear(...args,currentMap)});
const objectUI=createMapObjectUI({scene,camera,getMap:()=>currentMap,getPlayer:()=>me,en,send,clear:(...args)=>mapLineClear(...args,currentMap),ground:(x,z,map)=>ancientMapHeight(map,x,z)});const bossFX=createAncientBossFX(scene);const bestiaryFX=createBestiaryFX(scene);const skillVisuals=createAncientSkillVisuals(scene,camera,gunGroup,resolveCombatActor);let petStates=[];const meleeVisuals=createAncientMeleeVisuals(camera);const potionVisuals=createAncientPotionVisuals(camera,{en});const jadeVisuals=createCollectionDisplay(camera),jadeWearVisuals=createJadeWearVisuals(camera);const castGestures={start(){},update(){},clear(){},weaponSuppressed:false};
let appearanceId='',appearanceCheck=0,adsBlend=0,visualGun='';
function syncAppearance(){const id=activeSkin()?.id||'';if(id!==appearanceId){appearanceId=id;applySkin(models)}}
applySkin(models);
function equipAppearance(gun){const key=gunKeys[gun];if(!key||visualGun===key)return;visualGun=key;models[key].add(opticMount);opticMount.position.set(0,.15,-.1);rebuildWeaponOptic(THREE,opticMount,key);}
async function loadAppearance(){try{const result=await accountApi('account/profile',accountSession());syncSkinProfile(result.profile,models);appearanceId=activeSkin()?.id||''}catch(error){console.warn('Appearance profile unavailable:',error.message)}}
const ray=new THREE.Vector3(),move=new THREE.Vector3(),right=new THREE.Vector3();
const shotRight=new THREE.Vector3(),shotUp=new THREE.Vector3();
let moveSeq=0,lastAck=0;const pendingMoves=new Map();
// Discard prediction history without reusing packet numbers on a live connection.
// Pulls, returns and map corrections must not make all later moves look stale.
function resetMoves(serverSeq=0){moveCorrection.set(0,0,0);meleeBuffer.clear();moveSeq=Math.max(moveSeq,lastAck,Number.isSafeInteger(serverSeq)?serverSeq:0);lastAck=moveSeq;pendingMoves.clear()}
// Pending positions are immutable copies of actual packets; changing them creates false future corrections.
function reconcileMove(state){if(forcedMotion||communityPlay.immobile())return;const seq=state.moveSeq||0;if(seq<=lastAck)return;lastAck=seq;const sent=pendingMoves.get(seq);if(sent){const target=ancientMoveCorrection(camera.position,state,sent),dx=target.x-camera.position.x,dy=target.y-camera.position.y,dz=target.z-camera.position.z;if(Math.hypot(dx,dz)>.03||Math.abs(dy)>.08){if(!blocked(target.x,target.z)){if(Math.hypot(dx,dz)>1.5||Math.abs(dy)>.8){camera.position.set(target.x,Math.max(ground(target.x,target.z,target.y-1.7)+1.7,target.y),target.z);moveCorrection.set(0,0,0)}else moveCorrection.set(dx,dy,dz)}else{moveCorrection.set(0,0,0);camera.position.set(state.x,state.y,state.z)}}else moveCorrection.set(0,0,0)}for(const id of pendingMoves.keys())if(id<=seq)pendingMoves.delete(id)}
function currentSpread(){if(!ANCIENT_FIREARMS_ENABLED)return .006;return ancientSpread(equipped()?.gun,aim,keys.has('KeyW')||keys.has('KeyA')||keys.has('KeyS')||keys.has('KeyD')||Math.hypot(stick.x,stick.y)>.1,camera.position.y>ground(camera.position.x,camera.position.z,camera.position.y-1.7)+1.72,kick)}
function updateSpreadCrosshair(){const cross=$('ancientCross'),radius=currentSpread()*uiHeight()/(2*Math.tan(camera.fov*Math.PI/360));cross.style.setProperty('--spread-radius',Math.max(2,radius)+'px');cross.classList.toggle('aiming',aim)}
$('ancientCross').innerHTML='<span class="crossLeft"></span><span class="crossRight"></span><span class="crossTop"></span><span class="crossBottom"></span><i></i>';
const node=(tag,text,parent)=>{const n=document.createElement(tag);n.textContent=text;if(parent)parent.append(n);return n},button=(text,fn,parent)=>{const b=node('button',text,parent);b.type='button';b.onclick=fn;return b};
const skinUI=createAncientSkinUI();
const gearUI=createAncientGearUI({getProfile:()=>profile,en,action:(kind,data)=>action(kind,data),refresh:renderPanel});const growthHud=createGrowthHud($('ancientHud'),en);
const branchGuide=createBranchGuide({getProfile:()=>profile,getPlayer:()=>me,getMap:()=>currentMap,camera,en,send,clear:(...v)=>mapLineClear(...v,currentMap)});
const skillUI=createAncientSkillUI({open:openMenu,getProfile:()=>profile,getPlayer:()=>me,en,action:(kind,data)=>action(kind,data),cast:castSkill,slot:selectSkillSlot,request:async(kind,data={})=>{const r=await accountApi('ancient/profile',{...accountSession(),action:kind,...data});if(r.profile){profile=r.profile;identity()}return r},join:selectMap});
const questUI=createAncientQuestUI({scene,camera,getProfile:()=>profile,getPlayer:()=>me,getMap:()=>active?currentMap:'tribe',en,send,material,clear:(ax,az,bx,bz)=>mapLineClear(ax,ground(ax,az)+1.5,az,bx,ground(bx,bz)+1.5,bz,currentMap),openPanel:openQuestPanel,beginDialogue:()=>{paused=true;unlock();$('ancientPanel').replaceChildren();$('ancientNav').hidden=false},endDialogue:()=>{paused=false;renderPanel();lock()}});
const deathUI=createAncientDeathUI({container:$('ancientDeath'),en,node,button,names,skills:SKILLS,respawn:()=>send({type:'respawn'}),watch:name=>spectateName=name,leave:()=>exitDungeonToMaps()});
const blightUI=createBlightUI({scene,camera,getMap:()=>currentMap,getPlayer:()=>me,getQuest:()=>profile&&currentQuest(profile),en,send,clear:(...args)=>mapLineClear(...args,currentMap)});
const sanctumUI=createSanctumUI({camera,getMap:()=>currentMap,getPlayer:()=>me,en,send,clear:(...args)=>mapLineClear(...args,currentMap),onSolved:()=>{combatNotices.push(L('镜光回路已接通 · 圣殿通路开启','Mirrorlight circuit complete · Temple passage open'),3500)}});
function openQuestPanel(target){paused=active;unlock();view=target==='stars'||target==='weapons'?'bag':target;if(target==='stars')tab='stars';renderPanel()}
function castSkill(id){if(!gameplayInputReady())return;if(communityPlay.immobile()){communityPlay.control('Mouse0');return}if(communityRules().disableSkills)return;leisureUI.cancel();if(!gameplayInputReady()||me?.drinking)return;sendMove(performance.now());perspective.aim(ray);send({type:'skill',id,direction:ray.toArray()})}
function selectSkillSlot(slot){if(communityRules().disableSkills)return;if(!gameplayInputReady()||me?.drinking)return;send({type:'slot',slot});fire=false;aim=false}
let statusTimer;function status(text){clearTimeout(statusTimer);const target=$('ancientStatus');target.textContent=text||'';target.hidden=!text;if(text)statusTimer=setTimeout(()=>{target.textContent='';target.hidden=true},3500)}
function equipped(){return profile?.weapons.find(w=>w.id===profile.equipped)}
function identity(){if(typeof accountPreferences!=='undefined'&&profile)accountPreferences.sync(profile);if(!profile){for(const id of ['ancientIdentity','ancientExperience','ancientCoins'])$(id).textContent='';$('ancientXpBar').style.width='0%';return;}progressFeedback.update(profile);const titleColor=puzzleTitleColor(profile.puzzleTitle);$('ancientIdentity').style.color=titleColor||'';$('ancientIdentity').textContent=`${titleColor?puzzleTitleName(profile.puzzleTitle.rank,en())+' · ':''}${accountSession()?.name||''} · ${L('等级','Lv.')} ${profile.level}${isHoly(profile)?L(' · 圣级',' · Holy'):''}`;$('ancientExperience').textContent=`XP ${profile.xp.toLocaleString()} / ${formatAncientNumber(xpNeeded(profile.level))}`;$('ancientXpBar').style.width=Math.min(100,profile.xp/xpNeeded(profile.level)*100)+'%';$('ancientCoins').textContent=`${L('远古金币','Ancient Gold')} · ${formatAncientNumber((profile.coins||0),2)}`;const w=equipped();for(const [k,m]of Object.entries(models))m.visible=active&&k===gunKeys[w?.gun];if(ANCIENT_FIREARMS_ENABLED){equipAppearance(w?.gun);syncAppearance();}}
async function action(kind,data={}){const epoch=entryEpoch,session=accountSession();const current=()=>epoch===entryEpoch&&accountSession()?.name===session?.name&&accountSession()?.token===session?.token;if(busy||me?.drinking&&kind!=='profile')return;busy=true;status(kind==='profile'?L('正在加载存档…','Loading save…'):L('正在处理…','Working…'));if(!profile)renderPanel();try{const before=profile;const result=kind==='collectionAutoString'?await weaveCollections((action,data={})=>{if(!current())throw Error('Account changed');return accountApi('ancient/profile',{...session,action,...data})},session?.name||'',p=>{if(current())profile=p}):await entryStage('request.'+kind,()=>accountApi('ancient/profile',{...session,action:kind,...data}));if(!current())return;profile=result.profile;if(kind==='equipGear'&&before)progressFeedback.equipment(before,profile);identity();quickbar.update();const openedBook=kind==='useSupply'&&String(data.id).startsWith('book:')&&Object.keys(profile.materials).find(key=>key.startsWith('skillbook:')&&profile.materials[key]>(before?.materials?.[key]||0));status(kind==='igniteFusionPassive'?(result.ignited?L('点亮成功','Passive ignited'):L('点亮失败，卷轴已消耗','Ignition failed. Scroll consumed.')):openedBook?L('获得 ','Received ')+skillBookName(openedBook,en()):'');renderPanel();if(kind==='chooseProfession'&&active&&currentQuest(profile)?.id==='gruk-book')send({type:'questTalk',npc:'gruk'});return result}catch(e){if(!current())return;status(en()?({'ANCIENT_REQUEST_TIMEOUT':'Connection timed out. Please retry.','今日转职书限购2本':'Daily limit: 2 Profession Change Books','今日每种技能书限购8本':'Daily limit: 8 of each skill book','今日每种特殊效果药水限购5瓶':'Daily limit: 5 of each special potion','需要等级 90':'Requires level 90','需要等级 120':'Requires level 120','尚未学会净化':'Complete the Sanctum story to learn purification','当前没有魔化':'You are not corrupted','净化印记需要制作':'Purification Sigils must be crafted','购买数量无效':'Invalid purchase quantity','数量已达上限':'Item quantity limit reached','远古金币不足':'Not enough Ancient Gold','正在喝药':'Finish drinking before another action','没有这种血瓶':'You do not have this potion','请在存活时使用血瓶':'Use health potions while alive in the map','生命值已满':'Health is already full','职业不匹配':'Wrong profession','玩家等级不足':'Player level too low','技能书不足':'Not enough skill books','只能出售技能书':'Only skill books can be sold','请先从交易中移除这本技能书':'Remove this skill book from the trade first','出售数量无效':'Invalid sale quantity','请求内容已更改':'Request contents changed','金币已达上限':'Gold limit reached','相位核心不足':'Not enough Phase Cores','职业不存在':'Unknown profession','请返回大厅后切换职业':'Return to the lobby to switch professions','技能效果结束后才能切换职业':'Wait until active skill effects end to switch professions','缺少对应品质图纸':'Missing the matching quality blueprint','缺少对应枪械升阶材料':'Missing the matching weapon ascension material','当前品阶已达上限':'Highest available quality','合成材料不足':'Not enough crafting materials','配方不存在':'Recipe not found','装备数量已达上限':'Equipment inventory limit reached','装备槽不存在':'Unknown equipment slot','装备不存在':'Equipment not found','转职书不足':'Not enough profession change books','已是当前职业':'Already your current profession','需要等级 70':'Requires level 70','物品不足':'Not enough items','请在存活时使用变身卡':'Use transformation cards while alive in the map','变身期间不能使用变身卡':'Cannot stack transformation forms','同类药水效果仍在持续':'This potion effect is still active','请在技能页面选择职业':'Choose a profession on the Skills page'}[e.message]||e.message):e.message==='ANCIENT_REQUEST_TIMEOUT'?'连接超时，请重试':collectionError(leisureErrorText(e.message,false),false))}finally{if(current()){busy=false;quickbar.update();if(!active||paused)renderPanel()}}}
function wallet(parent){const row=node('div',`${L('远古金币','Ancient Gold')} · ${formatAncientNumber((profile.coins||0),2)}`,parent);row.className='ancientResources ancientGold'}
function refreshPotionControls(){quickbar.update();for(const b of document.querySelectorAll('[data-potion-use]'))b.disabled=busy||!active||!me||me.hp<=0||me.hp>=(me.maxHp||100)||(profile?.potions?.[b.dataset.potionUse]||0)<1}
function resources(parent){const row=node('div','',parent);row.className='ancientResources';node('span',`${L('远古金币','Ancient Gold')} ${formatAncientNumber((profile.coins||0),2)}`,row).className='ancientGold';for(const [k,n]of Object.entries(profile.materials))node('span',`${material(k)} ${n.toLocaleString()}`,row)}
function resolveCombatActor(id){if(id?.startsWith('@monster:'))id=id.slice(9);if(id?.startsWith('@player:'))id=id.slice(8);if(id===me?.name)return {...me,kind:'player',x:camera.position.x,y:camera.position.y,z:camera.position.z};return monsters.get(id)?.data||players.get(id)?.data;}
let onlineRoster=[],rosterLoading=false;
async function loadOnlineRoster(){if(!active||rosterLoading)return;rosterLoading=true;try{const r=await accountApi('ancient/profile',{...accountSession(),action:'onlinePlayers'});onlineRoster=r.players||[];}catch(e){status(e.message)}finally{rosterLoading=false;if(active&&view==='online')renderPanel();}}
function openMenu(target){if(target==='skills')target='professions';if(target==='guide'){keys.clear();fire=aim=false;questUI.dismiss();unlock();openGameGuide();return}questUI.dismiss();paused=active;unlock();view=target;if(target==='weapons')tab='owned';renderPanel();if(target==='online')void loadOnlineRoster();if(target==='leaderboard')void leaderboardUI.open();if(target==='dungeon'||target==='hunts')dungeonUI.open();if(target==='market')marketUI.open()}
let trialReturnMap='';
const activityRequest=async(action,data={})=>{const before=profile,epoch=entryEpoch,session=accountSession();const r=await accountApi('ancient/profile',{...session,action,...data});if(epoch!==entryEpoch||accountSession()?.name!==session?.name||accountSession()?.token!==session?.token)throw Error('Account changed');return {...r,profile:profile===before?r.profile:undefined}};
const accountPreferences=createAccountPreferences({account:()=>accountSession()?.name||'',request:async(preferences,name)=>{if(accountSession()?.name.toLowerCase()!==name)throw Error('Account changed');const r=await accountApi('ancient/profile',{...accountSession(),action:'savePreferences',preferences});if(profile&&accountSession()?.name.toLowerCase()===name){profile.preferences=r.preferences;profile.preferencesVersion=r.version}return r},onApplied:()=>{updateAncientHelp();screenLayout.schedule();if(profile){document.documentElement.lang=en()?'en':'zh';nav();}}});
const journeyUI=createJourneyUI({en,request:action=>accountApi('ancient/profile',{...accountSession(),action})});
const activityProfile=p=>{if(p){profile=p;identity();quickbar.update()}};
const leaderboardUI=createAncientLeaderboard({en,request:activityRequest,name:()=>accountSession()?.name||''});
const puzzleUI=createAncientPuzzleUI({en,name:()=>accountSession()?.name||'',request:activityRequest,onProfile:activityProfile,onEnter:()=>{leave();},onExit:()=>{view='maps';renderPanel();}});

let previewReturn=null;const previewBack=document.createElement('button');previewBack.hidden=true;previewBack.style.cssText='position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:220;padding:12px 22px;background:#164b4b;color:#effff9;border:1px solid #75d8c0;border-radius:7px';document.body.append(previewBack);previewBack.onclick=async()=>{if(previewBack.disabled)return;previewBack.disabled=true;previewBack.hidden=true;const epoch=mapLoadEpoch;try{const result=await activityRequest('communityPreviewEnd');if(epoch!==mapLoadEpoch){previewReturn=null;return;}if(result.profile)profile=result.profile;previewBack.hidden=true;leave();currentMap='tribe';showMap(currentMap);view='maps';mapCategory='mine';renderPanel();const restore=previewReturn;previewReturn=null;restore?.()}catch(e){if(epoch===mapLoadEpoch){previewBack.hidden=false;status(e.message)}}finally{previewBack.disabled=false}};
const communityRules=()=>communityId(currentMap)?getCommunityMap(currentMap)?.rules||{}:{};
const communityUI=createCommunityMapsUI({playtest:async(map,restore)=>{const epoch=mapLoadEpoch;const r=await activityRequest('communityPreview',{id:map.id});if(epoch!==mapLoadEpoch)return;previewReturn=restore;previewBack.textContent=L('← 返回编辑','← Return to editor');previewBack.hidden=false;await selectMap('community:'+r.map.id)},en,request:activityRequest,onProfile:activityProfile,join:map=>void selectMap(map)});

const collectionUI=createCollectionsUI({openMarket:()=>openMenu('market'),getProfile:()=>profile,getPlayer:()=>active?me:null,en,action,refresh:renderPanel,onShow:d=>{if(d){leisureUI.cancel();jadeVisuals.receive(d);if(me)me.jadeDisplay={id:d.item.id,until:d.until};paused=false;view='pause';renderPanel();quickbar.update();lock()}}});
const marketUI=createAncientMarketUI({en,getProfile:()=>profile,name:()=>accountSession()?.name||'',request:activityRequest,onProfile:activityProfile,refresh:renderPanel,isOpen:()=>view==='market'&&(!active||paused)});
const stoneworkUI=createStoneworkUI({en,request:activityRequest,onProfile:activityProfile,getProfile:()=>profile});
const dailyShopUI=createDailyShopUI({en,request:activityRequest,onProfile:activityProfile,getProfile:()=>profile});
const roughShopUI=createRoughShopUI({en,request:activityRequest,onProfile:activityProfile,getProfile:()=>profile});let shopCategory='health';
const researchUI=createResearchUI({en,request:activityRequest,onProfile:activityProfile,getProfile:()=>profile});
const trialUI=createProfessionTrialsUI({en,getProfile:()=>profile,request:activityRequest,onProfile:activityProfile,beforeStart:async()=>{if(active){trialReturnMap=isDungeonMap(currentMap)?'tribe':currentMap;leave();view='trials';}},onReturn:async()=>{trialReturnMap='';leave();view='maps';mapCategory='normal';renderPanel()}});
const combatNotices=createCombatNotices();
const bossKind=k=>['memory_severer','first_witness','buried_marshal','hourglass_regent','chief','lord','rootwarden','oathknight','emptyking','blight_lord','immaculate_judge','starbound_heart','furnace_regent','frost_crowned','thunder_warden','sky_sovereign'].includes(k)||['metal','wood','water','fire','earth'].some(e=>k==='crystal_'+e);
function bossDown(id){const a=monsters.get(id);if(!a||a.deathAt||!bossKind(a.data.kind))return;a.deathAt=performance.now();a.deathOrigin=a.mesh.position.clone();a.deathScale=a.mesh.scale.clone();a.label.visible=false;a.data={...a.data,hp:0};}
const hitFeedback=createAncientHitFeedback(scene,camera,{en,resolve:id=>monsters.get(id),job:()=>me?.profession||profile?.profession});
let adminHudHidden=false;
function isAdminTestAccount(){return (window.__ASTRIFT_TEST_SERVER__?['admin2','admintest','龙情问悦','synb666','eno']:['admintest','admintest2']).includes(accountSession()?.name?.toLowerCase()||'')}
function setAdminHudHidden(hidden){adminHudHidden=!!hidden&&active&&isAdminTestAccount();document.body.classList.toggle('adminHideHud',adminHudHidden);if(adminHudHidden)resetGameplayInput();}
const adminHudStyle=document.createElement('style');adminHudStyle.textContent='body.adminHideHud>:not(#ancientCanvas),body.adminHideHud>:not(#ancientCanvas) *{visibility:hidden!important;pointer-events:none!important}';document.head.append(adminHudStyle);
document.addEventListener('keydown',e=>{if(!adminHudHidden||e.target?.matches?.('input,textarea,select,[contenteditable=true]'))return;if(e.code==='KeyP'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopImmediatePropagation();setAdminHudHidden(false);return}if(e.code==='Escape'||e.code==='Tab')setAdminHudHidden(false)},true);
window.addEventListener('blur',()=>setAdminHudHidden(false));
function renderTestSkills(card){
 node('h2',L('职业测试','Profession testing'),card);
 button(L('隐藏全部HUD（P恢复）','Hide all HUD (P to restore)'),()=>{if(!active)return;paused=false;view='pause';renderPanel();setAdminHudHidden(true);lock()},card).disabled=!active;

 const flying=!!(me?.testFlight??profile?.testFlight);button(flying?L('关闭测试飞行','Disable test flight'):L('开启测试飞行','Enable test flight'),async()=>{const connection=me?.connectionId;const r=await action('testFlight',{enabled:!flying});if(r?.ok&&active&&me?.connectionId===connection){handleWorldMessage(r.testFlight);paused=false;view='pause';renderPanel();lock()}} ,card).disabled=busy||(!active&&!flying)||(active&&(!me||me.hp<=0));node('p',L('进入地图后可飞行：WASD平面移动，空格上升，Control下降，Shift加速，可穿过建筑。','In a map: WASD moves horizontally, Space rises, Control descends, Shift boosts speed. Fly through scenery.'),card);
 node('p',L('当前职业：','Current profession: ')+(PROFESSIONS[profile?.profession]?L(PROFESSIONS[profile.profession].name,PROFESSIONS[profile.profession].en):L('未选择','None')),card);
 button(L('补齐全部职业（含权柄）','Restore all professions (including authority)'),()=>void action('testProfessions'),card).disabled=busy;
 const holyLabel=node('label','',card);holyLabel.style.cssText='display:flex;align-items:center;gap:12px;margin:16px 0';
 const holy=node('input','',holyLabel);holy.type='checkbox';holy.style.cssText='width:20px;height:20px;flex:0 0 20px;accent-color:#8ddcca';holy.checked=isHoly(profile);holy.disabled=busy||!profile.profession;holy.setAttribute('aria-label',L('当前职业为圣级','Current profession is Holy'));node('span',L('当前职业为圣级','Current profession is Holy'),holyLabel);
 holy.onchange=()=>{holy.disabled=true;void action('testHoly',{holy:holy.checked})};

 node('h2',L('玩家等级','Player level'),card);const level=node('input','',card);level.type='number';level.min='1';level.step='1';level.required=true;level.value=profile.level;level.setAttribute('aria-label',L('玩家等级','Player level'));
 button(L('应用玩家等级','Apply player level'),()=>{if(level.reportValidity())void action('testPlayerLevel',{level:Number(level.value)})},card).disabled=busy;
 button(L('补齐所有BOSS变身卡至999张','Restock all boss cards to 999'),()=>void action('testBossCards'),card).disabled=busy;
 node('h2',L('技能测试','Skill testing'),card);
 const inputs=new Map();
 const batch=node('input','',card);batch.type='number';batch.min='1';batch.value='6';batch.setAttribute('aria-label',L('统一等级','All skill levels'));
 button(L('填入全部技能','Set all fields'),()=>{if(batch.checkValidity())for(const input of inputs.values())input.value=batch.value},card);
 for(const d of Object.values(PROFESSIONS)){node('h3',L(d.name,d.en),card);for(const id of d.skills){const s=SKILLS[id],row=node('label','',card);row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:16px;margin:8px 0';node('span',s.key+' · '+L(s.name,s.en),row);const input=node('input','',row);input.type='number';input.min='1';input.step='1';input.required=true;input.value=String(profile.skills?.[id]||1);input.style.width='88px';inputs.set(id,input)}}
 button(L('保存等级','Save levels'),async()=>{for(const input of inputs.values())if(!input.reportValidity())return;const r=await action('testSkillLevels',{levels:Object.fromEntries([...inputs].map(([id,input])=>[id,Number(input.value)]))});if(r?.ok)status(L('技能等级已保存','Skill levels saved'))},card).disabled=busy;
}
const ascensionTracker=createAscensionTracker({getProfile:()=>profile,en});
function accountPanel(parent){return renderAccountPanel(parent,{getSession:accountSession,authenticate:authenticateAccount,logout:logoutAccount,settings:()=>accountEmailUI.openSettings(),forgot:()=>accountEmailUI.openReset(),errorText:text=>accountEmailError(text,en())})}
function loginPanel(){const card=node('section','',$('ancientPanel'));card.className='ancientCard ancientLoginCard';node('small','ASTRIFT',card);node('h1','ASTRIFT // ANCIENT',card);accountPanel(card);button('返回世界选择 / Back to worlds',()=>navigateWorld('main'),card)}

function updateAncientHelp(){const key=code=>ancientKeyLabel(code,en());$('ancientHelp').textContent=[['KeyW',L('前进','Forward')],['ShiftLeft',L('奔跑','Sprint')],['Space',L('跳跃','Jump')],['Mouse0',L('攻击','Attack')],['Tab',L('背包','Inventory')],['KeyF',L('交互','Interact')]].map(([code,text])=>key(code)+' '+text).join(' · ');}
function toggleLanguage(){localStorage.setItem('astrift.language.v1',en()?'zh':'en');document.documentElement.lang=en()?'en':'zh';window.dispatchEvent(new Event('astrift:language-changed'));updateAncientHelp();status('');renderPanel();quickbar.update()}
function nav(){const wrap=$('ancientNav');wrap.replaceChildren();wrap.hidden=false;document.body.classList.toggle('ancientHome',!active&&view==='lobby');document.body.classList.toggle('ancientNavigationReady',!!profile);
 if(profile)renderAncientNavigation(wrap,{en,view:active&&!paused?'':view,open:openMenu,active,mobile,friendUnread,chat:()=>{paused=false;view='pause';renderPanel();ancientChat.open()},controls:()=>openMenu('controls'),language:toggleLanguage,exit:()=>{dungeonUI.dismiss();leave();view='lobby';renderPanel();void resetDungeonAnd(()=>{})},admin:isAdminTestAccount(),test:()=>openMenu('testSkills')});else button('中文 / English',toggleLanguage,wrap);
 if(!active&&view==='lobby'){const actions=node('div','',wrap);actions.className='ancientHomeActions';button(L('世界','World'),()=>void resetDungeonAnd(()=>{leave();navigateWorld('main')}),actions).className='ancientHomeWorld';const enter=button(L('进入','Enter'),()=>{if(profile&&entryPreparationReady){const end=entryTimer('entry.menu'),paint=finishPointerPaint||entryTimer('entry.pointerToPaint');finishPointerPaint=null;mapCategory='normal';openMenu('maps');requestAnimationFrame(()=>setTimeout(()=>{const detail={regions:document.querySelectorAll('[data-region]').length};end(detail);paint(detail)},0))}else if(!profile)loginPanel()},actions);let finishPointerPaint=null;enter.addEventListener('pointerdown',()=>{finishPointerPaint=entryTimer('entry.pointerToPaint')},{capture:true});enter.className='ancientHomeEnter';enter.disabled=!profile||!entryPreparationReady;}
 requestAnimationFrame(measureAncientNavigation);}
function measureAncientNavigation(){const identity=$('ancientHeader').firstElementChild,info=identity?.getBoundingClientRect();if(info){document.documentElement.style.setProperty('--ancient-identity-bottom',Math.ceil(uiCoord(info.bottom))+'px');document.documentElement.style.setProperty('--ancient-identity-left',Math.ceil(uiCoord(info.left))+'px')}const wrap=$('ancientNav');document.documentElement.style.setProperty('--ancient-toolbar-bottom',Math.ceil(uiCoord(wrap.getBoundingClientRect().bottom))+'px');requestAnimationFrame(()=>{const quest=$('ancientQuestTracker');if(quest)document.documentElement.style.setProperty('--ancient-quest-bottom',Math.ceil(uiCoord(quest.getBoundingClientRect().bottom))+'px')})}
const navigationResize=new ResizeObserver(measureAncientNavigation);navigationResize.observe($('ancientNav'));navigationResize.observe($('ancientHeader').firstElementChild);if($('ancientQuestTracker'))navigationResize.observe($('ancientQuestTracker'));

function renderPanel(){const end=entryTimer('entry.panel');syncGameplayControls();panelMemory.capture();drawPanel();end({view});if(profile)panelMemory.restore(view+':'+(view==='bag'?inventoryUI.category:view==='shop'?shopCategory:tab));}
const artifactActiveVisuals=window.__ASTRIFT_TEST_SERVER__?createArtifactActiveVisuals(scene,camera):null;
artifactDiscoveryUI=createArtifactDiscovery({scene,camera,en,mobile,canUse:gameplayInputReady,inspect:async (id,fragment)=>{
 const ticket=entryEpoch,mapTicket=mapLoadEpoch,map=currentMap,token=accountSession()?.token;
 try{const response=await activityRequest('artifactTrail',{id,check:true,fragment});if(ticket!==entryEpoch||mapTicket!==mapLoadEpoch||map!==currentMap||token!==accountSession()?.token)return;if(response.profile)profile=response.profile;identity();combatNotices.push(L('已发现隐藏遗物','Hidden relic discovered'),2500);}catch(error){if(ticket===entryEpoch&&mapTicket===mapLoadEpoch&&map===currentMap&&token===accountSession()?.token)status(error.message);throw error;}
}});
function renderArtifactAttunement(parent){const run=dungeonUI.getRun();if(run?.status!=='active'||run.artifact?.id!=='elements')return;node('h3',L('五行调谐','Elemental attunement'),parent);for(const [i,element]of ARTIFACT_ELEMENTS.entries())button(L(['火','水','木','金','土'][i],element),async()=>{await dungeonUI.act('artifactAttune',{element});renderPanel()},parent).disabled=run.artifact.attunement===element;}
let closeArtifactPreview;
function drawPanel(){closeArtifactPreview?.();closeArtifactPreview=undefined;if(view!=='skins'||!profile||active&&!paused)skinUI.dispose();marketUI.dispose();collectionUI.dispose();stoneworkUI.dispose();roughShopUI.dispose();dailyShopUI.dispose();researchUI.dispose();trialUI.dispose();const panel=$('ancientPanel');panel.classList.toggle('ancientTradeOpen',view==='trade');panel.classList.toggle('ancientSkinOpen',view==='skins'&&!!profile&&!(active&&!paused));panel.replaceChildren();$('ancientHeader').hidden=false;nav();if(!profile){identity();if(!accountSession())loginPanel();else{const loading=node('section','',panel);loading.className='ancientCard';node('h2','ASTRIFT // ANCIENT',loading);accountPanel(loading);node('p',busy?L('正在加载存档…','Loading save…'):L('存档暂未加载','Save not loaded'),loading);button(busy?L('加载中…','Loading…'):L('重新连接','Retry connection'),()=>void action('profile'),loading).disabled=busy;}return}identity();if(active&&!paused)return;const card=node('section','',panel);card.className='ancientCard';card.setAttribute('data-gramm','false');card.setAttribute('data-enable-grammarly','false');if(view!=='lobby'){const close=button('×',()=>{questUI.dismiss();if(active){paused=false;view='pause';renderPanel();quickbar.update();lock()}else{view='lobby';renderPanel()}},card);close.className='ancientPanelClose';close.setAttribute('aria-label',L('关闭','Close'));}
 const panelTheme={bag:'equipment',skills:'profession',professions:'profession',maps:'atlas',shop:'store',friends:'social',invite:'social',party:'social',online:'social'}[view];
 if(panelTheme)card.dataset.theme=panelTheme;
 if(view==='lobby'){card.classList.add('ancientLobby');node('small','ASTRIFT',card).className='ancientEyebrow';node('h1','ASTRIFT // ANCIENT',card);accountPanel(card);questUI.renderSummary(card)}
 else if(view==='menu'){node('h2',L('已暂停','Paused'),card);node('p',L('从上方分类直接选择功能。','Choose a function directly from the groups above.'),card);renderArtifactAttunement(card);}
 else if(view==='skins'){skinUI.render(card,{profile,english:en(),action,account:accountSession()?.name})}
 else if(view==='workshop'){renderWorkshopBrowser(card,{call:activityRequest,en})}
 else if(view==='market'){marketUI.render(card)}
 else if(view==='leaderboard'){card.classList.add('ancientLeaderboardCard');leaderboardUI.render(card)}
 else if(view==='titles'){void renderAncientTitles(node('section','',card),{en,request:activityRequest,onProfile:activityProfile})}
 else if(view==='mail'){mailUI.render(card);void mailUI.poll()}
 else if(view==='friends'||view==='invite'){friendUI.render(card,view==='invite');const links=node('nav','',card);links.className='ancientSocialLinks';button(L('队伍','Party'),()=>openMenu('party'),links);if(active)button(L('本图玩家','Players in this map'),()=>openMenu('online'),links);card.prepend(links);void friendUI.poll()}
 else if(view==='gearHunt'){renderGearHunt(card,profile,en(),action)}
 else if(view==='hunts'){huntsUI.render(card);void dungeonUI.poll()} else if(view==='dungeon'){
 const links=node('nav','',card);links.className='ancientActivityFilters';
 button(L('试炼塔与解密','Tower & Puzzles'),()=>openMenu('maps'),links);
 button(L('职业试炼','Profession Trials'),()=>openMenu('trials'),links);
 dungeonUI.render(card);void dungeonUI.poll()} else if(view==='trade'){tradeUI.render(card);void tradeUI.poll()} else if(view==='party'){partyUI.render(card);void partyUI.poll()}
 else if(view==='online'){node('h2',L('本地图在线玩家','Players in this map'),card);const list=node('div','',card);list.className='ancientOnlinePlayers';for(const p of onlineRoster){const row=node('div','',list);row.className='ancientPartyRow';node('strong',p.name,row);node('span',L('等级 ','Lv. ')+p.level,row);}if(!onlineRoster.length)node('p',rosterLoading?L('加载中…','Loading…'):L('暂无在线玩家','No players online'),list);button(L('刷新','Refresh'),()=>void loadOnlineRoster(),card).disabled=rosterLoading;}
 else if(view==='testSkills'&&isAdminTestAccount()){renderTestSkills(card)}
 else if(view==='artifacts'){tutorialEvent('artifact');
  node('h2',L('神器','Artifacts'),card);
  const descriptions={
   elements:['多重元素状态触发共鸣。超越后，元素战士的共鸣会向邻近敌人传播减速。','Multiple elemental conditions trigger resonance. At Transcendent, Elemental Warrior resonance spreads slowing to nearby enemies.'],
   void:['命中有概率触发延迟空间斩。','Hits can trigger a delayed spatial slash.'],
   abyss:['生命越低，输出越高。','Damage rises as health falls.'],
   hourglass:['受到致命伤害时恢复部分生命，冷却180秒。','Recover some health when taking a lethal hit. 180-second cooldown.'],
   crown:['受到致命伤害时短暂保留至少1点生命，冷却180秒。','Briefly stay at 1 HP or higher after taking lethal damage. 180-second cooldown.'],
   divinity:['强化融合职业的 C 技能伤害。','Increases fusion profession C skill damage.'],
   origin:['技能命中可触发起源共振，冷却20秒。','Skill hits can trigger Origin resonance. 20-second cooldown.'],
  };
  const grid=node('div','',card);grid.className='ancientGrid';
  for(const [id,spec] of Object.entries(ARTIFACTS)){

   const item=node('article','',grid);item.className='weaponCard';
   const title=node('strong',L(spec.zh,spec.en),item);title.classList.add('ancientArtifactTitle');
   const icon=node('span',['✧','◈','❖','⌛','♛','✷','◇'][Object.keys(ARTIFACTS).indexOf(id)],item);icon.className='ancientArtifactIcon';
   const model=node('div','',item);
   button(L('预览神器','Preview artifact'),()=>{
    closeArtifactPreview?.();
    try{closeArtifactPreview=previewArtifact(id,spec.color,profile.artifacts?.[id]?.stage||1,model);}
    catch{model.textContent=L('此设备无法显示 3D 预览','3D preview unavailable on this device');}
   },item);
   const record=profile.artifacts?.[id],stage=record?.stage||0;
   node('p',stage?L(...ARTIFACT_STAGES[stage-1]):L('尚未获得','Undiscovered'),item);
   if(stage<4&&artifactClueFound(profile,id)){
    const route=ARTIFACT_ROUTES[id];
    const mastery=artifactMastery(profile,id);
    node('small',L('角色等级 ','Character level ')+profile.level+' / '+spec.level+' · '+L('对应技能精通 ','Relevant skill mastery ')+mastery+' / '+artifactMasteryRequirement(id,stage),item);
    node('small',L('试炼限时 ','Trial time limit ')+route.minutes+L(' 分钟',' min'),item);
    if(id==='abyss')node('small',L('试炼内血瓶和食物无法回血。','Potions and food cannot heal during this trial.'),item);
   }
   node('small',L('发现地点：','Discovery site: ')+L(...AUTHORITY_MAP_NAMES[ARTIFACT_ROUTES[id].clue]),item);
   if(!artifactClueFound(profile,id))node('small',L('探索该地图隐藏遗迹，发现神器线索。等级不会自动解锁。','Explore the map’s hidden relic to discover the clue. Level alone does not reveal it.'),item);
   if(id==='origin')node('small',L('270级 · 任意2件神化神器 · 4个技能精通15级 · 完成3处隐藏探索（含圣域）','Level 270 · Any 2 Divine artifacts · 4 mastery skills at 15 · 3 hidden discoveries including Sanctum'),item);
   if(stage<4){node('p',L(...ARTIFACT_CHALLENGES[id][stage]),item);node('small',L('沉睡：发现与初试 · 觉醒：专属任务 · 超越：高难挑战 · 神化：最终守护者','Dormant: discovery · Awakened: dedicated objectives · Transcendent: hard challenge · Divine: final guardian'),item);}
   if(record?.legacy)node('small',L('旧进度已保留：','Previous progress retained: ')+Math.round(record.legacy.credit*100)+'%'+(record.legacy.ready?L(' · 已解锁初次试炼',' · Initial trial unlocked'):''),item);
   if(stage)node('p',L(...descriptions[id]),item);
   if(stage>0&&stage<4){const progress=artifactFragmentProgress(profile,id);node('p',L('晋升碎片：','Ascension fragments: ')+progress.found+' / '+progress.total,item);for(const f of artifactFragmentPlan(id,stage)){node('small',(record.fragments?.[f.key]?'✓ ':'◇ ')+L(...AUTHORITY_MAP_NAMES[f.map])+' · '+L(...ARTIFACT_CLUES[f.relic].riddle)+(f.core?L(' · 核心残片',' · Core fragment'):''),item);}}
   node('p',L(...ARTIFACT_CLUES[id].story),item);node('p',L(...ARTIFACT_CLUES[id].riddle),item);
   if(!stage&&artifactClueFound(profile,id)){
    const found=Math.min(record?.trail||0,ARTIFACT_TRACE_COUNT);node('small',found?L('遗物已发现','Relic discovered'):L('探索环境，留意声音、微光与共鸣；靠近后可以交互。','Explore the environment. Listen for a faint tone, watch for motes and resonance, then interact nearby.'),item);
    if(!found)button(L('前往线索地图','Travel to clue map'),()=>void selectMap(ARTIFACT_ROUTES[id].clue),item);
   }

   if(id==='divinity'&&stage>=2)node('small',L('元素窃取传播，次元终结追加三斩，深渊化身释放侵蚀，时间静止扩大三米。','Siphon spreads, Execution adds three cuts, Avatar releases corruption, and Chronostasis expands by three meters.'),item);
   if(stage&&window.__ASTRIFT_TEST_SERVER__)node('small',L('测试主动能力：右键 / 手游按钮 · 效果结束后冷却','Test active: RMB / touch button · Cooldown after effect: ')+ARTIFACT_ACTIVE_COOLDOWNS[id]+L('秒','s'),item);
   if(stage){const equipped=profile.artifactEquipped===id;button(equipped?L('卸下','Unequip'):L('装备','Equip'),()=>void action('equipArtifact',{id:equipped?'':id}),item);}
   if(artifactClueFound(profile,id)&&stage<4)button(L('进入挑战：','Enter challenge: ')+L(...ARTIFACT_CHALLENGES[id][stage]),async()=>{
    try{
     const current=await activityRequest('dungeonState');
     const run=current.dungeonState?.run;
     if(run?.artifact?.id===id&&run.status==='active'){await selectMap(run.map);return;}
     const result=await activityRequest('startArtifactTrial',{id});
     await selectMap(result.dungeonState.run.map);
    }catch(error){status(error.message);}
   },item).disabled=!canStartArtifactTrial(profile,id);
  }
 }
 else if(view==='skills'){skillUI.render(card)}
 else if(view==='professions'){card.classList.add('ancientProfessionsCard');if(profile?.profession==='voidsword')node('p',L('被动 · 受伤加速：每次受伤有25%概率移速+20%，持续3秒，不可叠加。','Passive · Hurt Haste: each hit taken has a 25% chance to grant +20% movement speed for 3 seconds. Does not stack.'),card);button(L('成长与战斗记录','Journey & Combat'),()=>openMenu('journey'),card);skillUI.renderProfessions(card)}
 else if(view==='journey'){void journeyUI.render(card)}
 else if(view==='research'){
 const links=node('nav','',card);links.className='ancientActivityFilters';
 button(L('狩猎','Hunts'),()=>openMenu('hunts'),links);
 button(L('定向狩猎','Targeted Hunt'),()=>openMenu('gearHunt'),links);
 researchUI.render(node('div','',card))}
 else if(view==='trials'){trialUI.render(node('div','',card))}
 else if(view==='maps'){card.classList.add('ancientMapSelectCard');const tabs=node('nav','',card);tabs.className='communityActions';for(const [id,zh,eng]of [['normal','正常地图','Official maps'],['community','社区地图','Community maps'],['mine','我的地图','My maps']]){const b=button(L(zh,eng),()=>{mapCategory=id;renderPanel()},tabs);b.classList.toggle('selected',mapCategory===id)}if(mapCategory!=='normal'){void communityUI.render(card,mapCategory==='mine');return}node('h2',L('官方地图','Official maps'),card);
 const atlas=node('div','',card);atlas.className='ancientRegionMap';
 const landmark={
  skyreach:'▲ ϟ ▲',frostcourt:'❄ ▲ ♨',sanctum:'✧ ▥ ✧',starfall:'✦ ◇ ✦',city:'▥ ▦ ▥',
  blight:'◆ ◈ ◆',forest:'♠ ♠ ♠',tribe:'⌂ ⌂',terminus:'▥ ◉ ▥',dunes:'◒ ◓ ◒',tower:'♜',puzzle:'▧',
 };
 const regions=[
  ['skyreach','寂雷天穹','Silent Storm Skyreach',SKYREACH_LEVEL],
  ['frostcourt','霜烬王庭','Frostfire Court',FROSTCOURT_LEVEL],
  ['sanctum','净界圣域','Sanctum of the Veil',SANCTUM_LEVEL],
  ['starfall','沉星遗境','Sunken Star Ruins',STARFALL_LEVEL],
  ['city','失落王城','Lost Royal City',70],
  ['blight','蚀影荒原','Shadowblight Wastes',BLIGHT_LEVEL],
  ['forest','森林','The Forest',30],
  ['tribe','部落','The Tribe',1],
  ['dunes','暮沙迷城','Duskglass Labyrinth',DUNES_LEVEL],
  ['terminus','终界碑林','The Terminus of Eternity',300],
  ...(window.__ASTRIFT_TEST_SERVER__?[['origin','初誓遗庭','Court of the First Covenant',340]]:[]),
  ['tower','试炼之塔','Trial Tower',1],
  ['puzzle','万象机关廊','Mechanism Archive',1],
 ];
 regions.sort((a,b)=>Number(['tower','puzzle'].includes(a[0]))-Number(['tower','puzzle'].includes(b[0]))||a[3]-b[3]);
 for(const [index,[id,zh,english,level]] of regions.entries()){
  const storyLocked=!questMapUnlocked(profile,id),locked=storyLocked||profile.level<level||id==='terminus'&&!terminusCanEnter(profile),here=active&&currentMap===id;
  const region=button('',()=>{
   if(id==='tower'){towerPanel.hidden=!towerPanel.hidden;if(!towerPanel.hidden)towerPanel.scrollIntoView({block:'nearest'});return;}
   if(id==='puzzle'){void puzzleUI.open().catch(error=>status(error.message));return;}
   void selectMap(id);
  },atlas);
  region.className='ancientRegion';
  region.dataset.region=id;
  node('span',id==='tower'?L('战斗挑战','COMBAT TRIAL'):id==='puzzle'?L('机关挑战','PUZZLES'):L('第'+(index+1)+'章','CHAPTER '+String(index+1).padStart(2,'0')),region).className='ancientRegionChapter';
  region.disabled=locked;
  if(here)region.setAttribute('aria-current','location');
  const icon=node('span',landmark[id],region);icon.className='ancientRegionLandmark';icon.setAttribute('aria-hidden','true');
  node('strong',L(zh,english),region);
  if(id==='terminus'&&!profile.terminus?.unlocked)region.title=L('完成暮沙迷城并接受阿苏尔的记忆指引','Finish Duskglass and accept Asur’s memory lead');
  if(storyLocked)region.title=L('请先推进主线到达该地图','Progress the main story to this map first');
  node('small',here?L('当前位置','Current location'):storyLocked?L('主线尚未到达','Main story required'):locked?(id==='terminus'&&profile.level>=level?L('先接受阿苏尔的记忆指引','Accept Asur’s memory lead first'):L('需要等级 ','Requires Lv. ')+level):L('等级 ','Lv. ')+(id==='terminus'?'300–340':level),region);
 }
 const towerPanel=node('section','',card);towerPanel.hidden=true;
 renderTowerCard(towerPanel,{en,profile,request:activityRequest,onProfile:activityProfile,join:selectMap});
}
 else if(view==='weapons'){node('h2',L('武器','Weapons'),card);const tabs=node('div','',card);tabs.className='ancientTabs';for(const [k,zh,eng]of [['owned','已有武器','Owned weapons'],['craft','碎片合成','Fragment crafting'],['stars','升星','Upgrade stars'],['rank','品阶升级','Quality ascension']])button(L(zh,eng),()=>{tab=k;renderPanel()},tabs).classList.toggle('selected',tab===k);resources(card);const grid=node('div','',card);grid.className='ancientGrid';if(tab==='craft'){for(const [gun,recipe]of Object.entries(RECIPES)){const item=node('div','',grid);item.className='weaponCard';node('div',gun,item).className='ancientWeaponArt';node('strong',`[${L('普通','Common')}] ${gun} [${L('1级1星','Lv.1 · 1★')}]`,item);node('small',Object.entries(recipe).map(([k,n])=>`${material(k)} ${(profile.materials[k]||0)} / ${n}`).join(' · '),item);button(L('合成','Craft'),()=>void action('craft',{gun}),item).disabled=Object.entries(recipe).some(([k,n])=>(profile.materials[k]||0)<n)}}else{for(const w of profile.weapons){const item=node('div','',grid);item.className='weaponCard';node('div',w.gun,item).className='ancientWeaponArt';node('strong',label(w),item);node('small',`${L('伤害 头 / 身 / 手','Damage Head / Body / Arm')} ${weaponDamage(w,'head')} / ${weaponDamage(w)} / ${weaponDamage(w,'arm')}`,item);if(tab==='rank'){if(w.quality>=3){node('small',L('当前品阶已达上限','Highest available quality'),item)}else{const next={...w,quality:w.quality+1},blueprint='blueprint:'+next.quality+':'+w.gun,stone='ascend:'+next.quality+':'+w.gun;node('strong',label(next),item);node('small',`${L('升级后伤害 头 / 身 / 手','New damage Head / Body / Arm')} ${weaponDamage(next,'head')} / ${weaponDamage(next)} / ${weaponDamage(next,'arm')}`,item);for(const key of [blueprint,stone])node('small',`${material(key)} · ${(profile.materials[key]||0)} / 1`,item);node('small',L('保留等级和星数','Level and stars are preserved'),item);button(L('升级品阶','Ascend quality'),()=>void action('ascend',{id:w.id}),item).disabled=busy||(profile.materials[blueprint]||0)<1||(profile.materials[stone]||0)<1}}else if(tab==='stars'){const cost=upgradeCost(w);node('small',`${material('core')} × ${cost}${w.stars===5?' · '+L('消耗一把同品质同级同武器五星副本','Consumes an identical-quality, same-level 5★ duplicate'):''}`,item);const dup=profile.weapons.some(c=>c.id!==w.id&&c.gun===w.gun&&c.level===w.level&&c.quality===w.quality&&c.stars===5);button(w.stars===5?L('突破下一等级','Advance to next level'):L('升星','Upgrade star'),()=>void action('upgrade',{id:w.id}),item).disabled=(profile.materials.core||0)<cost||w.stars===5&&!dup}else button(profile.equipped===w.id?L('已装备','Equipped'):L('装备','Equip'),()=>void action('equip',{id:w.id}),item).disabled=profile.equipped===w.id}}}
 else if(view==='shop'){card.classList.add('ancientShopCard');node('h2',L('商店','Shop'),card);button(L('市场','Market'),()=>openMenu('market'),card);wallet(card);const tabs=node('nav','',card);tabs.className='ancientActivityFilters';for(const [id,zh,eng]of [['health','血瓶','Health potions'],['books','技能与转职书','Skill & profession books'],['boosts','药水','Potions'],['daily','限时','Limited-time'],['rough','原石','Rough stones']]){const b=button(L(zh,eng),()=>{shopCategory=id;renderPanel()},tabs);b.classList.toggle('selected',shopCategory===id);}if(shopCategory==='daily')dailyShopUI.render(card);else if(shopCategory==='rough')roughShopUI.render(card);else if(shopCategory!=='health')supplyUI.render(card,true,{category:shopCategory==='books'?'books':'consumables'});else{node('h3',L('血瓶','Health potions'),card);const grid=node('div','',card);grid.className='ancientGrid';for(const [id,p]of Object.entries(ANCIENT_POTIONS)){const item=node('div','',grid);item.className='weaponCard potionCard';node('div','✚',item).className='potionIcon potion-'+id;node('strong',L(p.name,p.en),item);node('small',`${L('回复','Restores')} ${p.heal.toLocaleString()} HP`,item);node('small',`${formatAncientNumber(p.price)} ${L('远古金币 / 瓶','Ancient Gold / bottle')}`,item);const quantity=node('input','',item);quantity.type='number';quantity.min='1';quantity.max='999';quantity.value='1';quantity.setAttribute('aria-label',L('购买数量','Quantity'));const buy=button('',()=>void action('buyPotion',{id,quantity:Number(quantity.value)}),item);const update=()=>{const n=Number(quantity.value),valid=Number.isSafeInteger(n)&&n>=1&&n<=999;buy.textContent=L('购买','Buy')+' · '+formatAncientNumber((valid?p.price*n:0));buy.disabled=!valid||(profile.coins||0)<p.price*n||busy};quantity.oninput=update;update()}}}
 else if(view==='bag'){tutorialEvent('equip');inventoryUI.render(card);const links=node('nav','',card);links.className='ancientWorkspaceLinks';button(L('原石工坊','Stone Workshop'),()=>openMenu('stones'),links);button(L('藏品','Collections'),()=>openMenu('collections'),links);card.querySelector('.ancientInventoryTabs')?.before(links)}
 else if(view==='collections'||view==='stones'){card.classList.add('ancientWorkspaceCard');node('h2',view==='collections'?L('藏品','Collections'):L('原石工坊','Stone Workshop'),card);const body=node('section','',card);body.className='ancientWorkspaceBody';if(view==='collections')collectionUI.render(body);else stoneworkUI.render(body)}
 else if(view==='controls'){card.classList.add('ancientControlsCard');button('HUD',()=>ancientHUD.open(),card);button(L('教学管理','Tutorials'),openTutorialManager,card);node('h2',L('设置','Settings'),card);button(L('账号','Account'),()=>accountEmailUI.openSettings(),card);controls.render(card);const row=node('label',L('画质上限','Graphics limit'),card),select=node('select','',row);for(const [id,zh,eng]of [['smooth','流畅','Smooth'],['balanced','均衡','Balanced'],['sharp','清晰','Sharp']]){const o=node('option',L(zh,eng),select);o.value=id}select.value=localStorage.getItem('astrift.ancient.quality')||'balanced';select.onchange=()=>{localStorage.setItem('astrift.ancient.quality',select.value);window.dispatchEvent(new Event('astrift:ancient-quality-changed'));applyQuality()};node('small',L('自动降低分辨率以保持流畅；质量上限随账户保存。','Resolution adapts to performance; the limit syncs to your account.'),card)}

 const q=currentQuest(profile);if(q?.kind?.startsWith('train')&&['skills','professions'].includes(view)){const index={trainQ:0,trainZ:1,trainC:2}[q.kind];card.querySelectorAll('.ancientSkillCard')[index]?.classList.add('ancientGuided')}if(q&&['skills','weapons','shop'].includes(view))questUI.renderSummary(card);
 if(active){const back=button(L('返回战斗','Back to combat'),()=>{paused=false;renderPanel();lock()},card);if(['bag','collections','stones'].includes(view))back.classList.add('ancientInventoryReturn')}
}
const hurtOverlay=node('div','',document.body);hurtOverlay.id='ancientHurt';hurtOverlay.setAttribute('aria-hidden','true');let hurtAnimation=null;
function clearHurt(){hurtAnimation?.cancel();hurtAnimation=null}
function flashHurt(previous,next){if(!previous||previous.hp<=0||previous.name!==next.name)return;const capLoss=Math.max(0,(previous.maxHp||100)-(next.maxHp||100)),damage=previous.hp-capLoss-next.hp;if(!Number.isFinite(damage)||damage<=0)return;clearHurt();const intensity=Math.min(.58,.22+damage/Math.max(1,next.maxHp||100)*.5);hurtAnimation=hurtOverlay.animate([{opacity:intensity},{opacity:intensity*.48,offset:.24},{opacity:0}],{duration:480,easing:'ease-out'});}
function unlock(){resetGameplayInput();touchSprint=false;stick={x:0,y:0};meleeBuffer.clear();fire=aim=false;keys.clear();if(document.pointerLockElement===canvas)document.exitPointerLock()}
function lock(){if(!mobile){const result=canvas.requestPointerLock?.();result?.catch?.(()=>{fire=aim=false;keys.clear()})}}
function leave(keepMapLoad=false){artifactActiveVisuals?.clear();perspective.hide();setAdminHudHidden(false);artifactDiscoveryUI?.clear();stopAncientAudio();if(!keepMapLoad){mapLoadEpoch++;mapLoadingWorld='';mapWarming=false;mapLoadingUI.close();}lobbyNeedsPaint=true;world.onHidden?.();photoMode.stop();pendingActors=null;for(const effect of effects)disposeCombatEffect(effect);effects.length=0;tintCorrupted(localCorruptionFog,false);if(active&&me?.connectionId&&accountSession()?.name?.toLowerCase()===me.name?.toLowerCase())void activityRequest('leaveWorld',{connectionId:me.connectionId}).catch(()=>{});potionVisuals.clear();combatNotices.clear();jadeVisuals.clear();jadeWearVisuals.clear();leisureUI.cancel();deathUI.clear();hitFeedback.clear();bestiaryFX.clear();dungeonUI.hide();dungeonRun=null;spectateName='';bossFX.clear();meleeVisuals.clear();castGestures.clear();clearHurt();questUI.dismiss();skillVisuals.clear();petStates=[];worldConnection.stop();socket=null;worldReady=false;me=null;active=paused=false;syncGameplayControls();ancientChat.reset();unlock();$('ancientHud').hidden=true;$('ancientHeader').hidden=false;$('ancientNav').hidden=false;gunGroup.visible=false;for(const collection of [monsters,players]){for(const actor of collection.values()){tintCorrupted(actor.mesh,false);clearAncientRemoteGear(actor.mesh);releaseAncientInstances(actor.mesh);actor.label?.material.map.dispose();actor.label?.material.dispose()}collection.clear()}hideGameplayWorldUI();identity();status('');}
function exitDungeonToMaps(){dungeonUI.dismiss();leave();view='maps';mapCategory='normal';renderPanel();void resetDungeonAnd(()=>{dungeonUI.accept({dungeonState:{run:null}});if(!active){view='maps';renderPanel()}})}
let resettingDungeon=false,entryEpoch=0,entryPreparation=null,entryPreparationReady=false,mapWarming=false;
async function waitForPreparedGPU(current=()=>true){
 const gl=renderer.getContext();if(gl.isContextLost())throw Error(L('图形设备已断开，请重试','Graphics context lost. Please retry.'));
 const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!fence)throw Error('Unable to prepare graphics');gl.flush();const started=performance.now();
 try{for(;;){if(!current())return;const state=gl.clientWaitSync(fence,0,0);if(state===gl.ALREADY_SIGNALED||state===gl.CONDITION_SATISFIED)return;if(state===gl.WAIT_FAILED||gl.isContextLost())throw Error('Graphics preparation failed');if(performance.now()-started>45000)throw Error(L('图形准备超时，请重试','Graphics preparation timed out. Please retry.'));await new Promise(resolve=>setTimeout(resolve,8));}}finally{gl.deleteSync(fence)}
}
async function prepareAncientEntry(){
 if(entryPreparation)return entryPreparation;
 const epoch=++entryEpoch,session=accountSession(),name=session?.name;const current=()=>epoch===entryEpoch&&accountSession()?.name===name&&accountSession()?.token===session?.token;entryPreparationReady=false;
 entryPreparation=(async()=>{
  if(name&&!profile)throw Error(L('角色存档读取失败','Character save could not be loaded'));
  window.ancientStartupStage?.(88,name?'正在清理上次副本状态 / Clearing previous trial state':'正在准备大厅 / Preparing lobby');
  if(name)await entryStage('entry.cleanup',()=>activityRequest('resetDungeon'));
  else await yieldEntry(); // Let anonymous startup finish constructing its UI instances.
  if(!current())return;
  dungeonUI.accept({dungeonState:{run:null}});
  if(!current())return;
  window.ancientStartupStage?.(92,'正在准备音效 / Preparing sound effects');await prepareAncientAudio();if(!current())return;
  lobbyPreparing=true;window.ancientStartupStage?.(95,'正在准备大厅场景 / Preparing lobby scene');
  if(!mapScenes.tribe){const built=await entryStage('lobby.build',()=>buildAncientSceneAsync(scene,{yieldTask:yieldEntry,cancelled:()=>!current()}));if(!current()){built.world.removeFromParent();return}mapScenes.tribe=built;}
  if(!current())return;showMap('tribe');restoreLobbyCamera();
  await entryStage('lobby.shaders',()=>renderer.compileAsync(scene,camera));if(!current())return;
  await entryStage('lobby.textures',async()=>{const textures=new Set();world.world.traverse(o=>{for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[])for(const v of Object.values(m))if(v?.isTexture)textures.add(v)});for(const t of textures){if(!current())return;renderer.initTexture(t);await yieldEntry();}});
  if(!current())return;lobbyPreparing=false;lobbyNeedsPaint=true;paintLobby();await entryStage('lobby.gpu',()=>waitForPreparedGPU(current));if(!current())return;
  window.ancientStartupStage?.(99,'正在准备地图选择 / Preparing map selection');
  entryPreparationReady=true;if(profile&&!active){renderPanel();await new Promise(requestAnimationFrame)}
 })().catch(error=>{if(!current())return;entryPreparation=null;lobbyPreparing=false;window.ancientStartupFailed?.(L('进入准备失败，请重试：','Entry preparation failed. Retry: ')+error.message);throw error});
 return entryPreparation;
}

async function resetDungeonAnd(next){
 if(resettingDungeon)return;
 const epoch=mapLoadEpoch,session=accountSession();
 resettingDungeon=true;
 try{
  if(accountSession())await activityRequest('resetDungeon');
 }catch(error){
  console.warn('Dungeon reset failed:',error.message);
 }finally{resettingDungeon=false;}
 if(epoch!==mapLoadEpoch||accountSession()?.name!==session?.name||accountSession()?.token!==session?.token)return;
 dungeonUI.accept({dungeonState:{run:null}});
 next();
}
let mapLoadEpoch=0,mapLoadingWorld='';
const mapLoadingUI=createMapLoading({en,onCancel:()=>{const preview=!previewBack.hidden;leave();view='maps';mapCategory='normal';renderPanel();if(preview)void previewBack.onclick()}});
async function selectMap(map,invited=false,run=null){
 if(mapLoadingWorld)return;
 if(!invited&&active&&currentMap===map){paused=false;renderPanel();lock();return}
 const epoch=++mapLoadEpoch;mapLoadingWorld=map;mapLoadingUI.show();resumeAncientAudio();unlock();
 const session=accountSession();const current=()=>epoch===mapLoadEpoch&&accountSession()?.name===session?.name&&accountSession()?.token===session?.token;
 try{
  // Let the overlay reach the display before any synchronous scene construction.
  await new Promise(requestAnimationFrame);await new Promise(resolve=>setTimeout(resolve,0));if(!current())return;
  if(communityId(map)){const r=await activityRequest('communityGet',{id:communityId(map)});if(!current())return;setCommunityMap(r.map);mapScenes[map]?.dispose?.();delete mapScenes[map]}
  if(isDungeonMap(map)&&run?.map!==map){const r=await activityRequest('dungeonState');if(!current())return;run=r.dungeonState?.run}
  mapLoadingUI.stage(20,L('地图数据已读取，正在构建场景…','Map data ready. Building scene…'));
  await new Promise(requestAnimationFrame);await new Promise(resolve=>setTimeout(resolve,0));if(!current())return;
  if(active)leave(true);else worldConnection.stop();mapWarming=true;
  for(const [key,value]of Object.entries(mapScenes))if(communityId(key)&&key!==map){value.dispose?.();delete mapScenes[key]}
  currentMap=map;if(run?.map===map)dungeonRun=run;if(map==='tribe'&&!mapScenes.tribe){const built=await entryStage('map.build.tribe',()=>buildAncientSceneAsync(scene,{yieldTask:yieldEntry,cancelled:()=>!current()}));if(!current()){built.world.removeFromParent();return}mapScenes.tribe=built;}if(!current())return;const endBuild=entryTimer('map.show.'+map);showMap(map);endBuild();
  mapLoadingUI.stage(50,L('场景已构建，正在准备特效材质…','Scene built. Preparing effect materials…'));
  await new Promise(requestAnimationFrame);await new Promise(resolve=>setTimeout(resolve,0));if(!current())return;await entryStage('map.shaders.'+map,()=>renderer.compileAsync(scene,camera));if(!current())return;
  mapLoadingUI.stage(70,L('材质已编译，正在上传贴图…','Materials compiled. Uploading textures…'));
  await new Promise(requestAnimationFrame);await new Promise(resolve=>setTimeout(resolve,0));if(!current())return;
  const textures=new Set();world.world.traverse(o=>{if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])for(const value of Object.values(m))if(value?.isTexture)textures.add(value)});await entryStage('map.textures.'+map,async()=>{let slice=performance.now();for(const texture of textures){if(!current())return;renderer.initTexture(texture);if(performance.now()-slice>6){await yieldEntry();slice=performance.now()}}});if(!current())return;
  const viewport=renderer.getViewport(new THREE.Vector4()),scissor=renderer.getScissor(new THREE.Vector4()),scissorTest=renderer.getScissorTest();
  try{renderer.setViewport(0,0,1,1);renderer.setScissor(0,0,1,1);renderer.setScissorTest(true);if(adminHudHidden){const hidden=[gunGroup,...[...monsters.values(),...players.values()].map(a=>a.label)].filter(Boolean),visible=hidden.map(o=>o.visible);hidden.forEach(o=>o.visible=false);try{renderer.render(scene,camera)}finally{hidden.forEach((o,i)=>o.visible=visible[i])}}else renderer.render(scene,camera);mapLoadingUI.stage(85,L('正在等待图形设备准备完成…','Waiting for graphics preparation…'));await entryStage('map.gpu.'+map,()=>waitForPreparedGPU(current))}finally{const size=renderer.getSize(new THREE.Vector2());renderer.setViewport(0,0,size.x,size.y);renderer.setScissor(scissor);renderer.setScissorTest(scissorTest)}
  if(!current())return;mapLoadingUI.stage(95,L('地图已准备，正在连接世界…','Map ready. Connecting to world…'));await enter();
 }catch(error){if(current()){mapWarming=false;mapLoadingUI.fail(error.message);status(error.message)}}
}

const connectionUI=createAncientConnectionUI({en,retry:()=>worldConnection.retryNow(true),login:()=>{leave();loginPanel()},exit:()=>{leave();view='maps';renderPanel()}});
const worldConnection=createAncientConnection({fetchImpl:(path,options)=>diagnosticFetch(apiURL(path),options),session:accountSession,map:()=>currentMap,origin:()=>window.__ASTRIFT_API_ORIGIN__||((location.hostname.endsWith('.pages.dev')||location.hostname.endsWith('.github.io'))?'https://play.astrift.com':location.origin),onSocket:ws=>{socket=ws},onMessage:handleWorldMessage,onReady:ready=>{worldReady=ready;syncGameplayControls();if(ready&&me){camera.position.set(me.x,me.y,me.z);resetMoves(me.moveSeq);vy=0}else if(!ready){forcedMotion=null;vy=0;resetMoves();fire=aim=false;keys.clear();stick={x:0,y:0};leisureUI.cancel()}},onDisconnect:()=>{setAdminHudHidden(false);leisureUI.cancel()},onStatus:(state,error,details)=>{if(mapLoadingWorld&&['auth','error','offline','retrying'].includes(state)){mapLoadingUI.fail(error||L('连接尚未完成，可返回地图选择重试','Connection not ready. Return to map selection to retry.'))}if(active&&['retrying','offline','auth','error'].includes(state))unlock();connectionUI.update(state,error==='Map level requirement not met'?L('等级不足或地图邀请已失效','Level requirement not met or map invitation expired'):error==='Main story has not reached this map'?L('主线尚未到达该地图','Reach this map in the main story first'):error,details);}});
window.addEventListener('online',()=>worldConnection.networkChanged());
window.addEventListener('offline',()=>worldConnection.networkChanged());
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&active)worldConnection.retryNow()});window.addEventListener('focus',()=>{if(active)worldConnection.retryNow()});
window.addEventListener('pagehide',()=>{const session=accountSession();if(active&&session&&me?.connectionId){try{navigator.sendBeacon('/api/ancient/profile',new Blob([JSON.stringify({...session,action:'leaveWorld',connectionId:me.connectionId})],{type:'application/json'}))}catch{}}worldConnection.stop()});
window.addEventListener('pageshow',e=>{if(e.persisted&&active)worldConnection.retryNow()});
async function enter(reconnect=false){return worldConnection.start(reconnect)}
function paintWorldHealth(me){$('ancientHp').textContent=Math.ceil(me.hp).toLocaleString();$('ancientMaxHp').textContent='/ '+(me.maxHp||100).toLocaleString();$('ancientHealthBar').style.width=Math.max(0,Math.min(100,me.hp/(me.maxHp||100)*100))+'%';$('ancientVitals').classList.toggle('critical',me.hp>0&&me.hp/(me.maxHp||100)<.25);}
function handleWorldMessage(d,reconnect){if(d.type==='artifactActive'){artifactActiveVisuals?.receive(d);return;}if(d.you?.artifactCast){const c=d.you.artifactCast;artifactActiveVisuals?.receive({...c,owner:d.you.name});}if(d.type==='testFlightState'){if(!active||!me||me.hp<=0||d.connectionId!==me.connectionId)return;if(d.id===lastTestFlightEvent)return;lastTestFlightEvent=d.id;if(me){me.testFlight=!!d.enabled;Object.assign(me,{x:d.x,y:d.y,z:d.z})}resetGameplayInput();resetMoves();vy=0;camera.position.set(d.x,d.y,d.z);return;}if(d.chapterState){setChapterState(currentMap,d.chapterState);world.syncFeatures?.(d.chapterState);chapterFeatures?.state(d.chapterState);}if(d.type==='chapterState'){setChapterState(currentMap,d.state);world.syncFeatures?.(d.state);chapterFeatures.state(d.state);return;}if(d.type==='welcome'&&d.dungeon){dungeonRun=d.dungeon;setDungeonGeometry(currentMap,dungeonRun.collapsed,dungeonRun.gateZ,dungeonRun.mechanisms,!!dungeonRun.tower,dungeonRun.artifact?.id,!!dungeonRun.authority);showMap(currentMap);world.sync?.(dungeonRun);}if(d.type==='communityObjects'){const map=getCommunitySource(currentMap)||getCommunityMap(currentMap);if(!map||d.map!==map.id||d.revision<(map.scriptRevision||0))return;const materialChanged=(d.objects||[]).some(o=>JSON.stringify(o.components?.material)!==JSON.stringify(map.objects.find(v=>v.id===o.id)?.components?.material));const changes=new Map((d.objects||[]).map(o=>[o.id,o])),next={...map,scriptRevision:d.revision,objects:map.objects.map(o=>changes.get(o.id)||o),v2:map.v2?{...map.v2,groups:map.v2.groups.map(g=>changes.get(g.id)||g)}:undefined};setCommunityMap(next);world.syncObjects?.(d.objects||[]);if(materialChanged){world.dispose?.();delete mapScenes[currentMap];showMap(currentMap)}if((d.objects||[]).some(o=>o.model==='mirror'))applyCommunityMirrors(world.world,next,world.world.userData.mirrorAngles||{});return;}if(communityPlay.handle(d))return;if(d.type==='communityMirrors'&&communityId(currentMap)){applyCommunityMirrors(world.world,getCommunityMap(currentMap),d.angles);return}if(d.type==='communityUpdated'){leave();view='maps';mapCategory='community';renderPanel();status(L('地图已更新，请重新进入','Map updated. Please re-enter.'));return}if(d.type==='leisureState'){if(me)me.leisure=d.session;leisureUI.state(d.session,d.ready);return}if(d.type==='leisureNodes'){leisureUI.state(me?.leisure,d.ready);return}if(d.type==='leisureAnimation'){leisureUI.animation(d);return}if(d.type==='leisureReward'){profile=d.profile;identity();quickbar.update();combatNotices.push(L('获得 · ','Received · ')+material(d.key)+(d.weight?' · '+d.weight.toFixed(2)+' kg':''),2200);if(paused)renderPanel();return}if(ancientChat.handle(d))return;if(d.type==='welcome'){if(d.community)setCommunityMap(d.community);forcedMotion=null;deathUI.clear();clearHurt();questUI.dismiss();showMap(currentMap);if(d.community){world.syncObjects?.(d.community.objects);applyCommunityMirrors(world.world,d.community,d.communityMirrors||{});}resetMoves(d.you.moveSeq);me=d.you;paintWorldHealth(me);profile=d.profile;ammo=me.ammo;active=true;ancientChat.update();if(!reconnect){paused=false;view='pause'}camera.position.set(me.x,me.y,me.z);yaw=Number.isFinite(me.yaw)?me.yaw:Math.PI;pitch=0;gunGroup.visible=true;$('ancientHud').hidden=false;$('ancientHeader').hidden=false;nav();if(reconnect&&paused){renderPanel();if(view==='trade')void tradeUI.poll()}else $('ancientPanel').replaceChildren();identity();status('');if(d.questCompleted?.includes('arrival')){combatNotices.push(L('进入部落 · +200 经验','Entered the Tribe · +200 XP'),3000)}if(mapLoadingWorld===currentMap){mapLoadingUI.stage(100,L('地图已就绪','Map ready'));mapLoadingUI.close();mapLoadingWorld='';mapWarming=false}if(!reconnect)lock()}
  if(d.type==='questDialogue'){if(d.profile){profile=d.profile;identity();quickbar.update()}questUI.show(d);}if(d.type==='questSync'){profile=d.profile;identity();quickbar.update();}
  if(d.type==='dungeonMechanismState'&&dungeonRun){dungeonRun.mechanisms=d.mechanisms;dungeonRun.gateZ=d.gateZ;if(d.mechanisms?.trapUntil>Date.now())dungeonRun.traps=[];setDungeonGeometry(currentMap,dungeonRun.collapsed,dungeonRun.gateZ,dungeonRun.mechanisms,!!dungeonRun.tower,dungeonRun.artifact?.id,!!dungeonRun.authority);world.sync?.(dungeonRun);}
  if(d.type==='sanctumOptics'){sanctumOptics=d.optics;sanctumUI.state(d.optics);world.syncOptics?.(d.optics)}
  if(d.type==='blightAbsorbFx')blightUI.effect(d);
  if(d.type==='blightAbsorbed'){profile=d.profile;if(me)me.corrupted=d.corrupted;identity();quickbar.update();combatNotices.push('+'+d.xp.toLocaleString()+' XP'+(d.corrupted?L(' · 已魔化',' · Corrupted'):''),4000);if(paused)renderPanel()}
  if(d.type==='mapObjects')objectUI.state(d.ready);
  if(d.type==='mapObjectReward'){profile=d.profile;objectUI.result(d);identity();combatNotices.push(L('已收集 · ','Collected · ')+(d.reward.potion?L(ANCIENT_POTIONS[d.reward.potion].name,ANCIENT_POTIONS[d.reward.potion].en):d.reward.coins?'+'+d.reward.coins+' '+L('金币','Gold'):L('燧石','Flint')+' ×3'),2200)}
  if(d.type==='mapSecret'){profile=d.profile;questUI.showSecret(d)}
  if(d.type==='questUpdate'){profile=d.profile;identity();questUI.accepted()}
  if(d.type==='profile'){profile=d.profile;identity();if(paused)renderPanel()}
  if(d.type==='forcedMotion'){resetMoves();forcedMotion={...d.motion,started:Date.now()};vy=0;}
  if(d.type==='mapResize'){forcedMotion=null;moveCorrection.set(0,0,0);resetMoves();camera.position.set(d.x,d.y,d.z);if(me)Object.assign(me,{x:d.x,y:d.y,z:d.z});vy=0}
  if(d.type==='respawn'){moveCorrection.set(0,0,0);meleeBuffer.clear();forcedMotion=null;clearHurt();pendingMoves.clear();lastAck=moveSeq;me=d.you;camera.position.set(me.x,me.y,me.z);ammo=me.ammo;deathUI.clear();paused=false;renderPanel();lock()}
  if(d.type==='skillDash'&&me){moveCorrection.set(0,0,0);camera.position.set(d.x,d.y,d.z);me.x=d.x;me.y=d.y;me.z=d.z;pendingMoves.clear();lastAck=moveSeq;vy=0;}if(d.type==='skillState'){if(me){me.skills=d.skills;me.profession=d.profession;me.holy=d.holy}}
  if(d.type==='skillError'){status(en()?({'目标超出技能范围':'Target is out of skill range','目标被障碍物遮挡':'Target is blocked by an obstacle','请在存活时使用技能':'Use skills while alive','技能尚未修炼':'Train the skill first','技能冷却中':'Skill is cooling down','残影已消失':'The afterimage has faded','请朝前方使用技能':'Face forward to use this skill','目标正在承受过多技能':'The target is receiving too many skills','变身期间只能使用爪子':'Only claws can be used in beast form','请瞄准可见的敌人':'Aim at a visible enemy','召唤兽已经在场':'Your beast is already active','没有召唤空间':'No space to summon','变身期间不能使用变身卡':'Cannot stack transformation forms'}[d.error]||d.error):d.error);setTimeout(()=>status(''),2200)}
  if(d.type==='playerMove'){const a=players.get(d.name);if(a&&[d.x,d.y,d.z,d.yaw].every(Number.isFinite)){a.target.set(d.x,d.y-1.7,d.z);Object.assign(a.data,{x:d.x,y:d.y,z:d.z,yaw:d.yaw});if(a.mesh.position.distanceToSquared(a.target)>144)a.mesh.position.copy(a.target);}return;}
  if(d.type==='jadeWear'){jadeWearVisuals.receive(d);return;}
  if(d.type==='welcome')for(const worn of d.jadeWears||[])jadeWearVisuals.receive(worn);
  if(d.type==='jadeDisplay'){if(!d.item){jadeVisuals.cancel(d.name);if(d.name===me?.name)delete me.jadeDisplay;const other=players.get(d.name);if(other)delete other.data.jadeDisplay;return;}jadeVisuals.receive(d);if(d.name===me?.name)me.jadeDisplay={id:d.item.id,until:d.until};const peer=players.get(d.name);if(peer)peer.data.jadeDisplay={id:d.item.id,until:d.until};return;}
  if(d.type==='welcome')for(const show of d.jadeDisplays||[])jadeVisuals.receive(show);
  if(d.type==='state'){syncCombatClock(d.time);dungeonRun=d.dungeon||null;if(dungeonRun?.tower&&world.world.name!=='Trial Tower')showMap(currentMap);flashHurt(me,d.you);me=d.you;syncGameplayControls();artifactDiscoveryUI?.state(ARTIFACT_ROUTES[d.artifactDiscovery?.id]?.clue===currentMap?d.artifactDiscovery:null);leisureUI.state(me.leisure,d.leisureReady);paintWorldHealth(me);const form=activeSkill(me,'swordForm')||activeSkill(me,'transform'),mode=me.skillRuntime?.mode||1,def=profile&&equippedGear(profile,'weapon'),key=profile?.gear?.find(i=>i.id===profile.gearEquipped?.weapon)?.key;$('ancientGunName').textContent=me.jadeDisplay&&jadeVisuals.current(me.name)?collectionName(jadeVisuals.current(me.name),en()):me.leisure?(me.leisure.kind==='mine'?L('矿镐','Mining Pick'):L('钓竿','Fishing Rod')):form?L('爪子','Claws'):mode!==1?(mode===2&&me.skillRuntime?.summon?L('锁定印记','Command Sigil'):L('削弱印记','Weakening Sigil')):def?(en()?def.en:def.name):L('未穿戴武器','No weapon equipped');$('ancientRounds').parentElement.hidden=true;$('ancientAmmo').hidden=!!communityRules().disableWeapons&&!me.jadeDisplay&&!me.leisure&&!form&&mode===1;if(deathUI.update({you:me,players:d.players,dungeon:dungeonRun})){questUI.dismiss();paused=false;view='pause';renderPanel();unlock();}if(dungeonRun){setDungeonGeometry(currentMap,dungeonRun.collapsed,dungeonRun.gateZ,dungeonRun.mechanisms,!!dungeonRun.tower,dungeonRun.artifact?.id,!!dungeonRun.authority);world.sync?.(dungeonRun);dungeonUI.state(dungeonRun,d.count,d.monsters.find(m=>m.hp>0&&(m.huntBoss||m.kind==='chief'||m.kind==='lord')))}else dungeonUI.hide();if(d.sanctumOptics){sanctumOptics=d.sanctumOptics;sanctumUI.state(d.sanctumOptics);world.syncOptics?.(d.sanctumOptics)}blightUI.state(d.crystalReady);world.syncCrystals?.(d.crystalReady);objectUI.state(d.objectReady);petStates=d.summons||[];ammo=me.ammo;reloadAt=me.reloadAt;reconcileMove(me);refreshPotionControls();pendingActors={monsters:d.monsters,players:d.players};}
  if(d.type==='friendChanged')void friendUI.poll();
  if(d.type==='marketChanged')marketUI.changed();
  if(d.type==='tradeChanged')void tradeUI.poll();if(d.type==='partyChanged')void partyUI.poll();
  if(d.type==='towerFloor'){yaw=Math.PI;pitch=0;fire=aim=false;meleeBuffer.clear?.();}
  if(d.type==='towerReward'){profile=d.profile;identity();quickbar.update();const r=d.reward;combatNotices.push(L('试炼之塔 · 第','Trial Tower · Floor ')+d.floor+L('层首次通关',' first clear')+(r.books?L(' · 技能书自选+1',' · Skill-book choice +1'):'')+(r.gear?L(' · 装备/武器+1',' · Gear +1'):'')+(r.blank?L(' · 初级空白地图+1',' · Basic blank map +1'):'')+(r.medium?L(' · 中级地图升级+1',' · Intermediate map upgrade +1'):'')+(r.advanced?L(' · 高级地图升级+1',' · Advanced map upgrade +1'):'')+(r.slots?L(' · 发布槽位+1',' · Publishing slot +1'):''),4500);if(paused)renderPanel()}
  if(d.type==='dungeonChanged')void dungeonUI.poll();if(d.type==='dungeonReward'){profile=d.profile;identity();quickbar.update();combatNotices.push(L('地穴通关 · 专属印记 +1','Hollow cleared · Exclusive seal +1')+(d.gearDrops.length?' · '+d.gearDrops.map(i=>gearName(i.key,en())).join(' · '):''),6000);if(paused)renderPanel()}
  if(d.type==='huntReward'){profile=d.profile;identity();quickbar.update();combatNotices.push(L('狩猎完成 · 狩猎印记 +','Hunt cleared · Hunt Seals +')+d.drops.huntToken+(d.first?L(' · 首次击败',' · First clear'):'')+(d.gearDrops.length?' · '+d.gearDrops.map(i=>gearName(i.key,en())).join(' · '):''),7000);if(paused)renderPanel();}
  if(d.type==='partyReward'){profile=d.profile;identity();quickbar.update();combatNotices.push(d.killer+' · '+L('队伍奖励','Party Reward')+' +'+d.xp.toLocaleString()+' XP · +'+formatAncientNumber(d.coins)+' '+L('远古金币','Ancient Gold'),2200);if(paused)renderPanel()}
  if(d.type==='ascensionComplete'){combatNotices.push(d.holy?L('职业升华 · 圣级力量已觉醒','ASCENDED · Holy power awakened'):L('升华许可已获得 · 升华支线开启','ASCENSION PERMIT EARNED · Side quest unlocked'),6000);if(d.holy)skillVisuals.effect({id:'vitality',holy:true,x:d.x,z:d.z,owner:me?.name,radius:3},ground);}
  if(d.type==='hit'){tutorialContext('ancient.combat.v1');tutorialEvent(d.source==='weapon'?'attack':'skill');hitFeedback.hit(d);if(!monsters.has(d.id)){$('ancientHit').textContent=d.damage;hitUntil=performance.now()+300}}
  if(d.type==='potionStart'){if(me)me.drinking=d.drinking;fire=false;aim=false;meleeBuffer.clear();meleeVisuals.clear();leisureUI.cancel();}
  if(d.type==='healed'){if(me){delete me.drinking;me.hp=d.hp;me.maxHp=d.maxHp}$('ancientHp').textContent=Math.ceil(d.hp).toLocaleString();$('ancientHealthBar').style.width=d.hp/d.maxHp*100+'%';combatNotices.push(`+${d.amount.toLocaleString()} HP`,1600);if(paused)renderPanel()}
  if(d.type==='kill'){if(d.gearDrops?.length)tutorialContext('ancient.equipment.v1');hitFeedback.kill(d.id);profile=d.profile;identity();const m=d.monster||monsters.get(d.id)?.data;combatNotices.kill(d,{kind:m?.kind,map:currentMap,boss:!!d.boss||bossKind(m?.kind),name:m?.title?L(...m.title):L(...(names[m?.kind]||[m?.kind||'怪物',m?.kind||'Enemy'])),en:en(),material,gearName,gearDefinition});if(paused)renderPanel()}
  if(d.type==='bossDeath')bossDown(d.id);
  if(d.type==='bossFx'){bossFX.effect(d,ground);const hint=TERMINUS_SKILLS[d.id];if(hint&&d.stage==='warning'&&currentMap==='terminus'&&gameplayInputReady())combatNotices.push(L(hint[0],hint[1])+' · '+L(hint[2],hint[3]),3500);}if(d.type==='bestiaryFx')bestiaryFX.effect(d,ground);
  if(d.type==='branchGuided'){profile=d.profile;openMenu('professions');}
  if(d.type==='skillGesture')return; // Casting hand wind-ups temporarily hidden; skill effects remain.
  if(d.type==='artifactReward'){tutorialContext('ancient.artifact.v1');skillVisuals.effect({id:'artifact-'+d.id,x:camera.position.x,z:camera.position.z,radius:4},ground);profile=d.profile;identity();combatNotices.push(L('神器试炼通过 · ','Artifact trial complete · ')+L(ARTIFACTS[d.id].zh,ARTIFACTS[d.id].en),6500);}
  if(d.type==='artifactDiscovery')combatNotices.push(d.name+L(' 首次发现了起源',' discovered The Origin first'),8500);
  if(d.type==='skillMastery'&&d.id)combatNotices.mastery([d.id],profile,en());
  if(d.type==='kill'&&d.masteryUps?.length){
   skillVisuals.effect({id:'mastery-rise',x:camera.position.x,z:camera.position.z,radius:3},ground);
   combatNotices.mastery(d.masteryUps,profile,en());
  }
  if(d.type==='artifactFx')skillVisuals.effect(d,ground);
  if(d.type==='terminusResonance'&&currentMap==='terminus'&&active&&worldReady&&me?.hp>0&&accountSession()?.name?.toLowerCase()===me.name?.toLowerCase()){skillVisuals.effect({id:'stasis',x:d.x,z:d.z,radius:8,owner:me.name},ground);void playAncientSound('terminus-resonance',1.4,audio=>{const t=audio.currentTime,g=audio.createGain();g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);g.connect(audio.destination);for(const frequency of [174,261,348]){const o=audio.createOscillator();o.frequency.value=frequency;o.connect(g);o.start(t);o.stop(t+1.3);}},.5);}
  if(d.type==='skillFx'){skillVisuals.effect(d,ground);if(d.owner===me?.name&&(d.id==='mark'||d.id==='weaken')){combatNotices.push(d.id==='mark'?L('已锁定 · 铁甲兽正在追击','TARGET MARKED · Beast pursuing'):L('削弱命中 · 敌人攻击降低','WEAKENED · Enemy damage reduced'),1800)}}
  if(d.type==='slam'||d.type==='roar'){const ring=new THREE.Mesh(new THREE.RingGeometry(d.radius-.35,d.radius,48),new THREE.MeshBasicMaterial({color:({slash:0xffcf6b,soulbolt:0x89ffb8,icebolt:0x90eaff,icearmor:0x90eaff,blizzard:0x90eaff,chain:0xf0d75b,haste:0xf0d75b,storm:0xf0d75b,hex:0xc06df7,drain:0xc06df7,doom:0xc06df7,summon:0x89ffb8,mark:0x62ead8,weaken:0xc97de9,transform:0x89ffb8,claw:0xcfe1ba,petHit:0x89ffb8,rage:0xff7058,vitality:0x89ffb8,power:0xffcf6b}[d.id]||({metal:0xffd56b,wood:0x71e391,water:0x62ccff,fire:0xff7058,earth:0xdab078}[d.element]||(d.type==='slam'?0xffa04b:0xb5c958))),transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(d.x,(d.y||0)+.15,d.z);scene.add(ring);effects.push({mesh:ring,expires:performance.now()+1200,kind:'ring'})}
  if(d.type==='melee'){const actor=players.get(d.name);if(actor){actor.attackAt=Date.now();actor.castGesture=null}}
  if(ANCIENT_FIREARMS_ENABLED&&d.type==='shot'&&Array.isArray(d.direction)&&d.direction.length===3){const direction=new THREE.Vector3(...d.direction),tracer=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,3,5),new THREE.MeshBasicMaterial({color:0xf0d396}));tracer.position.set(d.x,d.y,d.z);tracer.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction);scene.add(tracer);effects.push({mesh:tracer,expires:performance.now()+1000*.15,velocity:direction.multiplyScalar(170),kind:'tracer'})}
  if(d.type==='spear'){const spear=createMonsterProjectile(d.kind||'hunter');spear.position.set(d.x,d.y||1.5,d.z);const target=new THREE.Vector3(d.tx,ground(d.tx,d.tz)+1.4,d.tz),delta=target.clone().sub(spear.position);spear.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.clone().normalize());scene.add(spear);effects.push({mesh:spear,expires:performance.now()+Math.max(0,d.hitAt-combatNow()),velocity:delta.divideScalar(Math.max(.2,(d.hitAt-combatNow())/1000)),kind:'spear'})}


}
function sendMove(time){
 if(!active||paused||!me||me.hp<=0||!worldReady||!worldConnection.isReady()||communityPlay.immobile()||socket?.readyState!==1||socket.bufferedAmount>=16384)return;
 lastMove=time;
 const packet={type:'move',seq:++moveSeq,x:camera.position.x,z:camera.position.z,y:camera.position.y,yaw};
 pendingMoves.set(moveSeq,{x:packet.x,y:packet.y,z:packet.z});
 while(pendingMoves.size>120)pendingMoves.delete(pendingMoves.keys().next().value);
 send(packet);
}
function send(d){if(clientUpdateRequired())return;if((!worldReady||!worldConnection.isReady())&&!['heartbeat','leave'].includes(d.type))return;if(me?.drinking&&!['move','heartbeat','leave'].includes(d.type))return;if(socket?.readyState===1){try{socket.send(JSON.stringify(d));if(d.type==='move')worldConnection.sentMove(d.seq)}catch{worldConnection.retryNow(true)}}}
function makeLabel(text,height){const c=document.createElement('canvas');c.width=512;c.height=96;const t=new THREE.CanvasTexture(c),s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:true,depthWrite:false}));s.scale.set(4.5,.85,1);s.position.y=height+.8;s.userData.canvas=c;s.userData.text='';drawLabel(s,text,1);return s}
function drawLabel(label,text,ratio,color,rank){const key=(rank||'')+(color||'')+text+Math.round(ratio*100)+!!label.userData.boss;if(label.userData.text===key)return;label.userData.text=key;const ctx=label.userData.canvas.getContext('2d');ctx.clearRect(0,0,512,96);ctx.font='bold 23px system-ui';ctx.textAlign='center';if(rank)drawPuzzleTitleFrame(ctx,rank);else{ctx.fillStyle='#171e15dd';ctx.fillRect(0,0,512,96);}ctx.fillStyle=color||'#ffe7b0';ctx.fillText(text,256,rank?43:34,rank?428:492);ctx.fillStyle='#503e31';ctx.fillRect(24,57,464,14);ctx.fillStyle=label.userData.boss?'#f0b754':'#b8c76b';ctx.fillRect(24,57,464*ratio,14);label.material.map.needsUpdate=true}
function updateActors(list,remote){bestiaryFX.syncLinks(list,ground);const ids=new Set();for(const m of list){ids.add(m.id);let a=monsters.get(m.id);if(a&&a.data.kind!==m.kind){releaseAncientInstances(a.mesh);a.label.material.map.dispose();a.label.material.dispose();monsters.delete(m.id);a=null}if(!a){const mesh=createAncientCreature(m.kind,m.level),label=makeLabel('',mesh.userData.height);mesh.add(label);scene.add(mesh);mesh.position.set(m.x,ground(m.x,m.z,m.y),m.z);a={mesh,label,data:m,target:new THREE.Vector3(m.x,ground(m.x,m.z,m.y),m.z)};monsters.set(m.id,a)}if(a.data.hp>0&&m.hp<=0)bossDown(m.id);if(m.hp>0&&a.deathAt){a.deathAt=0;a.mesh.rotation.x=a.mesh.rotation.z=0;a.mesh.scale.copy(a.deathScale);a.label.visible=true;}a.data=m;a.label.position.y=((a.mesh.userData.height||2)+(m.air??(m.kind==='brokenwing'?9:0))+.7)/Math.max(.01,a.mesh.scale.y);a.target.set(m.x,ground(m.x,m.z,m.y),m.z);a.mesh.visible=m.hp>0||!!a.deathAt&&performance.now()-a.deathAt<1900;const boss=['starbound_heart','chief','lord','rootwarden','oathknight','emptyking','blight_lord','immaculate_judge','crystal_metal','crystal_wood','crystal_water','crystal_fire','crystal_earth'].includes(m.kind);a.label.userData.boss=boss;a.label.scale.set(boss?6:4.5,boss?1.1:.85,1);drawLabel(a.label,`${boss?'◆ ':''}${m.title?L(...m.title):m.kind==='lord'&&isDungeonMap(currentMap)?L('守穴酋长·碎骨','Bonebreaker, Hollow Warden'):L(...(names[m.kind]||[m.kind,m.kind]))} · Lv.${m.level} · ${Math.ceil(m.hp).toLocaleString()}/${m.maxHp.toLocaleString()}`,m.hp/m.maxHp)}for(const [id,a]of monsters)if(!ids.has(id)){releaseAncientInstances(a.mesh);a.label.material.map.dispose();a.label.material.dispose();monsters.delete(id);}
const namesSeen=new Set();let fogBudget=8;for(const p of remote){namesSeen.add(p.name);let a=players.get(p.name);const boss=activeBossForm(p),form=activeSkill(p,'swordForm')?'swordForm':boss?.kind||(activeSkill(p,'abyssKingForm')?'abyssKing':activeSkill(p,'spiritAscendant')?'spiritAscendant':activeSkill(p,'avatar')>1?'abyssAvatar':activeSkill(p,'transform')?'beast':'');const profession=p.profession||'adventurer',skin=p.skin||'wanderer';if(a&&(a.form!==form||!form&&(a.profession!==profession||a.skin!==skin||a.holy!==!!p.holy||a.advancement!==p.advancement))){jadeVisuals.removeRemote(a.data?.name);jadeWearVisuals.removeRemote(a.data?.name);tintCorrupted(a.mesh,false);clearAncientRemoteGear(a.mesh);releaseAncientInstances(a.mesh);a.label.material.map.dispose();a.label.material.dispose();players.delete(p.name);a=null}if(!a){const mesh=form==='swordForm'?skillVisuals.createSwordForm():boss?createAncientCreature(boss.kind,1):form==='abyssAvatar'?createAncientSkinModel('void','abyssal'):form==='beast'?createAncientBeast():createAncientSkinModel(skin,profession);if(boss)mesh.scale.multiplyScalar(2.8/mesh.userData.height);if(form==='abyssAvatar'){attachHolyRegalia(mesh,'abyssal');mesh.scale.setScalar(1.22);}else if(!mesh.userData.premium&&!boss&&form!=='beast'&&form!=='swordForm'&&!attachAdvancementRegalia(mesh,p.advancement)&&p.holy&&!form)attachHolyRegalia(mesh,profession);if(form==='abyssKing'||form==='spiritAscendant')mesh.scale.multiplyScalar(1.2);const label=makeLabel('',mesh.userData.height||2);mesh.add(label);scene.add(mesh);mesh.position.set(p.x,p.y-1.7,p.z);a={mesh,label,target:new THREE.Vector3(p.x,0,p.z),data:p,form,profession,skin,holy:!!p.holy,advancement:p.advancement};players.set(p.name,a)}a.target.set(p.x,p.y-1.7,p.z);a.data=p;if(!form){attachAncientRemoteGear(a.mesh,communityRules().disableWeapons?{...p.gear,weapon:undefined}:p.gear);attachTrialBadge(a.mesh,p.trialBadge);}tintCorrupted(a.mesh,!!p.corrupted&&p.hp>0&&Math.hypot(p.x-camera.position.x,p.z-camera.position.z)<26&&fogBudget-- > 0);a.mesh.visible=p.hp>0;const titleColor=puzzleTitleColor(p.puzzleTitle);drawLabel(a.label,ancientPlayerLabel(p,en()),p.hp/(p.maxHp||100),titleColor,titleColor?p.puzzleTitle.rank:undefined)}for(const [name,a]of players)if(!namesSeen.has(name)){tintCorrupted(a.mesh,false);clearAncientRemoteGear(a.mesh);releaseAncientInstances(a.mesh);a.label.material.map.dispose();a.label.material.dispose();players.delete(name);}
}
let audio=null;function sound(){try{audio??=new AudioContext();if(audio.state==='suspended')void audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(equipped()?.gun==='M9'?120:200,audio.currentTime);o.frequency.exponentialRampToValueAtTime(45,audio.currentTime+.09);g.gain.setValueAtTime(.12,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.12);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.13)}catch{}}
function queueMeleeAttack(){if(!gameplayInputReady())return;const now=performance.now(),form=activeSkill(me,'swordForm')||activeSkill(me,'transform'),mode=me.skillRuntime?.mode||1,interval=form?(activeSkill(me,'swordForm')?700:600):mode!==1?350:ancientMeleeInterval(profile)*skillFireMultiplier(me);meleeBuffer.press(now,lastShot+interval);shoot();}
function shoot(){if(!gameplayInputReady())return;jadeVisuals.cancel(me?.name);if(me)delete me.jadeDisplay;leisureUI.cancel();if(!gameplayInputReady()||me?.drinking)return;const now=performance.now(),form=activeSkill(me,'swordForm')||activeSkill(me,'transform'),mode=me.skillRuntime?.mode||1;if(communityRules().disableWeapons&&!form&&mode===1)return;if(form||mode!==1){if(now-lastShot<(form?(activeSkill(me,'swordForm')?700:600):350))return;lastShot=now;perspective.attack();meleeBuffer.consume();castGestures.clear();perspective.aim(ray);send({type:'auxShot',direction:ray.toArray()});skillVisuals.attack();return}if(now-lastShot<ancientMeleeInterval(profile)*skillFireMultiplier(me))return;lastShot=now;perspective.attack();meleeBuffer.consume();castGestures.clear();meleeVisuals.attack(ancientMeleeInterval(profile)*skillFireMultiplier(me));if(activeBossForm(me))skillVisuals.attack();sendMove(performance.now());perspective.aim(ray);send({type:'melee',direction:ray.toArray()});}

function interactAncient(){
 if(artifactDiscoveryUI?.interact())return;
if(active&&communityId(currentMap)&&communityPlay.available()){void communityPlay.interact();return;}if(communityId(currentMap)){const o=getCommunityMap(currentMap)?.objects.find(o=>o.model==='mirror'&&Math.hypot(o.x-camera.position.x,o.z-camera.position.z)<4);if(o){void activityRequest('communityInteract',{object:o.id}).catch(e=>status(e.message));return}}if(!authorityTokensUI.interact()&&!questUI.interact()&&!branchGuide.interact()&&!chapterFeatures.interact()&&!leisureUI.interact()&&!dungeonMechanismUI.interact()&&!sanctumUI.interact()&&!blightUI.interact())objectUI.interact();}
function controlDown(e,code){if(document.querySelector('.gameGuide[open]'))return;if(document.querySelector('.communityEditor:not([hidden])'))return;if(screenLayout.editing||accountEmailUI.isOpen)return;if(e.target?.matches?.('input,textarea,select,[contenteditable=true]'))return;if(!active){if(code==='Escape'&&view==='controls'){view='lobby';renderPanel()}return;}if(communityPlay.isOpen()){if(code==='Escape'){e.preventDefault();communityPlay.close()}return}if(questUI.isOpen()){if(code==='Escape'){e.preventDefault();questUI.close()}else if(['KeyW','KeyA','KeyS','KeyD','KeyF','Space'].includes(code))e.preventDefault();return}if(['Tab','Space','KeyW','KeyA','KeyS','KeyD','KeyF','Mouse0','Mouse2'].includes(code))e.preventDefault();if(code==='Tab'&&!e.repeat){if(paused&&view==='bag'){paused=false;renderPanel();lock()}else{paused=true;unlock();view='bag';renderPanel()}return}if(code==='Escape'&&!e.repeat){unlock();if(paused){paused=false;renderPanel();lock()}else openMenu('menu');return}if(!gameplayInputReady())return;if(me?.testFlight&&['KeyW','KeyA','KeyS','KeyD','Space','ShiftLeft','ShiftRight','ControlLeft','ControlRight'].includes(e.code)){e.preventDefault();keys.add(e.code);return}if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^Key[A-Z]$/.test(e.code||'')&&communityPlay.key(e.code)){e.preventDefault();return}if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&me?.skin?.startsWith('celestial-')){e.preventDefault();send({type:'skinInspect'});return;}if(!code)return;if(communityPlay.control(code)){e.preventDefault();return}if(me?.drinking&&!['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Space'].includes(code))return;if(code==='Mouse0'){if(!e.repeat&&!leisureUI.primary(true)){fire=true;queueMeleeAttack()}return}if(code==='Mouse2'){if(window.__ASTRIFT_TEST_SERVER__&&profile?.artifactEquipped&&!e.repeat){perspective.aim(ray);send({type:'artifactUse',direction:ray.toArray()});return;}if(!e.repeat&&!leisureUI.pickup()&&!blightUI.absorb()&&ANCIENT_FIREARMS_ENABLED)aim=true;return}if(!e.repeat){if(quickbar.key(code)){e.preventDefault();return}if(code==='KeyF'){interactAncient();return}const job=PROFESSIONS[profile?.profession],advanced=profile?.advancements?.[profile.profession],id=advanced?.route&&/^Key[XQZC]$/.test(code)?'advanced:'+code.slice(-1):job?.skills.find(id=>'Key'+SKILLS[id].key===code);if(id){e.preventDefault();castSkill(id);return}if(['Digit1','Digit2','Digit3'].includes(code)){selectSkillSlot(Number(code.slice(-1)));return}}keys.add(code);if(code==='Space'&&!e.repeat&&camera.position.y<=ground(camera.position.x,camera.position.z,camera.position.y-1.7)+1.71)vy=6.5*(communityId(currentMap)?me?.mapModifiers?.jump??1:1);if(ANCIENT_FIREARMS_ENABLED&&code==='KeyR')send({type:'reload'});if(ANCIENT_FIREARMS_ENABLED&&code==='KeyE')aim=true;}
function controlUp(code,physical=code){if(/^Control(Left|Right)$/.test(physical||''))keys.delete('ControlLeft');keys.delete(physical);keys.delete(code);if(code==='Mouse0'){fire=false;leisureUI.primary(false)}if(code==='KeyF')leisureUI.release();if(code==='Mouse2'||code==='KeyE')aim=false;}
document.addEventListener('keydown',e=>controlDown(e,ancientInputCode(e.code)));document.addEventListener('keyup',e=>controlUp(ancientInputCode(e.code),e.code));window.addEventListener('blur',unlock);let orientationPause=null;window.addEventListener('astrift:orientation-blocked',e=>{if(e.detail.blocked&&active){orientationPause=paused;paused=true;unlock()}else if(!e.detail.blocked&&orientationPause!==null){if(active)paused=orientationPause;orientationPause=null}});document.addEventListener('visibilitychange',()=>{if(document.hidden){unlock();skillVisuals.clearMagic();}});
canvas.addEventListener('click',()=>{if(gameplayInputReady())lock()});canvas.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement){meleeBuffer.clear();fire=aim=false;keys.clear();leisureUI.release()}});document.addEventListener('mousemove',e=>{if(document.pointerLockElement===canvas&&gameplayInputReady()){const sens=ancientSensitivity(false);yaw-=e.movementX*.002*sens*(aim?.55:1);pitch=Math.max(-1.5,Math.min(1.5,pitch-e.movementY*.002*sens*(aim?.55:1)))}});canvas.addEventListener('mousedown',e=>controlDown(e,ancientInputCode('Mouse'+e.button)));document.addEventListener('mouseup',e=>controlUp(ancientInputCode('Mouse'+e.button)));
$('ancientPause').hidden=true;
function resize(){lobbyNeedsPaint=true;renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}window.addEventListener('resize',resize);
if(mobile){premiumInspectButton=document.createElement('button');premiumInspectButton.id='ancientPremiumInspect';premiumInspectButton.textContent='◇';premiumInspectButton.setAttribute('aria-label','外观检视 / Inspect');premiumInspectButton.hidden=true;Object.assign(premiumInspectButton.style,{position:'fixed',right:'18px',bottom:'255px',width:'44px',height:'44px',zIndex:'35',border:'1px solid #80dfff',borderRadius:'50%',background:'#102339bb',color:'#c9efff',fontSize:'27px',touchAction:'none'});premiumInspectButton.onpointerdown=e=>{e.preventDefault();if(gameplayInputReady())send({type:'skinInspect'});};document.body.append(premiumInspectButton);touchControls=createAncientTouchControls({en,canMove:gameplayInputReady,move:(x,y,sprint)=>{if((x||y)&&!gameplayInputReady())return;stick={x,y};touchSprint=sprint},turn:(dx,dy)=>{if(!gameplayInputReady())return;yaw-=dx*.004*ancientSensitivity(true);pitch=Math.max(-1.5,Math.min(1.5,pitch-dy*.004*ancientSensitivity(true)))},actions:{Fire:{start:()=>{if(!leisureUI.primary(true)){fire=true;queueMeleeAttack()}},end:()=>{fire=false;leisureUI.primary(false)}},Jump:{start:()=>{if(me?.testFlight||me?.advancement==='blademaster'&&Math.max(me.skillRuntime?.advancedSword?.flightUntil||0,me.skillRuntime?.advancedSword?.formUntil||0)>Date.now()){swordLiftUntil=Date.now()+420;return}if(camera.position.y<=ground(camera.position.x,camera.position.z,camera.position.y-1.7)+1.71)vy=6.5*(communityId(currentMap)?me?.mapModifiers?.jump??1:1)}},Interact:{start:()=>interactAncient(),end:()=>leisureUI.release()},Action:{start:()=>controlDown({preventDefault(){},repeat:false},'Mouse2'),end:()=>controlUp('Mouse2')},Bag:{start:()=>{paused=true;unlock();view='bag';renderPanel()}}}});let lastTouch=null;canvas.style.touchAction='none';canvas.onpointerdown=e=>{if(lastTouch||!gameplayInputReady())return;canvas.setPointerCapture(e.pointerId);lastTouch={pointerId:e.pointerId,x:e.clientX,y:e.clientY}};canvas.onpointermove=e=>{if(!lastTouch||lastTouch.pointerId!==e.pointerId||!canvas.hasPointerCapture(e.pointerId)||!gameplayInputReady())return;yaw-=(e.clientX-lastTouch.x)*.004*ancientSensitivity(true);pitch=Math.max(-1.5,Math.min(1.5,pitch-(e.clientY-lastTouch.y)*.004*ancientSensitivity(true)));lastTouch={pointerId:e.pointerId,x:e.clientX,y:e.clientY}};const resetLook=e=>{if(e?.pointerId!==undefined&&lastTouch?.pointerId!==e.pointerId)return;const pointer=lastTouch?.pointerId;lastTouch=null;if(pointer!==undefined&&canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer)};resetCameraTouch=resetLook;canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=resetLook;window.addEventListener('blur',()=>resetLook());window.addEventListener('astrift:movement-mode-changed',()=>resetLook());window.addEventListener('astrift:orientation-blocked',e=>{if(e.detail.blocked)resetLook()});document.addEventListener('visibilitychange',()=>{if(document.hidden)resetLook()});}
setInterval(()=>{if(active&&socket?.readyState===WebSocket.OPEN)send({type:'heartbeat',token:accountSession()?.token,device:accountSession()?.device})},5000);
let pendingActors=null;
const actorFrustum=new THREE.Frustum(),actorProjection=new THREE.Matrix4(),actorBounds=new THREE.Sphere();
const monsterDelta=new THREE.Vector3();
function disposeCombatEffect(effect){
 effect.mesh.removeFromParent();
 effect.mesh.geometry.dispose();
 effect.mesh.material.dispose();
}
function updateCombatEffects(time,dt){
 for(let i=effects.length-1;i>=0;i--){
  const effect=effects[i],remaining=(effect.expires-time)/1000;
  if(remaining<=0){disposeCombatEffect(effect);effects.splice(i,1);continue;}
  if(effect.velocity)effect.mesh.position.addScaledVector(effect.velocity,dt);
  if(effect.kind==='ring'){
   effect.mesh.material.opacity=remaining*.7;
   effect.mesh.scale.multiplyScalar(1+dt*.8);
  }
 }
}
function actorInView(actor){
 const height=actor.mesh.userData.height||2;
 actorBounds.center.copy(actor.mesh.position);actorBounds.center.y+=height*.5+(actor.data?.air??(actor.data?.kind==='brokenwing'?9:0));
 actorBounds.radius=Math.max(3,height*1.4);
 return actorFrustum.intersectsSphere(actorBounds);
}
let startupPainted=false;
let lastTestFlightEvent='',wasSwordFlying=false,swordLiftUntil=0;
const ancientHUD=createHUDEditor('ancient',['#ancientHeader > div','#ancientVitals','#ancientCross','#ancientSkillHud','.ancientQuestTracker','#ancientQuickbar']);
const photoMode=createPhotoMode({camera,scene,renderer,updateScene:()=>world.update?.(Date.now(),camera),allowed:()=>active&&!!communityId(currentMap)&&getCommunityMap(currentMap)?.v2?.photo===true,unlock,clearInput:()=>{keys.clear();fire=false;aim=false}});
function hideGameplayWorldUI(){const time=performance.now();syncGameplayControls();authorityTokensUI.update(false,false);artifactDiscoveryUI?.update(performance.now());if(profile)growthHud.update(profile,null,false);ascensionTracker.update(false,false);sanctumUI.update(false,false);dungeonMechanismUI.update(false,false);blightUI.update(false,false);questUI.update(time,false,false);communityPlay.update(time);chapterFeatures.update(time,false);branchGuide.update(time,false,false);objectUI.update(false,false);supplyUI.update(time,false,true);leisureUI.update(false,false,time);}
function restoreLobbyCamera(){gunGroup.visible=false;camera.position.set(-5,4.2,9);camera.lookAt(-13,3,58);}
function paintLobby(){
 if(!graphicsReady||!lobbyNeedsPaint||lobbyPreparing||mapWarming||mapLoadingWorld||document.hidden||!mapScenes.tribe)return;
 const end=entryTimer('lobby.paint');renderer.setViewport(0,0,innerWidth,innerHeight);renderer.setScissorTest(false);hideGameplayWorldUI();showMap('tribe');restoreLobbyCamera();world.update?.(Date.now(),camera);if(adminHudHidden){const hidden=[gunGroup,...[...monsters.values(),...players.values()].map(a=>a.label)].filter(Boolean),visible=hidden.map(o=>o.visible);hidden.forEach(o=>o.visible=false);try{renderer.render(scene,camera)}finally{hidden.forEach((o,i)=>o.visible=visible[i])}}else renderer.render(scene,camera);lobbyNeedsPaint=false;end();
}
function frame(time,warming=false){if(!warming)requestAnimationFrame(frame);if(window.__ASTRIFT_SCENE_SUSPENDED__)return;if(!active){paintLobby();if(!startupPainted&&!busy&&entryPreparationReady&&!lobbyNeedsPaint){startupPainted=true;window.ancientStartupReady?.();void chooseStartupLanguage().then(()=>{if(!active){renderPanel();identity();quickbar.update();updateAncientHelp()}})}return}if(mapWarming||view==='maps'&&paused)return;artifactActiveVisuals?.update(combatNow());authorityTokensUI.update(active,paused);artifactDiscoveryUI?.update(performance.now());if(photoMode.update(time))return;camera.userData.localName=me?.name;const elapsed=(time-lastFrame)/1000||.016,dt=Math.min(.05,elapsed);lastFrame=time;renderFrameMs=renderFrameMs*.95+Math.min(elapsed,.1)*1000*.05;camera.userData.renderPressure=chromebook||renderFrameMs>(camera.userData.renderPressure?22:28);if(document.hidden&&!warming||document.querySelector('.communityEditor:not([hidden])')||((!active||paused)&&document.documentElement.dataset.ancientSkillPreview==='open'))return;if(pendingActors){const snapshot=pendingActors;pendingActors=null;bossFX.sync(snapshot.monsters,ground);updateActors(snapshot.monsters,snapshot.players);}if(profile)growthHud.update(profile,me,active&&!paused&&me?.hp>0);ascensionTracker.update(active,paused);sanctumUI.update(active,paused);dungeonMechanismUI.update(active&&isDungeonMap(currentMap),paused);blightUI.update(active,paused);questUI.update(time,active&&!dungeonRun?.tower,paused);communityPlay.update(time);if(active&&!paused&&communityId(currentMap)&&me?.hp>0){const carry=communityPlatformCarry(currentMap,{x:camera.position.x,y:camera.position.y-1.7,z:camera.position.z},Date.now()/1000-dt,Date.now()/1000);if(!blocked(camera.position.x+carry.x,camera.position.z+carry.z,.6,camera.position.y-1.7+carry.y)){camera.position.x+=carry.x;camera.position.y+=carry.y;camera.position.z+=carry.z;}}chapterFeatures.update(time,active&&!paused);branchGuide.update(time,active&&!isDungeonMap(currentMap),paused);objectUI.update(active,paused);supplyUI.update(time,active);world.update?.(Date.now(),camera);if(active){if(dungeonRun&&me?.hp<=0){const follow=players.get(spectateName)||[...players.values()].find(p=>p.data.hp>0);if(follow&&follow.data.hp>0){spectateName=follow.data.name;camera.position.lerp(new THREE.Vector3(follow.data.x+Math.sin(follow.data.yaw)*3,follow.data.y+1.4,follow.data.z+Math.cos(follow.data.yaw)*3),1-Math.exp(-dt*8));yaw=follow.data.yaw;pitch=-.1}}skillUI.update(time,!gameplayInputReady()||!!communityRules().disableSkills);skillVisuals.updatePet(petStates,ground,time,dt);skillVisuals.updateFields([me,...[...players.values()].map(p=>p.data)],time);if(activeSkill(me||{},'swordForm')||activeSkill(me||{},'transform')||(me?.skillRuntime?.mode||1)!==1)aim=false;camera.rotation.set(pitch,yaw,0);if(worldReady&&worldConnection.isReady()&&forcedMotion&&me?.hp>0){const p=motionPoint(forcedMotion,Date.now());camera.position.set(p.x,p.y,p.z);if(Date.now()>=forcedMotion.started+forcedMotion.duration){forcedMotion=null;resetMoves();}}if(gameplayInputReady()&&!forcedMotion&&!communityPlay.immobile()){if(moveCorrection.lengthSq()>.000001){const alpha=1-Math.exp(-dt*14),dx=moveCorrection.x*alpha,dy=moveCorrection.y*alpha,dz=moveCorrection.z*alpha;if(!blocked(camera.position.x+dx,camera.position.z+dz)){camera.position.x+=dx;camera.position.z+=dz;camera.position.y=Math.max(ground(camera.position.x,camera.position.z,camera.position.y-1.7)+1.7,camera.position.y+dy);moveCorrection.multiplyScalar(1-alpha)}else moveCorrection.set(0,0,0)}if(me?.testFlight){const front=(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0)-stick.y,side=(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0)+stick.x,len=Math.max(1,Math.hypot(front,side)),speed=8*(keys.has('ShiftLeft')||keys.has('ShiftRight')?2.75:1),vertical=(keys.has('Space')||swordLiftUntil>Date.now()?1:0)-(keys.has('ControlLeft')||keys.has('ControlRight')?1:0),p=communityFlightStep(camera.position,front/len,side/len,vertical,yaw,pitch,speed,dt);camera.position.set(p.x,Math.max(1.7,p.y),p.z);vy=0;}else{const swordFlight=me?.advancement==='blademaster'&&Math.max(me.skillRuntime?.advancedSword?.flightUntil||0,me.skillRuntime?.advancedSword?.formUntil||0)>Date.now();const speed=(swordFlight?12:(keys.has('ShiftLeft')||touchSprint)?9:6)*ancientMovementMultiplier(chapterMovementScale(currentMap,camera.position.x,camera.position.z)*skillSpeedMultiplier(me)*((me.hinderedUntil||0)>Date.now()?.8:1)*(1+(me.gearSpeed||0))*(communityId(currentMap)?me.mapModifiers?.speed??1:1));move.set(-Math.sin(yaw),0,-Math.cos(yaw));right.set(Math.cos(yaw),0,-Math.sin(yaw));const front=(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0)-stick.y,side=(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0)+stick.x;move.multiplyScalar(front*(swordFlight?Math.cos(pitch):1)).addScaledVector(right,side);if(move.lengthSq()>1)move.normalize();const next=slideAncientMove(camera.position,move.x*speed*dt,move.z*speed*dt,blocked,ground);camera.position.set(next.x,next.y,next.z);if(swordFlight)vy=me?.testFlight&&keys.has('ControlLeft')?-8:keys.has('Space')||swordLiftUntil>Date.now()?8:Math.max(-12,Math.min(12,Math.sin(pitch)*front*speed));else{if(wasSwordFlying)vy=Math.min(0,vy);vy-=19*dt;}wasSwordFlying=swordFlight;const floor=(communityId(currentMap)?communityPlayerHeight(currentMap,camera.position.x,camera.position.z,camera.position.y-1.7,.02):ground(camera.position.x,camera.position.z,camera.position.y-1.7))+1.7;camera.position.y=Math.max(floor,camera.position.y+vy*dt);if(communityId(currentMap)&&vy>0){const ceiling=communityCeiling(currentMap,camera.position.x,camera.position.z,camera.position.y-vy*dt);if(camera.position.y>ceiling-.08){camera.position.y=ceiling-.08;vy=0}}if(currentMap==='city'){const ceiling=cityCeiling(camera.position.x,camera.position.z,camera.position.y-1.7);if(camera.position.y>ceiling-.2){camera.position.y=ceiling-.2;vy=Math.min(0,vy)}}if(camera.position.y===floor)vy=0;if(fire||meleeBuffer.pending(performance.now()))shoot()}}
if(time-lastMove>50)sendMove(time);if(camera.fov!==75){camera.fov=Math.abs(camera.fov-75)<.001?75:THREE.MathUtils.lerp(camera.fov,75,Math.min(1,dt*13));camera.updateProjectionMatrix();}kick*=Math.exp(-dt*9);adsBlend=THREE.MathUtils.lerp(adsBlend,aim&&!paused&&me?.hp>0?1:0,Math.min(1,dt*13));gunGroup.position.set(-.32*adsBlend,.08*adsBlend+(1-adsBlend)*Math.sin(time*.004)*.008,kick);const held=models[gunKeys[equipped()?.gun]],skinAds=held?.userData.skinDetail?.group.visible&&visualGun!=='smg'?adsBlend:0;if(held){held.position.y=-.28-adsBlend*.14+skinAds*.055;held.scale.set(1-adsBlend*.1-skinAds*.38,1-adsBlend*.1,1-adsBlend*.1);if(held.userData.skinDetail)held.userData.skinDetail.group.scale.set(1-skinAds*.3,1,1)}opticMount.visible=!aim;const overlay=$('adsOverlay'),overlayClass=aim&&!paused&&me?.hp>0?`active ${visualGun} optic-${visualGun==='hammer'?'redlineDefault':visualGun+'Default'}`:'';if(overlay.className!==overlayClass)overlay.className=overlayClass;if(ANCIENT_FIREARMS_ENABLED&&time-appearanceCheck>1000){appearanceCheck=time;syncAppearance()}if(held)updateSkinPulse(held,time);castGestures.update(profile,me,time,paused||questUI.isOpen()||leisureUI.isActive());skillVisuals.update(me,time,dt,castGestures.weaponSuppressed||!!me?.drinking);const showingJade=jadeVisuals.local(me,me?.name,questUI.isOpen()||leisureUI.isActive()||!!me?.drinking||!!activeSkill(me,'transform'));meleeVisuals.update(profile,me,time,dt,!!activeSkill(me||{},'swordForm')||!!communityRules().disableWeapons||showingJade||questUI.isOpen()||leisureUI.isActive()||castGestures.weaponSuppressed||!!me?.drinking||communityPlay.immobile()||communityPlay.working());gunGroup.visible=!activeSkill(me||{},'swordForm')&&!communityRules().disableWeapons&&!showingJade&&!questUI.isOpen()&&!me?.drinking&&!communityPlay.immobile()&&!communityPlay.working();potionVisuals.update(me,combatNow(),active);skillVisuals.updateMagic(time,elapsed);gunGroup.rotation.x=-kick*1.4;flash.material.opacity*=Math.exp(-dt*40);muzzleLight.intensity*=Math.exp(-dt*40);$('ancientNotice').hidden=true;combatNotices.update(time);$('ancientHit').hidden=time>hitUntil;updateSpreadCrosshair();camera.updateMatrixWorld();actorFrustum.setFromProjectionMatrix(actorProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const a of monsters.values()){if(a.deathAt){const t=Math.min(1,(performance.now()-a.deathAt)/1900),fall=Math.min(1,t/.68),ease=fall*fall*(3-2*fall);a.mesh.visible=t<1;a.mesh.position.copy(a.deathOrigin);a.mesh.position.y-=ease*(a.mesh.userData.height||2)*.10;a.mesh.rotation.x=-ease*Math.PI*.47;a.mesh.rotation.z=Math.sin(fall*Math.PI)*.09;a.mesh.scale.copy(a.deathScale).multiplyScalar(t>.86?Math.max(0,(1-t)/.14):1);continue;}if(!a.mesh.visible)continue;if((a.data.frozenUntil||0)>combatNow()){a.mesh.position.copy(a.target);continue;}const delta=monsterDelta.copy(a.target).sub(a.mesh.position);if(delta.lengthSq()>.002)a.mesh.rotation.y=Math.atan2(-delta.x,-delta.z);const lockedFacing=monsterAttackFacing(a.data);if(Number.isFinite(lockedFacing))a.mesh.rotation.y=lockedFacing+Math.PI;else if(a.data.target===accountSession()?.name.toLowerCase())a.mesh.rotation.y=Math.atan2(a.mesh.position.x-camera.position.x,a.mesh.position.z-camera.position.z);a.mesh.position.lerp(a.target,1-Math.exp(-dt*12));if(actorInView(a)){animateCreature(a.mesh,a.data,time,dt);hitFeedback.pose(a,time)}}for(const a of players.values())if(a.mesh.visible){const dist=a.mesh.position.distanceTo(a.target);a.mesh.position.lerp(a.target,1-Math.exp(-dt*25));a.mesh.rotation.y=a.data.yaw;if(a.form==='swordForm'){a.mesh.position.y+=Math.sin(time*.004)*.001;continue;}if(!actorInView(a))continue;a.mesh.userData.inspectStarted=a.data.skinInspectAt||0;animateCreature(a.mesh,{action:Date.now()-(a.attackAt||0)<400?'attack':dist>.06?'walk':'idle',actionAt:a.attackAt||0,hp:a.data.hp},time,dt);updateAncientRemoteMelee(a.mesh,a.attackAt);updateAncientRemoteCast(a.mesh,a.form?null:a.castGesture);updateAncientRemotePotion(a.mesh,a.data.drinking,combatNow());poseCommunityFurniture(a.mesh,a.data,combatNow())}localCorruptionFog.position.set(camera.position.x,camera.position.y-1.7,camera.position.z);tintCorrupted(localCorruptionFog,!!me?.corrupted&&me.hp>0);jadeVisuals.remote(players);jadeWearVisuals.local(active?profile:null,me);jadeWearVisuals.remote(players);syncGameplayControls();
 }for(const f of world.fires||[])f.scale.y=1.3+Math.sin(time*.014+f.id)*.22;updateCombatEffects(time,dt);bossFX.update(performance.now());bestiaryFX.update();hitFeedback.update(performance.now(),perspective.camera);leisureUI.update(active,paused,time);if(active&&!paused&&elapsed<0.2)tuneRenderResolution(renderFrameMs);if(adminHudHidden){const hidden=[gunGroup,...[...monsters.values(),...players.values()].map(a=>a.label)].filter(Boolean),visible=hidden.map(o=>o.visible);hidden.forEach(o=>o.visible=false);try{renderGameplay(time,dt)}finally{hidden.forEach((o,i)=>o.visible=visible[i])}}else renderGameplay(time,dt);}
window.addEventListener('astrift:account-changed',()=>{lobbyPreparing=false;entryEpoch++;mapLoadEpoch++;mapLoadingWorld='';mapWarming=false;mapLoadingUI.close();leave();busy=false;profile=null;view='lobby';entryPreparation=null;entryPreparationReady=false;void action('profile').then(()=>prepareAncientEntry()).then(()=>{if(entryPreparationReady)window.ancientStartupReady?.()}).catch(()=>{})});
window.addEventListener('astrift:client-outdated',()=>{puzzleUI.close();paused=true;fire=aim=false;keys.clear();stick={x:0,y:0};worldConnection.stop()});
window.addEventListener('astrift:account-reset',()=>{lobbyPreparing=false;entryEpoch++;mapLoadEpoch++;entryPreparation=null;entryPreparationReady=false;mapLoadingWorld='';mapWarming=false;mapLoadingUI.close();puzzleUI.close();leave();busy=false;friendUI.reset();profile=null;view='login';renderPanel()});
$('ancientRounds').parentElement.hidden=true;nav();updateAncientHelp();requestAnimationFrame(frame);
if(!accountSession()){view='login';loginPanel();void prepareAncientEntry().then(()=>{if(!startupPainted)frame(performance.now(),true)}).catch(()=>{})}else{if(ANCIENT_FIREARMS_ENABLED)void loadAppearance();window.ancientStartupStage?.(80,'正在读取角色存档 / Reading character save');void action('profile').then(()=>prepareAncientEntry()).then(()=>{if(!startupPainted)frame(performance.now(),true)}).catch(()=>{});}
import {createDailyShopUI} from './ancient-daily-shop-ui.js?v=20261022-daily-1';
import {createRoughShopUI} from './ancient-rough-shop-ui.js?v=20261022-rough-1';
import {createAncientMarketUI} from './ancient-market-ui.js?v=20261021-skyreach-market-1';
import {createAncientSupplyUI} from './ancient-supply-ui.js?v=20261015-shop-training-1';
const supplyUI=createAncientSupplyUI({getProfile:()=>profile,getPlayer:()=>active?me:null,en,action,openSkills:()=>openMenu('skills')});
import {createAncientQuickbar} from './ancient-quickbar.js?v=20261018-cast-hands-1';
const quickbar=createAncientQuickbar({saveSlots:async(slots,name)=>{
 const session=accountSession();
 if(session?.name.toLowerCase()!==name)throw Error('Account changed');
 const result=await accountApi('ancient/profile',{...session,action:'saveQuickbar',slots});
 if(accountSession()?.name.toLowerCase()===name&&profile&&(profile.quickbarVersion||0)<=result.version){
  profile.quickbar=result.slots;profile.quickbarVersion=result.version;
 }
 return result;
},getProfile:()=>profile,en,account:()=>accountSession()?.name||'',canUse:()=>gameplayInputReady()&&!busy&&!me?.drinking,action,visible:gameplayInputReady});
const communityPlay=createCommunityPlay({scene,onReposition:pose=>{resetMoves();vy=0;forcedMotion=null;if(pose){yaw=pose.yaw;pitch=pose.kind==='bed'?.55:0}},wantsMove:()=>Math.abs(stick.x)+Math.abs(stick.y)>.15,send:d=>socket?.send(JSON.stringify(d)),en,getMap:()=>currentMap,getDefinition:()=>getCommunityMap(currentMap),getPlayer:()=>me,camera,active:()=>active,paused:()=>paused,request:activityRequest,unlock,lock,clear:(...args)=>mapLineClear(...args,currentMap),clearInput:()=>{keys.clear();fire=false;aim=false},notice:text=>combatNotices.push(text,3500)});
const inventoryUI=createAncientInventoryUI({getProfile:()=>profile,getPlayer:()=>active?me:null,getCommunity:()=>communityPlay.bag(),eatMap:async id=>{try{const r=await activityRequest('communityMeal',{id});if(r.bag)communityPlay.handle({type:'communityBag',bag:r.bag});renderPanel()}catch(e){status(e.message)}},inCommunity:()=>active&&!!communityId(currentMap),en,gearUI,supplyUI,quickbar,action,refresh:renderPanel,busy:()=>busy,material,weaponLootName,stonework:stoneworkUI,collections:collectionUI});
const mailUI=createAncientMailUI({en,onBack:()=>{if(active){paused=false;view='pause';renderPanel();lock()}else{view='lobby';renderPanel()}},request:async(action,data={})=>{const before=profile,r=await accountApi('ancient/profile',{...accountSession(),action,...data});return {...r,profile:profile===before?r.profile:undefined}},onProfile:p=>{if(p){profile=p;identity();quickbar.update()}},refresh:renderPanel,isOpen:()=>view==='mail'&&(!active||paused)});
const friendUI=createAncientFriendsUI({en,onUnread:count=>{friendUnread=count;updateAncientFriendUnread($('ancientNav'),count,en())},name:()=>accountSession()?.name||'',active:()=>active,open:openMenu,join:map=>selectMap(map,true),isOpen:()=>['friends','invite'].includes(view)&&(!active||paused),refresh:renderPanel,status,request:(action,data={})=>accountApi('ancient/profile',{...accountSession(),action,...data})});
const dungeonMechanismUI=createDungeonMechanismUI({camera,getRun:()=>isDungeonMap(currentMap)?dungeonRun:null,getPlayer:()=>me,en,send,clear:(...args)=>dungeonControlClear(...args,currentMap)});
let chatWasPaused=false;
const ancientChat=createAncientChat({en,active:()=>active,connected:()=>socket?.readyState===1,send,suspend:()=>{chatWasPaused=paused;paused=true;unlock()},resume:()=>{if(active){paused=chatWasPaused;if(!paused)lock()}}});

import {createAncientPartyUI} from './ancient-party-ui.js?v=20261012-new-player-flow-1';
import {createAncientTradeUI} from './ancient-trade-ui.js?v=20261021-jade-wear-1';
const tradeUI=createAncientTradeUI({en,name:()=>accountSession()?.name||'',getProfile:()=>profile,label:item=>item.type==='collection'?collectionName(item.collectible||profile.collections?.find(i=>i.id===item.id),en()):item.type==='gear'?gearName(item.key||profile.gear?.find(g=>g.id===item.id)?.key||item.id,en())+(gearAffixDescription(item.affixes?item:profile.gear?.find(g=>g.id===item.id)||item,en())?' · '+gearAffixDescription(item.affixes?item:profile.gear?.find(g=>g.id===item.id)||item,en()):''):item.type==='potion'?L(ANCIENT_POTIONS[item.id]?.name||item.id,ANCIENT_POTIONS[item.id]?.en||item.id):material(item.id),request:async(kind,data={})=>{const before=profile,r=await accountApi('ancient/profile',{...accountSession(),action:kind,...data});return {...r,profile:profile===before?r.profile:undefined}},onProfile:p=>{if(p&&!busy){profile=p;identity();quickbar.update()}},open:()=>openMenu('trade'),refresh:renderPanel,isOpen:()=>view==='trade'&&(!active||paused)});
const partyUI=createAncientPartyUI({en,name:()=>accountSession()?.name||'',request:async(kind,data={})=>{const before=profile,r=await accountApi('ancient/profile',{...accountSession(),action:kind,...data});return {...r,profile:profile===before?r.profile:undefined}},onProfile:(p,poll=false)=>{if(p&&!active&&!busy){const changed=JSON.stringify(p)!==JSON.stringify(profile);profile=p;identity();quickbar.update();if(changed&&view==='bag')renderPanel()}},open:()=>openMenu('party'),refresh:renderPanel,isOpen:()=>view==='party'&&(!active||paused)});
const dungeonUI=createDungeonUI({en,name:()=>accountSession()?.name||'',getProfile:()=>profile,request:async(kind,data={})=>{const before=profile,r=await accountApi('ancient/profile',{...accountSession(),action:kind,...data});return {...r,profile:profile===before?r.profile:undefined}},onProfile:p=>{if(p&&!busy){profile=p;identity();quickbar.update()}},refresh:renderPanel,isOpen:()=>['dungeon','hunts'].includes(view)&&(!active||paused),join:selectMap,getMap:()=>active?currentMap:'',isActive:()=>active,exit:()=>exitDungeonToMaps()});
const huntsUI=createHuntsUI({en,name:()=>accountSession()?.name||'',getProfile:()=>profile,request:async(action,data={})=>{const before=profile,r=await accountApi('ancient/profile',{...accountSession(),action,...data});return {...r,profile:profile===before?r.profile:undefined}},onProfile:p=>{profile=p;identity();quickbar.update()},refresh:renderPanel,dungeons:dungeonUI});

window.addEventListener('astrift:ancient-mail-profile',event=>{if(event.detail&&accountSession()){profile=event.detail;identity();quickbar.update()}});

const chapterFeatures=createChapterFeatureUI({scene,camera,getMap:()=>currentMap,en,send,getPlayer:()=>me});

new MutationObserver(syncGameplayControls).observe(document.body,{attributes:true,attributeFilter:['class','open','hidden'],childList:true,subtree:true});
for(const event of ['blur','pagehide','astrift:orientation-blocked'])window.addEventListener(event,()=>{resetGameplayInput();syncGameplayControls()});
document.addEventListener('visibilitychange',()=>{lobbyNeedsPaint=true;resetGameplayInput();syncGameplayControls()});
window.addEventListener('resize',syncGameplayControls,{capture:true});

endEvaluation();

const moduleResource=performance.getEntriesByType('resource').find(r=>/ancient-client\.js/.test(r.name));if(moduleResource)entryTimer('startup.importAndEvaluation',moduleResource.startTime)();

for(const event of ['pointerdown','keydown'])document.addEventListener(event,()=>{if(gameplayInputReady())resumeAncientAudio()},{passive:true,capture:true});

canvas.addEventListener('webglcontextlost',()=>{graphicsReady=false;lobbyNeedsPaint=true;resetGameplayInput();syncGameplayControls()});
canvas.addEventListener('webglcontextrestored',()=>{graphicsReady=true;lobbyNeedsPaint=true;syncGameplayControls()});

if(window.__ASTRIFT_TEST_SERVER__&&mobile){const use=document.createElement('button');use.textContent='✦';use.setAttribute('aria-label','神器主动能力 / Artifact active');Object.assign(use.style,{position:'fixed',right:'80px',bottom:'255px',width:'48px',height:'48px',zIndex:'35',background:'#221638cc',color:'#e1baff',border:'1px solid #b589db',borderRadius:'50%',fontSize:'26px',touchAction:'none'});use.hidden=true;document.body.append(use);use.onpointerdown=e=>{e.preventDefault();if(gameplayInputReady()&&profile?.artifactEquipped){perspective.aim(ray);send({type:'artifactUse',direction:ray.toArray()})}};artifactActiveButton=use;syncGameplayControls();}
