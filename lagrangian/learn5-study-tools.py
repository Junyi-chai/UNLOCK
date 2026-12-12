import sys, re
p = sys.argv[1]
s = open(p).read()
def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:120])
    s = s.replace(old, new)

# 1. state
rep("const blank = () => ({ done: {}, q: {}, last: null });",
    "const blank = () => ({ done: {}, q: {}, last: null, rv: {}, cal: {}, pre: {} });")

# 2. helpers: spacing, confidence, Hamilton
rep("  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;\n", r"""  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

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
""")

# 3. routing: review and mixed practice
rep("    const [cid, tid] = sub.split('/');\n",
    "    const [cid, tid] = sub.split('/');\n    if (cid === 'review') return review(el, tid && C(tid) ? tid : null);\n")

# 4. hub: review card, research and comparison
rep("""        <div class="ehint card"><div><h2>Stuck, or not sure where to start?</h2>""",
    """        ${rvCard()}
        <div class="ehint card"><div><h2>Stuck, or not sure where to start?</h2>""")
old_how = s[s.index('        <section class="ehow">'):s.index('      </div></div>`;\n    const q = $(\'#engQ\')')]
s = s.replace(old_how, r"""        <section class="ehow">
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
              <tr class="us"><th scope="row">Lagrangian Courses</th><td>University engineering, written for school students</td><td>Every answer marked at once, calculations included, then spaced review and mixed practice</td><td>Free</td></tr>
              <tr><th scope="row">MIT OpenCourseWare</th><td>Real MIT university courses</td><td>Problem sets with solutions; nothing is marked for you</td><td>Free</td></tr>
              <tr><th scope="row">Khan Academy</th><td>Mostly school level</td><td>Marked practice and a mastery system</td><td>Free; its AI tutor may cost extra</td></tr>
              <tr><th scope="row">Brilliant</th><td>Interactive puzzles, school to early university</td><td>Marked interactive problems</td><td>A few lessons free, then a paid plan</td></tr>
              <tr><th scope="row">Coursera</th><td>University courses on video</td><td>Graded quizzes and assignments</td><td>Many free to audit; certificates are paid</td></tr>
            </tbody></table></div>
          <p class="note">Where we add to them: depth like MIT's notes, with every answer checked; a live lab in every lesson; and Hamilton, which knows your progress and gives a hint before an answer. Where others still lead: Khan Academy and Coursera have video lectures, and Coursera gives certificates.</p>
        </section>
""")

# hub helper: the review card
rep("  function meter(c) {", r"""  function rvCard() {
    const due = dueIds().length, nd = nextDue();
    if (!rvIds().length) return '';
    return `<div class="erv-card card"><div><h2>${due ? `${plural(due, 'question')} to review today` : 'Review is up to date'}</h2>
      <p>${due ? `About ${Math.max(2, Math.round(Math.min(due, SESSION) * 0.8))} minutes for the first ${Math.min(due, SESSION)}. Questions you answered before come back at growing gaps, so you keep what you learned.` : `Nothing is due. The next questions come back ${whenDay(nd)}.`}</p>
      ${calLine() ? `<p class="erv-cal">${calLine()}</p>` : ''}</div>
      ${due ? '<a class="btn small" href="#courses/review">Start the review</a>' : ''}</div>`;
  }
  function meter(c) {""")

# 5. course page: mixed practice
rep("""          ${meter(c)}
        </div>
        <div class="ecover night big">""", """          ${meter(c)}
          ${started(c).length >= 2 ? `<div class="emix"><a class="btn small ghost" href="#courses/review/${c.id}">Mixed practice</a><span>${SESSION} questions shuffled from the ${started(c).length} lessons you have worked on</span></div>` : ''}
        </div>
        <div class="ecover night big">""")
rep("  function course(el, c) {", "  const started = c => c.topics.filter(t => !t.planned && (done(K(c.id, t.id)) || Object.keys(S.q[K(c.id, t.id)] || {}).length));\n  function course(el, c) {")

