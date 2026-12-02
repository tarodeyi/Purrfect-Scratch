# Loopit import instructions

Import the GitHub branch ZIP as a **new native HTML5 game project**. Do not use an iframe or embed the repository website.

1. Download the ZIP for branch `santas-crazy-beard-v1.0`.
2. Extract the archive and open the `santas-crazy-beard/` directory.
3. Set `index.html` as the project entry point.
4. Preserve `styles.css` and `game.js` as local project files with their relative paths unchanged.
5. Import as an editable HTML5 project, not a webview wrapper.
6. Preserve the 400 × 580 portrait canvas and responsive mobile shell.
7. Verify Start, drag-to-move beard, gift pickup, auto-retract, hazards, switches, room progression, retry, sound toggle, and the final-room flow.
8. Save as an unpublished draft. Do not publish automatically.

The game has no package manager or build step. `index.html` loads `styles.css` and `game.js` directly.