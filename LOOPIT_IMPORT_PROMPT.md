# Loopit Import Prompt — PURRFECT COZY v2.2

Import the existing game from this immutable GitHub source:

`https://raw.githubusercontent.com/tarodeyi/Purrfect-Scratch/b8f121cf96a3cfc4e35111d51775807968b8602b/purrfect-cozy/index.html`

Repository branch: `purrfect-cozy-v2.2`
Pinned source commit: `b8f121cf96a3cfc4e35111d51775807968b8602b`

Use the actual source files in the same directory and preserve every relative path. This is a multi-file ES-module project, not a standalone HTML file. Retrieve `src/`, `vendor/`, and `assets/` exactly as committed. The `index.html` import map resolves `three` to `./vendor/three.module.js`; do not replace it with a different Three.js version or a CDN.

Requirements:
1. Import the actual source; do not recreate or rewrite the game.
2. Preserve `src/main.mjs`, `room.mjs`, `cat.mjs`, `toys.mjs`, `closeup.mjs`, `materials.mjs`, `sound.mjs`, `rules.mjs`, `kit.mjs`, `style.css`, both original PNG assets, and both local Three.js vendor files.
3. Preserve the six-collar progression, all nine material interactions, autonomous cat behaviors, room navigation, scratching controls, purr progression, audio controls, and local save behavior.
4. Preserve the existing Chinese player-facing text and the portrait/mobile layout. Do not translate or alter UI copy unless explicitly requested.
5. Keep the original localStorage key `purrfect-cozy-v2`; do not overwrite or migrate the v1 key without explicit approval.
6. Do not change gameplay, progression thresholds, toy counts, interaction rules, or sound behavior during import.
7. Create an unpublished playable draft only. Do not publish automatically.
8. Verify the start button, room rendering, cat movement, toy selection, all nine close-up materials, paw interaction, collar upgrades, audio settings, and refresh persistence.
9. If any file cannot be retrieved or any module fails, report the exact path and error. Do not substitute generated assets or code.

Import all dependencies from the pinned commit above so the project remains reproducible.