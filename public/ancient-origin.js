// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import { chapterPoint, chapterSafe } from "./ancient-geography.js";
const ORIGIN_AREAS = [["\u5F03\u8A93\u6E2F", "Harbor of Forsaken Oaths", 340, 349], ["\u94F8\u6743\u7194\u5EAD", "Court of the First Forge", 350, 359], ["\u4E07\u5668\u56DE\u5ECA", "Hall of Unclaimed Relics", 360, 369], ["\u521D\u8A93\u4E4B\u5FC3", "Heart of the First Covenant", 370, 380]];
const ORIGIN_SPAWNS = Array.from({ length: 24 }, (_, i) => {
  const region = Math.floor(i / 6), slot = i % 6, p = chapterPoint("origin", [-18, 0, 18][slot % 3], [50, 190, 330, 480][region] + Math.floor(slot / 3) * 23);
  return { kind: ["oath_drudge", "forge_bound", "relic_keeper", "covenant_guard"][region], level: 340 + region * 10 + Math.floor(slot * 10 / 6), region, ...chapterSafe("origin", p.x, p.z, 2) };
});
const ORIGIN_BOSSES = [{ kind: "first_artificer", level: 360, region: 1, ...chapterPoint("origin", 0, 260) }, { kind: "covenant_heart", level: 380, region: 3, ...chapterPoint("origin", 0, 555) }];
export {
  ORIGIN_AREAS,
  ORIGIN_BOSSES,
  ORIGIN_SPAWNS
};
