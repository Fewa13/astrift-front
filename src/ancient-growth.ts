// Shared late-game scale, calibrated to ordinary professions. Fusion bonuses
// deliberately never enter monster stats or progression requirements.
export const ANCIENT_GROWTH={lateAnchor:220,levelsPerStep:20,stepMultiplier:3,ordinaryHealthPerAttack:18,normalKillsAt300:130} as const;
export function ancientLateGrowth(level:number){return ANCIENT_GROWTH.stepMultiplier**((Math.max(ANCIENT_GROWTH.lateAnchor,level)-ANCIENT_GROWTH.lateAnchor)/ANCIENT_GROWTH.levelsPerStep)}

export const LEVEL_KILL_TARGETS=[[30,30],[50,40],[100,60],[150,80],[180,90],[200,100],[220,110],[240,115],[260,120],[280,125],[300,130]] as const;
export function levelKillTarget(level:number){const l=Math.max(30,Number.isFinite(level)?level:30);for(let i=1;i<LEVEL_KILL_TARGETS.length;i++){const [a,x]=LEVEL_KILL_TARGETS[i-1],[b,y]=LEVEL_KILL_TARGETS[i];if(l<=b)return x+(y-x)*(l-a)/(b-a);}return LEVEL_KILL_TARGETS.at(-1)![1];}
