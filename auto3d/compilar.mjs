// Compila el carro 3D a un solo archivo que entienda el WebView de la radio (Chrome 80; se apunta a 74 por margen).
import { context, build } from 'esbuild';
import { fileURLToPath } from 'node:url';
const ruta = p => fileURLToPath(new URL(p, import.meta.url));
export const opciones = { entryPoints: [ruta('src/entrada.ts')], outfile: ruta('../assets/web/auto3d.js'), bundle: true, minify: true, format: 'iife', target: 'chrome74', legalComments: 'inline', logLevel: 'info' };
export const vigilar = async () => { const c = await context(opciones); await c.watch(); };
if (process.argv[1] === fileURLToPath(import.meta.url)) await build(opciones);
