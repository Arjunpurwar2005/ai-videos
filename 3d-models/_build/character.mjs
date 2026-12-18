// Procedural low-poly character builder for Botza reels.
// Output rig matches the /3d skill template (Riya format): part-based, named nodes,
// identity transforms, meshes baked in model space, feet at y=0, facing +z.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
const { Vector2, Vector3, Euler, Quaternion, Matrix4 } = THREE;

/* ---------------- materials ---------------- */
const MATS = new Map();
export function mat(hex, rough = 0.8, opts = {}) {
  const k = hex + '|' + rough + '|' + JSON.stringify(opts);
  if (!MATS.has(k)) {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(hex), roughness: rough, metalness: opts.metal || 0 });
    if (opts.emissive) { m.emissive = new THREE.Color(opts.emissive); m.emissiveIntensity = opts.ei ?? 1; }
    if (opts.double) m.side = THREE.DoubleSide;
    if (opts.vc) m.vertexColors = true;
    m.name = 'm_' + hex.replace('#', '') + (opts.emissive ? '_e' : '') + (opts.double ? '_d' : '');
    MATS.set(k, m);
  }
  return MATS.get(k);
}

/* ---------------- geometry helpers ---------------- */
export function T(p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
  if (typeof s === 'number') s = [s, s, s];
  return new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(r[0], r[1], r[2], 'XYZ')), new Vector3(...s));
}
const mul = (...ms) => ms.reduce((a, b) => a.clone().multiply(b));
function prep(g, m) {
  let x = g.index ? g.toNonIndexed() : g.clone();
  if (x.attributes.uv) x.deleteAttribute('uv');
  if (x.attributes.uv1) x.deleteAttribute('uv1');
  if (m) x.applyMatrix4(m);
  return x;
}
class Kit {
  constructor() { this.list = []; }
  add(g, hex, m, rough = 0.8, opts = {}) { this.list.push({ g: prep(g, m), m: mat(hex, rough, opts) }); return this; }
  addMat(g, material, m) { this.list.push({ g: prep(g, m), m: material }); return this; }
  get empty() { return this.list.length === 0; }
  build(name) {
    const by = new Map();
    for (const it of this.list) { if (!by.has(it.m)) by.set(it.m, []); by.get(it.m).push(it.g); }
    const meshes = [...by].map(([m, gs]) => { let g = gs.length > 1 ? mergeGeometries(gs) : gs[0]; g = mergeVertices(g, 1e-5); return new THREE.Mesh(g, m); });
    if (meshes.length === 1) { meshes[0].name = name; return meshes[0]; }
    const grp = new THREE.Group(); grp.name = name;
    meshes.forEach((me, i) => { me.name = name + '_' + i; grp.add(me); });
    return grp;
  }
}
function group(name, ...kids) { const g = new THREE.Group(); g.name = name; kids.filter(Boolean).forEach(k => g.add(k)); return g; }

const Sph = (r, w = 16, h = 12, ...a) => new THREE.SphereGeometry(r, w, h, ...a);
const Cyl = (rt, rb, h, s = 12, ...a) => new THREE.CylinderGeometry(rt, rb, h, s, 1, ...a);
const Ico = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);
const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Tor = (R, r, rs = 6, ts = 18, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, rs, ts, arc);
const Lathe = (pts, seg = 16, ps = 0, pl = Math.PI * 2) => new THREE.LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg, ps, pl);
function Tube(pts, r = 0.004, seg = 20, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new Vector3(...p)), closed);
  return new THREE.TubeGeometry(c, seg, r, 6, closed);
}
function shapeGeo(pts) { const s = new THREE.Shape(pts.map(([x, y]) => new Vector2(x, y))); return new THREE.ShapeGeometry(s, 6); }
// cylinder between two points
function seg3(a, b, r1, r2 = r1, s = 10) {
  const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), L = d.length();
  const g = Cyl(r2, r1, L, s); // top = b
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize());
  return prep(g, new Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new Vector3(1, 1, 1)));
}
// seeded rng
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function bendZ(g, k) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - k * p.getX(i) * p.getX(i)); p.needsUpdate = true; return g; }

/* ---------------- expressions ---------------- */
// brow: y offset, inner-up tilt (rad), per-side extra [L,R] = {y, t}
// lid: top closure 0..1, bot closure 0..1; iris: gaze [x,y], scale
export const EXPR = {
  neutral:   { bL: { y: 0, t: 0.04 }, bR: { y: 0, t: 0.04 }, lid: 0.3, bot: 0.0, gaze: [0, 0], iris: 1, mouth: 'rest' },
  stressed:  { bL: { y: -0.002, t: 0.30 }, bR: { y: -0.002, t: 0.30 }, lid: 0.36, bot: 0.12, gaze: [0, -0.05], iris: 0.95, mouth: 'grimace' },
  eyeroll:   { bL: { y: 0.010, t: -0.10 }, bR: { y: 0.0, t: 0.0 }, lid: 0.46, bot: 0.0, gaze: [0.12, 0.5], iris: 0.9, mouth: 'flat' },
  pleading:  { bL: { y: 0.006, t: 0.42 }, bR: { y: 0.006, t: 0.42 }, lid: 0.16, bot: 0.0, gaze: [0, 0.12], iris: 1.22, mouth: 'pout', sparkle: true },
  surprised: { bL: { y: 0.016, t: 0.05 }, bR: { y: 0.016, t: 0.05 }, lid: 0.08, bot: 0.0, gaze: [0, 0], iris: 0.82, mouth: 'O_big', eye: 1.08 },
  confused:  { bL: { y: 0.013, t: -0.16 }, bR: { y: -0.004, t: -0.12 }, lid: 0.3, bot: 0.06, gaze: [0.35, 0.12], iris: 1, mouth: 'wavy' },
  relieved:  { bL: { y: 0.007, t: 0.14 }, bR: { y: 0.007, t: 0.14 }, lid: 0.93, bot: 0.32, gaze: [0, 0], iris: 1, mouth: 'smile_big' },
  smirk:     { bL: { y: 0.012, t: -0.14 }, bR: { y: -0.003, t: 0.06 }, lid: 0.42, bot: 0.16, gaze: [-0.25, 0], iris: 1, mouth: 'smirk' },
};
export const VARIANTS = ['mouth_rest', 'mouth_AI', 'mouth_E', 'mouth_O', 'mouth_U', 'mouth_MBP', 'mouth_FV',
  'expr_stressed', 'expr_eyeroll', 'expr_pleading', 'expr_surprised', 'expr_confused', 'expr_relieved', 'expr_smirk', 'Apose_neutral'];
function variantSpec(v) {
  if (v.startsWith('mouth_')) return { ...EXPR.neutral, mouth: v.slice(6) };
  if (v.startsWith('expr_')) return EXPR[v.slice(5)];
  return EXPR.neutral;
}

