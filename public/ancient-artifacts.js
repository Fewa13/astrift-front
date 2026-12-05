// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
const ARTIFACTS = {
  elements: { zh: "\u5143\u7D20\u4E4B\u5FC3", en: "Heart of Elements", level: 150, targets: ["crystal_fire", "crystal_water", "crystal_wood", "crystal_metal", "crystal_earth"], job: "elementalist", color: "#ffbf65" },
  void: { zh: "\u865A\u7A7A\u65AD\u5203", en: "Blade of the Void", level: 150, targets: ["emptyking", "starbound_heart", "sky_sovereign"], job: "voidsword", color: "#c086ff" },
  abyss: { zh: "\u6DF1\u6E0A\u4E4B\u5FC3", en: "Abyssal Heart", level: 150, targets: ["blight_lord", "immaculate_judge", "furnace_regent"], job: "abyssal", color: "#ff577c" },
  hourglass: { zh: "\u6C38\u6052\u6C99\u6F0F", en: "Eternal Hourglass", level: 150, targets: ["hourglass_regent", "thunder_warden", "frost_crowned"], job: "chrono", color: "#67e9ed" },
  crown: { zh: "\u4E0D\u673D\u738B\u51A0", en: "Immortal Crown", level: 200, targets: ["buried_marshal", "sky_sovereign", "frost_crowned"], job: "", color: "#ffe491" },
  origin: { zh: "\u8D77\u6E90", en: "The Origin", level: 270, targets: ["hourglass_regent", "starbound_heart", "sky_sovereign"], job: "", color: "#fff7d6" },
  divinity: { zh: "\u7834\u788E\u795E\u683C", en: "Shattered Divinity", level: 240, targets: ["hourglass_regent", "buried_marshal", "sky_sovereign", "starbound_heart", "furnace_regent"], job: "", color: "#f8ace9" }
};
const ARTIFACT_STAGES = [["\u6C89\u7761", "Dormant"], ["\u89C9\u9192", "Awakened"], ["\u8D85\u8D8A", "Transcendent"], ["\u795E\u5316", "Divine"]];
function artifactStage(p) {
  return p.artifactEquipped ? p.artifacts?.[p.artifactEquipped]?.stage || 0 : 0;
}
function recordArtifactVictory(p, kind, share) {
  if (share < 0.35) return;
  for (const [key, spec] of Object.entries(ARTIFACTS)) {
    if (p.level < spec.level || !spec.targets.includes(kind) || !artifactClueFound(p, key)) continue;
    const id = key;
    const record = (p.artifacts ??= {})[id] ??= { stage: 0, marks: {} };
    if (record.stage > 0) continue;
    record.marks[kind] = Math.min(artifactRequirement(record.stage), (record.marks[kind] || 0) + 1);
  }
}
function artifactRequirement(stage) {
  return stage === 0 ? 1 : 0;
}
function originEligible(p) {
  return Object.keys(ARTIFACTS).filter((id) => id !== "origin" && p.artifacts?.[id]?.stage === 4).length >= 2 && Object.values(p.mastery || {}).filter((skill) => skill.level >= ARTIFACT_ROUTES.origin.mastery).length >= 4 && Object.values(p.secrets || {}).filter((value) => value === 2).length >= 3;
}
function completeArtifactTrial(p, id, expectedStage, legacy = false) {
  const spec = Object.hasOwn(ARTIFACTS, id) ? ARTIFACTS[id] : null, record = spec && p.artifacts?.[id];
  if (!spec || !record || record.stage !== expectedStage || !legacy && !canStartArtifactTrial(p, id)) return false;
  record.stage++;
  record.tasks = {};
  record.revision = 2;
  return true;
}
const ARTIFACT_ROUTES = {
  elements: { clue: "forest", mastery: 8, minutes: 12, guardian: "crystal_earth", final: "crystal_fire" },
  void: { clue: "starfall", mastery: 10, minutes: 10, guardian: "emptyking", final: "starbound_heart" },
  abyss: { clue: "blight", mastery: 10, minutes: 12, guardian: "blight_lord", final: "furnace_regent" },
  hourglass: { clue: "dunes", mastery: 12, minutes: 5, guardian: "hourglass_regent", final: "thunder_warden" },
  crown: { clue: "frostcourt", mastery: 12, minutes: 12, guardian: "frost_crowned", final: "buried_marshal" },
  divinity: { clue: "skyreach", mastery: 15, minutes: 9, guardian: "sky_sovereign", final: "starbound_heart" },
  origin: { clue: "sanctum", mastery: 15, minutes: 8, guardian: "hourglass_regent", final: "starbound_heart" }
};
function artifactMasteryRequirement(id, stage) {
  return ARTIFACT_ROUTES[id].mastery + Math.max(0, Math.min(3, stage)) * 3;
}
function artifactClueFound(p, id) {
  if (!Object.hasOwn(ARTIFACTS, id)) return false;
  return !!p.artifacts?.[id]?.stage || !!p.artifacts?.[id]?.clue || (id === "origin" ? p.secrets?.sanctum === 2 && originEligible(p) : p.secrets?.[ARTIFACT_ROUTES[id].clue] === 2);
}
function artifactMastery(p, id) {
  const ids = { elements: ["prism", "judgment", "erosion", "siphon"], void: ["voidslash", "riftassault", "voiddomain", "execution"], abyss: ["abysstouch", "devour", "descent", "avatar"], hourglass: ["temporalrift", "chronoshift", "rewind", "stasis"] };
  return Math.max(0, ...Object.entries(p.mastery || {}).filter(([skill]) => !ids[id] || ids[id].includes(skill)).map(([, v]) => v.level));
}
function canStartArtifactTrial(p, id) {
  if (!Object.hasOwn(ARTIFACTS, id) || !artifactClueFound(p, id)) return false;
  const spec = ARTIFACTS[id], record = p.artifacts?.[id], stage = record?.stage || 0;
  if (p.level < spec.level || stage >= 4) return false;
  if (stage === 0 && record?.legacy?.ready) return true;
  if (stage > 0 && !artifactFragmentsReady(p, id)) return false;
  return (stage > 0 || (record?.trail || 0) >= ARTIFACT_TRACE_COUNT) && artifactMastery(p, id) >= artifactMasteryRequirement(id, stage) && (id !== "origin" || originEligible(p));
}
function migrateArtifacts(p) {
  if (p.artifactRevision === 2) return false;
  const oldLevels = { elements: 150, void: 170, abyss: 170, hourglass: 190, crown: 210, divinity: 240, origin: 270 };
  for (const id of Object.keys(ARTIFACTS)) {
    const old = p.artifacts?.[id], discovered = !!old || p.secrets?.[ARTIFACT_ROUTES[id].clue] === 2 || id !== "origin" && p.level >= oldLevels[id];
    if (!discovered) continue;
    const record = (p.artifacts ??= {})[id] ??= { stage: 0, marks: {} }, marks = { ...record.marks }, trail = record.trail || 0;
    const done = ARTIFACTS[id].targets.filter((kind) => (marks[kind] || 0) >= 1).length;
    const ready = trail >= ARTIFACT_TRACE_COUNT && done === ARTIFACTS[id].targets.length && Math.max(0, ...Object.values(p.mastery || {}).map((v) => v.level)) >= ARTIFACT_ROUTES[id].mastery;
    record.clue = true;
    record.revision = 2;
    record.legacy = { trail, marks, ready, credit: Math.min(1, (Math.min(1, trail) + done) / (1 + ARTIFACTS[id].targets.length)) };
    record.tasks ??= {};
    record.tasks.legacy = done;
    if (ready) record.trail = Math.max(1, record.trail || 0);
  }
  p.artifactRevision = 2;
  return true;
}
const ARTIFACT_COMBAT = {
  survivalCooldown: 18e4,
  crownWeakness: 6e3,
  crownDamageScale: 0.75,
  voidRiftRadius: 6,
  voidRiftTicks: 3,
  voidRiftInterval: 700,
  voidRiftDamage: 0.42,
  chronoAnchorExtension: 2e3,
  chronoEchoMultiplier: 1.3,
  abyssHealingDuration: 5e3,
  abyssHealingMultiplier: 1.12
};
const ARTIFACT_TRACE_COUNT = 1;
const ARTIFACT_CLUES = {
  elements: { story: ["\u4E94\u5EA7\u796D\u575B\u66FE\u5171\u540C\u5B88\u62A4\u68EE\u6797\uFF0C\u6C34\u6676\u5DE8\u4EBA\u5E76\u975E\u81EA\u7136\u4E4B\u5FC3\u7684\u4E3B\u4EBA\u3002", "Five altars once guarded the forest together; their crystal titans do not own nature\u2019s heart."], riddle: ["\u5F53\u4E94\u884C\u7684\u9053\u8DEF\u6C47\u805A\uFF0C\u522B\u53EA\u4EF0\u671B\u5DE8\u4EBA\u7684\u51A0\u9876\uFF1B\u53E4\u6728\u73AF\u62B1\u7684\u7A7A\u9699\u91CC\uFF0C\u4ECD\u6709\u672A\u6563\u7684\u4F59\u606F\u3002", "Where the five paths converge, look beyond the titans\u2019 crowns. A breath of nature lingers in a clearing embraced by old trees."] },
  void: { story: ["\u6C89\u661F\u7684\u7A79\u9876\u5C01\u4F4F\u4E86\u6F6E\u6C34\uFF0C\u5374\u672A\u80FD\u7F1D\u5408\u7A7A\u95F4\u7559\u4E0B\u7684\u4F24\u53E3\u3002", "The sunken domes sealed out the sea, but not the wounds in space."], riddle: ["\u5FAA\u94DC\u5236\u5F15\u64CE\u8D70\u5165\u4F4E\u5904\u7684\u6863\u6848\u56DE\u5ECA\u3002\u4E66\u9875\u5931\u58F0\u4E4B\u540E\uFF0C\u88C2\u75D5\u4ECD\u5728\u56DE\u5E94\u7B2C\u4E09\u6B21\u6572\u51FB\u3002", "Follow the copper engines into the lower archive passage. Beyond the silent pages, a fracture still answers the third knock."] },
  abyss: { story: ["\u4FB5\u8680\u541E\u6CA1\u4E86\u65E7\u65E5\u9053\u8DEF\uFF0C\u5374\u59CB\u7EC8\u672A\u80FD\u8BA9\u6DF1\u5904\u7684\u5FC3\u8DF3\u505C\u606F\u3002", "Corruption swallowed the old roads, but never silenced the heartbeat beneath them."], riddle: ["\u8D8A\u8FC7\u8150\u6839\u4E0E\u65E7\u8425\u5730\uFF0C\u5411\u8680\u5FC3\u9886\u4E3B\u5B88\u671B\u7684\u6DF1\u5904\u5BFB\u627E\u3002\u4E0D\u8981\u8FFD\u9010\u568E\u53EB\uFF0C\u7559\u610F\u7D2B\u8272\u8352\u571F\u4E2D\u5C1A\u672A\u7184\u706D\u7684\u8109\u52A8\u3002", "Beyond corrupted roots and the old camp, seek the depths watched by the Blightheart Lord. Ignore the howls; listen for a pulse in the violet earth."] },
  hourglass: { story: ["\u5411\u5BFC\u628A\u706F\u7559\u7ED9\u8FDF\u5F52\u8005\uFF1B\u6709\u4E9B\u7B49\u5F85\uFF0C\u4ECE\u672A\u88AB\u7802\u949F\u8BA1\u5165\u3002", "The guides left their lamps for late travelers. Some waiting was never counted by the hourglass."], riddle: ["\u5546\u8DEF\u5728\u7EFF\u6D32\u4E4B\u540E\u5F2F\u6298\u3002\u79BB\u5F00\u8FCE\u98CE\u7684\u6C99\u810A\uFF0C\u5728\u65E7\u8DEF\u80CC\u98CE\u7684\u77F3\u5F71\u4E2D\uFF0C\u5BFB\u627E\u4E0D\u80AF\u6D41\u5C3D\u7684\u4E00\u7C92\u6C99\u3002", "Beyond the oasis the caravan road bends. Leave the windward ridge and search the sheltered stone shadows for a grain that will not fall."] },
  crown: { story: ["\u738B\u4EE4\u5DF2\u88C2\uFF0C\u94F8\u5DE5\u7684\u8A93\u8A00\u5374\u4ECD\u7559\u5728\u51B0\u4E0E\u706B\u4E4B\u95F4\u3002", "The royal edict broke; the smiths\u2019 oath remains between ice and fire."], riddle: ["\u8D8A\u8FC7\u51B0\u5821\u7684\u95E8\u5F71\uFF0C\u542C\u65E7\u7194\u7089\u6C89\u9ED8\u7684\u4F59\u97F3\u3002\u738B\u51A0\u4E0D\u5728\u7EDF\u6CBB\u8005\u5934\u4E0A\uFF0C\u800C\u5728\u94F8\u8A93\u4E4B\u5730\u7B49\u5F85\u65E0\u4EBA\u7B7E\u7F72\u7684\u65B0\u547D\u4EE4\u3002", "Beyond the icekeep gate, listen to the silence of the old furnaces. The crown waits at the oathforge for an order no ruler has signed."] },
  divinity: { story: ["\u96F7\u58F0\u66FE\u88AB\u661F\u4EEA\u6536\u8D70\uFF0C\u9668\u843D\u7684\u6743\u80FD\u5374\u4ECD\u7CFB\u5728\u9AD8\u7A7A\u7684\u9057\u6784\u4E0A\u3002", "The astrolabes captured thunder; fallen power still clings to the structures above."], riddle: ["\u6CBF\u7740\u5347\u9AD8\u7684\u5929\u6865\uFF0C\u6765\u5230\u6700\u9AD8\u7684\u89C2\u661F\u53F0\u3002\u65AD\u7D22\u4E0E\u5931\u58F0\u661F\u4EEA\u76F8\u671B\u4E4B\u5904\uFF0C\u7834\u788E\u7684\u5149\u8FD8\u8BB0\u5F97\u795E\u660E\u7684\u91CD\u91CF\u3002", "Follow the rising bridges to the highest observatory. Where broken cables face a silent orrery, fractured light remembers the weight of a god."] },
  origin: { story: ["\u88AB\u62B9\u53BB\u7684\u7F6A\u540D\u7EC8\u6709\u5C3D\u5934\uFF0C\u88AB\u4FDD\u7559\u7684\u540D\u5B57\u5374\u4ECD\u6709\u660E\u5929\u3002", "An erased accusation has an ending; a preserved name still has a tomorrow."], riddle: ["\u5FAA\u5723\u57DF\u7684\u5149\u8D70\u8FC7\u9AD8\u53F0\uFF0C\u76F4\u5230\u6700\u540E\u7684\u5706\u73AF\u3002\u4E0D\u8981\u53EA\u5BFB\u627E\u5BA1\u5224\u7684\u7EC8\u70B9\uFF1B\u5728\u73AF\u5916\u7684\u9759\u9ED8\u91CC\uFF0C\u8D77\u6E90\u7B49\u5F85\u91CD\u65B0\u5F00\u59CB\u3002", "Follow the sanctum\u2019s light across the terraces to the final circle. Beyond the end of judgment, in the quiet outside the ring, Origin waits to begin again."] }
};
function artifactFragmentPlan(id, stage) {
  if (stage < 1 || stage > 3) return [];
  const routes = ["elements", "abyss", "origin", "void", "crown", "divinity", "hourglass"];
  const offset = routes.indexOf(id), count = [0, 3, 5, 7][stage], maps = [0, 3, 4, 5][stage];
  return Array.from({ length: count }, (_, i) => {
    const relic = routes[(offset + i % maps) % routes.length];
    return { key: stage + ":" + i, relic, map: ARTIFACT_ROUTES[relic].clue, second: i >= maps, core: i === count - 1 && stage >= 2 };
  });
}
function artifactFragmentProgress(p, id) {
  const stage = p.artifacts?.[id]?.stage || 0, plan = artifactFragmentPlan(id, stage);
  return { found: plan.filter((v) => p.artifacts?.[id]?.fragments?.[v.key]).length, total: plan.length };
}
function artifactFragmentsReady(p, id) {
  const v = artifactFragmentProgress(p, id);
  return v.total > 0 && v.found === v.total;
}
const ARTIFACT_ACTIVE_COOLDOWNS = { hourglass: 20, elements: 30, void: 25, abyss: 30, crown: 35, divinity: 30, origin: 40 };
export {
  ARTIFACTS,
  ARTIFACT_ACTIVE_COOLDOWNS,
  ARTIFACT_CLUES,
  ARTIFACT_COMBAT,
  ARTIFACT_ROUTES,
  ARTIFACT_STAGES,
  ARTIFACT_TRACE_COUNT,
  artifactClueFound,
  artifactFragmentPlan,
  artifactFragmentProgress,
  artifactFragmentsReady,
  artifactMastery,
  artifactMasteryRequirement,
  artifactRequirement,
  artifactStage,
  canStartArtifactTrial,
  completeArtifactTrial,
  migrateArtifacts,
  recordArtifactVictory
};
