// node botza.mjs  ->  ../botza/Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb
// Botza desk mascot, styled on botza-icon.png: white rounded face + two antennae,
// navy eyes, Botza-orange body. Fits the /3d template contract:
//   Head_Pivot (children swapped per expression), Arm_L_Pivot / Arm_R_Pivot,
//   identity node transforms, geometry baked in model space, feet at y = 0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const THREE = await import('three');
const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
const { mergeGeometries, mergeVertices } = await import('three/addons/utils/BufferGeometryUtils.js');
const { TessellateModifier } = await import('three/addons/modifiers/TessellateModifier.js');
// split flat shapes into small triangles so they bend with the curved surface
const fine = g => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return new TessellateModifier(0.0025, 10).modify(g); };
const { Vector3, Vector2, Matrix4, Quaternion, Euler } = THREE;

export const EXPRS = ['neutral', 'deadpan', 'happy', 'surprised', 'thinking', 'wink'];
const SCALE = 0.82;            // whole mascot ~0.21 m tall (template scales x1.75 on the desk)

// ---------- palette ----------
const C = {
  orange: '#FF7A1A', orangeDeep: '#D46F00', white: '#FBFAF7', navy: '#121B2E',
  tongue: '#FF8A4C', glow: '#FFB070', shine: '#FFFFFF',
};
const mats = {};
function mat(hex, rough = 0.5, o = {}) {
  const k = [hex, rough, JSON.stringify(o)].join('|');
  if (mats[k]) return mats[k];
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: o.metal || 0 });
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; }
  m.name = o.name || hex;
  return (mats[k] = m);
}
const M = {
  body: () => mat(C.orange, 0.42, { name: 'Botza_Orange' }),
  deep: () => mat(C.orangeDeep, 0.5, { name: 'Botza_OrangeDeep' }),
  shell: () => mat(C.white, 0.3, { name: 'Botza_White' }),
  navy: () => mat(C.navy, 0.28, { name: 'Botza_Navy' }),
  tongue: () => mat(C.tongue, 0.5, { name: 'Botza_Tongue' }),
  tip: (ei = 0.55) => mat(C.orange, 0.35, { emissive: C.glow, ei, name: 'Botza_Tip' + ei }),
  shine: () => mat(C.shine, 0.2, { emissive: '#ffffff', ei: 0.9, name: 'Botza_Shine' }),
};

// ---------- geometry helpers ----------
const T = (p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
  if (typeof s === 'number') s = [s, s, s];
  return new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(...r, 'XYZ')), new Vector3(...s));
};
class Kit { // collects geometry per material, merges into smooth meshes
  constructor() { this.parts = new Map(); }
  add(geo, material, m) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute('uv'); g.deleteAttribute('uv1');
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    if (m) g.applyMatrix4(m);
    if (!this.parts.has(material)) this.parts.set(material, []);
    this.parts.get(material).push(g);
  }
  build(name) {
    const grp = new THREE.Group(); grp.name = name; let i = 0;
    for (const [m, gs] of this.parts) {
      const g = mergeVertices(mergeGeometries(gs), 1e-6);
      const mesh = new THREE.Mesh(g, m); mesh.name = `${name}_${i++}`; grp.add(mesh);
    }
    return grp;
  }
}
// capsule between two points
function capsule(a, b, r, seg = 20) {
  const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), len = d.length();
  const g = new THREE.CapsuleGeometry(r, len, 8, seg);
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize());
  g.applyMatrix4(new Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new Vector3(1, 1, 1)));
  return g;
}
const sphere = (r, p, s = [1, 1, 1], ws = 32, hs = 24) => { const g = new THREE.SphereGeometry(r, ws, hs); g.applyMatrix4(T(p, [0, 0, 0], s)); return g; };