/* ---------------- the character ---------------- */
export function buildCharacter(S, variant = 'mouth_rest') {
  const E = variantSpec(variant);
  const skin = S.skin, hair = S.hair;
  const skinD = shade(skin, -0.12), lip = S.lip || shade(skin, -0.38);
  const F = S.female;
  // ---- proportions
  const R = S.headR || 0.12;
  const FD = S.face || {};
  const hc = [0, 1.535 + (S.dh || 0), 0];
  const HS = FD.skull || [1, 1.07, 1.02];
  const belly = S.belly || 0, chest = S.chest || 0;
  const shX = (S.shoulder || (F ? 0.172 : 0.195));
  const shY = 1.315 + (S.dh || 0);
  const SR = 0.62; // skin roughness
  const J = FD.jaw || {};
  const jawS = J.s || (F ? [0.9, 0.8, 0.95] : [1.06, 0.85, 1]);
  /* ===== HEAD: one sculpted surface (face DNA) ===== */
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const bump = (d, c, w) => { const dx = d.x - c[0], dy = d.y - c[1], dz = d.z - c[2]; return Math.exp(-(dx * dx + dy * dy + dz * dz) / (w * w)); };
  const jawLen = (jawS[1] - (F ? 0.8 : 0.85)) * 0.7 - (J.y || 0) / R;
  const sculpt = d => {
    const t = ss(0.05, -0.85, d.y);
    const X = d.x * HS[0] * (1 + (jawS[0] * 0.9 - 1) * t);
    const Y = d.y * HS[1] - t * t * jawLen;
    let Z = d.z * HS[2];
    if (d.z > 0) Z = Z * (1 + (jawS[2] - 1) * t) + t * d.z * 0.1 + (J.z || 0) / R * t;
    let push = 0;
    const sx = d.x >= 0 ? 1 : -1;
    if (FD.chin) push += (FD.chin / 0.03) * 0.07 * bump(d, [0, -0.8, 0.6], 0.33);
    if (FD.cheeks) push += FD.cheeks * 0.075 * bump(d, [sx * 0.52, -0.3, 0.78], 0.32);
    if (FD.cheekbone) push += FD.cheekbone * 0.05 * bump(d, [sx * 0.72, -0.02, 0.68], 0.28);
    if (FD.jowl) push += FD.jowl * 0.09 * bump(d, [sx * 0.62, -0.68, 0.38], 0.35);
    return new Vector3(X + d.x * push, Y + d.y * push, Z + d.z * push);
  };
  const hg = new THREE.SphereGeometry(1, 96, 72);
  { const P = hg.attributes.position, v = new Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).normalize(); const q = sculpt(v); P.setXYZ(i, hc[0] + q.x * R, hc[1] + q.y * R, hc[2] + q.z * R); } }
  hg.computeVertexNormals();
  // nearest-surface lookup on the sculpted head (front side)
  const HP = hg.attributes.position;
  const surfAt = (x, y) => { let best = [], bz = 0; for (let i = 0; i < HP.count; i++) { const z = HP.getZ(i); if (z <= 0) continue; const dd = (HP.getX(i) - x) ** 2 + (HP.getY(i) - y) ** 2; best.push([dd, z]); } best.sort((a, b) => a[0] - b[0]); let w = 0; for (const [dd, z] of best.slice(0, 4)) { const k = 1 / (dd + 1e-7); bz += z * k; w += k; } return bz / w; };
  S._surfAt = surfAt; S._headGeo = hg;
  const eyeY = hc[1] + 0.004 + (FD.eyeY || 0), eyeX = FD.eyeX || (F ? 0.049 : 0.047) * Math.min(1.08, HS[0]);
  const mouthY = hc[1] - 0.078 + (FD.mouthY || 0);
  const mouthZ = surfAt(0, mouthY) + 0.004 + (FD.mouthZ || 0);
  S._eyeX = eyeX; S._eyeY = eyeY; S._eyeZ = surfAt(eyeX, eyeY) - 0.0085; S._mouthY = mouthY;
  // vertex colours: skin, blush, stubble
  { const base = new THREE.Color(skin), bl = new THREE.Color(S.blush ? mixHex(skin, S.blush, 0.55) : skin), st = new THREE.Color(S.beard && S.beard.type === 'stubble' ? mixHex(skin, S.beard.color || hair, 0.5) : skin);
    const col = new Float32Array(HP.count * 3), c = new THREE.Color(), v = new Vector3();
    for (let i = 0; i < HP.count; i++) {
      v.set(HP.getX(i) - hc[0], HP.getY(i) - hc[1], HP.getZ(i) - hc[2]).normalize();
      c.copy(base);
      if (S.blush) c.lerp(bl, 0.9 * Math.max(bump(v, [0.55, -0.22, 0.8], 0.2), bump(v, [-0.55, -0.22, 0.8], 0.2)));
      if (S.beard && S.beard.type === 'stubble') { const m = ss(-0.15, -0.45, v.y) * (v.z > -0.4 ? 1 : 0) * (1 - Math.exp(-((HP.getX(i)) ** 2 / 0.0006 + (HP.getY(i) - mouthY) ** 2 / 0.00012))); c.lerp(st, 0.85 * m); }
      col.set([c.r, c.g, c.b], i * 3);
    }
    hg.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
  const head = new Kit();
  head.addMat(hg, mat('#ffffff', SR, { vc: true }));
  const zOff = 0;
  // ears
  const es = FD.ear || 1;
  for (const s of [1, -1]) {
    head.add(Sph(0.031 * es, 16, 12), skin, T([s * R * HS[0] * 0.97, hc[1] - 0.008, -0.004], [0, 0, s * 0.12], [0.42, 1, 0.75]), SR);
    head.add(Sph(0.016 * es, 12, 8), skinD, T([s * (R * HS[0] * 0.97 + 0.004), hc[1] - 0.008, 0.0], [0, 0, 0], [0.4, 1, 0.6]), 0.8);
  }
  // nose
  const N = FD.nose || (F ? { type: 'button', s: 0.9 } : { type: 'round', s: 1 });
  const ns = N.s || 1, ny = hc[1] - 0.034, nz = surfAt(0, ny) - 0.003;
  const skN = shade(skin, -0.02);
  const nose = (len, w, tip, depth) => { const g = new THREE.SphereGeometry(1, 28, 20); const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); const up = Math.max(0, y); P.setXYZ(i, x * (1 - 0.55 * up) * w, y > 0 ? y * len : y * tip, z * (1 - 0.35 * up) * depth); }
    g.computeVertexNormals(); return g; };
  if (N.type === 'button') head.add(Sph(0.016 * ns, 24, 16), skin, T([0, ny - 0.006, nz + 0.003], [0.2, 0, 0], [1, 0.92, 0.85]), SR);
  if (N.type === 'round') head.add(nose(1.9, 1.05, 1, 1), skin, T([0, ny - 0.002, nz], [0.32, 0, 0], 0.017 * ns), SR);
  if (N.type === 'long') head.add(nose(2.6, 0.85, 0.95, 1.05), skin, T([0, ny + 0.002, nz + 0.002], [0.38, 0, 0], 0.016 * ns), SR);
  if (N.type === 'bulb' || N.type === 'broad') {
    const w = N.type === 'broad' ? 1.35 : 1.1;
    head.add(nose(1.9, w, 1.05, 1.05), skin, T([0, ny - 0.002, nz + 0.003], [0.3, 0, 0], 0.02 * ns), SR);
    for (const s of [1, -1]) head.add(Sph(0.011 * ns, 18, 12), skin, T([s * 0.016 * ns * w, ny - 0.011, nz - 0.001], [0, 0, 0], [1, 0.8, 0.9]), SR);
  }
  if (FD.freckles) { const r = rng(5); for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1; head.add(Sph(0.0022, 6, 4), shade(skin, -0.18), (() => { const fx = s * (0.035 + r() * 0.045), fy = hc[1] - 0.025 - r() * 0.03; return T([fx, fy, surfAt(fx, fy) + 0.0004], [0, 0, 0], [1, 1, 0.4]); })(), 0.7); } }
  // hair, beard, glasses, hats
  hairStyle(head, S, R, hc, HS);
  if (S.beard) beardStyle(head, S, R, hc);
  if (S.glasses) glasses(head, S, eyeX, eyeY);
  if (S.hat) hats(head, S, R, hc);
  if (S.earring) for (const s of (S.earring === 'both' ? [1, -1] : [1])) head.add(Sph(0.006, 8, 6), '#d9b45a', T([s * (R * 0.99), hc[1] - 0.034, 0.004]), 0.25, { metal: 0.8 });
  if (S.bindi) head.add(Sph(0.0065, 10, 6), S.bindi, T([0, eyeY + 0.042, surfAt(0, eyeY + 0.042) + 0.001], [0, 0, 0], [1, 1, 0.4]), 0.4);
  if (S.hoops) for (const s of [1, -1]) head.add(Tor(S.hoopR || 0.016, 0.0028, 6, 18), S.hoops, T([s * R * 1.0, hc[1] - 0.05, 0.0], [0, Math.PI / 2, 0]), 0.25, { metal: 0.85 });
  if (S.jhumka) for (const s of [1, -1]) { head.add(Sph(0.005, 6, 5), S.jhumka, T([s * R * 1.0, hc[1] - 0.034, 0.002]), 0.3, { metal: 0.8 }); head.add(Cyl(0.004, 0.014, 0.018, 10), S.jhumka, T([s * R * 1.0, hc[1] - 0.05, 0.002]), 0.3, { metal: 0.8 }); }
  if (S.headset) {
    head.add(Tor(R * 1.13, 0.0065, 6, 26, Math.PI), '#2b2d33', T(hc, [0, 0, 0], [1, HS[1], 1]), 0.4);
    for (const s of [1, -1]) head.add(Cyl(0.032, 0.032, 0.022, 16), '#2b2d33', T([s * R * 1.1, hc[1] - 0.01, 0], [0, 0, Math.PI / 2]), 0.4);
    head.add(seg3([R * 1.12, hc[1] - 0.025, 0.012], [0.045, hc[1] - 0.085, 0.118], 0.0035), '#2b2d33', null, 0.4);
    head.add(Sph(0.008, 8, 6), '#111111', T([0.04, hc[1] - 0.088, 0.122]), 0.4);
  }
  const Head = head.build('Head');

  /* ===== FACE (variant parts) ===== */
  const brows = [];
  const eyes = [];
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const b = s > 0 ? E.bL : E.bR;
    const bk = new Kit();
    const bt = -s * (b.t);
    const BR = FD.brow || {};
    const bw = BR.w || S.browW || (F ? 0.024 : 0.027), bh = BR.h || S.browH || (F ? 0.0065 : 0.0095);
    bk.add(Sph(1, 18, 10), S.browColor || hair, mul(T([s * (eyeX + 0.003 + (BR.x || 0)), eyeY + 0.05 + (BR.y || 0) + b.y, surfAt(s * (eyeX + 0.003), eyeY + 0.05) + 0.006], [0, s * 0.3, bt - s * (BR.tilt || 0)]), T([0, 0, 0], [0, 0, -s * (BR.arch ?? (F ? 0.08 : 0))], [bw, bh, 0.011])), 0.85);
    brows.push(bk.build('Brow_' + side));
    eyes.push(eyeGroup('Eye_' + side, s, eyeX, eyeY, E, S, skin));
  }
  const mouth = mouthGroup(E.mouth, S, mouthY, mouthZ, lip, skin);
  const Face = group('Face', ...brows, ...eyes, mouth);

  const HK = S.headScale || 1.17, neckP = new Vector3(0, 1.405 + (S.dh || 0), 0.0);
  const HM = new Matrix4().makeTranslation(neckP.x, neckP.y, neckP.z).multiply(new Matrix4().makeScale(HK, HK, HK)).multiply(new Matrix4().makeTranslation(-neckP.x, -neckP.y, -neckP.z));
  for (const n of [Head, Face]) n.traverse(o => { if (o.isMesh) o.geometry.applyMatrix4(HM); });
  const Head_Pivot = group('Head_Pivot', Head, Face);

  /* ===== TORSO ===== */
  const prof = torsoProfile(S, belly, chest);
  const top = S.top || {};
  const tee = new Kit();
  const teeLow = top.long ? top.long : 0.92;
  tee.add(Lathe(torsoPts(prof, teeLow, top.flare || 0), 18), top.crop ? skin : top.color, T([0, 0, 0], [0, 0, 0], [1, 1, 0.66]), top.crop ? 0.7 : (top.rough || 0.85));
  if (top.crop) tee.add(Lathe([[rAt(prof, top.crop) * 1.03, top.crop], ...prof.filter(p => p[1] > top.crop + 0.01).map(([r, y]) => [r * 1.03, y])], 18), top.color, T([0, 0, 0], [0, 0, 0], [1, 1, 0.68]), top.rough || 0.8, { double: true });
  // neck hole collar line
  if (top.collar === 'round') tee.add(Tor(0.052, 0.008, 6, 16), shade(top.color, -0.08), T([0, 1.395 + (S.dh || 0), 0.006], [Math.PI / 2 - 0.15, 0, 0], [1, 0.8, 1]), 0.85);
  if (top.collar === 'shirt') for (const s of [1, -1]) tee.add(Box(0.045, 0.032, 0.008), top.collarColor || top.color, T([s * 0.028, 1.38 + (S.dh || 0), 0.048], [-0.5, s * 0.45, s * 0.6]), 0.8);
  if (top.collar === 'mandarin') tee.add(Cyl(0.056, 0.06, 0.03, 16, true), top.collarColor || top.color, T([0, 1.392 + (S.dh || 0), 0.004], [-0.1, 0, 0], [1, 1, 0.85]), 0.8, { double: true });
  if (top.placket) for (let i = 0; i < 4; i++) { const y = 1.33 - i * 0.075; tee.add(Sph(0.0055, 6, 5), top.placket, T([0, y, frontZ(prof, y) + 0.003]), 0.4); }
  if (top.stripes) for (const y of top.stripes) tee.add(Lathe([[rAt(prof, y) * 1.012, y - 0.012], [rAt(prof, y) * 1.012, y + 0.012]], 18), shade(top.color, -0.18), T([0, 0, 0], [0, 0, 0], [1, 1, 0.66]), 0.9, { double: true });
  if (top.print) printTee(tee, top, prof);
  const Tee = tee.build('Tee');

  // neck
  const neck = new Kit();
  neck.add(Cyl(0.043 * (S.neckR || 1), 0.048 * (S.neckR || 1), 0.13, 20), skin, T([0, 1.395 + (S.dh || 0), -0.006]), 0.62);
  const Neck = neck.build('Neck');

  // outer layers
  const outer = new Kit();
  if (S.outer) outerLayer(outer, S.outer, prof, S);
  const Outer = outer.empty ? null : outer.build('Outer');
  // extras on the chest (tie, camera, lanyard, scarf...)
  const acc = new Kit();
  for (const a of (S.acc || [])) accessory(acc, a, prof, S);
  const Acc = acc.empty ? null : acc.build('Acc');

  /* ===== ARMS ===== */
  const arms = [1, -1].map(s => buildArm(s, S, shX, shY));

  const Spine = group('Spine', Tee, Neck, Outer, Acc, Head_Pivot, ...arms);

  /* ===== HIPS & LEGS ===== */
  const hips = new Kit();
  const pants = S.pants || { color: '#3a4250' };
  hips.add(Lathe([[0, 0.79], [0.13, 0.792], [0.148, 0.83], [0.146, 0.9], [prof[0][0] * 0.95, 0.94], [0, 0.94]], 18), pants.color, T([0, 0, 0], [0, 0, 0], [1, 1, 0.64]), pants.rough || 0.85);
  if (pants.saree) {
    hips.add(Lathe([[0.15, 0.95], [0.158, 0.85], [0.17, 0.6], [0.19, 0.3], [0.205, 0.035]], 22), pants.saree, T([0, 0, 0], [0, 0, 0], [1, 1, 0.8]), 0.8, { double: true });
    hips.add(Lathe([[0.206, 0.035], [0.206, 0.075]], 22), pants.border || '#d9b45a', T([0, 0, 0], [0, 0, 0], [1, 1, 0.8]), 0.35, { double: true, metal: 0.5 });
    for (let i = -2; i <= 2; i++) hips.add(Box(0.006, 0.75, 0.006), shade(pants.saree, -0.08), T([i * 0.022, 0.42, 0.135 + 0.02 * (1 - Math.abs(i) * 0.2)], [-0.07, 0, 0]), 0.8);
  }
  if (pants.belt) hips.add(Tor(0.152, 0.011, 5, 22), pants.belt, T([0, 0.915, 0], [Math.PI / 2, 0, 0], [1, 0.7, 1]), 0.5);
  if (pants.belt && pants.buckle) hips.add(Box(0.03, 0.022, 0.01), pants.buckle, T([0, 0.915, 0.108]), 0.3, { metal: 0.7 });
  const Hips = hips.build('Hips');
  const legs = [1, -1].map(s => buildLeg(s, S, pants));

  // stylised proportions: shorter legs, body sits lower
  const LK = S.legK || 0.9, drop = (1 - LK) * 0.93;
  const legM = new Matrix4().makeScale(1, LK, 1), upM = new Matrix4().makeTranslation(0, -drop, 0);
  for (const n of [Hips, ...legs]) n.traverse(o => { if (o.isMesh) o.geometry.applyMatrix4(legM); });
  Spine.traverse(o => { if (o.isMesh) o.geometry.applyMatrix4(upM); });
  const root = group(S.prefix, group('Body', Spine, Hips, ...legs));
  if (S.scale && S.scale !== 1) root.traverse(o => { if (o.isMesh) o.geometry.applyMatrix4(new Matrix4().makeScale(S.scale, S.scale, S.scale)); });
  root.traverse(o => { if (o.isMesh) { o.geometry.computeBoundingBox(); o.geometry.computeBoundingSphere(); } });
  return root;
}

