#!/usr/bin/env node
// Builds the Engineering tab's data from the lessons in content/eng/<discipline>/*.md.
//   node tools/build-eng.js            check everything and write eng/index.js and eng/<discipline>.js
//   node tools/build-eng.js --check content/eng/aerospace     check one discipline (or one file) and write nothing
// The format is described in content/eng/FORMAT.md. The site itself has no build step: the files in eng/ are committed.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SRC = process.env.ENG_SRC || path.join(ROOT, 'content/eng'), OUT = process.env.ENG_OUT || path.join(ROOT, 'eng');
const LAX = !!process.env.ENG_LAX; // testing only: skip the size minimums
const SKIP_BAD = !!process.env.ENG_SKIP_BAD; // ship a snapshot: lessons that fail their checks are left out as "being written"
const Expr = require(path.join(ROOT, 'eng-expr.js'));
let katex = null; try { katex = require(path.join(ROOT, 'vendor/katex/katex.min.js')); } catch (e) { console.warn('KaTeX not found: formulas are not checked'); }

const PALETTE = ['#eef3e2', '#a9bfb2', '#e4eeb2', '#f0a173', '#4f9a6e', '#2f6b54', '#1b3a2d', '#12291f', 'none', 'currentcolor'];
const CALLOUTS = { real: 'In real life', key: 'Key idea', watch: 'Watch out', def: 'Definition', try: 'Try it', note: 'Note' };
const SPECIAL = ['First look', 'Explore it', 'Formulas to know', 'Watch out', 'Check yourself', 'Key terms'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const words = s => (s.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;

function frontMatter(text, file, errs) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text); if (!m) { errs.push(`${file}: missing front matter (--- block at the top)`); return [{}, text]; }
  const fm = {}; m[1].split('\n').forEach(l => { const k = /^([a-z]+):\s*(.*)$/.exec(l); if (k) fm[k[1]] = k[2].trim(); });
  return [fm, text.slice(m[0].length)];
}

function makeCtx(file, errs) {
  const ctx = { file, errs, tex: 0, figs: 0, wex: 0, real: 0, links: [], figId: 0,
    err(msg) { errs.push(`${file}: ${msg}`); },
    math(src, display) { ctx.tex++; src = src.trim();
      if (katex) { try { katex.renderToString(src, { throwOnError: true, displayMode: display, strict: false }); } catch (e) { ctx.err(`formula does not render: $${src}$ (${e.message.replace(/^KaTeX parse error: /, '')})`); } }
      return display ? `<div class="tex block">${esc(src)}</div>` : `<span class="tex">${esc(src)}</span>`; },
    inline(s) {
      const keep = []; const hold = h => { keep.push(h); return `\u0001${keep.length - 1}\u0002`; };
      s = s.replace(/\\\$/g, '\u0003');
      s = s.replace(/\$([^$\n]+?)\$/g, (_, t) => hold(ctx.math(t, false)));
      if (s.includes('$')) ctx.err(`stray $ in: "${s.slice(0, 80)}" (write prices as "USD 5" or escape as \\$)`);
      s = s.replace(/`([^`]+)`/g, (_, t) => hold(`<code>${esc(t)}</code>`));
      s = s.replace(/\[\[([a-z0-9-]+\/[a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, to, label) => { ctx.links.push(to); return hold(`<a class="xref" href="#eng/${to}" data-xref="${to}">${label ? esc(label) : '⟦' + to + '⟧'}</a>`); });
      s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>').replace(/\u0003/g, '$');
      return s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
    },
    figure(lines) {
      let caption = ''; if (/^caption:/.test(lines[0] || '')) caption = lines.shift().replace(/^caption:\s*/, '');
      let svg = lines.join('\n').trim(); ctx.figs++;
      if (!/^<svg[\s>]/.test(svg) || !/<\/svg>$/.test(svg)) ctx.err('figure must be one <svg>…</svg> element after the caption line');
      if (!caption) ctx.err('figure needs a first line "caption: …"');
      checkSvg(svg, ctx);
      const p = `f${slug(path.basename(file, '.md')).slice(0, 12)}${++ctx.figId}-`;
      svg = svg.replace(/\bid="([^"]+)"/g, (_, id) => `id="${p}${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${p}${id})`).replace(/href="#([^"]+)"/g, (_, id) => `href="#${p}${id}"`);
      svg = svg.replace(/^<svg/, '<svg role="img" aria-label="' + esc(caption) + '"');
      return `<figure class="efig"><div class="efig-in">${svg}</div><figcaption>${ctx.inline(caption)}</figcaption></figure>`;
    }
  };
  return ctx;
}

