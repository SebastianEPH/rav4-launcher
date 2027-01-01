// Habla con el emulador de Android por su canal interno (el mismo que usa Android Studio): imagen en vivo y dedo en tiempo real.
// La llave la escribe el propio emulador en la carpeta del usuario al arrancar; solo sirve en esta Mac y mientras está encendido.
import { readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import grpc from '@grpc/grpc-js';
import loader from '@grpc/proto-loader';

const SDK = process.env.ANDROID_SDK_ROOT ?? '/opt/homebrew/share/android-commandlinetools', DIR = join(homedir(), 'Library/Caches/TemporaryItems/avd/running');
const Emulador = grpc.loadPackageDefinition(loader.loadSync(join(SDK, 'emulator/lib/emulator_controller.proto'), { enums: Number })).android.emulation.control.EmulatorController;
let actual = null;
/** Si un emulador se cierra de golpe deja su ficha: sin esto se hablaba con uno que ya no existe y la pantalla salía negra. */
const vive = x => { try { process.kill(Number(x.match(/\d+/)[0]), 0); return true; } catch { return false; } };
function conectar() {
  const f = readdirSync(DIR).filter(x => /^pid_\d+\.ini$/.test(x)).filter(vive).map(x => Object.fromEntries(readFileSync(join(DIR, x), 'utf8').split('\n').map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]))).find(x => x['port.serial'] === (process.env.EMU ?? '5554'));
  if (!f) throw new Error('emulador apagado');
  if (actual?.llave !== f['grpc.token']) { const m = new grpc.Metadata(); m.add('authorization', `Bearer ${f['grpc.token']}`); actual = { llave: f['grpc.token'], m, c: new Emulador(`127.0.0.1:${f['grpc.port']}`, grpc.credentials.createInsecure(), { 'grpc.max_receive_message_length': 3e7 }) }; }
  return actual;
}
/** Cada cambio de la pantalla, en RGBA de 1280 × 800. Devuelve la función que lo detiene. */
export function imagen(alLlegar, alCortar) {
  const { c, m } = conectar(), s = c.streamScreenshot({ format: 1, width: 1280, height: 800 }, m);
  s.on('data', d => alLlegar(d.image)); s.on('error', alCortar); s.on('end', alCortar);
  return () => s.cancel();
}
export const dedo = (x, y, abajo) => new Promise((si, no) => { const { c, m } = conectar(); c.sendMouse({ x, y, buttons: abajo ? 1 : 0 }, m, e => (e ? no(e) : si())); });
