# Celestial · 裂界剑冕 / Rift Crown

Exclusive unreleased cosmetic for `voidsword` / 虚空剑师 / Void Swordmaster. No gameplay, ownership, acquisition or payment hooks.

Obsidian-steel armor, a distinct broken blade crown and diagonal rift mask, shortened split mantle, six jagged floating blades, hip sheath and violet-white rift core. The clock halo and spatial command mask are not reused.

V or the icon-only touch button triggers a 5.6-second draw/cut/return inspection. A cosmetic sword opens a jagged rift, which closes as the stance resets. Press again, orbit, zoom, change motion/view or background the page to cancel. The sword and rift disappear and body/arm transforms reset on the next update. No attacks, damage or network events are emitted.

Build: `node scripts/build-celestial-prototype.mjs --void` (self-contained offline HTML). Add `--stage` to update only `public/skillpreview/rift-crown.html`.

Check: `node scripts/voidcrown-preview-browser-check.mjs`. Desktop/mobile WebGL, bilingual controls, animation, rift open/close, cancellation, automatic completion, effects and repeated disposal. About 48 draw calls / 12,292 triangles at the default idle view including showcase surroundings; this is not a multiplayer performance certification.

Preview: https://play.astrift.com/skillpreview/rift-crown
