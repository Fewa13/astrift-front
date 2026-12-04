// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
export const DEFAULT_SKIN='wanderer';
export const SKIN_RARITIES=[['普通','Common'],['稀有','Rare'],['史诗','Epic'],['传说','Legendary'],['神话','Mythic'],['超圣','Transcendent'],['天穹','Celestial']];
export const SKIN_COLORS=['#c3c9c4','#5bb8df','#ac75ec','#ffca5b','#ee6b99','#e7f9ff','#80dfff'];

const designs=[
 ['wanderer','行旅者','Wanderer',0,0x615547,0xc4a479,0x45484a,'plain'],
 ['reed','苇原斥候','Reed Scout',1,0x405747,0x9b885b,0x353b30,'hood'],
 ['caravan','赤砂商旅','Red Dune Caravaner',1,0x864d35,0xe0aa62,0x48393d,'scarf'],
 ['shore','潮岸守卫','Tidewatch Guard',1,0x355872,0x84b3be,0x313a4b,'guard'],
 ['briar','荆冠猎手','Briar Hunter',2,0x3e584b,0xb1c783,0x333746,'thorn'],
 ['smoke','烟灰剑客','Ash Duelist',2,0x51405c,0xd8a1af,0x282537,'coat'],
 ['kiln','炉心工匠','Kiln Smith',2,0x563c39,0xe88b48,0x313337,'smith'],
 ['sun','日轮骑士','Sunwheel Knight',3,0x855943,0xeec266,0x46303c,'sun'],
 ['glacier','冰川行者','Glacier Walker',3,0x416682,0xb4e9f5,0x333f64,'crystal'],
 ['jackal','金面胡狼','Gilded Jackal',3,0x443d50,0xdab76f,0x2a2733,'jackal'],
 ['moon','月蚀行者','Eclipse Walker',4,0x332650,0xc4a4ef,0x201c34,'moon'],
 ['phoenix','朱焰神使','Vermilion Herald',4,0x8c3a42,0xf4a152,0x49263b,'feather'],
 ['sea','深海君王','Abyssal Regent',4,0x264c57,0x71d4c6,0x263342,'crown'],
 ['star','星门守望者','Stargate Sentinel',5,0x333553,0xa9e9ff,0x20233f,'orbit'],
 ['ivory','白曜裁决者','Ivory Arbiter',5,0xb0a68e,0xffdfa5,0x4a4154,'ivory'],
 ['void','虚空织者','Void Weaver',5,0x392a50,0xe1a6fc,0x241c35,'void'],
] as const;

export const ORDINARY_ANCIENT_SKINS=designs.map(([id,zh,en,rarity,cloth,accent,boots,style])=>({id,zh,en,rarity,cloth,accent,boots,style}));
export const PREMIUM_ANCIENT_SKINS=[
 {id:'celestial-astral-sovereign',zh:'星穹执政官',en:'Astral Sovereign',rarity:6,cloth:0x10233e,accent:0x85eeff,boots:0x26394a,style:'orbit',profession:'spacelord'},
 {id:'celestial-eternal-regent',zh:'永序执政官',en:'Eternal Regent',rarity:6,cloth:0x252131,accent:0xffdb8a,boots:0x26394a,style:'orbit',profession:'timelord'},
 {id:'celestial-azure-dragonblade',zh:'苍龙御刃',en:'Azure Dragonblade',rarity:6,cloth:0x12395c,accent:0x48cfff,boots:0x26394a,style:'orbit',profession:'swordsman'},
];
export const ANCIENT_SKINS=[...ORDINARY_ANCIENT_SKINS,...PREMIUM_ANCIENT_SKINS];
export function ancientSkinInspectionDuration(id?:string){return id==='celestial-azure-dragonblade'?14000:9000;}
export function ancientSkinProfession(id:string){return PREMIUM_ANCIENT_SKINS.find(s=>s.id===id)?.profession;}
export function grantRequestedAncientSkins(profile:{ancientSkins?:string[]},name:string){const ids=name==='dragonheart'?['celestial-eternal-regent']:name==='龙情问悦'?['celestial-astral-sovereign','celestial-azure-dragonblade']:[];let changed=false;for(const id of ids)if(!profile.ancientSkins?.includes(id)){(profile.ancientSkins??=[]).push(id);changed=true;}return changed;}
type SkinProfile={profession?:string;ancientSkin?:string;ancientSkinByJob?:Record<string,string>;ancientSkins?:string[];ancientSkinFragments?:Record<string,number>};
export function ownedAncientSkins(profile:SkinProfile):string[]{
 const unlocked=new Set([DEFAULT_SKIN,...(profile.ancientSkins||[])]);
 return ANCIENT_SKINS.filter(skin=>unlocked.has(skin.id)).map(skin=>skin.id);
}
export function equippedAncientSkin(profile:SkinProfile){
 const id=profile.ancientSkinByJob?.[profile.profession||'adventurer']||profile.ancientSkin;
 return id&&ownedAncientSkins(profile).includes(id)&&(!ancientSkinProfession(id)||ancientSkinProfession(id)===profile.profession)?id:DEFAULT_SKIN;
}

