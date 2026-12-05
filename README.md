# UNLOCK

An AI learning platform that turns science into things students can build, from middle school to university. Built by the website group for the AIMS Entrepreneurship Challenge.

This is a working prototype: a static website with no build step and no server code.

## What is in it

| Area | Route | What it does |
|---|---|---|
| Home | `#home` | Opening film, introduction, demo videos, the Discover → Learn → Experiment → Apply → Create → Reflect journey |
| Middle school track | `#explore`, `#goal`, `#path`, `#learn`, `#build`, `#challenge` | Guided projects with a learning path, mentor and challenges |
| University track | `#uni`, `#uni-build` | "Build anything": type a goal, get a step-by-step roadmap with topics, parts and build steps |
| Simulations | `#sims` | Six physics simulations using predict → change → observe → explain → new problem |
| Reverse Engineering Studio | `#reverse` | Upload a photo; Claude identifies the object and its parts, and the page builds a 3D model with assembly and disassembly animation, materials, tools and step-by-step instructions |
| Sign in and intro | `#join` | Onboarding wizard and a profile stored on this device |
| AfterBell community | `#afterbell` | Globe of builders, team-up matching, project rooms, safety rules |
| Progress | `#progress` | Portfolio and progress |

## Running it locally

The Studio is an ES module, so browsers will not load it from `file://`. Serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Live AI versus the offline engine

When the page is opened as a Claude artifact, the mentor, the university roadmaps and the Studio's photo analysis use Claude on the viewer's own account, after the viewer agrees. Anywhere else (for example a local server or GitHub Pages), the page shows "Offline demo engine" and a built-in rule-based engine answers instead. The Studio's five sample models (chair, table, mechanical pencil, gear train, IGCSE circuit) run fully offline.

## Honesty notes

- AI reconstructions are approximate and are labelled as not verified. Claude cannot browse from the page, so no outside documents are checked.
- The sample models were written by the team for teaching. They are not manufacturer specifications.
- Sign-in is a prototype: the profile stays in the browser on that device.
- Community members, rooms and counts are sample data and are labelled as such.

## Files

- `index.html`: layout, styles, router and the core views
- `tracks.js`: middle school and university tracks, roadmap composer and mentor
- `sims.js`: simulation lab, with physics self-tests
- `ai.js`: the single place that talks to Claude, plus validation helpers
- `community.js`: sign-in, onboarding and AfterBell
- `studio3d.js`, `studio-models.js`: Reverse Engineering Studio and its sample models
- `intro3d.js`: the opening film (shown once per tab, skippable, off for reduced motion)
- `hero3d.js`: the live exploded drone on the home page
- `drone.js`: the drone's parts, shared by the film and the home page
- `vendor/`: Three.js 0.170.0 (MIT licence, see `vendor/THREE-LICENSE.txt`)
- `media/`: demo videos and posters
