# Santa's Crazy Beard 3D v2.2

Exact original source archive: `Santas_Crazy_Beard_3D_v2.2.zip` (22 files). Extract its nested `Santas_Crazy_Beard_3D_v2.2/` directory. The editable entry is `index.html`, with `src/main.mjs`, `src/style.css`, all game modules and the bundled `vendor/three.module.js`, `vendor/three.core.js` and license. `Play.html` is the self-contained offline edition. For local development use `python serve.py --open`.

For Loopit, import the actual extracted source; do not embed the game in an iframe. Keep the host React/Vite entry intact and adapt the original HTML, CSS and initialization lifecycle. Preserve all Three.js models, gameplay, procedural rooms, scoring, animation, music and collision rules. Only train, scissors and mouse deduct score and beard length; fixed furniture and other hazards do not. No replacement game or placeholder art.

This branch is an isolated release archive; the default branch is unchanged.
