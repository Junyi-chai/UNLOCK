# How to write an Engineering lesson

Every lesson is one Markdown file: `content/eng/<course>/NN-<topic-id>.md` (NN = 01, 02, … sets the order).
Each course folder also has `_discipline.md`. `content/eng/_example-lesson.md` shows every piece of syntax in use
(it is a format example only: it is shorter and easier than a real lesson must be).

Check your work, and keep fixing until it prints "No problems found":

    node tools/build-eng.js --check content/eng/<course>            # the whole course
    node tools/build-eng.js --check content/eng/<course>/03-x.md    # one lesson

## Who it is for, and how hard

Students who have chosen to go beyond school: strong senior-secondary students and first-year university
engineering students. They have finished the Foundations course (units, vectors, derivatives, integrals,
Newton's laws, energy, rotation, circuits), so use calculus and vectors freely. Write at the level of a good
first-year university engineering textbook: derive the important results from first principles, state
assumptions, and set problems that need several steps. Be rigorous but plain: short sentences, define every
symbol the first time, British spelling, SI units. Every idea must be tied to something real that people build.

## Front matter (all fields required)

    ---
    id: lift                      lower-case, hyphens; fixed by the syllabus, do not change
    title: Lift: aerofoils, circulation and finite wings
    stage: Aerodynamics           a group name; consecutive lessons with the same stage are shown together
    minutes: 60                   honest study time
    summary: One sentence saying what the student will be able to do.
    real: How a 560-tonne A380 stays in the air        a short real-world hook, shown on the lesson card
    keywords: lift, wing, aerofoil, stall, my plane will not take off     10+ words and phrases a student might type or say to the mentor
    builds: glider, rc plane, drone, kite               3+ things people build that need this lesson (lower case, singular)
    prereq: atmosphere            lesson ids that must be done first (same course), or course/id, or "none"
    ---

## Sections, in this order

    ## First look             2 short paragraphs: the hook, and what the student will be able to do
    ## <teaching section>     at least 7 of these; do not number them
    ## Going deeper           the last teaching section: the university-level extension (a fuller derivation,
                              the general case, a limit of the simple model, a link to later theory)
    ## Explore it             one ```lab block
    ## Formulas to know       at least 6
    ## Watch out              at least 4 common mistakes
    ## Check yourself         at least 18 questions
    ## Key terms              at least 8

Minimums the checker enforces: 3000 words of teaching text (aim for 3200 to 4200), 7 teaching sections,
5 worked examples, 3 `[!real]` callouts, 2 figures, 6 formulas, 4 watch-outs, 8 key terms, and 18 questions
(at least 6 mcq, 8 num, 2 open).

## Writing inside a teaching section

- Paragraphs, `- ` bullet lists, `1. ` numbered lists, tables with `|`, `**bold**`, `*italic*`, `` `code` ``.
- Maths is LaTeX (KaTeX): `$…$` inline, and display maths on its own lines between `$$` and `$$`.
  Never use `$` for money (write "USD 5"). Use `\text{…}` for units inside maths.
- Link to another lesson with `[[course/topic-id]]` or `[[course/topic-id|your words]]`. Only link to ids in the syllabus.
- Callouts. The first line names the kind and gives a title; every line starts with `>`:

      > [!real] Why the Millennium Bridge wobbled
      > Text. Use real names, places, numbers and dates you are sure of.

  Kinds: `[!real]` real-life example (at least 3 per lesson, from different fields), `[!key]` key idea,
  `[!watch]` common mistake, `[!def]` definition, `[!try]` something to try at home or in a build, `[!note]`.
- Worked examples: `### Worked example: short title`, then the problem and a full solution in steps. Everything
  up to the next `###` or `##` belongs to it. Give at least 5, getting harder; make the last one a genuinely
  hard multi-step problem. Any other `### Heading` is a plain sub-heading.
- Derivations: show the steps. A student should be able to follow each line from the one before.

## Figures

    ```figure
    caption: One sentence saying what to notice.
    <svg viewBox="0 0 720 360"> … </svg>
    ```

Figures sit on a dark forest-green panel, so draw in light lines. Rules (the checker enforces most):

- `viewBox="0 0 720 H"` with H from 280 to 460. No background rectangle. No `<style>`, no `style=""`,
  no scripts, images or outside links, no `font-family`.