// ---------- head: superellipsoid (rounded-square face like the logo) ----------
const HC = [0, 0.158, 0.004];              // head centre
const HA = 0.082, HB = 0.058, HZ = 0.064, HP = 3.1; // half width / height / depth, squareness
function headShell() {
  const g = new THREE.SphereGeometry(1, 96, 64);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const t = Math.pow(Math.pow(Math.abs(x / HA), HP) + Math.pow(Math.abs(y / HB), HP) + Math.pow(Math.abs(z / HZ), HP), -1 / HP);
    p.setXYZ(i, x * t + HC[0], y * t + HC[1], z * t + HC[2]);
  }
  const m = mergeVertices(g, 1e-7); m.computeVertexNormals(); return m;
}
// front surface depth of the face at (x, y) in head-local coords
const faceZ = (x, y) => HC[2] + HZ * Math.pow(Math.max(1e-6, 1 - Math.pow(Math.abs(x / HA), HP) - Math.pow(Math.abs(y / HB), HP)), 1 / HP);
// wrap a flat shape (XY, z>=0 = outward) onto the face: centred at (cx, cy) head-local
function decal(geo, cx, cy, lift = 0.0006) {
  geo = fine(geo); const p = geo.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + cx, y = p.getY(i) + cy, z = p.getZ(i);
    p.setXYZ(i, x + HC[0], y + HC[1], faceZ(x, y) + z + lift - 0.0012);
  }
  geo.deleteAttribute('normal'); const g = mergeVertices(geo, 1e-7); g.computeVertexNormals(); return g;
}
function flat(shape, depth = 0.0022, bevel = 0.0009) {
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3, curveSegments: 28 });
}
function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
const ellipse = (rx, ry) => { const s = new THREE.Shape(); s.absellipse(0, 0, rx, ry, 0, Math.PI * 2, false, 0); return s; };
// stroke on the face: list of [x, y] head-local points, round caps
function stroke(kit, pts, r, material, lift = 0.0016) {
  const v = pts.map(([x, y]) => new Vector3(x + HC[0], y + HC[1], faceZ(x, y) + lift));
  const curve = new THREE.CatmullRomCurve3(v);
  kit.add(new THREE.TubeGeometry(curve, 40, r, 12, false), material);
  for (const e of [v[0], v[v.length - 1]]) kit.add(sphere(r, e.toArray(), [1, 1, 1], 14, 10), material);
}
const arc = (cx, cy, w, h, n = 9, flip = 1) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1) * 2 - 1; return [cx + t * w / 2, cy + flip * h * (1 - t * t)]; });

// ---------- expressions ----------
// eye: shape type, size, offset; mouth: type; antenna: tilt, tip glow
const EX = {
  neutral: { eye: 'pill', ew: 0.0155, eh: 0.024, gaze: [0, 0], mouth: 'smile', ant: 0.42, glow: 0.55 },
  deadpan: { eye: 'lid', ew: 0.0165, eh: 0.012, gaze: [0, -0.004], mouth: 'flat', ant: 0.62, glow: 0.3 },
  happy: { eye: 'arc', ew: 0.024, eh: 0.009, gaze: [0, 0.002], mouth: 'open', ant: 0.36, glow: 0.9 },
  surprised: { eye: 'round', ew: 0.0185, eh: 0.0215, gaze: [0, 0.003], mouth: 'o', ant: 0.22, glow: 1.0 },
  thinking: { eye: 'pill', ew: 0.0135, eh: 0.02, gaze: [0.007, 0.006], mouth: 'side', ant: 0.42, glow: 1.4, dots: true },
  wink: { eye: 'wink', ew: 0.0155, eh: 0.024, gaze: [0, 0], mouth: 'smirk', ant: 0.36, glow: 0.8 },
};
const EYE_X = 0.03, EYE_Y = 0.004;

