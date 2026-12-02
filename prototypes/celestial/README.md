# Celestial · Astral Sovereign / 星穹执政官

Unreleased visual study. No changes to the game's skin catalogue, draw pool, inventory, purchase flow or combat. Primordial is intentionally not implemented.

- Faceted steel helmet with angular brow, segmented cheek guards and defined jaw, layered cold-steel/brass armor and eight-point chest core, fitted to the existing body/arm/leg/knee rig.
- Three independent armillary tracks with moving astronomical instruments.
- Six broad, layered steel wing plates with reinforced gold ribs, luminous seams and GPU-animated stardust (192 full / 64 reduced).
- Short shoulder mantle over three split cloth tails; double-sided lining, woven star map, raised back seal and animated gold tracery.
- Desktop/mobile orbit preview, front/back/head-detail controls, idle/walk/gesture modes, three effect levels and bilingual captions.

Build the self-contained, offline HTML:

```sh
node scripts/build-celestial-prototype.mjs
```

Set `CELESTIAL_OUTPUT` to override the default `artifacts/celestial-preview.html`. Open that file in a WebGL-capable browser. It requires no server or network requests.

Browser check:

```sh
node scripts/celestial-preview-browser-check.mjs
```

The complete showcase currently renders about 57 draw calls / 21,292 triangles, including the pedestal and background. Desktop and mobile browser rendering is verified; this is not a multiplayer performance certification. The model source is isolated under `prototypes/`. The separately published visual preview is at `https://play.astrift.com/skillpreview/astral-sovereign`; the skin itself is not in the game. To explicitly refresh that preview asset, run `node scripts/build-celestial-prototype.mjs --stage`. Normal prototype builds do not stage or deploy it. Materials, geometries and generated textures are released by `dispose()`.

Exclusive 5.6-second inspection: V or the icon-only touch button. Left-hand lift, rotating mechanical orb, finger closure and dispersing metal fragments are cosmetic; press again, orbit the model, change motion/view, or background the page to cancel. No gameplay integration yet.

Profession: `spacelord` / 空间之主 / Lord of Space. The inspection orb represents a mechanical spatial core. This designation does not grant or equip the unreleased skin.
