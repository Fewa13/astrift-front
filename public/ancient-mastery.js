// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
const FUSION_DAMAGE_SCALE = 0.765;
const FUSION_DAMAGE_MULTIPLIER = 2.8 * FUSION_DAMAGE_SCALE;
const fusionDamageByJob = { elementalist: 3.2, voidsword: 3.5, abyssal: 3.35, chrono: 3.15 };
function fusionDamageMultiplier(job) {
  return fusionDamageByJob[job || ""] === void 0 ? FUSION_DAMAGE_MULTIPLIER : Math.round(fusionDamageByJob[job || ""] * FUSION_DAMAGE_SCALE * 1e6) / 1e6;
}
const growth = {
  timecurse: 0.04,
  timedominion: 0.035,
  timeflow: 0.025,
  timeresurrection: 0.03,
  spacefracture: 0.045,
  spacefold: 0.035,
  spaceswap: 0.035,
  spacecollapse: 0.03,
  raiseSkeleton: 0.055,
  consumeSoul: 0.04,
  necropolis: 0.04,
  prism: 0.045,
  judgment: 0.035,
  erosion: 0.06,
  siphon: 0.05,
  voidslash: 0.05,
  riftassault: 0.045,
  voiddomain: 0.03,
  execution: 0.032,
  abysstouch: 0.045,
  devour: 0.05,
  descent: 0.037,
  avatar: 0.03,
  temporalrift: 0.045,
  chronoshift: 0.04,
  rewind: 0.025,
  stasis: 0.022
};
const masteryLevel = (p, id) => p.mastery?.[id]?.level || 1;
const skeletonLimit = (level) => level ** 2 + 2;
const skeletonAttackEfficiency = (slots) => slots <= 48 ? 1 : (slots <= 96 ? 48 + (slots - 48) * 0.5 : 72 + 48 * Math.log(slots / 96)) / slots;
function skeletonFormation(index) {
  const angle = index * 2.399963229728653;
  const radius = 0.62 * Math.sqrt(index);
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
}
const skeletonSlots = (pet) => pet.merged ?? pet.count ?? 1;
function releasableSkeletons(p, state, now = Date.now()) {
  if (!state) return 0;
  const active = state.legion.reduce((total, pet) => total + (pet.until > now && pet.hp !== 0 ? skeletonSlots(pet) : 0), 0);
  const reserve = (state.reserveCount || 0) + state.reserve.length;
  return Math.max(0, Math.min(reserve, skeletonLimit(masteryLevel(p, "raiseSkeleton")) - active));
}
const masteryExponent = { prism: 1.6, voidslash: 1.5, abysstouch: 1.4, temporalrift: 1.5, raiseSkeleton: 1.8 };
const masteryCost = (id, level) => Math.ceil((25 + 12 * Math.pow(level, masteryExponent[id] ?? 2)) * (1 + (growth[id] || 0) * 4));
const contributionMasterySkills = ["prism", "voidslash", "abysstouch", "temporalrift"];
function recordMasteryDamage(target, owner, id, actual) {
  if (!id || !contributionMasterySkills.includes(id) || !Number.isFinite(actual) || actual <= 0) return;
  const damage = target.masteryDamage ??= {};
  if (!Object.hasOwn(damage, owner)) Object.defineProperty(damage, owner, { value: {}, enumerable: true, writable: true, configurable: true });
  const skills = damage[owner];
  skills[id] = (skills[id] || 0) + actual;
}
function contributedMastery(target, owner) {
  return target.masteryDamage && Object.hasOwn(target.masteryDamage, owner) ? contributionMasterySkills.filter((id) => (target.masteryDamage?.[owner]?.[id] || 0) >= target.maxHp * 0.2) : [];
}
const masteryPower = (p, id) => 1 + (growth[id] || 0) * Math.min(99, masteryLevel(p, id) - 1);
function masteryReward(player, monster, boss, elite) {
  const difference = monster - player;
  if (difference < -Math.max(8, Math.ceil(player * 0.15))) return 0;
  const points = difference < -3 ? 1 : difference <= 3 ? 4 : Math.min(10, 5 + Math.floor(difference / 4));
  return points * (boss ? 8 : elite ? 3 : 1);
}
function awardMastery(p, id, points) {
  if (!growth[id] || points <= 0) return false;
  const record = (p.mastery ??= {})[id] ??= { level: 1, points: 0 };
  const before = record.level;
  record.points += points;
  while (record.level < 100 && record.points >= masteryCost(id, record.level)) {
    record.points -= masteryCost(id, record.level++);
  }
  if (record.level >= 100) record.points = 0;
  return record.level > before;
}
export {
  FUSION_DAMAGE_MULTIPLIER,
  FUSION_DAMAGE_SCALE,
  awardMastery,
  contributedMastery,
  contributionMasterySkills,
  fusionDamageMultiplier,
  masteryCost,
  masteryExponent,
  masteryLevel,
  masteryPower,
  masteryReward,
  recordMasteryDamage,
  releasableSkeletons,
  skeletonAttackEfficiency,
  skeletonFormation,
  skeletonLimit,
  skeletonSlots
};
