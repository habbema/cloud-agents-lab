# cloud-agents-lab

Jogo da Velha (Tic-Tac-Toe) — a static, client-side web app built with plain HTML, CSS, and vanilla JavaScript. No backend, no database, no build step, and no package manager.

- `index.html` — markup (board, scoreboard, action buttons)
- `style.css` — styling
- `script.js` — game logic (turn handling, win/draw detection, scoring)

## Cursor Cloud specific instructions

- There are no dependencies to install and no build step; the update script is intentionally a no-op.
- To run the app, serve the repo root with any static file server and open `index.html`, e.g. `python3 -m http.server 8000` (Python 3 is preinstalled), then browse `http://localhost:8000/`.
- There is no lint or automated test setup in this repo. "Testing" means manually playing the game in a browser.
- Game state (scoreboard, current player) is in-memory only; refreshing the page resets everything.
