# Loopit Import Prompt — PURRFECT COZY v2.2

Import the existing game from this GitHub entry point after the repository files have been uploaded:

`https://raw.githubusercontent.com/tarodeyi/Purrfect-Scratch/purrfect-cozy-v2.2/purrfect-cozy/index.html`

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

Important: The URL above becomes valid only after the `purrfect-cozy/` directory has been committed to the `purrfect-cozy-v2.2` branch. For a reproducible import, replace the branch segment with the final commit SHA once the upload is complete.