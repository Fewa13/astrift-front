# Celestial · 裂界剑冕 / Rift Crown

Exclusive unreleased cosmetic for `voidsword` / 虚空剑师 / Void Swordmaster. No gameplay, ownership, acquisition or payment hooks.

Emerald asymmetric sword robes, shoulder drape, flowing ribbons and a porcelain half-mask using the established character face. Two enormous back-mounted swords form an X, tips downward. The previous six floating blades and hip sheath are removed.

V or the icon-only touch control triggers a 5.6-second inspection: open a void rift, launch a sword into a vertical hover in front of the character, reach out and stroke the blade, return the sword into the rift and close it. The prop is independent of both back swords. Repeat, orbit, zoom, change view/motion or background the page to cancel; all temporary props and poses reset. No gameplay or network effects.

Build: `node scripts/build-celestial-prototype.mjs --void` (self-contained offline HTML). Add `--stage` to update only `public/skillpreview/rift-crown.html`.

Check: `node scripts/voidcrown-preview-browser-check.mjs`. Desktop/mobile WebGL, bilingual controls, animation, rift flight/touch/return and downward crossed back swords, cancellation, automatic completion, effects and repeated disposal. this is not a multiplayer performance certification.

Preview: https://play.astrift.com/skillpreview/rift-crown
