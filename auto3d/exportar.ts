// Deja el carro listo para Órbita Lite (lite/assets/carro.bin): piezas juntas, sombras y reflejos ya calculados.
// Uso: npm run nativo. El formato lo lee lite/src/.../Carro3D.java; si cambia aquí, cambia allá.
import './src/compat.ts';
import * as T from 'three';
import { gzipSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { crearCarro } from './src/modelo.ts';

const LUCES = ['baja', 'alta', 'dia', 'posicion', 'niebla', 'giroIzq', 'giroDer', 'cola', 'freno', 'reversa', 'tercera'];
const NODOS = ['raiz', 'puerta_di', 'puerta_dd', 'puerta_ti', 'puerta_td', 'maletera', 'rueda'];
const ESCALA = 32767 / 3; // metros → enteros de 16 bits
const m = crearCarro(); m.raiz.updateMatrixWorld(true);
const luzDe = new Map<unknown, string>(Object.entries(m.luces).map(([k, v]) => [v, k]));

// ---------- triángulos sueltos: posición y normal en coordenadas del carro ----------
type Tri = { p: number[]; n: number[]; mat: number; nodo: number };
const mats: { clave: string; A: number[]; B: number[]; E: number[]; vidrio: boolean }[] = [], tris: Tri[] = [], forros: Tri[] = [], sombra: number[] = [];
function material(x: any): number {
  const luz = luzDe.get(x) ?? '', dos = x.side === T.DoubleSide, basico = x.type === 'MeshBasicMaterial';
  const clave = [x.color.getHexString(), x.metalness, x.roughness, x.opacity, x.side, luz, x === m.pintura].join();
  let i = mats.findIndex(q => q.clave === clave); if (i >= 0) return i;
  const pintura = x === m.pintura, c = pintura ? new T.Color('#3f4448') : x.color, e = x.emissive ?? new T.Color(0);
  i = mats.push({ clave, vidrio: !!x.transparent, A: [c.r, c.g, c.b, pintura ? 0.35 : basico ? 0 : x.metalness],
    B: [basico ? 1 : x.roughness, x.clearcoat ? 1 : 0, x.transparent ? x.opacity : 1, pintura ? 1 : dos ? 2 : 0],
    E: luz ? [e.r * x.userData.brillo, e.g * x.userData.brillo, e.b * x.userData.brillo, LUCES.indexOf(luz)] : [e.r * (x.emissiveIntensity ?? 0), e.g * (x.emissiveIntensity ?? 0), e.b * (x.emissiveIntensity ?? 0), -1] }) - 1;
  return i;
}
const v = new T.Vector3(), w = new T.Vector3();
m.raiz.traverse((o: any) => {
  if (!o.isMesh) return;
  let g = o.parent; while (g && !/^(puerta_|maletera|rueda_)/.test(g.name) && g !== m.raiz) g = g.parent;
  const nombre: string = g?.name ?? 'raiz', rueda = nombre.startsWith('rueda_'), nodo = rueda ? 6 : Math.max(0, NODOS.indexOf(nombre));
  const geo = o.geometry as T.BufferGeometry, pos = geo.attributes.position!, nor = geo.attributes.normal!, idx = geo.index, total = idx ? idx.count : pos.count;
  const M = o.matrixWorld as T.Matrix4, N = new T.Matrix3().getNormalMatrix(M), espejo = M.determinant() < 0;
  const grupos = Array.isArray(o.material) ? geo.groups : [{ start: 0, count: total, materialIndex: 0 }];
  for (const gr of grupos) {
    const x = Array.isArray(o.material) ? o.material[gr.materialIndex!] : o.material, atras = x.side === T.BackSide, mat = material(x);
    for (let i = gr.start; i < Math.min(total, gr.start + gr.count); i += 3) {
      const t: Tri = { p: [], n: [], mat, nodo };
      for (const k of espejo !== atras ? [0, 2, 1] : [0, 1, 2]) {
        const j = idx ? idx.getX(i + k) : i + k;
        v.fromBufferAttribute(pos, j).applyMatrix4(M); w.fromBufferAttribute(nor, j).applyMatrix3(N).normalize(); if (atras) w.negate();
        t.p.push(v.x, v.y, v.z); t.n.push(w.x, w.y, w.z);
      }
      if (!x.transparent) sombra.push(...t.p);
      if (rueda && nombre !== 'rueda_dd') continue; // las cuatro ruedas son la misma
      if (x.flatShading) { const a = new T.Vector3(...t.p.slice(0, 3) as [number, number, number]), b = new T.Vector3(...t.p.slice(3, 6) as [number, number, number]).sub(a), c = new T.Vector3(...t.p.slice(6, 9) as [number, number, number]).sub(a); b.cross(c).normalize(); t.n = [b.x, b.y, b.z, b.x, b.y, b.z, b.x, b.y, b.z]; }
      (atras ? forros : tris).push(t);
    }
  }
});
// El forro repite por dentro la misma chapa: eso lo resuelve el dibujo (cara de atrás oscura). Solo queda el que no tiene chapa delante
const centro = (t: Tri) => t.nodo + ',' + [0, 1, 2].map(k => Math.round((t.p[k]! + t.p[k + 3]! + t.p[k + 6]!) * 3000)).join();
const vistos = new Set(tris.map(centro)); let solos = 0; for (const f of forros) if (!vistos.has(centro(f))) { tris.push(f); solos++; }

// ---------- vértices compartidos ----------
const eje = m.ruedas.find(r => r.parent!.name === 'rueda_dd')!.getWorldPosition(new T.Vector3());
const verts: number[][] = [], donde = new Map<string, number>(), listas: number[][] = Array.from({ length: NODOS.length * 2 }, () => []);
for (const t of tris) {
  const ids = [0, 1, 2].map(k => {
    const P = t.p.slice(k * 3, k * 3 + 3), n = t.n.slice(k * 3, k * 3 + 3), q = P.map(x => Math.round(x * ESCALA)), r = n.map(x => Math.round(x * 2000)), c = [...q, ...r, t.mat, t.nodo].join();
    let i = donde.get(c); if (i === undefined) { i = verts.push([...P, ...n, t.mat, t.nodo]) - 1; donde.set(c, i); } return i;
  });
  if (ids[0] !== ids[1] && ids[1] !== ids[2] && ids[0] !== ids[2]) listas[t.nodo * 2 + (mats[t.mat]!.vidrio ? 1 : 0)]!.push(...ids);
}

// ---------- sombra propia: cuánto cielo ve cada punto, mirando el carro desde 96 direcciones ----------
const L = 640, R = 2.75, prof = new Float32Array(L * L), C = [0, 0.8, 0], suma = new Float32Array(verts.length), peso = new Float32Array(verts.length);
const SW = 256, SH = 160, AX = 8, AZ = 5, piso = new Float32Array(SW * SH), pisoPeso = { n: 0 }, sol = new Float32Array(SW * SH);
function mirar(d: number[], cada: (ve: (x: number, y: number, z: number, margen: number) => boolean) => void) {
  const a = Math.abs(d[1]!) > 0.9 ? [1, 0, 0] : [0, 1, 0], cruz = (p: number[], q: number[]) => [p[1]! * q[2]! - p[2]! * q[1]!, p[2]! * q[0]! - p[0]! * q[2]!, p[0]! * q[1]! - p[1]! * q[0]!];
  let u = cruz(a, d); const lu = Math.hypot(...u); u = u.map(x => x / lu); const s = cruz(d, u), k = L / (2 * R);
  const pr = (x: number, y: number, z: number, e: number[]) => (x - C[0]!) * e[0]! + (y - C[1]!) * e[1]! + (z - C[2]!) * e[2]!;
  prof.fill(-1e9);
  for (let i = 0; i < sombra.length; i += 9) {
    const X = [0, 0, 0], Y = [0, 0, 0], Z = [0, 0, 0];
    for (let j = 0; j < 3; j++) { const x = sombra[i + j * 3]!, y = sombra[i + j * 3 + 1]!, z = sombra[i + j * 3 + 2]!; X[j] = (pr(x, y, z, u) + R) * k; Y[j] = (pr(x, y, z, s) + R) * k; Z[j] = pr(x, y, z, d); }
    const [x0, x1, x2] = X as [number, number, number], [y0, y1, y2] = Y as [number, number, number], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(ar) < 1e-6) continue;
    for (let y = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5)); y <= Math.min(L - 1, Math.max(y0, y1, y2) + 0.5); y++) for (let x = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5)); x <= Math.min(L - 1, Math.max(x0, x1, x2) + 0.5); x++) {
      const b = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / ar, c = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / ar; if (b < -0.01 || c < -0.01 || b + c > 1.01) continue;
      const z = Z[0]! + b * (Z[1]! - Z[0]!) + c * (Z[2]! - Z[0]!); if (z > prof[y * L + x]!) prof[y * L + x] = z;
    }
  }
  cada((x, y, z, margen) => { const px = Math.round((pr(x, y, z, u) + R) * k), py = Math.round((pr(x, y, z, s) + R) * k); return px < 0 || py < 0 || px >= L || py >= L || prof[py * L + px]! <= pr(x, y, z, d) + margen; });
}
const DIRS = 96;
for (let i = 0; i < DIRS; i++) {
  const y = 1 - (2 * i + 1) / DIRS, r = Math.sqrt(1 - y * y), f = i * 2.399963, d = [Math.cos(f) * r, y, Math.sin(f) * r];
  mirar(d, ve => {
    verts.forEach((q, j) => { const c = q[3]! * d[0]! + q[4]! * d[1]! + q[5]! * d[2]!; if (c <= 0.02) return; peso[j]! += c; if (ve(q[0]! + q[3]! * 0.012, q[1]! + q[4]! * 0.012, q[2]! + q[5]! * 0.012, 0.016)) suma[j]! += c; });
    if (y > 0) { pisoPeso.n += y; for (let b = 0; b < SH; b++) for (let a = 0; a < SW; a++) if (ve(((a + 0.5) / SW - 0.5) * AX, 0.001, ((b + 0.5) / SH - 0.5) * AZ, 0.01)) piso[b * SW + a]! += y; }
  });
}
const SOLES = 12; // el sol del estudio, un poco ancho para que el borde salga suave
for (let i = 0; i < SOLES; i++) { const f = i * 2.4, q = 0.05 * Math.sqrt(i / SOLES), d = new T.Vector3(2.4 / 8.6 + Math.cos(f) * q, 7.5 / 8.6, 3.4 / 8.6 + Math.sin(f) * q).normalize().toArray(); mirar(d, ve => { for (let b = 0; b < SH; b++) for (let a = 0; a < SW; a++) if (ve(((a + 0.5) / SW - 0.5) * AX, 0.001, ((b + 0.5) / SH - 0.5) * AZ, 0.01)) sol[b * SW + a]! += 1 / SOLES; }); }

