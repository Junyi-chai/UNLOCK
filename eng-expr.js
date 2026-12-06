// A small, safe calculator for the Engineering labs and for marking typed answers. No eval: it parses
// + - * / ^, brackets, numbers like 1.2e-3, named variables and a fixed list of functions (angles in radians).
(function (root) {
  const FN = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, ln: Math.log,
    log: Math.log10, abs: Math.abs, min: Math.min, max: Math.max, deg: x => x * 180 / Math.PI, rad: x => x * Math.PI / 180, round: Math.round };
  const CONST = { pi: Math.PI, e: Math.E };
  function compile(src) {
    const s = String(src), toks = []; let m; const re = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(.))/gy;
    while (re.lastIndex < s.length && (m = re.exec(s))) { if (m[1] != null) toks.push({ t: 'n', v: parseFloat(m[1]) }); else if (m[2]) toks.push({ t: 'id', v: m[2] }); else if (m[3] && m[3].trim()) toks.push({ t: m[3] }); }
    let i = 0; const vars = new Set();
    const peek = () => toks[i] || { t: 'end' }, eat = t => { if (peek().t !== t) throw new Error(`expected "${t}" in "${s}"`); return toks[i++]; };
    function expr() { let a = term(); while (peek().t === '+' || peek().t === '-') { const op = toks[i++].t, b = term(), x = a; a = op === '+' ? v => x(v) + b(v) : v => x(v) - b(v); } return a; }
    function term() { let a = unary(); while (peek().t === '*' || peek().t === '/') { const op = toks[i++].t, b = unary(), x = a; a = op === '*' ? v => x(v) * b(v) : v => x(v) / b(v); } return a; }
    function unary() { if (peek().t === '-') { i++; const a = unary(); return v => -a(v); } if (peek().t === '+') { i++; return unary(); } return power(); }
    function power() { const a = atom(); if (peek().t === '^') { i++; const b = unary(); return v => Math.pow(a(v), b(v)); } return a; }
    function atom() {
      const t = peek();
      if (t.t === 'n') { i++; return () => t.v; }
      if (t.t === '(') { i++; const a = expr(); eat(')'); return a; }
      if (t.t === 'id') { i++;
        if (peek().t === '(') { const f = FN[t.v]; if (!f) throw new Error(`unknown function "${t.v}" in "${s}"`); i++; const args = []; if (peek().t !== ')') { args.push(expr()); while (peek().t === ',') { i++; args.push(expr()); } } eat(')'); return v => f(...args.map(a => a(v))); }
        if (t.v in CONST) return () => CONST[t.v];
        vars.add(t.v); return v => { if (!(t.v in v)) throw new Error(`unknown name "${t.v}"`); return v[t.v]; };
      }
      throw new Error(`unexpected "${t.t === 'end' ? 'end' : t.t}" in "${s}"`);
    }
    const f = expr(); if (peek().t !== 'end') throw new Error(`unexpected "${peek().v != null ? peek().v : peek().t}" in "${s}"`);
    f.vars = [...vars]; return f;
  }
  const api = { compile, value: (src, vars) => compile(src)(vars || {}) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EngExpr = api;
})(typeof window !== 'undefined' ? window : globalThis);