/* ---------------- color utils ---------------- */
export function shade(hex, l = 0, sat = 0) {
  const c = new THREE.Color(hex); const hsl = {}; c.getHSL(hsl);
  c.setHSL(hsl.h, Math.min(1, Math.max(0, hsl.s + sat)), Math.min(1, Math.max(0, hsl.l + l)));
  return '#' + c.getHexString();
}

/* ---------------- torso ---------------- */
function torsoProfile(S, belly, chest) {
  const dh = S.dh || 0, F = S.female;
  // [r, y]
  if (F) return [[0.138, 0.93], [0.128, 1.0 + dh * .5], [0.124 + belly * 0.03, 1.06 + dh * .5], [0.142 + chest * 0.02, 1.16 + dh], [0.152 + chest * 0.015, 1.24 + dh], [0.155, 1.3 + dh], [0.122, 1.355 + dh], [0.062, 1.395 + dh]];
  return [[0.15, 0.93], [0.155 + belly * 0.035, 1.0 + dh * .5], [0.158 + belly * 0.045, 1.08 + dh * .5], [0.166 + belly * 0.02, 1.18 + dh], [0.176, 1.27 + dh], [0.171, 1.325 + dh], [0.136, 1.37 + dh], [0.07, 1.398 + dh]];
}
function rAt(prof, y) {
  if (y <= prof[0][1]) return prof[0][0];
  for (let i = 1; i < prof.length; i++) { const [r1, y1] = prof[i - 1], [r2, y2] = prof[i]; if (y <= y2) return r1 + (r2 - r1) * (y - y1) / (y2 - y1); }
  return prof[prof.length - 1][0];
}
const frontZ = (prof, y) => rAt(prof, y) * 0.66;
const zAt = (prof, y, x) => { const r = rAt(prof, y); return 0.66 * Math.sqrt(Math.max(0, r * r - x * x)); };
function torsoPts(prof, low, flare = 0, scale = 1, topCut = null) {
  const pts = [];
  if (low < prof[0][1]) { pts.push([0, low]); pts.push([(prof[0][0] + flare * 0.045 + 0.022) * scale, low]); pts.push([(prof[0][0] + flare * 0.02 + 0.016) * scale, (low + prof[0][1]) / 2]); }
  else pts.push([0, prof[0][1]]);
  for (const [r, y] of prof) { if (topCut && y > topCut) break; pts.push([r * scale, y]); }
  if (!topCut) pts.push([0, prof[prof.length - 1][1] + 0.004]);
  return pts;
}

function printTee(k, top, prof) {
  // simple chest graphic: a rounded badge
  const y = 1.2;
  if (top.print === 'bars') { for (let i = 0; i < 3; i++) k.add(Box(0.05 - i * 0.012, 0.009, 0.004), top.printColor, T([0, y + 0.02 - i * 0.017, frontZ(prof, y) + 0.004], [0, 0, 0]), 0.8); }
  if (top.print === 'dot') k.add(Cyl(0.024, 0.024, 0.004, 16), top.printColor, T([0.055, y + 0.035, frontZ(prof, y + 0.035) + 0.003], [Math.PI / 2, 0, 0]), 0.8);
}

function outerLayer(k, O, prof, S) {
  const dh = S.dh || 0;
  const sc = O.scale || 1.075;
  const low = O.low || 0.9;
  const gap = O.gap ?? 0.5;
  const pts = torsoPts(prof, low, O.flare || 0, sc, O.sleeveless ? null : null).map(([r, y], i, a) => [r === 0 ? 0 : r * (r === 0 ? 1 : 1), y]);
  // rebuild with scale applied to radii (torsoPts already scaled prof part)
  const shell = Lathe(pts.slice(1, -1), 20, gap / 2, Math.PI * 2 - gap);
  k.add(shell, O.color, T([0, 0, 0], [0, 0, 0], [1, 1, 0.66]), O.rough || 0.85, { double: true });
  // front edge trim / zipper
  if (O.zip) for (const s of [1, -1]) k.add(seg3([s * 0.012, low + 0.01, 0], [s * 0.012, 1.36 + dh, 0], 0.004), O.zip, T([0, 0, 0]), 0.5);
  // lapels
  if (O.lapel) for (const s of [1, -1]) {
    const ys = 1.37 + dh, ye = O.lapelEnd || 1.1;
    const g = shapeGeo([[0, 0], [0.055, -0.01], [0.012, -(ys - ye)], [-0.008, -(ys - ye) + 0.02]]);
    const x0 = s * 0.045, z0 = frontZ(prof, ys - 0.06) * sc + 0.004;
    k.add(g, O.lapelColor || shade(O.color, -0.05), mul(T([x0, ys, z0], [-0.32, s * 0.22, 0]), T([0, 0, 0], [0, 0, 0], [s, 1, 1])), 0.75, { double: true });
  }
  if (O.buttons) { const n = O.buttons; for (let i = 0; i < n; i++) { const y = (O.btnTop || 1.06) - i * 0.07; k.add(Sph(0.0075, 8, 6), O.btnColor || '#222', T([(O.btnX || 0.0) + (gap > 0.3 ? 0.03 : 0.012), y, frontZ(prof, y) * sc + 0.004]), 0.4); } }
  if (O.collar === 'mandarin') k.add(Cyl(0.06, 0.066, 0.032, 18, true, Math.PI * 0.12, Math.PI * 1.76), O.color, T([0, 1.392 + dh, 0.004], [-0.1, 0, 0], [1, 1, 0.85]), 0.8, { double: true });
  if (O.collar === 'rib') k.add(Tor(0.066, 0.012, 6, 18), O.rib || shade(O.color, -0.15), T([0, 1.385 + dh, 0.004], [Math.PI / 2 - 0.2, 0, 0], [1, 0.82, 1]), 0.9);
  if (O.collar === 'shirt') for (const s of [1, -1]) k.add(Box(0.06, 0.04, 0.009), O.color, T([s * 0.05, 1.378 + dh, 0.055], [-0.4, s * 0.7, s * 0.5]), 0.8);
  if (O.waistRib) k.add(Lathe([[rAt(prof, low + 0.03) * sc * 1.01, low - 0.004], [rAt(prof, low + 0.03) * sc * 1.01, low + 0.04]], 20, gap / 2, Math.PI * 2 - gap), O.rib || shade(O.color, -0.15), T([0, 0, 0], [0, 0, 0], [1, 1, 0.66]), 0.9, { double: true });
  if (O.bands) for (const y of O.bands) k.add(Lathe([[rAt(prof, y) * sc * 1.012, y - 0.013], [rAt(prof, y) * sc * 1.012, y + 0.013]], 20, gap / 2, Math.PI * 2 - gap), O.bandColor, T([0, 0, 0], [0, 0, 0], [1, 1, 0.66]), 0.3, { double: true, metal: 0.3 });
  if (O.pocket) for (const s of (O.pocket === 2 ? [1, -1] : [1])) { const y = O.pocketY || 1.0; k.add(Box(0.05, 0.004, 0.012), shade(O.color, -0.12), T([s * 0.085, y, frontZ(prof, y) * sc + 0.01], [0, s * 0.35, 0]), 0.8); }
  if (O.square) k.add(Box(0.026, 0.014, 0.006), O.square, T([0.088, 1.23 + dh, frontZ(prof, 1.23) * sc + 0.006], [0, 0.4, 0.1]), 0.7);
}

