# Celestial · 苍龙御刃 / Azure Dragonblade

Unreleased Swordsman (`swordsman` / 剑士) cosmetic study, separate from the green Rift Crown. No gameplay, acquisition, inventory or payment hooks.

Deep-blue robes, silver-gold dragon-scale shoulder mantle, horned brow ornaments, twin silk belt and a full-width centered embroidered dragon cape. One broad curved dao is carried across the back, with raised blade inlays and a luminous cutting edge.

Exclusive 7.4-second inspection: reach behind the shoulder, draw the dao, present it across the body, awaken an articulated serpentine azure dragon that coils and flies along the blade, then return the weapon. The dragon has a continuous deforming 48-ring body, antlers, whiskers, jaw, painted luminous eyes, dorsal spines and four animated claws. Geometry is allocated at construction, deformed in place and disposed with the model. The hand position drives the held weapon so the grip remains attached. Only one back/held weapon is visible at a time.

V or the icon-only touch button toggles inspection. Orbit, zoom, change view/motion, or background the page cancels; all temporary props and limb poses reset. Effects off suppresses the dragon while keeping the dao pose.

Build: `node scripts/build-celestial-prototype.mjs --dragon`. Add `--stage` to refresh `public/skillpreview/azure-dragonblade.html`.

Check: `node scripts/azure-dragon-preview-browser-check.mjs`. Desktop/mobile WebGL, animation, dragon/held/back weapon lifecycle, cancellation, auto-completion, bilingual controls, effect levels and repeated disposal. Standalone-showcase checks are not a multiplayer performance certification.

Preview: https://play.astrift.com/skillpreview/azure-dragonblade

Back dao and cloak use separated depth layers, including the cape shader flutter envelope. The drawing arm reaches back to the revised mount and resets its position when inspection ends or is cancelled.

Inspection presents the dao inward across the chest, with the blade face tilted up, a supporting hand and an independently pivoted head looking down toward it. The head uses cloned base geometry; ordinary character models are unaffected.

The dragon head includes a sculpted elongated muzzle, separate jaws and mouth cavity, paired nostrils, inset eyes and brows, conical fangs, three-dimensional branching antlers, long curved whiskers and a beard. Both cape panels now have full length and span the entire back.