# 6. lesson: guess first, recall checks, worked examples, hints
rep("""    const qs = D.questions, marked = qs.filter(q => q.type !== 'open'), heads = D.sections.map(s => s.title);""",
    """    const qs = D.questions, marked = qs.filter(q => q.type !== 'open'), heads = D.sections.map(s => s.title), pq = pickPre(qs);
    curTerms = D.terms.length;""")
rep("""<p class="efirst-real"><b>Real world:</b> ${esc(t.real)}</p></div>""",
    """<p class="efirst-real"><b>Real world:</b> ${esc(t.real)}</p>${pq ? preBox(pq) : ''}</div>""")
rep("""    $('#elLab').appendChild(makeLab(D.lab));
    drawQuestions(k, qs, marked);""", """    $('#elLab').appendChild(makeLab(D.lab));
    if (pq) wirePre(k, pq);
    tryFirst(el, t);
    recallChecks(el);
    drawQuestions(k, qs, marked);""")
rep("    const qs = D.questions, marked", "    const qs = D.questions, marked")  # no-op guard
rep("  // what we recommend knowing first, with a way to show you already do\n", r"""  let curTerms = 0;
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
  function recallChecks(el) {
    el.querySelectorAll('.elsec').forEach(sec => {
      if (!/^s\d+$/.test(sec.id)) return;
      const seen = new Set(), ideas = [];
      sec.querySelectorAll('b').forEach(b => { if (b.closest('.wex, .call, figure, .etable, table, h2, h4')) return; const t = b.textContent.trim(), key = t.toLowerCase();
        if (t.length < 3 || t.length > 48 || /[.:,]$/.test(t) || seen.has(key)) return; seen.add(key); ideas.push(b); });
      if (ideas.length < 3) return;
      const list = ideas.slice(0, 8), title = (sec.querySelector('h2') || {}).textContent || '';
      const box = document.createElement('div'); box.className = 'erecall';
      box.innerHTML = `<div class="erecall-h"><b>Recall check</b><span>Look away and write the main ideas of this section from memory. Pulling them out of memory makes them stick far better than reading them again.</span></div>
        <button class="btn small ghost" type="button" data-r0>Try it, about a minute</button>
        <div class="erecall-b" hidden><textarea rows="3" placeholder="What do you remember about ${esc(title.replace(/^\d+/, ''))}?" aria-label="What you remember"></textarea>
          <button class="btn small" type="button" data-r1>Compare with the section</button>
          <div class="erecall-l" hidden><p>Tick the ideas you wrote down.</p><ul>${list.map((b, i) => `<li><label><input type="checkbox" data-i="${i}"> ${esc(b.textContent.trim())}</label><button class="elink" type="button" data-see="${i}">See it</button></li>`).join('')}</ul><p class="erecall-r" aria-live="polite"></p></div></div>`;
      sec.appendChild(box);
      const body = box.querySelector('.erecall-b'), res = box.querySelector('.erecall-r');
      box.querySelector('[data-r0]').onclick = e => { e.target.remove(); body.hidden = false; body.querySelector('textarea').focus(); };
      box.querySelector('[data-r1]').onclick = e => { e.target.remove(); box.querySelector('.erecall-l').hidden = false; tally(); };
      const tally = () => { const n = box.querySelectorAll('input:checked').length;
        res.textContent = n === list.length ? `All ${n}. That section is yours.` : `${n} of ${list.length}. Use "See it" to reread the ones you missed, then try again tomorrow.`; };
      box.querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = tally);
      box.querySelectorAll('[data-see]').forEach(b => b.onclick = () => { const t = list[+b.dataset.see]; t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); t.classList.add('eflash'); setTimeout(() => t.classList.remove('eflash'), 2400); });
    });
  }
  // what we recommend knowing first, with a way to show you already do
""")

# Key terms: a way back to step-by-step solutions
rep("""<section class="elsec" id="terms"><h2>Key terms</h2><dl class="eterms">${D.terms.map(x => `<div><dt>${esc(x.term)}</dt><dd>${x.def}</dd></div>`).join('')}</dl></section>""",
    """<section class="elsec" id="terms"><h2>Key terms</h2><dl class="eterms">${D.terms.map(x => `<div><dt>${esc(x.term)}</dt><dd>${x.def}</dd></div>`).join('')}</dl>${S.wexAll ? '<p class="note">Worked solutions show in full. <button class="elink" type="button" data-wexstep>Open them one step at a time again</button></p>' : ''}</section>""")
