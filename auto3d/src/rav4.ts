// La RAV4 2013 pieza por pieza. Cada parte que se mueve o se ilumina es un grupo propio con su nombre.
import * as T from 'three';
import { ALTO_EJE, cola, EJE, normal, punto, TROCHA, type P2, type V3 } from './forma.ts';
import { crearInterior } from './interior.ts';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { arco, armar, curva, dentro, encoger, entre, espejo, juntar, lomo, pieza, pozo, redondo, repartir, type Recorte } from './malla.ts';
import { aro, neumatico } from './rueda.ts';
import { TRAZO } from './trazos.ts';

// Las líneas largas se dibujaron punto por punto: aquí se suavizan para que no se vean quebradas
const LARGAS = ['cofreFrente', 'faroArriba', 'faroAbajo', 'bocaTecho', 'cuerno', 'esquinaNegra', 'bocaPiso', 'boca2Techo', 'boca2Piso', 'molduraA', 'juntaAla', 'juntaCofre', 'parabrisasLado', 'parabrisasArriba', 'puertaFrente', 'marcoFrente', 'marcoTras', 'marcoFijo', 'pilarB', 'puertaTras', 'arcoT', 'arcoTd', 'arcoF', 'arcoFd', 'cromo', 'cromoFijo', 'stopArriba', 'stopAbajo', 'stop2Arriba', 'stop2Abajo', 'lunetaLado', 'lunetaAbajo', 'portonAbajo', 'parachT', 'parachBajo'] as const;
const t = { ...TRAZO }; for (const k of LARGAS) t[k] = curva(TRAZO[k], 3);
t.parabrisasArriba = Array.from({ length: 13 }, (_, i): P2 => { const z = 0.594 * (1 - i / 12); return [0.349 - 0.036 * z * z, z]; }); // visto casi de canto en las fotos: se toma la curva media

const MARCAS = false; // la app no muestra el modelo ni la marca del auto
const JUNTA = 0.0026, MEDIO = -JUNTA; // las piezas que cruzan el centro se pasan un poco para que no quede una raya
const CENTRO = cola(MEDIO); // el medio de la cola
const rev = (p: P2[]) => [...p].reverse();
const en = (p: P2[], f: (u: number, v: number) => boolean) => p.filter(([u, v]) => f(u, v));

export interface Modelo {
  raiz: T.Group;
  puertas: Record<'puerta_di' | 'puerta_dd' | 'puerta_ti' | 'puerta_td' | 'maletera' | 'cofre', { nodo: T.Group; eje: 'y' | 'z'; abierta: number }>;
  ruedas: T.Group[];
  luces: Record<string, T.MeshStandardMaterial>;
  /** Centro de cada luz del lado derecho, para poner los destellos. */
  focos: Record<string, V3[]>;
  cinturon: T.Mesh;
  pintura: T.MeshPhysicalMaterial;
  volante: T.Group;
  mica: T.Material;
}

