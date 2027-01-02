// Enciende y apaga el emulador desde la página. Gasta mucho procesador: se apaga solo si nadie mira la pantalla.
import { execFile, spawn } from 'node:child_process';

const SDK = process.env.ANDROID_SDK_ROOT ?? '/opt/homebrew/share/android-commandlinetools', PUERTO = process.env.EMU ?? '5554', AVD = process.env.AVD ?? 'rav4', SOLO = 5 * 60000;
const adb = (...a) => new Promise(si => execFile(`${SDK}/platform-tools/adb`, ['-s', `emulator-${PUERTO}`, ...a], { timeout: 8000 }, (e, d) => si(e ? '' : String(d).trim())));
const dormir = ms => new Promise(r => setTimeout(r, ms));
let ahora = 'apagado', miran = 0, desde = Date.now();

export const estado = () => ({ estado: ahora, seApagaEn: ahora === 'listo' && !miran ? Math.max(0, Math.round((desde + SOLO - Date.now()) / 1000)) : null });
export const mira = n => { miran += n; desde = Date.now(); };

// OJO: con `-gpu host` el emulador se cae si se mata una app que dibuja en 3D (force-stop, o instalar encima). Nunca usar force-stop aquí.
// El dueño solo quiere ver Órbita: nada de pantallas de Android. Se quitan los demás inicios, se dan los permisos y, si aparece otra cosa, se vuelve enseguida
const ORBITA = 'pe.radio.rav4.lite';
async function soloOrbita() {
  // con otra vista previa abierta a la vez, cada una habla con su propio carro simulado
  const obd = process.env.PUERTO_OBD ?? '35000';
  if (obd !== '35000') { await adb('root'); await adb('wait-for-device'); await adb('shell', `iptables -t nat -C OUTPUT -d 10.0.2.2 -p tcp --dport 35000 -j DNAT --to-destination 10.0.2.2:${obd} || iptables -t nat -A OUTPUT -d 10.0.2.2 -p tcp --dport 35000 -j DNAT --to-destination 10.0.2.2:${obd}`); }
  const o = ['com.google.android.apps.nexuslauncher', 'pe.radio.rav4', 'pe.radio.orbita360', 'com.google.android.setupwizard'].map(p => `pm disable-user --user 0 ${p}`);
  await adb('shell', [...o, `cmd package set-home-activity ${ORBITA}/.Lite`, ...['WRITE_SETTINGS', 'SYSTEM_ALERT_WINDOW', 'REQUEST_INSTALL_PACKAGES'].map(p => `appops set ${ORBITA} ${p} allow`), 'settings put secure immersive_mode_confirmations confirmed', 'settings put global heads_up_notifications_enabled 0', `am start -n ${ORBITA}/.Lite`].join(' >/dev/null 2>&1; '));
}
setInterval(async () => {
  if (ahora !== 'listo') return;
  const f = await adb('shell', 'dumpsys window | grep mCurrentFocus');
  if (f.includes('mCurrentFocus') && !f.includes(ORBITA) && !f.includes('=null')) { console.log('Volviendo a Órbita desde', f); await adb('shell', `am start -n ${ORBITA}/.Lite`); }
}, 1500).unref();

export async function encender() {
  if (ahora !== 'apagado') return;
  ahora = 'encendiendo'; desde = Date.now();
  if (!(await adb('get-state')).includes('device')) {
    const e = spawn(`${SDK}/emulator/emulator`, ['-avd', AVD, '-port', PUERTO, '-grpc', String(Number(PUERTO) + 3000), '-grpc-use-token', '-no-window', '-no-audio', '-no-boot-anim', '-no-snapshot', '-cores', '4', '-gpu', process.env.GPU ?? 'host'], { detached: true, stdio: 'ignore', env: { ...process.env, ANDROID_SDK_ROOT: SDK } });
    e.on('error', () => { ahora = 'apagado'; }); e.unref();
  }
  for (let i = 0; i < 90 && ahora === 'encendiendo'; i++) { if (await adb('shell', 'getprop', 'sys.boot_completed') === '1' && (await adb('shell', 'dumpsys', 'user')).includes('RUNNING_UNLOCKED')) break; await dormir(1000); }
  if (ahora !== 'encendiendo') return;
  await soloOrbita();
  for (let i = 0; i < 20; i++) { if ((await adb('shell', 'dumpsys window | grep mCurrentFocus')).includes(ORBITA)) break; await dormir(700); if (i % 5 === 4) await adb('shell', 'am', 'start', '-n', `${ORBITA}/.Lite`); }
  ahora = 'listo'; desde = Date.now();
}
// Sin `sync` se pierde una app recién instalada
export async function apagar() { ahora = 'apagando'; await adb('shell', 'sync'); await adb('emu', 'kill'); await dormir(3000); ahora = 'apagado'; }

// Ya estaba encendido al abrir la página, o se cerró por su cuenta
if (await adb('shell', 'getprop', 'sys.boot_completed') === '1') { await soloOrbita(); ahora = 'listo'; }
setInterval(async () => {
  if (ahora !== 'listo') return;
  if (!miran && Date.now() - desde > SOLO) { console.log('Nadie mira: se apaga el emulador'); await apagar(); return; }
  if (!(await adb('get-state')).includes('device')) ahora = 'apagado';
}, 10000).unref();
