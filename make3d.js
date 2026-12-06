// Make guide: a 3D assembly scene for every step. Each step names the piece it adds (shape, how many, where, colour);
// the piece flies in and seats itself, then the tool for that step does its job (saw, drill, glue drops, test pulse).
// A diagram, not a photo: simple shapes stand in for the real parts. Same flat two-tone look as assembly3d.js.
import * as THREE from './vendor/three.module.min.js';

(function () {
  const U = window.U, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'); cv.className = 'mk-cv'; cv.setAttribute('aria-hidden', 'true');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }); }
  catch (e) { return; } // no WebGL: the step cards keep their drawn pictures
  renderer.setClearColor(0x000000, 0);

  const rgb = h => new THREE.Vector3((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255);
  const LIGHT = new THREE.Vector3(-0.45, 0.8, 0.55).normalize();
  const COL = { card: [0xe6cfa6, 0xb08f5e], wood: [0xd9bf7a, 0xa8822c], metal: [0xd5ddd6, 0x8fa39a], plastic: [0xfbfcf4, 0xb4c9b2], rubber: [0x33453d, 0x0c1d16],
    red: [0xf0a173, 0xc2622f], blue: [0x9cc8ee, 0x4f86b5], yellow: [0xf2dd7a, 0xc9a53a], green: [0x5fae80, 0x2f6b54], white: [0xfbfcf4, 0xb4c9b2], black: [0x33453d, 0x0c1d16],
    bench: [0xf1f6ea, 0xcfdcc8], lime: [0xe4eeb2, 0xb3c574] };
  const mats = {};
  const toon = name => mats[name] || (mats[name] = new THREE.ShaderMaterial({
    uniforms: { uC: { value: rgb((COL[name] || COL.card)[0]) }, uS: { value: rgb((COL[name] || COL.card)[1]) }, uL: { value: LIGHT } },
    vertexShader: 'varying vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 uC,uS,uL;varying vec3 vN;void main(){float d=dot(normalize(vN),uL);vec3 c=d>.18?uC:(d>-.32?mix(uC,uS,.6):uS);gl_FragColor=vec4(c,1.);}'
  }));
  const ink = new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.016,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(.035,.085,.062,1.);}' });
  const mesh = (geo, col) => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo, toon(col)), new THREE.Mesh(geo, ink)); return g; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (r1, r2, h, s = 32) => new THREE.CylinderGeometry(r1, r2, h, s);

  const SHAPES = ['sheet', 'block', 'rod', 'wheel', 'cylinder', 'ball', 'cone', 'wire', 'none'];
  const PLACES = ['base', 'top', 'middle', 'front', 'back', 'ends', 'left', 'right', 'sides', 'corners', 'around'];

  /* a guide written before parts were described (or a step Claude left blank): read the piece from the step's words */
  const WORD = [['wheel', /wheel|caps?\b|lid|disc|gear|pulley/i], ['rod', /axle|skewer|straw|\brod|stick|dowel|pencil|\blegs?\b|nail|shaft|pole/i], ['wire', /wire|string|rubber band|\bband\b|thread|cable|rope|foil strip|strip of foil/i],
    ['cylinder', /bottle|\bcan\b|tube|cup|batter|motor|\bcell|roll/i], ['ball', /ball|bulb|\bled\b|marble|bead/i], ['cone', /cone|funnel|nose/i],
    ['sheet', /card|board|sheet|panel|paper|foil|base|chassis|plate|flap|rectangle|lid/i]];
  const CWORD = [['rubber', /rubber|tyre|tire/i], ['metal', /metal|foil|nail|wire|batter|motor|steel|alumin/i], ['wood', /wood|skewer|stick|dowel|pencil|ply/i], ['blue', /straw|bottle|plastic|water/i], ['red', /\bled\b|bulb|cap/i]];
  function guess(words, kind, i, seen) {
    if (i && /^(test|measure|sand|paint)$/.test(kind)) return ['none', 1, 'middle', 'card'];
    const shape = (WORD.find(([, re]) => re.test(words)) || ['block'])[0], n = +((words.match(/\b([234])\b/) || [])[1]) || ({ two: 2, three: 3, four: 4 })[(words.match(/\b(two|three|four)\b/i) || [''])[0].toLowerCase()] || 1;
    const where = shape === 'wheel' ? 'corners' : shape === 'wire' ? 'around' : shape === 'rod' ? (n > 1 ? 'ends' : 'middle') : shape === 'sheet' ? (seen.sheet++ ? (/fold|stand|leg|flap|wall|side/i.test(words) ? 'back' : 'top') : 'base') : ['middle', 'left', 'right', 'front', 'back'][seen.n++ % 5];
    return [shape, shape === 'wheel' ? 4 : n, where, (CWORD.find(([, re]) => re.test(words)) || ['card'])[0]];
  }

  const scene = new THREE.Scene(), rig = new THREE.Group(); scene.add(rig);
  const cam = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 100);
  const bench = mesh(box(3.5, 0.08, 2.5), 'bench'); bench.position.y = -0.54; scene.add(bench);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(2.6, 48), new THREE.MeshBasicMaterial({ color: 0x0d2018, transparent: true, opacity: 0.13 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.6; scene.add(shadow);
  /* tools: one of each, moved to wherever the current step is working */
  const bar = mesh(box(1.1, 0.05, 0.14), 'metal'), barH = mesh(box(0.22, 0.16, 0.16), 'black'); barH.position.set(0.6, 0.04, 0); bar.add(barH);
  const bit = mesh(cyl(0.13, 0.13, 0.42), 'black'), tip = mesh(cyl(0.045, 0.01, 0.5, 12), 'metal'); tip.position.y = -0.44; bit.add(tip);
  const drops = [0, 1, 2, 3].map(() => new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color: 0x6fa8dc })));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 8, 64), new THREE.MeshBasicMaterial({ color: 0xa8822c, transparent: true, opacity: 0 })); ring.rotation.x = Math.PI / 2;
  scene.add(bar, bit, ring, ...drops);
  const TOOL = { cut: 'bar', sand: 'bar', paint: 'bar', measure: 'bar', drill: 'bit', join: 'bit', pour: 'drops', glue: 'drops' }; // anything else: a pulse where the part seats

  let steps = [], guide = null, host = null, cur = 0, t0 = 0, raf = 0;

  function build(g) {
    rig.clear(); steps = []; let top = -0.5; const seen = { sheet: 0, n: 0 };
    g.steps.forEach((s, i) => {
      const kind = s[3] || 'assemble', p = (Array.isArray(s[4]) && SHAPES.includes(s[4][0]) && s[4]) || guess(s[0] + ' ' + s[1], kind, i, seen);
      const shape = p[0], n = Math.max(1, Math.min(4, p[1] | 0 || 1)), col = COL[p[3]] ? p[3] : 'card';
      let where = PLACES.includes(p[2]) ? p[2] : 'middle'; if (shape === 'wheel' && /^(base|top|middle|around)$/.test(where)) where = n > 2 ? 'corners' : 'sides';
      const parts = [], flat = /^(base|top|middle)$/.test(where), fold = kind === 'fold';
      for (let j = 0; j < (shape === 'none' ? 0 : shape === 'wire' ? 1 : n); j++) {
        const side = j % 2 ? 1 : -1, spread = n > 1 ? (j - (n - 1) / 2) * (1.5 / n) : 0, pair = n > 2 ? (j < 2 ? -0.55 : 0.55) : 0;
        let geo, h, g2, from = new THREE.Vector3(0, 2.2, 0);
        if (shape === 'sheet') { h = flat ? 0.07 : 0.75; geo = flat ? box(where === 'base' ? 2.0 : 1.3, 0.07, where === 'base' ? 1.3 : 0.85) : /front|back|ends/.test(where) ? box(1.5 / Math.min(n, 2), 0.75, 0.07) : box(0.07, 0.75, 1.0); }
        else if (shape === 'block') { h = 0.36; geo = box(0.46, 0.36, 0.46); }
        else if (shape === 'cylinder') { h = 0.56; geo = cyl(0.24, 0.24, 0.56); }
        else if (shape === 'ball') { h = 0.44; geo = new THREE.SphereGeometry(0.22, 24, 16); }
        else if (shape === 'cone') { h = 0.56; geo = cyl(0.01, 0.28, 0.56); }
        else if (shape === 'rod') { h = flat || /front|back|ends/.test(where) ? 0.09 : 0.9; geo = cyl(0.045, 0.045, h > 0.5 ? 0.9 : 2.6, 14); }
        else if (shape === 'wheel') { h = 0.6; geo = cyl(0.3, 0.3, 0.13); }
        if (shape === 'wire') {
          const a = steps.flatMap(x => x.parts).slice(-2).map(x => x.userData.home), A = a[0] || new THREE.Vector3(-0.8, -0.4, 0.3), B = a[1] || new THREE.Vector3(0.8, -0.4, -0.3);
          const pts = [A.clone(), new THREE.Vector3((A.x + B.x) / 2 - 0.2, Math.max(A.y, B.y) + 0.45, (A.z + B.z) / 2 + 0.35), B.clone()];
          g2 = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.035, 8), col === 'card' ? 'red' : col); g2.userData.wire = true; from.set(0, 0, 0); h = 0;
        } else {
          g2 = mesh(geo, col); let x = 0, y = -0.5 + h / 2, z = 0;
          if (flat) { y = top + h / 2; x = spread; if (j === n - 1) top += h; }
          else if (where === 'front' || where === 'back') { z = where === 'front' ? 0.62 : -0.62; x = shape === 'rod' ? 0 : spread; if (shape === 'rod') z += spread * 0.3; from.set(0, 0, z * 2.5); }
          else if (where === 'ends') { z = side * 0.62; x = shape === 'rod' ? 0 : pair; from.set(0, 0, side * 1.8); }
          else if (where === 'left' || where === 'right') { x = where === 'left' ? -1.05 : 1.05; z = spread; from.set(x * 1.8, 0, 0); }
          else if (where === 'sides') { x = side * 1.05; z = pair; from.set(side * 1.9, 0, 0); }
          else if (where === 'corners') { x = side * 1.05; z = j < 2 ? -0.62 : 0.62; if (n < 3) z = 0; from.set(side * 1.9, 0, 0); }
          else if (where === 'around') { y = top + h / 2; from.set(0, 2.2, 0); }
          if (shape === 'rod' && h < 0.5) { g2.rotation.z = Math.PI / 2; y = -0.2; }
          if (shape === 'wheel') { const sp = mesh(box(0.5, 0.15, 0.09), col === 'card' ? 'yellow' : 'lime'); g2.add(sp); g2.userData.wheel = true; g2.rotation.z = Math.PI / 2; x = side * 1.32; y = -0.2; }
          g2.position.set(x, y, z);
        }
        g2.userData.home = g2.position.clone(); g2.userData.rz = g2.rotation.z; g2.userData.from = fold ? new THREE.Vector3() : from; g2.userData.fold = fold; g2.visible = false; rig.add(g2); parts.push(g2);
      }
      // where the tool works: on this step's piece, or on the last piece laid if the step adds none
      const ref = parts.length ? parts : steps.flatMap(x => x.parts).slice(-1), at = new THREE.Vector3(0, -0.4, 0);
      if (ref.length) { ref.forEach(x => at.add(x.userData.home)); at.sub(new THREE.Vector3(0, -0.4, 0)).divideScalar(ref.length); }
      steps.push({ kind, parts, at, tool: TOOL[kind] || 'ring', test: kind === 'test' });
    });
  }

  const ease = x => { x = Math.min(1, Math.max(0, x)); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }; // lands with a small overshoot
  const IN = 1.1, WORK = 1.6, LOOP = 4.4;
  /* everything as it is t seconds into step s */
  function pose(s, t) {
    steps.forEach((st, i) => st.parts.forEach((g, j) => {
      g.visible = i <= s; if (!g.visible) return;
      const k = i < s ? 1 : ease((t - j * 0.14) / 0.85), u = g.userData;
      g.position.copy(u.home).addScaledVector(u.from, 1 - k);
      if (u.wire) { const ix = g.children[0].geometry.index.count; g.children[0].geometry.setDrawRange(0, i < s ? ix : Math.floor(Math.min(1, Math.max(0, t / 1.6)) * ix / 3) * 3); }
      else { g.scale.setScalar(0.75 + 0.25 * Math.min(1, k)); g.rotation.x = u.fold ? (1 - Math.min(1, k)) * -1.35 : 0; }
      if (u.wheel) g.rotation.x = steps[s].test ? Math.max(0, t - IN) * 5 : 0;
    }));
    const st = steps[s], w = (t - IN) / WORK, on = w > 0 && w < 1, a = st.at, sw = Math.sin(w * Math.PI * 4);
    bar.visible = on && st.tool === 'bar'; bit.visible = on && st.tool === 'bit'; drops.forEach(d => d.visible = on && st.tool === 'drops');
    if (bar.visible) { bar.children[0].material = toon(st.kind === 'paint' ? 'red' : st.kind === 'sand' ? 'wood' : st.kind === 'measure' ? 'yellow' : 'metal'); bar.position.set(a.x + sw * 0.35, a.y + 0.32 - (st.kind === 'cut' ? w * 0.22 : 0), a.z); bar.rotation.y = st.kind === 'measure' ? 0 : 0.5; }
    if (bit.visible) { const d = Math.sin(w * Math.PI); bit.position.set(a.x, a.y + 1.25 - d * 0.55, a.z); bit.rotation.y = w * 30; }
    drops.forEach((d, i) => { if (!d.visible) return; const f = (w * 3 + i / 4) % 1; d.material.color.setHex(st.kind === 'glue' ? 0xf2dd7a : 0x6fa8dc); d.position.set(a.x + (i - 1.5) * 0.14, a.y + 1.1 - f * f * 0.9, a.z); });
    const pulse = st.tool === 'ring' && on ? Math.sin(w * Math.PI) : 0;
    ring.position.set(a.x, st.test ? -0.48 : a.y, a.z); ring.material.opacity = pulse * 0.9; ring.scale.setScalar((st.test ? 1.6 : 0.6) + w * (st.test ? 1.2 : 0.7));
    rig.position.y = st.test ? pulse * 0.07 : 0;
    const ang = 0.75 + s * 0.35 + t * 0.1; cam.position.set(Math.sin(ang) * 6.2, 3.3, Math.cos(ang) * 6.2); cam.lookAt(0, -0.15, 0);
  }

  function size() { const r = cv.getBoundingClientRect(); if (!r.width) return; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); }
  /* a still of each finished step goes on its card */
  function shots() {
    renderer.setPixelRatio(1); renderer.setSize(400, 240, false); cam.aspect = 400 / 240; cam.updateProjectionMatrix();
    const out = steps.map((_, i) => { pose(i, IN + WORK * 0.5); renderer.render(scene, cam); return renderer.domElement.toDataURL('image/png'); });
    size(); return out;
  }
  function frame(now) {
    raf = 0; if (!host || !host.isConnected || !cv.offsetParent || !steps.length) return;
    let t = (now - t0) / 1000; if (RM) t = IN + WORK; else if (t > LOOP) { t0 = now; t = 0; } // each step replays like a short clip
    pose(cur, t); renderer.render(scene, cam); if (!RM) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('resize', () => { size(); kick(); });
  addEventListener('hashchange', () => setTimeout(kick, 400));

  /* called by the guide whenever the step changes: host is the stage element, i the step now showing */
  U.mkFilm = (h, g, i) => {
    if (!h || !g || !g.steps) return;
    if (g !== guide || h !== host) {
      guide = g; host = h; build(g); h.prepend(cv); h.classList.add('live'); size();
      const pics = shots(); [...document.querySelectorAll('#mkSteps > .mk-step:not(.mk-why)')].forEach((li, k) => { const art = li.querySelector('.mk-art svg,.mk-art img'); if (!art || !pics[k]) return;
        const im = new Image(); im.src = pics[k]; im.alt = `Step ${k + 1} as a 3D diagram`; art.replaceWith(im); });
    }
    const n = Math.max(0, Math.min(steps.length - 1, i)); if (n !== cur || !raf) { cur = n; t0 = performance.now(); }
    kick();
  };
  const strip = document.getElementById('mkSteps'); if (strip && strip.mkSet) strip.mkSet(0); // a guide was already on the page when this loaded
})();
