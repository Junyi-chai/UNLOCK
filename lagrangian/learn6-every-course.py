import sys
p=sys.argv[1]; s=open(p).read()
def rep(old,new):
    global s
    assert s.count(old)==1,(s.count(old),old[:100]); s=s.replace(old,new)
rep("    recallChecks(el);\n","    recallChecks(el, D.terms);\n")
old=s[s.index("  function recallChecks(el) {"):s.index("      if (ideas.length < 3) return;")]
rep(old, r"""  function recallChecks(el, terms) {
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
""")
rep("      if (ideas.length < 3) return;\n      const list = ideas.slice(0, 8)","      if (ideas.length < 2) return;\n      const list = ideas.slice(0, 7)")
rep("`<li><label><input type=\"checkbox\" data-i=\"${i}\"> ${esc(b.textContent.trim())}</label>","`<li><label><input type=\"checkbox\" data-i=\"${i}\"> ${esc(b.t)}</label>")
rep("const t = list[+b.dataset.see]; t.scrollIntoView","const t = list[+b.dataset.see].el; t.scrollIntoView")
# review: written-answer questions
rep("""      const q = it.q;
      card.innerHTML = `<article class="eqi erv-q"><div class="eq-top"><b>${i + 1}</b><span>From ${from}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>${confRow()}""",
"""      const q = it.q;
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
      card.innerHTML = `<article class="eqi erv-q"><div class="eq-top"><b>${i + 1}</b><span>From ${from}</span><em class="eq-res"></em></div><div class="eq-text">${q.text}</div>${confRow()}""")
open(p,'w').write(s); print('ok')
