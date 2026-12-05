// Home page Studio teaser: a quadcopter drawn as a live exploded view. Flat two-tone shading with ink outlines,
// so it reads as a technical illustration rather than a render. Each labelled part names the physics it teaches.
import * as THREE from './vendor/three.module.min.js';
import { droneParts, MOTORS } from './drone.js';

(function () {
  const hero = document.getElementById('teaser'), host = document.getElementById('hero3d'), cv = document.getElementById('h3dCv');
  const labelsEl = document.getElementById('h3dLabels'), btn = document.getElementById('h3dToggle');
  if (!hero || !host || !cv) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' }); }
  catch (e) { hero.classList.add('no3d'); return; }
  renderer.setClearColor(0x000000, 0);

  /* ---------- materials: flat colour, one shade step, ink outline ---------- */
  const rgb = h => new THREE.Vector3((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255);
  const LIGHT = new THREE.Vector3(-0.45, 0.8, 0.55).normalize();
  const toon = (base, shade) => new THREE.ShaderMaterial({
    uniforms: { uC: { value: rgb(base) }, uS: { value: rgb(shade) }, uL: { value: LIGHT } },
    vertexShader: 'varying vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 uC,uS,uL;varying vec3 vN;void main(){float d=dot(normalize(vN),uL);vec3 c=d>.18?uC:(d>-.32?mix(uC,uS,.6):uS);gl_FragColor=vec4(c,1.);}'
  });
  const MAT = {
    white: toon(0xfbfcf4, 0xb4c9b2), yellow: toon(0xe4eeb2, 0xb3c574), ink: toon(0x3a7a61, 0x1d4a3a),
    red: toon(0xf0a173, 0xc2622f), lilac: toon(0x4f9a6e, 0x2f6b54), glass: toon(0xd6ecff, 0x8fb6d9), chip: toon(0x183629, 0x0c1d16)
  };
  const outlineMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { uT: { value: 0.02 } },
    vertexShader: 'uniform float uT;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*uT,1.);}',
    fragmentShader: 'void main(){gl_FragColor=vec4(.035,.085,.062,1.);}'
  });

  /* ---------- geometry ---------- */
  // outline hull: same vertices, normals averaged per position so the pushed-out shell has no gaps at hard edges
  const hull = geo => {
    const g = geo.clone(), p = g.attributes.position, n = g.attributes.normal, acc = new Map();
    const key = i => Math.round(p.getX(i) * 500) + '_' + Math.round(p.getY(i) * 500) + '_' + Math.round(p.getZ(i) * 500);
    for (let i = 0; i < p.count; i++) { const k = key(i), a = acc.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); acc.set(k, a); }
    for (let i = 0; i < p.count; i++) { const a = acc.get(key(i)), l = Math.hypot(a[0], a[1], a[2]) || 1; n.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); }
    return g;
  };

  /* ---------- the drone, part by part ---------- */
  const rig = new THREE.Group(), model = new THREE.Group(); rig.add(model);
  const parts = droneParts().map(sp => {
    const g = new THREE.Group();
    sp.subs.forEach(([geo, mat]) => { const m = new THREE.Mesh(geo, MAT[mat]), o = new THREE.Mesh(hull(geo), outlineMat); if (sp.shell) m.userData.shell = o.userData.shell = 1; g.add(m, o); });
    model.add(g); return { name: sp.name, g, off: new THREE.Vector3(...sp.off), order: sp.order, spin: sp.spin, home: sp.home, dir: sp.dir };
  });
  const props = parts.filter(p => p.name === 'prop');
  parts.forEach(p => { p.scatter = new THREE.Vector3((Math.sin(p.order * 12.9 + p.home.x * 3) * 0.5) * 9, 4 + p.order * 1.3, (Math.cos(p.order * 7.3 + p.home.z * 2) * 0.5) * 9 - 3); p.tumble = (p.order % 2 ? 1 : -1) * (1.2 + p.order * 0.25); });

  // the axes each layer slides along
  const axes = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([[0, 0], ...MOTORS].flatMap(([x, z]) => [new THREE.Vector3(x, -1.85, z), new THREE.Vector3(x, 2.05, z)])),
    new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.07, gapSize: 0.07, transparent: true, opacity: 0 }));
  axes.computeLineDistances(); model.add(axes);
  // flat floor shadow
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.3, 48), new THREE.MeshBasicMaterial({ color: 0x0d2018, toneMapped: false })); shadow.rotation.x = -Math.PI / 2; rig.add(shadow);

  const scene = new THREE.Scene(); scene.add(rig);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80); // isometric, like a technical drawing

  /* ---------- labels ---------- */
  const SVGNS = 'http://www.w3.org/2000/svg', lines = document.createElementNS(SVGNS, 'svg'); lines.setAttribute('class', 'h3d-lines'); labelsEl.appendChild(lines);
  const LABELS = [['prop', 'Propellers', 'thrust and lift'], ['motors', 'Motors', 'torque and current'], ['fc', 'Flight controller', 'PID control'],
    ['frame', 'Frame', 'moments and stiffness'], ['battery', 'Battery', 'energy and power'], ['camera', 'Camera', 'lenses and light']];
  const anchorsOf = name => name === 'prop' ? MOTORS.map(() => new THREE.Vector3(0, 0.02, 0)) : name === 'motors' ? MOTORS.map(([x, z]) => new THREE.Vector3(x, 0.14, z))
    : name === 'frame' ? [new THREE.Vector3(0.52, 0, 0.47)] : name === 'fc' ? [new THREE.Vector3(0.2, 0.1, 0)] : name === 'battery' ? [new THREE.Vector3(0.3, -0.16, 0.1)] : [new THREE.Vector3(0.66, -0.2, 0)];
  const labels = LABELS.map(([name, title, topic]) => {
    const el = document.createElement('div'); el.className = 'h3d-l'; el.innerHTML = `<div><b>${title}</b><span>${topic}</span></div>`; labelsEl.appendChild(el);
    const line = document.createElementNS(SVGNS, 'polyline'), dot = document.createElementNS(SVGNS, 'circle'); dot.setAttribute('r', 3.5); lines.append(line, dot);
    return { el, line, dot, part: name === 'prop' ? props : [parts.find(p => p.name === name)], local: anchorsOf(name), name };
  });

  /* ---------- state ---------- */
  let W = 0, H = 0, e = 0, eT = 0, fly = RM ? 1 : 0, flyStart = 0, yaw = -0.5, yawV = 0, pitch = 0, userYaw = 0, dragging = false, lastX = 0, lastY = 0, userSet = false, autoAt = 0, visible = true, raf = 0, last = 0, t0 = performance.now();
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), out = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
  const v = new THREE.Vector3(), q = new THREE.Quaternion(), E = new THREE.Euler();
  if (RM) { e = eT = 1; }

  const size = () => {
    const r = host.getBoundingClientRect(); if (!r.width || !r.height) return false; W = r.width; H = r.height;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); return true;
  };
  const setToggle = () => { if (!btn) return; const open = eT > 0.5; btn.setAttribute('aria-pressed', String(open)); btn.lastElementChild.textContent = open ? 'Put it together' : 'Take it apart'; };

  function frame(now) {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; const t = (now - t0) / 1000;
    if (!W && !size()) return;
    if (!RM) {
      if (flyStart && fly < 1) fly = Math.min(1, (now - flyStart) / 1900);
      if (!userSet && autoAt && now > autoAt) { eT = 1; autoAt = 0; setToggle(); }
      e += (eT - e) * (1 - Math.exp(-dt * 3.4)); if (Math.abs(eT - e) < 0.0005) e = eT;
    }
    const narrow = W < 560, asp = W / H;
    // frame the drone; when it is apart, slide it left so the labels have the right of the canvas
    const fh = (Math.max(3.5, 4.9 / asp) * (1 - e) + Math.max(5.9, (narrow ? 7.6 : 6.5) / asp) * e), fw = fh * asp, cx = 0.5 - (narrow ? 0.19 : 0.17) * e;
    camera.left = -fw / 2; camera.right = fw / 2; camera.top = fh / 2; camera.bottom = -fh / 2; camera.updateProjectionMatrix();
    const tx = (0.5 - cx) * fw, ph = 0.5 + pitch, ty = 0.02 + 0.2 * e;
    camera.position.set(tx, ty + Math.sin(ph) * 30, Math.cos(ph) * 30); camera.lookAt(tx, ty, 0);
    const sway = RM || dragging ? 0 : Math.sin(t * 0.42) * 0.1;
    rig.rotation.y = yaw + userYaw + sway;
    const hover = (1 - e) * (RM ? 0 : 1);
    model.position.y = hover * Math.sin(t * 1.7) * 0.05; model.rotation.z = hover * Math.sin(t * 1.1) * 0.05; model.rotation.x = hover * Math.sin(t * 0.9 + 1) * 0.035;
    parts.forEach(p => {
      const k = ease((e * 1.5) - (p.order / 6) * 0.5), f = out((fly * 1.45) - (p.order / 6) * 0.45);
      p.g.position.copy(p.home).addScaledVector(p.off, k);
      if (f < 1) { p.g.position.addScaledVector(p.scatter, 1 - f); E.set((1 - f) * p.tumble, (1 - f) * p.tumble * 1.3, (1 - f) * p.tumble * 0.6); p.g.quaternion.setFromEuler(E); } else p.g.quaternion.identity();
      if (p.name === 'prop') { if (!RM) p.spin += dt * p.dir * (2 + 30 * (1 - e) * f); p.g.rotateY(p.spin); }
    });
    axes.material.opacity = 0.42 * ease(e * 1.6 - 0.5); axes.visible = axes.material.opacity > 0.01;
    shadow.position.y = -0.76 - 1.2 * e; const ss = (1 - 0.1 * e) * (0.4 + 0.6 * out(fly)); shadow.scale.set(ss, ss, 1);
    outlineMat.uniforms.uT.value = 0.0042 * fh * (narrow ? 1.3 : 1);
    renderer.render(scene, camera);
    // labels
    const la = ease(e * 2.4 - 1.25), col = W * (narrow ? 0.58 : 0.67), gap = narrow ? 36 : 40;
    lines.setAttribute('viewBox', `0 0 ${W} ${H}`); lines.style.opacity = la.toFixed(3);
    const pts = labels.map(l => {
      let bx = -1e9, by = 0;
      l.local.forEach((loc, i) => { const p = l.part[l.part.length > 1 ? i : 0]; v.copy(loc); p.g.localToWorld(v); v.project(camera); const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H; if (x > bx) { bx = x; by = y; } });
      return { l, bx, by, y: by };
    }).sort((a, b) => a.by - b.by);
    // keep the labels from overlapping: push each one below the last, then pull the stack back inside the panel
    pts.forEach((p, i) => { if (i) p.y = Math.max(p.y, pts[i - 1].y + gap); });
    const over = pts[pts.length - 1].y - (H - 26); if (over > 0) pts.forEach(p => { p.y -= over; });
    pts.forEach(p => {
      const x1 = Math.max(col, p.bx + 34), ex = x1 - 26;
      p.l.line.setAttribute('points', `${p.bx.toFixed(1)},${p.by.toFixed(1)} ${Math.max(p.bx, ex - 14).toFixed(1)},${p.by.toFixed(1)} ${ex.toFixed(1)},${p.y.toFixed(1)} ${(x1 - 8).toFixed(1)},${p.y.toFixed(1)}`);
      p.l.dot.setAttribute('cx', p.bx.toFixed(1)); p.l.dot.setAttribute('cy', p.by.toFixed(1));
      p.l.el.style.transform = `translate(${x1.toFixed(1)}px,${p.y.toFixed(1)}px) translateY(-50%)`; p.l.el.style.opacity = la.toFixed(3);
    });
    if (!RM && visible) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  /* ---------- interaction ---------- */
  cv.addEventListener('pointerdown', ev => { dragging = true; lastX = ev.clientX; lastY = ev.clientY; try { cv.setPointerCapture(ev.pointerId); } catch (x) { } });
  cv.addEventListener('pointermove', ev => { if (!dragging) return; userYaw += (ev.clientX - lastX) * 0.008; pitch = Math.max(-0.3, Math.min(0.45, pitch + (ev.clientY - lastY) * 0.004)); lastX = ev.clientX; lastY = ev.clientY; kick(); });
  const up = () => { dragging = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  if (btn) btn.addEventListener('click', () => { userSet = true; eT = eT > 0.5 ? 0 : 1; if (RM) e = eT; setToggle(); kick(); });
  new ResizeObserver(() => { if (size()) kick(); }).observe(host);
  new IntersectionObserver(es => { visible = es[0].isIntersecting && !document.hidden; if (visible) { if (!RM && es[0].intersectionRatio > 0.35) begin(); kick(); } }, { threshold: [0, 0.35, 0.6] }).observe(hero);
  document.addEventListener('visibilitychange', () => { visible = !document.hidden && hero.getBoundingClientRect().width > 0; if (visible) kick(); });
  addEventListener('hashchange', () => setTimeout(kick, 60));

  // the parts fly together as the intro opens, hold as a drone, then come apart into the labelled view
  const begin = () => { if (flyStart) return; flyStart = performance.now(); autoAt = flyStart + 3300; kick(); };
  if (RM) kick();
  setToggle();
  window.__hero3d = { set: x => { userSet = true; eT = x; setToggle(); kick(); }, get e() { return e; } };
})();
