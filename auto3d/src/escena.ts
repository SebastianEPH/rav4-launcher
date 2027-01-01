// El estudio donde vive la RAV4: cámara, luz, sombras y lo que pasa cuando el carro avisa algo.
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { Valor } from './tipos.ts';
import { centroDe, VISTAS, vistaPara, type Vista } from './camara.ts';
import { RUEDA, type Modelo } from 'rav4-model';
import { crearCarro } from './modelo.ts';

export type { Vista };
const SENAL_DE_LUZ: Record<string, string> = { baja: 'luz_baja', alta: 'luz_alta', dia: 'luz_dia', posicion: 'luz_posicion', cola: 'luz_posicion', niebla: 'luz_niebla', giroIzq: 'direccional', giroDer: 'direccional', freno: 'freno', tercera: 'freno', reversa: 'marcha' };
const PUERTAS = ['puerta_di', 'puerta_dd', 'puerta_ti', 'puerta_td', 'maletera', 'cofre'] as const;
const suave = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Escena {
  readonly modelo: Modelo;
  private render: T.WebGLRenderer;
  private escena = new T.Scene();
  private camara = new T.PerspectiveCamera(26, 1, 0.1, 60);
  private control: OrbitControls;
  private abre: Record<string, number> = {};
  private meta: Record<string, number> = {};
  private brillo: Record<string, number> = {};
  private quiere: Record<string, number> = {};
  private giro = { izq: false, der: false };
  private km = 0;
  private metaGuia = 0;
  private guia = 0;
  private rueda = 0;
  private viaje: { de: T.Spherical; a: T.Spherical; t: number; desde: T.Vector3; hasta: T.Vector3; campo: [number, number] } | null = null;
  private pedido = 0;
  private antes = 0;
  private halos: Record<string, T.Sprite[]> = {};
  private lampara: Record<string, T.Light[]> = {};
  private haces: T.Mesh[] = [];
  private ambiente = 1;
  private medir: ResizeObserver;
  private suelto = false;
  private aLaVista = true;
  private regreso = 0;
  private pausaAuto = false;
  private dormido = false;
  private via: T.Mesh | null = null;
  private piso: T.MeshStandardMaterial | null = null;
  private vestido = '';
  /** Cuadros dibujados, para medir la fluidez en la radio. */
  cuadros = 0;
  private ojo: IntersectionObserver;
  private ultimo: Record<string, Valor> = {};
  private muestra: { [senal: string]: Valor } = {};
  private reloj = 0;
  private rotulos: { nodo: HTMLSpanElement; estado: HTMLElement; parte: string; en: T.Object3D; lado: T.Vector3 }[] = [];
  private mensajes: Record<string, string> | null;

  /** `fija`: no se arrastra ni se acerca, y las puertas abiertas se pintan de rojo. `mensajes`: qué mensaje avisa de cada puerta; con ellos, desde arriba se rotulan todas y no solo las abiertas. */
  constructor(lienzo: HTMLCanvasElement, rotulos: HTMLElement | null, alElegir: (senal: string) => void, { fija = false, tocable = true, vista = 'inicio', mensajes = null, nitidez = 1 }: { fija?: boolean; tocable?: boolean; vista?: Vista; mensajes?: Record<string, string> | null; nitidez?: number } = {}) {
    this.fija = fija; this.actual = vista; this.mensajes = mensajes;
    const r = this.render = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(nitidez); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true;
    this.estudio();
    this.modelo = crearCarro();
    this.escena.add(this.modelo.raiz);
    this.luces();
    for (const p of PUERTAS) this.abre[p] = this.meta[p] = 0;
    for (const k of Object.keys(this.modelo.luces)) this.brillo[k] = this.quiere[k] = 0;
    const c = this.control = new OrbitControls(this.camara, lienzo);
    c.enablePan = false; c.enableDamping = suave(); c.dampingFactor = 0.08; c.minDistance = 4.5; c.maxDistance = 16; c.maxPolarAngle = Math.PI / 2 - 0.03; c.target.set(...centroDe(vista)); c.rotateSpeed = 0.7;
    c.enabled = true;
    lienzo.style.touchAction = 'none';
    lienzo.addEventListener('wheel', this.ruedita, { capture: true });
    c.addEventListener('change', this.pintar); c.addEventListener('start', () => { this.viaje = null; clearTimeout(this.regreso); this.pausaAuto = true; }); c.addEventListener('end', () => { clearTimeout(this.regreso); this.regreso = window.setTimeout(() => { this.pausaAuto = false; this.seguir(this.auto ? 'auto' : this.actual); }, 12000); });
    this.camara.position.copy(this.lugar(vista));
    c.update();
    let en: [number, number] | null = null;
    if (tocable) {
    lienzo.addEventListener('pointerdown', e => { en = [e.clientX, e.clientY]; });
    lienzo.addEventListener('pointerup', e => { const p = en && Math.hypot(e.clientX - en[0], e.clientY - en[1]) < 6 ? this.tocada(e) : null; en = null; if (p) alElegir(p); });
    lienzo.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) lienzo.style.cursor = this.tocada(e) ? 'pointer' : fija ? '' : 'grab'; });
    }
    this.medir = new ResizeObserver(() => { const w = lienzo.clientWidth, h = lienzo.clientHeight; if (!w || !h) return; r.setSize(w, h, false); this.camara.aspect = w / h; this.camara.setViewOffset(w, h, w * 0.055, -h * 0.005, w, h); this.camara.fov = this.campo(this.actual); this.camara.updateProjectionMatrix(); this.pintar(); });
    this.medir.observe(lienzo);
    this.ojo = new IntersectionObserver(([x]) => { this.aLaVista = x!.isIntersecting; this.pintar(); }); this.ojo.observe(lienzo); // fuera de pantalla no gasta
    if (rotulos) for (const [parte, texto, x, y, z] of [['puerta_di', 'Conductor', 0.1, 1.25, -1], ['puerta_dd', 'Copiloto', 0.1, 1.25, 1], ['puerta_ti', 'Atrás izquierda', -0.9, 1.25, -1], ['puerta_td', 'Atrás derecha', -0.9, 1.25, 1], ['maletera', 'Maletera', -2.25, 1.0, 0]] as const) {
      const nodo = document.createElement('span'), nombre = document.createElement('b'), estado = document.createElement('i'); nombre.textContent = texto; nodo.append(nombre, estado); nodo.hidden = true; rotulos.append(nodo);
      if (tocable) nodo.addEventListener('click', () => alElegir(parte));
      const en = new T.Object3D(), p = this.modelo.puertas[parte].nodo; en.position.set(x, y, z).sub(p.position); p.add(en);
      this.rotulos.push({ nodo, estado, parte, en, lado: parte === 'maletera' ? new T.Vector3(-2.3, 1, 1.45) : new T.Vector3(x, 1, z * 2) }); // desde arriba, el rótulo se queda quieto al lado y la puerta se abre hacia él
    }
  }
  // La rueda del ratón mueve la página; con Ctrl o el gesto de pellizco, acerca el carro
  private ruedita = (e: WheelEvent) => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); };

  private estudio() {
    const s = new T.Scene(), luz = (w: number, h: number, en: [number, number, number], f: number, color = 0xffffff) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(f), side: T.DoubleSide })); m.position.set(...en); m.lookAt(0, 0.6, 0); s.add(m); };
    s.background = new T.Color(0x1a2127);
    const piso = new T.Mesh(new T.CircleGeometry(30, 32), new T.MeshBasicMaterial({ color: 0x0b0f12 })); piso.rotation.x = -Math.PI / 2; piso.position.y = -0.2; s.add(piso);
    luz(9, 2.6, [0, 7, 0], 3.6); luz(12, 1.1, [0, 4.4, 7], 6.5, 0xf4f8ff); luz(12, 1.1, [0, 4.4, -7], 6.5, 0xf4f8ff); luz(5, 2.2, [9, 3.4, 2.4], 4.5); luz(5, 2.2, [-9, 3.2, -2.4], 3.6); luz(14, 0.35, [0, 1.2, 9], 1.6, 0xbfd6e6); luz(14, 0.35, [0, 1.2, -9], 1.6, 0xbfd6e6);
    const g = new T.PMREMGenerator(this.render); this.escena.environment = g.fromScene(s, 0.02).texture; g.dispose();
  }

  /** Las líneas de la pista: corren hacia atrás a la velocidad del carro. */
  private carretera() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d')!;
    x.fillStyle = '#fff'; x.fillRect(0, 14, 256, 5); x.fillRect(0, 237, 256, 5); // bordes de la pista
    const m = new T.CanvasTexture(c); m.wrapS = T.RepeatWrapping; m.repeat.set(6, 1); m.anisotropy = 4;
    x.fillStyle = 'rgba(255,255,255,.8)'; x.fillRect(0, 60, 120, 5); x.fillRect(0, 191, 120, 5); // líneas de los carriles
    const a = document.createElement('canvas'); a.width = 128; a.height = 32; const y = a.getContext('2d')!, d = y.createLinearGradient(0, 0, 128, 0);
    d.addColorStop(0, '#000'); d.addColorStop(0.3, '#fff'); d.addColorStop(0.7, '#fff'); d.addColorStop(1, '#000'); y.fillStyle = d; y.fillRect(0, 0, 128, 32);
    const v = this.via = new T.Mesh(new T.PlaneGeometry(36, 7.4), new T.MeshBasicMaterial({ map: m, alphaMap: new T.CanvasTexture(a), transparent: true, depthWrite: false, opacity: 0 }));
    v.rotation.x = -Math.PI / 2; v.position.y = 0.002; v.renderOrder = -2; this.escena.add(v);
  }
  /** Modo claro u oscuro: cambia el piso y el color de las líneas. */
  claro(si: boolean) { this.piso!.color.set(si ? 0xaeb8c0 : 0x1b252c); this.piso!.envMapIntensity = si ? 0.7 : 0.12; (this.via!.material as T.MeshBasicMaterial).color.set(si ? 0x5a6670 : 0xc9d3da); this.pintar(); }
  /** Con el cajón de apps abierto, o el carro apagado, no se dibuja nada. */
  dormir(si: boolean) { if (si === this.dormido) return; this.dormido = si; this.antes = 0; if (!si) this.pintar(); }

  private luces() {
    const sol = new T.DirectionalLight(0xffffff, 1.9); sol.position.set(2.4, 7.5, 3.4); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.radius = 7; sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.02;
    Object.assign(sol.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 14 }); this.escena.add(sol);
    const relleno = new T.DirectionalLight(0xdce8f2, 1.5); relleno.position.set(-6, 2.6, -3.5); this.escena.add(relleno); // para que atrás se note el gris
    // Piso que se desvanece hacia los bordes y recibe la sombra y la luz de los faros
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')!, d = x.createRadialGradient(128, 128, 20, 128, 128, 126); d.addColorStop(0, '#fff'); d.addColorStop(0.4, '#8a8a8a'); d.addColorStop(0.7, '#2a2a2a'); d.addColorStop(1, '#000'); x.fillStyle = d; x.fillRect(0, 0, 256, 256);
    const piso = new T.Mesh(new T.PlaneGeometry(18, 18), new T.MeshStandardMaterial({ color: 0x1b252c, roughness: 0.95, envMapIntensity: 0.12, transparent: true, alphaMap: new T.CanvasTexture(c), depthWrite: false })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; piso.renderOrder = -3; this.escena.add(piso); this.piso = piso.material; this.carretera();
    // Sombra de contacto bajo el carro
    const k = document.createElement('canvas'); k.width = 256; k.height = 128; const y = k.getContext('2d')!; y.filter = 'blur(13px)'; y.fillStyle = 'rgba(0,0,0,.95)'; y.beginPath(); y.rect(30, 28, 196, 72); y.fill();
    const sombra = new T.Mesh(new T.PlaneGeometry(5.5, 2.75), new T.MeshBasicMaterial({ map: new T.CanvasTexture(k), transparent: true, depthWrite: false, opacity: 0.85 })); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.004; sombra.renderOrder = -1; this.escena.add(sombra);

    const h = document.createElement('canvas'); h.width = h.height = 128; const z = h.getContext('2d')!, q = z.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.14, 'rgba(255,255,255,.55)'); q.addColorStop(0.4, 'rgba(255,255,255,.12)'); q.addColorStop(1, 'rgba(255,255,255,0)'); z.fillStyle = q; z.fillRect(0, 0, 128, 128); const mapa = new T.CanvasTexture(h);
    const halo = (n: string, color: number, tam: number, en: [number, number, number][]) => { this.halos[n] = en.map(p => { const o = new T.Sprite(new T.SpriteMaterial({ map: mapa, color, blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0 })); o.position.set(...p); o.scale.setScalar(tam); o.renderOrder = 5; this.escena.add(o); return o; }); };
    // Cada brillo sale del centro de su óptica en el modelo, un poco hacia afuera
    const f = this.modelo.focos, fuera = ([x, y, z]: [number, number, number], lado = 1): [number, number, number] => [x + Math.sign(x) * 0.025, y, z * lado];
    const dos = (n: string) => f[n]!.flatMap(p => p[2] ? [fuera(p), fuera(p, -1)] : [fuera(p)]);
    halo('baja', 0xdfeaff, 1.0, dos('baja')); halo('alta', 0xe8f0ff, 1.25, dos('alta')); halo('dia', 0xffffff, 0.45, dos('dia')); halo('niebla', 0xffedc8, 0.7, dos('niebla'));
    halo('freno', 0xff2016, 0.85, dos('freno')); halo('tercera', 0xff2016, 0.45, dos('tercera')); halo('cola', 0xff2016, 0.4, dos('cola')); halo('reversa', 0xffffff, 0.6, dos('reversa'));
    halo('giroDer', 0xff8a10, 0.65, f.giro!.map(p => fuera(p))); halo('giroIzq', 0xff8a10, 0.65, f.giro!.map(p => fuera(p, -1)));
    // Los brillos que van en el portón suben con él
    for (const o of [...this.halos.freno!.slice(2), ...this.halos.tercera!, ...this.halos.reversa!]) this.modelo.puertas.maletera.nodo.attach(o);
    const faro = (lado: number, n: string, color: number, ang: number, lejos: number) => { const s = new T.SpotLight(color, 0, 14, ang, 1, 1.3); s.position.set(2.0, 0.87, lado * 0.66); s.target.position.set(lejos, 0, lado * 0.8); this.escena.add(s, s.target); (this.lampara[n] ??= []).push(s); };
    for (const s of [1, -1]) { faro(s, 'baja', 0xe9f1ff, 0.62, 4.4); faro(s, 'alta', 0xe9f1ff, 0.5, 7.5); }
    const punto = (n: string, color: number, p: [number, number, number]) => { const l = new T.PointLight(color, 0, 4, 1.8); l.position.set(...p); this.escena.add(l); (this.lampara[n] ??= []).push(l); };
    punto('freno', 0xff2010, [-2.75, 0.8, 0]); punto('reversa', 0xffffff, [-2.7, 0.7, 0]); punto('giroDer', 0xff8a10, [2.6, 0.55, 1.15]); punto('giroDer', 0xff8a10, [-2.65, 0.6, 1.15]); punto('giroIzq', 0xff8a10, [2.6, 0.55, -1.15]); punto('giroIzq', 0xff8a10, [-2.65, 0.6, -1.15]);
    // Haz visible en el aire
    for (const s of [1, -1]) {
      const g = new T.CylinderGeometry(0.05, 0.95, 4.2, 40, 1, true); g.translate(0, -2.1, 0); g.rotateZ(Math.PI / 2);
      const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { fuerza: { value: 0 } },
        vertexShader: 'varying float d;varying vec3 n;varying vec3 v;void main(){d=position.x/4.2;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
        fragmentShader: 'uniform float fuerza;varying float d;varying vec3 n;varying vec3 v;void main(){float a=pow(1.-clamp(d,0.,1.),2.2)*pow(abs(dot(n,v)),1.6);gl_FragColor=vec4(vec3(.82,.9,1.)*a*fuerza,a*fuerza);}' });
      const o = new T.Mesh(g, m); o.position.set(1.93, 0.88, s * 0.70); o.rotation.set(0, s * -0.03, -0.055); o.renderOrder = 4; o.visible = false; this.haces.push(o); this.escena.add(o);
    }
  }

  /** Lo que dice el carro, señal por señal. */
  actualizar(real: Record<string, Valor>) {
    this.ultimo = real; const v = { ...real, ...this.muestra };
    for (const p of PUERTAS) this.meta[p] = v[p] === true ? 1 : 0;
    const em = v.emergencia === true, q = this.quiere;
    this.giro = { izq: em || v.direccional === 'Izquierda', der: em || v.direccional === 'Derecha' };
    const baja = v.luz_baja === true, alta = v.luz_alta === true, pos = v.luz_posicion === true, freno = v.freno === true;
    q.baja = baja ? 1 : 0; q.alta = alta ? 1 : 0; q.dia = v.luz_dia === true ? 1 : 0; q.posicion = pos || baja || v.luz_dia === true ? 1 : 0; q.niebla = v.luz_niebla === true ? 1 : 0; q.cola = pos || baja ? 1 : 0; q.freno = freno ? 1 : pos || baja ? 0.36 : 0; q.tercera = freno ? 1 : 0; q.reversa = v.marcha === 'R' ? 1 : 0;
    this.km = typeof v.velocidad === 'number' ? v.velocidad * (v.marcha === 'R' ? -1 : 1) : 0;
    this.modelo.cinturon.visible = v.cinturon_suelto !== true;
    // Las ruedas giran bastante menos que el volante
    this.metaGuia = typeof v.volante === 'number' ? Math.max(-0.6, Math.min(0.6, (v.volante * Math.PI) / 180 / 14.8)) : 0;
    if (this.fija) { const k = PUERTAS.map(p => this.meta[p]).join(''); if (k !== this.vestido) { this.vestido = k; this.vestir(null); } if (this.auto && !this.pausaAuto) this.seguirSolo(v); }
    this.pintar();
  }
  /** Mueve o enciende una pieza un momento para enseñar cuál es, sin tocar lo que dice el carro. */
  mostrar(senal: string, alFinal: () => void) {
    clearTimeout(this.reloj);
    this.muestra = { [senal]: { direccional: 'Izquierda', marcha: 'R' }[senal] ?? this.ultimo[senal] !== true };
    this.actualizar(this.ultimo);
    this.reloj = window.setTimeout(() => { this.muestra = {}; this.actualizar(this.ultimo); alFinal(); }, 2200);
  }
  color(c: string) { this.modelo.pintura.color.set(c); this.modelo.pintura.metalness = /^#(f|e)/i.test(c) ? 0 : 0.35; this.pintar(); }
  resaltar(parte: string | null) { this.vestir(parte); this.pintar(); }
  /** Pinta las piezas que hay que notar: la elegida en azul y, en la vista fija, las abiertas en rojo. */
  private vestir(parte: string | null) {
    for (const [k, p] of Object.entries(this.modelo.puertas)) p.nodo.traverse(o => { if (o instanceof T.Mesh && (o.material === this.modelo.pintura || o.userData.suya)) { o.userData.suya ??= o.material; o.material = k === parte ? this.tono() : this.fija && this.meta[k] ? this.alarma() : o.userData.suya; } });
  }
  private elegida: T.MeshPhysicalMaterial | null = null;
  private tono() { const m = this.elegida ??= this.modelo.pintura.clone(); m.color.copy(this.modelo.pintura.color); m.emissive.set(0x2f86d8); m.emissiveIntensity = 0.16; return m; }
  private roja: T.MeshPhysicalMaterial | null = null;
  private alarma() { const m = this.roja ??= this.modelo.pintura.clone(); m.color.set(0xd8322b); m.metalness = 0; m.emissive.set(0xff2a1c); m.emissiveIntensity = 0.22; return m; }

  private fija: boolean;
  private auto = false;
  private actual: Vista = 'inicio';
  private peso = 0;
  private vuelta = 0;
  private espera: Vista | null = null;
  /** Una vista fija, o «auto» para que la cámara busque sola lo que está pasando. */
  seguir(v: Vista | 'auto') { clearTimeout(this.vuelta); clearTimeout(this.regreso); this.pausaAuto = false; this.espera = null; this.auto = v === 'auto'; this.peso = 0; if (v === 'auto') this.seguirSolo(this.ultimo, true); else this.ir(v); }
  private ir(v: Vista) { this.actual = v; this.vista(v); }
  private seguirSolo(v: Record<string, Valor>, ya = false) {
    const { vista, peso } = vistaPara(v);
    if (vista === this.espera && !ya) return; // ya va para allá; la velocidad cambia a cada rato y no debe reiniciar la espera
    clearTimeout(this.vuelta); this.espera = null;
    if (vista === this.actual) { this.peso = peso; return; }
    const mover = () => { this.espera = null; this.peso = peso; this.ir(vista); };
    // A lo importante va enseguida; para volver espera, así se alcanza a ver cómo se cierra la puerta
    if (ya || peso > this.peso || (peso === 2 && this.peso === 2)) mover(); else { this.espera = vista; this.vuelta = window.setTimeout(mover, 2500); }
  }

  private lugar(v: Vista): T.Vector3 { const [az, el, d0] = VISTAS[v], d = v === 'arriba' ? d0 : d0 * 1.3, a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return new T.Vector3(Math.cos(a) * Math.cos(e) * d, Math.sin(e) * d, -Math.sin(a) * Math.cos(e) * d).add(new T.Vector3(...centroDe(v))); }
  /** Desde arriba el carro llena el alto y caben las puertas abiertas; en las demás vistas se abre el campo solo si el cuadro es angosto. */
  private campo(v: Vista): number { const c = this.render.domElement, x = c.clientWidth / (c.clientHeight || 1) || 1; return v === 'arriba' ? (2 * Math.atan(Math.max(3.9, 2.25 / x) / 13.3) * 180) / Math.PI : x < 1.35 ? Math.min(46, 26 * (1.35 / x)) : 26; }
  vista(v: Vista) {
    this.actual = v;
    const t = this.control.target, de = new T.Spherical().setFromVector3(this.camara.position.clone().sub(t)), a = new T.Spherical().setFromVector3(this.lugar(v).sub(new T.Vector3(...centroDe(v))));
    a.theta = de.theta + Math.atan2(Math.sin(a.theta - de.theta), Math.cos(a.theta - de.theta)); // por el camino corto
    this.viaje = { de, a, t: suave() ? 0 : 1, desde: t.clone(), hasta: new T.Vector3(...centroDe(v)), campo: [this.camara.fov, this.campo(v)] }; this.pintar();
  }
  acercar(k: number) { const t = this.control.target, d = this.camara.position.clone().sub(t); d.setLength(Math.min(14, Math.max(4.5, d.length() * k))); this.camara.position.copy(t).add(d); this.control.update(); this.pintar(); }

  private rayo = new T.Raycaster();
  private get cenital() { const p = this.camara.position; return p.y > 4 * Math.hypot(p.x, p.z); }
  private tocada(e: PointerEvent): string | null {
    const b = this.render.domElement.getBoundingClientRect(); this.rayo.setFromCamera(new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), this.camara);
    const h = this.rayo.intersectObject(this.modelo.raiz, true).find(x => x.object.visible); if (!h) return this.zona();
    for (let o: T.Object3D | null = h.object; o; o = o.parent) { if (o instanceof T.Mesh) { const l = Object.entries(this.modelo.luces).find(([, m]) => m === (o as T.Mesh).material); if (l) return SENAL_DE_LUZ[l[0]]!; if (o.material === this.modelo.mica) return h.point.x > 2.0 ? 'luz_alta' : 'luz_baja'; } if (o.name === 'interior') return 'cinturon_suelto'; if (o.name === 'maletera' || /^(puerta|rueda)_/.test(o.name)) return o.name; }
    return this.zona();
  }
  /** Desde arriba las puertas casi no se ven: basta tocar cerca de su lado. */
  private zona(): string | null {
    const p = this.cenital ? this.rayo.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -1), new T.Vector3()) : null; if (!p) return null;
    const z = Math.abs(p.z); if (p.x < -1.9 && p.x > -3.2 && z < 0.8) return 'maletera';
    return z < 0.5 || z > 2 || p.x > 1.1 || p.x < -1.6 ? null : `puerta_${p.x > -0.4 ? 'd' : 't'}${p.z < 0 ? 'i' : 'd'}`;
  }

  /** Cuánto mira la luz hacia la cámara: 1 de frente, negativo de espaldas. */
  private frente(h: T.Object3D): number {
    const p = h.getWorldPosition(new T.Vector3()), mira = new T.Vector3(Math.sign(p.x), 0, Math.sign(p.z) * (Math.abs(p.z) > 0.3 ? 0.45 : 0)).normalize();
    const hacia = this.camara.position.clone().sub(p).normalize();
    return Math.max(mira.dot(hacia), 0.62 * T.MathUtils.smoothstep(hacia.y, 0.8, 0.97)); // desde arriba también se ve el brillo, más suave
  }
  pintar = () => { if (!this.pedido && !this.suelto && !this.dormido && this.aLaVista) this.pedido = requestAnimationFrame(this.cuadro); };
  private cuadro = (t: number) => {
    this.pedido = 0;
    // Al lado de los relojes basta la mitad de cuadros por segundo
    if (this.fija && !this.viaje && this.antes && t - this.antes < 30) { this.pintar(); return; }
    const dt = Math.min(0.05, this.antes ? (t - this.antes) / 1000 : 0.016), quieto = !suave(); let sigue = false;
    for (const p of PUERTAS) {
      const x = this.modelo.puertas[p], d = this.meta[p]! - this.abre[p]!;
      if (Math.abs(d) > 0.0005) { this.abre[p] = quieto || Math.abs(d) < 0.003 ? this.meta[p]! : this.abre[p]! + d * (1 - Math.exp(-dt * 8)); sigue = true; this.render.shadowMap.needsUpdate = true; } // la sombra solo cambia si algo se abre
      x.nodo.rotation[x.eje] = x.abierta * this.abre[p]!;
    }
    const prende = (t / 1000) % 0.72 < 0.38; // unas 85 veces por minuto, como el relé real
    this.quiere.giroIzq = this.giro.izq && prende ? 1 : 0; this.quiere.giroDer = this.giro.der && prende ? 1 : 0;
    if (this.giro.izq || this.giro.der) sigue = true;
    for (const [k, m] of Object.entries(this.modelo.luces)) {
      const d = this.quiere[k]! - this.brillo[k]!;
      if (Math.abs(d) > 0.004) { this.brillo[k] = this.brillo[k]! + d * (1 - Math.exp(-dt * 22)); sigue = true; } else this.brillo[k] = this.quiere[k]!;
      const b = this.brillo[k]!; m.emissiveIntensity = b * (m.userData.brillo as number);
      for (const h of this.halos[k] ?? []) { // el destello solo se ve de frente a la luz
        const f = b > 0.01 ? T.MathUtils.smoothstep(this.frente(h), 0.05, 0.75) : 0; h.material.opacity = b * f * (k === 'cola' ? 0.35 : 0.8); h.visible = f > 0; }
      for (const l of this.lampara[k] ?? []) l.intensity = b * (l instanceof T.SpotLight ? (k === 'alta' ? 95 : 55) : k === 'freno' ? 4 : k === 'reversa' ? 3 : 1.6);
    }
    const haz = Math.max(this.brillo.baja! * 0.16, this.brillo.alta! * 0.30); for (const h of this.haces) { h.visible = haz > 0.005; (h.material as T.ShaderMaterial).uniforms.fuerza!.value = haz; }
    // Con los faros encendidos baja la luz del estudio, para que se noten
    const amb = 1 - 0.15 * Math.max(this.brillo.baja!, this.brillo.alta!); if (Math.abs(amb - this.ambiente) > 0.002) { this.ambiente += (amb - this.ambiente) * (1 - Math.exp(-dt * 6)); sigue = true; } this.escena.environmentIntensity = this.ambiente;
    const dg = this.metaGuia - this.guia; if (Math.abs(dg) > 0.002) { this.guia += quieto ? dg : dg * (1 - Math.exp(-dt * 10)); sigue = true; }
    for (const r of this.modelo.ruedas) if (r.parent!.position.x > 0) { r.rotation.order = 'YXZ'; r.rotation.y = this.guia; }
    if (this.km) { this.rueda -= ((this.km / 3.6) / RUEDA) * dt; if (!quieto) { for (const r of this.modelo.ruedas) r.rotation.z = this.rueda; sigue = true; } }
    { // la pista aparece al moverse y corre a la velocidad real
      const l = this.via!.material as T.MeshBasicMaterial, q = this.km ? 0.55 : 0.16, f = q - l.opacity; if (Math.abs(f) > 0.004) { l.opacity += f * (1 - Math.exp(-dt * 3)); sigue = true; }
      if (this.km) l.map!.offset.x = (l.map!.offset.x + ((this.km / 3.6) * dt) / 6) % 1; }
    if (this.viaje) { const v = this.viaje; v.t = Math.min(1, v.t + dt / 0.9); const k = 1 - (1 - v.t) ** 3, m = (a: number, b: number) => a + (b - a) * k; this.camara.fov = m(...v.campo); this.camara.updateProjectionMatrix(); this.control.target.lerpVectors(v.desde, v.hasta, k); this.camara.position.setFromSpherical(new T.Spherical(m(v.de.radius, v.a.radius), m(v.de.phi, v.a.phi), m(v.de.theta, v.a.theta))).add(this.control.target); if (v.t >= 1) this.viaje = null; else sigue = true; }
    this.control.update();
    this.render.render(this.escena, this.camara); this.cuadros++;
    const an = this.render.domElement.clientWidth, al = this.render.domElement.clientHeight, p = new T.Vector3();
    const cenital = this.cenital, aPx = (v: T.Vector3): [number, number] => { v.project(this.camara); return [((v.x + 1) / 2) * an, ((1 - v.y) / 2) * al]; };
    for (const r of this.rotulos) {
      const v = this.ultimo[r.parte], abierta = v === true; r.nodo.hidden = !abierta && !(cenital && this.mensajes); if (r.nodo.hidden) continue;
      r.nodo.dataset.estado = abierta ? 'abierta' : v === false ? 'cerrada' : 'sin-dato';
      r.estado.textContent = this.mensajes ? `${abierta ? 'Abierta' : v === false ? 'Cerrada' : 'Sin dato'}, ${this.mensajes[r.parte]}` : '';
      if (cenital) { const [x, y] = aPx(p.copy(r.lado)); r.nodo.style.transform = `translate(${x}px, ${y}px) translate(${r.lado.z < 0 ? -100 : 0}%, -50%)`; continue; }
      const [x, y] = aPx(r.en.getWorldPosition(p)); r.nodo.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }
    this.antes = sigue ? t : 0;
    if (sigue) this.pintar();
  };
  cerrar() { this.suelto = true; clearTimeout(this.regreso); cancelAnimationFrame(this.pedido); clearTimeout(this.reloj); clearTimeout(this.vuelta); this.medir.disconnect(); this.ojo.disconnect(); this.control.dispose(); for (const r of this.rotulos) r.nodo.remove(); this.escena.traverse(o => { if (o instanceof T.Mesh) o.geometry.dispose(); }); this.escena.environment?.dispose(); this.render.dispose(); }
}