function checkSvg(svg, ctx) {
  if (!/viewBox="0 0 \d+ \d+"/.test(svg)) ctx.err('svg needs viewBox="0 0 W H"');
  if (/<(script|style|foreignObject|image|iframe|use\s[^>]*href="(?!#))/i.test(svg) || /\son[a-z]+\s*=/i.test(svg) || /(href|src)\s*=\s*"(?!#)/i.test(svg)) ctx.err('svg may not contain script, style, foreignObject, images, event handlers or outside links');
  if (/font-family/i.test(svg)) ctx.err('svg text must not set font-family (the page font is used)');
  (svg.match(/(?:fill|stroke|stop-color|flood-color)="([^"]+)"/g) || []).forEach(a => { const v = a.split('"')[1].toLowerCase(); if (!PALETTE.includes(v) && !/^url\(#/.test(v)) ctx.err(`svg colour ${v} is not in the palette (${PALETTE.slice(0, 8).join(' ')})`); });
  if (/style="/i.test(svg)) ctx.err('svg must not use style="" attributes (use fill, stroke, opacity attributes and the classes flow, spin, pulse, bob)');
  (svg.match(/font-size="([\d.]+)"/g) || []).forEach(a => { if (parseFloat(a.split('"')[1]) < 13) ctx.err('svg text smaller than 13 is unreadable on phones'); });
  if (/<text/.test(svg) && !/font-size=/.test(svg)) ctx.err('svg <text> needs font-size');
  // tag balance
  const stack = []; const re = /<(\/?)([a-zA-Z][\w:-]*)([^<>]*?)(\/?)>/g; let m;
  while ((m = re.exec(svg))) { if (m[1]) { const top = stack.pop(); if (top !== m[2]) { ctx.err(`svg tags do not balance near </${m[2]}> (open: <${top}>)`); return; } } else if (!m[4]) stack.push(m[2]); }
  if (stack.length) ctx.err(`svg has unclosed <${stack.pop()}>`);
  if (/&(?!amp;|lt;|gt;|quot;|#\d+;|#x[0-9a-f]+;)/i.test(svg)) ctx.err('svg contains a bare & (write &amp;)');
}

// Blocks of a teaching section -> HTML
function blocks(lines, ctx) {
  const out = []; let i = 0, para = [], inWex = false;
  const flush = () => { if (para.length) { out.push(`<p>${ctx.inline(para.join(' '))}</p>`); para = []; } };
  const closeWex = () => { if (inWex) { out.push('</div>'); inWex = false; } };
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) { flush(); const kind = l.slice(3).trim(), body = []; i++; while (i < lines.length && !/^```\s*$/.test(lines[i])) body.push(lines[i++]); i++;
      if (kind === 'figure') out.push(ctx.figure(body)); else if (kind === 'lab') ctx.err('a lab block belongs in "## Explore it"'); else out.push(`<pre class="code"><code>${esc(body.join('\n'))}</code></pre>`); continue; }
    if (/^\$\$/.test(l)) { flush(); let src = l.replace(/^\$\$/, ''); if (/\$\$\s*$/.test(src)) src = src.replace(/\$\$\s*$/, ''); else { i++; while (i < lines.length && !/\$\$\s*$/.test(lines[i])) src += '\n' + lines[i++]; if (i < lines.length) src += '\n' + lines[i].replace(/\$\$\s*$/, ''); } i++; out.push(ctx.math(src, true)); continue; }
    if (/^>/.test(l)) { flush(); const q = []; while (i < lines.length && /^>/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ''));
      const h = /^\[!(\w+)\]\s*(.*)$/.exec(q[0] || ''); if (!h || !CALLOUTS[h[1]]) { ctx.err(`callout must start with one of [!real] [!key] [!watch] [!def] [!try] [!note]: "${(q[0] || '').slice(0, 60)}"`); continue; }
      if (h[1] === 'real') ctx.real++;
      out.push(`<aside class="call ${h[1]}"><b class="call-k">${CALLOUTS[h[1]]}</b>${h[2] ? `<h4>${ctx.inline(h[2])}</h4>` : ''}${blocks(q.slice(1), ctx)}</aside>`); continue; }
    if (/^### /.test(l)) { flush(); closeWex(); const t = l.slice(4).trim(), w = /^Worked example:?\s*(.*)$/i.exec(t);
      if (w) { ctx.wex++; inWex = true; out.push(`<div class="wex"><h4><i>Worked example ${ctx.wex}</i>${ctx.inline(w[1])}</h4>`); } else out.push(`<h4 class="sub">${ctx.inline(t)}</h4>`); i++; continue; }
    if (/^#### /.test(l)) { flush(); out.push(`<h5>${ctx.inline(l.slice(5).trim())}</h5>`); i++; continue; }
    if (/^(- |\d+\. )/.test(l)) { flush(); const ord = /^\d+\. /.test(l), items = [];
      while (i < lines.length && (ord ? /^\d+\. /.test(lines[i]) : /^- /.test(lines[i]))) { let it = lines[i++].replace(/^(- |\d+\. )/, ''); while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*```/.test(lines[i])) it += ' ' + lines[i++].trim(); items.push(`<li>${ctx.inline(it)}</li>`); }
      out.push(`<${ord ? 'ol' : 'ul'}>${items.join('')}</${ord ? 'ol' : 'ul'}>`); continue; }
    if (/^\|/.test(l)) { flush(); const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = r => r.replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim()); const head = cells(rows[0]), body = rows.slice(/^\|[\s:|-]+\|?\s*$/.test(rows[1] || '') ? 2 : 1);
      out.push(`<div class="etable"><table><thead><tr>${head.map(c => `<th>${ctx.inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${cells(r).map(c => `<td>${ctx.inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue; }
    if (!l.trim()) { flush(); i++; continue; }
    if (/^#/.test(l)) ctx.err(`unexpected heading inside a section: "${l.slice(0, 60)}"`);
    para.push(l.trim()); i++;
  }
  flush(); closeWex(); return out.join('');
}

function parseLab(lines, ctx) {
  const lab = { title: '', intro: '', vars: [], consts: {}, outs: [], plot: null, line: null, try: '' };
  lines.forEach(raw => { const l = raw.trim(); if (!l) return; let m;
    if ((m = /^(title|intro|try):\s*(.*)$/.exec(l))) lab[m[1]] = ctx.inline(m[2]);
    else if ((m = /^var\s+(\w+)\s*=\s*([-\d.e]+)\s*\|\s*([-\d.e]+)\s*\.\.\s*([-\d.e]+)\s+step\s+([\d.e-]+)\s*\|\s*([^|]+?)\s*(?:\|\s*(.*))?$/.exec(l))) lab.vars.push({ id: m[1], value: +m[2], min: +m[3], max: +m[4], step: +m[5], label: m[6], unit: m[7] || '' });
    else if ((m = /^const\s+(\w+)\s*=\s*([-\d.e]+)$/.exec(l))) lab.consts[m[1]] = +m[2];
    else if ((m = /^out\s+(\w+)\s*=\s*([^|]+?)\s*\|\s*([^|]+?)\s*(?:\|\s*(.*))?$/.exec(l))) lab.outs.push({ id: m[1], expr: m[2], label: m[3], unit: m[4] || '' });
    else if ((m = /^plot\s+(\w+)(?:\s*,\s*(\w+))?\s+vs\s+(\w+)\s*(?:\|\s*(.*))?$/.exec(l))) lab.plot = { y: [m[1]].concat(m[2] ? [m[2]] : []), x: m[3], title: m[4] || '' };
    else if ((m = /^line\s+(\w+)\s*=\s*([^|]+?)\s*\|\s*(.*)$/.exec(l))) lab.line = { id: m[1], expr: m[2], label: m[3] };
    else ctx.err(`lab line not understood: "${l.slice(0, 70)}"`);
  });
  if (!lab.title) ctx.err('lab needs "title:"'); if (!lab.try) ctx.err('lab needs "try:" (a task for the student)');
  if (lab.vars.length < 2 || lab.vars.length > 5) ctx.err('lab needs 2 to 5 "var" sliders'); if (!lab.outs.length) ctx.err('lab needs at least one "out"'); if (!lab.plot) ctx.err('lab needs a "plot" line');
  // evaluate at defaults and across the sweep
  const run = over => { const v = Object.assign({}, lab.consts); lab.vars.forEach(x => { v[x.id] = x.value; }); Object.assign(v, over); lab.outs.forEach(o => { v[o.id] = Expr.value(o.expr, v); }); if (lab.line) v[lab.line.id] = Expr.value(lab.line.expr, v); return v; };
  try { const v = run({}); lab.outs.forEach(o => { if (!isFinite(v[o.id])) ctx.err(`lab output ${o.id} is not a finite number at the starting values`); });
    lab.vars.forEach(x => { if (!(x.min < x.max) || x.value < x.min || x.value > x.max) ctx.err(`lab var ${x.id}: starting value must lie inside its range`); [x.min, x.max].forEach(e => { const w = run({ [x.id]: e }); lab.outs.forEach(o => { if (!isFinite(w[o.id])) ctx.err(`lab output ${o.id} is not finite when ${x.id} = ${e}`); }); }); });
    if (lab.plot) { if (!lab.vars.some(x => x.id === lab.plot.x)) ctx.err(`plot x "${lab.plot.x}" must be a var`); lab.plot.y.forEach(y => { if (!lab.outs.some(o => o.id === y)) ctx.err(`plot y "${y}" must be an out`); }); }
  } catch (e) { ctx.err('lab: ' + e.message); }
  return lab;
}

function parseQuestions(lines, ctx) {
  const qs = []; let q = null;
  const push = () => { if (!q) return;
    if (q.type === 'mcq') { if (q.opts.length < 3 || q.opts.length > 4) ctx.err(`question ${q.n}: mcq needs 3 or 4 options`); if (q.opts.filter(o => o.ok).length !== 1) ctx.err(`question ${q.n}: mcq needs exactly one (x) option`); }
    if (q.type === 'num') { if (q.ans == null) ctx.err(`question ${q.n}: num needs a line "= value ± tolerance unit | calc: expression"`);
      else if (!q.calc) ctx.err(`question ${q.n}: num needs "| calc: expression" so the answer can be checked`);
      else { try { const c = Expr.value(q.calc, {}); if (!(Math.abs(c - q.ans) <= q.tol + 1e-12)) ctx.err(`question ${q.n}: stated answer ${q.ans} does not match calc ${q.calc} = ${+c.toPrecision(6)} within ±${q.tol}`); } catch (e) { ctx.err(`question ${q.n}: calc "${q.calc}": ${e.message}`); } } delete q.calc; }
    if (!q.why.length) ctx.err(`question ${q.n}: needs an explanation line starting with ">"`);
    q.why = blocks(q.why, ctx); q.text = ctx.inline(q.text.join(' ')); q.opts = q.opts.map(o => ({ t: ctx.inline(o.t), ok: o.ok })); if (q.type !== 'mcq') delete q.opts; qs.push(q); q = null; };
  lines.forEach(raw => { let m;
    if ((m = /^(\d+)\.\s*\[(mcq|num|open)\]\s*(.*)$/.exec(raw))) { push(); q = { n: +m[1], type: m[2], text: [m[3]], opts: [], why: [] }; return; }
    if (!q) { if (raw.trim()) ctx.err(`Check yourself: line outside a question: "${raw.slice(0, 60)}"`); return; }
    const l = raw.trim(); if (!l) return;
    if ((m = /^- \((x| )\)\s*(.*)$/.exec(l))) q.opts.push({ t: m[2], ok: m[1] === 'x' });
    else if ((m = /^=\s*(-?[\d.]+(?:e-?\d+)?)\s*(?:±|\+-|\+\/-)\s*([\d.]+(?:e-?\d+)?)\s*([^|]*?)\s*(?:\|\s*calc:\s*(.*))?$/.exec(l))) { q.ans = +m[1]; q.tol = +m[2]; q.unit = m[3] || ''; q.calc = m[4]; }
    else if (/^=/.test(l)) ctx.err(`question ${q.n}: answer line not understood: "${l}"`);
    else if (/^>/.test(l)) q.why.push(l.replace(/^>\s?/, ''));
    else if (q.why.length) ctx.err(`question ${q.n}: explanation lines must each start with ">"`);
    else q.text.push(l);
  }); push();
  return qs;
}

function parseTopic(file, errs) {
  const [fm, body] = frontMatter(fs.readFileSync(file, 'utf8').replace(/\r/g, ''), path.relative(ROOT, file), errs), ctx = makeCtx(path.relative(ROOT, file), errs);
  ['id', 'title', 'stage', 'minutes', 'summary', 'real', 'keywords', 'builds', 'prereq'].forEach(k => { if (!fm[k]) ctx.err(`front matter needs "${k}:"`); });
  if (fm.id && fm.id !== slug(fm.id)) ctx.err('id must be lower-case words joined by hyphens');
  const list = s => (s || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
  // split on "## "
  const secs = []; let cur = null, fence = false;
  body.split('\n').forEach(l => { if (/^```/.test(l)) fence = !fence; if (!fence && /^## /.test(l)) { cur = { title: l.slice(3).trim(), lines: [] }; secs.push(cur); } else if (cur) cur.lines.push(l); else if (l.trim()) ctx.err(`text before the first "## " heading: "${l.slice(0, 60)}"`); });
  const get = n => secs.find(s => s.title === n), t = { id: fm.id, title: fm.title, stage: fm.stage, minutes: +fm.minutes || 20, summary: fm.summary, real: fm.real, keywords: list(fm.keywords), builds: list(fm.builds), prereq: fm.prereq === 'none' ? [] : list(fm.prereq) };
  SPECIAL.forEach(n => { if (!get(n)) ctx.err(`missing section "## ${n}"`); });
  const first = get('First look'); t.first = first ? blocks(first.lines, ctx) : '';
  t.sections = secs.filter(s => !SPECIAL.includes(s.title)).map(s => ({ title: s.title, html: blocks(s.lines, ctx) }));
  t.sections.forEach(s => { if (/^\d/.test(s.title)) ctx.err(`section "${s.title}": do not number sections, the page numbers them`); });
  const ex = get('Explore it'); if (ex) { const li = ex.lines, a = li.findIndex(l => /^```lab/.test(l)); if (a < 0) ctx.err('"## Explore it" needs a ```lab block'); else { const b = li.findIndex((l, k) => k > a && /^```\s*$/.test(l)); t.lab = parseLab(li.slice(a + 1, b), ctx); } }
  const items = n => (get(n) ? get(n).lines : []).reduce((a, l) => { if (/^- /.test(l)) a.push(l.slice(2)); else if (l.trim() && a.length) a[a.length - 1] += ' ' + l.trim(); return a; }, []);
  t.formulas = items('Formulas to know').map(l => { const m = /^\$(.+)\$\s*::\s*(.+)$/.exec(l); if (!m) { ctx.err(`formula line must be "- $formula$ :: what it tells you": "${l.slice(0, 60)}"`); return null; } return { tex: ctx.math(m[1], true), note: ctx.inline(m[2]) }; }).filter(Boolean);
  t.watch = items('Watch out').map(l => ctx.inline(l));
  t.terms = items('Key terms').map(l => { const m = /^\*\*(.+?)\*\*:?\s*(.+)$/.exec(l); if (!m) { ctx.err(`key term line must be "- **Term**: meaning": "${l.slice(0, 60)}"`); return null; } return { term: m[1], def: ctx.inline(m[2]), plain: m[2].replace(/\$[^$]*\$/g, '').replace(/[*`]/g, '') }; }).filter(Boolean);
  t.questions = get('Check yourself') ? parseQuestions(get('Check yourself').lines, ctx) : [];
  // size and shape rules
  const text = [t.first].concat(t.sections.map(s => s.html)).join(' '), wc = words(text);
  t.counts = { sections: t.sections.length, questions: t.questions.length, examples: ctx.wex, words: wc };
  const need = (ok, msg) => { if (!ok && !LAX) ctx.err(msg); };
  need(wc >= 3000, `lesson text is ${wc} words; write at least 3000 (aim for 3200 to 4200)`);
  need(t.sections.length >= 7, `${t.sections.length} teaching sections; write at least 7`);
  need(t.sections.length && t.sections[t.sections.length - 1].title === 'Going deeper', 'the last teaching section must be "## Going deeper"');
  need(ctx.wex >= 5, `${ctx.wex} worked examples; write at least 5`);
  need(ctx.real >= 3, `${ctx.real} [!real] real-life callouts; write at least 3`);
  need(ctx.figs >= 2, `${ctx.figs} figures; draw at least 2`);
  need(t.formulas.length >= 6, 'Formulas to know needs at least 6 formulas');
  need(t.watch.length >= 4, 'Watch out needs at least 4 items');
  need(t.terms.length >= 8, 'Key terms needs at least 8 terms');
  const by = k => t.questions.filter(q => q.type === k).length;
  need(t.questions.length >= 18 && by('mcq') >= 6 && by('num') >= 8 && by('open') >= 2, `Check yourself has ${t.questions.length} questions (${by('mcq')} mcq, ${by('num')} num, ${by('open')} open); write at least 18 with at least 6 mcq, 8 num and 2 open`);
  t.questions.forEach((q, k) => { if (q.n !== k + 1) ctx.err(`Check yourself: question numbers must run 1, 2, 3… (found ${q.n} at position ${k + 1})`); });
  need(t.keywords.length >= 6, 'keywords: give at least 6 words a student might type or say');
  need(t.builds.length >= 2, 'builds: name at least 2 things a student could build that need this topic');
  t._links = ctx.links; return t;
}

function parseDiscipline(dir, errs, soft) {
  const metaFile = path.join(dir, '_discipline.md'), rel = path.relative(ROOT, dir), d = { id: path.basename(dir), topics: [] };
  if (!fs.existsSync(metaFile)) { if (!soft) errs.push(`${rel}: missing _discipline.md`); }
  else { const [fm, body] = frontMatter(fs.readFileSync(metaFile, 'utf8').replace(/\r/g, ''), rel + '/_discipline.md', errs), ctx = makeCtx(rel + '/_discipline.md', errs);
    ['title', 'tagline', 'order', 'builds', 'requires'].forEach(k => { if (!fm[k]) ctx.err(`front matter needs "${k}:"`); });
    d.requires = fm.requires === 'none' ? [] : (fm.requires || '').split(',').map(x => x.trim()).filter(Boolean);
    const lines = body.split('\n'), a = lines.findIndex(l => /^```cover/.test(l)), b = lines.findIndex((l, k) => k > a && /^```\s*$/.test(l));
    if (a < 0) ctx.err('needs a ```cover block with one <svg viewBox="0 0 800 480">'); else { const svg = lines.slice(a + 1, b).join('\n').trim(); checkSvg(svg, ctx); if (!/viewBox="0 0 800 480"/.test(svg)) ctx.err('cover svg must use viewBox="0 0 800 480"');
      d.cover = svg.replace(/\bid="([^"]+)"/g, (_, id) => `id="cv-${d.id}-${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#cv-${d.id}-${id})`).replace(/href="#([^"]+)"/g, (_, id) => `href="#cv-${d.id}-${id}"`).replace(/^<svg/, '<svg aria-hidden="true"'); }
    const intro = (a < 0 ? lines : lines.slice(0, a)).join('\n').trim(); if (words(intro) < 40) ctx.err('write an intro paragraph of at least 40 words above the cover');
    Object.assign(d, { title: fm.title, tagline: fm.tagline, order: +fm.order || 99, builds: (fm.builds || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean), intro: blocks(intro.split('\n'), ctx) }); }
  fs.readdirSync(dir).filter(f => /^\d\d-.*\.md$/.test(f)).sort().forEach(f => { const e = [], t = parseTopic(path.join(dir, f), e);
    if (e.length && SKIP_BAD && soft) { console.log(`Skipped ${rel}/${f} (${e.length} problem(s)); it ships as "being written".`); return; } errs.push(...e); d.topics.push(t); });
  const ids = d.topics.map(t => t.id); ids.forEach((id, i) => { if (ids.indexOf(id) !== i) errs.push(`${rel}: two topics share the id "${id}"`); });
  return d;
}

// The syllabus fixes every course and lesson. Lessons not written yet are shipped as "being written" entries, so links and prerequisites to them still resolve.
function readSyllabus() {
  const f = path.join(SRC, 'SYLLABUS.md'); if (!fs.existsSync(f)) return [];
  const out = []; let cur = null;
  fs.readFileSync(f, 'utf8').replace(/\r/g, '').split('\n').forEach(line => {
    let m;
    if ((m = line.match(/^## (\S+) \(order (\d+)[^)]*\)\s*[—-]\s*"([^"]+)"/))) { cur = { id: m[1], order: +m[2], title: m[3], requires: [], about: [], lessons: [] }; out.push(cur); return; }
    if (!cur) return;
    if ((m = line.match(/^requires:\s*(.*)$/))) { cur.requires = m[1].split(',').map(x => x.trim()).filter(x => x && x !== 'none'); return; }
    if ((m = line.match(/^\d+\.\s+`([a-z0-9-]+)`\s*[—-]\s*(.*)$/))) {
      const rest = m[2], pm = rest.match(/\s*prereq:\s*(.*)$/), body = pm ? rest.slice(0, pm.index) : rest, c = body.indexOf(':');
      cur.lessons.push({ id: m[1], title: (c > 0 ? body.slice(0, c) : body).trim(), outline: (c > 0 ? body.slice(c + 1) : '').trim().replace(/\.$/, ''),
        prereq: pm ? pm[1].split(',').map(x => x.trim()).filter(x => x && x !== 'none') : [] }); return; }
    if (line.trim() && !line.startsWith('#') && !cur.lessons.length) cur.about.push(line.trim());
  });
  return out;
}
function plannedTopic(l) { return { id: l.id, title: l.title, stage: '', minutes: 0, summary: l.outline ? l.outline[0].toUpperCase() + l.outline.slice(1) + '.' : '', real: '', keywords: [], builds: [], prereq: l.prereq, planned: true, sections: [], terms: [], _links: [], counts: { words: 0, sections: 0, examples: 0, questions: 0, marked: 0 } }; }

function main() {
  const args = process.argv.slice(2), check = args[0] === '--check', errs = [];
  if (check) { const target = path.resolve(args[1] || SRC);
    if (fs.statSync(target).isFile()) { const t = parseTopic(target, errs); report(errs); if (!errs.length) console.log(`OK ${t.title}: ${t.counts.words} words, ${t.counts.sections} sections, ${t.counts.examples} worked examples, ${t.counts.questions} questions`); return; }
    const dirs = fs.existsSync(path.join(target, '_discipline.md')) || /\d\d-/.test(fs.readdirSync(target).join(' ')) ? [target] : fs.readdirSync(target).map(f => path.join(target, f)).filter(f => fs.statSync(f).isDirectory());
    dirs.forEach(dir => { const d = parseDiscipline(dir, errs); console.log(`${d.id}: ${d.topics.length} topics, ${d.topics.reduce((a, t) => a + t.counts.words, 0)} words`); d.topics.forEach(t => console.log(`   ${t.id}: ${t.counts.words} words, ${t.counts.examples} examples, ${t.counts.questions} questions`)); });
    report(errs); return; }
  const syl = readSyllabus(), written = fs.readdirSync(SRC).map(f => path.join(SRC, f)).filter(f => fs.statSync(f).isDirectory() && (fs.existsSync(path.join(f, '_discipline.md')) || fs.readdirSync(f).some(x => /^\d\d-.*\.md$/.test(x))));
  const parsed = new Map(written.map(dir => [path.basename(dir), parseDiscipline(dir, errs, true)]));
  syl.forEach(sc => { let d = parsed.get(sc.id);
    if (!d) { d = { id: sc.id, topics: [] }; parsed.set(sc.id, d); }
    if (!d.title) Object.assign(d, { title: sc.title, tagline: sc.about.join(' ').split('. ')[0].replace(/\.$/, '') + (sc.about.length ? '.' : ''), order: sc.order, builds: [], intro: sc.about.length ? `<p>${esc(sc.about.join(' '))}</p>` : '', cover: '', requires: sc.requires, draft: true });
    const have = new Map(d.topics.map(t => [t.id, t]));
    d.topics.forEach(t => { if (!sc.lessons.some(l => l.id === t.id)) errs.push(`content/eng/${d.id}: lesson "${t.id}" is not in SYLLABUS.md`); });
    d.topics = sc.lessons.map(l => have.get(l.id) || plannedTopic(l));
    d.topics.forEach((t, i) => { if (t.planned) { const near = d.topics.slice(0, i).reverse().find(x => !x.planned) || d.topics.slice(i).find(x => !x.planned); t.stage = near ? near.stage : 'The course'; } }); });
  const ds = [...parsed.values()].filter(d => d.topics.length).sort((a, b) => a.order - b.order);
  const all = new Map(); ds.forEach(d => d.topics.forEach(t => all.set(d.id + '/' + t.id, t.title)));
  ds.forEach(d => { (d.requires || []).forEach(to => { if (!all.has(to)) errs.push(`content/eng/${d.id}/_discipline.md: requires "${to}" which does not exist (write course/topic)`); });
    d.topics.forEach(t => { t.prereq = t.prereq.map(p => p.includes('/') ? p : d.id + '/' + p); t.prereq.forEach(to => { if (!all.has(to)) errs.push(`content/eng/${d.id}: prereq "${to}" of "${t.id}" does not exist`); });
      t._links.forEach(to => { if (!all.has(to)) errs.push(`content/eng/${d.id}: link [[${to}]] in "${t.id}" points to a topic that does not exist`); }); }); });
  if (errs.length) { report(errs); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  const fill = h => h.replace(/⟦([^⟧]+)⟧/g, (_, to) => esc(all.get(to) || to)), J = o => fill(JSON.stringify(o)).replace(/<\/script/gi, '<\\/script').replace(/\u2028|\u2029/g, ' ');
  const index = { disciplines: ds.map(d => ({ id: d.id, title: d.title, tagline: d.tagline, requires: d.requires || [], builds: d.builds, intro: d.intro, cover: d.cover, draft: !!d.draft, topics: d.topics.map(t => ({ id: t.id, title: t.title, planned: !!t.planned, stage: t.stage, minutes: t.minutes, summary: t.summary, real: t.real, keywords: t.keywords, builds: t.builds, prereq: t.prereq, heads: t.sections.map(s => s.title), terms: t.terms.map(x => x.term), counts: t.counts })) })) };
  fs.writeFileSync(path.join(OUT, 'index.js'), `/* Built by tools/build-eng.js from content/eng. Do not edit by hand. */\nwindow.UNLOCK_ENG=${J(index)};\n`);
  ds.forEach(d => { const data = {}; d.topics.filter(t => !t.planned).forEach(t => { data[t.id] = { first: t.first, sections: t.sections, lab: t.lab, formulas: t.formulas, watch: t.watch, terms: t.terms.map(x => ({ term: x.term, def: x.def })), questions: t.questions }; });
    fs.writeFileSync(path.join(OUT, d.id + '.js'), `/* Built by tools/build-eng.js from content/eng/${d.id}. Do not edit by hand. */\nwindow.UNLOCK_ENG_DATA=window.UNLOCK_ENG_DATA||{};window.UNLOCK_ENG_DATA[${JSON.stringify(d.id)}]=${J(data)};\n`); });
  const nw = ds.reduce((a, d) => a + d.topics.filter(t => !t.planned).length, 0);
  console.log(`Built ${ds.length} disciplines, ${nw} written lessons (${all.size - nw} still being written), ${ds.reduce((a, d) => a + d.topics.reduce((b, t) => b + t.counts.words, 0), 0)} words.`);
}
function report(errs) { if (!errs.length) { console.log('No problems found.'); return; } console.log(`${errs.length} problem(s):`); errs.forEach(e => console.log(' - ' + e)); process.exitCode = 1; }
main();
