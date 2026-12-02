# PURRFECT SCRATCH 4.4.1 — Start Interaction Fix

## Run
1. Extract the ZIP.
2. Open `index.html` in Chrome or Edge.
3. Press or tap the large **START** button.

## What changed
- Hardened the cover screen stacking and pointer hit-testing.
- Added pointer-up handling for touch devices, click handling for mouse, and keyboard Enter/Space support.
- Prevented duplicate starts when pointer-up is followed by a synthetic click.
- Re-enables START when returning to the cover.
- Added a visible error panel for JavaScript startup failures instead of leaving a silent, unresponsive cover.

## Verification
- Tested in headless Chromium with WebGL enabled: START enters the room and shows room controls.
- Tested in headless Chromium with WebGL disabled: Canvas fallback also enters the room.
- Tested click and touch activation paths.
- The browser tests run in an automated environment; please still check your own browser/GPU.