rep("""    if (pq) wirePre(k, pq);""", """    if (pq) wirePre(k, pq);
    const ws = el.querySelector('[data-wexstep]'); if (ws) ws.onclick = () => { S.wexAll = false; save(); lesson(el, c, t); };""")

# 7. test-out answers go into the review too
rep("""    const mark = (i, ok) => { ans[i] = ok;""", """    const mark = (i, ok) => { ans[i] = ok; schedule(k + '#' + pick[i].n, ok); save();""")
rep("""      if (right >= need) { S.done[k] = S.done[k] || Date.now(); S.tested = S.tested || {}; S.tested[k] = true; save();""",
    """      if (right >= need) { S.done[k] = S.done[k] || Date.now(); S.tested = S.tested || {}; S.tested[k] = true; seedTerms(k, D.terms.length); save();""")

# 8. lesson questions: confidence, scheduling, hints
rep("""    list.innerHTML = qs.map(q => `<li class="eqi" data-n="${q.n}"><div class="eq-top"><b>${q.n}</b><span>${kind[q.type]}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>""",
    """    list.innerHTML = qs.map(q => `<li class="eqi" data-n="${q.n}"><div class="eq-top"><b>${q.n}</b><span>${kind[q.type]}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>${q.type !== 'open' ? confRow() : ''}""")
rep("""      <div class="ewhy" hidden><b>${q.type === 'open' ? 'Mark scheme' : 'Solution'}</b>${q.why}</div></li>`).join('');
    typeset(list);""", """      <div class="ewhy" hidden><b>${q.type === 'open' ? 'Mark scheme' : 'Solution'}</b>${q.why}</div>${hasHam() ? '<button class="elink ehint-q" type="button" data-hint>Ask Hamilton for a hint</button>' : ''}</li>`).join('');
    typeset(list);""")
# paint: confidence state and the certain-but-wrong note
rep("""        if (q.type === 'open') { const r = li.querySelector('.eself'); if (r) r.remove(); }
      });""", """        if (q.type === 'open') { const r = li.querySelector('.eself'); if (r) r.remove(); }
        li.querySelectorAll('.econf .chip').forEach(b => b.disabled = true);
        hyper(li, s === 0 && st['c' + q.n] === 's');
      });""")
rep("""      box.innerHTML = isDone ? `<div><b>Lesson complete</b><p>${unlockedBy(k)}</p></div><button class="elink" type="button" data-reset>Reset my answers</button>`""",
    """      const cl = calLine();
      box.innerHTML = isDone ? `<div><b>Lesson complete</b><p>${unlockedBy(k)} Its questions will come back in your <a href="#courses/review">review</a> at growing gaps, so you keep it.${cl ? ' ' + cl : ''}</p></div><button class="elink" type="button" data-reset>Reset my answers</button>`""")
rep("""const cb = box.querySelector('[data-complete]'); if (cb) cb.onclick = () => { const before = openKeys(); S.done[k] = Date.now(); save();""",
    """const cb = box.querySelector('[data-complete]'); if (cb) cb.onclick = () => { const before = openKeys(); S.done[k] = Date.now(); seedTerms(k, curTerms); save();""")
# answer handlers
rep("""if (st[q.n] != null) return; const i = +b.dataset.i; st['p' + q.n] = i; st[q.n] = q.opts[i].ok ? 1 : 0; save(); paint(); }));""",
    """if (st[q.n] != null) return; const i = +b.dataset.i; st['p' + q.n] = i; st[q.n] = q.opts[i].ok ? 1 : 0; note(k, q, !!q.opts[i].ok, st['c' + q.n]); save(); paint(); }));""")