- Colours only from this palette: `#eef3e2` main lines and labels, `#a9bfb2` axes and quiet labels,
  `#e4eeb2` lime for the thing to look at, `#f0a173` apricot for forces, heat and warnings,
  `#4f9a6e` and `#2f6b54` green fills, `#1b3a2d` dark fill, `none`.
- Text: `font-size` 13 to 18, `font-weight="600"` for the main labels. Keep labels short; leave 12+ units of
  space around text so nothing overlaps; keep everything inside the viewBox.
- Line widths 2 to 5. Rounded joins look better (`stroke-linecap="round"`).
- You may define arrowhead `<marker>`s in `<defs>`; ids only need to be unique inside the figure.
- Motion: add `class="flow"` to a path to make dashes travel along it (air, current, fluid, signals),
  `class="spin"` to rotate a shape about its own centre, `class="pulse"` to fade in and out, `class="bob"`
  to drift up and down. Use motion where it explains something.
- Draw real diagrams: free-body diagrams, graphs with labelled axes and tick values, circuits, cross-sections,
  block diagrams. A figure must teach, not decorate. Check the geometry: a graph's curve must match the
  numbers in the text.

## The lab (`## Explore it`)

    ```lab
    title: Will it fly?
    intro: One sentence saying what to do.
    var v = 8 | 2..40 step 0.5 | Airspeed | m/s          a slider: start | min..max step s | label | unit
    const rho = 1.225                                     a fixed number
    out L = 0.5*rho*v^2*S*CL | Lift | N                  a live result: expression | label | unit
    plot L vs v | Lift against airspeed                   sweeps the var across its range; "plot A, B vs x" draws two curves
    line Wt = m*9.81 | Weight                             optional horizontal reference line
    try: A task that makes the student predict, change something, and explain using the equations.
    ```

2 to 5 sliders. Expressions use `+ - * / ^`, brackets, and `sqrt sin cos tan asin acos atan sinh cosh tanh exp ln log abs min max deg rad round`
(angles in radians, `log` is base 10, `pi` is available). An `out` may use earlier `out`s. Every `out` must be a
finite number over the whole range of every slider.

## Formulas to know, Watch out, Key terms

    - $L = \tfrac{1}{2}\rho v^{2} S C_L$ :: what it tells you, in words
    - A common mistake, stated plainly, with the correct idea.
    - **Term**: its meaning in one sentence.

## Check yourself

Easiest first; the last third should be hard, multi-step problems. Number them 1, 2, 3, …

    1. [mcq] Question?
       - ( ) wrong, but a mistake a real student would make
       - (x) right
       - ( ) wrong
       - ( ) wrong
       > Why the right answer is right.
    2. [num] Question that states every number needed. Say which unit to answer in.
       = 15.9 ± 0.2 N | calc: 0.5*1.2*7^2*0.6*0.9
       > Full worked solution.
    3. [open] Explain, derive or design something.
       > Mark scheme: the points a full answer makes.

`calc:` is the arithmetic that gives the answer, in lab-expression syntax. The checker computes it and rejects
the question if it disagrees with the stated answer, so it catches slips. Choose the tolerance so that sensible
rounding is accepted (about 1 to 2 percent). Every question needs a `>` explanation.

## Accuracy

Work out every number in every worked example and solution with a calculator (for example `node -e`), not in
your head. Use real, checkable facts in `[!real]` callouts; if you are not sure of a figure, say "about" or leave
it out. Never invent an accident, a person or a statistic.

## The course file: `_discipline.md`

    ---
    title: Aerospace engineering
    tagline: One line, under 12 words, saying what this kind of engineer makes possible.
    order: 3                                   from the syllabus
    requires: foundations/vectors, foundations/newton      Foundations lessons needed before this course opens (from the syllabus), or "none"
    builds: drone, glider, model rocket, rc plane           6+ things people build with this field (lower case, singular)
    ---
    One paragraph of 60 to 100 words: what these engineers actually do, with two or three real examples.

    ```cover
    <svg viewBox="0 0 800 480"> … </svg>
    ```

The cover is the course's picture on the Engineering page: one confident technical illustration of the field's
signature object (a cutaway, an exploded view, a blueprint-style drawing), same palette and rules as figures,
`viewBox="0 0 800 480"`, no text at all. Use the motion classes on one or two parts.