export const SKIN_DRAW_COST=150;
export const SKIN_DRAW_COUNT=10;
export const SKIN_DRAW_WEIGHTS=[0,50,24,14,8,4];
export function skinFragmentCost(rarity:number){
 return rarity>0?(rarity+1)**2*10:0;
}
export function drawAncientSkinFragments(profile:SkinProfile&{coins:number},random=Math.random){
 const owned=new Set(ownedAncientSkins(profile));
 const pool=ORDINARY_ANCIENT_SKINS.filter(skin=>!owned.has(skin.id));
 if(!pool.length)return {error:'所有皮肤已解锁 / All skins unlocked'};
 if(profile.coins<SKIN_DRAW_COST)return {error:'远古金币不足 / Not enough Ancient Gold'};
 const total=pool.reduce((sum,skin)=>sum+SKIN_DRAW_WEIGHTS[skin.rarity],0);
 const fragments:Record<string,number>={};
 for(let i=0;i<SKIN_DRAW_COUNT;i++){
  let roll=random()*total;
  const skin=pool.find(skin=>(roll-=SKIN_DRAW_WEIGHTS[skin.rarity])<0)??pool[pool.length-1];
  fragments[skin.id]=(fragments[skin.id]||0)+1;
 }
 const balances=profile.ancientSkinFragments??={};
 for(const [id,count] of Object.entries(fragments))balances[id]=(balances[id]||0)+count;
 profile.coins-=SKIN_DRAW_COST;
 return {fragments};
}
export function unlockAncientSkin(profile:SkinProfile,id:string){
 const skin=ORDINARY_ANCIENT_SKINS.find(skin=>skin.id===id);
 if(!skin||ownedAncientSkins(profile).includes(id))return '皮肤已解锁或不存在 / Skin already unlocked or unavailable';
 const cost=skinFragmentCost(skin.rarity);
 if(!profile.ancientSkinFragments||(profile.ancientSkinFragments[id]||0)<cost)return '皮肤碎片不足 / Not enough skin fragments';
 profile.ancientSkinFragments[id]-=cost;
 (profile.ancientSkins??=[]).push(id);
 return null;
}

export const SKIN_PROFESSIONS={
 timelord:{zh:'时间之主',en:'Lord of Time',cloth:0x163f49,accent:0xf4d183},
 spacelord:{zh:'空间之主',en:'Lord of Space',cloth:0x242345,accent:0xc4a7ff},
 elementalist:{zh:'元素战士',en:'Elemental Warrior',cloth:0x243c49,accent:0xffcd68},
 voidsword:{zh:'虚空剑圣',en:'Void Swordmaster',cloth:0x221634,accent:0xb095fa},
 abyssal:{zh:'深渊领主',en:'Abyssal Overlord',cloth:0x30121b,accent:0xe24a7f},
 chrono:{zh:'时空行者',en:'Chrono Walker',cloth:0x13373d,accent:0x79f5e0},

 fire:{zh:'火焰法师',en:'Fire Mage',cloth:0x542218,accent:0xff9b48},
 warrior:{zh:'战士',en:'Warrior',cloth:0x77463b,accent:0xdfa773},
 summoner:{zh:'召唤师',en:'Summoner',cloth:0x45715e,accent:0x9ee2a3},
 ice:{zh:'冰雪法师',en:'Frost Mage',cloth:0x447391,accent:0xb8efff},
 lightning:{zh:'雷电法师',en:'Lightning Mage',cloth:0x493e83,accent:0xffdf78},
 curse:{zh:'诅咒法师',en:'Curse Mage',cloth:0x563456,accent:0xef90c8},
 swordsman:{zh:'剑术师',en:'Swordmaster',cloth:0x36675a,accent:0xa5ead0},
 shadowblade:{zh:'影刃行者',en:'Shadowblade',cloth:0x373948,accent:0xab9fe0},
 stonewright:{zh:'岩铸师',en:'Stonewright',cloth:0x795b3a,accent:0xffc183},
};
export function ancientProfessionSkins(profession?:string){
 const job=profession&&Object.hasOwn(SKIN_PROFESSIONS,profession)?profession as keyof typeof SKIN_PROFESSIONS:undefined;
 const theme=job&&SKIN_PROFESSIONS[job];
 if(!theme)return ORDINARY_ANCIENT_SKINS.map(skin=>({...skin,profession:'adventurer'}));
 return [...ORDINARY_ANCIENT_SKINS.map(skin=>({...skin,profession:job,
  zh:theme.zh+' · '+(skin.rarity?skin.zh:'学徒服'),
  en:theme.en+' · '+(skin.rarity?skin.en:'Apprentice'),
  cloth:theme.cloth,accent:skin.rarity>=2?skin.accent:theme.accent,
 })),...PREMIUM_ANCIENT_SKINS.filter(skin=>skin.profession===job)];
}