rep("""const ok = Math.abs(v - q.ans) <= q.tol * 1.0001; if (st[q.n] === 1 && !ok) return; st[q.n] = ok ? 1 : 0; save();""",
    """const ok = Math.abs(v - q.ans) <= q.tol * 1.0001; if (st[q.n] === 1 && !ok) return; if (st[q.n] == null) note(k, q, ok, st['c' + q.n]); st[q.n] = ok ? 1 : 0; save();""")
rep("""li.querySelector('[data-show]').addEventListener('click', () => { if (st[q.n] !== 1) st[q.n] = 0; save();""",
    """li.querySelector('[data-show]').addEventListener('click', () => { if (st[q.n] == null) note(k, q, false, st['c' + q.n]); if (st[q.n] !== 1) st[q.n] = 0; save();""")
rep("""r.querySelector('[data-y]').onclick = () => { st[q.n] = 1; save(); paint(); }; r.querySelector('[data-n]').onclick = () => { st[q.n] = 0; save(); paint(); }; } });""",
    """r.querySelector('[data-y]').onclick = () => { st[q.n] = 1; note(k, q, true); save(); paint(); }; r.querySelector('[data-n]').onclick = () => { st[q.n] = 0; note(k, q, false); save(); paint(); }; } });
      li.querySelectorAll('.econf .chip').forEach(b => b.addEventListener('click', () => { if (st[q.n] != null) return; st['c' + q.n] = b.dataset.c; save(); li.querySelectorAll('.econf .chip').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
      if (st['c' + q.n]) li.querySelectorAll('.econf .chip').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.c === st['c' + q.n])));
      const hb = li.querySelector('[data-hint]'); if (hb) hb.onclick = () => askHam(`I'm on question ${q.n} of the lesson ${short(byKey(k).title)}: "${plainQ(q.text)}" Give me a hint for the next step, not the answer.`);""")

# shared bits for question cards
rep("  const openKeys = () =>", r"""  const confRow = () => `<div class="econf" role="group" aria-label="How sure are you?"><span>How sure are you?</span>${CONF.map(([c, t]) => `<button type="button" class="chip" data-c="${c}" aria-pressed="false">${t}</button>`).join('')}</div>`;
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
    if (!items.length) { delete S.rv; S.rv = {}; save(); return review(el, cid); }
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
  const openKeys = () =>""")

# 9. Hamilton context: review and confidence
rep("""        lastOpened: S.last && byKey(S.last) ? S.last : null,""", """        lastOpened: S.last && byKey(S.last) ? S.last : null,
        review: (() => { const ids = rvIds(), nd = nextDue(), lessons = (f) => [...new Set(ids.filter(f).map(id => id.split('#')[0]))].slice(0, 6).map(k => `${k} ${titleOf(k)}`);
          return { dueToday: dueIds().length, nextReview: nd ? whenDay(nd) : null, gotWrongLastTime: lessons(id => S.rv[id][2] < 1 && !/#t/.test(id)), wrongWhenCertain: lessons(id => S.rv[id][2] === -1), confidence: calLine() || null }; })(),""")
rep("""        about: 'University-level Engineering courses in the Courses tab: Foundations first, then nine fields. Every lesson has notes, worked examples, a live lab and marked questions; 70% right completes it. Everything is open; each lesson recommends what to know first.',""",
    """        about: 'University-level Engineering courses in the Courses tab: Foundations first, then nine fields. Every lesson has notes, a guess-first question, recall checks after each section, worked examples that open one step at a time, a live lab and marked questions with confidence ratings; 70% right completes it. Answered questions come back in a spaced review (#courses/review); each course page has mixed practice (#courses/review/<course id>). Everything is open; each lesson recommends what to know first.',""")

# update header comment
rep("""   a lesson is done when at least 70% of its marked questions are right. Progress stays on this device. */""",
    """   a lesson is done when at least 70% of its marked questions are right. Progress stays on this device.
   Study tools from learning research: a guess-first question, recall checks after each section, worked examples that open one step at a time,
   confidence ratings, spaced review (#courses/review) and mixed practice (#courses/review/<course>). */""")
open(p, 'w').write(s)
print('ok')
