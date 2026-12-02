# SANTA, PLEASE VISIT! — Christmas Wonderland V10.4

A standalone, mobile-first HTML5 Christmas adventure prototype with six distinct regions and six independently playable challenges.

## Run locally
Open `index.html` in a modern browser. No build step, package installation, external library, or network asset is required.

## Regions and gameplay
| Region | Challenge | Main interaction |
|---|---|---|
| Snowy Forest | Timber Adventure | Choose a tree, make directional axe strokes, select a fall direction, saw the trunk, and sort timber. |
| Frozen Pond | Ice Fishing | Drill, choose bait, drag-cast, react to the float, and reel with directional controls. |
| Snowy Mountain | Sled Adventure | Steer a moving sled, avoid obstacles, collect gifts, and reach the lodge. |
| Reindeer Ranch | Reindeer Training Academy | Aim and throw snacks at moving reindeer, repeat generated bell-memory sequences, assemble a three-reindeer team, and steer the sleigh. |
| Winter Valley | Winter Delivery | Drag planks into bridge gaps, plan a connected grid route, and deliver cargo along that route. |
| Candy Town | Christmas Bakery | Drag ingredients in recipe order, stir batter with circular gestures, pour into a mold, pipe icing, and place decorations. |

## Controls
- Mouse and touch: tap, drag, draw, and steer directly on the game canvas.
- Keyboard during sled courses: Left/Right arrows or A/D.
- On-screen left/right controls are available during sled courses.
- No overall countdown or forced round ending.
- Players can exit a challenge and return to the region. Earned rewards are retained.
- Santa can be summoned manually from the world hub.

## Save data
Inventory, challenge completion, best records, visited regions, and Santa visit count are stored in browser localStorage under `santaWonderland104`.

## Technical notes
- One-file application: HTML, CSS, JavaScript, Canvas 2D rendering and game logic are embedded in `index.html`.
- Rendering: custom illustrated Canvas 2D with pastel 2.5D composition. This is not a full 3D/WebGL build.
- No external assets or runtime dependencies.
- Import the extracted `santa-wonderland-v10.4/index.html` as the native HTML5 project entry point. Do not wrap it in an iframe or regenerate it from a prompt.

## Verification
- JavaScript syntax checked with Node.js.
- Browser smoke-tested at desktop and 400 × 580 mobile viewport.
- Confirmed all six challenge screens initialize without runtime errors.
- Exercised the forest chopping/felling/sawing/sorting flow.
- Exercised pond drilling/bait/cast/hook/reel flow.
- Exercised valley bridge placement and route delivery.
- Exercised bakery ingredient order, circular mixing, mold, icing and decoration.
- Exercised reindeer snack catching, bell sequences, team assembly and sleigh controls.
- Exercised mountain steering and finish validation.

This is a playable prototype. Verify it inside Loopit's target runtime before publication.
