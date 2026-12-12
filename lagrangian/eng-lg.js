/* Engineering for Lagrangian: university-level courses for students who want to go beyond school.
   Routes: #courses (all courses), #courses/<course>, #courses/<course>/<lesson>. Lesson data is built from content/eng by
   tools/build-eng.js into eng/index.js (the list, loaded on first visit) and eng/<course>.js (loaded on demand).
   Every course and lesson is open. Each one recommends the lessons it builds on, and a short test lets a student show they already know one;
   a lesson is done when at least 70% of its marked questions are right. Progress stays on this device.
   Study tools from learning research: a guess-first question, recall checks after each section, worked examples that open one step at a time,
   confidence ratings, spaced review (#courses/review) and mixed practice (#courses/review/<course>). */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // the page passes in its toast, confirm box and saved state through LgEng.init; these work without it too
  const B = { toast: t => console.log(t), confirm: (t, b) => Promise.resolve(window.confirm(t + '\n' + b)), state: null, save: null, changed: null };
  const toast = t => B.toast(t);
  const R0 = '#courses', HP = 'courses';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'unlock-eng-v1', PASS = 0.7;
  // progress lives in the page's saved state (so it follows the student's account) or, without it, on this device
  const blank = () => ({ done: {}, q: {}, last: null, rv: {}, cal: {}, pre: {} });
  const local = () => { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return blank(); } };
  let S = blank();
  const sync = () => { if (B.state) { const st = B.state(); if (st) { st.eng = Object.assign(blank(), st.eng || {}); S = st.eng; return; } } S = local(); };
  const save = () => { if (B.state && B.save) { B.save(); } else { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } } if (B.changed) B.changed(); };

  /* ---------- loading ---------- */
  const scripts = {};
  const loadScript = src => scripts[src] || (scripts[src] = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete scripts[src]; s.remove(); rej(new Error('Could not load ' + src)); }; document.head.appendChild(s);
  }));
  const loadCss = href => { if (!document.querySelector(`link[href="${href}"]`)) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); } };
  const getIndex = () => window.UNLOCK_ENG ? Promise.resolve(window.UNLOCK_ENG) : loadScript('eng/index.js').then(() => window.UNLOCK_ENG);
  const getCourse = id => (window.UNLOCK_ENG_DATA && UNLOCK_ENG_DATA[id]) ? Promise.resolve(UNLOCK_ENG_DATA[id]) : loadScript(`eng/${id}.js`).then(() => UNLOCK_ENG_DATA[id]);
  const KX = 'https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/';
  const getKatex = () => { if (window.katex && window.katex.render) return Promise.resolve(window.katex); loadCss(KX + 'katex.min.css'); return loadScript(KX + 'katex.min.js').then(() => window.katex); };
  const getExpr = () => window.EngExpr ? Promise.resolve(window.EngExpr) : loadScript('eng/expr.js').then(() => window.EngExpr);
  function typeset(root) {
    const els = [...root.querySelectorAll('.tex:not(.tx)')]; if (!els.length) return;
    getKatex().then(k => els.forEach(e => { e.classList.add('tx'); try { k.render(e.textContent, e, { displayMode: e.classList.contains('block'), throwOnError: false, strict: false }); } catch (x) { } }))
      .catch(() => els.forEach(e => e.classList.add('tx', 'raw')));
  }

  /* ---------- the index ---------- */
  let IDX = null;
  const C = id => IDX && IDX.disciplines.find(d => d.id === id);
  const T = (cid, tid) => { const c = C(cid); return c && c.topics.find(t => t.id === tid); };
  const K = (c, t) => c + '/' + t;
  const done = k => !!S.done[k];
  const byKey = k => { const [c, t] = k.split('/'); return T(c, t); };
  const short = s => String(s).split(':')[0];
  const titleOf = k => { const t = byKey(k); return t ? short(t.title) : k; };
  // a lesson that is still being written cannot be completed, so it never blocks anything
  const ready = k => { const t = byKey(k); return !!t && !t.planned; };
  // everything is open; these are the lessons we recommend finishing first
  const courseMissing = c => c.requires.filter(k => ready(k) && !done(k));
  const missing = (c, t) => [...new Set([...courseMissing(c), ...t.prereq])].filter(k => ready(k) && !done(k));
  const courseDone = c => c.topics.filter(t => done(K(c.id, t.id))).length;
  const live = c => c.topics.filter(t => !t.planned);
  const mins = c => c.topics.reduce((a, t) => a + t.minutes, 0);
  const hours = m => m < 90 ? `${m} min` : `about ${Math.round(m / 60)} hours`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* ---------- spaced review ----------
     Every marked answer is scheduled to come back. A wrong answer returns the next day; each right answer in a row
     doubles the gap or more (1, 3, 7, 14, 30, 60 days). Spacing and self-testing are the two study methods with the
     strongest evidence (Dunlosky et al., 2013; Cepeda et al., 2006; Roediger & Karpicke, 2006).
     S.rv[id] = [box, day due, last result: 1 right, 0 wrong, -1 wrong when the student was certain]. id is lesson#n or lesson#t<i>. */
  const DAY = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const GAP = [1, 3, 7, 14, 30, 60], SESSION = 10;
  const spread = id => [...id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 3;
  function schedule(id, ok, conf) {
    const old = S.rv[id]; let box = ok ? Math.min(GAP.length - 1, old ? old[0] + 1 : 1) : 0;
    if (ok && conf === 'g') box = Math.min(box, 1); // a lucky guess comes back soon
    S.rv[id] = [box, DAY() + GAP[box] + (ok && !old ? spread(id) : 0), ok ? 1 : conf === 's' ? -1 : 0];
  }
  // how well the student's confidence matches their answers: S.cal[g|u|s] = [right, tried]
  const CONF = [['g', 'Guessing'], ['u', 'Fairly sure'], ['s', 'Certain']];
  function rate(conf, ok) { if (!conf) return; const c = S.cal[conf] = S.cal[conf] || [0, 0]; c[1]++; if (ok) c[0]++; }
  const note = (k, q, ok, conf) => { schedule(k + '#' + q.n, ok, conf); rate(conf, ok); };
  // key terms join the review once a lesson is done, as quick definition cards
  function seedTerms(k, n) { for (let i = 0; i < Math.min(n, 8); i++) { const id = k + '#t' + i; if (!S.rv[id]) S.rv[id] = [0, DAY() + 1 + (i % 3), 1]; } }
  const rvIds = () => Object.keys(S.rv).filter(id => byKey(id.split('#')[0]));
  const dueIds = () => { const d = DAY(); return rvIds().filter(id => S.rv[id][1] <= d); };
  const nextDue = () => { const d = DAY(), f = rvIds().map(id => S.rv[id][1]).filter(x => x > d); return f.length ? Math.min(...f) : null; };
  const whenDay = day => { const n = day - DAY(); if (n <= 0) return 'today'; if (n === 1) return 'tomorrow';
    return n < 7 ? new Date(Date.now() + n * 864e5).toLocaleDateString('en-GB', { weekday: 'long' }) : `in ${n} days`; };
  const calLine = () => { const s = S.cal.s, g = S.cal.g; const out = [];
    if (s && s[1] >= 4) out.push(`When you were certain, you were right ${s[0]} of ${s[1]} times`);
    if (g && g[1] >= 4) out.push(`when guessing, ${g[0]} of ${g[1]}`);
    return out.length ? out.join('; ') + '.' : ''; };
  const plainQ = html => { const d = document.createElement('div'); d.innerHTML = html; d.querySelectorAll('.tex').forEach(t => { t.textContent = '$' + t.textContent + '$'; }); return d.textContent.replace(/\s+/g, ' ').trim().slice(0, 700); };
  // put a question into Hamilton's box for the student to send or edit; it does not send by itself
  function askHam(text) {
    const b = document.getElementById('hamBtn'), inp = document.getElementById('hamIn');
    if (!b || !inp) { toast('Hamilton is not available on this screen.'); return; }
    if (b.getAttribute('aria-expanded') !== 'true') b.click();
    setTimeout(() => { inp.value = text; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); try { inp.setSelectionRange(text.length, text.length); } catch (e) { } }, 120);
  }
  const hasHam = () => !!document.getElementById('hamBtn');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // one from each lesson in turn, so a session mixes topics rather than running one lesson's questions in a row (interleaving)
  const interleave = (ids, n) => { const g = new Map(); ids.forEach(id => { const k = id.split('#')[0]; if (!g.has(k)) g.set(k, []); g.get(k).push(id); });
    const lists = [...g.values()], out = []; while (out.length < n && lists.some(l => l.length)) lists.forEach(l => { if (l.length && out.length < n) out.push(l.shift()); }); return out; };
  const ICON = {
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  const coverOf = c => c.cover || `<ol class="ecover-list" aria-hidden="true">${c.topics.map(t => `<li>${esc(short(t.title))}</li>`).join('')}</ol>`;
  const needList = ks => ks.map(k => `<a href="#courses/${k}">${esc(titleOf(k))}</a>`).join(', ');

  /* ---------- search: find the lesson for what a student is building or stuck on ---------- */
  const STOP = new Set('a an and are as at be but by can do does for from get got how i if in is it its make making me my need of on or so that the this to too use using want what when where which why will with you your build building built wont doesnt dont keeps keep help'.split(' '));
  const stem = w => w.length > 4 ? w.replace(/(ings|ing|ers|er|ies|es|s|ed)$/, '') : w;
  const toks = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(stem);
  function find(text, n = 6) {
    if (!IDX) return [];
    const q = ' ' + String(text).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ') + ' ', qt = new Set(toks(text)); if (!qt.size) return [];
    const out = [];
    IDX.disciplines.forEach(c => c.topics.forEach(t => {
      if (t.planned) return;
      let s = 0; const why = [];
      const phrase = (list, w, label) => list.forEach(p => { const pp = ' ' + p.replace(/[^a-z0-9 ]+/g, ' ') + ' '; if (p.length > 2 && q.includes(pp)) { s += w + p.split(' ').length; if (label && why.length < 2) why.push(label + p); } });
      phrase(t.keywords, 6); phrase(t.builds, 5, 'Used in: ');
      const field = (str, w) => { const ft = new Set(toks(str)); qt.forEach(x => { if (ft.has(x)) s += w; }); };
      field(t.title, 4); field(t.keywords.join(' '), 3); field(t.builds.join(' '), 2.5); field((t.terms || []).join(' '), 2); field((t.heads || []).join(' '), 1.5); field(t.summary, 1); field(c.title, 1);
      if (s >= 4) out.push({ c, t, s, why: why[0] || '' });
    }));
    return out.sort((a, b) => b.s - a.s).slice(0, n);
  }
  const resultRow = r => { const m = missing(r.c, r.t);
    return `<a class="eres" href="#courses/${r.c.id}/${r.t.id}"><span class="eres-c">${esc(r.c.title)}</span><b>${esc(r.t.title)}</b><span class="eres-s">${esc(r.t.summary)}</span>${r.why ? `<span class="eres-w">${esc(r.why)}</span>` : ''}<span class="eres-st">${done(K(r.c.id, r.t.id)) ? ICON.tick + 'Done' : m.length ? 'Recommended first: ' + esc(titleOf(m[0])) + (m.length > 1 ? ` and ${m.length - 1} more` : '') : 'Ready for you'}</span></a>`; };

  /* ---------- pages ---------- */
  const root = () => $('#v-courses');
  async function render() {
    const el = root(); if (!el) return;
    sync();
    const sub = (location.hash.slice(1).match(/^courses\/?(.*)$/) || [])[1] || '';
    if (!IDX) { el.innerHTML = '<div class="wrap eng-wait"><p>Opening the Engineering courses…</p></div>';
      try { IDX = await getIndex(); } catch (e) { setTimeout(() => { const r = el.querySelector('[data-retry]'); if (r) r.onclick = ev => { ev.preventDefault(); render(); }; }); el.innerHTML = `<div class="wrap eng-wait"><p>The Engineering courses could not be loaded. Check your connection, then <a href="#courses" data-retry>try again</a>.</p></div>`; return; } }
    const [cid, tid] = sub.split('/');
    if (cid === 'review') return review(el, tid && C(tid) ? tid : null);
    if (cid && C(cid) && tid && T(cid, tid) && T(cid, tid).planned) { toast(`"${short(T(cid, tid).title)}" is still being written. Here is the rest of the course.`); return course(el, C(cid)); }
    if (cid && C(cid) && tid && T(cid, tid)) return lesson(el, C(cid), T(cid, tid));
    if (cid && C(cid)) return course(el, C(cid));
    hub(el);
  }

  let prefill = null;
  function hub(el) {
    const ds = IDX.disciplines, all = ds.flatMap(d => d.topics).filter(t => !t.planned), planned = ds.flatMap(d => d.topics).length - all.length, sum = k => all.reduce((a, t) => a + (t.counts[k] || 0), 0);
    const found = ds.find(d => d.id === 'foundations'), fields = ds.filter(d => d.id !== 'foundations');
    const last = S.last && byKey(S.last) ? S.last : null;
    el.innerHTML = `<div class="eng">
      <div class="wrap">
        <div class="ehero night">
          <div class="ehero-txt">
            <span class="tag">Go beyond school</span>
            <h1>Engineering courses</h1>
            <p class="lead">University-level courses for students who want to go further than their school projects. Start with Foundations, then open the field you love. Every lesson ties the theory to real machines, structures and devices, and every question is marked as you go.</p>
            <form class="esearch" id="engSearch" role="search" autocomplete="off">
              ${ICON.search}<input id="engQ" type="search" placeholder="What are you building, or stuck on?" aria-label="Search the Engineering lessons">
            </form>
            <div class="eres-list" id="engRes" aria-live="polite"></div>
          </div>
          <dl class="estats">
            <div><dt>Courses</dt><dd>${ds.length}</dd></div><div><dt>Lessons${planned ? ` <small>${planned} more on the way</small>` : ''}</dt><dd>${all.length}</dd></div>
            <div><dt>Worked examples</dt><dd>${sum('examples')}</dd></div><div><dt>Marked questions</dt><dd>${sum('questions')}</dd></div>
          </dl>
        </div>
        ${last ? (() => { const [c] = last.split('/'), t = byKey(last); return `<a class="econt card" href="#courses/${last}"><span>Continue where you left off</span><b>${esc(C(c).title)}: ${esc(short(t.title))}</b>${ICON.arrow}</a>`; })() : ''}
        ${rvCard()}
        <div class="ehint card"><div><h2>Stuck, or not sure where to start?</h2><p>Ask Hamilton. It knows every lesson here and your progress, can explain a step another way, and can open the right lesson for what you are building.</p></div><button class="btn small" type="button" data-askham>Ask Hamilton</button></div>
        ${found ? `<section class="efound">
          <div class="esec-head"><h2>Start here: Foundations</h2><p>Every field below builds on some of these. We recommend starting here, but every course is open. Already know a topic? Take its short test from any course page.</p></div>
          <a class="ecard wide" href="#courses/foundations"><div class="ecover night">${coverOf(found)}</div>
            <div class="ebody"><h3>${esc(found.title)}</h3><p>${esc(found.tagline)}</p>
              <ol class="emini">${found.topics.map(t => `<li class="${done(K('foundations', t.id)) ? 'ok' : t.planned ? 'soon' : ''}">${done(K('foundations', t.id)) ? ICON.tick : ''}${esc(short(t.title))}</li>`).join('')}</ol>
              ${meter(found)}</div></a></section>` : ''}
        <section>
          <div class="esec-head"><h2>Choose a field</h2><p>Each course has six long lessons that build on each other. Every course is open; each one shows what we recommend you know first.</p></div>
          <div class="egrid">${fields.map(card).join('')}</div>
        </section>
        <section class="ehow">
          <div class="esec-head"><h2>How these courses teach</h2><p>Each tool here comes from learning research that has been tested in classrooms and labs. Rereading and highlighting feel productive but do little; testing yourself and spacing your practice do the most (Dunlosky and colleagues, 2013).</p></div>
          <ol class="ehow-list">
            <li><b>Guess before you read</b><span>Each lesson opens with one question to try before you know the answer. A wrong guess still helps you remember the lesson.</span><cite>Richland, Kornell and Kao, 2009</cite></li>
            <li><b>Recall checks</b><span>After each section, write what you remember, then compare it with the key ideas. Pulling ideas from memory beats reading them again.</span><cite>Roediger and Karpicke, 2006</cite></li>
            <li><b>Try worked examples first</b><span>Solutions open one step at a time, so you predict each step before you see it and explain it to yourself.</span><cite>Chi and colleagues, 1989; Sweller and Cooper, 1985</cite></li>
            <li><b>Say how sure you are</b><span>Rate your confidence before you answer. Mistakes you were certain about are the ones you learn most from, so they come back first.</span><cite>Butterfield and Metcalfe, 2001</cite></li>
            <li><b>Spaced review</b><span>Every question you answer comes back: wrong ones the next day, right ones after 3, 7, 14, 30 and 60 days. Short sessions spread out beat one long one.</span><cite>Cepeda and colleagues, 2006</cite></li>
            <li><b>Mixed practice</b><span>Practice sessions shuffle questions from different lessons, so you learn to pick the right method, not only to use it.</span><cite>Rohrer and Taylor, 2007</cite></li>
          </ol>
        </section>
        <section class="ecmp">
          <div class="esec-head"><h2>How this compares</h2><p>Other sites each do something well. This is what you get here, and where they still lead.</p></div>
          <div class="ecmp-scroll"><table class="ecmp-t">
            <thead><tr><th scope="col"><span class="sr">Site</span></th><th scope="col">Level</th><th scope="col">Your answers</th><th scope="col">Cost</th></tr></thead>
            <tbody>
              <tr class="us"><th scope="row">Lagrangian Courses</th><td data-l="Level">University engineering, written for school students</td><td data-l="Your answers">Every answer marked at once, calculations included, then spaced review and mixed practice</td><td data-l="Cost">Free</td></tr>
              <tr><th scope="row">MIT OpenCourseWare</th><td data-l="Level">Real MIT university courses</td><td data-l="Your answers">Problem sets with solutions; nothing is marked for you</td><td data-l="Cost">Free</td></tr>
              <tr><th scope="row">Khan Academy</th><td data-l="Level">Mostly school level</td><td data-l="Your answers">Marked practice and a mastery system</td><td data-l="Cost">Free; its AI tutor may cost extra</td></tr>
              <tr><th scope="row">Brilliant</th><td data-l="Level">Interactive puzzles, school to early university</td><td data-l="Your answers">Marked interactive problems</td><td data-l="Cost">A few lessons free, then a paid plan</td></tr>
              <tr><th scope="row">Coursera</th><td data-l="Level">University courses on video</td><td data-l="Your answers">Graded quizzes and assignments</td><td data-l="Cost">Many free to audit; certificates are paid</td></tr>
            </tbody></table></div>
          <p class="note">Where we add to them: depth like MIT's notes, with every answer checked; a live lab in every lesson; and Hamilton, which knows your progress and gives a hint before an answer. Where others still lead: Khan Academy and Coursera have video lectures, and Coursera gives certificates.</p>
        </section>
      </div></div>`;
    const q = $('#engQ'), res = $('#engRes');
    const run = () => { const v = q.value.trim(); if (!v) { res.innerHTML = ''; return; } const r = find(v);
      res.innerHTML = r.length ? r.map(resultRow).join('') : `<p class="eres-none">No lesson matches "${esc(v)}" yet. Try the name of the thing you are building, or a word like "lift", "torque", "battery" or "PID".</p>`; };
    q.addEventListener('input', run); $('#engSearch').addEventListener('submit', e => { e.preventDefault(); run(); const a = res.querySelector('a'); if (a) a.focus(); });
    if (prefill) { q.value = prefill; prefill = null; run(); }
    const ah = el.querySelector('[data-askham]'); if (ah) ah.onclick = () => { const b = document.getElementById('hamBtn'); if (b) b.click(); };
  }
  function rvCard() {
    const due = dueIds().length, nd = nextDue();
    if (!rvIds().length) return '';
    return `<div class="erv-card card"><div><h2>${due ? `${plural(due, 'question')} to review today` : 'Review is up to date'}</h2>
      <p>${due ? `About ${Math.max(2, Math.round(Math.min(due, SESSION) * 0.8))} minutes for the first ${Math.min(due, SESSION)}. Questions you answered before come back at growing gaps, so you keep what you learned.` : `Nothing is due. The next questions come back ${whenDay(nd)}.`}</p>
      ${calLine() ? `<p class="erv-cal">${calLine()}</p>` : ''}</div>
      ${due ? '<a class="btn small" href="#courses/review">Start the review</a>' : ''}</div>`;
  }
  function meter(c) { const n = courseDone(c), w = live(c).length, p = Math.round(100 * n / c.topics.length);
    return `<div class="emeter" role="img" aria-label="${n} of ${c.topics.length} lessons done"><i style="width:${p}%"></i></div><span class="emeter-t">${n} of ${c.topics.length} lessons done · ${w < c.topics.length ? `${w} ready, ${c.topics.length - w} being written` : hours(mins(c))}</span>`; }
  function card(c) { const m = courseMissing(c);
    return `<a class="ecard" href="#courses/${c.id}"><div class="ecover night">${coverOf(c)}</div>
      <div class="ebody"><h3>${esc(c.title)}</h3><p>${esc(c.tagline)}</p>
      ${m.length ? `<p class="erec">Recommended first: ${m.map(k => esc(titleOf(k))).join(', ')}</p>` : ''}
      ${meter(c)}</div></a>`; }

  const started = c => c.topics.filter(t => !t.planned && (done(K(c.id, t.id)) || Object.keys(S.q[K(c.id, t.id)] || {}).length));
  function course(el, c) {
    const m = courseMissing(c), stages = []; c.topics.forEach(t => { const s = stages[stages.length - 1]; if (s && s.name === t.stage) s.list.push(t); else stages.push({ name: t.stage, list: [t] }); });
    let n = 0;
    el.innerHTML = `<div class="eng"><div class="wrap">
      <nav class="ecrumbs" aria-label="Breadcrumb"><a href="#courses">Courses</a><span>/</span><b>${esc(c.title)}</b></nav>
      <header class="ecourse">
        <div class="ecourse-txt"><h1>${esc(c.title)}</h1><p class="lead">${esc(c.tagline)}</p><div class="eintro">${c.intro}</div>
          ${c.requires.length ? `<div class="ereq"><h2>Recommended before you start</h2><ul>${c.requires.map(k => `<li class="${done(k) ? 'ok' : ready(k) ? '' : 'soon'}">${done(k) ? ICON.tick : ''}<a href="#courses/${k}">Foundations: ${esc(titleOf(k))}</a>${!ready(k) ? '<small>being written</small>' : done(k) ? '' : `<button class="etest-btn" type="button" data-test="${k}">Test out</button>`}</li>`).join('')}</ul>
            ${m.length ? `<p class="note">The whole course is open now. These are the Foundations lessons it uses. If you already know one, take its short test to mark it done.</p>` : ''}</div>` : ''}
          ${meter(c)}
          ${started(c).length >= 2 ? `<div class="emix"><a class="btn small ghost" href="#courses/review/${c.id}">Mixed practice</a><span>${SESSION} questions shuffled from the ${started(c).length} lessons you have worked on</span></div>` : ''}
        </div>
        <div class="ecover night big">${coverOf(c)}</div>
      </header>
      ${stages.map(s => `<section class="estage"><h2>${esc(s.name)}</h2><div class="erows">${s.list.map(t => row(c, t, ++n)).join('')}</div></section>`).join('')}
      ${c.builds && c.builds.length ? `<section class="ebuilds"><h2>Things people build with this</h2><div class="chips">${c.builds.map(b => `<button class="chip" type="button" data-q="${esc(b)}">${esc(b)}</button>`).join('')}</div></section>` : ''}
    </div></div>`;
    el.querySelectorAll('.ebuilds .chip').forEach(b => b.addEventListener('click', () => { prefill = b.dataset.q; location.hash = R0; }));
    wireTests(el, () => course(el, c));
  }
  function row(c, t, n) { const k = K(c.id, t.id), m = t.prereq.filter(x => ready(x) && !done(x)), st = done(k) ? 'ok' : m.length ? 'rec' : 'open'; // the course page already lists the Foundations it uses
    if (t.planned) return `<div class="erow soon"><b class="erow-n">${n}</b><div class="erow-b"><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p>${t.prereq.length ? `<span class="erow-m">Builds on ${t.prereq.map(x => esc(titleOf(x))).join(', ')}</span>` : ''}</div><span class="erow-st">Being written</span></div>`;
    return `<a class="erow ${st}" href="#courses/${k}"><b class="erow-n">${st === 'ok' ? ICON.tick : n}</b>
      <div class="erow-b"><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p><span class="erow-real">${esc(t.real)}</span>
      <span class="erow-m">${t.minutes} min · ${plural(t.counts.sections, 'section')} · ${plural(t.counts.examples, 'worked example')} · ${plural(t.counts.questions, 'question')}</span>
      ${st === 'rec' ? `<span class="erow-need">Recommended first: ${m.map(x => esc(titleOf(x))).join(', ')}</span>` : ''}</div>
      <span class="erow-st">${st === 'ok' ? 'Done' : 'Open'}</span></a>`; }

  /* ---------- a lesson ---------- */
  let spy = null, current = null;
  async function lesson(el, c, t) {
    const k = K(c.id, t.id), m = missing(c, t), idx = c.topics.indexOf(t), prev = c.topics.slice(0, idx).reverse().find(x => !x.planned), next = c.topics.slice(idx + 1).find(x => !x.planned);
    el.innerHTML = '<div class="wrap eng-wait"><p>Opening the lesson…</p></div>';
    let D; try { D = (await getCourse(c.id))[t.id]; } catch (e) { el.innerHTML = `<div class="wrap eng-wait"><p>This lesson could not be loaded. <a href="#courses/${c.id}">Back to ${esc(c.title)}</a></p></div>`; return; }
    try { await getExpr(); } catch (e) { }
    if (location.hash.slice(1) !== HP + '/' + k) return; // the student moved on while it loaded
    S.last = k; save();
    const qs = D.questions, marked = qs.filter(q => q.type !== 'open'), heads = D.sections.map(s => s.title), pq = pickPre(qs);
    curTerms = D.terms.length;
    const toc = [...heads.map((h, i) => [`s${i + 1}`, h]), ['lab', 'Explore it'], ['formulas', 'Formulas to know'], ['watch', 'Watch out'], ['questions', `Check yourself (${qs.length})`], ['terms', 'Key terms']];
    el.innerHTML = `<div class="eng elesson-wrap"><div class="elesson">
      <aside class="elnav" aria-label="${esc(c.title)} lessons"><a class="elnav-c" href="#courses/${c.id}">${esc(c.title)}</a>
        <ol>${c.topics.map((x, i) => { const kk = K(c.id, x.id), st = done(kk) ? 'ok' : ''; if (x.planned) return `<li><span class="soon" title="Being written"><i>${i + 1}</i>${esc(short(x.title))}</span></li>`; return `<li><a class="${x === t ? 'on' : ''} ${st}" href="#courses/${kk}"><i>${st === 'ok' ? ICON.tick : i + 1}</i>${esc(short(x.title))}</a></li>`; }).join('')}</ol>
        <a class="elnav-all" href="#courses">All courses</a></aside>
      <article class="elmain">
        <nav class="ecrumbs" aria-label="Breadcrumb"><a href="#courses">Courses</a><span>/</span><a href="#courses/${c.id}">${esc(c.title)}</a><span>/</span><b>Lesson ${idx + 1}</b></nav>
        <header class="elhead"><span class="tag">${esc(t.stage)}</span><h1>${esc(t.title)}</h1>
          <p class="elmeta">${t.minutes} min · ${plural(D.sections.length, 'section')} · ${plural(t.counts.examples, 'worked example')} · ${plural(qs.length, 'question')} · live lab</p></header>
        <div class="efirst"><h2>First look</h2>${D.first}<p class="efirst-real"><b>Real world:</b> ${esc(t.real)}</p>${pq ? preBox(pq) : ''}</div>
        ${m.length ? recBox([...m.filter(x => t.prereq.includes(x)), ...m.filter(x => !t.prereq.includes(x))], c) : ''}
        <div class="eprog card" id="elProg"></div>
        ${D.sections.map((s, i) => `<section class="elsec" id="s${i + 1}"><h2><i>${i + 1}</i>${esc(s.title)}</h2>${s.html}</section>`).join('')}
        <section class="elsec" id="lab"><h2>Explore it</h2><p class="note">Live on your device. Drag the sliders and watch the numbers and the graph change.</p><div id="elLab"></div></section>
        <section class="elsec" id="formulas"><h2>Formulas to know</h2><div class="eforms">${D.formulas.map(f => `<div class="eform">${f.tex}<p>${f.note}</p></div>`).join('')}</div></section>
        <section class="elsec" id="watch"><h2>Watch out</h2><ul class="ewatch">${D.watch.map(w => `<li>${w}</li>`).join('')}</ul></section>
        <section class="elsec" id="questions"><h2>Check yourself</h2>
          <p class="note">${qs.length} questions, easiest first. Multiple-choice answers lock when you pick one. Numbers are checked within a small tolerance, and you can type a calculation such as <code>0.5*1.2*7^2</code>. Get ${Math.ceil(PASS * marked.length)} of the ${marked.length} marked questions right to complete the lesson.</p>
          <ol class="eqs" id="elQs"></ol>
          <div class="ecomplete card" id="elDone"></div></section>
        <section class="elsec" id="terms"><h2>Key terms</h2><dl class="eterms">${D.terms.map(x => `<div><dt>${esc(x.term)}</dt><dd>${x.def}</dd></div>`).join('')}</dl>${S.wexAll ? '<p class="note">Worked solutions show in full. <button class="elink" type="button" data-wexstep>Open them one step at a time again</button></p>' : ''}</section>
        <nav class="eprevnext">${prev ? `<a href="#courses/${K(c.id, prev.id)}"><span>Previous</span><b>${esc(short(prev.title))}</b></a>` : '<span></span>'}${next ? `<a class="nx" href="#courses/${K(c.id, next.id)}"><span>Next</span><b>${esc(short(next.title))}</b></a>` : `<a class="nx" href="#courses/${c.id}"><span>Back to</span><b>${esc(c.title)}</b></a>`}</nav>
      </article>
      ${`<aside class="eltoc" aria-label="In this lesson"><b>In this lesson</b><ol>${toc.map(([id, h]) => `<li><button type="button" data-go="${id}">${esc(h)}</button></li>`).join('')}</ol>
        <button class="btn small ghost" type="button" data-go="questions">Jump to the questions</button></aside>`}
    </div></div>`;
    typeset(el);
    wireTests(el, () => lesson(el, c, t));
    el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const s = document.getElementById(b.dataset.go); if (s) s.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }));
    $('#elLab').appendChild(makeLab(D.lab));
    if (pq) wirePre(k, pq);
    const ws = el.querySelector('[data-wexstep]'); if (ws) ws.onclick = () => { S.wexAll = false; save(); lesson(el, c, t); };
    tryFirst(el, t);
    recallChecks(el, D.terms);
    drawQuestions(k, qs, marked);
    // which section is on screen
    if (spy) spy.disconnect();
    const links = new Map([...el.querySelectorAll('.eltoc [data-go]')].filter(b => b.closest('li')).map(b => [b.dataset.go, b]));
    spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(b => b.classList.remove('on')); const b = links.get(e.target.id); if (b) b.classList.add('on'); } }), { rootMargin: '-90px 0px -65% 0px' });
    el.querySelectorAll('.elsec').forEach(s => spy.observe(s));
    current = k;
  }
  let curTerms = 0;
  // one conceptual question from the middle of the lesson, tried before reading (the pretesting effect)
  function pickPre(qs) { const m = qs.map((q, i) => [q, i]).filter(([q, i]) => q.type === 'mcq' && i >= qs.length * 0.2 && i <= qs.length * 0.75);
    const p = m.find(([q]) => !/\d/.test(q.text.replace(/<[^>]+>/g, ''))) || m[0]; return p ? p[0] : null; }
  function preBox(q) {
    return `<div class="epre" id="elPre"><div class="epre-h"><b>Make a guess first</b><span>Try this before you read. A guess, even a wrong one, helps you remember the lesson. It does not count towards your score.</span></div>
      <div class="eq-text">${q.text}</div><div class="eopts">${q.opts.map((o, j) => `<button type="button" class="eopt" data-j="${j}"><i>${'ABCD'[j]}</i><span>${o.t}</span></button>`).join('')}</div><p class="epre-fb" aria-live="polite"></p></div>`;
  }
  function wirePre(k, q) {
    const box = $('#elPre'), fb = box.querySelector('.epre-fb');
    const show = j => { box.querySelectorAll('.eopt').forEach((b, i) => { b.disabled = true; b.classList.toggle('picked', i === j); });
      fb.innerHTML = `You guessed ${'ABCD'[j]}. Keep it in mind as you read. The same question comes back as <a href="#" data-goq>question ${q.n}</a> at the end, where you can check it.`;
      fb.querySelector('[data-goq]').onclick = e => { e.preventDefault(); const li = document.querySelector(`#elQs [data-n="${q.n}"]`); if (li) li.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); }; };
    if (S.pre[k] != null) show(S.pre[k]);
    box.querySelectorAll('.eopt').forEach(b => b.addEventListener('click', () => { if (S.pre[k] != null) return; S.pre[k] = +b.dataset.j; save(); show(S.pre[k]); }));
  }
  // worked examples: the problem shows, the solution opens one step at a time (self-explanation, then the faded example)
  function tryFirst(el, t) {
    let first = true;
    el.querySelectorAll('.elsec .wex').forEach(w => {
      const kids = [...w.children].filter(x => x.tagName !== 'H4'); if (!kids.length || kids[0].tagName !== 'P') return;
      let i = 1; while (i < kids.length && kids[i].matches('figure, .efig, .etable, table')) i++;
      const groups = []; kids.slice(i).forEach(x => { if (groups.length && !x.matches('p, h4, h5, aside')) groups[groups.length - 1].push(x); else groups.push([x]); });
      if (groups.length < 2 || S.wexAll) return;
      groups.flat().forEach(x => x.hidden = true);
      const title = (w.querySelector('h4') || {}).textContent || 'this worked example';
      const bar = document.createElement('div'); bar.className = 'ewex-bar'; w.appendChild(bar);
      let shown = 0; const pref = first; first = false;
      const open = n => { for (; shown < n; shown++) groups[shown].forEach(x => x.hidden = false); draw(); };
      const draw = () => {
        if (shown >= groups.length) { bar.innerHTML = `<p>Could you explain every step to a friend? If one is not clear, ask about it.</p>${hasHam() ? '<button class="elink" type="button" data-wham>Ask Hamilton about a step</button>' : ''}`;
          const h = bar.querySelector('[data-wham]'); if (h) h.onclick = () => askHam(`In the worked example "${title.replace(/^Worked example \d+/, '').trim()}" in ${short(t.title)}, I don't understand this step: `); return; }
        bar.innerHTML = `<p>${shown ? 'Before the next step, say what you think it will be.' : 'Try it yourself first, then check one step at a time.'}</p>
          <div class="ewex-b"><button class="btn small" type="button" data-next>${shown ? 'Show the next step' : 'Show the first step'}<span>${shown + 1} of ${groups.length}</span></button><button class="elink" type="button" data-all>Show the whole solution</button></div>
          ${pref && !shown ? '<label class="ewex-pref"><input type="checkbox" data-pref> Always show worked solutions in full</label>' : ''}`;
        bar.querySelector('[data-next]').onclick = () => { open(shown + 1); const x = groups[shown - 1][0]; x.setAttribute('tabindex', '-1'); x.focus({ preventScroll: true }); };
        bar.querySelector('[data-all]').onclick = () => open(groups.length);
        const p = bar.querySelector('[data-pref]'); if (p) p.onchange = () => { S.wexAll = p.checked; save(); if (p.checked) { el.querySelectorAll('.wex [hidden]').forEach(x => x.hidden = false); el.querySelectorAll('.ewex-bar').forEach(b => b.remove()); toast('Worked solutions will show in full. Turn this back on from any lesson\'s Key terms section.'); } };
      };
      draw();
    });
  }
  // after each section: write what you remember, then tick the key ideas you got (free recall)
  function recallChecks(el, terms) {
    el.querySelectorAll('.elsec').forEach(sec => {
      if (!/^s\d+$/.test(sec.id)) return;
      // cues, best first: the section's bold ideas, key-idea boxes, its sub-headings, then the lesson's key terms it uses
      const seen = new Set(), ideas = [], txt = sec.textContent.toLowerCase();
      const add = (label, target) => { const t = label.replace(/\s+/g, ' ').trim().replace(/[.:]$/, ''), key = t.toLowerCase();
        if (t.length < 3 || t.length > 64 || /[,;]$/.test(t) || /^(key idea|in real life|try it|watch out|note|example|set up)$|^(stage|rule|step|case|part) \w+\b/i.test(t) || seen.has(key) || [...seen].some(x => x.includes(key) || key.includes(x))) return; seen.add(key); ideas.push({ t, el: target }); };
      sec.querySelectorAll('b').forEach(b => { if (b.closest('.wex, figure, .etable, table, h2, h4') || b.classList.contains('call-k')) return; const call = b.closest('.call'); if (call && !call.matches('.key, .def')) return; add(b.textContent, b); });
      sec.querySelectorAll('h4.sub').forEach(h => add(h.textContent.split(':')[0], h));
      (terms || []).forEach(x => { const term = x.term.toLowerCase(); if (!txt.includes(term)) return;
        const where = [...sec.querySelectorAll('p, li')].find(e => !e.closest('.wex, .erecall') && e.textContent.toLowerCase().includes(term)); if (where) add(x.term, where); });
      if (ideas.length < 2) return;
      const list = ideas.slice(0, 7), title = (sec.querySelector('h2') || {}).textContent || '';
      const box = document.createElement('div'); box.className = 'erecall';
      box.innerHTML = `<div class="erecall-h"><b>Recall check</b><span>Look away and write the main ideas of this section from memory. Pulling them out of memory makes them stick far better than reading them again.</span></div>
        <button class="btn small ghost" type="button" data-r0>Try it, about a minute</button>
        <div class="erecall-b" hidden><textarea rows="3" placeholder="What do you remember about ${esc(title.replace(/^\d+/, ''))}?" aria-label="What you remember"></textarea>
          <button class="btn small" type="button" data-r1>Compare with the section</button>
          <div class="erecall-l" hidden><p>Tick the ideas you wrote down.</p><ul>${list.map((b, i) => `<li><label><input type="checkbox" data-i="${i}"> ${esc(b.t)}</label><button class="elink" type="button" data-see="${i}">See it</button></li>`).join('')}</ul><p class="erecall-r" aria-live="polite"></p></div></div>`;
      sec.appendChild(box);
      const body = box.querySelector('.erecall-b'), res = box.querySelector('.erecall-r');
      box.querySelector('[data-r0]').onclick = e => { e.target.remove(); body.hidden = false; body.querySelector('textarea').focus(); };
      box.querySelector('[data-r1]').onclick = e => { e.target.remove(); box.querySelector('.erecall-l').hidden = false; tally(); };
      const tally = () => { const n = box.querySelectorAll('input:checked').length;
        res.textContent = n === list.length ? `All ${n}. That section is yours.` : `${n} of ${list.length}. Use "See it" to reread the ones you missed, then try again tomorrow.`; };
      box.querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = tally);
      box.querySelectorAll('[data-see]').forEach(b => b.onclick = () => { const t = list[+b.dataset.see].el; t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); t.classList.add('eflash'); setTimeout(() => t.classList.remove('eflash'), 2400); });
    });
  }
  // what we recommend knowing first, with a way to show you already do
  function recBox(m, c) {
    return `<div class="erecbox"><div><b>Recommended first</b><p>This lesson builds on ${needList(m)}. You can read it now. If you already know ${m.length > 1 ? 'those topics' : 'that topic'}, take a short test to mark ${m.length > 1 ? 'them' : 'it'} done.</p></div>
      <div class="erecbox-b">${m.slice(0, 3).map(k => `<button class="etest-btn" type="button" data-test="${k}">Test out of ${esc(titleOf(k))}</button>`).join('')}${m.length > 3 ? `<a class="elink" href="#courses/${c.id}">The other ${m.length - 3} on the course page</a>` : ''}</div></div>`;
  }
  function wireTests(scope, after) { scope.querySelectorAll('[data-test]').forEach(b => b.addEventListener('click', () => testOut(b.dataset.test, after))); }

  /* ---------- test out: show you already know a lesson ---------- */
  const TEST_N = 6, TEST_PASS = 5;
  async function testOut(k, after) {
    const [cid, tid] = k.split('/'), t = byKey(k); if (!t) return;
    let D; try { D = (await getCourse(cid))[tid]; } catch (e) { toast('The test could not be loaded. Check your connection and try again.'); return; }
    // spread the picks across the lesson so the test covers it from start to finish, easiest to hardest
    const pool = D.questions.filter(q => q.type !== 'open'), pick = [];
    for (let i = 0; i < Math.min(TEST_N, pool.length); i++) pick.push(pool[Math.floor((i + 0.5) * pool.length / Math.min(TEST_N, pool.length))]);
    const need = Math.min(TEST_PASS, pick.length), ans = {};
    const wrap = document.createElement('div'); wrap.className = 'etest-wrap';
    wrap.innerHTML = `<div class="etest" role="dialog" aria-modal="true" aria-labelledby="etestH">
      <header><div><span class="tag">Test out</span><h2 id="etestH">${esc(t.title)}</h2><p>${pick.length} questions from across the lesson. Get ${need} right and it counts as done, so the lessons that build on it stop recommending it. Each question has one try.</p></div>
        <button class="etest-x" type="button" aria-label="Close the test">×</button></header>
      <ol class="eqs">${pick.map((q, i) => `<li class="eqi" data-i="${i}" data-n="${q.n}"><div class="eq-top"><b>${i + 1}</b><span>${q.type === 'mcq' ? 'Multiple choice' : 'Calculate'}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>
        ${q.type === 'mcq' ? `<div class="eopts">${q.opts.map((o, j) => `<button type="button" class="eopt" data-j="${j}"><i>${'ABCD'[j]}</i><span>${o.t}</span></button>`).join('')}</div>`
          : `<form class="enum"><input type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer to question ${i + 1}">${q.unit ? `<span class="eunit">${esc(q.unit)}</span>` : ''}<button class="btn small" type="submit">Submit</button><p class="enum-fb" aria-live="polite"></p></form>`}
        <div class="ewhy" hidden><b>Solution</b>${q.why}</div></li>`).join('')}</ol>
      <footer class="etest-foot" aria-live="polite"></footer></div>`;
    try { await getExpr(); } catch (e) { }
    root().appendChild(wrap); typeset(wrap);
    const close = () => { wrap.remove(); removeEventListener('keydown', onKey); }, onKey = e => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey); wrap.querySelector('.etest-x').onclick = close; wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    const foot = wrap.querySelector('.etest-foot');
    const mark = (i, ok) => { ans[i] = ok; schedule(k + '#' + pick[i].n, ok); save(); const li = wrap.querySelector(`[data-i="${i}"]`); li.classList.add(ok ? 'right' : 'wrong'); li.querySelector('.eq-res').textContent = ok ? 'Right' : 'Not right'; li.querySelector('.ewhy').hidden = false; paint(); };
    const paint = () => { const n = Object.keys(ans).length, right = Object.values(ans).filter(Boolean).length;
      if (n < pick.length) { foot.innerHTML = `<span>${n} of ${pick.length} answered · ${right} right</span>`; return; }
      if (right >= need) { S.done[k] = S.done[k] || Date.now(); S.tested = S.tested || {}; S.tested[k] = true; seedTerms(k, D.terms.length); save();
        foot.innerHTML = `<div><b>Passed: ${right} of ${pick.length}</b><p>${esc(short(t.title))} now counts as done.</p></div><button class="btn" type="button" data-close>Carry on</button>`; }
      else foot.innerHTML = `<div><b>${right} of ${pick.length} right</b><p>You needed ${need}. Working through the lesson is the quickest way to fill the gaps.</p></div><a class="btn ghost" href="#courses/${k}" data-close>Go to the lesson</a><button class="elink" type="button" data-close>Close</button>`;
      foot.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => { close(); if (after && b.tagName === 'BUTTON') after(); })); };
    pick.forEach((q, i) => { const li = wrap.querySelector(`[data-i="${i}"]`);
      if (q.type === 'mcq') li.querySelectorAll('.eopt').forEach(b => b.addEventListener('click', () => { if (i in ans) return; const j = +b.dataset.j;
        li.querySelectorAll('.eopt').forEach((x, jj) => { x.disabled = true; x.classList.toggle('ok', q.opts[jj].ok); x.classList.toggle('picked', jj === j); }); mark(i, !!q.opts[j].ok); }));
      else { const f = li.querySelector('form'), inp = f.querySelector('input'), fb = f.querySelector('.enum-fb');
        f.addEventListener('submit', e => { e.preventDefault(); if (i in ans) return; const raw = inp.value.trim().replace(/,/g, '').replace(/×/g, '*').replace(/−/g, '-'); if (!raw) return;
          let v; try { v = EngExpr.value(raw.replace(/\s*[a-zA-Z/%²³°Ωμ]+\s*$/, '') || raw, {}); } catch (x) { fb.textContent = 'Type a number, or a calculation using + - * / ^ and brackets.'; return; }
          const ok = Math.abs(v - q.ans) <= q.tol * 1.0001; inp.disabled = true; f.querySelector('button').disabled = true;
          fb.textContent = ok ? `Right: ${fmt(v)}${q.unit ? ' ' + q.unit : ''}.` : `Not right. The answer is ${fmt(q.ans)}${q.unit ? ' ' + q.unit : ''}.`; mark(i, ok); }); } });
    paint(); const first = wrap.querySelector('.eopt, input'); if (first) first.focus();
  }

  /* ---------- questions ---------- */
  function drawQuestions(k, qs, marked) {
    const st = S.q[k] = S.q[k] || {}, list = $('#elQs');
    const kind = { mcq: 'Multiple choice', num: 'Calculate', open: 'Explain' };
    list.innerHTML = qs.map(q => `<li class="eqi" data-n="${q.n}"><div class="eq-top"><b>${q.n}</b><span>${kind[q.type]}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>${q.type !== 'open' ? confRow() : ''}
      ${q.type === 'mcq' ? `<div class="eopts">${q.opts.map((o, i) => `<button type="button" class="eopt" data-i="${i}"><i>${'ABCD'[i]}</i><span>${o.t}</span></button>`).join('')}</div>`
        : q.type === 'num' ? `<form class="enum"><input type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer to question ${q.n}">${q.unit ? `<span class="eunit">${esc(q.unit)}</span>` : ''}<button class="btn small" type="submit">Check</button><button class="elink" type="button" data-show>Show answer</button><p class="enum-fb" aria-live="polite"></p></form>`
        : `<textarea rows="4" placeholder="Write your answer, then compare it with the mark scheme" aria-label="Your answer to question ${q.n}"></textarea><div class="eopen"><button class="btn small ghost" type="button" data-scheme>Show the mark scheme</button></div>`}
      <div class="ewhy" hidden><b>${q.type === 'open' ? 'Mark scheme' : 'Solution'}</b>${q.why}</div>${hasHam() ? '<button class="elink ehint-q" type="button" data-hint>Ask Hamilton for a hint</button>' : ''}</li>`).join('');
    typeset(list);
    const paint = () => {
      qs.forEach(q => { const li = list.querySelector(`[data-n="${q.n}"]`), s = st[q.n]; if (s == null) return; const res = li.querySelector('.eq-res'), why = li.querySelector('.ewhy');
        li.classList.toggle('right', s === 1); li.classList.toggle('wrong', s === 0); why.hidden = false;
        res.textContent = q.type === 'open' ? (s === 1 ? 'You marked it right' : 'You marked it not yet') : s === 1 ? 'Right' : 'Not right';
        if (q.type === 'mcq') li.querySelectorAll('.eopt').forEach((b, i) => { b.disabled = true; b.classList.toggle('ok', q.opts[i].ok); b.classList.toggle('picked', st['p' + q.n] === i); });
        if (q.type === 'open') { const r = li.querySelector('.eself'); if (r) r.remove(); }
        li.querySelectorAll('.econf .chip').forEach(b => b.disabled = true);
        hyper(li, s === 0 && st['c' + q.n] === 's');
      });
      const right = marked.filter(q => st[q.n] === 1).length, tried = qs.filter(q => st[q.n] != null).length, need = Math.ceil(PASS * marked.length), isDone = done(k);
      const prog = $('#elProg'); if (prog) prog.innerHTML = `<div><b>${isDone ? 'Lesson complete' : 'Your progress'}</b><span>${right} of ${need} right answers needed · ${tried} of ${qs.length} tried</span></div><div class="emeter"><i style="width:${Math.round(100 * Math.min(1, right / need))}%"></i></div><button class="btn small ghost" type="button" data-go2="questions">Questions</button>`;
      const pb = prog && prog.querySelector('[data-go2]'); if (pb) pb.onclick = () => document.getElementById('questions').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
      const box = $('#elDone');
      const cl = calLine();
      box.innerHTML = isDone ? `<div><b>Lesson complete</b><p>${unlockedBy(k)} Its questions will come back in your <a href="#courses/review">review</a> at growing gaps, so you keep it.${cl ? ' ' + cl : ''}</p></div><button class="elink" type="button" data-reset>Reset my answers</button>`
        : right >= need ? `<div><b>You have passed: ${right} of ${marked.length} right</b><p>Complete the lesson to record it. The lessons that build on it will stop recommending it.</p></div><button class="btn" type="button" data-complete>Complete lesson</button>`
          : `<div><b>${right} of ${need} right answers needed</b><p>Keep going. Every multiple-choice and calculation question counts.</p></div><button class="elink" type="button" data-reset>Reset my answers</button>`;
      const cb = box.querySelector('[data-complete]'); if (cb) cb.onclick = () => { const before = openKeys(); S.done[k] = Date.now(); seedTerms(k, curTerms); save(); const now = openKeys().filter(x => !before.includes(x));
        toast(now.length ? `Ready for you now: ${titleOf(now[0])}${now.length > 1 ? ` and ${now.length - 1} more` : ''}` : 'Lesson complete'); paint(); refreshNav(); };
      const rb = box.querySelector('[data-reset]'); if (rb) rb.onclick = () => { B.confirm('Clear your answers?', 'Your answers to this lesson\'s questions will be cleared.' + (isDone ? ' The lesson stays complete.' : ''), 'Clear').then(ok => { if (!ok) return; S.q[k] = {}; save(); drawQuestions(k, qs, marked); }); };
    };
    list.querySelectorAll('.eqi').forEach(li => { const q = qs.find(x => x.n === +li.dataset.n);
      if (q.type === 'mcq') li.querySelectorAll('.eopt').forEach(b => b.addEventListener('click', () => { if (st[q.n] != null) return; const i = +b.dataset.i; st['p' + q.n] = i; st[q.n] = q.opts[i].ok ? 1 : 0; note(k, q, !!q.opts[i].ok, st['c' + q.n]); save(); paint(); }));
      if (q.type === 'num') { const f = li.querySelector('form'), inp = f.querySelector('input'), fb = f.querySelector('.enum-fb');
        f.addEventListener('submit', e => { e.preventDefault(); const raw = inp.value.trim().replace(/,/g, '').replace(/×/g, '*').replace(/−/g, '-'); if (!raw) return;
          let v; try { v = EngExpr.value(raw.replace(/\s*[a-zA-Z/%²³°Ωμ]+\s*$/, '') || raw, {}); } catch (x) { fb.textContent = 'Type a number, or a calculation using + - * / ^ and brackets.'; return; }
          const ok = Math.abs(v - q.ans) <= q.tol * 1.0001; if (st[q.n] === 1 && !ok) return; if (st[q.n] == null) note(k, q, ok, st['c' + q.n]); st[q.n] = ok ? 1 : 0; save();
          fb.textContent = ok ? `Right: ${fmt(v)}${q.unit ? ' ' + q.unit : ''}.` : `Not right. You gave ${fmt(v)}. Check the units and each step, then try again, or show the answer.`; paint(); });
        li.querySelector('[data-show]').addEventListener('click', () => { if (st[q.n] == null) note(k, q, false, st['c' + q.n]); if (st[q.n] !== 1) st[q.n] = 0; save(); fb.textContent = `Answer: ${fmt(q.ans)}${q.unit ? ' ' + q.unit : ''}.`; paint(); }); }
      if (q.type === 'open') li.querySelector('[data-scheme]').addEventListener('click', e => { const why = li.querySelector('.ewhy'); why.hidden = false; e.target.remove();
        if (st[q.n] == null) { const r = document.createElement('div'); r.className = 'eself'; r.innerHTML = '<span>Compare your answer with the mark scheme. Did you make the main points?</span><button class="chip" type="button" data-y>Yes</button><button class="chip" type="button" data-n>Not yet</button>'; li.querySelector('.eopen').appendChild(r);
          r.querySelector('[data-y]').onclick = () => { st[q.n] = 1; note(k, q, true); save(); paint(); }; r.querySelector('[data-n]').onclick = () => { st[q.n] = 0; note(k, q, false); save(); paint(); }; } });
      li.querySelectorAll('.econf .chip').forEach(b => b.addEventListener('click', () => { if (st[q.n] != null) return; st['c' + q.n] = b.dataset.c; save(); li.querySelectorAll('.econf .chip').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
      if (st['c' + q.n]) li.querySelectorAll('.econf .chip').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.c === st['c' + q.n])));
      const hb = li.querySelector('[data-hint]'); if (hb) hb.onclick = () => askHam(`I'm on question ${q.n} of the lesson ${short(byKey(k).title)}: "${plainQ(q.text)}" Give me a hint for the next step, not the answer.`);
    });
    paint();
  }
  const confRow = () => `<div class="econf" role="group" aria-label="How sure are you?"><span>How sure are you?</span>${CONF.map(([c, t]) => `<button type="button" class="chip" data-c="${c}" aria-pressed="false">${t}</button>`).join('')}</div>`;
  function hyper(li, on) { let p = li.querySelector('.ehyper'); if (!on) { if (p) p.remove(); return; } if (p) return;
    p = document.createElement('p'); p.className = 'ehyper'; p.textContent = 'You were certain, and it was not right. Read the solution closely: mistakes like this are the ones you learn most from. It comes back in your review tomorrow.';
    li.querySelector('.ewhy').before(p); }

  /* ---------- review and mixed practice: one question at a time ---------- */
  async function review(el, cid) {
    const c = cid && C(cid);
    let ids;
    if (c) { // mixed practice: marked questions from the lessons of this course the student has worked on, shuffled across lessons
      const ls = started(c); if (ls.length < 2) { location.hash = R0 + '/' + c.id; return; }
      el.innerHTML = '<div class="wrap eng-wait"><p>Shuffling your questions…</p></div>';
      let D; try { D = await getCourse(c.id); } catch (e) { el.innerHTML = `<div class="wrap eng-wait"><p>The questions could not be loaded. <a href="#courses/${c.id}">Back to ${esc(c.title)}</a></p></div>`; return; }
      ids = interleave(shuffle(ls.flatMap(t => (D[t.id] ? D[t.id].questions : []).filter(q => q.type !== 'open').map(q => K(c.id, t.id) + '#' + q.n))), SESSION);
    } else {
      const due = dueIds().sort((a, b) => S.rv[a][2] - S.rv[b][2] || S.rv[a][1] - S.rv[b][1]);
      ids = interleave(due, SESSION);
    }
    const head = c ? `Mixed practice: ${c.title}` : 'Today\'s review';
    const lead = c ? 'Questions from different lessons, shuffled. Working out which method a question needs is half the skill, and mixing them trains it.'
      : 'Questions you answered before, from different lessons. Wrong answers come back tomorrow; right ones come back after a longer gap each time.';
    if (!ids.length) { const nd = nextDue();
      el.innerHTML = `<div class="eng"><div class="wrap erv"><nav class="ecrumbs" aria-label="Breadcrumb"><a href="#courses">Courses</a><span>/</span><b>Review</b></nav>
        <header class="erv-head"><h1>Nothing to review today</h1><p class="lead">${nd ? `Your next questions come back ${whenDay(nd)}. Short reviews spread over days keep more than one long session.` : 'Answer some questions in a lesson first. They will come back here at growing gaps so you keep what you learned.'}</p>
        <a class="btn" href="#courses${S.last && byKey(S.last) ? '/' + S.last : ''}">${S.last && byKey(S.last) ? 'Continue your lesson' : 'Choose a lesson'}</a></header></div></div>`; return; }
    el.innerHTML = '<div class="wrap eng-wait"><p>Getting your questions…</p></div>';
    const data = {}; try { await Promise.all([...new Set(ids.map(id => id.split('/')[0]))].map(x => getCourse(x).then(d => { data[x] = d; }))); await getExpr(); } catch (e) { el.innerHTML = '<div class="wrap eng-wait"><p>The review could not be loaded. Check your connection, then <a href="#courses">go back</a>.</p></div>'; return; }
    const items = ids.map(id => { const [k, n] = id.split('#'), [cc, tt] = k.split('/'), L = data[cc] && data[cc][tt]; if (!L) return null;
      if (n[0] === 't') { const x = L.terms[+n.slice(1)]; return x ? { id, k, term: x } : null; }
      const q = L.questions.find(z => z.n === +n); return q ? { id, k, q } : null; }).filter(Boolean);
    if (!items.length) { if (c) { location.hash = R0 + '/' + c.id; return; } ids.forEach(id => delete S.rv[id]); save(); return review(el, cid); }
    const log = [];
    el.innerHTML = `<div class="eng"><div class="wrap erv">
      <nav class="ecrumbs" aria-label="Breadcrumb"><a href="#courses">Courses</a><span>/</span>${c ? `<a href="#courses/${c.id}">${esc(c.title)}</a><span>/</span><b>Mixed practice</b>` : '<b>Review</b>'}</nav>
      <header class="erv-head"><h1>${esc(head)}</h1><p class="lead">${lead}</p></header>
      <div class="erv-bar"><div class="emeter"><i id="rvM"></i></div><span id="rvN"></span></div>
      <div id="rvCard"></div></div></div>`;
    const card = $('#rvCard');
    const step = i => {
      $('#rvM').style.width = Math.round(100 * i / items.length) + '%';
      $('#rvN').textContent = i < items.length ? `${i + 1} of ${items.length}` : `${items.length} of ${items.length}`;
      if (i >= items.length) return finish();
      const it = items[i], from = `<a href="#courses/${it.k}">${esc(C(it.k.split('/')[0]).title)}: ${esc(titleOf(it.k))}</a>`;
      let conf = null;
      const next = ok => { log.push({ it, ok, conf }); const nx = card.querySelector('.erv-next');
        nx.innerHTML = `<button class="btn" type="button">${i + 1 < items.length ? 'Next question' : 'See how you did'}</button>`; const b = nx.querySelector('button'); b.onclick = () => step(i + 1); b.focus({ preventScroll: true }); };
      if (it.term) {
        card.innerHTML = `<article class="eqi erv-q"><div class="eq-top"><b>${i + 1}</b><span>Key term from ${from}</span><em class="eq-res"></em></div>
          <div class="eq-text"><p>What does <b>${esc(it.term.term)}</b> mean? Say it or write it, then check.</p></div>
          <textarea rows="2" placeholder="Your definition" aria-label="Your definition"></textarea><div class="eopen"><button class="btn small ghost" type="button" data-show>Check</button></div>
          <div class="ewhy" hidden><b>Definition</b><p>${it.term.def}</p></div><div class="erv-next"></div></article>`;
        typeset(card);
        card.querySelector('[data-show]').onclick = e => { card.querySelector('.ewhy').hidden = false; const r = e.target.parentNode; r.innerHTML = '<div class="eself"><span>Did you have it?</span><button class="chip" type="button" data-y>Yes</button><button class="chip" type="button" data-n>Not yet</button></div>';
          const done2 = ok => { schedule(it.id, ok); save(); r.innerHTML = ''; const li = card.querySelector('.eqi'); li.classList.add(ok ? 'right' : 'wrong'); li.querySelector('.eq-res').textContent = ok ? 'Got it' : 'Back tomorrow'; next(ok); };
          r.querySelector('[data-y]').onclick = () => done2(true); r.querySelector('[data-n]').onclick = () => done2(false); };
        card.querySelector('textarea').focus({ preventScroll: true }); return;
      }
      const q = it.q;
      if (q.type === 'open') {
        card.innerHTML = `<article class="eqi erv-q"><div class="eq-top"><b>${i + 1}</b><span>Explain, from ${from}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>
          <textarea rows="4" placeholder="Write your answer, then compare it with the mark scheme" aria-label="Your answer"></textarea><div class="eopen"><button class="btn small ghost" type="button" data-show>Show the mark scheme</button></div>
          <div class="ewhy" hidden><b>Mark scheme</b>${q.why}</div><div class="erv-next"></div></article>`;
        typeset(card);
        card.querySelector('[data-show]').onclick = e => { card.querySelector('.ewhy').hidden = false; const r = e.target.parentNode; r.innerHTML = '<div class="eself"><span>Did you make the main points?</span><button class="chip" type="button" data-y>Yes</button><button class="chip" type="button" data-n>Not yet</button></div>';
          const fin = ok => { schedule(it.id, ok); save(); r.innerHTML = ''; const li = card.querySelector('.eqi'); li.classList.add(ok ? 'right' : 'wrong'); li.querySelector('.eq-res').textContent = ok ? 'You marked it right' : 'Back tomorrow'; next(ok); };
          r.querySelector('[data-y]').onclick = () => fin(true); r.querySelector('[data-n]').onclick = () => fin(false); };
        card.querySelector('textarea').focus({ preventScroll: true }); return;
      }
      card.innerHTML = `<article class="eqi erv-q"><div class="eq-top"><b>${i + 1}</b><span>From ${from}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>${confRow()}
        ${q.type === 'mcq' ? `<div class="eopts">${q.opts.map((o, j) => `<button type="button" class="eopt" data-j="${j}"><i>${'ABCD'[j]}</i><span>${o.t}</span></button>`).join('')}</div>`
          : `<form class="enum"><input type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer">${q.unit ? `<span class="eunit">${esc(q.unit)}</span>` : ''}<button class="btn small" type="submit">Check</button><p class="enum-fb" aria-live="polite"></p></form>`}
        <div class="ewhy" hidden><b>Solution</b>${q.why}</div><div class="erv-next"></div></article>`;
      typeset(card);
      const li = card.querySelector('.eqi');
      li.querySelectorAll('.econf .chip').forEach(b => b.onclick = () => { if (li.classList.contains('right') || li.classList.contains('wrong')) return; conf = b.dataset.c; li.querySelectorAll('.econf .chip').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
      const mark = ok => { schedule(it.id, ok, conf); rate(conf, ok); save(); li.classList.add(ok ? 'right' : 'wrong'); li.querySelector('.eq-res').textContent = ok ? 'Right' : 'Not right';
        li.querySelectorAll('.econf .chip').forEach(b => b.disabled = true); li.querySelector('.ewhy').hidden = false; hyper(li, !ok && conf === 's'); next(ok); };
      if (q.type === 'mcq') li.querySelectorAll('.eopt').forEach(b => b.onclick = () => { if (li.classList.contains('right') || li.classList.contains('wrong')) return; const j = +b.dataset.j;
        li.querySelectorAll('.eopt').forEach((x, jj) => { x.disabled = true; x.classList.toggle('ok', !!q.opts[jj].ok); x.classList.toggle('picked', jj === j); }); mark(!!q.opts[j].ok); });
      else { const f = li.querySelector('form'), inp = f.querySelector('input'), fb = f.querySelector('.enum-fb');
        f.onsubmit = e => { e.preventDefault(); if (inp.disabled) return; const raw = inp.value.trim().replace(/,/g, '').replace(/×/g, '*').replace(/−/g, '-'); if (!raw) return;
          let v; try { v = EngExpr.value(raw.replace(/\s*[a-zA-Z/%²³°Ωμ]+\s*$/, '') || raw, {}); } catch (x) { fb.textContent = 'Type a number, or a calculation using + - * / ^ and brackets.'; return; }
          const ok = Math.abs(v - q.ans) <= q.tol * 1.0001; inp.disabled = true; f.querySelector('button').disabled = true;
          fb.textContent = ok ? `Right: ${fmt(v)}${q.unit ? ' ' + q.unit : ''}.` : `Not right. The answer is ${fmt(q.ans)}${q.unit ? ' ' + q.unit : ''}.`; mark(ok); };
        inp.focus({ preventScroll: true }); }
    };
    const finish = () => {
      const right = log.filter(x => x.ok).length, sure = log.filter(x => !x.ok && x.conf === 's'), miss = [...new Set(log.filter(x => !x.ok).map(x => x.it.k))], more = c ? 0 : dueIds().length, nd = nextDue();
      card.innerHTML = `<div class="erv-end card"><h2>${right} of ${log.length} right</h2>
        ${sure.length ? `<p><b>You were certain about ${plural(sure.length, 'answer')} that ${sure.length === 1 ? 'was' : 'were'} not right.</b> These are worth a second look today.</p>` : ''}
        ${miss.length ? `<p>Reread the parts you missed in: ${miss.map(k => `<a href="#courses/${k}">${esc(titleOf(k))}</a>`).join(', ')}.</p>` : '<p>Every one right. These questions now wait longer before they come back.</p>'}
        ${calLine() ? `<p class="erv-cal">${calLine()}</p>` : ''}
        <p>${more ? `${plural(more, 'more question')} ${more === 1 ? 'is' : 'are'} due today.` : nd ? `Your next review is ${whenDay(nd)}.` : ''}</p>
        <div class="erv-end-b">${more ? '<button class="btn" type="button" data-more>Review 10 more</button>' : ''}${c ? `<button class="btn" type="button" data-more>Another ${SESSION}</button><a class="btn ghost" href="#courses/${c.id}">Back to ${esc(c.title)}</a>` : '<a class="btn ghost" href="#courses">Back to the courses</a>'}</div></div>`;
      const m = card.querySelector('[data-more]'); if (m) m.onclick = () => review(el, cid);
      card.querySelector('h2').setAttribute('tabindex', '-1'); card.querySelector('h2').focus();
    };
    step(0);
  }
  const openKeys = () => IDX.disciplines.flatMap(c => c.topics.filter(t => !t.planned && !missing(c, t).length).map(t => K(c.id, t.id)));
  function unlockedBy(k) { const opened = []; IDX.disciplines.forEach(c => c.topics.forEach(t => { if (!t.planned && (t.prereq.includes(k) || c.requires.includes(k)) && !missing(c, t).length && !done(K(c.id, t.id))) opened.push(K(c.id, t.id)); }));
    return opened.length ? `Ready for you now: ${opened.slice(0, 4).map(x => `<a href="#courses/${x}">${esc(byKey(x).title.split(':')[0])}</a> (${esc(C(x.split('/')[0]).title)})`).join(', ')}${opened.length > 4 ? ` and ${opened.length - 4} more` : ''}.` : 'Well done. Your progress is saved.'; }
  function refreshNav() { const a = $('.elnav'); if (!a) return; const sub = location.hash.slice(HP.length + 2).split('/'), c = C(sub[0]); if (!c) return;
    a.querySelectorAll('li').forEach((li, i) => { const x = li.querySelector('a'), t = c.topics[i]; if (!x || !t) return; const kk = K(c.id, t.id); if (done(kk)) { x.classList.add('ok'); x.classList.remove('locked'); x.querySelector('i').innerHTML = ICON.tick; } }); }

  /* ---------- the lab ---------- */
  const fmt = x => { if (!isFinite(x)) return '–'; const a = Math.abs(x); if (a !== 0 && (a >= 1e6 || a < 1e-3)) return x.toExponential(2).replace('e+', ' × 10^').replace('e-', ' × 10^-');
    const p = +x.toPrecision(3); return Math.abs(p) >= 1000 ? p.toLocaleString('en-GB', { maximumFractionDigits: 0 }) : String(p); };
  function niceTicks(lo, hi, n = 5) { if (!(hi > lo)) { hi = lo + 1; } const span = hi - lo, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0))), f = step0 / mag, step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
    const a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step, out = []; for (let i = 0, v = a; v <= b + step / 2; v = a + ++i * step) out.push(Math.abs(v) < step * 1e-9 ? 0 : +v.toPrecision(10)); return out; }
  function makeLab(L) {
    const box = document.createElement('div'); box.className = 'elab night';
    if (!L) { box.innerHTML = '<p>No lab for this lesson.</p>'; return box; }
    const outs = L.outs.map(o => Object.assign({ f: EngExpr.compile(o.expr) }, o)), line = L.line ? Object.assign({ f: EngExpr.compile(L.line.expr) }, L.line) : null, val = {};
    L.vars.forEach(v => { val[v.id] = v.value; });
    const evalAt = over => { const v = Object.assign({}, L.consts, val, over); outs.forEach(o => { try { v[o.id] = o.f(v); } catch (e) { v[o.id] = NaN; } }); if (line) { try { v[line.id] = line.f(v); } catch (e) { v[line.id] = NaN; } } return v; };
    const W = 560, H = 330, P = { l: 64, r: 18, t: 18, b: 50 };
    box.innerHTML = `<div class="elab-head"><b>Lab</b><h3>${L.title}</h3></div><p class="elab-intro">${L.intro}</p>
      <div class="elab-grid"><div class="elab-ctl">${L.vars.map(v => `<label class="eslider"><span>${esc(v.label)}<b data-vv="${v.id}"></b></span><input type="range" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.value}" data-v="${v.id}" aria-label="${esc(v.label)}"></label>`).join('')}
        <dl class="elab-out">${outs.map(o => `<div><dt>${esc(o.label)}</dt><dd data-o="${o.id}"></dd></div>`).join('')}</dl></div>
        <figure class="elab-plot"><div class="elab-leg"></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(L.plot.title || 'Graph')}"></svg><figcaption>${esc(L.plot.title || '')}</figcaption></figure></div>
      <div class="elab-try"><b>Try this</b><p>${L.try}</p></div>`;
    const svg = box.querySelector('svg'), xv = L.vars.find(v => v.id === L.plot.x);
    const unitOf = id => { const o = outs.find(x => x.id === id); return o ? o.unit : ''; }, labelOf = id => { const o = outs.find(x => x.id === id); return o ? o.label : id; };
    function draw() {
      L.vars.forEach(v => { box.querySelector(`[data-vv="${v.id}"]`).textContent = `${fmt(val[v.id])}${v.unit ? ' ' + v.unit : ''}`; });
      const now = evalAt({}); outs.forEach(o => { box.querySelector(`[data-o="${o.id}"]`).textContent = `${fmt(now[o.id])}${o.unit ? ' ' + o.unit : ''}`; });
      const N = 120, xs = [], ys = L.plot.y.map(() => []); for (let i = 0; i <= N; i++) { const x = xv.min + (xv.max - xv.min) * i / N, r = evalAt({ [xv.id]: x }); xs.push(x); L.plot.y.forEach((y, j) => ys[j].push(r[y])); }
      const finite = ys.flat().filter(isFinite); if (line && isFinite(now[line.id])) finite.push(now[line.id]);
      let lo = Math.min(0, ...finite), hi = Math.max(...finite); if (!finite.length) { lo = 0; hi = 1; } if (hi - lo < 1e-12) hi = lo + 1;
      const yt = niceTicks(lo, hi), xt = niceTicks(xv.min, xv.max), y0 = yt[0], y1 = yt[yt.length - 1], x0 = xv.min, x1 = xv.max;
      const X = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), Y = y => H - P.b - (y - y0) / (y1 - y0) * (H - P.t - P.b);
      const path = arr => { let d = '', pen = false; arr.forEach((y, i) => { if (!isFinite(y) || y > y1 * 4 + 1e9) { pen = false; return; } const yy = Math.max(P.t - 40, Math.min(H, Y(y))); d += (pen ? 'L' : 'M') + X(xs[i]).toFixed(1) + ' ' + yy.toFixed(1); pen = true; }); return d; };
      const COL = ['#5eaeff', '#ffad5c'];
      let g = `<defs><clipPath id="elc"><rect x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/></clipPath></defs>`;
      g += yt.map(v => `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(94,174,255,.1)"/><text x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end" class="tk">${fmt(v)}</text>`).join('');
      g += xt.filter(v => v >= x0 - 1e-9 && v <= x1 + 1e-9).map(v => `<line x1="${X(v)}" x2="${X(v)}" y1="${H - P.b}" y2="${H - P.b + 5}" stroke="#98989d"/><text x="${X(v)}" y="${H - P.b + 20}" text-anchor="middle" class="tk">${fmt(v)}</text>`).join('');
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(Math.max(y0, Math.min(y1, 0)))}" y2="${Y(Math.max(y0, Math.min(y1, 0)))}" stroke="#98989d"/><line x1="${P.l}" x2="${P.l}" y1="${P.t}" y2="${H - P.b}" stroke="#98989d"/>`;
      g += `<text x="${(P.l + W - P.r) / 2}" y="${H - 8}" text-anchor="middle" class="ax">${esc(xv.label)}${xv.unit ? ` (${esc(xv.unit)})` : ''}</text>`;
      g += `<g clip-path="url(#elc)">`;
      if (line && isFinite(now[line.id])) g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(now[line.id])}" y2="${Y(now[line.id])}" stroke="#f5f5f7" stroke-width="2" stroke-dasharray="7 6" opacity=".75"/>`;
      ys.forEach((arr, j) => { g += `<path d="${path(arr)}" fill="none" stroke="${COL[j]}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`; });
      const cx = X(val[xv.id]); g += `<line x1="${cx}" x2="${cx}" y1="${P.t}" y2="${H - P.b}" stroke="#98989d" stroke-dasharray="3 5"/>`;
      L.plot.y.forEach((y, j) => { if (isFinite(now[y])) g += `<circle cx="${cx}" cy="${Y(now[y])}" r="6.5" fill="${COL[j]}" stroke="#1d1d1f" stroke-width="2.5"/>`; });
      g += `</g>`;
      svg.innerHTML = g;
    }
    let raf = 0; box.querySelectorAll('input[type=range]').forEach(r => r.addEventListener('input', () => { val[r.dataset.v] = +r.value; if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }));
    const COLS = ['#5eaeff', '#ffad5c'], leg = L.plot.y.map((y, j) => [COLS[j], `${labelOf(y)}${unitOf(y) ? ` (${unitOf(y)})` : ''}`, '']); if (line) leg.push(['#f5f5f7', line.label, ' dash']);
    box.querySelector('.elab-leg').innerHTML = leg.map(([c, t, k]) => `<span><i class="${k.trim()}" style="--c:${c}"></i>${esc(t)}</span>`).join('');
    draw(); return box;
  }

  /* ---------- for the page and for Hamilton ---------- */
  const COURSES = 'Foundations (start here), Mechanical, Electrical and electronic, Aerospace, Civil and structural, Robotics and control, Computer and embedded systems, Materials and chemical, Energy and environmental, Biomedical';
  const ensure = () => IDX ? Promise.resolve(IDX) : getIndex().then(x => (IDX = x));
  window.LgEng = {
    init(o) { Object.assign(B, o || {}); if (!this._pre) { this._pre = 1; setTimeout(() => ensure().catch(() => { }), 1200);
      // a lesson link in Hamilton's answer: on a phone, close the panel so the lesson is visible
      document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('#ham a[href^="#courses"]'); if (a && innerWidth < 760) { const x = document.getElementById('hamX'); if (x) x.click(); } }); } },
    // a short text for the site's other AI prompts
    brief() {
      if (!IDX) { ensure().catch(() => { }); return 'Courses: ' + COURSES + '. Lesson keys are still loading; point the student to the Courses tab (#courses).'; }
      return IDX.disciplines.map(c => `${c.title}: ${c.topics.filter(t => !t.planned).map(t => `[${short(t.title)}](#courses/${K(c.id, t.id)})`).join(', ')}`).join('\n');
    },
    render,
    load: () => ensure().catch(() => null),
    // what Hamilton sees: the catalogue with keys, the student's progress and the lesson on screen
    context() {
      if (!IDX) { ensure().catch(() => { }); return { note: 'The Engineering course list is still loading.' }; }
      sync();
      const h = location.hash.slice(1), m = h.match(/^courses\/([^/]+)\/([^/]+)/), open = m && T(m[1], m[2]) ? K(m[1], m[2]) : null;
      return {
        about: 'University-level Engineering courses in the Courses tab: Foundations first, then nine fields. Every lesson has notes, a guess-first question, recall checks after each section, worked examples that open one step at a time, a live lab and marked questions with confidence ratings; 70% right completes it. Answered questions come back in a spaced review (#courses/review); each course page has mixed practice (#courses/review/<course id>). Everything is open; each lesson recommends what to know first.',
        lessonOnScreen: open ? `${open} | ${C(m[1]).title}: ${byKey(open).title}` : null,
        lastOpened: S.last && byKey(S.last) ? S.last : null,
        review: (() => { const ids = rvIds(), nd = nextDue(), lessons = (f) => [...new Set(ids.filter(f).map(id => id.split('#')[0]))].slice(0, 6).map(k => `${k} ${titleOf(k)}`);
          return { dueToday: dueIds().length, nextReview: nd ? whenDay(nd) : null, gotWrongLastTime: lessons(id => S.rv[id][2] < 1 && !/#t/.test(id)), wrongWhenCertain: lessons(id => S.rv[id][2] === -1), confidence: calLine() || null }; })(),
        done: Object.keys(S.done).filter(k => byKey(k)).map(k => `${k} ${titleOf(k)}`),
        lessons: IDX.disciplines.flatMap(c => c.topics.filter(t => !t.planned).map(t => `${K(c.id, t.id)} | ${c.title} | ${t.title}${t.prereq.length ? ' | builds on ' + t.prereq.join(', ') : ''}`))
      };
    },
    has: k => !!(IDX && byKey(String(k))),
    title: k => { const t = IDX && byKey(String(k)); return t ? `${C(String(k).split('/')[0]).title}: ${short(t.title)}` : String(k); },
    find: async (text, n = 5) => { try { await ensure(); } catch (e) { return []; } return find(text, n).map(r => ({ key: K(r.c.id, r.t.id), course: r.c.title, title: r.t.title, summary: r.t.summary })); }
  };
})();
