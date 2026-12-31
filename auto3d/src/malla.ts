// Convierte un recorte plano en una pieza de chapa, vidrio o plástico pegada a la carrocería.
import Delaunator from 'delaunator';
import { BufferAttribute, BufferGeometry, Matrix3, Mesh, type Material, type Object3D } from 'three';
import { normal, punto, S5, type Mapa, type P2, type V3 } from './forma.ts';

/** Curva suave por los puntos dados, con los extremos incluidos. */
export function curva(p: P2[], n = 8): P2[] {
  const r: P2[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)]!, b = p[i]!, c = p[i + 1]!, d = p[Math.min(p.length - 1, i + 2)]!;
    for (let j = 0; j < n; j++) {
      const t = j / n, f = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      r.push([f(0), f(1)]);
    }
  }
  r.push(p.at(-1)!);
  return r;
}
export const arco = (cx: number, cy: number, r: number, a: number, b: number, n = 24): P2[] => Array.from({ length: n + 1 }, (_, i) => { const g = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(g), cy + r * Math.sin(g)]; });
/** Redondea las esquinas de un polígono; cada punto puede traer su propio radio. */
export function redondo(p: [number, number, number?][], radio = 0): P2[] {
  return p.flatMap((b, i): P2[] => {
    const a = p[(i + p.length - 1) % p.length]!, c = p[(i + 1) % p.length]!, r = b[2] ?? radio;
    if (!r) return [[b[0], b[1]]];
    const la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.min(r, la * 0.48, lc * 0.48);
    const p0: P2 = [b[0] + ((a[0] - b[0]) * k) / la, b[1] + ((a[1] - b[1]) * k) / la], p1: P2 = [b[0] + ((c[0] - b[0]) * k) / lc, b[1] + ((c[1] - b[1]) * k) / lc];
    return Array.from({ length: 7 }, (_, j): P2 => { const t = j / 6; return [0, 1].map(q => (1 - t) ** 2 * p0[q]! + 2 * t * (1 - t) * b[q as 0 | 1] + t * t * p1[q]!) as P2; });
  });
}
const area = (p: P2[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]!; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
/** Puntos repartidos cada `h`, sin repetidos y siempre en el mismo sentido. */
function contorno(p: P2[], h: number, horario: boolean): P2[] {
  const q = p.filter((a, i) => { const b = p[(i + 1) % p.length]!; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-5; });
  if (area(q) < 0 !== horario) q.reverse();
  return q.flatMap((a, i) => { const b = q[(i + 1) % q.length]!, n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / h)); return Array.from({ length: n }, (_, j): P2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]); });
}
/** Mueve el borde hacia adentro: así queda la luz entre dos piezas. */
export function encoger(p: P2[], d: number): P2[] {
  const s = area(p) > 0 ? 1 : -1, n = p.length;
  return p.map((b, i) => {
    const a = p[(i + n - 1) % n]!, c = p[(i + 1) % n]!, n1 = [-(b[1] - a[1]), b[0] - a[0]], n2 = [-(c[1] - b[1]), c[0] - b[0]], l1 = Math.hypot(n1[0]!, n1[1]!) || 1, l2 = Math.hypot(n2[0]!, n2[1]!) || 1;
    const m = [n1[0]! / l1 + n2[0]! / l2, n1[1]! / l1 + n2[1]! / l2], k = (s * d * 2) / Math.max(0.6, m[0]! ** 2 + m[1]! ** 2);
    return [b[0] + m[0]! * k, b[1] + m[1]! * k];
  });
}
export function dentro(p: P2[], x: number, y: number): boolean {
  let r = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i]!, b = p[j]!; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) r = !r; }
  return r;
}

