# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **static, dependency-free** Tic-Tac-Toe web app ("Jogo da Velha"):
`index.html`, `script.js`, `style.css` at the repo root. There is no package manager,
no build step, no backend, no database, and no automated tests or lint config.

### Running the app (development)
Serve the static files and open the page in a browser:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

Opening `index.html` directly via `file://` also works (no fetch/CORS/module requirements).

### Notes
- State (scores, board) is in-memory only and resets on page reload.
- There is nothing to install: the update script is a no-op. Do not add a build/lint/test
  step unless tooling is actually introduced to the repo.
