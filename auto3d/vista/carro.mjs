// Carro simulado para ver Órbita Lite en el navegador: habla como el adaptador OBD2 (ELM327) y manda por el bus lo que digan los botones de lite.html.
// Mismos mensajes que lee lite/src/.../Obd.java. La app del emulador se conecta a 10.0.2.2:35000.
import { createServer } from 'node:net';

export const carro = { contacto: true, mudo: false /* el adaptador conecta pero no contesta a nada, como el 02-01-2027 */, puerta_di: false, puerta_dd: false, puerta_ti: false, puerta_td: false, maletera: false, seguros: false, cinturon: false, copiloto: false, cinturon_copiloto: false, freno_mano: true, freno: false,
  luz_posicion: false, luz_baja: false, luz_alta: false, luz_niebla: false, luz_dia: false, emergencia: false, direccional: 'Apagada', marcha: 'P', velocidad: 0, rpm: 780, temp_motor: 88, volante: 0, ac: false, ventilador: false, desemp_tras: false, recirculacion: false, nivel: 3, cabina: 0 /* como llega en el bus: 0 = sin dato, que es lo que manda el carro real */ };

const h = (n, l = 2) => Math.max(0, Math.round(n)).toString(16).toUpperCase().padStart(l, '0'), b = (...x) => x.reduce((s, [si, n]) => s | (si ? 1 << n : 0), 0);
function tramas(c) {
  const dir = c.direccional === 'Izquierda' ? 1 : c.direccional === 'Derecha' ? 2 : 0, giro = Math.round(c.volante / 0.0573) & 0xffff;
  return ['620' + '00000000' + h(b([c.contacto, 5], [c.contacto, 4])) + h(b([c.puerta_di, 5], [c.puerta_dd, 4], [c.puerta_td, 3], [c.puerta_ti, 2], [c.maletera, 1])) + '00' + h(b([c.freno_mano, 4], [c.cinturon, 6])),
    '622000000' + h(b([c.luz_posicion, 4], [c.luz_baja, 5], [c.luz_alta, 6], [c.luz_niebla, 3], [c.luz_dia, 7])), '6380000' + h(b([!c.seguros, 4])),
    '614000000' + h((dir << 4) | b([c.emergencia, 3])), '3BC00' + h({ D: 0, S: 1, N: 8, R: 16, P: 32 }[c.marcha] ?? 32) + '00', '0B40000000000' + h(c.velocidad * 100, 4) + '00',
    '1C4' + h(c.rpm / 0.78125, 4) + '00' + h(b([c.rpm > 0, 3])), '224' + h(b([c.freno, 5])) + '00', '260000000' + h(giro, 4), '6110000000000' + h(142380, 6), '3B10000' + h(c.cinturon ? 2 : 1) + h((c.copiloto ? 1 : 2) << 2 | (c.cinturon_copiloto ? 1 : 2)) + '00080000', '380' + h(b([c.ac && c.ventilador, 7])) + h(b([c.ventilador, 7])) + '00000000' + h(35), '3B0' + h(b([c.desemp_tras, 7])) + h(c.cabina) + '000000' + h(b([c.ac, 3])), '38100' + h(b([c.recirculacion, 2], [c.ventilador && !c.recirculacion, 1])) + h(c.ventilador ? c.nivel : 0)];
}

createServer(s => {
  let reloj = null, resto = '';
  const parar = () => { clearInterval(reloj); reloj = null; };
  s.on('error', parar); s.on('close', parar);
  s.on('data', d => {
    if (carro.mudo) { parar(); resto = ''; return; }
    resto += d.toString('latin1');
    for (let i; (i = resto.indexOf('\r')) >= 0; resto = resto.slice(i + 1)) {
      const o = resto.slice(0, i).trim().toUpperCase();
      if (reloj) { parar(); s.write('STOPPED\r\r>'); continue; }
      if (o === 'ATMA') { reloj = setInterval(() => { if (carro.contacto) s.write(tramas(carro).join('\r') + '\r'); }, 40); continue; }
      s.write((o === 'ATZ' ? 'ELM327 v2.3' : o === 'ATRV' ? (carro.rpm > 0 ? '14.1V' : '12.5V') : o === '0105' ? '41 05 ' + h(carro.temp_motor + 40) : o === '2129' ? '61 29 44' : o === '2122' ? '61 22 80' : 'OK') + '\r\r>');
    }
  });
}).on('error', e => console.log('Carro simulado apagado: ' + e.message)).listen(Number(process.env.PUERTO_OBD ?? 35000), '127.0.0.1');
