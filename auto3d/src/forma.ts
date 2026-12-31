// La carrocería de la RAV4 2013 (XA40) como una sola superficie matemática, en metros.
// x hacia adelante, y hacia arriba, z hacia la derecha; el origen está en el suelo, a mitad de los ejes.
// De aquí se recortan todas las piezas, así que las juntas y los reflejos siempre calzan entre ellas.
import { MEDIDAS, type Rejilla } from './medidas.ts';

export type P2 = [number, number];
export type V3 = [number, number, number];

export const EJE = 1.33, TROCHA = 0.785, RUEDA = 0.358, ALTO_EJE = 0.337; // el neumático se aplasta 2 cm contra el suelo

const smax = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
const smin = (a: number, b: number, k: number) => -smax(-a, -b, k);
const paso = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const campana = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s));

/** Superficie suave sobre una rejilla de alturas (B-spline cúbica); fuera de la rejilla repite el borde. */
function leer({ u0, du, v0, dv, nv, c }: Rejilla, u: number, v: number): number {
  const nu = c.length / nv, a = Math.min(nu - 3.000001, Math.max(0, (u - u0) / du)), b = Math.min(nv - 3.000001, Math.max(0, (v - v0) / dv)), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j;
  const s0 = (1 - s) ** 3 / 6, s1 = (3 * s ** 3 - 6 * s * s + 4) / 6, s3 = s ** 3 / 6, s2 = 1 - s0 - s1 - s3, t0 = (1 - t) ** 3 / 6, t1 = (3 * t ** 3 - 6 * t * t + 4) / 6, t3 = t ** 3 / 6, t2 = 1 - t0 - t1 - t3;
  const f = (k: number) => c[k]! * t0 + c[k + 1]! * t1 + c[k + 2]! * t2 + c[k + 3]! * t3, k = i * nv + j;
  return f(k) * s0 + f(k + nv) * s1 + f(k + 2 * nv) * s2 + f(k + 3 * nv) * s3;
}
/** Alto del borde de abajo: estribos al medio y los dos parachoques que suben hacia las puntas. */
const BAJOS: P2[] = [[-2.36, 0.48], [-2.20, 0.415], [-1.95, 0.38], [-1.70, 0.345], [-1.40, 0.295], [1.70, 0.25], [1.90, 0.255], [2.05, 0.275], [2.14, 0.36], [2.24, 0.48]];
function suelo(x: number): number {
  let i = 0; while (i < BAJOS.length - 2 && x > BAJOS[i + 1]![0]) i++;
  const [a, b] = [BAJOS[i]!, BAJOS[i + 1]!]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0])));
}
const { costado, frente, cola: atras, cofre, parabrisas, techo } = MEDIDAS;

function ancho(x: number, y: number): number {
  const arco = (c: number, s: number) => campana(Math.hypot(x - c, (y - 0.38) * 1.15), s);
  let w = leer(costado, x, y);
  w += 0.030 * arco(EJE, 0.33) + 0.032 * arco(-EJE, 0.34); // pasos de rueda ensanchados
  w -= 0.017 * campana(y - (0.61 - 0.03 * x), 0.095) * paso(-1.10, -0.62, x) * (1 - paso(0.50, 1.0, x)); // hundido de las puertas
  return w;
}
/** El capó, con el lomo central que marcan sus dos pliegues. */
export const cofreY = (x: number, z = 0) => leer(cofre, x, z) + 0.007 * (paso(-0.022, 0.022, 0.66 - 0.31 * (x - 1.2) - Math.abs(z)) - 0.6) * paso(1.18, 1.45, x) * (1 - paso(1.92, 2.10, x));
export const techoY = (x: number, z = 0) => leer(techo, x, z);

