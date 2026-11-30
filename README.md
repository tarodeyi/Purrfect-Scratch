# PURRFECT SCRATCH 4.0

A cozy cat ASMR browser game. Open `index.html` in a modern browser or serve this directory as a static site. No build step or external dependencies are required. The original HTML contains the CSS, JavaScript, rendering and procedural audio.

## Controls
- Press START to enable audio and enter the room.
- Tap the floor or use WASD / arrow keys to move; select a material to approach it.
- Drag on the material to interact. Room returns to exploration; Reset restores the current material; Sound opens audio settings.

## Import contract
Import the actual `index.html` without recreating the game. Preserve its relative paths, embedded code, rendering, nine material interactions, regeneration, happiness, audio and local storage. Adapt only necessary host layout/input compatibility for portrait 400 × 580 and 375 × 812. Preserve English player-facing copy. Use a pinned Git commit when available. If source access fails, report it rather than generating a substitute. Do not publish automatically.

## Limitations
The game is a prototype with procedural cat audio and a software-rendering fallback. Hardware WebGL and Loopit host compatibility need verification in the target environment. The source is preserved byte-for-byte from the local v4 HTML; this packaging does not modify gameplay.