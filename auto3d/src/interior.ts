// El interior que se ve por los vidrios y al abrir las puertas: tablero, timón de tres radios, pantalla, consola y asientos.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { V3 } from './forma.ts';

export function crearInterior(cab: T.Group): { volante: T.Group; cinturon: T.Mesh } {
  const mat = (color: number, roughness: number, metalness = 0, mas: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...mas });
  const duro = mat(0x1d2023, 0.85), cuero = mat(0x2a2d31, 0.62), costura = mat(0x34383d, 0.7), negro = mat(0x0c0d0e, 0.5), plata = mat(0xa9adad, 0.35, 0.7), vidrio = mat(0x0a1016, 0.08, 0.2, { emissive: 0x16324a, emissiveIntensity: 0.55 });
  /** Caja de cantos redondeados; `rot` la inclina hacia atrás. */
  const caja = (w: number, h: number, d: number, donde: V3, m: T.Material, r = 0.03, rot = 0, padre: T.Object3D = cab) => {
    const g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w * 0.49, h * 0.49, d * 0.49));
    const o = new T.Mesh(g, m); o.position.set(...donde); o.rotation.z = rot; padre.add(o); return o;
  };
  caja(2.6, 0.06, 1.44, [-0.55, 0.36, 0], duro, 0.02);

  // Tablero en capas: cornisa, franja plateada larga y repisa acolchada que va de la consola al copiloto
  caja(0.38, 0.14, 1.36, [0.750, 0.985, 0], duro, 0.06, -0.03); caja(0.22, 0.28, 1.36, [0.74, 0.86, 0], duro, 0.06, 0.18);
  caja(0.030, 0.026, 0.86, [0.608, 0.992, 0.22], plata, 0.010); caja(0.10, 0.10, 0.92, [0.600, 0.885, 0.20], cuero, 0.045, 0.12); caja(0.16, 0.16, 0.50, [0.66, 0.735, 0.40], duro, 0.04, 0.2);
  for (const z of [-0.655, 0.655]) { const a = new T.Mesh(new T.TorusGeometry(0.046, 0.010, 10, 32), plata); a.rotation.y = Math.PI / 2; a.position.set(0.598, 0.955, z); cab.add(a); const b = new T.Mesh(new T.CircleGeometry(0.044, 28), negro); b.rotation.y = -Math.PI / 2; b.position.set(0.600, 0.955, z); cab.add(b); }
  // Centro: pantalla entre dos salidas de aire, y los mandos del clima
  caja(0.05, 0.150, 0.42, [0.602, 0.935, 0.02], negro, 0.018, 0.10); caja(0.008, 0.088, 0.155, [0.572, 0.940, 0.02], vidrio, 0.003, 0.10);
  for (const z of [-0.145, 0.185]) { caja(0.014, 0.108, 0.060, [0.574, 0.938, z], plata, 0.006, 0.10); for (const d of [-0.016, 0, 0.016]) caja(0.016, 0.090, 0.004, [0.571, 0.938, z + d], negro, 0.002, 0.10); }
  caja(0.04, 0.052, 0.24, [0.565, 0.822, 0.02], negro, 0.014, 0.25); for (const z of [-0.070, 0.110]) { const p = new T.Mesh(new T.CylinderGeometry(0.018, 0.020, 0.018, 24), plata); p.rotation.z = Math.PI / 2 + 0.25; p.position.set(0.540, 0.822, z); cab.add(p); }
  // Consola, palanca y apoyabrazos
  caja(0.95, 0.22, 0.23, [0.10, 0.55, 0], duro, 0.05); caja(0.20, 0.020, 0.13, [0.36, 0.668, 0], negro, 0.008); caja(0.38, 0.11, 0.20, [-0.14, 0.705, 0], cuero, 0.04);
  { const v = new T.Mesh(new T.CylinderGeometry(0.008, 0.010, 0.11, 12), plata); v.position.set(0.36, 0.725, 0); v.rotation.z = 0.12; const p = new T.Mesh(new T.CapsuleGeometry(0.021, 0.038, 6, 16), plata); p.position.set(0.352, 0.800, 0); p.rotation.z = 0.12; cab.add(v, p); }

  // Asientos con costados y apoyacabezas
  for (const z of [0.36, -0.36]) {
    caja(0.52, 0.13, 0.34, [0.02, 0.600, z], cuero, 0.05, 0.12); caja(0.12, 0.60, 0.33, [-0.310, 0.920, z], cuero, 0.05, 0.22); caja(0.095, 0.175, 0.26, [-0.420, 1.290, z], cuero, 0.045, 0.12);
    for (const s of [1, -1]) { caja(0.50, 0.17, 0.085, [0.01, 0.605, z + s * 0.205], costura, 0.05, 0.12); caja(0.17, 0.54, 0.085, [-0.285, 0.900, z + s * 0.200], costura, 0.06, 0.22); const v = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 0.12, 8), plata); v.position.set(-0.395, 1.215, z + s * 0.055); v.rotation.z = 0.15; cab.add(v); }
  }
  caja(0.50, 0.15, 1.17, [-0.92, 0.62, 0], cuero, 0.06, 0.08);
  for (const [z, w] of [[0.335, 0.55], [-0.28, 0.65]] as const) caja(0.14, 0.56, w, [-1.20, 0.92, z], cuero, 0.06, 0.24);
  for (const z of [0.40, 0, -0.40]) caja(0.075, z ? 0.145 : 0.09, 0.22, [-1.290, z ? 1.245 : 1.205, z], cuero, 0.040, 0.15);
  caja(0.70, 0.05, 1.02, [-1.72, 0.70, 0], duro, 0.02); caja(0.42, 0.012, 1.00, [-1.52, 1.045, 0], duro, 0.005);

  // Timón: aro forrado, centro con bolsa de aire y tres radios, el de abajo plateado en V
  const volante = new T.Group(); volante.name = 'volante'; volante.position.set(0.455, 0.955, -0.36); volante.rotation.set(0, 0, 0.42); cab.add(volante);
  {
    const poner = (g: T.BufferGeometry, m: T.Material, p: V3 = [0, 0, 0]) => { const o = new T.Mesh(g, m); o.position.set(...p); volante.add(o); return o; };
    poner(new T.TorusGeometry(0.183, 0.0165, 14, 56).rotateY(Math.PI / 2), negro);
    const c = poner(new T.SphereGeometry(0.066, 24, 16), duro, [0.012, -0.006, 0]); c.scale.set(0.50, 0.92, 1.15);
    for (const s of [1, -1]) { poner(new T.BoxGeometry(0.018, 0.046, 0.105), negro, [0.008, 0.006, s * 0.118]); const v = poner(new T.BoxGeometry(0.014, 0.140, 0.018), plata, [0.006, -0.105, s * 0.038]); v.rotation.x = s * 0.20; }
    poner(new T.BoxGeometry(0.013, 0.030, 0.060), plata, [0.006, -0.162, 0]);
    const o = poner(new T.TorusGeometry(1, 0.10, 8, 32).rotateY(Math.PI / 2), plata, [-0.021, 0, 0]); o.scale.set(0.02, 0.0125, 0.0185);
    poner(new T.CylinderGeometry(0.032, 0.045, 0.26, 18).rotateZ(Math.PI / 2), negro, [0.14, 0, 0]);
  }
  caja(0.16, 0.13, 0.34, [0.640, 1.045, -0.36], duro, 0.055, -0.1);
  for (const z of [-0.430, -0.310]) { const r = new T.Mesh(new T.CircleGeometry(0.044, 32), vidrio); r.rotation.y = -Math.PI / 2; r.rotation.z = 0; r.position.set(0.5575, 1.035, z); cab.add(r); }

  // Techo, parantes y espejo retrovisor
  { const e = new T.Mesh(new T.CapsuleGeometry(0.030, 0.17, 6, 16), negro); e.rotation.x = Math.PI / 2; e.scale.set(0.45, 1, 1); e.position.set(0.385, 1.425, 0); cab.add(e); const b = new T.Mesh(new T.CylinderGeometry(0.007, 0.007, 0.08, 8), negro); b.position.set(0.415, 1.470, 0); b.rotation.z = -0.6; cab.add(b);  }

  // Cinturón del conductor
  const correa = mat(0x9aa1a6, 0.8, 0, { side: T.DoubleSide }), camino = new T.CatmullRomCurve3([new T.Vector3(-0.36, 1.335, -0.655), new T.Vector3(-0.30, 1.20, -0.555), new T.Vector3(-0.165, 0.96, -0.36), new T.Vector3(-0.10, 0.72, -0.17)]);
  const cinturon = new T.Mesh(new T.TubeGeometry(camino, 24, 0.009, 6), correa); cinturon.name = 'cinturon'; cab.add(cinturon);
  return { volante, cinturon };
}
