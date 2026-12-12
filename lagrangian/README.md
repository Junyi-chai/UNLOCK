# Engineering for Lagrangian

The Engineering course from `content/eng`, set up as a tab in the Lagrangian artifact.

- `eng-lg.js`: the tab itself (hub, course pages, lessons, test-out, the hook Hamilton uses: `window.LgEng`).
- `eng-over.css`: Lagrangian's palette and layout on top of `eng.css`.
- `mk.js`: run from this folder after `node tools/build-eng.js`. It writes `eng/*.js` (the course data, recoloured for Lagrangian), `eng/expr.js` and `eng-base.css`; then `cat eng-base.css eng-over.css > eng-lg.css`.
- `edits.py`, then `edits2.py`: the changes to Lagrangian's `index.html` (the tab, the view, routing, and Hamilton's context, prompts and `open_lesson` tool). `python3 edits.py lagrangian.html out.html` applies them and writes `edits.json`.

The artifact is served with `index.html`, `eng-lg.js`, `eng-lg.css` and the `eng/` folder side by side.

## Courses tab (7 Dec 2026)
A teammate turned Lagrangian's Engineering tab into the Make workshop, so the courses now live in their own
Courses tab at `#courses/<course>/<lesson>`, rendered into `#v-courses`. `edits4-courses-tab.py` is the
page change; `eng-lg.js` and the CSS are scoped to `#v-courses` so they never touch `#v-engineering` (Make) or Games.

## Study tools from learning research (Courses tab)

`learn5-study-tools.py` patches `eng-lg.js`; the new styles are at the end of `eng-over.css`.

- **Make a guess first**: each lesson opens with one question to try before reading (pretesting).
- **Recall checks**: after each section, write what you remember, then tick the key ideas you got (free recall).
- **Worked examples**: the solution opens one step at a time, with a prompt to predict each step (self-explanation).
- **Confidence ratings**: Guessing, Fairly sure or Certain before answering. If you were certain and wrong, a note flags it and it comes back first in review (hypercorrection).
- **Spaced review** at `#courses/review`: every marked answer is scheduled. Wrong answers come back the next day; right answers come back after 3, 7, 14, 30 and 60 days. Sessions are 10 questions, one from each lesson in turn. Key terms join as definition cards once a lesson is done.
- **Mixed practice** at `#courses/review/<course>`: 10 questions shuffled across the lessons you have worked on (interleaving).
- **Hamilton**: an "Ask Hamilton for a hint" button on each question. Hamilton's context includes the review state, and `edits5-hamilton-tutor.json` tells it to hint before giving the answer.
- **Courses page**: the hub explains the research behind each tool and compares the courses with MIT OpenCourseWare, Khan Academy, Brilliant and Coursera.

### Every course (learn6-every-course.py)

- Recall checks now take their cues from four sources: bold ideas, key-idea boxes, sub-headings, and the lesson's key terms used in the section. Derivation steps and labels such as "Step 1" are left out. Coverage rose from 63% to 93% of sections across all 10 courses. The rest are short sections made mostly of worked examples.
- Written-answer questions in the review show a text box, the mark scheme and a self-check, instead of a number box.

## Games tab study tools (12 Dec 2026)

`spark-learn.js` and `spark-learn.css` sit on top of the twenty Spark games without changing the game files (they wrap each game's `init` and `update`). `edits7-games-hamilton.json` holds the page edits that load them and give Hamilton the games data.

- Warm-up guess on each game's start screen (pretesting).
- During play: every mistake is logged with the game's own message, plus the rule where the game does not say it. A Pause button, also P or Esc, pauses the game. Screen shake is off for reduced motion.
- After play, under the game: the percentage right, your mistakes, "say the rule in your own words" before you see it, a 3-question quick check with sure-or-guessing confidence, and the next review date.
- Spaced replays: a game comes back after 1, 3, 7, 14, 30 or 60 days, and tomorrow if it went badly.
- Hub: "Today's practice", with due games and an 8-question review that mixes the subjects. Each game card shows its accuracy and review date. There is also a research section and a comparison table.
- On phones, the start and end screens sit under the canvas instead of being clipped.
- `window.LgGames.context()` feeds Hamilton the results, recent mistakes and the games that are due.

## Preparation, Competitions and Your chance (12 Dec 2026)

`edits9-other-tabs.json` holds the page edits. They work alongside the weekly planner a teammate added to Preparation and change none of its code.

- Preparation: the headline hours, "Where the hours go" and the week now use one total, taken from the scheduled sessions (before this they could say 3, 4 and 4.5). The split keeps its proportions.
- Preparation: the legend swatches show each session's colour instead of all grey. On phones the week is a list of days instead of being cut off after Wednesday.
- Preparation: "Make the hours count" gives one research-based tip for each kind of session in the week, plus spacing. The sources are retrieval practice, interleaving, error logs, implementation intentions, self-explanation and sleep.
- The Overview tile and Hamilton's context use the same weekly total.
- Competitions: results show 24 at a time with "Show more", which moves focus to the first new card. This list was 23,000 px tall on a phone. Changing a filter starts again at 24.
- Your chance: the small factor labels are 11.5 px instead of 10.5 px.
- Preparation, Week review (`edits10-week-review.json`): three short boxes for what got done, what got in the way, and an if–then plan for next week (implementation intentions, Gollwitzer and Sheeran 2006). Last week's plan shows at the top. Notes are saved on the device for each week, kept for 8 weeks (`S.prepReview`), and passed to Hamilton as `profile.weekReview`.

## Roadmaps (12 Dec 2026)

`edits11-roadmaps.json` holds the page edits.

- "Next up" card above the timeline: the three open actions due soonest, each with a tick box and an add-to-checklist button, plus a count of what is left and what is overdue. The research behind it: near sub-goals (Bandura and Schunk 1981) and the planning fallacy (Buehler, Griffin and Ross 1994).
- Actions whose month has passed and that are still open are marked overdue, in red, in "Phases and actions".
- On phones the lane filter chips scroll in one row instead of taking three.
- Hamilton's roadmap context lists up to six overdue actions for each roadmap.
