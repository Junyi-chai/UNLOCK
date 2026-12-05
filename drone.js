// The quadcopter as data: one entry per part, each with its sub-meshes [geometry, material name], the offset it
// slides to in the exploded view and its stagger order. Shared by the Studio teaser (hero3d.js) and the opening film (intro3d.js).
import * as THREE from './vendor/three.module.min.js';

export const MOTORS = [[0.98, 0.9], [-0.98, 0.9], [0.98, -0.9], [-0.98, -0.9]];

export function droneParts() {
  const merge = list => {
    const parts = list.map(g => g.index ? g.toNonIndexed() : g); let n = 0; parts.forEach(g => n += g.attributes.position.count);
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
    parts.forEach(g => { pos.set(g.attributes.position.array, o); nor.set(g.attributes.normal.array, o); o += g.attributes.position.count * 3; });
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); return out;
  };
  const at = (g, x, y, z) => g.translate(x, y, z);
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (r1, r2, h, seg = 28) => new THREE.CylinderGeometry(r1, r2, h, seg);
  const slab = (w, d, r, h) => { // rounded rectangle plate lying flat, centred
    const s = new THREE.Shape(), x = -w / 2, y = -d / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
    s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 8 }); g.rotateX(-Math.PI / 2); g.translate(0, -h / 2, 0); return g;
  };

  const parts = [];
  const addPart = (name, subs, off, order) => { const p = { name, subs, off, order, spin: 0 }; parts.push(p); return p; };

  // frame: plate, four arms, motor mounts
  {
    const list = [slab(1.16, 0.66, 0.2, 0.09)];
    MOTORS.forEach(([x, z]) => { const a = box(1.12, 0.07, 0.16), ang = Math.atan2(z, x); a.rotateY(-ang); const r = 0.8; a.translate(Math.cos(ang) * r, 0, Math.sin(ang) * r); list.push(a); list.push(at(cyl(0.2, 0.2, 0.06), x, 0, z)); });
    addPart('frame', [[merge(list), 'white']], [0, 0, 0], 3);
  }
  // motors
  addPart('motors', [[merge(MOTORS.flatMap(([x, z]) => [at(cyl(0.15, 0.165, 0.2), x, 0.13, z), at(cyl(0.045, 0.045, 0.12, 12), x, 0.27, z)])), 'ink']], [0, 0.8, 0], 4);
  // propellers: one part each so they can spin
  const blade = (() => {
    const s = new THREE.Shape(); s.moveTo(-0.64, 0); s.quadraticCurveTo(-0.34, 0.14, 0, 0.045); s.quadraticCurveTo(0.34, 0.12, 0.64, 0);
    s.quadraticCurveTo(0.34, -0.05, 0, -0.045); s.quadraticCurveTo(-0.34, -0.03, -0.64, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: false, curveSegments: 10 }); g.rotateX(-Math.PI / 2); g.translate(0, -0.011, 0);
    return merge([g, cyl(0.075, 0.075, 0.06, 18)]);
  })();
  MOTORS.forEach(([x, z], i) => { const p = addPart('prop', [[blade, 'yellow']], [0, 1.5, 0], 5); p.home = new THREE.Vector3(x, 0.36, z); p.dir = i === 0 || i === 3 ? 1 : -1; p.spin = i * 0.9; });
  // shell
  {
    const dome = new THREE.SphereGeometry(0.5, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1.04, 0.5, 0.6); dome.computeVertexNormals();
    const cap = new THREE.CircleGeometry(0.5, 30); cap.rotateX(Math.PI / 2); cap.scale(1.04, 1, 0.6);
    const s = addPart('shell', [[at(merge([dome, cap]), 0, 0.05, 0), 'white'], [at(cyl(0.13, 0.13, 0.05), -0.12, 0.3, 0), 'yellow']], [0, 1.12, 0], 6);
    s.shell = true;
  }
  // flight controller
  addPart('fc', [[at(box(0.46, 0.03, 0.42), 0, 0.085, 0), 'lilac'], [merge([at(box(0.15, 0.035, 0.15), 0.02, 0.118, 0.02), at(box(0.07, 0.035, 0.2), -0.15, 0.118, 0), at(box(0.2, 0.035, 0.05), 0.04, 0.118, -0.15)]), 'chip'],
    [merge([[0.19, 0.17], [-0.19, 0.17], [0.19, -0.17], [-0.19, -0.17]].map(([x, z]) => at(cyl(0.024, 0.024, 0.07, 10), x, 0.12, z))), 'yellow']], [0, 0.42, 0], 2);
  // battery
  addPart('battery', [[at(box(0.8, 0.2, 0.38), -0.04, -0.16, 0), 'red'], [at(box(0.13, 0.215, 0.395), -0.04, -0.16, 0), 'white']], [0, -0.52, 0], 2);
  // camera
  {
    const lens = cyl(0.075, 0.075, 0.1, 20); lens.rotateZ(Math.PI / 2); const glass = cyl(0.05, 0.05, 0.02, 20); glass.rotateZ(Math.PI / 2);
    addPart('camera', [[at(box(0.07, 0.16, 0.3), 0.52, -0.1, 0), 'white'], [at(new THREE.SphereGeometry(0.135, 22, 14), 0.6, -0.2, 0), 'ink'], [at(lens, 0.72, -0.2, 0), 'ink'], [at(glass, 0.775, -0.2, 0), 'glass']], [0.5, -0.92, 0], 1);
  }
  // landing skids
  {
    const list = []; [0.36, -0.36].forEach(z => { const rail = cyl(0.036, 0.036, 1.2, 12); rail.rotateZ(Math.PI / 2); list.push(at(rail, 0, -0.52, z * 1.25));
      [0.34, -0.34].forEach(x => { const leg = cyl(0.03, 0.03, 0.5, 10); leg.rotateX(z > 0 ? 0.2 : -0.2); list.push(at(leg, x, -0.28, z * 1.11)); }); });
    addPart('skids', [[merge(list), 'white']], [0, -1.2, 0], 0);
  }
  parts.forEach(p => { if (!p.home) p.home = new THREE.Vector3(); });
  return parts;
}
