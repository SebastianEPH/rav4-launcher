// Deja el carro listo para Órbita Lite (lite/assets/carro.bin): piezas juntas, sombras y reflejos ya calculados.
// Uso: npm run nativo. El formato lo lee lite/src/.../Carro3D.java; si cambia aquí, cambia allá.
import './src/compat.ts';
import * as T from 'three';
import { gzipSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { Worker } from 'node:worker_threads';
import { MeshoptSimplifier } from 'meshoptimizer';
import { crearCarro } from './src/modelo.ts';

// Las letras del portón se dibujan en un lienzo del navegador, que aquí no existe: se dejan pasar en blanco y no se exportan
const nada: any = new Proxy(() => nada, { get: (_, k) => (k === 'width' ? 100 : k === Symbol.toPrimitive ? () => 1 : nada), set: () => true });
(globalThis as any).document ??= { createElement: () => ({ width: 0, height: 0, getContext: () => nada }) };

const LUCES = ['baja', 'alta', 'dia', 'posicion', 'niebla', 'giroIzq', 'giroDer', 'cola', 'freno', 'reversa', 'tercera', 'auxiliar', 'auxiliarBorde', 'barra', 'auxiliarFondo'];
// Cada nodo se mueve distinto: el aro gira y dobla, el neumático y las mordazas de adelante solo doblan, el brazo de la repuesto se abre con la maletera
const NODOS = ['raiz', 'puerta_di', 'puerta_dd', 'puerta_ti', 'puerta_td', 'maletera', 'aro', 'porta_llanta', 'neumatico', 'mordaza_dd', 'mordaza_di'], DE_RUEDA = (n: number) => n === 6 || n >= 8;
const ESCALA = 32767 / 3; // metros → enteros de 16 bits
const m = crearCarro(); m.raiz.updateMatrixWorld(true);
const luzDe = new Map<unknown, string>(Object.entries(m.luces).map(([k, v]) => [v, k]));

// ---------- triángulos sueltos: posición y normal en coordenadas del carro ----------
/** `c`: sombra pintada en cada punto del modelo (los rines la traen). */
type Tri = { p: number[]; n: number[]; c: number[]; mat: number; nodo: number; adentro?: boolean };
const mats: { clave: string; A: number[]; B: number[]; E: number[]; vidrio: boolean; exacto?: boolean }[] = [], tris: Tri[] = [], forros: Tri[] = [], sombra: number[] = [];
const polarizada = (x: any) => x.type === 'MeshPhysicalMaterial' && x.transparent && x.opacity > 0.3;
function material(x: any, nodo: number, adentro = false): number {
  const luz = luzDe.get(x) ?? '', dos = x.side === T.DoubleSide, basico = x.type === 'MeshBasicMaterial';
  const clave = [x.color.getHexString(), x.metalness, x.roughness, x.opacity, x.side, luz, x === m.pintura, adentro].join();
  let i = mats.findIndex(q => q.clave === clave); if (i >= 0) return i;
  // Lunas polarizadas: casi negras y sin transparencia. El parabrisas es claro (pedido del dueño): se exporta transparente y por él se ven el tablero, el timón y los asientos
  if (polarizada(x)) return mats.push({ clave, vidrio: false, A: [0.0035, 0.0042, 0.005, 0], B: [0.1, 0, 1, 3], E: [0, 0, 0, -1] }) - 1;
  // El parabrisas: transparente, y Carro3D le suma el reflejo del estudio
  if (x.name === 'parabrisas') return mats.push({ clave, vidrio: true, A: [0, 0, 0, 0], B: [0.05, 0, 0.08, 4], E: [0, 0, 0, -1] }) - 1;
  const pintura = x === m.pintura, c = pintura ? new T.Color('#47474c') : adentro && x.metalness < 0.1 ? x.color.clone().multiplyScalar(x.roughness > 0.8 ? 2.2 : 3.4) : x.color, e = x.emissive ?? new T.Color(0);
  i = mats.push({ clave, vidrio: !!x.transparent, exacto: x.name === 'desempanador', A: [c.r, c.g, c.b, pintura ? 0.35 : basico ? 0 : x.metalness],
    B: [basico ? 1 : x.roughness, x.clearcoat ? 1 : 0, x.transparent ? x.opacity : 1, pintura ? 1 : dos ? 2 : 0],
    E: luz ? [e.r * x.userData.brillo, e.g * x.userData.brillo, e.b * x.userData.brillo, LUCES.indexOf(luz)] : [e.r * (x.emissiveIntensity ?? 0), e.g * (x.emissiveIntensity ?? 0), e.b * (x.emissiveIntensity ?? 0), -1] }) - 1;
  return i;
}
const v = new T.Vector3(), w = new T.Vector3();
m.raiz.traverse((o: any) => {
  // Sin textos (necesitan imagen)
  if (!o.isMesh || o.material.map || (o.material.type === 'MeshStandardMaterial' && o.material.transparent && o.material.name !== 'desempanador')) return;
  let adentro = false; for (let q = o; q; q = q.parent) adentro ||= q.name === 'interior'; // asientos, timón y tablero: se ven por el parabrisas o con algo abierto
  let g = o.parent, parte = ''; while (g && !/^(puerta_|maletera|rueda_|porta_llanta)/.test(g.name) && g !== m.raiz) { if (/^(neumatico|mordaza)$/.test(g.name)) parte = g.name; g = g.parent; }
  if (o.name === 'neumatico') parte = 'neumatico';
  const nombre: string = g?.name ?? 'raiz', rueda = nombre.startsWith('rueda_'), cual = nombre.slice(6), nodo = !rueda ? Math.max(0, NODOS.indexOf(nombre)) : parte === 'mordaza' ? (cual[0] === 'd' ? NODOS.indexOf('mordaza_' + cual) : 0) : parte === 'neumatico' ? 8 : 6;
  const geo = o.geometry as T.BufferGeometry, pos = geo.attributes.position!, nor = geo.attributes.normal!, pinta = geo.attributes.color, idx = geo.index, total = idx ? idx.count : pos.count;
  const M = o.matrixWorld as T.Matrix4, N = new T.Matrix3().getNormalMatrix(M), espejo = M.determinant() < 0;
  const grupos = Array.isArray(o.material) ? geo.groups : [{ start: 0, count: total, materialIndex: 0 }];
  for (const gr of grupos) {
    const x = Array.isArray(o.material) ? o.material[gr.materialIndex!] : o.material, atras = x.side === T.BackSide, mat = material(x, nodo, adentro);
    for (let i = gr.start; i < Math.min(total, gr.start + gr.count); i += 3) {
      const t: Tri = { p: [], n: [], c: [], mat, nodo, adentro };
      for (const k of espejo !== atras ? [0, 2, 1] : [0, 1, 2]) {
        const j = idx ? idx.getX(i + k) : i + k;
        v.fromBufferAttribute(pos, j).applyMatrix4(M); w.fromBufferAttribute(nor, j).applyMatrix3(N).normalize(); if (atras) w.negate();
        t.p.push(v.x, v.y, v.z); t.n.push(w.x, w.y, w.z); t.c.push(pinta && x.vertexColors ? pinta.getX(j) : 1);
      }
      if (!mats[mat]!.vidrio) sombra.push(...t.p);
      if ((nodo === 6 || nodo === 8) && nombre !== 'rueda_dd') continue; // las cuatro ruedas son la misma
      if (x.flatShading) { const a = new T.Vector3(...t.p.slice(0, 3) as [number, number, number]), b = new T.Vector3(...t.p.slice(3, 6) as [number, number, number]).sub(a), c = new T.Vector3(...t.p.slice(6, 9) as [number, number, number]).sub(a); b.cross(c).normalize(); t.n = [b.x, b.y, b.z, b.x, b.y, b.z, b.x, b.y, b.z]; }
      (atras ? forros : tris).push(t);
    }
  }
});
// El forro repite por dentro la misma chapa: eso lo resuelve el dibujo (cara de atrás oscura). Solo queda el que no tiene chapa delante
const centro = (t: Tri) => t.nodo + ',' + [0, 1, 2].map(k => Math.round((t.p[k]! + t.p[k + 3]! + t.p[k + 6]!) * 3000)).join();
const vistos = new Set(tris.map(centro)); let solos = 0; for (const f of forros) if (!vistos.has(centro(f))) { tris.push(f); solos++; }

// ---------- menos triángulos donde no se nota ----------
// En la radio un píxel del carro son unos 5 mm: por fuera se admite un error de 1.4 mm, en las ruedas de 0.9, y en el forro de adentro de 12
await MeshoptSimplifier.ready;
const antes = tris.length, lotes = new Map<string, Tri[]>();
for (const t of tris) { const c = [0, 1, 2].map(k => (t.p[k]! + t.p[k + 3]! + t.p[k + 6]!) / 3), dentro = t.nodo === 0 && c[0]! > -1.7 && c[0]! < 0.75 && Math.abs(c[2]!) < 0.66 && c[1]! > 0.45 && c[1]! < 1.5 && !mats[t.mat]!.vidrio, k = [t.nodo, t.mat, !!t.adentro, dentro && !t.adentro].join(); const l = lotes.get(k) ?? []; lotes.set(k, l); l.push(t); }
tris.length = 0;
for (const [k, l] of lotes) {
  if (mats[l[0]!.mat]!.exacto) { for (const x of l) tris.push(x); continue; } // los hilos del desempañador van tal cual el modelo: son más delgados que el error que se admite
  const dentro = k.endsWith('true'), ids = new Map<string, number>(), P: number[] = [], Q: number[] = [], K: number[] = [], I: number[] = [];
  for (const t of l) for (let i = 0; i < 3; i++) { const p = t.p.slice(i * 3, i * 3 + 3), n = t.n.slice(i * 3, i * 3 + 3), c = [...p.map(x => Math.round(x * 20000)), ...n.map(x => Math.round(x * 50)), Math.round(t.c[i]! * 40)].join(); let j = ids.get(c); if (j === undefined) { j = ids.size; ids.set(c, j); P.push(...p); Q.push(...n); K.push(t.c[i]!); } I.push(j); }
  const pos = Float32Array.from(P), escala = MeshoptSimplifier.getScale(pos, 3), fino = l[0]!.nodo >= 6, error = dentro ? 0.012 : l[0]!.adentro ? 0.003 : fino ? 0.0007 : 0.001, peso = dentro ? 0.1 : fino ? 0.8 : 0.6, AT = new Float32Array(K.length * 4); K.forEach((x, i) => { AT[i * 4] = Q[i * 3]!; AT[i * 4 + 1] = Q[i * 3 + 1]!; AT[i * 4 + 2] = Q[i * 3 + 2]!; AT[i * 4 + 3] = x; });
  const [fin] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(I), pos, 3, AT, 4, [peso, peso, peso, 1], null, 0, error / escala, ['Prune']);
  const { mat, nodo, adentro } = l[0]!;
  for (let i = 0; i < fin.length; i += 3) { const t: Tri = { p: [], n: [], c: [], mat, nodo, adentro }; for (const j of fin.subarray(i, i + 3)) { t.p.push(P[j * 3]!, P[j * 3 + 1]!, P[j * 3 + 2]!); t.n.push(Q[j * 3]!, Q[j * 3 + 1]!, Q[j * 3 + 2]!); t.c.push(K[j]!); } tris.push(t); }
}
console.log(`Simplificado: ${antes} → ${tris.length} triángulos`);

