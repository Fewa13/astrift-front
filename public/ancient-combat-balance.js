// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
const FUSION_BASE = { execution: { cut: 4.5, burst: 8, mark: 7, cuts: 5 }, stasis: 5, judgment: 8.5, erosion: { hit: 4, tick: 0.6 }, siphon: 2.5, devour: { hit: 5, mark: 1.5 } };
const LEVEL_PRESSURE = [[0, 1, 1], [5, 1.3, 0.8], [10, 1.8, 0.55], [15, 2.6, 0.35], [20, 4, 0.2], [25, 6, 0.12], [30, 9, 0.06], [40, 16, 0.02], [50, 25, 0.01]];
const MONSTER_GROWTH = [[100, 1, 1], [150, 1.1, 1.2], [200, 1.3, 1.5], [220, 1.5, 1.8], [240, 1.8, 2.2], [260, 2.2, 2.8], [280, 2.8, 3.5], [300, 3.5, 4.5]];
function interpolate(table, value, column) {
  if (!Number.isFinite(value)) value = 0;
  if (value <= table[0][0]) return table[0][column];
  for (let i = 1; i < table.length; i++) {
    const a = table[i - 1], b = table[i];
    if (value === b[0]) return b[column];
    if (value < b[0]) return a[column] + (b[column] - a[column]) * (value - a[0]) / (b[0] - a[0]);
  }
  return table.at(-1)[column];
}
function levelPressure(playerLevel, monsterLevel, enabled = true) {
  const gap = Math.max(0, monsterLevel - playerLevel);
  return { incoming: enabled ? interpolate(LEVEL_PRESSURE, gap, 1) : 1, outgoing: enabled ? interpolate(LEVEL_PRESSURE, gap, 2) : 1 };
}
function monsterGrowth(level) {
  return { health: interpolate(MONSTER_GROWTH, level, 1), damage: interpolate(MONSTER_GROWTH, level, 2) };
}
const DEFENSIVE_JOBS = /* @__PURE__ */ new Set(["warrior", "stonewright", "paladin", "stoneguard", "winterwarden"]);
function reductionCap(job, advancement, temporary = false) {
  return temporary ? 0.9 : DEFENSIVE_JOBS.has(advancement || "") || DEFENSIVE_JOBS.has(job || "") ? 0.8 : 0.7;
}
function cappedIncoming(raw, reduced, cap) {
  return Math.max(raw * (1 - cap), reduced);
}
function pveBalanceText(en = false) {
  return en ? "Higher-level monsters deal more damage and take less damage (same / +10 / +20 / +50 levels: incoming \xD71 / \xD71.8 / \xD74 / \xD725; outgoing \xD71 / \xD70.55 / \xD70.2 / \xD70.01). Permanent reduction caps: 70%, defensive professions 80%, temporary defense 90%. Brief invulnerability and finite shields remain. Fixed-rule trials retain their own balance; community and profession-showcase maps always use the standard level-based combat rules." : "\u9AD8\u7B49\u7EA7\u602A\u7269\u9020\u6210\u66F4\u9AD8\u4F24\u5BB3\u5E76\u627F\u53D7\u66F4\u4F4E\u4F24\u5BB3\uFF08\u540C\u7EA7 / \u8D8A10 / \u8D8A20 / \u8D8A50\u7EA7\uFF1A\u627F\u4F24\xD71 / \xD71.8 / \xD74 / \xD725\uFF1B\u8F93\u51FA\xD71 / \xD70.55 / \xD70.2 / \xD70.01\uFF09\u3002\u5E38\u9A7B\u603B\u51CF\u4F24\u4E0A\u965070%\uFF0C\u9632\u5FA1\u804C\u4E1A80%\uFF0C\u4E34\u65F6\u9632\u5FA190%\uFF1B\u4FDD\u7559\u77ED\u65F6\u65E0\u654C\u4E0E\u6709\u9650\u62A4\u76FE\u3002\u56FA\u5B9A\u673A\u5236\u8BD5\u70BC\u6CBF\u7528\u72EC\u7ACB\u5E73\u8861\uFF0C\u793E\u533A\u53CA\u804C\u4E1A\u5C55\u793A\u5730\u56FE\u7EDF\u4E00\u4F7F\u7528\u6B63\u5E38\u7B49\u7EA7\u5DEE\u6218\u6597\u89C4\u5219\uFF0C\u4E0D\u63D0\u4F9B\u5173\u95ED\u9009\u9879\u3002";
}
export {
  DEFENSIVE_JOBS,
  FUSION_BASE,
  LEVEL_PRESSURE,
  MONSTER_GROWTH,
  cappedIncoming,
  levelPressure,
  monsterGrowth,
  pveBalanceText,
  reductionCap
};
