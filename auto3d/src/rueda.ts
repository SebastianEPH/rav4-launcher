// La rueda de 18 pulgadas de la RAV4 2013: cinco pares de rayos en V. El lado que se ve mira a +z.
import * as T from 'three';
import { ALTO_EJE, RUEDA, type P2 } from './forma.ts';
import { armar } from './malla.ts';

const torno = (p: P2[], m: T.Material, n = 96) => { const g = new T.LatheGeometry(p.map(([r, z]) => new T.Vector2(r, z)), n); g.rotateX(Math.PI / 2); const o = new T.Mesh(g, m); o.castShadow = true; return o; };

/** El neumático no gira con el aro: abajo va aplastado contra el piso. */
export function neumatico(goma: T.Material, surco: T.Material): T.Group {
  const g = new T.Group(), R = RUEDA, medio: P2[] = [[0.236, 0.098], [0.246, 0.108], [0.262, 0.1145], [0.290, 0.1175], [0.316, 0.1165], [0.334, 0.112], [0.345, 0.106], [0.3525, 0.098], [R - 0.0025, 0.086], [R, 0.070], [R, 0.052], [R - 0.008, 0.050], [R - 0.008, 0.044], [R, 0.042], [R, 0.018], [R - 0.008, 0.016], [R - 0.008, 0.010], [R, 0.008]];
  const baja = (y: number) => { const t = (-y - 0.27) / (R - 0.27); return t > 0 ? -0.27 - (ALTO_EJE - 0.27) * t * (1.31 - 0.31 * t) : y; }; // el peso del carro lo aplasta un poco abajo
  const aplastar = (q: T.BufferGeometry) => { const p = q.getAttribute('position'); for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) * (1 + 0.05 * T.MathUtils.smoothstep(-y, 0.24, ALTO_EJE))); p.setY(i, baja(y)); } };
  const caucho = torno([...medio.map(([r, z]): P2 => [r, -z]), ...[...medio].reverse()], goma, 120); aplastar(caucho.geometry); g.add(caucho);
  // Cortes de la banda de rodadura
  const pos: number[] = [], nor: number[] = [], idx: number[] = [], N = 76;
  for (let i = 0; i < N; i++) for (const s of [1, -1]) {
    const a = ((i + (s > 0 ? 0 : 0.5)) * Math.PI * 2) / N, k = pos.length / 3;
    for (const [da, z, r] of [[-0.006, 0.058, R + 0.0006], [0.006, 0.058, R + 0.0006], [0.012, 0.092, R - 0.0035], [0.0, 0.092, R - 0.0035]] as const) { pos.push(Math.cos(a + da) * r, baja(Math.sin(a + da) * r), s * z); nor.push(Math.cos(a), Math.sin(a), 0); }
    if (s > 0) idx.push(k, k + 1, k + 2, k, k + 2, k + 3); else idx.push(k, k + 2, k + 1, k, k + 3, k + 2);
  }
  g.add(new T.Mesh(armar(pos, nor, idx), surco));
  return g;
}

export function aro(aluminio: T.Material, disco: T.Material, negro: T.Material): T.Group {
  const g = new T.Group();
  g.add(torno([[0.226, -0.10], [0.236, -0.099], [0.238, -0.09], [0.218, -0.07], [0.212, 0.0], [0.216, 0.052], [0.222, 0.074], [0.230, 0.088], [0.238, 0.098], [0.2425, 0.1045], [0.2405, 0.1085], [0.2355, 0.1075], [0.231, 0.100], [0.2255, 0.089], [0.217, 0.078], [0.206, 0.066]], aluminio));
  // Cada rayo se arma a lo largo del radio con una sección de cresta y lomo cóncavo
  const pos: number[] = [], idx: number[] = [], NR = 18, corte: P2[] = [[-1.08, -0.034], [-1, -0.0075], [-0.80, -0.0004], [-0.66, 0.0], [-0.25, -0.0042], [0.30, -0.0040], [0.68, 0.0002], [0.82, 0.0002], [1, -0.0070], [1.08, -0.034]];
  for (let k = 0; k < 5; k++) for (const s of [1, -1]) {
    const base = pos.length / 3, eje = ((70 + k * 72) * Math.PI) / 180;
    for (let i = 0; i <= NR; i++) {
      const t = i / NR, r = 0.050 + 0.180 * t, abre = ((9.2 + 6.4 * t ** 0.8) * Math.PI) / 180, ancho = 0.0215 + 0.0030 * t + 0.0075 * T.MathUtils.smoothstep(t, 0.42, 1.0);
      const alto = 0.079 - 0.006 * Math.sin(Math.PI * t) + 0.018 * t ** 2.4;
      for (const [q, h] of corte) { const lado = q * ancho, a = eje + s * abre, x = Math.cos(a) * r - Math.sin(a) * lado, y = Math.sin(a) * r + Math.cos(a) * lado; pos.push(x, y, alto + h * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t * 1.15)))); }
    }
    const M = corte.length;
    for (let i = 0; i < NR; i++) for (let j = 0; j < M - 1; j++) { const a = base + i * M + j, b = a + M; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const rayos = armar(pos, new Array<number>(pos.length).fill(0), idx); rayos.computeVertexNormals();
  const m = new T.Mesh(rayos, aluminio); m.castShadow = true; g.add(m);
  g.add(torno([[0.094, 0.040], [0.088, 0.058], [0.078, 0.0685], [0.058, 0.0750], [0.040, 0.079], [0.030, 0.081], [0.0005, 0.081]], aluminio, 60));
  g.add(torno([[0.0295, 0.080], [0.0285, 0.0855], [0.022, 0.0880], [0.0005, 0.0885]], disco, 40));
  { // Emblema de la tapa
    const anillo = (a: number, b: number, y: number) => { const o = new T.Mesh(new T.TorusGeometry(1, 0.10, 6, 32), aluminio); o.scale.set(a, b, 0.012); o.position.set(0, y, 0.0885); g.add(o); };
    anillo(0.0165, 0.0165, 0); // tapa lisa, sin marca
  }
  for (let i = 0; i < 5; i++) {
    const a = ((34 + i * 72) * Math.PI) / 180, x = Math.cos(a) * 0.0572, y = Math.sin(a) * 0.0572;
    const hoyo = new T.Mesh(new T.CircleGeometry(0.0165, 24), negro); hoyo.position.set(x, y, 0.0790); g.add(hoyo);
    const t = new T.CylinderGeometry(0.0095, 0.0105, 0.018, 6); t.rotateX(Math.PI / 2); t.translate(x, y, 0.083); g.add(new T.Mesh(t, disco));
  }
  const freno = new T.CylinderGeometry(0.150, 0.150, 0.024, 56); freno.rotateX(Math.PI / 2); freno.translate(0, 0, 0.012); g.add(new T.Mesh(freno, disco));
  const fondo = new T.CircleGeometry(0.215, 48); fondo.translate(0, 0, -0.03); g.add(new T.Mesh(fondo, negro));
  return g;
}