function accessory(k, a, prof, S) {
  const dh = S.dh || 0;
  if (a.type === 'tie') {
    k.add(Box(0.026, 0.022, 0.014), a.color, T([0, 1.375 + dh, frontZ(prof, 1.37) + 0.008], [-0.25, 0, 0]), 0.6);
    const g = shapeGeo([[-0.011, 0], [0.011, 0], [0.024, -0.25], [0, -0.285], [-0.024, -0.25]]);
    k.add(g, a.color, T([0, 1.365 + dh, frontZ(prof, 1.25) + 0.006], [-0.16, 0, 0]), 0.6, { double: true });
    if (a.stripe) for (let i = 0; i < 4; i++) k.add(Box(0.04, 0.005, 0.002), a.stripe, T([0, 1.3 - i * 0.055 + dh, frontZ(prof, 1.25) + 0.008], [-0.16, 0, -0.5]), 0.6);
  }
  if (a.type === 'bands') { // advocate bands
    for (const s of [1, -1]) k.add(Box(0.017, 0.06, 0.003), '#ffffff', T([s * 0.011, 1.345 + dh, frontZ(prof, 1.34) + 0.012], [-0.25, 0, 0]), 0.8);
    k.add(Box(0.05, 0.012, 0.006), '#ffffff', T([0, 1.38 + dh, frontZ(prof, 1.37) + 0.004], [-0.3, 0, 0]), 0.8);
  }
  if (a.type === 'camera') {
    const y = 1.13 + dh, z = frontZ(prof, y) + 0.035;
    k.add(Box(0.115, 0.07, 0.045), '#1b1c1f', T([0, y, z]), 0.45);
    k.add(Box(0.04, 0.02, 0.04), '#1b1c1f', T([-0.03, y + 0.043, z]), 0.45);
    k.add(Cyl(0.03, 0.033, 0.05, 18), '#2a2b30', T([0.012, y - 0.004, z + 0.045], [Math.PI / 2, 0, 0]), 0.35);
    k.add(Cyl(0.021, 0.021, 0.004, 18), '#5d7fa8', T([0.012, y - 0.004, z + 0.071], [Math.PI / 2, 0, 0]), 0.15, { metal: 0.4 });
    k.add(Box(0.02, 0.012, 0.006), '#c0392b', T([0.045, y + 0.026, z + 0.022]), 0.5);
    for (const s of [1, -1]) k.add(seg3([s * 0.055, y + 0.02, z - 0.005], [s * 0.075, 1.37 + dh, 0.02], 0.006), a.strap || '#222', null, 0.8);
  }
  if (a.type === 'scarf') {
    k.add(Tor(0.064, 0.028, 8, 20), a.color, T([0, 1.375 + dh, 0.008], [Math.PI / 2 - 0.25, 0, 0], [1, 0.85, 1]), 0.95);
    k.add(Box(0.05, 0.2, 0.022), a.color, T([0.05, 1.25 + dh, frontZ(prof, 1.25) + 0.018], [-0.08, 0, 0.06]), 0.95);
    k.add(Box(0.05, 0.012, 0.024), shade(a.color, -0.12), T([0.05, 1.16 + dh, frontZ(prof, 1.17) + 0.02], [-0.08, 0, 0.06]), 0.95);
  }
  if (a.type === 'lanyard') {
    for (const s of [1, -1]) k.add(seg3([s * 0.06, 1.38 + dh, 0.03], [s * 0.012, 1.13 + dh, frontZ(prof, 1.13) + 0.01], 0.004), a.color, null, 0.7);
    k.add(Box(0.05, 0.07, 0.004), '#ffffff', T([0, 1.1 + dh, frontZ(prof, 1.1) + 0.012]), 0.6);
    k.add(Box(0.05, 0.016, 0.005), a.color, T([0, 1.127 + dh, frontZ(prof, 1.1) + 0.013]), 0.6);
  }
  if (a.type === 'neckerchief') {
    k.add(Tor(0.06, 0.014, 6, 18), a.color, T([0, 1.38 + dh, 0.006], [Math.PI / 2 - 0.2, 0, 0], [1, 0.85, 1]), 0.8);
    k.add(shapeGeo([[-0.03, 0], [0.03, 0], [0, -0.05]]), a.color, T([0, 1.37 + dh, frontZ(prof, 1.35) + 0.012], [-0.25, 0, 0]), 0.8, { double: true });
  }
  if (a.type === 'apron') {
    const gap = 0, pl = 1.9;
    const pts = [[0.18, 0.66], [0.172, 0.8], [0.16, 0.95], [0.165, 1.08], [0.172, 1.2], [0.16, 1.29]];
    k.add(Lathe(pts, 14, -pl / 2, pl), a.color, T([0, 0, 0], [0, 0, 0], [1, 1, 0.7]), 0.8, { double: true });
    for (const s of [1, -1]) k.add(seg3([s * 0.06, 1.29 + dh, frontZ(prof, 1.28) + 0.006], [s * 0.05, 1.39 + dh, 0.0], 0.006), a.color, null, 0.8);
    k.add(Box(0.11, 0.07, 0.006), shade(a.color, -0.1), T([0, 0.92, 0.128], [-0.05, 0, 0]), 0.8);
    if (a.comb) { k.add(Box(0.012, 0.05, 0.004), '#d6d6d6', T([-0.02, 0.965, 0.133]), 0.4); k.add(Box(0.008, 0.04, 0.008), '#9e9e9e', T([0.02, 0.96, 0.133]), 0.4); }
  }
  if (a.type === 'hoodie') {
    const c = S.top.color, d = shade(c, -0.05);
    k.add(Tor(0.088, 0.034, 8, 20), c, T([0, 1.372 + dh, -0.03], [Math.PI / 2 - 0.55, 0, 0], [1.12, 1, 0.92]), 0.95);
    k.add(Sph(0.095, 14, 10), c, T([0, 1.385 + dh, -0.1], [0.3, 0, 0], [1.1, 0.8, 0.55]), 0.95);
    for (const s of [1, -1]) {
      k.add(seg3([s * 0.03, 1.365 + dh, zAt(prof, 1.36, 0.03) + 0.012], [s * 0.034, 1.23 + dh, zAt(prof, 1.23, 0.034) + 0.006], 0.0035), '#f2f2f2', null, 0.6);
      k.add(Cyl(0.0055, 0.0055, 0.016, 6), '#cfcfcf', T([s * 0.034, 1.222 + dh, zAt(prof, 1.23, 0.034) + 0.006]), 0.4);
    }
    k.add(Lathe([[0.168, 0.975], [0.171, 1.07]], 14, -0.6, 1.2), shade(c, 0.03), T([0, 0, 0], [0, 0, 0], [1, 1, 0.68]), 0.95, { double: true });
    k.add(Lathe([[0.152, 0.93], [0.153, 0.965]], 20), d, T([0, 0, 0], [0, 0, 0], [1, 1, 0.67]), 0.95, { double: true });
  }
  if (a.type === 'chefbuttons') for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const y = 1.27 - i * 0.09 + dh; k.add(Sph(0.0085, 8, 6), '#1d1d1d', T([s * 0.045, y, zAt(prof, y, 0.045) + 0.003]), 0.4); }
  if (a.type === 'necklace') k.add(Tor(0.062, 0.0035, 6, 24), a.color || '#d9b45a', T([0, 1.365 + dh, 0.02], [Math.PI / 2 - 0.45, 0, 0], [1, 0.9, 1]), 0.25, { metal: 0.85 });
  if (a.type === 'stethoscope') {
    const c = a.color || '#2b4a6b';
    k.add(Tor(0.075, 0.0055, 6, 24), c, T([0, 1.372 + dh, -0.005], [Math.PI / 2 - 0.35, 0, 0], [1, 0.85, 1]), 0.4);
    for (const s of [1, -1]) k.add(seg3([s * 0.06, 1.36 + dh, 0.055], [s * 0.03, 1.2 + dh, zAt(prof, 1.2, 0.03) + 0.02], 0.0045), c, null, 0.4);
    k.add(seg3([0.03, 1.2 + dh, zAt(prof, 1.2, 0.03) + 0.02], [0.045, 1.155 + dh, zAt(prof, 1.155, 0.045) + 0.022], 0.0045), c, null, 0.4);
    k.add(Cyl(0.017, 0.017, 0.01, 16), '#c9ced6', T([0.045, 1.145 + dh, zAt(prof, 1.145, 0.045) + 0.024], [Math.PI / 2, 0, 0]), 0.25, { metal: 0.8 });
  }
  if (a.type === 'dupatta') {
    const c = a.color, b = a.border || '#d9b45a';
    k.add(Tube([[0.125, 1.39 + dh, -0.02], [0.08, 1.3 + dh, 0.1], [0, 1.255 + dh, 0.125], [-0.08, 1.3 + dh, 0.1], [-0.125, 1.39 + dh, -0.02]], 0.02, 24), c, null, 0.95);
    for (const s of [1, -1]) { k.add(Box(0.085, 0.52, 0.01), c, T([s * 0.115, 1.13 + dh, -0.125], [0.12, 0, s * 0.05]), 0.95); k.add(Box(0.087, 0.025, 0.012), b, T([s * 0.115, 0.88 + dh, -0.095], [0.12, 0, s * 0.05]), 0.4, { metal: 0.5 }); }
  }
  if (a.type === 'pallu') {
    const c = a.color, b = a.border || '#d9b45a';
    const z = zAt(prof, 1.2, 0) + 0.018, PM = T([0.01, 1.19 + dh, z], [-0.12, 0, -0.68]);
    k.add(Box(0.13, 0.52, 0.012), c, PM, 0.8, { double: true });
    for (const o of [0.062, -0.062]) k.add(Box(0.014, 0.52, 0.014), b, mul(PM, T([o, 0, 0.002])), 0.35, { metal: 0.5 });
    k.add(Box(0.13, 0.04, 0.17), c, T([0.13, 1.385 + dh, -0.01], [0, 0, -0.35]), 0.8);
    k.add(Box(0.14, 0.6, 0.012), c, T([0.11, 1.1 + dh, -0.135], [0.08, 0, 0.05]), 0.8, { double: true });
    k.add(Box(0.142, 0.04, 0.014), b, T([0.11, 0.8 + dh, -0.11], [0.08, 0, 0.05]), 0.35, { metal: 0.5 });
  }
  if (a.type === 'shawl') {
    const c = a.color, b = a.border || shade(c, -0.15);
    const pts = [[rAt(prof, 1.12) * 1.14, 1.12 + dh], [rAt(prof, 1.25) * 1.14, 1.25 + dh], [rAt(prof, 1.33) * 1.16, 1.33 + dh], [0.15, 1.375 + dh], [0.085, 1.405 + dh]];
    k.add(Lathe(pts, 22, 0.35, Math.PI * 2 - 0.7), c, T([0, 0, 0], [0, 0, 0], [1, 1, 0.72]), 0.95, { double: true });
    k.add(Lathe([[rAt(prof, 1.12) * 1.15, 1.115 + dh], [rAt(prof, 1.14) * 1.15, 1.14 + dh]], 22, 0.35, Math.PI * 2 - 0.7), b, T([0, 0, 0], [0, 0, 0], [1, 1, 0.72]), 0.9, { double: true });
    for (const s of [1, -1]) { k.add(Box(0.07, 0.3, 0.014), c, T([s * 0.062, 1.08 + dh, zAt(prof, 1.08, 0.062) + 0.022], [-0.05, 0, 0]), 0.95); k.add(Box(0.072, 0.025, 0.016), b, T([s * 0.062, 0.94 + dh, zAt(prof, 1.0, 0.062) + 0.022], [-0.05, 0, 0]), 0.9); }
  }
  if (a.type === 'backpack') {
    for (const s of [1, -1]) k.add(seg3([s * 0.085, 1.375 + dh, 0.03], [s * 0.095, 1.08 + dh, zAt(prof, 1.08, 0.095) + 0.01], 0.008), a.strap || '#333', null, 0.8);
    k.add(Box(0.22, 0.27, 0.1), a.color, T([0, 1.17 + dh, -0.16]), 0.85);
    k.add(Box(0.16, 0.1, 0.03), shade(a.color, -0.1), T([0, 1.1 + dh, -0.22]), 0.85);
    k.add(Tor(0.03, 0.006, 6, 12, Math.PI), a.strap || '#333', T([0, 1.305 + dh, -0.16]), 0.8);
  }
  if (a.type === 'yogamat') {
    k.add(Cyl(0.042, 0.042, 0.5, 18), a.color, T([0, 1.13 + dh, -0.17], [0, 0, 0.9]), 0.85);
    k.add(seg3([0.08, 1.37 + dh, -0.02], [-0.16, 0.98 + dh, -0.15], 0.006), a.strap || '#333', null, 0.8);
  }
  if (a.type === 'bag') {
    k.add(seg3([0.09, 1.38 + dh, 0.02], [-0.15, 0.95 + dh, zAt(prof, 1.0, 0.1) + 0.02], 0.006), a.strap || a.color, null, 0.8);
    k.add(Box(0.12, 0.1, 0.04), a.color, T([-0.17, 0.92 + dh, 0.05], [0, -0.5, 0]), 0.8);
  }
  if (a.type === 'pen') k.add(Cyl(0.004, 0.004, 0.06, 6), a.color || '#1f4f9e', T([0.075, 1.22 + dh, frontZ(prof, 1.22) + 0.006]), 0.4);
  if (a.type === 'headphones') {
    k.add(Tor(0.08, 0.008, 6, 20, Math.PI), a.color, T([0, 1.37 + dh, -0.02], [-Math.PI / 2 + 0.3, 0, Math.PI], [1, 1, 1]), 0.4);
    for (const s of [1, -1]) k.add(Cyl(0.028, 0.028, 0.02, 16), a.color, T([s * 0.08, 1.36 + dh, 0.03], [0, 0, Math.PI / 2]), 0.4);
  }
}

