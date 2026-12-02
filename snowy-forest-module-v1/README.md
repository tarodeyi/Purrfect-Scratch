# Snowy Forest — Santa's Timber Adventure

A standalone mobile-first HTML5 mini-game module for the Christmas Wonderland project.

## Play
Open `index.html` in a modern browser. No build tools, packages, external assets or network access are required.

## Gameplay stages
1. **Tree selection** — choose Small Pine, Tall Pine, Snow Pine or Golden Pine. Each tree has different difficulty and timber yield.
2. **Axe Master** — perform diagonal pointer/touch strokes through the marked notch. Clean strikes advance the chop stage; misses are counted.
3. **Falling Control** — drag in the upper scene to set rope direction and in the lower scene to set wedge direction. The combination changes the landing-quality score and fall animation.
4. **Log Master** — drag horizontally across each of three marked saw lines to fill cut progress.
5. **Timber Sorting** — drag short, long and special logs into the corresponding storage bins.
6. **Results** — receive GOOD, GREAT or PERFECT based on actual stage results. Wood and forest records persist in localStorage.

## Controls
- Mouse or touch pointer.
- Drag axe diagonally across the target.
- Falling plan: upper area selects rope, lower area selects wedge.
- Saw: horizontal drag across each cut line.
- Sorting: drag each log to its matching bin.
- No overall countdown.

## Art direction
Custom Canvas 2D illustrated scene with layered snowy hills, stylized pine trees, Santa character, warm timber palette, pastel winter lighting, stage-specific visual feedback and responsive mobile UI. This is a 2D/2.5D prototype, not a WebGL 3D scene.

## Save key
`snowyForestModuleV1` in browser localStorage.

## Import into Loopit
Download the branch ZIP and import the extracted `snowy-forest-module-v1/index.html` as the native HTML5 entry point. Do not use an iframe or regenerate the project from a prompt.
