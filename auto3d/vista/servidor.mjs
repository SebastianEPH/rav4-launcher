// Vista previa del launcher en el navegador: npm run vista → http://localhost:4180
// Muestra los archivos reales de assets/web, recarga sola al cambiarlos y guarda las notas en vista/notas.md.
import { createServer } from 'node:http';
import { appendFile, readdir, readFile } from 'node:fs/promises';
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
const oyentes = new Set();
let reloj;
const avisar = () => { clearTimeout(reloj); reloj = setTimeout(() => { for (const o of oyentes) o.write('data: cambio\n\n'); }, 150); };

if (!process.env.SOLO_LITE) await vigilar(); // la versión web no hace falta para ver Lite
watch(WEB, avisar);
watch(AQUI, (_, f) => { if (f === 'index.html') avisar(); });

createServer(async (q, r) => {
  try {
    const url = new URL(q.url, 'http://x');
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
        const x = JSON.parse(c); for (const k of Object.keys(carro)) if (typeof x[k] === typeof carro[k]) carro[k] = x[k];
      }
      r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(carro)); return;
    }
    // Apariencia, abrir la cámara y con qué imágenes. Las fotos son de la casa del dueño: viven en ../orbita-360/vista/datos/escenas, que no se sube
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
}).listen(PUERTO, '127.0.0.1', () => console.log(`Vista previa: http://localhost:${PUERTO}`));
