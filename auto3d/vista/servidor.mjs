// Vista previa del launcher en el navegador: npm run vista → http://localhost:4180
// Muestra los archivos reales de assets/web, recarga sola al cambiarlos y guarda las notas en vista/notas.md.
import { createServer } from 'node:http';
import { appendFile, copyFile, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { watch } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { vigilar } from '../compilar.mjs';
import { dedo, imagen } from './emulador.mjs';
import { carro } from './carro.mjs';
import { apagar, encender, estado, mira } from './energia.mjs';

const AQUI = fileURLToPath(new URL('.', import.meta.url)), WEB = fileURLToPath(new URL('../../assets/web/', import.meta.url));
const PUERTO = Number(process.env.PUERTO ?? 4180), TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const ESCENAS = fileURLToPath(new URL('../../../orbita-360/vista/datos/escenas/', import.meta.url));
const ADB = `${process.env.ANDROID_SDK_ROOT ?? '/opt/homebrew/share/android-commandlinetools'}/platform-tools/adb`;
const adb = (...a) => new Promise((si, no) => execFile(ADB, ['-s', `emulator-${process.env.EMU ?? 5554}`, ...a], { encoding: 'buffer', maxBuffer: 2e7, timeout: 15000 }, (e, d) => (e ? no(e) : si(d))));
// ---------- los videos de un paseo, como si fueran la cámara en vivo. Se preparan con ../orbita-360/vista/paseo.py y no se suben ----------
const VIDEOS = fileURLToPath(new URL('../../../orbita-360/vista/datos/videos/', import.meta.url)), CALS = fileURLToPath(new URL('../../../config-360-rav4/calibraciones/', import.meta.url));
const FILES = '/sdcard/Android/data/pe.radio.rav4.lite/files', paseo = { video: '', foto: '', anda: true, pos: 0, dura: 0, datos: true, cal: '', turno: 0, salto: '0 0' };
const FOTOS = join(VIDEOS, '../fotos/'), CAPTURAS = join(VIDEOS, '../capturas/');
let ruta = [], puesto = false;
const capturas = async () => Promise.all((await readdir(CAPTURAS).catch(() => [])).filter(n => /^\d+$/.test(n)).sort((a, b) => b - a).map(async n => JSON.parse(await readFile(join(CAPTURAS, n, 'datos.json'), 'utf8').catch(() => 'null')))).then(l => l.filter(Boolean));
/** Lo que se ve en ese instante y todo lo que hace falta para volver a él: el video o la foto, el momento, el ángulo y las cuatro cámaras. Detiene el video para que todo sea del mismo cuadro. */
async function capturar(nota) {
  if (paseo.video && paseo.anda) { await pasear({ anda: false }); await new Promise(r => setTimeout(r, 900)); paseo.pos = Number(String(await adb('exec-out', 'cat', `${FILES}/vista/pos.txt`)).split(' ')[0]) || paseo.pos; }
  const n = Math.max(0, ...(await readdir(CAPTURAS).catch(() => [])).map(Number).filter(Number.isFinite)) + 1, d = join(CAPTURAS, String(n)); await mkdir(d, { recursive: true });
  await writeFile(join(d, 'pantalla.png'), await adb('exec-out', 'screencap', '-p'));
  let ojo = null; try { ojo = JSON.parse(String(await adb('exec-out', 'cat', `${FILES}/vista/reglas.json`))); } catch { }
  const x = { n, hora: new Date().toLocaleTimeString('es-PE'), video: paseo.video, foto: paseo.foto, pos: paseo.pos, cal: paseo.cal, mirada: ojo?.mirada ?? null, abierta: !!ojo?.abierta, carro: { ...carro }, nota: String(nota ?? '').slice(0, 500) };
  await writeFile(join(d, 'datos.json'), JSON.stringify(x, null, 1));
  if (paseo.video) execFile('ffmpeg', ['-v', 'error', '-y', '-ss', String(Math.max(0, paseo.pos - 4)), '-i', join(VIDEOS, `${paseo.video}.mp4`), '-t', String(Math.min(4, paseo.pos) + .02), '-fps_mode', 'passthrough', '-update', '1', join(d, 'camaras.png')]   /* el último cuadro hasta ese momento: el video tiene huecos */, () => {});
  else if (paseo.foto) await copyFile(join(FOTOS, `${paseo.foto}.png`), join(d, 'camaras.png'));
  return x;
}
/** Cada video tiene su archivo en el emulador: cambiar es solo decir cuál. Se copian todos al encender. */
const archivo = v => `v${parseInt(v, 10)}.mp4`, puestos = new Set();
const copiar = async v => { if (puestos.has(v)) return; const f = join(VIDEOS, `${v}.mp4`), d = `${FILES}/vista/${archivo(v)}`, n = (await stat(f)).size;
  if (String(await adb('shell', `stat -c %s ${d} 2>/dev/null; true`)).trim() !== String(n)) await new Promise((si, no) => execFile(ADB, ['-s', `emulator-${process.env.EMU ?? 5554}`, 'push', f, d], { timeout: 60000 }, e => (e ? no(e) : si()))); puestos.add(v); };
/** Las órdenes van de a una: con varios toques seguidos se pisaban. */
let fila = Promise.resolve();
const enFila = f => (fila = fila.then(f).catch(e => console.log(`paseo: ${e.message}`)));
const ordenar = () => adb('shell', `printf '%s\n%s\n%s\n' '${paseo.video ? archivo(paseo.video) : ''}' '${paseo.anda ? 'anda' : 'pausa'}' '${paseo.salto}' > ${FILES}/vista/video.txt`);
const pasear = async x => {
  if (typeof x.cal === 'string' && (await readdir(CALS)).includes(x.cal)) { await adb('push', join(CALS, x.cal), `${FILES}/calibracion.json`); await adb('shell', `touch ${FILES}/calibracion.json`); paseo.cal = x.cal; }
  if (typeof x.datos === 'boolean') paseo.datos = x.datos;
  if (typeof x.anda === 'boolean') paseo.anda = x.anda;
  if (Number.isFinite(x.salto) && !x.video) { paseo.salto = `${Math.max(0, x.salto)} ${++paseo.turno}`; paseo.pos = x.salto; }
  if (x.video === '') { paseo.video = ''; } else if (typeof x.video === 'string' && (await readdir(VIDEOS)).includes(`${x.video}.mp4`)) {
    await copiar(x.video);
    ruta = JSON.parse(await readFile(join(VIDEOS, `${x.video}.json`), 'utf8')); Object.assign(paseo, { foto: '', video: x.video, ultimo: x.video, anda: true, pos: x.salto ?? 0, datos: true, salto: `${x.salto ?? 0} ${++paseo.turno}` });
  }
  if (typeof x.foto === 'string' && (await readdir(FOTOS)).includes(`${x.foto}.png`)) {
    paseo.video = ''; await adb('push', join(FOTOS, `${x.foto}.png`), `${FILES}/vista/camaras.png`); await adb('shell', `touch ${FILES}/vista/camaras.png`);
    paseo.foto = x.foto; Object.assign(carro, JSON.parse(await readFile(join(FOTOS, `${x.foto}.json`), 'utf8')), { contacto: true, freno_mano: false });
  }
  if ('video' in x || 'foto' in x || 'anda' in x || 'salto' in x) await ordenar();
  // elegir algo es para verlo: la cámara se abre, aunque ahí el carro esté en P y se cierre sola
  if (x.video || x.foto) setTimeout(() => adb('shell', 'am', 'broadcast', '-a', 'pe.radio.rav4.lite.VISTA', '--ez', 'camara', 'true').catch(() => {}), 1100);
};
setInterval(async () => {
  if (estado().estado !== 'listo') { paseo.video = ''; puesto = false; puestos.clear(); return; }
  // solo el paseo más nuevo, con la última calibración (pedido del dueño: nada de fotos ni calibraciones de antes)
  if (!puesto) { puesto = true; enFila(async () => { const v = (await readdir(VIDEOS).catch(() => [])).filter(n => n.endsWith('.mp4')).sort(), k = (await readdir(CALS).catch(() => [])).filter(n => n.endsWith('.json')).sort(); try { await pasear({ cal: k.at(-1), video: (v.find(n => n.includes('Avenida')) ?? v[0])?.slice(0, -4) }); } catch (e) { console.log(`paseo: ${e.message}`); } for (const n of v) await copiar(n.slice(0, -4)).catch(e => console.log(`copiar: ${e.message}`)); }); return; }
  if (!paseo.video) return;
  try { const [p, d, q] = String(await adb('exec-out', 'cat', `${FILES}/vista/pos.txt`)).split(' ').map((x, i) => (i < 2 ? Number(x) : x.trim())); if (Number.isFinite(p) && q === archivo(paseo.video)) { paseo.pos = p; paseo.dura = d; } } catch { return; }
  if (paseo.datos) { const a = {}; for (const [t, v] of ruta) { if (t > paseo.pos) break; Object.assign(a, v); } Object.assign(carro, a, { contacto: true, freno_mano: false, rpm: 800 + (a.velocidad ?? 0) * 40 }); }
}, 400).unref();
const oyentes = new Set();
let reloj;
const avisar = () => { clearTimeout(reloj); reloj = setTimeout(() => { for (const o of oyentes) o.write('data: cambio\n\n'); }, 150); };

if (!process.env.SOLO_LITE) await vigilar(); // la versión web no hace falta para ver Lite
watch(WEB, avisar);
watch(AQUI, (_, f) => { if (f === 'index.html') avisar(); });

createServer(async (q, r) => {
  try {
    const url = new URL(q.url, 'http://x');
    if (process.env.SOLO_LITE && (url.pathname === '/' || url.pathname === '/index.html')) { r.writeHead(302, { location: '/lite.html' }).end(); return; }   // la portada es la interfaz web antigua: confundió al dueño
    if (url.pathname === '/cambios') { r.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' }); r.write(':\n\n'); oyentes.add(r); q.on('close', () => oyentes.delete(r)); return; }
    if (url.pathname === '/nota' && q.method === 'POST') {
      if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; } // así otra página no puede escribir aquí
      let c = ''; for await (const t of q) { c += t; if (c.length > 20000) { r.writeHead(413).end(); return; } }
      const n = JSON.parse(c);
      await appendFile(join(AQUI, 'notas.md'), `## ${new Date().toLocaleString('es-PE')}\n\n${String(n.texto)}\n\nPantalla en ese momento: \`${JSON.stringify(n.estado)}\`\n\n`);
      r.writeHead(204).end(); return;
    }
    if (url.pathname === '/energia') {
      if (q.method === 'POST') {
        if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; }
        let c = ''; for await (const t of q) { c += t; if (c.length > 100) { r.writeHead(413).end(); return; } }
        if (JSON.parse(c).si) encender(); else apagar();
      }
      r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(estado())); return;
    }
    // /radio.html: la pantalla del emulador. Solo habla con el emulador, nunca con otro equipo conectado por ADB
    if (url.pathname === '/pantalla') { const d = await adb('exec-out', 'screencap', '-p'); r.writeHead(200, { 'content-type': 'image/png', 'cache-control': 'no-store' }).end(d); return; }
    if (url.pathname === '/video') { // fotos RGBA seguidas; si el navegador se atrasa, se saltan
      let para = () => {}; const fin = () => { para(); r.end(); }; let cuenta = true; mira(1); r.on('close', () => { if (cuenta) { cuenta = false; mira(-1); } });
      para = imagen(d => { if (!r.writableNeedDrain && d.length === 4096000) r.write(d); }, fin);
      r.writeHead(200, { 'content-type': 'application/octet-stream', 'cache-control': 'no-store' }); q.on('close', para); r.on('close', para); return;
    }
    if (url.pathname === '/dedo' && q.method === 'POST') {
      if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; }
      let c = ''; for await (const t of q) { c += t; if (c.length > 200) { r.writeHead(413).end(); return; } }
      const [x, y, abajo] = JSON.parse(c).map(Number); if (!(x >= 0 && x < 1280 && y >= 0 && y < 800)) { r.writeHead(400).end(); return; }
      await dedo(Math.round(x), Math.round(y), abajo === 1); r.writeHead(204).end(); return;
    }
    // /lite.html: los botones de afuera le dicen al carro simulado qué hacer, y pueden sacar a Órbita de la pantalla para ver el aviso
    if (url.pathname === '/carro') {
      if (q.method === 'POST') {
        if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; }
        let c = ''; for await (const t of q) { c += t; if (c.length > 4000) { r.writeHead(413).end(); return; } }
        paseo.datos = false;   // lo mueve la persona: deja de seguir al video
        const x = JSON.parse(c); for (const k of Object.keys(carro)) if (typeof x[k] === typeof carro[k]) carro[k] = x[k];
      }
      r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(carro)); return;
    }
    // Apariencia, abrir la cámara y con qué imágenes. Las fotos son de la casa del dueño: viven en ../orbita-360/vista/datos/escenas, que no se sube
    if (url.pathname === '/captura' && q.method === 'POST') {
      if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; }
      let c = ''; for await (const t of q) { c += t; if (c.length > 3000) { r.writeHead(413).end(); return; } }
      const x = JSON.parse(c);
      if (Number.isInteger(x.n)) { const f = join(CAPTURAS, String(x.n), 'datos.json'), d = JSON.parse(await readFile(f, 'utf8')); d.nota = String(x.nota ?? '').slice(0, 500); await writeFile(f, JSON.stringify(d, null, 1)); r.writeHead(204).end(); return; }
      const d = await capturar(x.nota); r.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(d)); return;
    }
    { const m = url.pathname.match(/^\/(fotos\/([\d-]+)\.jpg|capturas\/(\d+)\.png)$/); if (m) { const d = await readFile(m[2] ? join(FOTOS, `${m[2]}.jpg`) : join(CAPTURAS, m[3], 'pantalla.png')); r.writeHead(200, { 'content-type': m[2] ? 'image/jpeg' : 'image/png', 'cache-control': 'no-store' }).end(d); return; } }
    if (url.pathname === '/paseo') {
      if (q.method === 'POST') {
        if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; }
        let c = ''; for await (const t of q) { c += t; if (c.length > 300) { r.writeHead(413).end(); return; } }
        const x = JSON.parse(c); await enFila(() => pasear(x));
      }
      const videos = (await readdir(VIDEOS).catch(() => [])).filter(n => n.endsWith('.mp4')).map(n => n.slice(0, -4)).sort(), cals = (await readdir(CALS).catch(() => [])).filter(n => n.endsWith('.json')).sort();
      r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ ...paseo, videos, cals, carro, fotos: (await readdir(FOTOS).catch(() => [])).filter(n => n.endsWith('.png')).map(n => n.slice(0, -4)).sort(), capturas: await capturas() })); return;
    }
    if (url.pathname === '/escenas') { const l = (await readdir(ESCENAS).catch(() => [])).filter(n => /^[\w -]+\.png$/.test(n)).sort(); r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(l)); return; }
    if (url.pathname === '/reglas') { const d = await adb('exec-out', 'cat', '/sdcard/Android/data/pe.radio.rav4.lite/files/vista/reglas.json'); r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(d); return; }
    if (url.pathname === '/vista' && q.method === 'POST') {
      if (!/^application\/json/.test(q.headers['content-type'] ?? '')) { r.writeHead(415).end(); return; }
      let c = ''; for await (const t of q) { c += t; if (c.length > 200) { r.writeHead(413).end(); return; } }
      const x = JSON.parse(c), e = [];
      if (Number.isInteger(x.minuto)) e.push('--ei', 'minuto', String(x.minuto));
      if ([0, 1, 2].includes(x.faros)) e.push('--ei', 'faros', String(x.faros));
      if (x.colores === true) e.push('--ez', 'colores', 'true');
      if (typeof x.camara === 'boolean') e.push('--ez', 'camara', String(x.camara));
      if (e.length) await adb('shell', 'am', 'broadcast', '-a', 'pe.radio.rav4.lite.VISTA', ...e);
      if (typeof x.escena === 'string' && (await readdir(ESCENAS)).includes(x.escena)) { const d = '/sdcard/Android/data/pe.radio.rav4.lite/files/vista/camaras.png'; await adb('push', join(ESCENAS, x.escena), d); await adb('shell', 'touch', d); }
      r.writeHead(204).end(); return;
    }
    const web = url.pathname.startsWith('/web/'), base = web ? WEB : AQUI, f = normalize(join(base, decodeURIComponent(web ? url.pathname.slice(5) : url.pathname === '/' ? 'index.html' : url.pathname)));
    if (!f.startsWith(base.endsWith(sep) ? base : base + sep)) { r.writeHead(403).end(); return; }
    const d = await readFile(f);
    r.writeHead(200, { 'content-type': `${TIPOS[extname(f)] ?? 'application/octet-stream'}; charset=utf-8`, 'cache-control': 'no-store' }).end(d);
  } catch { r.writeHead(404).end('No existe'); }
}).listen(PUERTO, '127.0.0.1', () => console.log(`Vista previa: http://localhost:${PUERTO}${process.env.SOLO_LITE ? '/lite.html' : ''}`));