/* ---------------- arms ---------------- */
function buildArm(s, S, shX, shY) {
  const side = s > 0 ? 'L' : 'R';
  const A = S.armAngle ?? 0.2;
  const M = T([s * shX, shY, 0], [0, 0, s * A]);
  const top = S.top || {}, O = S.outer;
  const sleeveCol = (O && !O.sleeveless) ? O.color : (top.sleeveless ? S.skin : top.color);
  const sleeveRough = (O && !O.sleeveless) ? (O.rough || 0.85) : (top.rough || 0.85);
  const longSleeve = (O && !O.sleeveless) ? true : !!top.longSleeve;
  const roll = (O && !O.sleeveless) ? O.roll : top.roll;
  const F = S.female;
  const ra = F ? 0.05 : 0.062, rb = F ? 0.043 : 0.053, rc = F ? 0.038 : 0.047;
  // upper
  const up = new Kit();
  up.add(Sph(ra * 1.15, 14, 10), sleeveCol, mul(M, T([0, -0.005, 0], [0, 0, 0], [1, 1, 0.92])), sleeveRough);
  if (longSleeve) up.add(Cyl(ra * 1.08, rb * 1.08, 0.27, 12), sleeveCol, mul(M, T([0, -0.135, 0])), sleeveRough);
  else {
    const sl = top.sleeveLen || 0.13;
    up.add(Cyl(ra * 1.14, ra * 1.12, sl, 12), sleeveCol, mul(M, T([0, -sl / 2, 0])), sleeveRough);
    up.add(Cyl(ra * 0.92, rb, 0.27 - sl + 0.02, 12), S.skin, mul(M, T([0, -sl - (0.27 - sl) / 2 + 0.01, 0])), 0.7);
  }
  if (O && O.sleeveless && top.longSleeve === false) { /* handled */ }
  if (O && O.bandsArm) up.add(Cyl(ra * 1.12, ra * 1.12, 0.02, 12), O.bandColor, mul(M, T([0, -0.06, 0])), 0.3);
  const Sleeve_Top = up.build('Sleeve_Top_' + side);
  // elbow
  const Me = mul(M, T([0, -0.27, 0], [-0.16, 0, 0]));
  const elbowCol = longSleeve ? sleeveCol : S.skin;
  const eb = new Kit(); eb.add(Sph(rb * (longSleeve ? 1.08 : 1), 12, 10), elbowCol, Me, longSleeve ? sleeveRough : 0.7);
  const ElbowBall = eb.build('ElbowBall_' + side);
  const fo = new Kit();
  if (longSleeve && !roll) {
    fo.add(Cyl(rb * 1.07, rc * 1.12, 0.22, 12), sleeveCol, mul(Me, T([0, -0.11, 0])), sleeveRough);
    const cuffCol = (O && O.cuff) || top.cuff || shade(sleeveCol, -0.1);
    fo.add(Cyl(rc * 1.16, rc * 1.16, 0.03, 12), cuffCol, mul(Me, T([0, -0.225, 0])), 0.8);
  } else if (roll) {
    fo.add(Cyl(rb * 1.15, rb * 1.12, 0.045, 12), sleeveCol, mul(Me, T([0, -0.02, 0])), sleeveRough);
    fo.add(Cyl(rb * 0.98, rc, 0.2, 12), S.skin, mul(Me, T([0, -0.13, 0])), 0.7);
  } else fo.add(Cyl(rb, rc, 0.24, 12), S.skin, mul(Me, T([0, -0.12, 0])), 0.7);
  if (S.watch && s === (S.watchSide || 1)) fo.add(Cyl(rc * 1.2, rc * 1.2, 0.018, 12), S.watch, mul(Me, T([0, -0.215, 0])), 0.35, { metal: 0.3 });
  if (S.bangles && s === 1) for (let i = 0; i < 3; i++) fo.add(Tor(rc * 1.12, 0.0035, 5, 14), S.bangles, mul(Me, T([0, -0.205 - i * 0.009, 0], [Math.PI / 2, 0, 0])), 0.25, { metal: 0.8 });
  const Sleeve_Fore = fo.build('Sleeve_Fore_' + side);
  // hand
  const Mw = mul(Me, T([0, -0.24, 0], [0, 0, 0]));
  const hk = new Kit();
  hk.add(Sph(F ? 0.046 : 0.054, 14, 10), S.skin, mul(Mw, T([0, -0.05, 0.004], [0, 0, 0], [0.6, 1.1, 0.9])), 0.7);
  hk.add(Sph(F ? 0.015 : 0.018, 8, 6), S.skin, mul(Mw, T([-s * 0.006, -0.036, 0.04], [0.5, 0, 0], [1, 1.9, 1])), 0.7);
  if (S.gloves) { hk.list.forEach(it => it.m = mat(S.gloves, 0.85)); }
  const Hand = hk.build('Hand_' + side);
  const Wrist = group('Wrist_' + side, Hand);
  const Elbow = group('Elbow_' + side, ElbowBall, Sleeve_Fore, Wrist);
  return group('Shoulder_' + side, Sleeve_Top, Elbow);
}

/* ---------------- legs ---------------- */
function buildLeg(s, S, P) {
  const side = s > 0 ? 'L' : 'R';
  const x = S.female ? 0.072 : 0.078;
  const F = S.female;
  const th = new Kit();
  const legCol = P.skirt ? S.skin : P.color;
  th.add(Cyl(F ? 0.072 : 0.082, F ? 0.06 : 0.066, 0.38, 14), legCol, T([s * x, 0.65, 0]), P.rough || 0.85);
  const Thigh = th.build('Thigh_' + side);
  const kn = new Kit();
  kn.add(Sph(F ? 0.06 : 0.066, 14, 10), legCol, T([s * x, 0.46, 0]), P.rough || 0.85);
  kn.add(Cyl(F ? 0.058 : 0.064, F ? 0.046 : 0.054, 0.36, 14), legCol, T([s * x, 0.28, 0]), P.rough || 0.85);
  if (P.cuff) kn.add(Cyl(0.058, 0.058, 0.03, 14), P.cuff, T([s * x, 0.115, 0]), 0.85);
  const Shin = kn.build('Shin_' + side);
  const sh = new Kit();
  const shoe = S.shoes || { color: '#2b2b2b', sole: '#efefef' };
  sh.add(Sph(0.066, 16, 10), shoe.color, T([s * x, 0.056, 0.04], [0, 0, 0], [0.92, 0.72, 1.8]), shoe.rough || 0.6);
  sh.add(Cyl(0.06, 0.062, 0.024, 18), shoe.sole, T([s * x, 0.012, 0.04], [0, 0, 0], [0.98, 1, 2.0]), 0.8);
  if (shoe.lace) sh.add(Box(0.042, 0.006, 0.055), shoe.lace, T([s * x, 0.1, 0.07], [-0.4, 0, 0]), 0.8);
  if (shoe.boot) sh.add(Cyl(0.062, 0.066, 0.1, 14), shoe.color, T([s * x, 0.11, 0.0]), shoe.rough || 0.6);
  const Shoe = sh.build('Shoe_' + side);
  return group('Hip_' + side, Thigh, group('Knee_' + side, Shin, group('Ankle_' + side, Shoe)));
}

