# Celestial · 裂界剑冕 / Rift Crown

Exclusive unreleased cosmetic for `voidsword` / 虚空剑师 / Void Swordmaster. No gameplay, ownership, acquisition or payment hooks.

Asymmetric cloth sword robes, a single-shoulder drape, twin narrow ribbons, thin porcelain half-mask and swept hair. The sculpted head, hair, eye sockets, whites, pupils, brows, nose and mouth come directly from the existing character model. Small eye reflections and a subtle lower lip complement that established style. The heavy breastplate, core, armored skirt, helmet and broad wing silhouette have been removed. Six smaller broken blades float close to the sides; the cosmetic sheath and inspection remain.

V or the icon-only touch button triggers a 5.6-second draw/cut/return inspection. A cosmetic sword opens a jagged rift, which closes as the stance resets. Press again, orbit, zoom, change motion/view or background the page to cancel. The sword and rift disappear and body/arm transforms reset on the next update. No attacks, damage or network events are emitted.

Build: `node scripts/build-celestial-prototype.mjs --void` (self-contained offline HTML). Add `--stage` to update only `public/skillpreview/rift-crown.html`.

Check: `node scripts/voidcrown-preview-browser-check.mjs`. Desktop/mobile WebGL, bilingual controls, animation, rift open/close, cancellation, automatic completion, effects and repeated disposal. this is not a multiplayer performance certification.

Preview: https://play.astrift.com/skillpreview/rift-crown