export interface Recorte {
  mapa?: Mapa; borde: P2[]; huecos?: P2[][];
  /** Separación entre vértices. */
  paso?: number;
  /** Cuánto sobresale de la chapa; negativo la hunde. */
  salto?: number | ((x: number, y: number, z: number) => number);
  /** Ancho del doblez del borde hacia adentro. */
  canto?: number;
  /** Cuánto sube o baja la pieza según la distancia a su borde: bordes redondeados, huecos y molduras. */
  relieve?: ((d: number) => number) & { clave: string };
  /** Distancias al borde donde el relieve cambia y hacen falta más puntos. */
  anillos?: number[];
}
/** Relieve de moldura: sube `alto` con el borde redondeado en `ancho`. */
export const lomo = (alto: number, ancho: number) => Object.assign((d: number) => { const t = 1 - Math.min(1, d / ancho); return alto * Math.sqrt(1 - t * t); }, { clave: `lomo ${alto} ${ancho}` });
/** Relieve de hueco: baja `hondo` con entrada y fondo suaves. */
export const pozo = (hondo: number, ancho: number) => Object.assign((d: number) => { const t = Math.min(1, d / ancho); return -hondo * t * t * (3 - 2 * t); }, { clave: `pozo ${hondo} ${ancho}` });
// El carro se muestra en varias pantallas: cada pieza se calcula una sola vez
const hechas = new Map<string, BufferGeometry>();
/** Una pieza del lado derecho. Con `espejo` sale la del izquierdo. */
export function pieza(r: Recorte): BufferGeometry {
  const clave = JSON.stringify({ ...r, salto: String(r.salto), relieve: r.relieve?.clave });
  let g = hechas.get(clave); if (!g) hechas.set(clave, g = recortar(r)); return g;
}
function recortar({ mapa = 'muro', borde, huecos = [], paso = 0.032, salto = 0, canto = 0.012, relieve, anillos = [] }: Recorte): BufferGeometry {
  const lazos = [contorno(borde, paso * 0.8, false), ...huecos.map(h => contorno(h, paso * 0.8, true))], fuera = lazos[0]!, hoyos = lazos.slice(1);
  const plano: P2[] = lazos.flat(), n0 = plano.length;
  // El corte del medio no es un borde: ahí la pieza sigue en la otra mitad
  const medio = (p: P2) => (mapa === 'arriba' ? p[1] <= 0 : p[0] <= 0 || p[0] >= S5);
  const tramos = relieve ? lazos.flatMap(l => l.map((a, i) => [a, l[(i + 1) % l.length]!] as const)).filter(([a, b]) => !(medio(a) && medio(b))) : [];
  const alBorde = (x: number, y: number) => { let m = 9; for (const [a, b] of tramos) { const ux = b[0] - a[0], uy = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy))); m = Math.min(m, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t)); } return m; };
  const xs = fuera.map(p => p[0]), ys = fuera.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const vale = (x: number, y: number) => dentro(fuera, x, y) && !hoyos.some(h => dentro(h, x, y));
  const anillo: P2[] = relieve ? anillos.flatMap(r => lazos.flatMap((l, i) => encoger(l, i ? -r : r).filter(p => vale(p[0], p[1]) && Math.abs(alBorde(p[0], p[1]) - r) < r * 0.12))) : [];
  plano.push(...anillo);
  // Los puntos de relleno se apartan del borde para que los triángulos lo respeten
  const celda = new Map<string, P2[]>(), llave = (x: number, y: number) => `${Math.floor(x / paso)},${Math.floor(y / paso)}`;
  for (const p of [...plano.slice(0, n0), ...anillo]) { const k = llave(p[0], p[1]); celda.set(k, [...(celda.get(k) ?? []), p]); }
  const libre = (x: number, y: number) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const p of celda.get(llave(x + i * paso, y + j * paso)) ?? []) if (Math.hypot(p[0] - x, p[1] - y) < paso * 0.62) return false; return true; };
  for (let j = 0, y = y0 + paso * 0.5; y < y1; j++, y += paso * 0.866) for (let x = x0 + (j % 2) * paso * 0.5; x < x1; x += paso) if (vale(x, y) && libre(x, y)) plano.push([x, y]);
  const tri = Delaunator.from(plano).triangles, pos: number[] = [], nor: number[] = [], idx: number[] = [], p3: V3[] = [], n3: V3[] = [];
  for (const [u, v] of plano) {
    const p = punto(mapa, u, v), n = normal(...p), s = (typeof salto === 'function' ? salto(...p) : salto) + (relieve ? relieve(alBorde(u, v)) : 0);
    const q: V3 = [p[0] + n[0] * s, p[1] + n[1] * s, p[2] + n[2] * s];
    p3.push(q); n3.push(n); pos.push(...q); nor.push(...n);
  }
  for (let i = 0; i < tri.length; i += 3) {
    const [a, b, c] = [tri[i]!, tri[i + 1]!, tri[i + 2]!], cx = (plano[a]![0] + plano[b]![0] + plano[c]![0]) / 3, cy = (plano[a]![1] + plano[b]![1] + plano[c]![1]) / 3;
    if (!vale(cx, cy)) continue;
    const A = p3[a]!, B = p3[b]!, C = p3[c]!, n = n3[a]!, ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    const mira = (uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2];
    if (mira >= 0) idx.push(a, b, c); else idx.push(a, c, b);
  }
  const piel = idx.length;
  if (relieve) { // con relieve, el brillo sigue la pendiente del relieve y no la chapa de abajo
    const r0 = (anillos[0] ?? 0.004) / 2, muestra: P2[] = [...lazos.flatMap((l, i) => encoger(l, i ? -r0 : r0)), ...plano.slice(n0)], e = 0.0008, alto = (u: number, v: number) => relieve(alBorde(u, v));
    for (let i = 0; i < plano.length; i++) {
      const [u, v] = muestra[i]!, n = n3[i]!, su = (alto(u + e, v) - alto(u - e, v)) / (2 * e), sv = (alto(u, v + e) - alto(u, v - e)) / (2 * e), h = Math.hypot(n[0], n[2]) || 1;
      // Las dos direcciones del plano, llevadas a la chapa
      const du: V3 = mapa === 'arriba' ? [1 - n[0] * n[0], -n[0] * n[1], -n[0] * n[2]] : [-n[2] / h, 0, n[0] / h], dv: V3 = mapa === 'arriba' ? [-n[2] * n[0], -n[2] * n[1], 1 - n[2] * n[2]] : [-n[1] * n[0], h * h, -n[1] * n[2]];
      const m: V3 = [0, 1, 2].map(q => n[q as 0]! - su * du[q as 0]! - sv * dv[q as 0]!) as V3; if (medio(plano[i]!)) m[2] = 0;
      const L = Math.hypot(...m) || 1; for (let q = 0; q < 3; q++) nor[i * 3 + q] = m[q as 0]! / L;
    }
  }
  if (canto) { // el borde se dobla hacia adentro para que se vea el espesor
    let k = 0;
    for (const l of lazos) {
      const n = l.length, base = pos.length / 3;
      for (let i = 0; i <= n; i++) {
        const a = p3[k + (i % n)]!, m = n3[k + (i % n)]!, sig = p3[k + ((i + 1) % n)]!, ant = p3[k + ((i + n - 1) % n)]!, t: V3 = [sig[0] - ant[0], sig[1] - ant[1], sig[2] - ant[2]], L = Math.hypot(...t) || 1;
        const o: V3 = [(t[1] * m[2] - t[2] * m[1]) / L, (t[2] * m[0] - t[0] * m[2]) / L, (t[0] * m[1] - t[1] * m[0]) / L];
        pos.push(...a, a[0] - m[0] * canto, a[1] - m[1] * canto, a[2] - m[2] * canto); nor.push(...o, ...o);
      }
      for (let i = 0; i < n; i++) {
        if (Math.max(p3[k + i]![2], p3[k + ((i + 1) % n)]![2]) < 0.0005) continue; // al medio se une con la otra mitad
        const a = base + i * 2, A = [0, 1, 2].map(q => pos[a * 3 + q]!), B = [0, 1, 2].map(q => pos[(a + 1) * 3 + q]!), C = [0, 1, 2].map(q => pos[(a + 2) * 3 + q]!);
        const u = B.map((x, q) => x - A[q]!), v = C.map((x, q) => x - A[q]!), g = [u[1]! * v[2]! - u[2]! * v[1]!, u[2]! * v[0]! - u[0]! * v[2]!, u[0]! * v[1]! - u[1]! * v[0]!];
        const s = g[0]! * nor[a * 3]! + g[1]! * nor[a * 3 + 1]! + g[2]! * nor[a * 3 + 2]!;
        if (s >= 0) idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); else idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
      k += n;
    }
  }
  const g = armar(pos, nor, idx);
  g.addGroup(0, piel, 0); g.addGroup(piel, idx.length - piel, 1); // la cara y el canto pueden llevar materiales distintos
  return g;
}
export function armar(pos: number[], nor: number[], idx: number[]): BufferGeometry {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(idx);
  return g;
}
/** Une las mallas sueltas de un grupo que comparten material: se ve igual y se dibuja mucho más rápido. Las que tienen nombre o textura quedan aparte. */
export function juntar(grupo: Object3D): void {
  const lotes = new Map<Material, { pos: number[][]; nor: number[][]; idx: number[]; n: number; sombra: boolean; orden: number }>();
  for (const o of [...grupo.children]) {
    if (!(o instanceof Mesh) || o.name || o.children.length) continue;
    const m = o.material as Material | Material[], varios = Array.isArray(m) ? m : [m]; if (varios.some(x => 'map' in x && x.map)) continue;
    const g = o.geometry as BufferGeometry; o.updateMatrix(); const p = g.getAttribute('position').clone().applyMatrix4(o.matrix), q = g.getAttribute('normal').clone().applyNormalMatrix(new Matrix3().getNormalMatrix(o.matrix)), ix = g.getIndex()?.array;
    varios.forEach((x, k) => {
      const l = lotes.get(x) ?? { pos: [], nor: [], idx: [], n: 0, sombra: o.castShadow, orden: o.renderOrder }, t = varios.length > 1 ? g.groups[k]! : { start: 0, count: ix ? ix.length : p.count }; lotes.set(x, l);
      l.pos.push(p.array as unknown as number[]); l.nor.push(q.array as unknown as number[]); for (let i = t.start; i < t.start + t.count; i++) l.idx.push(l.n + (ix ? ix[i]! : i)); l.n += p.count; l.sombra ||= o.castShadow;
    });
    grupo.remove(o);
  }
  for (const [m, l] of lotes) {
    const g = new BufferGeometry(), une = (a: number[][]) => { const r = new Float32Array(l.n * 3); let k = 0; for (const x of a) { r.set(x, k); k += x.length; } return new BufferAttribute(r, 3); };
    g.setAttribute('position', une(l.pos)); g.setAttribute('normal', une(l.nor)); g.setIndex(l.idx);
    const o = new Mesh(g, m); o.castShadow = l.sombra; o.receiveShadow = !m.transparent; o.renderOrder = l.orden; grupo.add(o);
  }
}
/** Superficie entre filas de puntos, para huecos, alerones y bultos; `hacia` dice para qué lado mira. */
export function entre(filas: V3[][], hacia: V3, cerrada = false): BufferGeometry {
  const m = filas[0]!.length, pos = filas.flat(2), idx: number[] = [];
  for (let i = 0; i < filas.length - 1; i++) for (let j = 0; j < (cerrada ? m : m - 1); j++) { const a = i * m + j, b = i * m + ((j + 1) % m); idx.push(a, b, a + m, b, b + m, a + m); }
  const g = armar(pos, new Array<number>(pos.length).fill(0), idx); g.computeVertexNormals();
  const n = g.getAttribute('normal'); let s = 0; for (let i = 0; i < n.count; i++) s += n.getX(i) * hacia[0] + n.getY(i) * hacia[1] + n.getZ(i) * hacia[2];
  if (s < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2]!, idx[i + 1]!]; g.setIndex(idx); g.computeVertexNormals(); }
  return g;
}
/** `n` puntos a distancias iguales sobre un contorno cerrado. */
export function repartir(p: P2[], n: number): P2[] {
  const q = [...p, p[0]!], l = [0]; for (let i = 1; i < q.length; i++) l.push(l[i - 1]! + Math.hypot(q[i]![0] - q[i - 1]![0], q[i]![1] - q[i - 1]![1]));
  let k = 0; return Array.from({ length: n }, (_, i): P2 => { const s = (l.at(-1)! * i) / n; while (l[k + 1]! < s) k++; const t = (s - l[k]!) / (l[k + 1]! - l[k]! || 1), a = q[k]!, b = q[k + 1]!; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; });
}
/** La misma pieza en el otro lado del carro. */
export function espejo(g: BufferGeometry): BufferGeometry {
  const r = g.clone(), p = r.getAttribute('position'), n = r.getAttribute('normal'), i = r.getIndex();
  for (let k = 0; k < p.count; k++) { p.setZ(k, -p.getZ(k)); if (n) n.setZ(k, -n.getZ(k)); }
  if (i) for (let k = 0; k < i.count; k += 3) { const a = i.getX(k + 1); i.setX(k + 1, i.getX(k + 2)); i.setX(k + 2, a); }
  else for (const at of [p, n]) for (let k = 0; k < at.count; k += 3) for (const c of ['X', 'Y', 'Z'] as const) { const a = at[`get${c}`](k + 1); at[`set${c}`](k + 1, at[`get${c}`](k + 2)); at[`set${c}`](k + 2, a); }
  return r;
}
