// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import { mapChapterNPCs } from "./ancient-geography.js";
const ORIGIN_NPCS = mapChapterNPCs({
  originAsur: { name: "\u963F\u82CF\u5C14", en: "Asur", map: "origin", x: -9, z: 18, role: ["\u8FFD\u7D22\u7B2C\u4E00\u4EFD\u8A93\u7EA6", "Seek the First Covenant"] },
  harborseal: { name: "\u5F03\u8A93\u8005\u7684\u822A\u7C3F", en: "Logbook of the Forsaken", map: "origin", x: 12, z: 110, role: ["\u8C03\u67E5\u822A\u7C3F", "Read the logbook"] },
  forgemaster: { name: "\u7194\u5EAD\u5B88\u5320\xB7\u8D6B\u5F25", en: "Hemi, Keeper of the Forge", map: "origin", x: -12, z: 168, role: ["\u6700\u540E\u7684\u5B88\u5320", "The Last Artificer"] },
  forgeseal: { name: "\u521D\u4EE3\u94F8\u6743\u53F0", en: "The First Authority Anvil", map: "origin", x: 12, z: 285, role: ["\u8BFB\u53D6\u94F8\u9020\u8BB0\u5F55", "Read the forge record"] },
  relicseal: { name: "\u65E0\u4E3B\u8005\u540D\u518C", en: "Register of the Unclaimed", map: "origin", x: -14, z: 382, role: ["\u8C03\u67E5\u9057\u7269\u540D\u518C", "Read the relic register"] },
  covenantseal: { name: "\u521D\u8A93\u5951\u7EA6", en: "The First Covenant", map: "origin", x: 13, z: 585, role: ["\u89C1\u8BC1\u8A93\u7EA6", "Witness the covenant"] }
});
const talk = (id, npc, title, dialogue) => ({ id: "origin-" + id, map: "origin", kind: "talk", npc, title, goal: ["\u8C03\u67E5\u6216\u4EA4\u8C08", "Investigate or talk"], dialogue, reward: { xpFraction: 0.025, coins: 500 } });
const kill = (id, kind, count, region, title) => ({ id: "origin-" + id, map: "origin", kind: "kill", kinds: [kind], count, region, title, goal: [`\u51FB\u8D25${count}\u4E2A${title[0]}`, `Defeat ${count} ${title[1]}`], reward: { xpFraction: 0.04, coins: 800 } });
const level = (n) => ({ id: "origin-level" + n, kind: "level", level: n, title: ["\u627F\u53D7\u8A93\u7EA6\u7684\u91CD\u91CF", "Bear the Covenant"], goal: [`\u8FBE\u5230${n}\u7EA7`, `Reach level ${n}`] });
const ORIGIN_QUESTS = [
  level(340),
  { id: "origin-enter", kind: "enter", map: "origin", title: ["\u521D\u8A93\u9057\u5EAD", "Court of the First Covenant"], goal: ["\u8FDB\u5165\u521D\u8A93\u9057\u5EAD", "Enter the Court of the First Covenant"] },
  talk("arrival", "originAsur", ["\u4E0D\u662F\u795E\u8D50", "No Gift of the Gods"], ["\u7891\u6797\u6B8B\u9875\u6307\u5411\u8FD9\u5EA7\u5DE5\u574A\u3002\u5148\u770B\u6E2F\u53E3\uFF1A\u8FD9\u91CC\u8FD0\u8D70\u7684\u4E0D\u662F\u6210\u54C1\u795E\u5668\uFF0C\u800C\u662F\u64A4\u79BB\u7684\u4EBA\u3002\u529B\u91CF\u7684\u8D77\u6E90\uFF0C\u4E5F\u8BB8\u85CF\u5728\u4ED6\u4EEC\u4E3A\u4F55\u5FC5\u987B\u79BB\u5F00\u3002", "The missing pages lead to this workshop. The harbor shipped out people, not finished relics. Why they fled may explain where the power began."]),
  kill("harbor", "oath_drudge", 12, 0, ["\u8D1F\u8A93\u52B3\u5F79", "Oathbound Drudges"]),
  talk("log", "harborseal", ["\u6700\u540E\u4E00\u8258\u8239", "The Last Ship"], ["\u822A\u7C3F\u6700\u540E\u4E00\u9875\u6CA1\u6709\u8D27\u7269\u6E05\u5355\uFF0C\u53EA\u6709\u732E\u51FA\u8BB0\u5FC6\u8005\u7684\u540D\u5B57\u3002\u8239\u79BB\u6E2F\u540E\uFF0C\u5DE5\u574A\u518D\u4E5F\u6CA1\u6709\u54CD\u8D77\u4E0B\u5DE5\u7684\u949F\u3002", "The last page lists no cargo, only those who surrendered their memories. After that ship departed, the workshop bell never marked another shift."]),
  level(350),
  talk("forge", "forgemaster", ["\u4EE3\u4EF7\u5982\u4F55\u94F8\u6210", "How a Price Is Forged"], ["\u795E\u5668\u4FDD\u5B58\u529B\u91CF\uFF0C\u6743\u67C4\u7EA6\u675F\u529B\u91CF\u3002\u6700\u521D\u7684\u94F8\u9020\u8005\u7528\u81EA\u5DF1\u7684\u8BB0\u5FC6\u4F5C\u4E3A\u8FB9\u754C\uFF0C\u4F7F\u529B\u91CF\u4E0D\u518D\u65E0\u9650\u541E\u566C\u4E16\u754C\u3002\u7194\u5EAD\u5B88\u536B\u4ECD\u5C06\u4E00\u5207\u6765\u8005\u89C6\u4F5C\u593A\u6743\u8005\u3002", "Relics preserve power; authorities constrain it. The first artificers gave their memories to form boundaries, so power could no longer consume the world without limit. The guards still mistake every visitor for a usurper."]),
  kill("bound", "forge_bound", 12, 1, ["\u7F1A\u7089\u94F8\u536B", "Furnacebound Guardians"]),
  kill("artificer", "first_artificer", 1, 1, ["\u521D\u4EE3\u94F8\u6743\u8005", "The First Artificer"]),
  talk("anvil", "forgeseal", ["\u88AB\u4FDD\u7559\u4E0B\u6765\u7684\u88C2\u75D5", "A Fracture Left Intact"], ["\u94F8\u53F0\u8BB0\u5F55\u663E\u793A\uFF0C\u529B\u91CF\u4ECE\u672A\u88AB\u521B\u9020\uFF0C\u53EA\u88AB\u5206\u5272\u5E76\u5C01\u5B58\u3002\u7B2C\u4E00\u9053\u8FB9\u754C\u7559\u4E0B\u4E86\u65E0\u6CD5\u6108\u5408\u7684\u88C2\u75D5\uFF1B\u5DE5\u5320\u9009\u62E9\u4FDD\u7559\u5B83\uFF0C\u63D0\u9192\u540E\u6765\u8005\u4EE3\u4EF7\u4ECD\u5728\u3002", "The anvil records creation of no new power: it was divided and sealed. The first boundary left a fracture that could not heal. Its makers kept it as a reminder of the enduring cost."]),
  level(360),
  kill("keepers", "relic_keeper", 12, 2, ["\u9057\u5668\u770B\u5B88", "Relic Keepers"]),
  talk("register", "relicseal", ["\u6CA1\u6709\u4E3B\u4EBA\u7684\u795E\u5668", "Relics Without Owners"], ["\u6BCF\u4E00\u4EF6\u539F\u578B\u5668\u65C1\u90FD\u523B\u7740\u4E00\u4E2A\u7A7A\u540D\u3002\u5B83\u4EEC\u4E0D\u662F\u7B49\u5F85\u4E3B\u4EBA\uFF0C\u800C\u662F\u5728\u7EAA\u5FF5\u90A3\u4E9B\u8BA9\u5176\u4ED6\u4EBA\u5F97\u4EE5\u5B58\u6D3B\u7684\u4EBA\u3002\u6743\u67C4\u4E0D\u662F\u8840\u7EDF\uFF0C\u800C\u662F\u4E00\u4EFD\u5FC5\u987B\u88AB\u627F\u62C5\u7684\u8D23\u4EFB\u3002", "An empty name lies beside every prototype. They do not await owners; they remember those who let others survive. Authority is no bloodline, but a responsibility to bear."]),
  level(370),
  kill("guards", "covenant_guard", 12, 3, ["\u521D\u8A93\u6267\u536B", "Covenant Wardens"]),
  level(380),
  kill("heart", "covenant_heart", 1, 3, ["\u521D\u8A93\u4E4B\u5FC3", "Heart of the First Covenant"]),
  talk("covenant", "covenantseal", ["\u529B\u91CF\u7684\u8FB9\u754C", "The Boundary of Power"], ["\u5951\u7EA6\u91CD\u65B0\u663E\u73B0\uFF1A\u6301\u6709\u8005\u4E0D\u5F97\u4EE5\u5B88\u62A4\u4E4B\u540D\u62B9\u53BB\u88AB\u5B88\u62A4\u8005\u7684\u9009\u62E9\u3002\u88C2\u75D5\u53E6\u4E00\u7AEF\u4F20\u6765\u56DE\u5E94\uFF0C\u4F46\u90A3\u4E0D\u662F\u53EC\u5524\u3002\u5148\u628A\u8FD9\u4EFD\u8A93\u7EA6\u5E26\u56DE\u53BB\uFF0C\u8BA9\u6BCF\u4E2A\u6301\u6709\u529B\u91CF\u7684\u4EBA\u90FD\u80FD\u8BFB\u5230\u3002", "The covenant reads: no bearer may erase another\u2019s choices in the name of protection. Something answers beyond the fracture, but it is no summons. Bring this covenant home, so every bearer of power may read it."])
];
export {
  ORIGIN_NPCS,
  ORIGIN_QUESTS
};
