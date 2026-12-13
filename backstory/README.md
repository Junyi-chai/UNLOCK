# Backstory

Upload a photo of an object, tell Claude where it's from, and get a 3D film (Three.js) that traces it back to its raw materials, through processing, making and shipping, to you. It runs as a standalone page and as the Backstory tab in Lagrangian.

- Standalone artifact: https://claude.ai/artifact/C6FRFT1SLyEczbFHajhvrp
- Lagrangian tab: https://claude.ai/artifact/7sSQunJuyJKPRNXkQUv7uu#backstory

## Files

- `index.html`: standalone page shell, in Lagrangian's style.
- `backstory-lg.js`: built page module (UI, samples, Claude call). On the standalone page it mounts into `#bs-app`. In Lagrangian it adds its own tab and `#v-backstory` view, so Lagrangian's `index.html` only needs `<script type="module" src="backstory-lg.js"></script>`.
- `backstory-engine.js`: built film engine and soundtrack, loaded the first time the tab opens. three.js 0.170 loads from jsDelivr.
- `src/`: sources.
  - `engine.js`: film engine. Every shot is a pure function of time, so films can be scrubbed, cross-faded and recorded. Chapter length comes from the content (reading time, number of parts, number of route legs), so different objects get different film lengths.
  - `sound.js`: music and effects made live with Web Audio; each shot lists the moments its sounds play.
  - `ui.js`, `entry.js`: page and mounting. `data.js`: materials and sample films. `graph.js`: supply-chain route helpers. `land.js`: 1° world land mask.

## Build

```bash
npm install
```

```bash
npm run build
```

## Capabilities

`sample` with images asks the viewer's own Claude. `downloads` saves the film as a video. `tts` is an optional narrator: chapters stretch so each line finishes, and the voice isn't part of saved videos. The page checks for each one and hides what isn't available.
