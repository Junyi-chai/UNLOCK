/* Engineering for Lagrangian: university-level courses for students who want to go beyond school.
   Routes: #engineering (all courses), #engineering/<course>, #engineering/<course>/<lesson>. Lesson data is built from content/eng by
   tools/build-eng.js into eng/index.js (the list, loaded on first visit) and eng/<course>.js (loaded on demand).
   Every course and lesson is open. Each one recommends the lessons it builds on, and a short test lets a student show they already know one;
   a lesson is done when at least 70% of its marked questions are right. Progress stays on this device. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // the page passes in its toast, confirm box and saved state through LgEng.init; these work without it too
  const B = { toast: t => console.log(t), confirm: (t, b) => Promise.resolve(window.confirm(t + '\n' + b)), state: null, save: null, changed: null };
  const toast = t => B.toast(t);
  const R0 = '#engineering', HP = 'engineering';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'unlock-eng-v1', PASS = 0.7;
  // progress lives in the page's saved state (so it follows the student's account) or, without it, on this device
  const blank = () => ({ done: {}, q: {}, last: null });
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
  const ICON = {
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  const coverOf = c => c.cover || `<ol class="ecover-list" aria-hidden="true">${c.topics.map(t => `<li>${esc(short(t.title))}</li>`).join('')}</ol>`;
  const needList = ks => ks.map(k => `<a href="#engineering/${k}">${esc(titleOf(k))}</a>`).join(', ');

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
    return `<a class="eres" href="#engineering/${r.c.id}/${r.t.id}"><span class="eres-c">${esc(r.c.title)}</span><b>${esc(r.t.title)}</b><span class="eres-s">${esc(r.t.summary)}</span>${r.why ? `<span class="eres-w">${esc(r.why)}</span>` : ''}<span class="eres-st">${done(K(r.c.id, r.t.id)) ? ICON.tick + 'Done' : m.length ? 'Recommended first: ' + esc(titleOf(m[0])) + (m.length > 1 ? ` and ${m.length - 1} more` : '') : 'Ready for you'}</span></a>`; };

  /* ---------- pages ---------- */
  const root = () => $('#v-engineering');
  async function render() {
    const el = root(); if (!el) return;
    sync();
    const sub = (location.hash.slice(1).match(/^engineering\/?(.*)$/) || [])[1] || '';
    if (!IDX) { el.innerHTML = '<div class="wrap eng-wait"><p>Opening the Engineering courses…</p></div>';
      try { IDX = await getIndex(); } catch (e) { setTimeout(() => { const r = el.querySelector('[data-retry]'); if (r) r.onclick = ev => { ev.preventDefault(); render(); }; }); el.innerHTML = `<div class="wrap eng-wait"><p>The Engineering courses could not be loaded. Check your connection, then <a href="#engineering" data-retry>try again</a>.</p></div>`; return; } }
    const [cid, tid] = sub.split('/');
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
            <h1>Engineering</h1>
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
        ${last ? (() => { const [c] = last.split('/'), t = byKey(last); return `<a class="econt card" href="#engineering/${last}"><span>Continue where you left off</span><b>${esc(C(c).title)}: ${esc(short(t.title))}</b>${ICON.arrow}</a>`; })() : ''}
        <div class="ehint card"><div><h2>Stuck, or not sure where to start?</h2><p>Ask Hamilton. It knows every lesson here and your progress, can explain a step another way, and can open the right lesson for what you are building.</p></div><button class="btn small" type="button" data-askham>Ask Hamilton</button></div>
        ${found ? `<section class="efound">
          <div class="esec-head"><h2>Start here: Foundations</h2><p>Every field below builds on some of these. We recommend starting here, but every course is open. Already know a topic? Take its short test from any course page.</p></div>
          <a class="ecard wide" href="#engineering/foundations"><div class="ecover night">${coverOf(found)}</div>
            <div class="ebody"><h3>${esc(found.title)}</h3><p>${esc(found.tagline)}</p>
              <ol class="emini">${found.topics.map(t => `<li class="${done(K('foundations', t.id)) ? 'ok' : t.planned ? 'soon' : ''}">${done(K('foundations', t.id)) ? ICON.tick : ''}${esc(short(t.title))}</li>`).join('')}</ol>
              ${meter(found)}</div></a></section>` : ''}
        <section>
          <div class="esec-head"><h2>Choose a field</h2><p>Each course has six long lessons that build on each other. Every course is open; each one shows what we recommend you know first.</p></div>
          <div class="egrid">${fields.map(card).join('')}</div>
        </section>
        <section class="ehow">
          <div class="esec-head"><h2>How the paths work</h2></div>
          <ol class="ehow-list">
            <li><b>Read and work through</b><span>Each lesson has full notes, derivations, worked examples, real-life cases and a live lab.</span></li>
            <li><b>Prove it</b><span>Answer the questions at the end. Numbers are checked as you type them; ${Math.round(PASS * 100)}% right completes the lesson.</span></li>
            <li><b>Follow the recommendations</b><span>Each lesson says which ones it builds on. Do those first, or take a six-question test to show you already know them. Nothing is locked.</span></li>
          </ol>
        </section>
      </div></div>`;
    const q = $('#engQ'), res = $('#engRes');
    const run = () => { const v = q.value.trim(); if (!v) { res.innerHTML = ''; return; } const r = find(v);
      res.innerHTML = r.length ? r.map(resultRow).join('') : `<p class="eres-none">No lesson matches "${esc(v)}" yet. Try the name of the thing you are building, or a word like "lift", "torque", "battery" or "PID".</p>`; };
    q.addEventListener('input', run); $('#engSearch').addEventListener('submit', e => { e.preventDefault(); run(); const a = res.querySelector('a'); if (a) a.focus(); });
    if (prefill) { q.value = prefill; prefill = null; run(); }
    const ah = el.querySelector('[data-askham]'); if (ah) ah.onclick = () => { const b = document.getElementById('hamBtn'); if (b) b.click(); };
  }
  function meter(c) { const n = courseDone(c), w = live(c).length, p = Math.round(100 * n / c.topics.length);
    return `<div class="emeter" role="img" aria-label="${n} of ${c.topics.length} lessons done"><i style="width:${p}%"></i></div><span class="emeter-t">${n} of ${c.topics.length} lessons done · ${w < c.topics.length ? `${w} ready, ${c.topics.length - w} being written` : hours(mins(c))}</span>`; }
  function card(c) { const m = courseMissing(c);
    return `<a class="ecard" href="#engineering/${c.id}"><div class="ecover night">${coverOf(c)}</div>
      <div class="ebody"><h3>${esc(c.title)}</h3><p>${esc(c.tagline)}</p>
      ${m.length ? `<p class="erec">Recommended first: ${m.map(k => esc(titleOf(k))).join(', ')}</p>` : ''}
      ${meter(c)}</div></a>`; }

  function course(el, c) {
    const m = courseMissing(c), stages = []; c.topics.forEach(t => { const s = stages[stages.length - 1]; if (s && s.name === t.stage) s.list.push(t); else stages.push({ name: t.stage, list: [t] }); });
    let n = 0;
    el.innerHTML = `<div class="eng"><div class="wrap">
      <nav class="ecrumbs" aria-label="Breadcrumb"><a href="#engineering">Engineering</a><span>/</span><b>${esc(c.title)}</b></nav>
      <header class="ecourse">
        <div class="ecourse-txt"><h1>${esc(c.title)}</h1><p class="lead">${esc(c.tagline)}</p><div class="eintro">${c.intro}</div>
          ${c.requires.length ? `<div class="ereq"><h2>Recommended before you start</h2><ul>${c.requires.map(k => `<li class="${done(k) ? 'ok' : ready(k) ? '' : 'soon'}">${done(k) ? ICON.tick : ''}<a href="#engineering/${k}">Foundations: ${esc(titleOf(k))}</a>${!ready(k) ? '<small>being written</small>' : done(k) ? '' : `<button class="etest-btn" type="button" data-test="${k}">Test out</button>`}</li>`).join('')}</ul>
            ${m.length ? `<p class="note">The whole course is open now. These are the Foundations lessons it uses. If you already know one, take its short test to mark it done.</p>` : ''}</div>` : ''}
          ${meter(c)}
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
    return `<a class="erow ${st}" href="#engineering/${k}"><b class="erow-n">${st === 'ok' ? ICON.tick : n}</b>
      <div class="erow-b"><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p><span class="erow-real">${esc(t.real)}</span>
      <span class="erow-m">${t.minutes} min · ${plural(t.counts.sections, 'section')} · ${plural(t.counts.examples, 'worked example')} · ${plural(t.counts.questions, 'question')}</span>
      ${st === 'rec' ? `<span class="erow-need">Recommended first: ${m.map(x => esc(titleOf(x))).join(', ')}</span>` : ''}</div>
      <span class="erow-st">${st === 'ok' ? 'Done' : 'Open'}</span></a>`; }

  /* ---------- a lesson ---------- */
  let spy = null, current = null;
  async function lesson(el, c, t) {
    const k = K(c.id, t.id), m = missing(c, t), idx = c.topics.indexOf(t), prev = c.topics.slice(0, idx).reverse().find(x => !x.planned), next = c.topics.slice(idx + 1).find(x => !x.planned);
    el.innerHTML = '<div class="wrap eng-wait"><p>Opening the lesson…</p></div>';
    let D; try { D = (await getCourse(c.id))[t.id]; } catch (e) { el.innerHTML = `<div class="wrap eng-wait"><p>This lesson could not be loaded. <a href="#engineering/${c.id}">Back to ${esc(c.title)}</a></p></div>`; return; }
    try { await getExpr(); } catch (e) { }
    if (location.hash.slice(1) !== HP + '/' + k) return; // the student moved on while it loaded
    S.last = k; save();
    const qs = D.questions, marked = qs.filter(q => q.type !== 'open'), heads = D.sections.map(s => s.title);
    const toc = [...heads.map((h, i) => [`s${i + 1}`, h]), ['lab', 'Explore it'], ['formulas', 'Formulas to know'], ['watch', 'Watch out'], ['questions', `Check yourself (${qs.length})`], ['terms', 'Key terms']];
    el.innerHTML = `<div class="eng elesson-wrap"><div class="elesson">
      <aside class="elnav" aria-label="${esc(c.title)} lessons"><a class="elnav-c" href="#engineering/${c.id}">${esc(c.title)}</a>
        <ol>${c.topics.map((x, i) => { const kk = K(c.id, x.id), st = done(kk) ? 'ok' : ''; if (x.planned) return `<li><span class="soon" title="Being written"><i>${i + 1}</i>${esc(short(x.title))}</span></li>`; return `<li><a class="${x === t ? 'on' : ''} ${st}" href="#engineering/${kk}"><i>${st === 'ok' ? ICON.tick : i + 1}</i>${esc(short(x.title))}</a></li>`; }).join('')}</ol>
        <a class="elnav-all" href="#engineering">All courses</a></aside>
      <article class="elmain">
        <nav class="ecrumbs" aria-label="Breadcrumb"><a href="#engineering">Engineering</a><span>/</span><a href="#engineering/${c.id}">${esc(c.title)}</a><span>/</span><b>Lesson ${idx + 1}</b></nav>
        <header class="elhead"><span class="tag">${esc(t.stage)}</span><h1>${esc(t.title)}</h1>
          <p class="elmeta">${t.minutes} min · ${plural(D.sections.length, 'section')} · ${plural(t.counts.examples, 'worked example')} · ${plural(qs.length, 'question')} · live lab</p></header>
        <div class="efirst"><h2>First look</h2>${D.first}<p class="efirst-real"><b>Real world:</b> ${esc(t.real)}</p></div>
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
        <section class="elsec" id="terms"><h2>Key terms</h2><dl class="eterms">${D.terms.map(x => `<div><dt>${esc(x.term)}</dt><dd>${x.def}</dd></div>`).join('')}</dl></section>
        <nav class="eprevnext">${prev ? `<a href="#engineering/${K(c.id, prev.id)}"><span>Previous</span><b>${esc(short(prev.title))}</b></a>` : '<span></span>'}${next ? `<a class="nx" href="#engineering/${K(c.id, next.id)}"><span>Next</span><b>${esc(short(next.title))}</b></a>` : `<a class="nx" href="#engineering/${c.id}"><span>Back to</span><b>${esc(c.title)}</b></a>`}</nav>
      </article>
      ${`<aside class="eltoc" aria-label="In this lesson"><b>In this lesson</b><ol>${toc.map(([id, h]) => `<li><button type="button" data-go="${id}">${esc(h)}</button></li>`).join('')}</ol>
        <button class="btn small ghost" type="button" data-go="questions">Jump to the questions</button></aside>`}
    </div></div>`;
    typeset(el);
    wireTests(el, () => lesson(el, c, t));
    el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const s = document.getElementById(b.dataset.go); if (s) s.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }));
    $('#elLab').appendChild(makeLab(D.lab));
    drawQuestions(k, qs, marked);
    // which section is on screen
    if (spy) spy.disconnect();
    const links = new Map([...el.querySelectorAll('.eltoc [data-go]')].filter(b => b.closest('li')).map(b => [b.dataset.go, b]));
    spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(b => b.classList.remove('on')); const b = links.get(e.target.id); if (b) b.classList.add('on'); } }), { rootMargin: '-90px 0px -65% 0px' });
    el.querySelectorAll('.elsec').forEach(s => spy.observe(s));
    current = k;
  }
  // what we recommend knowing first, with a way to show you already do
  function recBox(m, c) {
    return `<div class="erecbox"><div><b>Recommended first</b><p>This lesson builds on ${needList(m)}. You can read it now. If you already know ${m.length > 1 ? 'those topics' : 'that topic'}, take a short test to mark ${m.length > 1 ? 'them' : 'it'} done.</p></div>
      <div class="erecbox-b">${m.slice(0, 3).map(k => `<button class="etest-btn" type="button" data-test="${k}">Test out of ${esc(titleOf(k))}</button>`).join('')}${m.length > 3 ? `<a class="elink" href="#engineering/${c.id}">The other ${m.length - 3} on the course page</a>` : ''}</div></div>`;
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
    const mark = (i, ok) => { ans[i] = ok; const li = wrap.querySelector(`[data-i="${i}"]`); li.classList.add(ok ? 'right' : 'wrong'); li.querySelector('.eq-res').textContent = ok ? 'Right' : 'Not right'; li.querySelector('.ewhy').hidden = false; paint(); };
    const paint = () => { const n = Object.keys(ans).length, right = Object.values(ans).filter(Boolean).length;
      if (n < pick.length) { foot.innerHTML = `<span>${n} of ${pick.length} answered · ${right} right</span>`; return; }
      if (right >= need) { S.done[k] = S.done[k] || Date.now(); S.tested = S.tested || {}; S.tested[k] = true; save();
        foot.innerHTML = `<div><b>Passed: ${right} of ${pick.length}</b><p>${esc(short(t.title))} now counts as done.</p></div><button class="btn" type="button" data-close>Carry on</button>`; }
      else foot.innerHTML = `<div><b>${right} of ${pick.length} right</b><p>You needed ${need}. Working through the lesson is the quickest way to fill the gaps.</p></div><a class="btn ghost" href="#engineering/${k}" data-close>Go to the lesson</a><button class="elink" type="button" data-close>Close</button>`;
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
    list.innerHTML = qs.map(q => `<li class="eqi" data-n="${q.n}"><div class="eq-top"><b>${q.n}</b><span>${kind[q.type]}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>
      ${q.type === 'mcq' ? `<div class="eopts">${q.opts.map((o, i) => `<button type="button" class="eopt" data-i="${i}"><i>${'ABCD'[i]}</i><span>${o.t}</span></button>`).join('')}</div>`
        : q.type === 'num' ? `<form class="enum"><input type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer to question ${q.n}">${q.unit ? `<span class="eunit">${esc(q.unit)}</span>` : ''}<button class="btn small" type="submit">Check</button><button class="elink" type="button" data-show>Show answer</button><p class="enum-fb" aria-live="polite"></p></form>`
        : `<textarea rows="4" placeholder="Write your answer, then compare it with the mark scheme" aria-label="Your answer to question ${q.n}"></textarea><div class="eopen"><button class="btn small ghost" type="button" data-scheme>Show the mark scheme</button></div>`}
      <div class="ewhy" hidden><b>${q.type === 'open' ? 'Mark scheme' : 'Solution'}</b>${q.why}</div></li>`).join('');
    typeset(list);
    const paint = () => {
      qs.forEach(q => { const li = list.querySelector(`[data-n="${q.n}"]`), s = st[q.n]; if (s == null) return; const res = li.querySelector('.eq-res'), why = li.querySelector('.ewhy');
        li.classList.toggle('right', s === 1); li.classList.toggle('wrong', s === 0); why.hidden = false;
        res.textContent = q.type === 'open' ? (s === 1 ? 'You marked it right' : 'You marked it not yet') : s === 1 ? 'Right' : 'Not right';
        if (q.type === 'mcq') li.querySelectorAll('.eopt').forEach((b, i) => { b.disabled = true; b.classList.toggle('ok', q.opts[i].ok); b.classList.toggle('picked', st['p' + q.n] === i); });
        if (q.type === 'open') { const r = li.querySelector('.eself'); if (r) r.remove(); }
      });
      const right = marked.filter(q => st[q.n] === 1).length, tried = qs.filter(q => st[q.n] != null).length, need = Math.ceil(PASS * marked.length), isDone = done(k);
      const prog = $('#elProg'); if (prog) prog.innerHTML = `<div><b>${isDone ? 'Lesson complete' : 'Your progress'}</b><span>${right} of ${need} right answers needed · ${tried} of ${qs.length} tried</span></div><div class="emeter"><i style="width:${Math.round(100 * Math.min(1, right / need))}%"></i></div><button class="btn small ghost" type="button" data-go2="questions">Questions</button>`;
      const pb = prog && prog.querySelector('[data-go2]'); if (pb) pb.onclick = () => document.getElementById('questions').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
      const box = $('#elDone');
      box.innerHTML = isDone ? `<div><b>Lesson complete</b><p>${unlockedBy(k)}</p></div><button class="elink" type="button" data-reset>Reset my answers</button>`
        : right >= need ? `<div><b>You have passed: ${right} of ${marked.length} right</b><p>Complete the lesson to record it. The lessons that build on it will stop recommending it.</p></div><button class="btn" type="button" data-complete>Complete lesson</button>`
          : `<div><b>${right} of ${need} right answers needed</b><p>Keep going. Every multiple-choice and calculation question counts.</p></div><button class="elink" type="button" data-reset>Reset my answers</button>`;
      const cb = box.querySelector('[data-complete]'); if (cb) cb.onclick = () => { const before = openKeys(); S.done[k] = Date.now(); save(); const now = openKeys().filter(x => !before.includes(x));
        toast(now.length ? `Ready for you now: ${titleOf(now[0])}${now.length > 1 ? ` and ${now.length - 1} more` : ''}` : 'Lesson complete'); paint(); refreshNav(); };
      const rb = box.querySelector('[data-reset]'); if (rb) rb.onclick = () => { B.confirm('Clear your answers?', 'Your answers to this lesson\'s questions will be cleared.' + (isDone ? ' The lesson stays complete.' : ''), 'Clear').then(ok => { if (!ok) return; S.q[k] = {}; save(); drawQuestions(k, qs, marked); }); };
    };
    list.querySelectorAll('.eqi').forEach(li => { const q = qs.find(x => x.n === +li.dataset.n);
      if (q.type === 'mcq') li.querySelectorAll('.eopt').forEach(b => b.addEventListener('click', () => { if (st[q.n] != null) return; const i = +b.dataset.i; st['p' + q.n] = i; st[q.n] = q.opts[i].ok ? 1 : 0; save(); paint(); }));
      if (q.type === 'num') { const f = li.querySelector('form'), inp = f.querySelector('input'), fb = f.querySelector('.enum-fb');
        f.addEventListener('submit', e => { e.preventDefault(); const raw = inp.value.trim().replace(/,/g, '').replace(/×/g, '*').replace(/−/g, '-'); if (!raw) return;
          let v; try { v = EngExpr.value(raw.replace(/\s*[a-zA-Z/%²³°Ωμ]+\s*$/, '') || raw, {}); } catch (x) { fb.textContent = 'Type a number, or a calculation using + - * / ^ and brackets.'; return; }
          const ok = Math.abs(v - q.ans) <= q.tol * 1.0001; if (st[q.n] === 1 && !ok) return; st[q.n] = ok ? 1 : 0; save();
          fb.textContent = ok ? `Right: ${fmt(v)}${q.unit ? ' ' + q.unit : ''}.` : `Not right. You gave ${fmt(v)}. Check the units and each step, then try again, or show the answer.`; paint(); });
        li.querySelector('[data-show]').addEventListener('click', () => { if (st[q.n] !== 1) st[q.n] = 0; save(); fb.textContent = `Answer: ${fmt(q.ans)}${q.unit ? ' ' + q.unit : ''}.`; paint(); }); }
      if (q.type === 'open') li.querySelector('[data-scheme]').addEventListener('click', e => { const why = li.querySelector('.ewhy'); why.hidden = false; e.target.remove();
        if (st[q.n] == null) { const r = document.createElement('div'); r.className = 'eself'; r.innerHTML = '<span>Compare your answer with the mark scheme. Did you make the main points?</span><button class="chip" type="button" data-y>Yes</button><button class="chip" type="button" data-n>Not yet</button>'; li.querySelector('.eopen').appendChild(r);
          r.querySelector('[data-y]').onclick = () => { st[q.n] = 1; save(); paint(); }; r.querySelector('[data-n]').onclick = () => { st[q.n] = 0; save(); paint(); }; } });
    });
    paint();
  }
  const openKeys = () => IDX.disciplines.flatMap(c => c.topics.filter(t => !t.planned && !missing(c, t).length).map(t => K(c.id, t.id)));
  function unlockedBy(k) { const opened = []; IDX.disciplines.forEach(c => c.topics.forEach(t => { if (!t.planned && (t.prereq.includes(k) || c.requires.includes(k)) && !missing(c, t).length && !done(K(c.id, t.id))) opened.push(K(c.id, t.id)); }));
    return opened.length ? `Ready for you now: ${opened.slice(0, 4).map(x => `<a href="#engineering/${x}">${esc(byKey(x).title.split(':')[0])}</a> (${esc(C(x.split('/')[0]).title)})`).join(', ')}${opened.length > 4 ? ` and ${opened.length - 4} more` : ''}.` : 'Well done. Your progress is saved.'; }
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
      document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('#ham a[href^="#engineering"]'); if (a && innerWidth < 760) { const x = document.getElementById('hamX'); if (x) x.click(); } }); } },
    // a short text for the site's other AI prompts
    brief() {
      if (!IDX) { ensure().catch(() => { }); return 'Courses: ' + COURSES + '. Lesson keys are still loading; point the student to the Engineering tab (#engineering).'; }
      return IDX.disciplines.map(c => `${c.title}: ${c.topics.filter(t => !t.planned).map(t => `[${short(t.title)}](#engineering/${K(c.id, t.id)})`).join(', ')}`).join('\n');
    },
    render,
    load: () => ensure().catch(() => null),
    // what Hamilton sees: the catalogue with keys, the student's progress and the lesson on screen
    context() {
      if (!IDX) { ensure().catch(() => { }); return { note: 'The Engineering course list is still loading.' }; }
      sync();
      const h = location.hash.slice(1), m = h.match(/^engineering\/([^/]+)\/([^/]+)/), open = m && T(m[1], m[2]) ? K(m[1], m[2]) : null;
      return {
        about: 'University-level Engineering courses in the Engineering tab: Foundations first, then nine fields. Every lesson has notes, worked examples, a live lab and marked questions; 70% right completes it. Everything is open; each lesson recommends what to know first.',
        lessonOnScreen: open ? `${open} | ${C(m[1]).title}: ${byKey(open).title}` : null,
        lastOpened: S.last && byKey(S.last) ? S.last : null,
        done: Object.keys(S.done).filter(k => byKey(k)).map(k => `${k} ${titleOf(k)}`),
        lessons: IDX.disciplines.flatMap(c => c.topics.filter(t => !t.planned).map(t => `${K(c.id, t.id)} | ${c.title} | ${t.title}${t.prereq.length ? ' | builds on ' + t.prereq.join(', ') : ''}`))
      };
    },
    has: k => !!(IDX && byKey(String(k))),
    title: k => { const t = IDX && byKey(String(k)); return t ? `${C(String(k).split('/')[0]).title}: ${short(t.title)}` : String(k); },
    find: async (text, n = 5) => { try { await ensure(); } catch (e) { return []; } return find(text, n).map(r => ({ key: K(r.c.id, r.t.id), course: r.c.title, title: r.t.title, summary: r.t.summary })); }
  };
})();
