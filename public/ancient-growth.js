// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
const ANCIENT_GROWTH = { lateAnchor: 220, levelsPerStep: 20, stepMultiplier: 3, ordinaryHealthPerAttack: 18, normalKillsAt300: 130 };
function ancientLateGrowth(level) {
  return ANCIENT_GROWTH.stepMultiplier ** ((Math.max(ANCIENT_GROWTH.lateAnchor, level) - ANCIENT_GROWTH.lateAnchor) / ANCIENT_GROWTH.levelsPerStep);
}
const LEVEL_KILL_TARGETS = [[30, 30], [50, 40], [100, 60], [150, 80], [180, 90], [200, 100], [220, 110], [240, 115], [260, 120], [280, 125], [300, 130]];
function levelKillTarget(level) {
  const l = Math.max(30, Number.isFinite(level) ? level : 30);
  for (let i = 1; i < LEVEL_KILL_TARGETS.length; i++) {
    const [a, x] = LEVEL_KILL_TARGETS[i - 1], [b, y] = LEVEL_KILL_TARGETS[i];
    if (l <= b) return x + (y - x) * (l - a) / (b - a);
  }
  return LEVEL_KILL_TARGETS.at(-1)[1];
}
export {
  ANCIENT_GROWTH,
  LEVEL_KILL_TARGETS,
  ancientLateGrowth,
  levelKillTarget
};
