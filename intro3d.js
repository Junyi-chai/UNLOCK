// Opening film, about six seconds, shown once per browser tab. One propeller in the dark pushing air down; the camera
// pulls back without a cut to show every part of the drone; the parts lock together and it lifts as the page's light
// comes up. The overlay, captions, Skip button and fallbacks are built by the inline script in index.html (window.__intro).
import * as THREE from './vendor/three.module.min.js';
import { droneParts, MOTORS } from './drone.js';

const CAPTIONS = [ // start, end, title, subtitle ('' title = the wordmark)
  [0.45, 2.1, 'One propeller', 'It pushes air down. The air pushes it up.'],
  [2.45, 4.1, 'Every part', 'is a piece of physics you can learn'],
  [4.6, 99, '', 'Learn physics by building real things']
];
const END = 5.85, FADE = 800;

function film(I) {
  const el = I.el, cv = el.querySelector('canvas'), capT = el.querySelector('.in-cap b'), capS = el.querySelector('.in-cap span'), cap = el.querySelector('.in-cap');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' }); }
  catch (e) { I.fallback(); return; }
  const gl = renderer.getContext();
  const HF = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const TYPE = HF ? THREE.HalfFloatType : THREE.UnsignedByteType;
  renderer.autoClear = true;
  const col = h => new THREE.Color(h); // sRGB hex in, linear working colour out

  /* ---------- scene ---------- */
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const BG = col(0x08140f); renderer.setClearColor(BG, 1);
  const LIME = col(0xe4eeb2), uLit = { value: 0 };
  const VS = 'varying vec3 vN,vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}';
  const FS = `uniform vec3 uC,uRim,uBg;uniform float uLit,uOn,uGlow;varying vec3 vN,vV;
    void main(){vec3 n=normalize(vN),v=normalize(vV);if(!gl_FrontFacing)n=-n;
      float d=dot(n,normalize(vec3(-.5,.72,.48)))*.5+.5;d*=d;
      float f=pow(1.-max(dot(n,v),0.),3.);
      vec3 c=uC*(.05+.95*d)*uLit*uOn+uRim*f*(.03+.2*uOn+uGlow)+uC*uGlow*.55+uBg*(1.-uOn);
      gl_FragColor=vec4(c,1.);}`;
  const BASE = { white: 0xb4c6b2, yellow: 0xe4eeb2, ink: 0x2f6b54, red: 0xf0a173, lilac: 0x3f8a62, glass: 0xbfe3d0, chip: 0x10241b };
  const EX = 1.55; // how far apart the parts sit, relative to the teaser's exploded view
  const model = new THREE.Group(); scene.add(model);
  const parts = droneParts().map((sp, i) => {
    const g = new THREE.Group(), uOn = { value: 0 }, uGlow = { value: 0 };
    const edge = new THREE.LineBasicMaterial({ color: 0xe4eeb2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    sp.subs.forEach(([geo, mat]) => {
      g.add(new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
        uniforms: { uC: { value: col(BASE[mat]) }, uRim: { value: LIME }, uBg: { value: BG }, uLit, uOn, uGlow } })));
      g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), edge));
    });
    model.add(g);
    return { name: sp.name, g, home: sp.home, off: new THREE.Vector3(...sp.off).multiplyScalar(EX), order: sp.order, dir: sp.dir || 1, spin: sp.spin || 0, uOn, uGlow, edge, first: false };
  });
  const props = parts.filter(p => p.name === 'prop'); props[0].first = true;
  const P0 = props[0].home.clone().add(props[0].off);

  // the axis each layer slides along
  const axes = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([[0, 0], ...MOTORS].flatMap(([x, z]) => [new THREE.Vector3(x, -3, z), new THREE.Vector3(x, 3.1, z)])),
    new THREE.LineDashedMaterial({ color: 0xe4eeb2, dashSize: 0.06, gapSize: 0.09, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  axes.computeLineDistances(); model.add(axes);

  // dust: gives the dark some depth for the camera to move through
  const dust = (() => {
    const N = 1500, pos = new Float32Array(N * 3), sd = new Float32Array(N); let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) { const r = 1.2 + Math.pow(rnd(), 0.7) * 13, a = rnd() * 6.283, y = (rnd() - 0.5) * 2; const q = Math.sqrt(1 - y * y); pos.set([Math.cos(a) * q * r, y * r * 0.8 + 0.6, Math.sin(a) * q * r], i * 3); sd[i] = rnd(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aS', new THREE.BufferAttribute(sd, 1));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uPx: { value: 1 }, uC: { value: col(0xcfe0a8) }, uA: { value: 0 } },
      vertexShader: 'attribute float aS;uniform float uT,uPx;varying float vA;void main(){vec3 p=position;p.y+=sin(uT*.35+aS*40.)*.12;p.x+=cos(uT*.22+aS*71.)*.1;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float z=-mv.z;gl_PointSize=uPx*(.5+aS*aS*2.6)/z;vA=(.3+.7*(.5+.5*sin(uT*(.5+aS*1.4)+aS*90.)))*smoothstep(.25,1.6,z)*smoothstep(26.,9.,z);}',
      fragmentShader: 'uniform vec3 uC;uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d);gl_FragColor=vec4(uC*a*a*vA*uA,1.);}' });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts); return m;
  })();

  // air: short streaks drawn down through each propeller disc
  const AIR = 150, air = (() => {
    const N = AIR * 4, pos = new Float32Array(N * 6), colr = new Float32Array(N * 6), seed = new Float32Array(N * 4); let s = 11;
    const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) { const r = Math.sqrt(rnd()) * 0.62, a = rnd() * 6.283; seed.set([Math.cos(a) * r, Math.sin(a) * r, rnd(), 0.6 + rnd() * 0.8], i * 4); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(colr, 3));
    const ls = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); ls.frustumCulled = false; scene.add(ls);
    return { g, pos, colr, seed };
  })();
  const airAmt = [0, 0, 0, 0], wp = new THREE.Vector3();
  const drawAir = t => {
    const { pos, colr, seed, g } = air, L = 1.5, c = LIME;
    for (let k = 0; k < 4; k++) {
      props[k].g.getWorldPosition(wp);
      for (let j = 0; j < AIR; j++) {
        const i = k * AIR + j, sx = seed[i * 4], sz = seed[i * 4 + 1], ph = (seed[i * 4 + 2] + t * 0.55 * seed[i * 4 + 3]) % 1, len = 0.05 + 0.2 * ph;
        const y = wp.y - 0.05 - ph * L, sp = 1 + ph * 0.18, a = airAmt[k] * Math.sin(ph * Math.PI) * 0.5, o = i * 6;
        pos[o] = wp.x + sx * sp; pos[o + 1] = y; pos[o + 2] = wp.z + sz * sp; pos[o + 3] = pos[o]; pos[o + 4] = y - len; pos[o + 5] = pos[o + 2];
        colr[o] = c.r * a; colr[o + 1] = c.g * a; colr[o + 2] = c.b * a; colr[o + 3] = colr[o + 4] = colr[o + 5] = 0;
      }
    }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
  };

  /* ---------- post: bloom, vignette, film curve, grain ---------- */
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qScene = new THREE.Scene(), qCam = new THREE.Camera(); quad.frustumCulled = false; qScene.add(quad);
  const QV = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const pass = (fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: QV, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false });
  const mBright = pass('uniform sampler2D t;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=dot(c,vec3(.3,.6,.1));gl_FragColor=vec4(c*smoothstep(.5,1.15,l),1.);}', { t: { value: null } });
  const mBlur = pass(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;
    c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, d: { value: new THREE.Vector2() } });
  const mOut = pass(`uniform sampler2D tS,tA,tB;uniform float uExp,uBloom,uT;varying vec2 vUv;
    vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec3 c=texture2D(tS,vUv).rgb+(texture2D(tA,vUv).rgb*.42+texture2D(tB,vUv).rgb*.8)*uBloom;
      vec2 q=vUv-.5;float vg=smoothstep(.92,.2,length(q*vec2(1.,1.2)));
      c+=vec3(.004,.011,.008)*vg;c*=mix(.3,1.,vg);
      c=pow(film(c*uExp),vec3(1./2.2));
      float n=fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453);
      gl_FragColor=vec4(c+(n-.5)*.03,1.);}`, { tS: { value: null }, tA: { value: null }, tB: { value: null }, uExp: { value: 1 }, uBloom: { value: 1 }, uT: { value: 0 } });
  let rtS, rtA, rtA2, rtB, rtB2, W = 0, H = 0, scale = Math.min(1.75, devicePixelRatio || 1), msaa = 4;
  const mk = (w, h, samples) => new THREE.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { type: TYPE, samples: samples || 0, depthBuffer: !!samples, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const size = () => {
    W = innerWidth; H = innerHeight; const w = W * scale, h = H * scale;
    renderer.setPixelRatio(1); renderer.setSize(w | 0, h | 0, false);
    [rtS, rtA, rtA2, rtB, rtB2].forEach(r => r && r.dispose());
    rtS = mk(w, h, msaa);
    rtA = mk(w / 3, h / 3); rtA2 = mk(w / 3, h / 3); rtB = mk(w / 8, h / 8); rtB2 = mk(w / 8, h / 8);
    camera.aspect = W / H; camera.updateProjectionMatrix(); dust.uniforms.uPx.value = h * 0.02;
  };
  const run = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(qScene, qCam); };
  const blur = (a, b) => { mBlur.uniforms.t.value = a.texture; mBlur.uniforms.d.value.set(1 / a.width, 0); run(mBlur, b); mBlur.uniforms.t.value = b.texture; mBlur.uniforms.d.value.set(0, 1 / a.height); run(mBlur, a); };

  /* ---------- camera path: one continuous move ---------- */
  const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const fit = (h, w) => Math.max(h, w / camera.aspect) * 1.866; // distance that frames a box h tall and w wide at 30 degrees
  const keys = () => { const a = camera.aspect, near = Math.max(1, 0.85 / a); return [ // time, target x y z, azimuth, elevation, distance
    [0, P0.x, P0.y - 0.1, P0.z, 1.0, 0.08, 1.75 * near], [2.0, P0.x, P0.y - 0.16, P0.z, 0.74, 0.17, 2.35 * near],
    [3.9, 0, 0.3, 0, 0.36, 0.16, fit(7.5, 3.8)], [5.15, 0, 0.1, 0, 0.16, 0.24, fit(3.8, a > 1 ? 6.6 : 4.5)], [6.8, 0, 0.3, 0, 0.04, 0.27, fit(3.8, a > 1 ? 6.6 : 4.5) * 0.97]]; };
  let K = null;
  const camAt = t => {
    let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], p = K[Math.max(0, i - 1)], n = K[Math.min(K.length - 1, i + 2)], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))), dt = b[0] - a[0];
    const o = []; for (let c = 1; c < 7; c++) { // Hermite spline with finite-difference tangents, so the move never stops
      const m0 = (b[c] - p[c]) / (b[0] - p[0] || 1) * dt, m1 = (n[c] - a[c]) / (n[0] - a[0] || 1) * dt, u2 = u * u, u3 = u2 * u;
      o.push((2 * u3 - 3 * u2 + 1) * a[c] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[c] + (u3 - u2) * m1); }
    const [x, y, z, az, elv, d] = o;
    camera.position.set(x + d * Math.sin(az) * Math.cos(elv), y + d * Math.sin(elv), z + d * Math.cos(az) * Math.cos(elv)); camera.lookAt(x, y, z);
    // leave room for the caption: slide the subject right on wide screens, up on tall ones
    const s = sm(1.9, 3.9, t), vh = 2 * d * 0.268; if (camera.aspect > 1) camera.translateX(-s * 0.12 * vh * camera.aspect); else camera.translateY(-s * 0.15 * vh);
  };

  /* ---------- captions ---------- */
  let capI = -1, capOn = false;
  const logo = document.querySelector('.nav .logo svg');
  const setCap = t => {
    let i = -1; CAPTIONS.forEach((c, k) => { if (t >= c[0] && t < c[1]) i = k; });
    if (i >= 0 && i !== capI) { capI = i; const c = CAPTIONS[i];
      if (c[2]) capT.textContent = c[2]; else if (logo) { capT.textContent = ''; const s = logo.cloneNode(true); s.removeAttribute('height'); s.removeAttribute('width'); capT.appendChild(s); capT.classList.add('mark'); } else capT.textContent = 'UNLOCK';
      capS.textContent = c[3]; }
    const on = i >= 0; if (on !== capOn) { capOn = on; cap.classList.toggle('on', on); }
  };

  /* ---------- timeline ---------- */
  let t0 = 0, last = 0, frames = 0, slow = 0, ended = false, raf = 0;
  size(); K = keys();
  const onResize = () => { size(); K = keys(); }; addEventListener('resize', onResize);
  const stop = () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize); [rtS, rtA, rtA2, rtB, rtB2].forEach(r => r && r.dispose()); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } };

  function frame(now) {
    if (!el.isConnected) return stop();
    if (!t0) { t0 = last = now; I.started = true; }
    const t = window.__filmT != null ? window.__filmT : (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
    // if the first frames are slow, drop the resolution once rather than stutter through the film
    if (frames > 4 && frames < 40 && dt > 0.034 && ++slow === 10 && scale > 0.75) { scale = Math.max(0.7, scale * 0.7); msaa = 2; size(); }
    frames++;

    uLit.value = sm(0, 0.9, t);
    const join = sm(3.95, 5.05, t), lift = sm(4.75, 6.4, t);
    parts.forEach(p => {
      const st = p.order / 6, k = 1 - sm(0, 1, (join * 1.45) - (1 - st) * 0.45); // top layers land last
      p.g.position.copy(p.home).addScaledVector(p.off, k);
      const on = p.first ? 1 : sm(1.75 + st * 0.5, 2.5 + st * 0.5, t), flash = p.first ? 0 : Math.max(0, Math.sin(Math.PI * sm(1.75 + st * 0.5, 2.9 + st * 0.5, t)));
      p.uOn.value = on; p.uGlow.value = flash * 0.2 + (p.name === 'prop' ? 0.1 : 0) + sm(5.5, 6.5, t) * 0.25;
      p.edge.opacity = (p.first ? sm(0.1, 1, t) * 0.2 : on * 0.16 + flash * 0.42) * (1 - join * 0.45);
      if (p.name === 'prop') { p.spin += dt * p.dir * (p.first ? 22 + 14 * join : 1.2 + 34 * sm(4.4, 5.3, t)); p.g.rotation.y = p.spin; }
    });
    model.position.y = lift * 0.28; model.rotation.z = Math.sin(t * 1.3) * 0.03 * join; model.rotation.x = Math.sin(t * 1.1 + 1) * 0.025 * join;
    axes.material.opacity = 0.32 * sm(2.0, 2.9, t) * (1 - sm(3.9, 4.7, t)); axes.visible = axes.material.opacity > 0.005;
    airAmt[0] = sm(0.15, 0.9, t) * (1 - sm(2.1, 3.1, t)) + 0.75 * sm(4.9, 5.5, t);
    airAmt[1] = airAmt[2] = airAmt[3] = sm(4.9, 5.5, t) * 0.75; airAmt[0] = Math.min(1, airAmt[0]);
    scene.updateMatrixWorld(); drawAir(t);
    dust.uniforms.uT.value = t; dust.uniforms.uA.value = sm(0, 1.2, t);
    camAt(t);

    renderer.setRenderTarget(rtS); renderer.render(scene, camera);
    mBright.uniforms.t.value = rtS.texture; run(mBright, rtA); blur(rtA, rtA2);
    mBright.uniforms.t.value = rtA.texture; quad.material = mBlur; mBlur.uniforms.t.value = rtA.texture; mBlur.uniforms.d.value.set(0, 0); run(mBlur, rtB); blur(rtB, rtB2); blur(rtB, rtB2);
    const up = sm(END - 0.25, END + FADE / 1000, t); // the page's light coming up
    mOut.uniforms.tS.value = rtS.texture; mOut.uniforms.tA.value = rtA.texture; mOut.uniforms.tB.value = rtB.texture; mOut.uniforms.uT.value = t % 10;
    mOut.uniforms.uExp.value = 1.05 * sm(0, 0.5, t) * (1 + up * 5); mOut.uniforms.uBloom.value = 1 + up * 2.5;
    run(mOut, null);

    setCap(t);
    if (t >= END && !ended) { ended = true; I.finish(FADE); }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}

// the inline script calls this when it replays the film; on first load the overlay is usually already waiting
window.__film = () => { const I = window.__intro; if (I && !I.done && !I.started && !I.claimed) { I.claimed = true; film(I); } };
window.__film();