// ---------- vértices compartidos ----------
const ejes = ['dd', 'di', 'td', 'ti'].map(n => m.ruedas.find(r => r.parent!.name === 'rueda_' + n)!.getWorldPosition(new T.Vector3())), eje = ejes[0]!;
const verts: number[][] = [], donde = new Map<string, number>(), caras: { ids: number[]; nodo: number; capa: number; ve: Uint32Array; adentro: boolean }[] = [];
for (const t of tris) {
  const ids = [0, 1, 2].map(k => {
    const P = t.p.slice(k * 3, k * 3 + 3), n = t.n.slice(k * 3, k * 3 + 3), q = P.map(x => Math.round(x * ESCALA)), r = n.map(x => Math.round(x * 2000)), c = [...q, ...r, t.mat, t.nodo, Math.round(t.c[k]! * 100)].join();
    let i = donde.get(c); if (i === undefined) { i = verts.push([...P, ...n, t.mat, t.nodo, t.c[k]!, t.adentro ? 1 : 0]) - 1; donde.set(c, i); } return i;
  });
  if (ids[0] === ids[1] || ids[1] === ids[2] || ids[0] === ids[2]) continue;
  caras.push({ ids, nodo: t.nodo, capa: mats[t.mat]!.vidrio ? 1 : 0, ve: new Uint32Array(3), adentro: !!t.adentro });
}

