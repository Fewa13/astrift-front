# Celestial · 苍龙御刃 / Azure Dragonblade

Exclusive Void Swordmaster cosmetic, integrated into the game skin catalog. Account ownership and profession eligibility are checked by the server. It is excluded from ordinary gold draws and fragment unlocking.

Fourteen-second inspection: materialize a sword, turn and examine both faces, stroke from hilt to tip and back to the dragon head. The carved eye glows red and releases a towering spectral dragon. Look upward, crouch and leap, make perpendicular cuts that leave a persistent X above the blade; the X rises to strike the dragon, which fades and shatters. Return the weapon and settle both arms. The dragon uses instanced scales, animated spine segments, claws, jaws, horns and whiskers. Its overhead orientation stays independent of player yaw.

Desktop V or the icon-only mobile diamond button starts/cancels inspection. Attacking cancels it. Mobile controls hide in lobby, loading, pause, inventory, death and disconnect. Character disposal releases cosmetic resources.

Build preview: `node scripts/build-celestial-prototype.mjs --dragon --stage`.
Build shared game models: `node scripts/build-skin-prototype.mjs`.
Checks: `scripts/azure-dragon-inspection-check.mjs`, `scripts/premium-skins-server-check.mjs`, `scripts/premium-skins-game-browser-check.mjs`, `scripts/premium-skins-mobile-browser-check.mjs`.
