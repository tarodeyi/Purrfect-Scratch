# Loopit Import Prompt — 午后猫爪屋 v2.2 (Collar Upgrade)

Import the existing public GitHub game source as a NEW Loopit project draft. This is a source-code import, NOT a request to recreate the game.

Source repository:
https://github.com/tarodeyi/Purrfect-Scratch

Source directory:
https://github.com/tarodeyi/Purrfect-Scratch/tree/b8f121cf96a3cfc4e35111d51775807968b8602b/purrfect-cozy

ZIP archive:
https://github.com/tarodeyi/Purrfect-Scratch/archive/b8f121cf96a3cfc4e35111d51775807968b8602b.zip

Exact ZIP:
https://github.com/tarodeyi/Purrfect-Scratch/archive/b8f121cf96a3cfc4e35111d51775807968b8602b.zip

Entry:
https://raw.githubusercontent.com/tarodeyi/Purrfect-Scratch/b8f121cf96a3cfc4e35111d51775807968b8602b/purrfect-cozy/index.html

README:
https://raw.githubusercontent.com/tarodeyi/Purrfect-Scratch/b8f121cf96a3cfc4e35111d51775807968b8602b/purrfect-cozy/README.md

Import procedure:
1. Fetch and extract the ZIP archive. The archive contains the repository; import the complete `purrfect-cozy/` directory as one project folder.
2. Use `purrfect-cozy/index.html` as the entry file.
3. Read `purrfect-cozy/README.md` before launching.
4. Preserve every relative path and import the complete `src/`, `assets/`, and `vendor/` directories. This is a multi-file ES-module project, not a standalone HTML file.
5. Keep the local Three.js modules in `vendor/`; do not replace them with a CDN or a different version.
6. Preserve the original Chinese player-facing text, visual design, 3D scene, cat behavior, room interactions, all nine material interactions, sound design, collar progression, and local save behavior.
7. Do not rewrite, simplify, translate, redesign, or regenerate any source or asset. Do not replace missing files with placeholders.
8. Create a new unpublished playable Loopit draft. Do not publish automatically and do not modify the GitHub source.

Runtime note:
The game uses ES modules and local assets. If Loopit's preview cannot load the project directly from file URLs, configure its normal local project server/bundling process while preserving the original file structure and module paths. Do not convert the game into an iframe.

Verification:
- Confirm the cover/start interaction and room rendering.
- Test cat movement and autonomous behavior.
- Test toy selection and all nine close-up materials.
- Test paw interaction, collar upgrades, sound controls, and refresh persistence.
- Check browser console for missing modules, missing assets, and JavaScript errors.

If any file cannot be fetched or any feature cannot be verified, report the exact path or feature and the actual error. Never claim successful import or testing without performing it.

Pinned source revision: b8f121cf96a3cfc4e35111d51775807968b8602b