// ---------- sombra propia: cuánto cielo ve cada punto, mirando el carro desde 96 direcciones ----------
const L = 640, R = 3.05, prof = new Float32Array(L * L), C = [0, 0.8, 0], suma = new Float32Array(verts.length), peso = new Float32Array(verts.length);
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

// ---------- qué se ve desde cada ángulo, con todo cerrado ----------
// Además de las esquinas se revisan puntos en medio de los triángulos grandes: por el parabrisas se puede ver el centro de un asiento sin que se vea ninguna de sus esquinas
const medios: number[] = [], deCara = new Map<unknown, number[]>();
for (const c of caras) {
  if (DE_RUEDA(c.nodo)) continue;
  const [a, b, d] = c.ids.map(i => verts[i]!) as [number[], number[], number[]], lado = (p: number[], q: number[]) => Math.hypot(p[0]! - q[0]!, p[1]! - q[1]!, p[2]! - q[2]!), n = Math.min(8, Math.ceil(Math.max(lado(a, b), lado(b, d), lado(a, d)) / 0.05)); if (n < 2) continue;
  const l: number[] = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v; if (u === 1 || v === 1 || w === 1) continue; l.push(verts.length + medios.length / 3); for (let k = 0; k < 3; k++) medios.push(a[k]! * u + b[k]! * v + d[k]! * w); }
  deCara.set(c, l);
}
const puntoVe = new Uint32Array(verts.length * 3 + medios.length);
// 24 rumbos × 4 alturas. Como en los videojuegos: lo que queda detrás o tapado en ese ángulo no se dibuja
const RUMBOS = 24, CORTES = [0, 13, 27, 52, 90], ALTURAS = [1, 7, 13, 20, 27, 39, 52, 88], HILOS = 6, ruedaVe = [0, 1, 2, 3].map(() => new Uint32Array(3));
{
  const vistas: number[][] = []; for (let a = 0; a < RUMBOS; a++) for (const h of ALTURAS) for (const lejos of [5.5, 13]) vistas.push([a, h, lejos]);
  const comun = { sombra: Float32Array.from(sombra), puntos: Float32Array.from([...verts.flatMap(q => q.slice(0, 3)), ...medios]), esRueda: Uint8Array.from([...verts.map(q => +DE_RUEDA(q[7]!)), ...new Array(medios.length / 3).fill(0)]), ejes: ejes.map(q => q.toArray()), RUMBOS, CORTES, PX: 620 };
  const partes = await Promise.all(Array.from({ length: HILOS }, (_, n) => new Promise<{ punto: Uint32Array; rueda: Uint32Array }>((si, no) => new Worker(`${process.cwd()}/visto.mjs`, { workerData: { ...comun, vistas: vistas.filter((_, i) => i % HILOS === n) } }).on('message', si).on('error', no))));
  for (const p of partes) { p.punto.forEach((x, i) => { puntoVe[i]! |= x; }); p.rueda.forEach((x, i) => { ruedaVe[Math.floor(i / 3)]![i % 3]! |= x; }); }
}
type Grupo = { nodo: number; capa: number; ve: number[]; idx: number[] };
const bits = (x: number) => { let n = 0; for (; x; x &= x - 1) n++; return n; }, GRUPOS = 260;
// Primero se juntan los triángulos que se ven desde los mismos ángulos; los grupos chicos pasan al que menos trabajo de más les agregue
const iguales = new Map<string, Grupo>();
for (const c of caras) {
  if (DE_RUEDA(c.nodo)) c.ve.fill(0xffffffff); else for (const i of [...c.ids, ...(deCara.get(c) ?? [])]) for (let k = 0; k < 3; k++) c.ve[k]! |= puntoVe[i * 3 + k]!;
  const clave = [c.nodo, c.capa, ...c.ve].join('/'), g = iguales.get(clave) ?? { nodo: c.nodo, capa: c.capa, ve: [...c.ve], idx: [] }; iguales.set(clave, g); g.idx.push(...c.ids);
}
const porPeso = [...iguales.values()].sort((a, b) => b.idx.length - a.idx.length), grupos: Grupo[] = [];
for (const g of porPeso) {
  let mejor: Grupo | null = null, costo = Infinity;
  for (const q of grupos) { if (q.nodo !== g.nodo || q.capa !== g.capa) continue; let c = 0; for (let k = 0; k < 3; k++) c += bits(g.ve[k]! & ~q.ve[k]!) * q.idx.length + bits(q.ve[k]! & ~g.ve[k]!) * g.idx.length; if (c < costo) { costo = c; mejor = q; } }
  if (!mejor || (grupos.length < GRUPOS && costo > 400)) grupos.push({ ...g, idx: [...g.idx] });
  else { for (const x of g.idx) mejor.idx.push(x); for (let k = 0; k < 3; k++) mejor.ve[k]! |= g.ve[k]!; }
}
const lista = grupos.sort((a, b) => a.capa - b.capa || a.nodo - b.nodo || (b.ve[0]! >>> 0) - (a.ve[0]! >>> 0));
{ // cuánto se ahorra en cada vista
  const total = lista.reduce((n, g) => n + g.idx.length / 3 * (g.nodo === 6 || g.nodo === 8 ? 4 : 1), 0), de = (az: number, el: number) => { const b = ((Math.floor(az / 15) % 24) + 24) % 24, s = (CORTES.findIndex((_, i) => el < CORTES[i + 1]!)) * 24 + b, si = (v2: ArrayLike<number>) => (v2[s >> 5]! >>> (s & 31)) & 1; return lista.reduce((n, g) => n + (g.nodo === 6 || g.nodo === 8 ? ruedaVe.filter(si).length : si(g.ve)) * g.idx.length / 3, 0); };
  const ideal = (az: number, el: number) => { const b = ((Math.floor(az / 15) % 24) + 24) % 24, q = CORTES.findIndex((_, i) => el < CORTES[i + 1]!) * 24 + b; return caras.reduce((n, c) => n + (!DE_RUEDA(c.nodo) ? (c.ve[q >> 5]! >>> (q & 31)) & 1 : 0), 0); };
  if (process.env.DETALLE) console.log('mínimo posible (sin ruedas):', ideal(40, 13.5), ideal(1, 8), ideal(157, 21), 'nunca se ven cerrado:', caras.filter(c => !DE_RUEDA(c.nodo) && !c.ve.some(Boolean)).length);
  console.log(`${lista.length} grupos, ${total} triángulos en total. Se dibujan: ` + ([['diagonal', 40, 13.5], ['frente', 1, 8], ['costado', 90, 6], ['atrás', 157, 21], ['arriba', 180, 87]] as const).map(([n, a, e]) => `${n} ${Math.round(de(a, e) / 1000)} mil (${Math.round(100 * de(a, e) / total)} %)`).join(', '));
}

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
// Luz de cabina: con una puerta abierta se enciende la del techo en el centro, así los asientos no quedan negros sobre negro
verts.forEach((q, i) => { if (!q[9]) return; const d = [-0.35 - q[0]!, 1.42 - q[1]!, -q[2]!], l = Math.hypot(...d) || 1, f = Math.max(0, (q[3]! * d[0]! + q[4]! * d[1]! + q[5]! * d[2]!) / l); peso[i] = 1; suma[i] = Math.min(1, 0.22 + 0.78 * f * Math.min(1, 0.75 / l)) * (0.55 + 0.45 * Math.min(1, Math.max(0, (q[1]! - 0.35) / 0.5))); });
verts.forEach((q, i) => { const r = q[7] === 6 || q[7] === 8 ? eje.toArray() : [0, 0, 0]; for (let k = 0; k < 3; k++) { vb.writeInt16LE(Math.round((q[k]! - r[k]!) * ESCALA), i * 16 + k * 2); vb.writeInt16LE(Math.round(q[3 + k]! * 32767), i * 16 + 8 + k * 2); } vb.writeInt16LE(q[6]! + 64 * Math.round(Math.min(1.99, q[8]!) * 255), i * 16 + 6); vb.writeInt16LE(Math.round(32767 * (peso[i] ? suma[i]! / peso[i]! : 1)), i * 16 + 14); });
const orden = lista.flatMap(g => g.idx), ib = Buffer.alloc(orden.length * 4); orden.forEach((x, i) => ib.writeUInt32LE(x, i * 4));
const cab: number[] = [0x4f524235, verts.length, orden.length, mats.length, NIVELES, SW, SH, lista.length]; for (const r of ruedaVe) cab.push(...[...r].map(q => q | 0)); for (const g of lista) cab.push(g.nodo, g.capa, g.idx.length, ...g.ve.map(q => q | 0));
const cb = Buffer.alloc(cab.length * 4); cab.forEach((x, i) => cb.writeInt32LE(x, i * 4));
// Movimientos: 5 bisagras (x, y, z, eje, grados), 4 ruedas (x, y, z), radio, brazo de la repuesto (x, z, grados) y destellos de las luces
const brazo = m.raiz.getObjectByName('porta_llanta'), mov: number[] = [], p0 = new T.Vector3();
for (const k of NODOS.slice(1, 6)) { const p = m.puertas[k as keyof typeof m.puertas]; p.nodo.getWorldPosition(p0); mov.push(p0.x, p0.y, p0.z, p.eje === 'y' ? 0 : 1, (p.abierta * 180) / Math.PI); }
for (const e of ejes) mov.push(...e.toArray());
mov.push(Math.max(...verts.filter(q => q[7] === 8).map(q => q[1]!)) - eje.y);
{ const t = m.puertas.maletera; let ang = 0; if (brazo) { brazo.getWorldPosition(p0); t.nodo.rotation[t.eje] = t.abierta; brazo.updateMatrix(); ang = brazo.rotation.y; t.nodo.rotation[t.eje] = 0; brazo.updateMatrix(); } mov.push(p0.x, p0.z, (ang * 180) / Math.PI); }
const BRILLOS: [string, number, number, number, number][] = [['baja', 1, .73, .82, 1], ['alta', 1.25, .8, .87, 1], ['posicion', .45, 1, 1, 1], ['niebla', .7, 1, .84, .58], ['freno', .5, 1, .06, .03], ['tercera', .3, 1, .06, .03], ['cola', .25, 1, .06, .03], ['reversa', .6, 1, 1, 1], ['giroDer', .65, 1, .26, .01], ['auxiliarBorde', 0, 1, .88, .2], ['barra', 0, 1, .89, .25]];
// Tamaño 0: el resplandor va pegado a la cara de la luz y Carro3D le da su forma (faros redondos y barra, que lleva uno solo para todos sus tramos)
const dest = BRILLOS.flatMap(([n, tam, r, g, b]) => (n === 'barra' ? (m.focos.barra ?? []).slice(0, 1).map(p => [p[0], p[1], 0]) : m.focos[n === 'giroDer' ? 'giro' : n] ?? []).map((p, i) => [LUCES.indexOf(n), p[0] + (n === 'barra' ? 0.0075 : n === 'auxiliarBorde' ? -0.008 : Math.sign(p[0]) * 0.025), p[1], p[2], tam, r, g, b, n === 'tercera' || n === 'reversa' || (n === 'freno' && i === 1) ? 1 : 0]));
mov.push(dest.length, ...dest.flat());
// Placas: dónde va el número (nodo, centro, hacia la derecha, hacia arriba). El número no está aquí: lo pone la radio desde su configuracion.json
const placas = ['placa_delantera', 'placa_trasera'].flatMap(n => { const o = m.raiz.getObjectByName(n); if (!o) return [];
  let suelto = false; o.traverseAncestors((q: any) => { suelto ||= q.name === 'porta_llanta'; }); const c = o.localToWorld(new T.Vector3(0, 0, 0.0085)), d = (x: number, y: number) => o.localToWorld(new T.Vector3(x, y, 0.0085)).sub(c).toArray();
  return [[suelto ? NODOS.indexOf('porta_llanta') : 0, ...c.toArray(), ...d(0.15, 0), ...d(0, 0.074)]]; });