// ---------- reflejos del estudio: un cubo, más borroso en cada nivel ----------
type Panel = { w: number; h: number; en: T.Vector3; c: number[]; r: T.Vector3; u: T.Vector3; n: T.Vector3 };
const panel = (pw: number, h: number, en: [number, number, number], f: number, color = 0xffffff): Panel => { const o = new T.Object3D(); o.position.set(...en); o.lookAt(0, 0.6, 0); o.updateMatrix(); const q = [0, 1, 2].map(i => new T.Vector3().setFromMatrixColumn(o.matrix, i)), c = new T.Color(color); return { w: pw / 2, h: h / 2, en: o.position, c: [c.r * f, c.g * f, c.b * f], r: q[0]!, u: q[1]!, n: q[2]! }; };
const PANELES = [panel(9, 2.6, [0, 7, 0.001], 3.6), panel(12, 1.1, [0, 4.4, 7], 6.5, 0xf4f8ff), panel(12, 1.1, [0, 4.4, -7], 6.5, 0xf4f8ff), panel(5, 2.2, [9, 3.4, 2.4], 4.5), panel(5, 2.2, [-9, 3.2, -2.4], 3.6), panel(14, 0.35, [0, 1.2, 9], 1.6, 0xbfd6e6), panel(14, 0.35, [0, 1.2, -9], 1.6, 0xbfd6e6)];
const FONDO = new T.Color(0x1a2127), SUELO = new T.Color(0x0b0f12);
function estudio(d: T.Vector3): number[] {
  for (const p of PANELES) { const k = d.dot(p.n); if (Math.abs(k) < 1e-5) continue; const t = p.en.dot(p.n) / k; if (t <= 0) continue; const q = d.clone().multiplyScalar(t).sub(p.en); if (Math.abs(q.dot(p.r)) < p.w && Math.abs(q.dot(p.u)) < p.h) return p.c; }
  const c = d.y < 0 ? SUELO : FONDO; return [c.r, c.g, c.b];
}
const N0 = 256, base: Float32Array[] = [], caraDir = (c: number, a: number, b: number) => new T.Vector3(...([[1, -b, -a], [-1, -b, a], [a, 1, b], [a, -1, -b], [a, -b, 1], [-a, -b, -1]] as [number, number, number][])[c]!).normalize();
for (let c = 0; c < 6; c++) { const f = new Float32Array(N0 * N0 * 3); for (let y = 0; y < N0; y++) for (let x = 0; x < N0; x++) f.set(estudio(caraDir(c, ((x + 0.5) / N0) * 2 - 1, ((y + 0.5) / N0) * 2 - 1)), (y * N0 + x) * 3); base.push(f); }
const leerBase = (d: T.Vector3) => { const a = [Math.abs(d.x), Math.abs(d.y), Math.abs(d.z)], g = Math.max(...a), e = a.indexOf(g), s = d.getComponent(e) > 0, c = e * 2 + (s ? 0 : 1), [p, q] = [[-d.z, -d.y], [d.z, -d.y], [d.x, d.z], [d.x, -d.z], [d.x, -d.y], [-d.x, -d.y]][c] as [number, number]; const x = Math.min(N0 - 1, Math.floor((p / g + 1) / 2 * N0)), y = Math.min(N0 - 1, Math.floor((q / g + 1) / 2 * N0)), i = (y * N0 + x) * 3, f = base[c]!; return [f[i]!, f[i + 1]!, f[i + 2]!]; };
const NIVELES = 7, cubo: number[] = [];
for (let l = 0; l < NIVELES; l++) for (let c = 0; c < 6; c++) {
  const n = 128 >> l, rug = l / (NIVELES - 2), difuso = l === NIVELES - 1, S = l === 0 ? 4 : 900; // el último nivel es la luz pareja que recibe una cara mate
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const s = [0, 0, 0]; let pw = 0;
    if (l === 0) for (const [i, j] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]] as const) { const q = leerBase(caraDir(c, ((x + i) / n) * 2 - 1, ((y + j) / n) * 2 - 1)); s[0]! += q[0]!; s[1]! += q[1]!; s[2]! += q[2]!; pw++; }
    else { const nn = caraDir(c, ((x + 0.5) / n) * 2 - 1, ((y + 0.5) / n) * 2 - 1), t = (Math.abs(nn.y) < 0.99 ? new T.Vector3(0, 1, 0) : new T.Vector3(1, 0, 0)).cross(nn).normalize(), b = nn.clone().cross(t), a2 = Math.max(0.002, rug ** 4);
      for (let i = 0; i < S; i++) { const e = (i + 0.5) / S, f = i * 2.399963, ct = difuso ? Math.sqrt(1 - e) : Math.sqrt((1 - e) / (1 + (a2 - 1) * e)), st = Math.sqrt(1 - ct * ct); let d = nn.clone().multiplyScalar(ct).addScaledVector(t, Math.cos(f) * st).addScaledVector(b, Math.sin(f) * st), k = 1; if (!difuso) { d = d.multiplyScalar(2 * ct).sub(nn); k = d.dot(nn); if (k <= 0) continue; } const q = leerBase(d); s[0]! += q[0]! * k; s[1]! += q[1]! * k; s[2]! += q[2]! * k; pw += k; } }
    cubo.push(...s.map(z => Math.round(255 * Math.sqrt(Math.min(1, z / pw / 8)))), 255);
  }
}