function buildHead(expr) {
  const E = EX[expr];
  const k = new Kit();
  // shell + ear knobs
  k.add(headShell(), M.shell());
  for (const s of [-1, 1]) {
    const ear = new THREE.CylinderGeometry(0.019, 0.021, 0.012, 40, 1); ear.rotateZ(Math.PI / 2);
    k.add(ear, M.body(), T([s * (HA + 0.002), HC[1] - 0.002, HC[2] - 0.004]));
    k.add(sphere(0.011, [s * (HA + 0.0085), HC[1] - 0.002, HC[2] - 0.004], [0.5, 1, 1], 24, 16), M.deep());
  }
  // antennae (logo: two white stalks leaning outward, round ends)
  for (const s of [-1, 1]) {
    const base = [s * 0.03, HC[1] + HB * 0.86, HC[2] - 0.006];
    const tilt = E.ant, L = 0.038;
    const tipP = [base[0] + s * Math.sin(tilt) * L, base[1] + Math.cos(tilt) * L, base[2] + 0.002];
    k.add(capsule(base, tipP, 0.0052), M.shell());
    k.add(sphere(0.0085, tipP), M.tip(E.glow));
  }
  // eyes
  const navy = M.navy(), shine = M.shine();
  for (const s of [-1, 1]) {
    const cx = s * EYE_X + E.gaze[0], cy = EYE_Y + E.gaze[1];
    const closed = E.eye === 'arc' || (E.eye === 'wink' && s === 1); // wink: character's left eye (+x)
    if (closed) { stroke(k, arc(cx, cy - 0.004, E.eye === 'wink' ? 0.024 : E.ew, 0.009), 0.0032, navy); continue; }
    let shape;
    if (E.eye === 'round') shape = ellipse(E.ew / 2, E.eh / 2);
    else if (E.eye === 'lid') { // flat top: bored half-lidded
      shape = new THREE.Shape(); const w = E.ew / 2, h = E.eh;
      shape.moveTo(-w, 0); shape.lineTo(w, 0); shape.absellipse(0, 0, w, h, 0, -Math.PI, true, 0);
    } else shape = roundRect(E.ew, E.eh, E.ew / 2);
    const ecy = E.eye === 'lid' ? cy + 0.001 : cy;
    k.add(decal(flat(shape), cx, ecy), navy);
    if (E.eye === 'lid') stroke(k, [[cx - E.ew * 0.62, ecy + 0.0012], [cx + E.ew * 0.62, ecy + 0.0012]], 0.0016, navy, 0.0022);
    else { // sparkle highlights
      const big = E.eye === 'round' ? 1.25 : 1;
      k.add(decal(flat(ellipse(0.0032 * big, 0.0036 * big), 0.0012, 0.0004), cx - E.ew * 0.18, ecy + E.eh * 0.2, 0.0034), shine);
      k.add(decal(flat(ellipse(0.0014 * big, 0.0014 * big), 0.0012, 0.0004), cx + E.ew * 0.2, ecy - E.eh * 0.18, 0.0034), shine);
    }
  }
  // mouth
  const my = -0.023;
  if (E.mouth === 'smile') stroke(k, arc(0, my + 0.002, 0.02, -0.0055), 0.0021, navy);
  if (E.mouth === 'flat') stroke(k, [[-0.009, my + 0.001], [0.009, my + 0.001]], 0.0021, navy);
  if (E.mouth === 'side') stroke(k, [[-0.014, my + 0.002], [-0.007, my + 0.0005], [0.001, my + 0.0012]], 0.0021, navy);
  if (E.mouth === 'smirk') stroke(k, [[-0.011, my + 0.001], [-0.003, my - 0.002], [0.006, my - 0.0005], [0.012, my + 0.005]], 0.0021, navy);
  if (E.mouth === 'open') { // D-shaped grin with tongue
    const w = 0.0145, h = 0.014, s = new THREE.Shape();
    s.moveTo(-w, 0); s.quadraticCurveTo(0, 0.0016, w, 0); s.absellipse(0, 0, w, h, 0, -Math.PI, true, 0);
    k.add(decal(flat(s), 0, my + 0.006), navy);
    k.add(decal(flat(ellipse(0.0075, 0.0042), 0.001, 0.0004), 0, my - 0.0035, 0.0028), M.tongue());
  }
  if (E.mouth === 'o') {
    k.add(decal(flat(ellipse(0.0068, 0.0082)), 0, my - 0.001), navy);
    k.add(decal(flat(ellipse(0.0035, 0.0028), 0.001, 0.0004), 0, my - 0.0045, 0.0028), M.tongue());
  }
  // thinking: "typing..." dots floating between the antennae (centred, so the neck pivot stays put)
  if (E.dots) [-0.014, 0, 0.014].forEach((x, i) =>
    k.add(sphere(0.0048, [x, HC[1] + HB + 0.026 + i * 0.002, HC[2] + 0.006]), M.tip(1.2)));
  return k.build('Head');
}

