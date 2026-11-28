// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import { ARTIFACTS } from "./ancient-artifacts.js";
const ARTIFACT_ELEMENTS = ["fire", "water", "wood", "metal", "earth"];
const ARTIFACT_CHALLENGES = {
  elements: [["\u4E94\u5143\u7D20\u5B88\u536B", "Five Element Guardians"], ["\u5143\u7D20\u5171\u9E23\u4EEA\u5F0F", "Rite of Resonance"], ["\u4E94\u884C\u4EA4\u9519", "Elemental Crossfire"], ["\u5143\u7D20\u6E90\u6838", "Primal Element Core"]],
  void: [["\u88C2\u75D5\u8FDE\u62DB", "Fracture Combination"], ["\u88C2\u9699\u8FFD\u730E", "Rift Hunt"], ["\u865A\u7A7A\u4EA4\u950B", "Void Duel"], ["\u65AD\u5203\u5B88\u62A4\u8005", "Guardian of the Broken Blade"]],
  abyss: [["\u6DF1\u6E0A\u6C42\u751F", "Abyssal Survival"], ["\u566C\u9B42\u4EEA\u5F0F", "Soul Feast"], ["\u6FD2\u5371\u53CD\u51FB", "Last Stand"], ["\u6DF1\u6E0A\u541B\u738B", "Sovereign of the Abyss"]],
  hourglass: [["\u65F6\u5E8F\u7ADE\u901F", "Race Against Time"], ["\u56DE\u6EAF\u89E3\u5C40", "Rewind the Sequence"], ["\u9006\u65F6\u8FFD\u730E", "Counterclock Hunt"], ["\u6C38\u6052\u5B88\u65F6\u8005", "Keeper of Eternity"]],
  crown: [["\u4E0D\u673D\u8BD5\u70BC", "Trial of Endurance"], ["\u738B\u51A0\u5B88\u8A93", "Crown Oath"], ["\u6700\u540E\u9632\u7EBF", "Last Defense"], ["\u4E0D\u673D\u5B88\u62A4\u8005", "Immortal Guardian"]],
  divinity: [["\u6536\u96C6\u795E\u683C\u788E\u7247", "Collect Divine Shards"], ["\u7834\u788E\u8BF8\u76F8", "Shattered Aspects"], ["\u8BF8\u795E\u4EA4\u950B", "Clash of Divinities"], ["\u795E\u683C\u91CD\u94F8", "Reforge Divinity"]],
  origin: [["\u8D77\u6E90\u4E4B\u95E8", "Gate of Origin"], ["\u539F\u521D\u8BF8\u76F8", "Primordial Aspects"], ["\u4E07\u8C61\u5F52\u4E00", "Convergence"], ["\u8D77\u6E90\u6700\u7EC8\u5B88\u62A4\u8005", "Final Guardian of Origin"]]
};
const roster = {
  elements: [[["crystal_fire", "crystal_water"], ["crystal_wood", "crystal_metal"], ["crystal_earth"]], [["crystal_earth", "crystal_water"], ["crystal_fire", "crystal_wood"], ["crystal_metal", "crystal_earth"]], [["crystal_fire", "crystal_metal"], ["crystal_water", "crystal_earth"], ["crystal_wood", "rootwarden"]], [["crystal_wood", "crystal_water"], ["crystal_fire", "crystal_metal"], ["crystal_earth", "starbound_heart"]]],
  void: [[["hunter", "hunter"], ["emptyking"], ["starbound_heart"]], [["hunter", "emptyking"], ["sky_sovereign"], ["emptyking"]], [["starbound_heart"], ["emptyking", "hunter"], ["sky_sovereign"]], [["emptyking", "hunter"], ["sky_sovereign", "hunter"], ["starbound_heart"]]],
  abyss: [[["grox", "hunter"], ["blight_lord"], ["furnace_regent"]], [["blight_lord", "hunter"], ["immaculate_judge"], ["blight_lord"]], [["furnace_regent"], ["blight_lord", "hunter"], ["immaculate_judge"]], [["immaculate_judge"], ["furnace_regent"], ["blight_lord"]]],
  hourglass: [[["hunter", "hunter"], ["thunder_warden"], ["hourglass_regent"]], [["hourglass_regent"], ["frost_crowned"], ["thunder_warden"]], [["thunder_warden", "hunter"], ["hourglass_regent"], ["frost_crowned"]], [["frost_crowned"], ["thunder_warden"], ["hourglass_regent"]]],
  crown: [[["chief"], ["frost_crowned"], ["buried_marshal"]], [["buried_marshal", "hunter"], ["frost_crowned"], ["chief", "lord"]], [["frost_crowned", "hunter"], ["buried_marshal"], ["sky_sovereign"]], [["sky_sovereign"], ["frost_crowned"], ["buried_marshal"]]],
  divinity: [[["furnace_regent"], ["buried_marshal", "sky_sovereign"], ["starbound_heart", "hourglass_regent"]], [["hourglass_regent", "hunter"], ["furnace_regent"], ["sky_sovereign", "starbound_heart"]], [["buried_marshal", "furnace_regent"], ["hourglass_regent"], ["starbound_heart", "sky_sovereign"]], [["sky_sovereign", "hourglass_regent"], ["buried_marshal", "furnace_regent"], ["starbound_heart"]]],
  origin: [[["emptyking", "crystal_earth"], ["hourglass_regent", "furnace_regent"], ["starbound_heart"]], [["blight_lord", "crystal_fire"], ["frost_crowned", "sky_sovereign"], ["hourglass_regent"]], [["buried_marshal", "immaculate_judge"], ["emptyking", "thunder_warden"], ["sky_sovereign"]], [["hourglass_regent", "emptyking"], ["furnace_regent", "frost_crowned"], ["starbound_heart", "sky_sovereign"]]]
};
function artifactEncounter(id, stage, phase) {
  return roster[id][stage]?.[phase] || [];
}
function newArtifactEvidence() {
  return { elements: [], skills: [], combos: 0, healed: 0, fragments: 0, kills: 0, damage: 0, deaths: 0 };
}
function artifactObjectives(run) {
  const a = run.artifact, e = a.evidence || newArtifactEvidence(), stage = a.stage, legacy = stage === 0 ? a.legacyCredit || 0 : 0;
  const objective = (zh, en, value, total) => ({ zh, en, value: Math.min(value, total), total });
  const list = a.id === "elements" ? [objective("\u4EE5\u5BF9\u5E94\u5143\u7D20\u51FB\u8D25\u4E94\u884C\u5B88\u536B", "Defeat guardians with matching elemental attunement", e.elements.length, 5)] : a.id === "void" ? [objective("\u5B8C\u6210\u6807\u8BB0\u5F15\u7206\u8FDE\u62DB", "Detonate marked targets", e.combos + legacy, 2 + stage)] : a.id === "abyss" ? [objective("\u901A\u8FC7\u6218\u6597\u6062\u590D\u751F\u547D", "Restore health through combat", e.healed, a.healthGoal || 1)] : a.id === "hourglass" ? [objective("\u9650\u65F6\u5B8C\u6210\u6218\u6597\u9636\u6BB5", "Complete phases before the deadline", run.stage, 2), ...stage > 0 ? [objective("\u6210\u529F\u56DE\u6EAF\u751F\u547D\u6216\u4F4D\u7F6E", "Successfully rewind health or position", a.rewound ? 1 : 0, 1)] : []] : a.id === "crown" ? [objective("\u5B58\u6D3B\u5E76\u5B88\u4F4F\u4E09\u9053\u9632\u7EBF\uFF08\u4EC5\u4E00\u6B21\u4FDD\u547D\uFF09", "Survive three defenses (one safety charge)", e.kills + legacy, 3)] : a.id === "divinity" ? [objective("\u6536\u96C6\u7CBE\u82F1\u795E\u683C\u788E\u7247", "Collect guardian shards", e.fragments + legacy, 5)] : [objective("\u901A\u8FC7\u591A\u9636\u6BB5\u5B88\u62A4\u8005\u6218", "Defeat the multi-phase guardians", e.kills + legacy, 5), objective("\u4F7F\u7528\u56DB\u79CD\u6280\u80FD\u9020\u6210\u6709\u6548\u4F24\u5BB3", "Deal effective damage with four skills", e.skills.length, 4)];
  if (stage === 1) {
    if (a.id === "elements") list.push(objective("\u5728\u71C3\u70E7\u4E0E\u51CF\u901F\u5171\u5B58\u65F6\u547D\u4E2D\u4E0D\u540C\u654C\u4EBA", "Hit distinct burning and slowed enemies", e.reactions?.length || 0, 2));
    else if (a.id === "void") list.push(objective("\u5728\u4E0D\u540C\u76EE\u6807\u4E0A\u5B8C\u6210\u5F15\u7206", "Detonate distinct marked targets", e.comboTargets?.length || 0, 2));
    else if (a.id === "abyss") list.push(objective("\u541E\u566C\u6807\u8BB0\u5B8C\u6210\u51FB\u6740", "Kill by consuming abyss marks", e.consumedKills || 0, 1));
    else if (a.id === "crown") list.push(objective("\u6218\u6597\u4E2D\u5B88\u4F4F\u4E09\u5EA7\u738B\u51A0\u796D\u575B\uFF08\u6BCF\u5EA710\u79D2\uFF09", "Defend each crown altar in combat for 10 seconds", Object.values(e.defenses || {}).filter((v) => v >= 1e4).length, 3));
    else if (a.id === "divinity") list.push(objective("\u4EE5\u4E24\u79CD\u6280\u80FD\u7834\u9664\u795E\u683C\u8BF8\u76F8", "Strike the divine aspects with two skills", e.skills.length, 2));
  }
  if (stage === 2 && a.id === "crown") list.push(objective("\u4E0D\u6D88\u8017\u8BD5\u70BC\u4FDD\u547D\u673A\u4F1A", "Preserve the trial safety charge", a.safetyUsed ? 0 : 1, 1));
  if (stage === 2) list.push(objective("\u65E0\u5012\u5730\u5B8C\u6210\u9AD8\u96BE\u6311\u6218", "Clear the challenge without falling", e.deaths === 0 ? 1 : 0, 1));
  return list;
}
function artifactObjectivesComplete(run) {
  return artifactObjectives(run).every((v) => v.value >= v.total);
}
function recordArtifactHit(run, input) {
  const a = run.artifact;
  if (!a || run.status !== "active" || !(input.actual > 0)) return false;
  const e = a.evidence ??= newArtifactEvidence();
  e.damage += input.actual;
  if (input.id && !["melee", "weapon"].includes(input.id) && !input.id.startsWith("artifact:") && !input.id.startsWith("potion:") && !e.skills.includes(input.id)) e.skills.push(input.id);
  if (input.reacting && !(e.reactions || []).includes(input.target)) (e.reactions ??= []).push(input.target);
  if (input.combo) {
    if (!(e.comboTargets || []).includes(input.target)) (e.comboTargets ??= []).push(input.target);
    const stamps = e.lastCombo ??= {};
    if (input.now - (stamps[input.target] || 0) >= 1e3) {
      e.combos++;
      stamps[input.target] = input.now;
    }
  }
  if (input.killed) {
    e.kills++;
    if (input.consumed) e.consumedKills = (e.consumedKills || 0) + 1;
    if (a.id === "elements" && ["prism", "judgment", "erosion", "siphon"].includes(input.id) && input.kind === "crystal_" + a.attunement && !e.elements.includes(a.attunement || "")) e.elements.push(a.attunement);
    if (a.id === "divinity") e.fragments++;
  }
  return true;
}
function artifactTrialJob(id) {
  return ARTIFACTS[id].job;
}
export {
  ARTIFACT_CHALLENGES,
  ARTIFACT_ELEMENTS,
  artifactEncounter,
  artifactObjectives,
  artifactObjectivesComplete,
  artifactTrialJob,
  newArtifactEvidence,
  recordArtifactHit
};
