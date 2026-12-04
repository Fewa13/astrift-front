# Celestial · 苍龙御刃 / Azure Dragonblade

Exclusive Swordsman cosmetic, integrated into the game skin catalog. Account ownership and profession eligibility are checked by the server. It is excluded from ordinary gold draws and fragment unlocking.

Nine-second inspection: materialize a sword from the void, hold it horizontally in front of the torso, stroke the dragon carving, awaken an articulated azure dragon above the player, disperse it with two sword-energy slashes, return the sword and settle both arms. The dragon uses instanced scales, animated spine segments, claws, jaws, horns and whiskers. Its overhead orientation stays independent of player yaw.

Desktop V or the icon-only mobile diamond button starts/cancels inspection. Attacking cancels it. Mobile controls hide in lobby, loading, pause, inventory, death and disconnect. Character disposal releases cosmetic resources.

Build preview: `node scripts/build-celestial-prototype.mjs --dragon --stage`.
Build shared game models: `node scripts/build-skin-prototype.mjs`.
Checks: `scripts/azure-dragon-inspection-check.mjs`, `scripts/premium-skins-server-check.mjs`, `scripts/premium-skins-game-browser-check.mjs`, `scripts/premium-skins-mobile-browser-check.mjs`.