// ---------- body ----------
const PROF = [[0, 0.012], [0.03, 0.0135], [0.047, 0.02], [0.056, 0.034], [0.057, 0.05], [0.052, 0.068], [0.042, 0.084], [0.028, 0.096], [0.0, 0.1]];
const profCurve = new THREE.SplineCurve(PROF.map(([r, y]) => new Vector2(r, y)));
const profPts = profCurve.getPoints(80);
const bodyR = y => { // radius of the body at height y
  for (let i = 1; i < profPts.length; i++) { const a = profPts[i - 1], b = profPts[i]; if ((y - a.y) * (y - b.y) <= 0 && a.y !== b.y) return a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y); }
  return 0;
};
function bodyDecal(geo, cy, lift = 0.0006) {
  geo = fine(geo); const p = geo.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i) + cy, z = p.getZ(i), r = bodyR(y);
    p.setXYZ(i, x, y, Math.sqrt(Math.max(0, r * r - x * x)) + z + lift - 0.0012);
  }
  geo.deleteAttribute('normal'); const g = mergeVertices(geo, 1e-7); g.computeVertexNormals(); return g;
}
function buildBody() {
  const k = new Kit();
  k.add(new THREE.LatheGeometry(profPts, 72), M.body());
  // neck collar
  k.add(new THREE.CylinderGeometry(0.02, 0.026, 0.012, 40), M.navy(), T([0, 0.1, 0]));
  k.add(new THREE.TorusGeometry(0.024, 0.0035, 12, 48), M.deep(), T([0, 0.096, 0], [Math.PI / 2, 0, 0]));
  // belly: white chat bubble with typing dots (Botza = chat)
  const b = roundRect(0.036, 0.024, 0.009), tail = new THREE.Shape();
  tail.moveTo(-0.012, -0.01); tail.lineTo(-0.016, -0.019); tail.lineTo(-0.003, -0.011);
  k.add(bodyDecal(flat(b, 0.0016, 0.0008), 0.052), M.shell());
  k.add(bodyDecal(flat(tail, 0.0016, 0.0006), 0.052), M.shell());
  for (const x of [-0.0095, 0, 0.0095]) k.add(bodyDecal(flat(ellipse(0.0023, 0.0023), 0.0008, 0.0003).translate(x, 0, 0), 0.052, 0.0026), M.navy());
  // feet
  for (const s of [-1, 1]) k.add(sphere(0.019, [s * 0.024, 0.0095, 0.012], [1, 0.52, 1.25]), M.navy());
  return k.build('Body');
}
function buildArm(s) {
  const k = new Kit();
  const sh = [s * 0.05, 0.074, 0.002], el = [s * 0.064, 0.05, 0.006], hand = [s * 0.067, 0.036, 0.01];
  k.add(capsule(sh, el, 0.0105), M.body());
  k.add(capsule(el, hand, 0.0098), M.body());
  k.add(sphere(0.0128, hand, [1, 1.05, 1]), M.shell());
  const g = k.build(s > 0 ? 'Arm_L' : 'Arm_R');
  const piv = new THREE.Group(); piv.name = s > 0 ? 'Arm_L_Pivot' : 'Arm_R_Pivot'; piv.add(g); return piv;
}

export function buildBotza(expr = 'neutral', headOnly = false) {
  const root = new THREE.Group(); root.name = 'Botza';
  const hp = new THREE.Group(); hp.name = 'Head_Pivot'; hp.add(buildHead(expr));
  if (!headOnly) { root.add(buildBody()); root.add(buildArm(1)); root.add(buildArm(-1)); }
  root.add(hp);
  root.traverse(o => { if (o.isMesh) o.geometry.scale(SCALE, SCALE, SCALE); });
  return root;
}

// ---------- export ----------
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const dir = path.join(here, '..', 'botza'); fs.mkdirSync(dir, { recursive: true });
  const ex = new GLTFExporter(); let total = 0;
  for (const e of EXPRS) {
    const buf = await ex.parseAsync(buildBotza(e, e !== 'neutral'), { binary: true });
    fs.writeFileSync(path.join(dir, `Botza_${e}.glb`), Buffer.from(buf)); total += buf.byteLength;
  }
  console.log(`botza: ${EXPRS.length} files, ${(total / 1e6).toFixed(2)} MB`);
}
