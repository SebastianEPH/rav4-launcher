// Parte del exportador: qué puntos del carro se ven desde cada ángulo. Corre en varios hilos a la vez (ver exportar.ts).
import { parentPort, workerData } from 'node:worker_threads';

const { sombra, puntos, esRueda, vistas, RUMBOS, CORTES, PX } = workerData, N = puntos.length / 3, zb = new Float32Array(PX * PX), X = new Float32Array(sombra.length / 3), Y = X.slice(), W = X.slice();
const punto = new Uint32Array(N * 3), rueda = new Uint32Array(12), CUATRO = [[1.33, 0.785], [1.33, -0.785], [-1.33, 0.785], [-1.33, -0.785]];
for (const [a, h, lejos] of vistas) {
  const f = (a * 2 * Math.PI) / RUMBOS, g = (h * Math.PI) / 180, ex = Math.cos(f) * Math.cos(g) * lejos, ey = Math.max(0.12, Math.sin(g) * lejos + 0.72), ez = -Math.sin(f) * Math.cos(g) * lejos;
  const ld = Math.hypot(ex, 0.72 - ey, ez), dx = -ex / ld, dy = (0.72 - ey) / ld, dz = -ez / ld, lr = Math.hypot(dx, dz), rx = -dz / lr, rz = dx / lr, ux = -rz * dy, uy = rz * dx - rx * dz, uz = rx * dy, k = ((PX / 2) * lejos * 0.9) / 2.75;
  for (let i = 0, j = 0; i < X.length; i++, j += 3) { const x = sombra[j] - ex, y = sombra[j + 1] - ey, z = sombra[j + 2] - ez, w = x * dx + y * dy + z * dz; W[i] = w; X[i] = PX / 2 + ((x * rx + z * rz) / w) * k; Y[i] = PX / 2 + ((x * ux + y * uy + z * uz) / w) * k; }
  zb.fill(1e9);
  for (let i = 0; i < X.length; i += 3) {
    const x0 = X[i], x1 = X[i + 1], x2 = X[i + 2], y0 = Y[i], y1 = Y[i + 1], y2 = Y[i + 2], w0 = W[i], w1 = W[i + 1], w2 = W[i + 2]; if (w0 < 0.3 || w1 < 0.3 || w2 < 0.3) continue;
    const ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(ar) < 1e-6) continue;
    const ya = Math.max(0, Math.ceil(Math.min(y0, y1, y2))), yb = Math.min(PX - 1, Math.floor(Math.max(y0, y1, y2))), xa = Math.max(0, Math.ceil(Math.min(x0, x1, x2))), xb = Math.min(PX - 1, Math.floor(Math.max(x0, x1, x2)));
    for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
      const b = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / ar, c = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / ar; if (b < 0 || c < 0 || b + c > 1) continue;
      const w = w0 + b * (w1 - w0) + c * (w2 - w0); if (w < zb[y * PX + x]) zb[y * PX + x] = w;
    }
  }
  // Se ve si nada lo tapa en su sitio o justo al lado: con holgura, para no dejar huecos
  const libre = (px, py, pz) => {
    const x = px - ex, y = py - ey, z = pz - ez, w = x * dx + y * dy + z * dz, i = Math.round(PX / 2 + ((x * rx + z * rz) / w) * k), j = Math.round(PX / 2 + ((x * ux + y * uy + z * uz) / w) * k); if (i < 1 || j < 1 || i > PX - 2 || j > PX - 2) return true;
    const o = j * PX + i; return w <= Math.max(zb[o], zb[o - 1], zb[o + 1], zb[o - PX], zb[o + PX]) + 0.012;
  };
  const m = [0, 0, 0]; for (let c = 0; c < CORTES.length - 1; c++) if (h >= CORTES[c] - 1 && h <= CORTES[c + 1] + 1) for (const b of [a, (a + RUMBOS - 1) % RUMBOS]) { const s = c * RUMBOS + b; m[s >> 5] |= 1 << (s & 31); }
  for (let i = 0; i < N; i++) if (!esRueda[i] && libre(puntos[i * 3], puntos[i * 3 + 1], puntos[i * 3 + 2])) { punto[i * 3] |= m[0]; punto[i * 3 + 1] |= m[1]; punto[i * 3 + 2] |= m[2]; }
  CUATRO.forEach(([x, z], n) => { let v = false; for (let t = 0; t < 24 && !v; t++) for (const q of [-0.1, 0, 0.1]) for (const r of [0.15, 0.3, 0.35]) v ||= libre(x + Math.cos(t * 0.262) * r, 0.337 + Math.sin(t * 0.262) * r * 0.9, z + q); if (v) for (let j = 0; j < 3; j++) rueda[n * 3 + j] |= m[j]; });
}
parentPort.postMessage({ punto, rueda });
