// Build guide: an assembly film for any build. Each build step adds the part its words describe (motor, board, battery,
// drum, wheel...), so a drone, a robot arm or an AI-planned washing machine all get one. A diagram, not a photo:
// simple shapes stand in for the real parts. Each step also gets a still, shown beside it in the build steps.
import * as THREE from './vendor/three.module.min.js';

(function () {
  const host = document.getElementById('asm'), cv = document.getElementById('asmCv');
  if (!host || !cv) return;
  const U = window.U, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }); }
  catch (e) { host.hidden = true; return; }
  renderer.setClearColor(0x000000, 0);

  /* house style (same as the home-page drone): flat two-tone shading with an ink outline */
  const rgb = h => new THREE.Vector3((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255);
  const LIGHT = new THREE.Vector3(-0.45, 0.8, 0.55).normalize();
  const toon = (c, s) => new THREE.ShaderMaterial({
    uniforms: { uC: { value: rgb(c) }, uS: { value: rgb(s) }, uL: { value: LIGHT } },
    vertexShader: 'varying vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 uC,uS,uL;varying vec3 vN;void main(){float d=dot(normalize(vN),uL);vec3 c=d>.18?uC:(d>-.32?mix(uC,uS,.6):uS);gl_FragColor=vec4(c,1.);}'
  });
  const M = {
    base: toon(0x3a7a61, 0x1d4a3a), white: toon(0xfbfcf4, 0xb4c9b2), lime: toon(0xe4eeb2, 0xb3c574), coral: toon(0xf0a173, 0xc2622f),
    pcb: toon(0x4f9a6e, 0x2f6b54), chip: toon(0x183629, 0x0c1d16), metal: toon(0xd5ddd6, 0x8fa39a), blue: toon(0xd6ecff, 0x8fb6d9), gold: toon(0xd9bf7a, 0xa8822c)
  };
  const ink = new THREE.ShaderMaterial({
    side: THREE.BackSide, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.018,1.);}',
    fragmentShader: 'void main(){gl_FragColor=vec4(.035,.085,.062,1.);}'
  });
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo, M[mat]), new THREE.Mesh(geo, ink)); g.position.set(x, y, z); return g; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (r1, r2, h, s = 28) => new THREE.CylinderGeometry(r1, r2, h, s);

  /* what a step adds, read from its words and the parts it names */
  const KINDS = [
    ['test', /\b(test|calibrat|check|code|write|tune|program|measure|bind|plot|compare|collect|light up|spin one|sound|balance and|load test|brake|dashboard|requirement|prototype)/i],
    ['prop', /prop|blade|fan\b|rotor|impeller/i], ['wheel', /wheel|tyre|tire|\btrack/i], ['battery', /batter|lipo|\bpack\b|\bcell/i],
    ['drum', /drum|tank|bottle|container|reservoir|tub\b/i], ['pump', /pump|valve|hose|pipe|water/i], ['panel', /solar|panel/i],
    ['wire', /wire|solder|power|fuse|cable|connect|lead\b/i], ['motor', /motor|servo|stepper|drive\b/i], ['arm', /\barm\b|link|joint|gear|bearing|hinge/i],
    ['fin', /\bfin|nose|chute|recovery|altimet/i],
    ['board', /controller|mcu|arduino|esp32|raspberry|board|\besc\b|driver|receiver|sensor|imu|gps|camera|module|relay|display|screen|led|speaker|amp/i],
    ['base', /frame|chassis|body|hull|base|print|cut|structure|enclosure|case|shell/i]
  ];
  // a step that names hardware adds it ("Bind the receiver"); a step with none is a test of what is already built
  const kindOf = s => (KINDS.find(([k, re]) => k !== 'test' && re.test(s)) || [KINDS[0][1].test(s) ? 'test' : 'module'])[0];

  const scene = new THREE.Scene(), rig = new THREE.Group(); scene.add(rig);
  const cam = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 100);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(2.1, 48), new THREE.MeshBasicMaterial({ color: 0x0d2018, transparent: true, opacity: 0.16 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.62; scene.add(shadow);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.025, 8, 80), new THREE.MeshBasicMaterial({ color: 0xe4eeb2, transparent: true, opacity: 0 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = -0.55; scene.add(ring);

  let steps = [], key = '', shots = [], cur = 0, shown = -1, t0 = 0, playing = !RM, raf = 0, onScreen = false;
  const STEP = 2.6; // seconds each step gets in the film

  function build(p) {
    rig.clear(); steps = [];
    const bomFor = topic => (p.bom || []).filter(b => b[2] === topic).map(b => b[0] + ' ' + b[1]).join(' ');
    let n4 = (p.bom || []).some(b => /motor/i.test(b[0]) && /[×x]\s*4/.test(b[0])), stackY = 0.02, slot = 0;
    const corners = n4 ? [[0.95, 0.95], [-0.95, 0.95], [0.95, -0.95], [-0.95, -0.95]] : [[0.95, 0], [-0.95, 0]];
    const ringSlots = [[0.55, 0.5], [-0.55, -0.5], [-0.55, 0.5], [0.55, -0.5], [0, 0.75], [0, -0.75]];
    const nextSlot = () => ringSlots[slot++ % ringSlots.length];
    let hasBase = false;
    p.build.forEach(([title, tip, topic], i) => {
      const words = title + ' ' + tip + ' ' + bomFor(topic), parts = [];
      let k = kindOf(title + ' ' + tip); if (k === 'module') k = kindOf(words);
      if (!hasBase && (k === 'base' || i === 0)) { // every build sits on something: the first step lays it down
        parts.push(mesh(box(2.3, 0.12, 1.7), 'base', 0, -0.5, 0)); hasBase = true; if (k === 'base') k = '';
      }
      const add = g => parts.push(g);
      if (k === 'motor') corners.forEach(([x, z]) => { const g = mesh(cyl(0.17, 0.17, 0.26), 'metal', x, -0.3, z); g.add(mesh(cyl(0.05, 0.05, 0.12), 'chip', 0, 0.18, 0)); add(g); });
      else if (k === 'prop') corners.forEach(([x, z]) => add(mesh(cyl(0.48, 0.48, 0.02, 40), 'lime', x, -0.08, z)));
      else if (k === 'wheel') [[1.25, 0.55], [-1.25, 0.55], [1.25, -0.55], [-1.25, -0.55]].forEach(([x, z]) => { const g = mesh(cyl(0.3, 0.3, 0.16), 'chip', x, -0.42, z); g.rotation.z = Math.PI / 2; add(g); });
      else if (k === 'battery') add(mesh(box(0.8, 0.26, 0.42), 'blue', 0, -0.31, -0.45));
      else if (k === 'drum') { const g = mesh(cyl(0.6, 0.6, 0.9, 40), 'white', 0, 0.2, 0); g.rotation.x = Math.PI / 2; g.add(mesh(cyl(0.42, 0.42, 0.92, 40), 'metal')); add(g); }
      else if (k === 'pump') { const [x, z] = nextSlot(); const g = mesh(cyl(0.16, 0.16, 0.34), 'coral', x, -0.27, z); g.add(mesh(box(0.7, 0.06, 0.06), 'blue', 0.35, 0.12, 0)); add(g); }
      else if (k === 'panel') { const g = mesh(box(1.5, 0.05, 0.9), 'blue', 0, 0.55, 0); g.rotation.x = -0.35; add(g); }
      else if (k === 'wire') { const pts = [new THREE.Vector3(-0.8, -0.42, -0.5), new THREE.Vector3(-0.2, -0.2, 0.1), new THREE.Vector3(0.4, -0.3, 0.5), new THREE.Vector3(0.9, -0.42, 0.2)];
        add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.035, 8), 'coral'));
        add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v => v.clone().add(new THREE.Vector3(0, 0, -0.12)))), 40, 0.035, 8), 'chip')); }
      else if (k === 'arm') { const g = mesh(cyl(0.2, 0.2, 0.2), 'metal', 0.6, -0.34, 0.3); const a = mesh(box(0.16, 1.0, 0.16), 'lime', 0, 0.55, 0); a.rotation.z = -0.35; g.add(a); add(g); }
      else if (k === 'fin') { const g = mesh(cyl(0, 0.3, 0.6, 28), 'coral', 0, 0.75, 0); add(g); [0, 1, 2].forEach(j => { const f = mesh(box(0.04, 0.4, 0.4), 'lime', Math.cos(j * 2.09) * 0.35, -0.2, Math.sin(j * 2.09) * 0.35); f.rotation.y = -j * 2.09; add(f); }); }
      else if (k === 'board') { const g = mesh(box(0.7, 0.05, 0.55), 'pcb', 0, -0.4 + stackY, 0); g.add(mesh(box(0.24, 0.07, 0.24), 'chip', 0, 0.06, 0), mesh(box(0.08, 0.05, 0.08), 'gold', 0.24, 0.05, 0.18)); stackY += 0.16; add(g); }
      else if (k === 'module' || k === 'base') { const [x, z] = nextSlot(); add(mesh(box(0.42, 0.3, 0.42), 'white', x, -0.29, z)); }
      parts.forEach(g => { g.userData.home = g.position.clone(); g.visible = false; rig.add(g); });
      steps.push({ title, tip, test: k === 'test', parts });
    });
  }

  /* place everything as it is at time t (seconds from the start of the film) */
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  function pose(t) {
    const s = Math.min(steps.length - 1, Math.floor(t / STEP)), f = (t - s * STEP) / STEP;
    steps.forEach((st, i) => st.parts.forEach(g => {
      g.visible = i <= s; if (!g.visible) return;
      const k = i < s ? 1 : ease(f / 0.45);
      g.position.copy(g.userData.home); g.position.y += (1 - k) * 2.2; g.scale.setScalar(0.7 + 0.3 * k);
    }));
    const st = steps[s], pulse = st && st.test ? Math.sin(Math.min(1, f / 0.8) * Math.PI) : 0;
    ring.material.opacity = pulse * 0.9; ring.scale.setScalar(0.7 + 0.5 * Math.min(1, f / 0.8));
    rig.position.y = pulse * 0.08;
    const a = 0.7 + t * 0.12; cam.position.set(Math.sin(a) * 5.4, 3.1, Math.cos(a) * 5.4); cam.lookAt(0, -0.1, 0);
    return s;
  }

  function size() { const r = cv.getBoundingClientRect(); if (!r.width) return; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); }

  /* a still for each step: the moment that step's parts have settled */
  function takeShots() {
    const w = 320, h = 200; renderer.setPixelRatio(1); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    shots = steps.map((_, i) => { pose(i * STEP + STEP * 0.7); renderer.render(scene, cam); return renderer.domElement.toDataURL('image/jpeg', 0.82); });
    size();
  }

  const $ = id => document.getElementById(id);
  function caption(s) {
    if (s === shown) return; shown = cur = s; const st = steps[s];
    $('asmN').textContent = `Step ${s + 1} of ${steps.length}`; $('asmT').textContent = st.title; $('asmS').textContent = st.tip;
    [...$('asmSteps').children].forEach((b, i) => b.classList.toggle('on', i === s));
  }
  function frame(now) {
    raf = 0; if (!onScreen || !steps.length) return;
    const total = steps.length * STEP + 1.5; let t = playing ? ((now - t0) / 1000) : (cur * STEP + STEP * 0.7);
    if (playing && t > total) { t0 = now; t = 0; } // loops like a video
    const s = pose(Math.min(t, steps.length * STEP - 0.01)); caption(s);
    $('asmProg').style.transform = `scaleX(${Math.min(1, t / (steps.length * STEP)).toFixed(3)})`;
    renderer.render(scene, cam); if (playing) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const setPlay = p => { playing = p; $('asmPlay').setAttribute('aria-label', p ? 'Pause' : 'Play'); $('asmPlay').innerHTML = p ? '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'; kick(); };
  const jump = i => { cur = i; t0 = performance.now() - i * STEP * 1000; if (!playing) { caption(i); kick(); } };

  $('asmPlay').onclick = () => { if (!playing) t0 = performance.now() - cur * STEP * 1000; setPlay(!playing); };
  $('asmSteps').onclick = e => { const b = e.target.closest('[data-s]'); if (b) jump(+b.dataset.s); };
  document.getElementById('dsteps').addEventListener('click', e => { const im = e.target.closest('.asm-shot'); if (im) { jump(+im.dataset.s); host.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); } });
  new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; if (onScreen) kick(); }).observe(host);
  addEventListener('resize', () => { size(); kick(); });

  /* called by the build guide every time it redraws */
  U.drawAssembly = p => {
    if (!p || !p.build || !p.build.length) { host.hidden = true; return; }
    host.hidden = false; const k = p.name + '|' + p.build.map(b => b[0]).join('|');
    if (k !== key) {
      key = k; build(p); takeShots(); cur = 0; shown = -1;
      $('asmSteps').innerHTML = steps.map((s, i) => `<button class="chip" data-s="${i}" title="${U.esc(s.title)}">${i + 1}</button>`).join('');
      t0 = performance.now(); setPlay(!RM);
    }
    // the still for each step sits beside it in the build steps list
    [...document.querySelectorAll('#dsteps > li')].forEach((li, i) => {
      if (!shots[i] || li.querySelector('.asm-shot')) return;
      li.insertAdjacentHTML('afterbegin', `<img class="asm-shot" data-s="${i}" src="${shots[i]}" alt="Step ${i + 1}: ${U.esc(steps[i].title)}, shown as a 3D diagram" title="Play this step">`);
    });
    size(); kick();
  };
  if (U.asmP) U.drawAssembly(U.asmP);
})();