/* ---------------- eyes ---------------- */
function eyeGroup(name, s, eyeX, eyeY, E, S, skin) {
  const k = new Kit();
  const es = E.eye || 1;
  const FD = S.face || {};
  const sx = (FD.eyeW || S.eyeW || (S.female ? 0.028 : 0.026)) * es, sy = (FD.eyeH || S.eyeH || (S.female ? 0.034 : 0.031)) * es, sz = 0.018;
  const lidBase = FD.lid ?? 0.3, lidV = E.lid >= 0.9 ? E.lid : Math.min(0.85, Math.max(0, E.lid + (lidBase - 0.3) * (E.lid < 0.15 ? 0.4 : 1)));
  const botV = Math.max(E.bot, FD.bot || 0);
  const M = T([s * eyeX, eyeY, S._eyeZ], [0, s * 0.3, 0], [sx, sy, sz]);
  const dot = FD.eyeStyle === 'dot';
  k.add(Sph(1, 24, 18), dot ? '#1c130f' : '#f6f1ea', M, 0.35);
  let [gx, gy] = E.gaze; gx *= s > 0 ? 1 : 1; // same gaze direction for both eyes
  const ir = 0.6 * E.iris * (FD.iris || 1) * (dot ? 1.25 : 1);
  const iz = Math.sqrt(Math.max(0.05, 1 - gx * gx - gy * gy)) * 0.84;
  k.add(Sph(ir, 14, 10), S.iris || '#3a2414', mul(M, T([gx * 0.6, gy * 0.6, iz], [0, 0, 0], [1, 1, 0.42])), 0.3);
  k.add(Sph(ir * 0.55, 10, 8), '#0c0706', mul(M, T([gx * 0.6, gy * 0.6, iz + 0.12], [0, 0, 0], [1, 1, 0.35])), 0.2);
  const hl = mat('#ffffff', 0.2, { emissive: '#ffffff', ei: 0.9 });
  k.addMat(Sph(ir * 0.26, 8, 6), hl, mul(M, T([gx * 0.6 + ir * 0.4, gy * 0.6 + ir * 0.45, iz + 0.26])));
  k.addMat(Sph(ir * 0.12, 6, 5), hl, mul(M, T([gx * 0.6 - ir * 0.35, gy * 0.6 - ir * 0.38, iz + 0.24])));
  if (E.sparkle) k.addMat(Sph(ir * 0.16, 6, 5), hl, mul(M, T([gx * 0.6 + ir * 0.05, gy * 0.6 - ir * 0.45, iz + 0.26])));
  // upper lid + lash line
  const lidRot = (lidV - 0.5) * Math.PI;
  const lid = mul(M, T([0, 0, 0], [lidRot, 0, 0]));
  k.add(Sph(1.09, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), FD.lidColor || shade(skin, -0.04), lid, 0.6);
  const lash = S.lash || '#1a110d';
  k.add(Tor(1.09, FD.lash || (S.female ? 0.13 : 0.1), 6, 20, Math.PI), lash, mul(lid, T([0, 0, 0], [Math.PI / 2, 0, 0])), 0.6);
  if (S.female) k.add(Box(0.5, 0.12, 0.12), lash, mul(lid, T([s * 1.02, 0.02, 0.25], [0, 0, s * 0.5])), 0.6);
  if (botV > 0) {
    const bRot = (0.5 - botV) * Math.PI;
    k.add(Sph(1.08, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), skin, mul(M, T([0, 0, 0], [bRot, 0, 0])), 0.7);
  }
  return k.build(name);
}

/* ---------------- mouth ---------------- */
function mouthGroup(kind, S, y, z, lip, skin) {
  const k = new Kit();
  const FDm = S.face || {};
  const M = T([0, y, z], [-0.05, 0, 0], [FDm.mouthW || 1, 1, 1]);
  const dark = '#3a1411', teeth = '#fbf8f2', tongue = '#c2575a';
  const lineR = S.female ? 0.0042 : 0.0045;
  const lipCol = S.female ? (S.lipstick || lip) : lip;
  const addLine = (pts, r = lineR) => { k.add(Tube(pts.map(([a, b]) => [a, b, 0]), r, 24), lipCol, M, 0.6); for (const p of [pts[0], pts[pts.length - 1]]) k.add(Sph(r, 6, 5), lipCol, mul(M, T([p[0], p[1], 0])), 0.6); };
  const curve = (w, k2, asym = 0, n = 9, off = 0) => Array.from({ length: n }, (_, i) => { const x = -w + 2 * w * i / (n - 1); const u = x / w; return [x, k2 * u * u * 0.012 + asym * (u + 1) * 0.5 * 0.012 + off]; });
  const openShape = (w, h, topCurve = 0.0, flatTop = true) => {
    const N = 16, pts = [];
    for (let i = 0; i <= N; i++) { const a = Math.PI + Math.PI * i / N; pts.push([Math.cos(a) * w, Math.sin(a) * h]); } // bottom arc (left→right)
    for (let i = 1; i < N; i++) { const x = w - 2 * w * i / N; const u = x / w; pts.push([x, flatTop ? topCurve * (1 - u * u) * 0.006 + h * 0.18 : Math.sqrt(Math.max(0, 1 - u * u)) * h]); }
    return pts;
  };
  const addOpen = (pts, opts = {}) => {
    k.add(shapeGeo(pts), dark, M, 0.9);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const w = (Math.max(...xs) - Math.min(...xs)) / 2, top = Math.max(...ys), bot = Math.min(...ys);
    if (opts.tongue) k.add(Sph(1, 12, 6), tongue, mul(M, T([0, bot + (top - bot) * 0.28, 0.0012], [0, 0, 0], [w * 0.55, (top - bot) * 0.28, 0.001])), 0.7);
    if (opts.upper) k.add(shapeGeo([[-w * 0.72, top - 0.0005], [w * 0.72, top - 0.0005], [w * 0.62, top - (top - bot) * opts.upper], [-w * 0.62, top - (top - bot) * opts.upper]]), teeth, mul(M, T([0, 0, 0.0016])), 0.4);
    if (opts.lower) k.add(shapeGeo([[-w * 0.5, bot + 0.0008], [w * 0.5, bot + 0.0008], [w * 0.58, bot + (top - bot) * opts.lower], [-w * 0.58, bot + (top - bot) * opts.lower]]), teeth, mul(M, T([0, 0, 0.0016])), 0.4);
    // lip outline
    k.add(Tube(pts.concat([pts[0]]).map(([a, b]) => [a, b, 0.0008]), lineR * 0.85, 48, true), lipCol, M, 0.6);
    if (S.female) k.add(Sph(1, 12, 6), S.lipstick || lip, mul(M, T([0, bot - 0.0035, -0.001], [0, 0, 0], [w * 0.6, 0.0042, 0.004])), 0.5);
  };
  switch (kind) {
    case 'rest': addLine(curve(0.026, 0.28)); if (S.female) k.add(Sph(1, 16, 8), S.lipstick || lip, mul(M, T([0, -0.0034, -0.0016], [0, 0, 0], [0.0135, 0.0042, 0.004])), 0.5); break;
    case 'AI': addOpen(openShape(0.027, 0.024, 0.4), { upper: 0.28, tongue: true }); break;
    case 'E': addOpen(openShape(0.032, 0.013, 0.6), { upper: 0.38, lower: 0.3 }); break;
    case 'O': addOpen(openShape(0.016, 0.02, 0, false).map(([a, b]) => [a, b - 0.004]), { tongue: true }); break;
    case 'U': addOpen(openShape(0.01, 0.011, 0, false).map(([a, b]) => [a, b - 0.002])); k.add(Tor(0.0115, 0.0042, 6, 16), lipCol, mul(M, T([0, -0.002, 0.001], [0, 0, 0], [1, 1.05, 1])), 0.6); break;
    case 'MBP': addLine(curve(0.022, 0.05), lineR * 1.15); addLine(curve(0.018, 0.05, 0, 7, -0.0042), lineR * 0.8); break;
    case 'FV': addLine(curve(0.022, 0.1, 0, 9, -0.004)); k.add(shapeGeo([[-0.014, 0.003], [0.014, 0.003], [0.012, -0.002], [-0.012, -0.002]]), teeth, mul(M, T([0, 0, 0.002])), 0.4); break;
    case 'grimace': {
      const w = 0.03, h = 0.011, pts = [];
      const N = 18; for (let i = 0; i <= N; i++) { const a = Math.PI + Math.PI * i / N; pts.push([Math.cos(a) * w, Math.sin(a) * h * 0.6 - 0.003 * (1 - Math.abs(Math.cos(a)))]); }
      for (let i = 1; i < N; i++) { const x = w - 2 * w * i / N; const u = x / w; pts.push([x, h * 0.8 - 0.004 * u * u]); }
      k.add(shapeGeo(pts), teeth, M, 0.45);
      k.add(Tube(Array.from({ length: 9 }, (_, i) => { const x = -w * 0.85 + 1.7 * w * i / 8; return [x, 0.0005, 0.0009]; }), 0.0014, 12), '#8f7f78', M, 0.6);
      for (let i = -2; i <= 2; i++) k.add(Box(0.0012, h * 1.2, 0.001), '#b9aca5', mul(M, T([i * 0.009, 0.001, 0.0011])), 0.6);
      k.add(Tube(pts.concat([pts[0]]).map(([a, b]) => [a, b, 0.0009]), lineR * 0.85, 48, true), lipCol, M, 0.6);
      break;
    }
    case 'flat': addLine(curve(0.022, -0.06, -0.25).map(([a, b]) => [a + 0.006, b])); break;
    case 'pout': addLine(curve(0.016, -0.5)); k.add(Sph(1, 10, 6), shade(skin, -0.06), mul(M, T([0, -0.008, 0.0], [0, 0, 0], [0.011, 0.005, 0.005])), 0.7); break;
    case 'O_big': addOpen(openShape(0.018, 0.026, 0, false).map(([a, b]) => [a, b - 0.006]), { tongue: true, upper: 0.12 }); break;
    case 'wavy': addLine(Array.from({ length: 11 }, (_, i) => { const x = -0.022 + 0.044 * i / 10; return [x, 0.0035 * Math.sin(i / 10 * Math.PI * 2) + x * 0.12]; })); break;
    case 'smile_big': addLine(curve(0.03, 0.75)); for (const s of [1, -1]) k.add(Sph(0.0035, 6, 5), lipCol, mul(M, T([s * 0.032, 0.0105, 0])), 0.6); break;
    case 'smirk': addLine(Array.from({ length: 9 }, (_, i) => { const x = -0.022 + 0.046 * i / 8; const u = (x + 0.022) / 0.046; return [x, 0.011 * Math.pow(u, 2.6) - 0.001]; })); k.add(Sph(0.004, 6, 5), lipCol, mul(M, T([0.026, 0.012, 0])), 0.6); break;
    default: addLine(curve(0.026, 0.28));
  }
  // follow the face curve
  const g = k.build('Mouth');
  g.traverse(o => { if (o.isMesh) bendZ(o.geometry, 3.6); });
  return g;
}