export function crearRav4(): Modelo {
  // --- Materiales ---
  const pintura = new T.MeshPhysicalMaterial({ color: 0xe3e7e7, metalness: 0.0, roughness: 0.46, clearcoat: 1, clearcoatRoughness: 0.04 });
  const plastico = new T.MeshStandardMaterial({ color: 0x2e3134, roughness: 0.68 }), negro = new T.MeshStandardMaterial({ color: 0x08090a, roughness: 0.6 }), brilloNegro = new T.MeshPhysicalMaterial({ color: 0x0b0c0e, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 });
  const vidrio = new T.MeshPhysicalMaterial({ color: 0x0c1417, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.42, clearcoat: 1, clearcoatRoughness: 0, side: T.DoubleSide, depthWrite: false });
  const vidrioOscuro = vidrio.clone(); vidrioOscuro.opacity = 0.80;
  const cromo = new T.MeshStandardMaterial({ color: 0xf1f4f5, metalness: 0.86, roughness: 0.2, emissive: 0x3a3f42, emissiveIntensity: 0.5 }), aluminio = new T.MeshStandardMaterial({ color: 0xc9ced1, metalness: 0.85, roughness: 0.34 }), plata = new T.MeshStandardMaterial({ color: 0x9a9fa2, metalness: 0.55, roughness: 0.42 });
  const interior = new T.MeshStandardMaterial({ color: 0x15181a, roughness: 0.95, side: T.BackSide }), tela = new T.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.95 });
  const goma = new T.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.9 }), disco = new T.MeshStandardMaterial({ color: 0x8b9092, metalness: 0.85, roughness: 0.42 });
  const mica = new T.MeshPhysicalMaterial({ color: 0x93a5b0, roughness: 0.02, transparent: true, opacity: 0.09, clearcoat: 1, clearcoatRoughness: 0, depthWrite: false });
  const reflector = new T.MeshStandardMaterial({ color: 0xcdd3d6, metalness: 0.9, roughness: 0.24 }), humo = new T.MeshStandardMaterial({ color: 0x3a4045, metalness: 0.7, roughness: 0.4 });
  const foco = (color: number, brillo: number, base = color, rug = 0.18) => new T.MeshPhysicalMaterial({ color: base, emissive: color, emissiveIntensity: 0, roughness: rug, clearcoat: 1, clearcoatRoughness: 0.05, userData: { brillo } });
  const sombra = new T.MeshBasicMaterial({ color: 0x050607 });
  const luces: Record<string, T.MeshStandardMaterial> = {
    baja: foco(0xf4f8ff, 9, 0x2b343c, 0.03), alta: foco(0xf4f8ff, 5, 0xc4ccd0, 0.16), dia: foco(0xffffff, 5, 0xaab2b7), posicion: foco(0xffa040, 3, 0xd0701c), niebla: foco(0xfff6e2, 5, 0xc4ccd0, 0.16),
    giroIzq: foco(0xff8a00, 6, 0xc98a4c), giroDer: foco(0xff8a00, 6, 0xc98a4c), cola: foco(0xff1a12, 0.9, 0x72060b), freno: foco(0xff140c, 6.5, 0x9c0c12), reversa: foco(0xffffff, 5, 0xdadfe1), tercera: foco(0xff140c, 6, 0x7a1a1c),
  };
  for (const m of [luces.alta!, luces.niebla!]) { m.metalness = 0.85; m.flatShading = true; m.side = T.DoubleSide; } // cuencos espejados en facetas
  const focos: Record<string, V3[]> = {};

  const raiz = new T.Group();
  const nodo = (nombre: string, padre: T.Object3D = raiz, donde: V3 = [0, 0, 0]) => { const g = new T.Group(); g.name = nombre; g.position.set(...donde); padre.add(g); return g; };
  const poner = (g: T.BufferGeometry, m: T.Material, padre: T.Object3D = raiz, forro = false): T.Mesh => {
    // Las juntas entre piezas fijas se ven oscuras; lo que se abre lleva el canto pintado, que se ve al abrirlo
    const o = new T.Mesh(g, g.groups.length && m === pintura && padre === raiz ? [m, sombra] : m); o.castShadow = !m.transparent; o.receiveShadow = !m.transparent; if (m.transparent) o.renderOrder = 2;
    // Los grupos que giran tienen su eje corrido: la geometría se da siempre en coordenadas del carro
    o.position.copy(padre.position).negate(); padre.add(o);
    if (forro) { const f = new T.Mesh(g, interior); f.position.copy(o.position); f.castShadow = true; padre.add(f); }
    return o;
  };
  type Dos = [T.Object3D, T.Object3D];
  /** Pieza en los dos lados; `donde` dice a qué grupo va cada uno. */
  const par = (r: Recorte, m: T.Material | [T.Material, T.Material], donde: Dos = [raiz, raiz], forro = false) => {
    const g = pieza(r), [d, i] = Array.isArray(m) ? m : [m, m];
    return [poner(g, d, donde[0], forro), poner(espejo(g), i, donde[1], forro)] as const;
  };
  const doble = (g: T.BufferGeometry, m: T.Material | [T.Material, T.Material], donde: Dos = [raiz, raiz]) => { const [d, i] = Array.isArray(m) ? m : [m, m]; poner(g, d, donde[0]); poner(espejo(g), i, donde[1]); };
  const chapa = (borde: P2[], mas: Partial<Recorte> = {}, m: T.Material = pintura, donde?: Dos) => par({ borde: encoger(borde, JUNTA), ...mas, ...(mas.huecos && { huecos: mas.huecos.map(h => encoger(h, -JUNTA)) }) }, m, donde, m === pintura || m === plastico);
  const prom = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  /** Del muro a planta. */
  const planta = (p: P2[]): P2[] => p.map(([u, v]) => { const q = punto('muro', u, v); return [q[0], q[2]]; });
  /** Tira angosta que sigue una línea: filos, burletes y juntas. */
  const tira = (linea: P2[], ancho: number, m: T.Material | [T.Material, T.Material], mas: Partial<Recorte> = {}, donde?: Dos) => {
    const n = linea.length, perp = linea.map((_, i): P2 => { const a = linea[Math.max(0, i - 1)]!, b = linea[Math.min(n - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const corre = (s: number) => linea.map((p, i): P2 => [p[0] + perp[i]![0] * s, p[1] + perp[i]![1] * s]);
    return par({ borde: [...corre(ancho / 2), ...rev(corre(-ancho / 2))], paso: Math.max(0.014, ancho), canto: 0.006, ...mas }, m, donde);
  };

  // --- Líneas que comparten varias piezas ---
  /** Hasta dónde se recorta desde el costado; de ahí para arriba la chapa se recorta desde el techo. */
  const cresta = (u: number, desde: number) => { let y = desde; while (y < 1.66 && normal(...punto('muro', u, y))[1] < 0.72) y += 0.004; return y; };
  const filoCofre: P2[] = [...en(t.faroArriba, u => u <= 0.9745).slice(1), ...en(t.cofreFrente, u => u < 0.45 && u > 0.01), [MEDIO, 0.902]];
  const ala: P2[] = [...en(t.juntaAla, u => u < 1.115), [1.128, 0.780]];
  const arcoFfrente: P2[] = [...en(t.arcoF, u => u < 1.11), [1.128, 0.780]], arcoFatras: P2[] = [[1.128, 0.780], ...en(t.arcoF, u => u > 1.135)];
  const limite: P2[] = [[MEDIO, 0.674], ...en(t.bocaTecho, u => u > 0.01), ...t.cuerno.slice(1, -1), ...en(t.esquinaNegra, u => u > 0.75 && u < 0.92), [0.927, 0.425]]; // borde entre la pintura y el plástico negro
  const arcoTpuerta = en(t.arcoT, u => u < 3.93), arcoTatras: P2[] = [[3.944, 0.873], ...en(t.arcoT, u => u > 3.95)];
  const atrasPuerta: P2[] = [...en(t.puertaTras, (_, v) => v > 0.88), [3.944, 0.873]];
  const canal: P2[] = [[0.336, 0.594], [0.20, 0.571], [0.0, 0.555], [-0.4, 0.541], [-0.9, 0.525], [-1.3, 0.505], [-1.6, 0.482], [-1.748, 0.466]]; // canaleta donde van las barras

  // --- Guardafangos y capó ---
  /** Borde del parabrisas a lo largo de x: la chapa del costado llega hasta él y no más. */
  const zVidrio = (x: number) => { const p = t.parabrisasLado; let i = 0; while (i < p.length - 2 && x > p[i + 1]![0]) i++; const [a, b] = [p[i]!, p[i + 1]!]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0]))); };
  const hastaVidrio = (u: number, y: number) => { for (;;) { const q = punto('muro', u, y); if (q[0] < 0.337 || q[2] > zVidrio(q[0]) + 0.007 || y < 1.1) return y; y -= 0.004; } };
  const pilarPie: P2[] = [[1.803, hastaVidrio(1.803, 1.20)], ...t.pilarPie.slice(1)];
  const lomoAla: P2[] = []; for (const u of [1.02, 1.07, 1.12, 1.17, 1.22, 1.27, 1.32, 1.37, 1.42, 1.47, 1.52, 1.57, 1.62, 1.67, 1.71, 1.745, 1.775, 1.797]) lomoAla.push([u, hastaVidrio(u, cresta(u, 0.93))]);
  chapa([...t.puertaFrente, ...rev(arcoFatras), ...rev(ala), ...en(t.faroAtras, u => u > 0.87), [1.022, 0.995], [0.985, 0.992], ...lomoAla, ...pilarPie], { canto: 0 });
  const juntaC = t.juntaCofre, cofreEsq = juntaC.at(-1)!;
  const lomoP = planta(lomoAla);
  par({ mapa: 'arriba', borde: [...juntaC.map(([x, z]): P2 => [x, z + JUNTA]), [0.985, 0.734], [0.912, 0.7455], ...rev(lomoP).map(([x, z]): P2 => [x, z + 0.012])], salto: 0.0012, paso: 0.016, canto: 0 }, pintura, undefined, true);
  const cofreCola: P2[] = [[1.165, MEDIO], [1.163, 0.12], [1.157, 0.27], [1.146, 0.42], [1.128, 0.56], [1.104, 0.65], [1.080, 0.70], cofreEsq];
  const cofreN = nodo('cofre', raiz, [1.02, 1.11, 0]);
  const filoP = planta(filoCofre);
  chapa([...cofreCola, ...rev(juntaC).slice(1), ...filoP.slice(1)], { mapa: 'arriba', canto: 0.02, paso: 0.028 }, pintura, [cofreN, cofreN]);
  tira([[0.974, 0.990], ...filoCofre.slice(1)], 0.007, negro, { salto: 0.0008, canto: 0 });
  // Panel negro al pie del parabrisas
  const pieVidrio: P2[] = [[1.075, 0], [1.070, 0.15], [1.055, 0.32], [1.030, 0.48], [0.995, 0.61], [0.955, 0.70], [0.911, 0.744]];
  par({ mapa: 'arriba', borde: [...cofreCola.map(([x, z]): P2 => [x + 0.012, z]), [0.985, 0.732], [0.918, 0.741], ...rev(pieVidrio).map(([x, z]): P2 => [x - 0.008, z])], salto: -0.0015, canto: 0, paso: 0.03 }, negro);

  // --- Frente ---
  const nicho = redondo(encoger(t.nicho.slice(0, -1), 0), 0.014);
  chapa([[MEDIO, 0.902], ...rev(en(t.cofreFrente, u => u > 0.01 && u < 0.15)), ...t.parrillaPico, ...t.parrillaAbajo.slice(1, -1), ...t.faroAbajo, ...ala.slice(1), ...rev(arcoFfrente).slice(1), ...rev(limite).slice(1)], { huecos: [nicho], canto: 0.02, paso: 0.026 });
  // Parachoques negro mate en trapecio, con sus dos bocas
  const piso1 = en(t.bocaPiso, u => u > 0.01), techo2 = en(t.boca2Techo, u => u > 0.01), piso2 = en(t.boca2Piso, u => u > 0.01);
  const bajoNegro: P2[] = [[0.932, 0.297], [0.880, 0.284], [0.800, 0.280], [0.720, 0.278], [0.660, 0.284], [0.600, 0.305], [0.545, 0.340], [0.40, 0.346], [0.2, 0.346], [MEDIO, 0.346]];
  chapa([...limite.slice(limite.findIndex(([u]) => u > 0.44)), ...bajoNegro, [MEDIO, 0.408], ...rev(piso2), ...rev(techo2).slice(1), [MEDIO, 0.476], [MEDIO, 0.593], ...rev(piso1)], { salto: -0.003, canto: 0.03, paso: 0.02, relieve: lomo(0.004, 0.010), anillos: [0.002, 0.005, 0.010] }, plastico);
  // Fondo oscuro detrás de las dos bocas
  for (const [ancho2, y0, y1] of [[0.52, 0.560, 0.725], [0.58, 0.385, 0.500]] as const) doble(entre(Array.from({ length: 5 }, (_, j) => Array.from({ length: 25 }, (_, i): V3 => { const p = punto('muro', (ancho2 * i) / 24, y0 + ((y1 - y0) * j) / 4), n = normal(...p); return [p[0] - n[0] * 0.055, p[1] - n[1] * 0.055, i ? p[2] - n[2] * 0.055 : -0.001]; })), [1, 0, 0]), sombra);
  const rejilla = (y: number, hasta: number, sube = 0) => tira([[MEDIO, y], [hasta / 2, y + sube * 0.3], [hasta, y + sube]], 0.005, plastico, { salto: -0.014, canto: 0.014, paso: 0.03 });
  for (const [y, h] of [[0.623, 0.37], [0.637, 0.39], [0.651, 0.405], [0.664, 0.415]] as const) rejilla(y, h, 0.010);
  for (const [y, h] of [[0.424, 0.47], [0.440, 0.455], [0.457, 0.43]] as const) rejilla(y, h, 0.001);
  for (const u of [0.10, 0.27]) for (const [a, b, c] of [[0.594, 0.680, 0], [0.410, 0.474, 0]] as const) tira([[u, a + c], [u, b]], 0.004, plastico, { salto: -0.017, canto: 0.012 });
  par({ borde: [[MEDIO, 0.405], ...en(t.molduraA, u => u > 0.01), ...t.molduraB.slice(1).filter(([u]) => u > 0.01), [MEDIO, 0.353]], salto: -0.004, canto: 0.03, paso: 0.016, relieve: lomo(0.012, 0.018), anillos: [0.003, 0.008, 0.015] }, plata);
  { const [u, v] = t.tapon[0]!; tira(arco(u, v, 0.035, 0, 360, 32), 0.0022, sombra, { salto: 0.0016, canto: 0 }); }
  { const o = new T.Mesh(new RoundedBoxGeometry(0.30, 0.09, 1.00, 3, 0.03), negro); o.position.set(1.80, 0.295, 0); o.rotation.z = 0.16; raiz.add(o); }

  // --- Parrilla: panal en dos partes, barra cromada y emblema sobre el pico pintado ---
  const boca: P2[] = [...rev(en(t.cofreFrente, u => u > 0.15 && u < 0.455)).map(([u, v]): P2 => [u, v - 0.004]), ...en(t.faroDentro, () => true), ...rev(t.parrillaAbajo).slice(1), ...rev(t.parrillaPico).slice(1)];
  par({ borde: boca, salto: -0.034, canto: 0 }, sombra);
  {
    const pos: number[] = [], nor: number[] = [], idx: number[] = [], w = 0.0345, h = 0.0185, zona = encoger(boca, 0.001);
    for (let j = 0, v = 0.762; v < 0.945; j++, v += h * 0.76) for (let u = 0.10 + (j % 2) * w * 0.5; u < 0.46; u += w) {
      if (!dentro(zona, u, v)) continue;
      const cabe = (a: number, b: number): P2 => { for (let k = 1; k > 0; k -= 0.1) { const q: P2 = [u + (a - u) * k, v + (b - v) * k]; if (dentro(boca, ...q)) return q; } return [u, v]; }; // las celdas del borde se cortan contra el marco
      const k = pos.length / 3, hex = (e: number): P2[] => [[-0.5, -0.27], [-0.5, 0.27], [0, 0.52], [0.5, 0.27], [0.5, -0.27], [0, -0.52]].map(([a, b]): P2 => cabe(u + a! * w * e, v + b! * h * e));
      for (const [borde, s] of [[hex(1.0), -0.011], [hex(0.80), -0.011], [hex(0.72), -0.030]] as const) for (const [a, b] of borde) { const p = punto('muro', Math.max(0.0005, a), b), n = normal(...p); pos.push(p[0] + n[0] * s, p[1] + n[1] * s, p[2] + n[2] * s); nor.push(...n); }
      for (let i = 0; i < 6; i++) { const q = (i + 1) % 6; for (const c of [0, 6]) idx.push(k + c + i, k + c + q, k + c + 6 + i, k + c + q, k + c + 6 + q, k + c + 6 + i); }
    }
    const g = armar(pos, nor, idx), panal = new T.MeshStandardMaterial({ color: 0x1d2022, roughness: 0.5, side: T.DoubleSide }); g.computeVertexNormals(); doble(g, panal);
  }
  par({ borde: [...t.barraArriba, ...t.barraAbajo], salto: -0.002, canto: 0.03, paso: 0.012, relieve: lomo(0.006, 0.005), anillos: [0.002, 0.005] }, cromo);
  tira([...t.parrillaAbajo.slice(1)], 0.004, brilloNegro, { salto: -0.002, canto: 0.02 });
  const emblema = (u: number, v: number, alza: number, e: number, padre: T.Object3D, placa2: T.Material) => {
    const p = punto('muro', u, v), n = normal(p[0], p[1], 0), g = nodo('emblema', padre, [p[0] + n[0] * alza, p[1] + n[1] * alza, 0]); g.position.sub(padre.position); g.rotation.order = 'YXZ'; g.rotation.set(-Math.atan2(n[1], Math.abs(n[0])), n[0] > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
    const anillo = (a: number, b: number, dy: number, r: number) => { const o = new T.Mesh(new T.TorusGeometry(1, r / a, 10, 56), cromo); o.scale.set(a * e, b * e, a * 0.7 * e); o.position.y = dy * e; g.add(o); };
    anillo(0.073, 0.0495, 0, 0.0066); anillo(0.045, 0.0165, 0.0225, 0.0052); anillo(0.0175, 0.0440, 0.0010, 0.0048);
    const f = new T.Mesh(new T.CylinderGeometry(1, 1, 0.014, 48).rotateX(Math.PI / 2), placa2); f.scale.set(0.072 * e, 0.0485 * e, 1); f.position.z = -0.0085; g.add(f);
  };

  // --- Faros ---
  const carcasa = new T.MeshStandardMaterial({ color: 0x2a2f33, metalness: 0.55, roughness: 0.42, side: T.DoubleSide });
  const faro: P2[] = [...t.faroAtras.slice(0, -1), ...t.faroArriba, ...t.faroDentro.slice(1), ...t.faroAbajo.slice(1)];
  par({ borde: encoger(faro, 0.002), salto: -0.080, canto: -0.079 }, carcasa);
  par({ borde: encoger(faro, 0.0025), salto: 0.002, canto: 0.045, relieve: lomo(0.004, 0.012), anillos: [0.004, 0.012], paso: 0.026 }, mica);
  tira(t.faroAtras.slice(0, -1), 0.004, negro, { salto: 0.001, canto: 0.02 }); tira(en(t.faroArriba, u => u < 0.95), 0.004, negro, { salto: 0.001, canto: 0.02 });
  tira(t.faroDentro, 0.007, negro, { salto: 0.002, canto: 0.03 }); tira(t.faroAbajo, 0.005, negro, { salto: 0.001, canto: 0.02 });
  const reflectorDoble = reflector.clone(); reflectorDoble.side = T.DoubleSide;
  /** Marco local de una lámpara redonda: centro, hacia dónde mira y sus dos ejes. */
  const marco = (u: number, v: number, hondo: number, gira: number) => {
    const p = punto('muro', u, v), n = normal(...p), d = new T.Vector3(1, n[1] * 0.35, n[2] * gira).normalize(), c = new T.Vector3(...p).addScaledVector(new T.Vector3(...n), -hondo), a = new T.Vector3(0, 1, 0).cross(d).normalize();
    return { c, d, a, b: d.clone().cross(a) };
  };
  type Marco = ReturnType<typeof marco>;
  /** Pone una pieza de torno (o cualquiera dibujada mirando a +z) en ese marco, a los dos lados. */
  const enMarco = (g: T.BufferGeometry, k: Marco, m: T.Material) => { g.applyMatrix4(new T.Matrix4().makeBasis(k.a, k.b, k.d).setPosition(k.c)); doble(g, m); };
  const girar = (p: P2[], n = 48) => new T.LatheGeometry(p.map(([a, b]) => new T.Vector2(a, b)), n).rotateX(Math.PI / 2);
  const aLista = (v: T.Vector3): V3 => [v.x, v.y, v.z];
  { // Proyector: domo de vidrio dentro de un aro cónico plateado
    const k = marco((t.proyector[0]![0] + t.proyector28[0]![0]) / 2, (t.proyector[0]![1] + t.proyector28[0]![1]) / 2, 0.040, 0.42);
    enMarco(girar([[0.0345, -0.030], [0.0345, -0.012], [0.0375, -0.004], [0.0500, 0.006], [0.0535, 0.006], [0.0550, 0.000], [0.0550, -0.040]]), k, reflectorDoble);
    enMarco(new T.SphereGeometry(0.044, 36, 16, 0, Math.PI * 2, 0, Math.PI / 3.6).rotateX(Math.PI / 2).translate(0, 0, -0.036), k, luces.baja!);
    enMarco(girar([[0.0350, -0.026], [0.0330, -0.012], [0.0318, -0.010]]), k, negro);
    focos.baja = [aLista(k.c)];
  }
  { // Luz alta: cuenco facetado de lado a lado, con la ampolleta al centro
    const zona: P2[] = [[0.728, 0.950], [0.675, 0.946], [0.622, 0.930], [0.578, 0.896], [0.560, 0.862], [0.574, 0.834], [0.620, 0.830], [0.668, 0.837], [0.690, 0.888]], borde = repartir(redondo(zona, 0.012), 36), k = marco(0.640, 0.884, 0.050, 0.35), filas: V3[][] = [];
    for (let i = 0; i <= 5; i++) { const q = i / 5; filas.push(borde.map(([u, v], j): V3 => { const p = punto('muro', u, v), n = normal(...p), base = new T.Vector3(p[0] - n[0] * 0.018, p[1] - n[1] * 0.018, p[2] - n[2] * 0.018), centro = k.c.clone().addScaledVector(k.d, -0.022), w = base.lerp(centro, q * 0.80); w.addScaledVector(k.d, -0.026 * Math.sin((q * Math.PI) / 2) - ((i + j) % 2 && i > 0 ? 0.0035 : 0)); return aLista(w); })); }
    doble(entre(filas, aLista(k.d), true), luces.alta!);
    enMarco(girar([[0.0001, 0.006], [0.0085, 0.004], [0.0105, -0.002], [0.0105, -0.045]], 24), k, reflector); enMarco(girar([[0.0125, -0.020], [0.0190, -0.016], [0.0205, -0.022], [0.0205, -0.05]], 28), k, humo);
    focos.alta = [aLista(k.c)];
  }
  const medioDe = (p: P2[]): V3 => { const a = p.slice(0, -1), u = a.reduce((s, q) => s + q[0], 0) / a.length, v = a.reduce((s, q) => s + q[1], 0) / a.length; return punto('muro', u, v); };
  par({ borde: redondo(t.dia.slice(0, -1), 0.006), salto: -0.016, canto: 0.02 }, luces.dia!); focos.dia = [medioDe(t.dia)];
  for (let i = 1; i < 7; i++) { const [a, b, c, d] = t.dia as [P2, P2, P2, P2], k = i / 7; tira([[a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - 0.004], [d[0] + (c[0] - d[0]) * k, d[1] + (c[1] - d[1]) * k + 0.004]], 0.0018, humo, { salto: -0.0155, canto: 0 }); }
  par({ borde: encoger(t.franja.slice(0, -1), -0.0025), salto: -0.011, canto: 0.02, relieve: lomo(0.003, 0.005), anillos: [0.002, 0.005], paso: 0.014 }, cromo);
  par({ borde: redondo(t.ambar.slice(0, -1), 0.005), salto: -0.020, canto: 0.02 }, [luces.giroDer!, luces.giroIzq!]);
  for (let i = 1; i < 6; i++) { const y0 = 0.795 + i * 0.013; tira([[0.352 + i * 0.008, y0], [0.44 + i * 0.012, y0 + 0.010], [0.525, y0 + 0.022]], 0.0014, reflector, { salto: -0.0192, canto: 0 }); }
  { // Ámbar de la punta de atrás del faro
    const punta: P2[] = [...t.faroAtras.slice(1, -1), ...en(t.faroArriba, u => u > 0.94), ...t.ambarAtras.slice(1)];
    par({ borde: encoger(punta, 0.005), salto: -0.012, canto: 0.02 }, luces.posicion!); focos.posicion = [medioDe([...punta, punta[0]!])];
    tira(t.ambarAtras, 0.010, reflector, { salto: -0.010, canto: 0.02 });
  }
  // Filo cromado: sigue el borde de arriba, rodea el reflector y termina en la franja
  { const linea = curva([[0.930, 0.972], [0.800, 0.960], [0.705, 0.953], [0.645, 0.941], [0.594, 0.920], [0.562, 0.901], [0.536, 0.891], [0.512, 0.888]], 4); tira(linea, 0.011, cromo, { salto: -0.010, canto: 0.030, relieve: lomo(0.003, 0.005), paso: 0.012 }); }
  // Neblineros en su hueco pintado
  { // El hueco baja en curva desde su borde hasta el aro del neblinero
    const [u, v] = t.niebla[0]!, k = marco(u, v, 0.030, 0.40), R = 0.0595, N2 = 72, filas: V3[][] = [], borde = repartir(encoger(nicho, 0.001), N2).map(([a, b]) => new T.Vector3(...punto('muro', a, b)));
    const fin = borde.map(q => { const d = q.clone().sub(k.c), x = d.dot(k.a), y = d.dot(k.b), l = Math.hypot(x, y); return k.c.clone().addScaledVector(k.a, (x / l) * R).addScaledVector(k.b, (y / l) * R); });
    for (let i = 0; i <= 10; i++) { const q = i / 10, baja2 = Math.sin((Math.min(1, q * 1.25) * Math.PI) / 2); filas.push(borde.map((o, j): V3 => { const d = fin[j]!.clone().sub(o), h = d.dot(k.d); d.addScaledVector(k.d, -h); return aLista(o.clone().addScaledVector(d, q).addScaledVector(k.d, h * baja2 - 0.004 * Math.sin(q * Math.PI))); })); }
    doble(entre(filas, aLista(k.d), true), pintura);
    enMarco(girar([[0.0600, -0.012], [0.0600, 0.002], [0.0565, 0.004], [0.0545, -0.004]]), k, reflectorDoble);
    enMarco(girar([[0.0550, -0.004], [0.0500, -0.017], [0.0410, -0.027], [0.0280, -0.034], [0.0130, -0.037]], 18), k, luces.niebla!);
    enMarco(girar([[0.0001, -0.010], [0.0100, -0.011], [0.0125, -0.015], [0.0125, -0.040]], 24), k, reflector); enMarco(girar([[0.0001, -0.0095], [0.0060, -0.0097]], 20), k, humo);
    enMarco(girar([[0.0001, 0.009], [0.020, 0.008], [0.040, 0.004], [0.0560, -0.002]], 40), k, mica);
    focos.niebla = [aLista(k.c)];
  }

  // --- Pasos de rueda, parachoques trasero y bajos ---
  const moldura = { salto: 0.0005, canto: 0.045, paso: 0.018, relieve: lomo(0.0075, 0.016), anillos: [0.004, 0.010, 0.016] };
  par({ borde: [...t.arcoF, [1.846, 0.300], ...rev(en(t.arcoFd, (_, v) => v > 0.30))], ...moldura }, plastico, undefined, true);
  const corteT = t.arcoT.at(-1)!, dentroT = en(t.arcoTd, (u, v) => v > 0.30 && (u < 4.35 || v > 0.66));
  par({ borde: [...t.arcoT, ...rev(dentroT), [3.538, 0.300]], ...moldura }, plastico, undefined, true);
  const bordeCola: P2[] = [corteT, ...en(t.parachT, u => u > 4.46), ...t.portonAbajo.slice(1, -1), [CENTRO, 0.570]];
  const reflejante = t.reflT.slice(0, -1);
  chapa([...bordeCola, [CENTRO, 0.392], [5.3, 0.392], [5.0, 0.390], ...rev(t.parachBajo), ...rev(en(t.arcoTd, (u, v) => u > 4.37 && v < 0.63 && v > 0.34))], { canto: 0.03, paso: 0.024, huecos: [reflejante], salto: -0.003, relieve: lomo(0.004, 0.010), anillos: [0.002, 0.005, 0.010] }, plastico);
  par({ borde: encoger(reflejante, 0.0015), salto: -0.001, canto: 0.01 }, new T.MeshPhysicalMaterial({ color: 0x8c1016, roughness: 0.25, clearcoat: 1 }));
  const fondo = new T.Mesh(new T.BoxGeometry(1.75, 0.08, 1.40), negro); fondo.position.set(0, 0.315, 0); raiz.add(fondo);
  for (const [x, w, y, a] of [[-1.35, 1.0, 0.36, 1.0], [-1.96, 0.36, 0.45, 1.20], [1.33, 0.95, 0.34, 1.0]] as const) { const o = new T.Mesh(new T.BoxGeometry(w, 0.08, a), negro); o.position.set(x, y, 0); raiz.add(o); }
  { const e = new T.Mesh(new T.CylinderGeometry(0.030, 0.032, 0.26, 28, 1, true), new T.MeshStandardMaterial({ color: 0x3c3f42, metalness: 0.9, roughness: 0.45, side: T.DoubleSide })); e.rotation.set(0, 0.42, Math.PI / 2 + 0.22); e.position.set(-1.98, 0.368, 0.645); raiz.add(e); }

  // --- Costado de una sola pieza: parantes, borde del techo y cuarto trasero ---
  const alto: P2[] = []; for (let i = 0; i <= 49; i++) { const u = 1.803 + ((4.447 - 1.803) * i) / 49; alto.push([u, hastaVidrio(u, cresta(u, u < 1.9 ? 1.20 : 1.25))]); }
  const juntaAleron: P2[] = [[4.472, 1.461], [4.460, 1.498], [4.452, 1.530]];
  const cuarto: P2[] = [...t.parachT.filter(([u]) => u > 4.46), ...rev(t.portonLado).slice(1), ...rev(t.stopAbajo).slice(1), ...en(t.stopArriba, u => u < 4.735).slice(1), ...rev(t.lunetaLado), ...juntaAleron.slice(1)];
  chapa([...pilarPie, ...t.marcoFrente, ...t.marcoTras.slice(1), ...t.marcoFijo.slice(1), ...rev(t.cromoFijo).slice(1), ...en(atrasPuerta, (_, v) => v < 1.255), ...arcoTatras.slice(1), ...cuarto, ...rev(alto)], { paso: 0.030, canto: 0 });
  const altoP = planta(alto), marcoVidrio = t.parabrisasLado;
  const bordeTecho: P2[] = [[0.890, zVidrio(0.890)], ...rev(marcoVidrio.filter(([x]) => x < 0.885)), ...canal.slice(1)];
  par({ mapa: 'arriba', borde: [...altoP.map(([x, z]): P2 => [x, z + 0.012]), ...rev(bordeTecho).map(([x, z]): P2 => [x, z + 0.003])], salto: 0.0012, paso: 0.016, canto: 0 }, pintura, undefined, true);
  // Pie del parante, junto a la esquina del parabrisas
  par({ mapa: 'arriba', borde: redondo([[0.940, 0.7440], [0.936, 0.7680], [0.898, 0.7800], [0.862, 0.7780], [0.868, zVidrio(0.868) + 0.004], [0.905, zVidrio(0.905) + 0.002]], 0.006), salto: 0.0022, canto: 0.004, paso: 0.012 }, pintura);
  par({ mapa: 'arriba', borde: [[0.965, 0.735], [0.955, 0.830], [0.800, 0.830], [0.820, 0.735]], salto: -0.008, canto: 0 }, negro); // fondo de la junta
  // Ventana fija de atrás, terminada en punta
  const fija: P2[] = [...t.marcoFijo, ...rev(t.cromoFijo).slice(1), ...rev(en(t.puertaTras, (_, v) => v > 1.255))], vC = t.ventanaC.slice(0, -1);
  par({ borde: encoger(fija, 0.001), huecos: [encoger(vC, 0.004)], salto: 0.0, canto: 0.01, paso: 0.024 }, brilloNegro);
  par({ borde: vC, salto: -0.003, canto: 0 }, vidrioOscuro);
  tira(t.cromoFijo, 0.010, cromo, { salto: 0.001, canto: 0.008, relieve: lomo(0.003, 0.005), paso: 0.012 });
  tira([...t.marcoFrente, ...t.marcoTras.slice(1), ...t.marcoFijo.slice(1)], 0.006, brilloNegro, { salto: 0.0012, canto: 0, paso: 0.02 });
  par({ borde: t.triangulo.slice(0, -1), salto: 0.0015, canto: 0, paso: 0.02 }, brilloNegro);
  tira(t.triangulo.slice(0, 4), 0.004, cromo, { salto: 0.002, canto: 0 });
  // Marco interior que se ve al abrir las puertas
  const vano = (b: P2[]) => par({ borde: encoger(b, -0.004), huecos: [encoger(b, 0.055)], salto: -0.050, canto: 0.05, paso: 0.045 }, plastico, undefined, true);
  const pie = 0.306, bordeEstribo = en(t.estribo, u => u > 1.875 && u < 2.89);
  const vanoD: P2[] = [[2.905, pie], [1.880, pie], ...rev(t.puertaFrente), ...t.marcoFrente.slice(1), ...t.pilarB.slice(1)];
  const vanoT: P2[] = [[3.545, pie], [2.905, pie], ...rev(t.pilarB), ...t.marcoTras.slice(1), ...atrasPuerta.slice(1), ...rev(arcoTpuerta)];
  vano(vanoD); vano(vanoT);
  // Tapa del combustible
  { const [u, v] = t.tapaGas[0]!; const lados: Dos = [new T.Group(), raiz]; tira(arco(u, v, 0.079, 0, 360, 48), 0.0036, sombra, { salto: 0.0006, canto: 0, paso: 0.02 }, lados); }

  { // Zócalo fijo que queda a la vista al abrir las puertas
    const o = new T.Mesh(new RoundedBoxGeometry(1.66, 0.16, 0.10, 3, 0.03), plastico); for (const z of [0.795, -0.795]) { const q = o.clone(); q.position.set(-0.03, 0.395, z * 0.975); q.castShadow = true; raiz.add(q); }
  }
  { // Motor bajo el capó
    const bloque = (w: number, h: number, d: number, donde: V3, m: T.Material, r = 0.03) => { const o = new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); o.position.set(...donde); raiz.add(o); return o; };
    bloque(1.05, 0.05, 1.10, [1.47, 0.62, 0], negro); bloque(0.42, 0.24, 0.60, [1.50, 0.78, -0.02], plastico, 0.05); bloque(0.36, 0.030, 0.46, [1.50, 0.912, -0.02], humo, 0.012); for (const z of [-0.15, -0.05, 0.05]) bloque(0.28, 0.012, 0.022, [1.50, 0.930, z], negro, 0.005);
    bloque(0.19, 0.18, 0.25, [1.33, 0.88, -0.47], negro, 0.015); bloque(0.17, 0.020, 0.23, [1.33, 0.978, -0.47], plastico, 0.008); for (const d of [-0.075, 0.075]) bloque(0.022, 0.026, 0.022, [1.33, 0.995, -0.47 + d], aluminio, 0.006);
    bloque(0.30, 0.16, 0.24, [1.38, 0.88, 0.45], plastico, 0.04); bloque(0.10, 0.11, 0.16, [1.12, 0.93, -0.50], new T.MeshStandardMaterial({ color: 0xcfd3cd, roughness: 0.6 }), 0.02); bloque(0.09, 0.05, 1.05, [1.98, 0.80, 0], negro, 0.02);
    const tapon = new T.Mesh(new T.CylinderGeometry(0.030, 0.030, 0.022, 24), new T.MeshStandardMaterial({ color: 0xd2a21c, roughness: 0.6 })); tapon.position.set(1.62, 0.935, 0.12); raiz.add(tapon);
  }

  // --- Puertas ---
  const bisagraD = 0.80, bisagraT = -0.28, zb = 0.83;
  const N = { puerta_dd: nodo('puerta_dd', raiz, [bisagraD, 0, zb]), puerta_di: nodo('puerta_di', raiz, [bisagraD, 0, -zb]), puerta_td: nodo('puerta_td', raiz, [bisagraT, 0, zb]), puerta_ti: nodo('puerta_ti', raiz, [bisagraT, 0, -zb]) };
  const enD: Dos = [N.puerta_dd, N.puerta_di], enT: Dos = [N.puerta_td, N.puerta_ti];
  /** Concavidad para meter los dedos detrás de la manija. */
  const plato = ([u, y]: P2): P2[] => arco(0, 0, 1, 0, 360, 48).slice(0, -1).map(([a, b]): P2 => [u + a * 0.066, y - 0.002 + b * 0.050]);
  const baja = (p: P2[], d: number) => p.map(([u, v]): P2 => [u, v - d]);
  const puerta = (hoja: P2[], faldon: P2[], marco: P2[], vidrioB: P2[], filo: P2[], donde: Dos, v: T.Material, mano: P2) => {
    par({ borde: encoger(hoja, JUNTA), huecos: [plato(mano)], canto: 0.05 }, pintura, donde, true);
    par({ borde: encoger(faldon, JUNTA), salto: 0.001, canto: 0.055, paso: 0.026, relieve: lomo(0.009, 0.014), anillos: [0.004, 0.010] }, plastico, donde, true);
    par({ borde: encoger(hoja, 0.03), salto: -0.075, canto: -0.03, paso: 0.05 }, tela, donde, true);
    par({ borde: encoger(marco, JUNTA), huecos: [vidrioB], salto: -0.003, canto: 0.045, paso: 0.026 }, brilloNegro, donde, true);
    par({ borde: encoger(vidrioB, -0.003), salto: -0.010, canto: 0 }, v, donde);
    tira(filo, 0.011, cromo, { salto: 0.001, canto: 0.012, relieve: lomo(0.004, 0.0055), paso: 0.013 }, donde);
  };
  const cD = en(t.cromo, u => u > 1.90 && u < 2.90), cT = en(t.cromo, u => u > 2.92 && u < 3.915), y1 = (d: number): P2 => [1.852, 1.068 - d], y2 = (d: number): P2 => [2.9115, 1.1705 - d], y3 = (d: number): P2 => [3.922, 1.259 - d];
  puerta([...en(t.puertaFrente, (_, v) => v < 1.062), ...bordeEstribo, ...rev(en(t.pilarB, (_, v) => v < 1.163)), y2(0.006), ...rev(baja(cD, 0.006)), y1(0.006)],
    [[1.873, 0.411], ...bordeEstribo, [2.903, 0.437], [2.905, 0.318], [1.880, 0.318]],
    [...rev(en(t.puertaFrente, (_, v) => v > 1.07)), ...t.marcoFrente.slice(1), ...en(t.pilarB, (_, v) => v > 1.18).slice(1), y2(0), ...rev(cD), y1(0)],
    redondo(t.ventanaD.slice(0, -1), 0.012), [y1(0), ...cD, y2(0)].slice(1), enD, vidrio, t.manijaD[0]!);
  puerta([...en(t.pilarB, (_, v) => v < 1.163).slice(0, -1), [2.903, 0.437], ...en(t.estribo, u => u > 2.92), ...arcoTpuerta.slice(1), ...rev(en(atrasPuerta, (_, v) => v < 1.25)), y3(0.006), ...rev(baja(cT, 0.006)), y2(0.006)],
    [[2.903, 0.437], ...en(t.estribo, u => u > 2.92), [3.545, 0.318], [2.905, 0.318]],
    [...rev(en(t.pilarB, (_, v) => v > 1.18)), ...t.marcoTras.slice(1), ...en(t.puertaTras, (_, v) => v > 1.262).slice(1), y3(0), ...rev(cT), y2(0)],
    redondo(t.ventanaT.slice(0, -1), 0.010), [y2(0), ...cT, y3(0)], enT, vidrioOscuro, t.manijaT[0]!);
  tira([[t.divisor[0]![0], t.divisor[0]![1]], [t.divisor[1]![0], t.divisor[1]![1]]], 0.020, brilloNegro, { salto: -0.006, canto: 0.004 }, enT);
  // Manijas: barra afinada hacia adelante sobre su concavidad
  const manija = ([u, y]: P2, donde: Dos) => {
    const L = 0.130, K = 28, M = 14, pos: number[] = [], idx: number[] = [], base = (dx: number) => punto('muro', u - dx, y)[2];
    for (let i = 0; i <= K; i++) {
      const k = i / K, dx = -L + 2 * L * k, punta = Math.sqrt(Math.max(0, 1 - Math.max(0, (Math.abs(2 * k - 1) - 0.80) / 0.20) ** 2)), alto2 = (0.0125 + 0.0090 * T.MathUtils.smoothstep(1 - k, 0, 0.55)) * (0.25 + 0.75 * punta), sale = 0.034 - 0.020 * Math.abs(2 * k - 1) ** 3, cy = y - 0.006 + 0.012 * (1 - k);
      for (let j = 0; j < M; j++) { const g = (j / M) * Math.PI * 2, co = Math.cos(g), si = Math.sin(g); pos.push(punto('muro', u, y)[0] + dx, cy + Math.sign(si) * Math.abs(si) ** 0.75 * alto2, base(dx) + sale + (co > 0 ? co * 0.011 : co * 0.008) * (0.3 + 0.7 * punta)); }
    }
    for (let i = 0; i < K; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + ((j + 1) % M); idx.push(a, a + M, b, b, a + M, b + M); }
    for (const [a, s] of [[0, 1], [K * M, -1]] as const) for (let j = 1; j < M - 1; j++) if (s > 0) idx.push(a, a + j, a + j + 1); else idx.push(a, a + j + 1, a + j);
    const g = armar(pos, new Array<number>(pos.length).fill(0), idx); g.computeVertexNormals(); doble(g, pintura, donde);
    const apoyo = new T.CapsuleGeometry(0.011, 0.03, 4, 10); for (const dx of [-0.105, 0.105]) { const a = apoyo.clone(); a.rotateX(Math.PI / 2); a.translate(punto('muro', u, y)[0] + dx, y - 0.006 + 0.012 * (dx > 0 ? 0.2 : 0.8), base(dx) + 0.006); doble(a, pintura, donde); }
    par({ borde: plato([u, y]), canto: 0, paso: 0.012, relieve: pozo(0.017, 0.036), anillos: [0.005, 0.011, 0.018, 0.026, 0.035] }, pintura, donde);
  };
  manija(t.manijaD[0]!, enD); manija(t.manijaT[0]!, enT);
  { // Espejos en la puerta: carcasa pintada, direccional y concha negra
    // Se arma por cortes a lo ancho: alto adentro, más bajo y corrido hacia atrás en la punta
    const K = 30, q = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e, corte = (k: number) => 1.162 + 0.018 * k;
    const seccion = (k: number, si: number, frenteLado: boolean): V3 => {
      const cierre = Math.sqrt(Math.max(0, 1 - Math.max(0, (k - 0.72) / 0.28) ** 2.4)) * Math.min(1, 0.72 + k * 2.2), arriba = 1.270 - 0.006 * k - 0.030 * k ** 3, abajo = 1.108 + 0.004 * k + 0.055 * k ** 2.2, cy = (arriba + abajo) / 2 - 0.004, h = ((arriba - abajo) / 2) * (0.18 + 0.82 * cierre), frente = 0.768 - 0.050 * k ** 2.2, atras = 0.606 - 0.016 * k, co = Math.sqrt(Math.max(0, 1 - si * si)), m = (frente + atras) / 2 - 0.045;
      return [frenteLado ? m + (frente - m) * q(co, 0.72) * (0.55 + 0.45 * cierre) * (1 - 0.20 * Math.max(0, si) ** 1.5) : m + (m - atras) * -q(co, 0.35), cy + q(si, 0.80) * h, 0.818 + 0.212 * k];
    };
    /** Altura relativa (-1 a 1) donde la carcasa pintada se une a la concha negra. */
    const union = (k: number, dy: number) => { let a = -1, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (seccion(k, m, true)[1] < corte(k) + dy) a = m; else b = m; } return (a + b) / 2; };
    const cara = (de: (k: number) => number, a: (k: number) => number, frenteLado: boolean, m: T.Material | [T.Material, T.Material], n = 12, k0 = 0, k1 = 1, sale = 0) => doble(entre(Array.from({ length: K + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j): V3 => { const k = k0 + ((k1 - k0) * i) / K, x0 = de(k), x1 = a(k), g = Math.asin(x0) + ((Math.asin(x1) - Math.asin(x0)) * j) / n, p = seccion(k, Math.sin(g), frenteLado); return [p[0] + sale, p[1], p[2] + sale * k]; })), [frenteLado ? 1 : -1, 0, 0]), m, enD);
    cara(k => union(k, 0.002), () => 1, true, pintura); cara(() => -1, k => union(k, -0.002), true, brilloNegro); cara(k => union(k, -0.003), k => union(k, 0.003), true, negro, 2, 0, 1, -0.002);
    cara(() => -1, () => 1, false, brilloNegro, 20);
    cara(k => union(k, -0.017 + 0.010 * (1 - k)), k => union(k, -0.005), true, [luces.giroDer!, luces.giroIzq!], 3, 0.46, 0.985, 0.0012);
    const brazo = new RoundedBoxGeometry(0.105, 0.046, 0.15, 3, 0.018); brazo.translate(0.690, 1.116, 0.868); doble(brazo, brilloNegro, enD);
    doble(pieza({ borde: redondo([[2.00, 1.090], [1.905, 1.080], [1.930, 1.150], [2.006, 1.205]], 0.012), salto: 0.004, canto: 0.012 }), brilloNegro, enD);
    const luna = new T.CircleGeometry(1, 40); luna.scale(0.084, 0.062, 1); luna.rotateY(-Math.PI / 2 - 0.08); luna.translate(0.5945, 1.190, 0.912); doble(luna, new T.MeshStandardMaterial({ color: 0xaeb9be, metalness: 1, roughness: 0.04, side: T.DoubleSide }), enD);
  }

  // --- Techo y vidrios grandes ---
  const techoFrente: P2[] = [[0.349, MEDIO], ...rev(t.parabrisasArriba.slice(0, -1))];
  const finTecho = -1.752;
  par({ mapa: 'arriba', borde: [...techoFrente.map(([x, z]): P2 => [x - 0.004, z]), ...canal.slice(1).map(([x, z]): P2 => [x, z - 0.003]), [finTecho, 0.3], [finTecho, MEDIO]], paso: 0.034, canto: 0 }, pintura, undefined, true);
  tira(canal, 0.009, negro, { mapa: 'arriba', salto: 0.0008, canto: 0, paso: 0.03 });
  const parabrisas: P2[] = [...pieVidrio, ...rev(marcoVidrio).slice(1), ...rev(techoFrente).slice(1, -1), [0.349, 0]];
  par({ mapa: 'arriba', borde: parabrisas, salto: -0.006, canto: 0, paso: 0.028 }, vidrio);
  par({ mapa: 'arriba', borde: [...parabrisas, [0.378, 0], [0.374, 0.3], [0.365, 0.560], ...marcoVidrio.slice(1, -1).map(([x, z]): P2 => [x - 0.006, z - 0.030]), [0.880, 0.690], [0.935, 0.59], [0.975, 0.47], [1.0, 0.32], [1.015, 0.15], [1.02, 0]], salto: -0.005, canto: 0, paso: 0.024 }, negro);
  tira(rev(marcoVidrio.filter(([x]) => x < 0.905)), 0.012, brilloNegro, { mapa: 'arriba', salto: 0.002, canto: 0.008 }); tira(techoFrente, 0.010, brilloNegro, { mapa: 'arriba', salto: 0.002, canto: 0.008 });
  { // Limpiaparabrisas en reposo
    const plumilla = (de: P2, a: P2, alto2: number) => { const pts = Array.from({ length: 9 }, (_, i) => { const k = i / 8, x = de[0] + (a[0] - de[0]) * k + 0.02 * Math.sin(Math.PI * k), z = de[1] + (a[1] - de[1]) * k, p = punto('arriba', x, Math.abs(z)); return new T.Vector3(x, p[1] + 0.008 + alto2 * Math.sin(Math.PI * Math.min(1, k * 1.4)), z); }); const o = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.0075, 6), negro); raiz.add(o); };
    plumilla([1.055, -0.52], [1.065, 0.12], 0.012); plumilla([1.070, 0.10], [0.985, 0.62], 0.010);
  }
  // Barras del techo, plateadas, apoyadas en sus dos bases negras
  for (const z of [1, -1]) {
    const x: number[] = [0.062, 0.030, -0.027, -0.128, -0.38, -0.633, -0.887, -1.143, -1.40, -1.59, -1.650, -1.672], cima = [1.622, 1.645, 1.665, 1.680, 1.700, 1.707, 1.705, 1.698, 1.679, 1.654, 1.633, 1.612];
    const dz = (v: number) => 0.548 - 0.092 * T.MathUtils.clamp((0.08 - v) / 1.77, 0, 1) ** 1.35, M = 10, pos: number[] = [], idx: number[] = [];
    const curvaCima = new T.CatmullRomCurve3(x.map((v, i) => new T.Vector3(v, cima[i]!, 0))), P = 70;
    for (let i = 0; i <= P; i++) { const c = curvaCima.getPointAt(i / P), f = Math.min(1, i / 5, (P - i) / 5), a = 0.017 * (0.35 + 0.65 * f), h = 0.034 * (0.45 + 0.55 * f); for (let j = 0; j < M; j++) { const g = (j / M) * Math.PI * 2, co = Math.cos(g), si = Math.sin(g); pos.push(c.x, c.y - h / 2 + Math.sign(si) * Math.abs(si) ** 0.7 * h / 2, z * (dz(c.x) + Math.sign(co) * Math.abs(co) ** 0.8 * a)); } }
    for (let i = 0; i < P; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + ((j + 1) % M); if (z > 0) idx.push(a, b, a + M, b, b + M, a + M); else idx.push(a, a + M, b, b, a + M, b + M); }
    const g = armar(pos, new Array<number>(pos.length).fill(0), idx); g.computeVertexNormals(); const barra = new T.Mesh(g, aluminio); barra.castShadow = true; raiz.add(barra);
    for (const [a, b] of [[0.088, -0.215], [-1.430, -1.690]] as const) { // bases
      const pb: number[] = [], ib: number[] = [], K = 14;
      for (let i = 0; i <= K; i++) { const v = a + ((b - a) * i) / K, k = i / K, q = curvaCima.points.length && T.MathUtils.clamp(k, 0, 1), piso = punto('arriba', v, dz(v))[1] - 0.012, tope = (() => { let m = 0; while (m < x.length - 2 && v < x[m + 1]!) m++; const s = T.MathUtils.clamp((v - x[m]!) / (x[m + 1]! - x[m]!), 0, 1); return cima[m]! + (cima[m + 1]! - cima[m]!) * s; })() - 0.012, afina = a > -1 ? 1 - T.MathUtils.smoothstep(q, 0.55, 1) : T.MathUtils.smoothstep(q, 0, 0.45), y = piso + (Math.max(piso + 0.012, tope) - piso) * (a > -1 ? Math.max(0.15, afina) : Math.max(0.15, afina)); for (const [dy, w] of [[piso, 0.024], [y, 0.015], [y, -0.015], [piso, -0.024]] as const) pb.push(v, dy, z * (dz(v) + w)); }
      for (let i = 0; i < K; i++) for (let j = 0; j < 3; j++) { const m = i * 4 + j; ib.push(m, m + 1, m + 4, m + 1, m + 5, m + 4); }
      ib.push(0, 1, 2, 0, 2, 3); const e = K * 4; ib.push(e, e + 2, e + 1, e, e + 3, e + 2);
      const gb = armar(pb, new Array<number>(pb.length).fill(0), ib); gb.computeVertexNormals(); raiz.add(new T.Mesh(gb, new T.MeshStandardMaterial({ color: 0x141618, roughness: 0.6, side: T.DoubleSide })));
    }
  }
  { const b = punto('arriba', -1.600, 0), a = new T.Mesh(new T.CylinderGeometry(0.0020, 0.0036, 0.221, 8), negro); a.position.set(-1.6655, 1.703, 0); a.rotation.z = 0.634; raiz.add(a); const pieA = new T.Mesh(new T.SphereGeometry(0.03, 20, 12), brilloNegro); pieA.scale.set(1.5, 0.60, 0.75); pieA.position.set(b[0] + 0.006, b[1] + 0.004, 0); raiz.add(pieA); }

  // --- Portón trasero ---
  const bisagraM: V3 = [-1.79, 1.60, 0], maletera = nodo('maletera', raiz, bisagraM), enM: Dos = [maletera, maletera];
  const hueco: P2[] = [[CENTRO, 1.073], [5.42, 1.076], ...t.nichoPlaca, ...en(t.nichoPlaca2, u => u > 5.33 && u < 5.59), [CENTRO, 0.840]];
  const stopSobre = en(t.stopArriba, u => u > 4.735), stop2: P2[] = [...t.stop2Arriba, ...t.stop2Punta.slice(1), ...t.stop2Abajo.slice(1)];
  const abajoVidrio: P2[] = [...en(t.lunetaAbajo, u => u < 5.54), [CENTRO, 1.189]];
  chapa([...stopSobre, ...stop2.slice(1), ...t.portonLado.slice(1), ...t.portonAbajo.slice(1, -1).map(([u, v]): P2 => [u, v + 0.003]), [CENTRO, 0.573], [CENTRO, 0.840], ...rev(hueco).slice(1), [CENTRO, 1.189], ...rev(abajoVidrio).slice(1)], { canto: 0.04, paso: 0.026 }, pintura, enM);
  { // Hueco de la placa: entra en curva por los lados y por abajo; arriba queda la visera
    const lados = curva(t.nichoPlaca, 5), pisoN = t.nichoPlaca2.slice(1, -1), fuera: P2[] = [...lados, ...pisoN, [CENTRO, 0.840]], n = fuera.length, m = lados.length;
    const dentroDe = (i: number): P2 => { const [u, v] = fuera[i]!, y = 0.840 + 0.048, k = T.MathUtils.clamp((v - 0.840) / 0.24, 0, 1); return i < m ? [u + 0.050 + 0.004 * (1 - k), y + (1.066 - y) * k] : [Math.max(u, 5.374 + 0.05 * ((u - 5.32) / 0.28) * (1 - (u - 5.32) / 0.28)), y]; };
    const filas = Array.from({ length: 12 }, (_, i) => { const q = i / 11, h = q * q * (3 - 2 * q); return Array.from({ length: n }, (_, j): V3 => { const a = fuera[j]!, b = dentroDe(j), p = punto('muro', Math.min(CENTRO, a[0] + (b[0] - a[0]) * q), a[1] + (b[1] - a[1]) * q), e = normal(...p); return [p[0] - e[0] * 0.034 * h, p[1] - e[1] * 0.034 * h, p[2] - e[2] * 0.034 * h]; }); });
    const g = entre(filas, [-1, 0, 0]); poner(g, pintura, maletera, true); poner(espejo(g), pintura, maletera, true);
    par({ borde: [...Array.from({ length: n - m + 1 }, (_, i) => dentroDe(m - 1 + i)), [CENTRO, 1.066], dentroDe(0), dentroDe(Math.floor(m / 2))], salto: -0.034, canto: 0, paso: 0.03 }, pintura, enM);
    par({ borde: [[5.285, 1.077], [5.36, 1.066], [CENTRO, 1.063], [CENTRO, 1.073], [5.42, 1.076]], salto: -0.036, canto: -0.036 }, negro, enM);
  }
  tira([...t.nichoPlaca.slice(0, 1), [5.42, 1.076], [CENTRO, 1.073]], 0.012, negro, { salto: -0.001, canto: 0.01 }, enM);
  const luneta: P2[] = [...t.lunetaLado, ...abajoVidrio.slice(1), [CENTRO, 1.545], [5.3, 1.542], [5.0, 1.530], [4.75, 1.512], [4.58, 1.492]];
  par({ borde: encoger(luneta, 0.002).map(([u, v]): P2 => [u > 5.59 ? cola(0) : u, v]), salto: -0.002, canto: 0 }, vidrioOscuro, enM);
  { const c1 = t.lunetaLado.length + abajoVidrio.length - 2, abierta = (p: P2[]): P2[] => [...p.slice(c1 + 1), ...p.slice(0, c1 + 1)], medio = (p: P2[]) => p.map(([u, v], i): P2 => [i && i < p.length - 1 ? u : CENTRO, v]); par({ borde: [...medio(abierta(encoger(luneta, 0.002))), ...rev(medio(abierta(encoger(luneta, 0.034))))], salto: -0.001, canto: 0.02 }, brilloNegro, enM); }
  tira([[-1.752, 0], [-1.752, 0.12], [-1.752, 0.25], [-1.752, 0.36], [-1.752, 0.44]], 0.004, negro, { mapa: 'arriba', salto: 0.0032, canto: 0, paso: 0.02 }); // junta entre el techo y el alerón
  { // Alerón con la tercera luz de freno: sigue la línea del techo y baja por los lados
    const v3 = (p: V3[]) => new T.CatmullRomCurve3(p.map(q => new T.Vector3(...q)), false, 'centripetal');
    const fin2 = punto('muro', 4.475, 1.4615), raizA = [0, 0.12, 0.25, 0.36, 0.44].map((z): V3 => punto('arriba', -1.754, z)), baja3 = [alto.at(-1)!, [4.454, 1.530], [4.462, 1.498]].map(([u, v]): V3 => punto('muro', u! + 0.002, v!));
    const filaRaiz = v3([...raizA, ...baja3, fin2]), filaPunta = v3([[-2.096, 1.569, 0], [-2.090, 1.568, 0.14], [-2.068, 1.565, 0.27], [-2.030, 1.560, 0.38], [-1.976, 1.5515, 0.462], [-1.930, 1.518, 0.500], [-1.880, 1.480, 0.535], [fin2[0] - 0.004, fin2[1], fin2[2] + 0.001]]), filaAbajo = v3([[-1.930, 1.522, 0], [-1.920, 1.518, 0.16], [-1.900, 1.508, 0.30], [-1.872, 1.494, 0.40], [-1.850, 1.482, 0.47], [-1.835, 1.474, 0.515], [fin2[0], fin2[1] - 0.002, fin2[2] - 0.006]]);
    const U = 48, filas: V3[][] = [];
    for (let i = 0; i <= U; i++) {
      const q = i / U, a = filaRaiz.getPointAt(q), b = filaPunta.getPointAt(q), c2 = filaAbajo.getPointAt(q), borde = 1 - T.MathUtils.smoothstep(q, 0.86, 1), g = 0.017 * borde + 0.001, fila: V3[] = [];
      for (let j = 0; j <= 10; j++) { const k = j / 10, w = a.clone().lerp(b, k); w.y += 0.012 * Math.sin(Math.PI * k) * borde * (1 - q) + 0.0012 * (1 - k); fila.push(aLista(w)); }
      for (let j = 1; j <= 4; j++) { const k = j / 4; fila.push([b.x - 0.0035 * Math.sin(Math.PI * k) * borde, b.y - g * k, b.z]); }
      for (let j = 1; j <= 7; j++) { const k = j / 7; fila.push([b.x + (c2.x - b.x) * k, b.y - g + (c2.y - b.y + g) * k, b.z + (c2.z - b.z) * k]); }
      filas.push(fila);
    }
    const g = entre(filas, [0, 1, 0]);
    // La orientación se decide por la cara de arriba, no por el promedio
    { const n = g.getAttribute('normal'); if (n.getY(5) < 0) { const ix = g.getIndex()!; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)); ix.setX(i + 2, a); } g.computeVertexNormals(); } for (let j = 0; j < filas[0]!.length; j++) { const n2 = g.getAttribute('normal'), l = Math.hypot(n2.getX(j), n2.getY(j)) || 1; n2.setXYZ(j, n2.getX(j) / l, n2.getY(j) / l, 0); } }
    poner(g, pintura, maletera, true); poner(espejo(g), pintura, maletera, true);
    const c = new T.BoxGeometry(0.034, 0.020, 0.270); c.rotateZ(0.30); c.translate(-2.052, 1.5400, 0); poner(c, luces.tercera!, maletera); focos.tercera = [[-2.07, 1.538, 0]];
    for (let i = -4; i < 5; i++) { const d = new T.BoxGeometry(0.0346, 0.0204, 0.0022); d.rotateZ(0.30); d.translate(-2.0522, 1.5400, i * 0.0295); poner(d, brilloNegro, maletera); }
  }
  { // Limpiaparabrisas trasero
    const a = punto('muro', cola(0.03), 1.245), b = punto('muro', cola(0.32), 1.272), m = (q: V3, z: number, s: number) => new T.Vector3(q[0] - s, q[1], z), brazo = new T.TubeGeometry(new T.CatmullRomCurve3([m(a, 0.035, 0.028), m(punto('muro', cola(0.1), 1.262), -0.09, 0.030), m(b, -0.325, 0.014)]), 24, 0.0095, 8);
    poner(brazo, negro, maletera); const eje = new T.SphereGeometry(0.024, 20, 14); eje.scale(1, 0.9, 1.1); eje.translate(a[0] - 0.018, 1.247, 0.035); poner(eje, negro, maletera);
  }
  // Placa, sin número
  const placa = (donde: V3, giro: number, padre: T.Object3D) => { for (const [w, h, g, m, s] of [[0.305, 0.152, 0.006, new T.MeshStandardMaterial({ color: 0xdfe2e0, roughness: 0.5 }), 0.004], [0.322, 0.168, 0.008, plastico, 0]] as const) { const o = new T.BoxGeometry(g, h, w); o.rotateZ(giro); o.translate(donde[0] + s * Math.sign(donde[0]), donde[1], donde[2]); poner(o, m, padre); } };
  { const p = punto('muro', CENTRO, 0.985); placa([p[0] + 0.028, 0.985, 0], -0.07, maletera); }
  const letrero = (texto: string, ancho: number, altoL: number, [u, v]: P2, z: number, relleno = '#d5dadd') => {
    const c = document.createElement('canvas'); c.width = 512; c.height = Math.round((512 * altoL) / ancho); const x = c.getContext('2d')!, a = c.height; x.font = `italic 800 ${Math.round(a * 0.98)}px Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; const k = 492 / x.measureText(texto).width; x.setTransform(k, 0, 0, 1, 256, a * 0.54); x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = '#15191c'; x.strokeText(texto, 0, 0); x.fillStyle = relleno; x.fillText(texto, 0, 0);
    const p = punto('muro', u, v), n = normal(...p), mapa = new T.CanvasTexture(c); mapa.colorSpace = T.SRGBColorSpace; mapa.anisotropy = 8;
    const o = new T.Mesh(new T.PlaneGeometry(ancho, altoL), new T.MeshStandardMaterial({ map: mapa, transparent: true, metalness: 0.4, roughness: 0.35, depthWrite: false }));
    o.position.set(p[0] + n[0] * 0.004 - maletera.position.x, v - maletera.position.y, z * (p[2] + n[2] * 0.004)); o.lookAt(o.getWorldPosition(new T.Vector3()).add(new T.Vector3(n[0], n[1], n[2] * z))); o.renderOrder = 3; maletera.add(o);
  };
  // Cara de adentro del portón
  par({ borde: [[4.965, 0.640], [4.955, 0.990], [4.985, 1.150], [CENTRO, 1.150], [CENTRO, 0.620], [5.05, 0.620]], salto: -0.060, canto: -0.030, paso: 0.05 }, plastico, enM, true);
  maletera.updateMatrixWorld(true);
  if (MARCAS) { const [a, b] = t.letras as [P2, P2]; letrero('RAV4', 0.152, 0.030, prom(a, b), -1); const [c, d] = t.version as [P2, P2]; letrero('LIMITED', 0.108, 0.018, prom(c, d), 1); }

  // --- Stops: cruzan del costado al portón ---
  const visera = (x: number, y: number) => 0.004 + 0.018 * T.MathUtils.smoothstep(y, 1.06, 1.14) * T.MathUtils.smoothstep(-x, 1.60, 1.80) * (1 - T.MathUtils.smoothstep(-x, 2.16, 2.26));
  const cajaStop = (borde: P2[], m: T.Material, donde?: Dos) => par({ borde: encoger(borde, 0.003), salto: visera, canto: 0.03, paso: 0.022, relieve: lomo(0.008, 0.016), anillos: [0.003, 0.008, 0.016] }, m, donde);
  const stop1: P2[] = [...rev(t.stopAbajo), ...t.stopArriba.slice(1)];
  par({ borde: encoger(stop1, -0.012), salto: -0.014, canto: 0 }, negro); par({ borde: encoger(stop2, -0.012), salto: -0.014, canto: 0 }, negro, enM);
  cajaStop(stop1, luces.cola!); cajaStop(stop2, luces.cola!, enM);
  const luzStop = (b: P2[], m: T.Material | [T.Material, T.Material], donde?: Dos) => par({ borde: encoger(redondo(b.slice(0, -1), 0.007), 0.002), salto: (x, y) => visera(x, y) + 0.0070, canto: 0.004, paso: 0.02, relieve: lomo(0.0025, 0.006), anillos: [0.003, 0.006] }, m, donde);
  luzStop(t.frenoF, luces.freno!); luzStop(t.ambarT, [luces.giroDer!, luces.giroIzq!]); luzStop(t.frenoD, luces.freno!, enM); luzStop(t.reversa, luces.reversa!, enM);
  focos.freno = [medioDe(t.frenoF), medioDe(t.frenoD)]; focos.cola = [medioDe(t.frenoF)]; focos.reversa = [medioDe(t.reversa)]; focos.giro = [medioDe(t.ambar), medioDe(t.ambarT)];

  // --- Ruedas ---
  const llanta = aro(aluminio, disco, negro), caucho = neumatico(goma, negro); juntar(llanta);
  const ruedas: T.Group[] = [];
  const oscuro = new T.MeshStandardMaterial({ color: 0x0a0b0c, roughness: 1, side: T.DoubleSide });
  for (const [x, z] of [[EJE, 1], [EJE, -1], [-EJE, 1], [-EJE, -1]] as const) {
    // Hueco de la rueda: media bóveda y su pared, sin colgar bajo la carrocería
    const cueva = new T.Mesh(new T.CylinderGeometry(0.502, 0.502, 0.232, 48, 1, true, Math.PI * 0.50, Math.PI), oscuro); cueva.rotation.x = Math.PI / 2; cueva.position.set(x, ALTO_EJE, z * 0.712); raiz.add(cueva);
    const pared = new T.Mesh(new T.CircleGeometry(0.502, 48, 0, Math.PI), oscuro); pared.position.set(x, ALTO_EJE, z * 0.596); raiz.add(pared);
    const g = nodo(`rueda_${x > 0 ? 'd' : 't'}${z > 0 ? 'd' : 'i'}`, raiz, [x, ALTO_EJE, z * TROCHA]), eje = new T.Group(), giro = llanta.clone(); if (z < 0) giro.rotation.y = Math.PI;
    // El neumático y la mordaza siguen al timón pero no dan vueltas: el neumático va aplastado contra el piso
    const quieto = new T.Group(), mordaza = new T.Mesh(new T.BoxGeometry(0.07, 0.13, 0.05), plastico); mordaza.position.set(x > 0 ? -0.115 : 0.105, 0.04, z * 0.035); quieto.add(caucho.clone(), mordaza);
    quieto.updateMatrix = () => { quieto.rotation.z = -eje.rotation.z; T.Object3D.prototype.updateMatrix.call(quieto); };
    eje.add(giro, quieto); g.add(eje); ruedas.push(eje);
  }

  const { volante, cinturon } = crearInterior(nodo('interior'));

  const grupos: T.Object3D[] = []; raiz.traverse(o => { if (!(o instanceof T.Mesh)) grupos.push(o); }); for (const g of grupos) juntar(g);
  // El vidrio del faro le pasa el clic a la luz que tenga justo detrás
  const sueltas = raiz.children.filter(o => o instanceof T.Mesh) as T.Mesh[], detras = sueltas.filter(o => [luces.baja, luces.alta, luces.dia, luces.giroDer, luces.giroIzq, luces.posicion].includes(o.material as T.MeshStandardMaterial)), toca = T.Mesh.prototype.raycast;
  for (const o of sueltas) {
    if (o.material === reflector || o.material === humo) o.raycast = () => {}; // rayitas de adorno sobre las luces
    if (o.material === mica) o.raycast = (rayo, hallados) => { const suyos: T.Intersection[] = [], luz: T.Intersection[] = []; toca.call(o, rayo, suyos); if (!suyos.length) return; for (const l of detras) toca.call(l, rayo, luz); luz.sort((a, b) => a.distance - b.distance); for (const h of suyos) { const l = luz.find(x => x.distance > h.distance - 0.01 && x.distance < h.distance + 0.16); hallados.push(l ? { ...l, distance: h.distance } : h); } };
  }

  const PI = Math.PI;
  return {
    raiz, ruedas, luces, focos, cinturon, pintura, volante, mica,
    puertas: {
      puerta_dd: { nodo: N.puerta_dd, eje: 'y', abierta: PI * 0.33 }, puerta_di: { nodo: N.puerta_di, eje: 'y', abierta: -PI * 0.33 },
      puerta_td: { nodo: N.puerta_td, eje: 'y', abierta: PI * 0.35 }, puerta_ti: { nodo: N.puerta_ti, eje: 'y', abierta: -PI * 0.35 },
      maletera: { nodo: maletera, eje: 'z', abierta: -PI * 0.43 }, cofre: { nodo: cofreN, eje: 'z', abierta: PI * 0.28 },
    },
  };
}
