// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import { chapterPoint, chapterSafe, chapterHeight, chapterBlocked, chapterClear, chapterPath } from "./ancient-geography.js";
import { ancientBaseAttack, ancientBaseHealth } from "./ancient-gear.js";
import { ancientMobHealth, ancientMobDamageScale } from "./ancient-mob-stats.js";
const TERMINUS_LEVEL = 300;
const TERMINUS_KINDS = {
  oath_drudge: { name: "\u8D1F\u8A93\u52B3\u5F79", en: "Oathbound Drudge", size: 1.5, range: 3.2, speed: 3.5, boss: false },
  forge_bound: { name: "\u7F1A\u7089\u94F8\u536B", en: "Furnacebound Guardian", size: 1.9, range: 4, speed: 3, boss: false },
  relic_keeper: { name: "\u9057\u5668\u770B\u5B88", en: "Relic Keeper", size: 1.5, range: 23, speed: 3.1, boss: false },
  covenant_guard: { name: "\u521D\u8A93\u6267\u536B", en: "Covenant Warden", size: 2, range: 4.8, speed: 3.3, boss: false },
  first_artificer: { name: "\u521D\u4EE3\u94F8\u6743\u8005", en: "The First Artificer", size: 3.6, range: 9, speed: 3.4, boss: true },
  covenant_heart: { name: "\u521D\u8A93\u4E4B\u5FC3", en: "Heart of the First Covenant", size: 4.5, range: 19, speed: 3, boss: true },
  runic_sentinel: { name: "\u7891\u6587\u5B88\u536B", en: "Runic Sentinel", size: 1.65, range: 3.2, speed: 3.3, boss: false },
  history_echo: { name: "\u5386\u53F2\u6B8B\u5F71", en: "Echo of History", size: 1.35, range: 4, speed: 4.2, boss: false },
  memory_weaver: { name: "\u8BB0\u5FC6\u7F16\u7EC7\u8005", en: "Memory Weaver", size: 1.5, range: 23, speed: 3.1, boss: false },
  terminus_warden: { name: "\u7EC8\u754C\u6267\u536B", en: "Terminus Warden", size: 2.1, range: 4.8, speed: 2.7, boss: false },
  memory_severer: { name: "\u65AD\u5FC6\u8005", en: "The Memory Severer", size: 3.5, range: 9, speed: 3.3, boss: true },
  first_witness: { name: "\u6700\u521D\u89C1\u8BC1\u8005", en: "The First Witness", size: 4.6, range: 19, speed: 3.1, boss: true }
};
const TERMINUS_AREAS = [["\u65E0\u540D\u7891\u539F", "Nameless Memorial", 300, 309, 65], ["\u6B8B\u5FC6\u6218\u573A", "Battlefield of Echoes", 310, 319, 200], ["\u539F\u521D\u6863\u6848\u5E93", "Primordial Archive", 320, 329, 345], ["\u7EC8\u754C\u4E4B\u5EA7", "Throne of Eternity", 330, 340, 530]];
const terminusHeight = (x, z) => chapterHeight("terminus", x, z);
const terminusBlocked = (x, z, r = 0.6, feet = terminusHeight(x, z)) => chapterBlocked("terminus", x, z, r, feet);
const terminusLineClear = (ax, ay, az, bx, by, bz) => chapterClear("terminus", ax, ay, az, bx, by, bz);
const terminusPath = (ax, az, bx, bz) => chapterPath("terminus", ax, az, bx, bz);
function terminusMonsterHP(kind, level) {
  const d = TERMINUS_KINDS[kind];
  if (!d) return 0;
  const factor = kind === "terminus_warden" ? 1.35 : kind === "memory_weaver" ? 0.9 : 1, base = ancientMobHealth(level, ancientBaseAttack(level) * 12 * factor) * 0.75;
  return Math.round(base * (kind === "memory_severer" ? 7 : kind === "first_witness" || kind === "covenant_heart" ? 10 : d.boss ? 7 : 1));
}
function terminusMonsterDamage(kind, level) {
  const d = TERMINUS_KINDS[kind];
  return d ? Math.round(ancientBaseHealth(level) * (d.boss ? kind === "first_witness" ? 0.18 : 0.16 : kind === "terminus_warden" ? 0.065 : kind === "memory_weaver" ? 0.045 : 0.05) * (d.boss ? 1 : ancientMobDamageScale(level))) : 0;
}
const TERMINUS_SPAWNS = Array.from({ length: 24 }, (_, i) => {
  const region = Math.floor(i / 6), slot = i % 6, kind = ["runic_sentinel", "history_echo", "memory_weaver", "terminus_warden"][region], p = chapterPoint("terminus", [-24, -9, 9, 24][slot % 4], [45, 180, 320, 485][region] + Math.floor(slot / 4) * 22);
  return { kind, level: 300 + region * 10 + Math.floor(slot * 10 / 6), ...chapterSafe("terminus", p.x, p.z, 2.1), region };
});
const TERMINUS_BOSSES = [{ kind: "memory_severer", level: 320, ...chapterPoint("terminus", 0, 380), region: 2 }, { kind: "first_witness", level: 340, ...chapterPoint("terminus", 0, 550), region: 3 }];
const TERMINUS_RECORDS = ["founding", "war", "archive"];
const TERMINUS_SKILLS = {
  archiveRay: ["\u5C01\u5B58\u5C04\u7EBF", "Archival Ray", "\u8EB2\u5F00\u5DF2\u9501\u5B9A\u7684\u76F4\u7EBF\u5C04\u7EBF\u3002", "Step out of the locked straight ray."],
  severingSweep: ["\u65AD\u5FC6\u6A2A\u626B", "Severing Sweep", "\u79BB\u5F00\u65AD\u5203\u6B63\u9762\u7684\u6247\u5F62\u8303\u56F4\u3002", "Move out of the blade\u2019s frontal sector."],
  brokenRecord: ["\u4EA4\u9519\u65AD\u5C42", "Broken Record", "\u4E24\u9053\u65AD\u5C42\u4E4B\u95F4\u7559\u6709\u7A7A\u9699\uFF0C\u5207\u52FF\u6CBF\u7EBF\u9003\u8DD1\u3002", "Use the gap between the two fault lines; do not run along them."],
  firstSun: ["\u6700\u521D\u65E5\u8F6E", "The First Sun", "\u65E5\u8F6E\u9501\u5B9A\u65B9\u5411\u540E\u6A2A\u5411\u8EB2\u907F\u3002", "Dodge sideways after the sunray locks its direction."],
  witnessSeal: ["\u89C1\u8BC1\u5C01\u5370", "Witness Seal", "\u79BB\u5F00\u811A\u4E0B\u7684\u5C01\u5B58\u5706\u73AF\u3002", "Leave the seal beneath your feet."],
  sealedHorizon: ["\u5C01\u5B58\u5730\u5E73\u7EBF", "Sealed Horizon", "\u8FDB\u5165\u5185\u5708\u6216\u9000\u5230\u5916\u7F18\u4EE5\u5916\u3002", "Enter the inner circle or move beyond the outer edge."],
  memoryCollapse: ["\u8BB0\u5FC6\u574D\u7F29", "Memory Collapse", "\u907F\u5F00\u4E24\u5904\u9501\u5B9A\u843D\u70B9\u3002", "Avoid the two locked impact sites."],
  lastTestimony: ["\u6700\u540E\u7684\u8BC1\u8BCD", "Last Testimony", "\u4E09\u9053\u6247\u533A\u4E4B\u95F4\u4ECD\u6709\u5B89\u5168\u901A\u9053\u3002", "Safe lanes remain between the three sectors."],
  unwrittenDawn: ["\u672A\u5199\u7684\u9ECE\u660E", "Unwritten Dawn", "\u540C\u65F6\u907F\u5F00\u811A\u4E0B\u5706\u533A\u4E0E\u6A2A\u5411\u5C04\u7EBF\u3002", "Avoid both the ground circle and the crosswise ray."]
};
function terminusCanEnter(p) {
  return p.level >= 300 && p.terminus?.unlocked === true;
}
export {
  TERMINUS_AREAS,
  TERMINUS_BOSSES,
  TERMINUS_KINDS,
  TERMINUS_LEVEL,
  TERMINUS_RECORDS,
  TERMINUS_SKILLS,
  TERMINUS_SPAWNS,
  terminusBlocked,
  terminusCanEnter,
  terminusHeight,
  terminusLineClear,
  terminusMonsterDamage,
  terminusMonsterHP,
  terminusPath
};