/* ---------------- hair ---------------- */
function hairStyle(k, S, R, hc, HS) {
  const h = S.hair, st = S.hairStyle || 'short';
  const r = rng(S.seed || 7);
  const hatted = !!S.hat;
  const cap = (scale = 1.065, tilt = -0.5, th = 1.5, dy = 0.006, dz = -0.006, col = h) =>
    k.add(Sph(R * (hatted ? Math.min(scale, 1.035) : scale), 32, 16, 0, Math.PI * 2, 0, th), col, T([hc[0], hc[1] + dy, hc[2] + dz], [tilt, 0, 0], HS), 0.9);
  const onHead = (dir, rr, scl = [1, 1, 1], col = h, rot = null, detail = 0, out = 1.03) => {
    if (hatted && dir[1] > -0.2) return;
    const d = new Vector3(...dir).normalize();
    const p = [hc[0] + d.x * R * out * HS[0], hc[1] + d.y * R * out * HS[1], hc[2] + d.z * R * out * HS[2]];
    k.add(Ico(rr, Math.max(detail, rr > 0.03 ? 2 : 1)), col, T(p, rot || [r() * 3, r() * 3, r() * 3], scl), 0.9);
  };
  const sideburns = () => { for (const s of [1, -1]) k.add(Sph(1, 8, 6), h, T([s * R * 0.92, hc[1] - 0.012, 0.022], [0, s * 0.4, 0], [0.01, 0.03, 0.022]), 0.9); };
  switch (st) {
    case 'short':
      cap(1.06, -0.5, 1.45); sideburns();
      for (let i = 0; i < 10; i++) { const a = r() * Math.PI * 2, e = 0.55 + r() * 0.4; onHead([Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e) - 0.15], 0.035, [1.4, 0.7, 1.2]); }
      break;
    case 'quiff':
      cap(1.06, -0.52, 1.45); sideburns();
      for (let i = 0; i < 6; i++) { const x = -0.6 + 1.2 * i / 5; onHead([x, 0.85, 0.55 - Math.abs(x) * 0.3], 0.048, [1.2, 1.0, 1.3], h, [-0.6, 0, x * 0.3], 0, 1.07); }
      for (let i = 0; i < 4; i++) onHead([-0.5 + i * 0.33, 1, 0.15], 0.045, [1.3, 0.8, 1.4], h, null, 0, 1.06);
      if (S.hair2) for (let i = 0; i < 5; i++) { const x = -0.5 + i * 0.25; onHead([x, 0.95, 0.62], 0.03, [1, 0.8, 1], S.hair2, [-0.7, 0, 0], 0, 1.16); }
      break;
    case 'undercut':
      cap(1.035, -0.5, 1.6, 0.0, -0.004, S.hairSide || shade(h, 0.05));
      for (let i = 0; i < 7; i++) { const x = -0.55 + 1.1 * i / 6; onHead([x, 0.9, 0.5 - Math.abs(x) * 0.2], 0.052, [1.1, 1.15, 1.4], h, [-0.75, 0, x * 0.4], 0, 1.1); }
      for (let i = 0; i < 6; i++) onHead([-0.5 + i * 0.2, 0.95, -0.1 + (i % 2) * 0.12], 0.05, [1.2, 0.85, 1.6], h, [-0.4, 0, 0], 0, 1.08);
      if (S.hair2) for (let i = 0; i < 5; i++) { const x = -0.45 + i * 0.22; onHead([x, 0.85, 0.72], 0.028, [1, 1, 1], S.hair2, [-0.9, 0, 0], 0, 1.2); }
      break;
    case 'curly':
      cap(1.05, -0.5, 1.5);
      for (let i = 0; i < 70; i++) { const a = r() * Math.PI * 2, e = 0.1 + r() * 1.35; const d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; if (d[2] > 0.25 && d[1] < 0.55) continue; if (d[1] < 0.15 && d[2] > -0.2) continue; onHead(d, 0.026 + r() * 0.01, [1, 1, 1], i % 4 ? h : shade(h, 0.04), null, 1, 1.07); }
      for (let i = 0; i < 9; i++) { const x = -0.55 + 1.1 * i / 8; onHead([x, 0.7, 0.62], 0.026, [1, 1, 1], h, null, 1, 1.09); }
      break;
    case 'sidepart':
      cap(1.065, -0.48, 1.45); sideburns();
      onHead([0.35, 0.92, 0.35], 0.07, [1.6, 0.5, 1.3], h, [-0.2, 0.3, -0.35], 1, 1.0);
      onHead([-0.25, 0.95, 0.4], 0.06, [1.5, 0.45, 1.2], h, [-0.25, -0.2, 0.2], 1, 1.0);
      k.add(Box(0.003, 0.004, 0.08), shade(h, -0.15), T([R * 0.42, hc[1] + R * 1.0, 0.0], [0, 0, -0.4]), 0.9);
      break;
    case 'slick':
      cap(1.06, -0.45, 1.45); sideburns();
      for (let i = 0; i < 5; i++) onHead([-0.4 + i * 0.2, 0.92, 0.3 - i * 0.02], 0.06, [1.2, 0.45, 1.8], h, [-0.5, 0, 0], 1, 1.0);
      break;
    case 'swept':
      cap(1.065, -0.5, 1.48); sideburns();
      for (let i = 0; i < 6; i++) onHead([0.5 - i * 0.18, 0.85, 0.45], 0.05, [1.6, 0.6, 1.1], h, [-0.4, 0, -0.5], 1, 1.03);
      break;
    case 'horseshoe':
      k.add(Sph(R * 1.05, 22, 8, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, 1.05, 0.85), h, T([hc[0], hc[1] + 0.005, hc[2] - 0.004], [-0.15, 0, 0], HS), 0.9);
      for (const s of [1, -1]) k.add(Sph(1, 8, 6), h, T([s * R * 0.94, hc[1] - 0.008, 0.02], [0, s * 0.4, 0], [0.012, 0.03, 0.022]), 0.9);
      for (let i = 0; i < 3; i++) onHead([-0.3 + i * 0.3, 1, 0.1], 0.012, [1, 0.5, 2], h, [0, 0, 0], 0, 1.01);
      break;
    case 'buzz':
      cap(1.03, -0.5, 1.5, 0.004, -0.004);
      break;
    case 'none': break;
    // ---- female styles ----
    case 'bob': {
      cap(1.07, -0.38, 1.5);
      k.add(Sph(R * 1.12, 32, 14, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, 0.75, 1.3), h, T([hc[0], hc[1] - 0.004, hc[2] - 0.004], [0, 0, 0], [1.06, 1.1, 1.06]), 0.9, { double: true });
      for (let i = 0; i < 7; i++) { const x = -0.55 + 1.1 * i / 6; onHead([x, 0.62, 0.78], 0.034, [1.3, 0.7, 0.8], h, [0.25, 0, x * 0.3], 1, 1.06); }
      break;
    }
    case 'long': {
      cap(1.07, -0.5, 1.5);
      k.add(Sph(1, 22, 14), h, T([0, hc[1] - 0.12, -R * 0.52], [0.12, 0, 0], [R * 1.08, 0.22, R * 0.55]), 0.9);
      for (const s of [1, -1]) k.add(Sph(1, 14, 10), h, T([s * R * 0.9, hc[1] - 0.07, -0.015], [0, 0, s * 0.08], [0.04, 0.15, 0.075]), 0.9);
      k.add(Box(0.003, 0.004, 0.11), shade(h, -0.12), T([S.part || 0, hc[1] + R * 1.08, 0.0], [0.4, 0, 0]), 0.9);
      break;
    }
    case 'ponytail': case 'highpony': {
      cap(1.06, -0.5, 1.55);
      const hi = st === 'highpony';
      const base = hi ? [0, hc[1] + 0.085, -R * 0.82] : [0, hc[1] + 0.02, -R * 1.02];
      k.add(Tor(0.024, 0.008, 6, 14), S.tie || shade(h, 0.15), T(base, [hi ? -0.9 : 0.2, 0, 0]), 0.5);
      const N = 7;
      for (let i = 0; i < N; i++) { const t = i / (N - 1); const p = [Math.sin(t * 3) * 0.006, base[1] - 0.02 - t * (hi ? 0.24 : 0.2) + (hi ? 0.03 * Math.sin(t * 2.5) : 0), base[2] - 0.03 - Math.sin(t * Math.PI) * (hi ? 0.06 : 0.035)]; k.add(Sph(1, 12, 10), h, T(p, [0, 0, 0], [0.034 * (1 - t * 0.55), 0.05, 0.03 * (1 - t * 0.5)]), 0.9); }
      k.add(Box(0.003, 0.004, 0.11), shade(h, -0.12), T([0, hc[1] + R * 1.07, 0.02], [0.4, 0, 0]), 0.9);
      break;
    }
    case 'bun': case 'lowbun': {
      cap(1.06, -0.5, 1.55);
      const low = st === 'lowbun';
      const bp = low ? [0, hc[1] - 0.045, -R * 1.04] : [0, hc[1] + 0.07, -R * 0.86];
      k.add(Sph(low ? 0.048 : 0.055, 16, 12), h, T(bp, [0, 0, 0], [1.1, 1, 0.9]), 0.9);
      k.add(Tor(low ? 0.04 : 0.046, 0.007, 6, 16), shade(h, 0.08), T([bp[0], bp[1], bp[2] + 0.02], [0.2, 0, 0], [1, 1, 1]), 0.9);
      if (S.gajra) for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; k.add(Sph(0.009, 6, 5), '#fbfbf2', T([bp[0] + Math.cos(a) * 0.055, bp[1] + Math.sin(a) * 0.05, bp[2] - 0.005]), 0.6); }
      k.add(Box(0.003, 0.004, 0.11), shade(h, -0.12), T([0, hc[1] + R * 1.07, 0.02], [0.4, 0, 0]), 0.9);
      break;
    }
    case 'braid': {
      cap(1.06, -0.52, 1.55);
      for (let i = 0; i < 10; i++) { const t = i / 9; k.add(Sph(1, 12, 8), h, T([(i % 2 ? 1 : -1) * 0.007, hc[1] - 0.06 - t * 0.27, -R * 1.0 - 0.01 + t * 0.02], [0, 0, (i % 2 ? 1 : -1) * 0.5], [0.028 * (1 - t * 0.35), 0.026, 0.024]), 0.9); }
      k.add(Tor(0.012, 0.005, 6, 12), S.tie || '#c0392b', T([0, hc[1] - 0.345, -R * 0.99], [Math.PI / 2, 0, 0]), 0.6);
      k.add(Box(0.003, 0.004, 0.11), shade(h, -0.12), T([0, hc[1] + R * 1.07, 0.02], [0.4, 0, 0]), 0.9);
      break;
    }
  }
  if (S.female && st !== 'none') {
    // soft framing so the hair does not read as a helmet: middle-part swoops + temple locks
    const fr = S.fringe || (st === 'bob' ? 'none' : 'part');
    if (fr === 'part') for (const s of [1, -1]) k.add(Sph(1, 16, 10), h, T([s * 0.05, hc[1] + 0.094, R * 0.66], [0.55, s * 0.35, s * -0.42], [0.072, 0.026, 0.05]), 0.9);
    if (fr === 'straight') for (let i = 0; i < 7; i++) { const x = -0.06 + i * 0.02; k.add(Sph(1, 12, 8), h, T([x, hc[1] + 0.066, R * HS[2] * 0.86 - Math.abs(x) * 0.25], [0.35, x * 2, 0], [0.016, 0.034, 0.018]), 0.9); }
    if (fr === 'side') { k.add(Sph(1, 18, 12), h, T([0.025, hc[1] + 0.078, R * HS[2] * 0.74], [0.5, 0.15, 0.55], [0.095, 0.03, 0.052]), 0.9); k.add(Sph(1, 14, 10), h, T([0.075, hc[1] + 0.045, R * HS[2] * 0.6], [0.3, 0.6, 0.2], [0.03, 0.05, 0.03]), 0.9); }
    if (fr === 'curtain') for (const s of [1, -1]) { k.add(Sph(1, 16, 10), h, T([s * 0.045, hc[1] + 0.07, R * HS[2] * 0.78], [0.5, s * 0.4, s * -0.7], [0.06, 0.022, 0.045]), 0.9); k.add(Sph(1, 14, 10), h, T([s * 0.08, hc[1] + 0.035, R * HS[2] * 0.62], [0.2, s * 0.6, s * -0.25], [0.022, 0.05, 0.03]), 0.9); }
    for (const s of [1, -1]) k.add(Sph(1, 14, 10), h, T([s * R * HS[0] * 0.92, hc[1] + 0.005, 0.035], [0.15, s * 0.45, s * 0.12], [0.018, 0.058, 0.04]), 0.9);
  }
  if (S.headband) k.add(Tor(R * 1.1, 0.008, 6, 24, Math.PI), S.headband, T([0, hc[1] + 0.012, 0.018], [-0.35, 0, 0], [1, HS[1], 1]), 0.6);
  if (S.hairExtra) S.hairExtra(k, { R, hc, HS, onHead, cap, r });
}

