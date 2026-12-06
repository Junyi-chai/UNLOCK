# Engineering for Lagrangian

The Engineering course from `content/eng`, set up as a tab in the Lagrangian artifact.

- `eng-lg.js`: the tab itself (hub, course pages, lessons, test-out, the hook Hamilton uses: `window.LgEng`).
- `eng-over.css`: Lagrangian's palette and layout on top of `eng.css`.
- `mk.js`: run from this folder after `node tools/build-eng.js`. It writes `eng/*.js` (the course data, recoloured for Lagrangian), `eng/expr.js` and `eng-base.css`; then `cat eng-base.css eng-over.css > eng-lg.css`.
- `edits.py`, then `edits2.py`: the changes to Lagrangian's `index.html` (the tab, the view, routing, and Hamilton's context, prompts and `open_lesson` tool). `python3 edits.py lagrangian.html out.html` applies them and writes `edits.json`.

The artifact is served with `index.html`, `eng-lg.js`, `eng-lg.css` and the `eng/` folder side by side.