// ---------- archivo ----------
const vb = Buffer.alloc(verts.length * 16);
verts.forEach((q, i) => { const r = q[7] === 6 ? eje.toArray() : [0, 0, 0]; for (let k = 0; k < 3; k++) { vb.writeInt16LE(Math.round((q[k]! - r[k]!) * ESCALA), i * 16 + k * 2); vb.writeInt16LE(Math.round(q[3 + k]! * 32767), i * 16 + 8 + k * 2); } vb.writeInt16LE(q[6]!, i * 16 + 6); vb.writeInt16LE(Math.round(32767 * (peso[i] ? suma[i]! / peso[i]! : 1)), i * 16 + 14); });
const orden = listas.flat(), ib = Buffer.alloc(orden.length * 4); orden.forEach((x, i) => ib.writeUInt32LE(x, i * 4));
const cab: number[] = [0x4f524232, verts.length, orden.length, mats.length, NIVELES, SW, SH]; for (const l of listas) cab.push(l.length);
const cb = Buffer.alloc(cab.length * 4); cab.forEach((x, i) => cb.writeInt32LE(x, i * 4));
const fl = mats.flatMap(q => [...q.A, ...q.B, ...q.E]), fb = Buffer.alloc(fl.length * 4); fl.forEach((x, i) => fb.writeFloatLE(x, i * 4));
const sb = Buffer.alloc(SW * SH * 2); for (let i = 0; i < SW * SH; i++) { sb[i * 2] = Math.round(255 * piso[i]! / pisoPeso.n); sb[i * 2 + 1] = Math.round(255 * sol[i]!); }
const todo = Buffer.concat([cb, fb, sb, Buffer.from(cubo), vb, ib]);
mkdirSync('../lite/assets', { recursive: true }); writeFileSync('../lite/assets/carro.bin', todo);
console.log(`carro.bin: ${(todo.length / 1e6).toFixed(1)} MB (${(gzipSync(todo).length / 1e6).toFixed(1)} MB comprimido), ${orden.length / 3} triángulos, ${verts.length} vértices, ${mats.length} materiales, forro sin chapa ${solos}`);
for (const [k, p] of Object.entries(m.puertas)) console.log(k, p.nodo.position.toArray(), p.eje, p.abierta);
