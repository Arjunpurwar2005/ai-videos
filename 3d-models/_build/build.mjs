// node build.mjs [male|female] [id-filter]
// Writes ../<set>/<id>/<Prefix>_<variant>.glb for every variant.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// GLTFExporter needs FileReader in Node
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
const THREE = await import('three');
const { buildCharacter, VARIANTS } = await import('./character.mjs');

const here = path.dirname(fileURLToPath(import.meta.url));
const set = process.argv[2] || 'male';
const filter = process.argv[3] || '';
const { MALES } = await import('./males.mjs');
let FEMALES = [];
try { ({ FEMALES } = await import('./females.mjs')); } catch {}
const list = (set === 'female' ? FEMALES : MALES).filter(c => !filter || c.id.includes(filter));

const exporter = new GLTFExporter();
for (const C of list) {
  const dir = path.join(here, '..', set, C.id);
  fs.mkdirSync(dir, { recursive: true });
  let total = 0;
  for (const v of VARIANTS) {
    let root = buildCharacter(C, v);
    if (v !== 'mouth_rest' && v !== 'Apose_neutral') {
      const face = root.getObjectByName('Face');
      const keep = new THREE.Group(); keep.name = C.prefix; keep.add(face); root = keep;
    }
    const buf = await exporter.parseAsync(root, { binary: true });
    const file = path.join(dir, `${C.prefix}_${v}.glb`);
    fs.writeFileSync(file, Buffer.from(buf));
    total += buf.byteLength;
  }
  console.log(`${C.id}: ${VARIANTS.length} files, ${(total / 1e6).toFixed(1)} MB`);
}
