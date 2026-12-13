# Backstory

A standalone site: upload a photo of an object, tell Claude where it's from, and get a 3D film (Three.js) that traces it back to its raw materials, through processing, making and shipping, to you.

- Live artifact: https://claude.ai/artifact/C6FRFT1SLyEczbFHajhvrp
- `index.html` is the built, published page (fonts and a 1° world land mask are embedded; three.js 0.170 loads from jsDelivr).
- `src/` holds the parts:
  - `data.js`: materials and the four sample films
  - `film.js`: film engine; every shot is a pure function of time, so it can be scrubbed and recorded
  - `sound.js`: music and sound effects made live with Web Audio, following film time, and recorded into saved videos
  - `app.js`: page, upload, Claude call, saving
  - `style.css`, `body.html`, `land.b64`
- `build.py` joins them into `index.html` (needs `dl/` with the unpacked `@fontsource/big-shoulders-display` and `@fontsource/instrument-sans` packages).
- Capabilities: `sample` with images (asks the viewer's own Claude), `downloads` (save the film as a video), `tts` (optional narrator; chapters stretch so each line finishes; the voice isn't part of saved videos).