mov.push(placas.length, ...placas.flat()); console.log('Placas:', placas.map(q => q.map(x => +x.toFixed(3)).join(' ')).join(' | '));
if (mats.length > 64) throw new Error(`Hay ${mats.length} materiales y Carro3D.java admite 64`);
const mb = Buffer.alloc(mov.length * 4); mov.forEach((x, i) => mb.writeFloatLE(x, i * 4));
const fl = mats.flatMap(q => [...q.A, ...q.B, ...q.E]), fb = Buffer.alloc(fl.length * 4); fl.forEach((x, i) => fb.writeFloatLE(x, i * 4));
const sb = Buffer.alloc(SW * SH * 2); for (let i = 0; i < SW * SH; i++) { sb[i * 2] = Math.round(255 * piso[i]! / pisoPeso.n); sb[i * 2 + 1] = Math.round(255 * sol[i]!); }
const todo = Buffer.concat([cb, mb, fb, sb, Buffer.from(cubo), vb, ib]);
mkdirSync('../lite/assets', { recursive: true }); writeFileSync('../lite/assets/carro.bin', todo);
console.log(`carro.bin: ${(todo.length / 1e6).toFixed(1)} MB (${(gzipSync(todo).length / 1e6).toFixed(1)} MB comprimido), ${orden.length / 3} triángulos, ${verts.length} vértices, ${mats.length} materiales, forro sin chapa ${solos}`);
for (const [k, p] of Object.entries(m.puertas)) console.log(k, p.nodo.position.toArray(), p.eje, p.abierta);
