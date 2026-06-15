# AGENTS.md

## Cursor Cloud specific instructions

This is a static, dependency-free web app — a "Jogo da Velha" (tic-tac-toe) game built
with plain HTML (`index.html`), CSS (`style.css`), and vanilla JavaScript (`script.js`).

- There is no build step, no package manager, no lockfile, and no automated tests or
  linters configured. The update script is intentionally a no-op.
- To run it in development, serve the repo root over HTTP and open `index.html`, e.g.:
  `python3 -m http.server 8000` then visit `http://localhost:8000/`.
- Opening `index.html` directly via `file://` also works, but serving over HTTP matches
  a normal dev setup and avoids browser quirks.
- All game state (current player, board, scores) lives in memory in `script.js` and is
  reset on page reload; there is no persistence or backend.