function beardStyle(k, S, R, hc) {
  const b = S.beard; const col = b.color || S.hair;
  const hg = S._headGeo, surfAt = S._surfAt, mY = S._mouthY, mw = (S.face || {}).mouthW || 1;
  if (b.type === 'full' || b.type === 'trim') {
    // shell: the sculpted head pushed out along its normals, kept only on jaw/chin/cheeks, with a mouth opening
    const th = b.type === 'full' ? 0.014 : 0.008;
    const P = hg.attributes.position, Nn = hg.attributes.normal, idx = hg.index;
    const pos = new Float32Array(P.count * 3), keep = new Uint8Array(P.count);
    const d = new Vector3();
    const sm = (a, bb, x) => { const t = Math.min(1, Math.max(0, (x - a) / (bb - a))); return t * t * (3 - 2 * t); };
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      d.set(x - hc[0], y - hc[1], z - hc[2]).normalize();
      const lim = -0.2 + Math.max(0, Math.abs(d.x) - 0.6) * 0.9;       // beard line rises toward the sideburns
      let w = sm(lim + 0.06, lim - 0.06, d.y) * sm(-0.6, -0.4, d.z);
      const mx = Math.abs(x) / (0.032 * mw), my = (y - (mY - 0.002)) / 0.016;
      if (z > 0) w *= sm(0.75, 1.15, Math.sqrt(mx * mx + my * my));    // soft mouth opening
      keep[i] = (d.z > -0.65 && d.y < 0.25) ? 1 : 0;
      const extra = (b.type === 'full' ? th * (1 + 0.8 * Math.max(0, -d.y - 0.5)) : th) * w - 0.003 * (1 - w);
      pos[i * 3] = x + Nn.getX(i) * extra; pos[i * 3 + 1] = y + Nn.getY(i) * extra; pos[i * 3 + 2] = z + Nn.getZ(i) * extra;
    }
    const ind = [];
    for (let t = 0; t < idx.count; t += 3) { const a = idx.getX(t), bb = idx.getX(t + 1), c = idx.getX(t + 2); if (keep[a] && keep[bb] && keep[c]) ind.push(a, bb, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(ind); g.computeVertexNormals();
    k.add(g, col, null, 0.95);
  }
  if (b.type === 'goatee' || b.goatee) { const y = hc[1] - 0.118; k.add(Sph(1, 16, 10), col, T([0, y, surfAt(0, y) - 0.004], [0.3, 0, 0], [0.022, 0.024, 0.018]), 0.95); }
  const mo = b.moustache;
  if (mo) {
    const y = mY + 0.017;
    const w = mo === 'thick' ? 1.25 : mo === 'thin' ? 0.8 : 1;
    for (const s of [1, -1]) { const x = s * 0.017 * w; k.add(Sph(1, 16, 10), col, T([x, y - (mo === 'thick' ? 0.002 : 0), surfAt(x, y) + 0.002], [0, s * 0.35, s * (mo === 'thick' ? -0.28 : -0.18)], [0.022 * w, mo === 'thick' ? 0.009 : 0.006, 0.01]), 0.95); }
  }
}

function glasses(k, S, eyeX, eyeY) {
  const g = S.glasses; const col = g.color || '#1b1b1b';
  for (const s of [1, -1]) {
    const sc = g.shape === 'rect' ? [1.18, 0.82, 1] : g.shape === 'cat' ? [1.2, 0.85, 1] : [1, 1, 1];
    k.add(Tor(0.035, g.thick || 0.0042, 8, 28), col, T([s * (eyeX + 0.002), eyeY - 0.002, S._eyeZ + 0.03], [0, s * 0.2, 0], sc), 0.35, { metal: g.metal || 0 });
    k.add(seg3([s * (eyeX + 0.04), eyeY + 0.004, S._eyeZ + 0.024], [s * 0.124, eyeY + 0.004, 0.02], 0.003), col, null, 0.35);
  }
  k.add(seg3([-0.011, eyeY + 0.006, S._eyeZ + 0.036], [0.011, eyeY + 0.006, S._eyeZ + 0.036], 0.003), col, null, 0.35);
}

function hats(k, S, R, hc) {
  const H = S.hat;
  if (H.type === 'hardhat') {
    k.add(Sph(R * 1.16, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), H.color, T([0, hc[1] + 0.022, -0.004], [-0.08, 0, 0], [1, 0.95, 1.1]), 0.35);
    k.add(Cyl(R * 1.22, R * 1.24, 0.012, 26), H.color, T([0, hc[1] + 0.02, 0.006], [-0.08, 0, 0], [1, 1, 1.18]), 0.35);
    k.add(Box(0.022, 0.03, R * 2.1), shade(H.color, -0.06), T([0, hc[1] + R * 1.1, -0.004], [-0.08, 0, 0]), 0.35);
    k.add(Box(0.07, 0.012, 0.03), shade(H.color, -0.1), T([0, hc[1] + 0.026, R * 1.32], [-0.08, 0, 0]), 0.4);
  }
  if (H.type === 'toque') {
    k.add(Cyl(R * 1.07, R * 1.05, 0.06, 22), '#ffffff', T([0, hc[1] + 0.09, -0.006], [-0.12, 0, 0], [1, 1, 1.03]), 0.85);
    const r = rng(11);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; k.add(Sph(0.06, 12, 10), '#fafafa', T([Math.cos(a) * 0.065, hc[1] + 0.17 + r() * 0.015, Math.sin(a) * 0.065 - 0.015], [0, 0, 0], [1, 1.1, 1]), 0.9); }
    k.add(Sph(0.075, 14, 10), '#ffffff', T([0, hc[1] + 0.19, -0.015], [0, 0, 0], [1, 0.9, 1]), 0.9);
    k.add(Cyl(R * 1.0, R * 1.05, 0.08, 22), '#ffffff', T([0, hc[1] + 0.14, -0.012], [-0.12, 0, 0]), 0.9);
  }
  if (H.type === 'cap') {
    const back = H.backward ? -1 : 1;
    k.add(Sph(R * 1.09, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), H.color, T([0, hc[1] + 0.03, -0.002], [-0.12 * back, 0, 0], [1, 0.82, 1.04]), 0.85);
    k.add(Cyl(0.08, 0.08, 0.008, 18, false, -Math.PI / 2, Math.PI), H.brim || H.color, T([0, hc[1] + 0.03, back * R * 0.98], [back * 0.12, 0, 0], [1, 1, 1.05]), 0.85);
    k.add(Sph(0.012, 8, 6), H.brim || H.color, T([0, hc[1] + R * 0.85 + 0.03, 0]), 0.85);
    if (H.backward) k.add(Box(0.04, 0.012, 0.004), '#ddd', T([0, hc[1] + 0.03, -R * 1.05]), 0.6);
  }
  if (H.type === 'beanie') {
    k.add(Sph(R * 1.12, 22, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), H.color, T([0, hc[1] + 0.02, -0.01], [-0.32, 0, 0], [1, 1.05, 1.03]), 0.95);
    k.add(Tor(R * 1.07, 0.022, 6, 26), shade(H.color, -0.08), T([0, hc[1] + 0.03, -0.022], [Math.PI / 2 - 0.32, 0, 0], [1, 1.03, 1]), 0.95);
    if (H.pom) k.add(Ico(0.035, 1), H.pom, T([0, hc[1] + R * 1.18, -0.05]), 0.95);
  }
}

function mixHex(a, b, t) { const A = new THREE.Color(a), B = new THREE.Color(b); return '#' + A.lerp(B, t).getHexString(); }