/** Negativo dentro del carro, cero en la chapa. */
export function campo(x: number, y: number, lado: number): number {
  const az = Math.abs(lado), z = az + 0.06 * Math.exp(-az / 0.06); // cruza el centro sin arista
  let d = smax(az - ancho(x, y), x - leer(frente, y, z), 0.05);
  d = smax(d, leer(atras, y, z) - x, 0.05);
  const cabina = smax((x - leer(parabrisas, y, z)) * 0.52, y - leer(techo, x, z), 0.085);
  d = smax(d, smin((y - leer(cofre, x, z)) * 0.95, cabina, 0.03), 0.075);
  return smax(d, suelo(x) - y, 0.04);
}

export function normal(x: number, y: number, z: number): V3 {
  const e = 0.0015, a = campo(x + e, y, z) - campo(x - e, y, z), b = campo(x, y + e, z) - campo(x, y - e, z), c = campo(x, y, z + e) - campo(x, y, z - e), l = Math.hypot(a, b, c) || 1;
  return [a / l, b / l, c / l];
}

/** Avanza por el rayo desde afuera hasta tocar la chapa. */
function tocar(o: V3, d: V3, desde: number, hasta: number): V3 {
  const en = (t: number) => campo(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t);
  let a = desde, fa = en(a), b = a, fb = fa;
  while (fb > 0 && b > hasta) { a = b; fa = fb; b -= Math.max(0.012, Math.min(0.08, fb * 0.7)); fb = en(b); }
  for (let i = 0; i < 22 && Math.abs(a - b) > 1e-6; i++) {
    let m = i % 3 === 2 ? (a + b) / 2 : a + ((b - a) * fa) / (fa - fb);
    if (!(m <= a && m >= b)) m = (a + b) / 2;
    const f = en(m);
    if (f > 0) { a = m; fa = f; } else { b = m; fb = f; }
  }
  const t = (a + b) / 2;
  return [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
}

// --- Mapas: cómo se dibuja en plano sobre cada zona ---
// «muro» recorre el contorno del carro visto desde arriba: frente, esquina, costado, esquina y cola.
const F = { x: 1.55, z: 0.36, r: 0.50 }, A = { x: -1.80, z: 0.40, r: 0.45 };
export const S1 = F.z, S2 = S1 + (F.r * Math.PI) / 2, S3 = S2 + (F.x - A.x), S4 = S3 + (A.r * Math.PI) / 2, S5 = S4 + A.z;
/** Posición en el muro de un punto del costado, dado por su x. */
export const lado = (x: number) => S2 + (F.x - x);
/** Esquinas: 0 mira al costado; 90, al frente o atrás. */
export const esquinaF = (g: number) => S2 - (F.r * g * Math.PI) / 180;
export const esquinaA = (g: number) => S3 + (A.r * g * Math.PI) / 180;
export const cola = (z: number) => S5 - z;

export type Mapa = 'muro' | 'arriba';
export function punto(mapa: Mapa, u: number, v: number): V3 {
  if (mapa === 'arriba') return tocar([u, 0, v], [0, 1, 0], 1.95, 0.2);
  if (u <= S1) return tocar([0, v, u], [1, 0, 0], 2.7, 0.2);
  if (u < S2) { const g = (u - S1) / F.r; return tocar([F.x, v, F.z], [Math.cos(g), 0, Math.sin(g)], 1.25, 0); }
  if (u <= S3) return tocar([F.x - (u - S2), v, 0], [0, 0, 1], 1.15, 0.05);
  if (u < S4) { const g = (u - S3) / A.r; return tocar([A.x, v, A.z], [-Math.sin(g), 0, Math.cos(g)], 1.1, 0); }
  return tocar([0, v, S5 - u], [-1, 0, 0], 2.7, 0.2);
}
/** Al revés: qué punto del muro toca una posición del espacio. */
export function enMuro([x, y, zz]: V3): P2 {
  const z = Math.abs(zz);
  if (x >= F.x && z <= F.z) return [z, y];
  if (x >= F.x) return [S1 + F.r * Math.atan2(z - F.z, x - F.x), y];
  if (x >= A.x) return [lado(x), y];
  if (z >= A.z) return [S3 + A.r * Math.atan2(A.x - x, z - A.z), y];
  return [S5 - z, y];
}
