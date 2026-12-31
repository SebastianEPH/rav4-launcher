// Desde dónde mirar el carro para que se vea lo que está pasando.
import type { Valor } from './tipos.ts';

export type Vista = 'frente' | 'costado' | 'costadoDer' | 'atras' | 'arriba' | 'conductor' | 'copiloto' | 'puertasIzq' | 'puertasDer' | 'atrasIzq' | 'atrasDer' | 'maletera' | 'todas' | 'manejo' | 'inicio';
/** Acimut desde el frente hacia la izquierda del carro, elevación y distancia. */
export const VISTAS: Record<Vista, [number, number, number]> = {
  inicio: [40, 13, 7.9], frente: [0, 8, 7.2], costado: [90, 6, 8.4], costadoDer: [-90, 6, 8.4], atras: [180, 10, 7.2], arriba: [180, 87, 14], conductor: [62, 15, 8.2], copiloto: [-62, 15, 8.2], puertasIzq: [74, 18, 8.4], puertasDer: [-74, 18, 8.4],
  atrasIzq: [135, 15, 9.2], atrasDer: [-135, 15, 9.2], maletera: [150, 14, 8], todas: [28, 44, 9.4], manejo: [157, 21, 8.2],
};

/** Hacia dónde mira la cámara. Desde arriba se corre un poco hacia atrás, para que quepa la maletera abierta. */
export const centroDe = (v: Vista): [number, number, number] => [v === 'arriba' ? -0.08 : -0.02, 0.72, 0];

/** Las puertas abiertas mandan, y se miran desde adelante porque así se ve su cara de afuera; al manejar o frenar se mira desde atrás, donde están las luces de freno; estacionado, de frente. */
export function vistaPara(v: Record<string, Valor>): { vista: Vista; peso: number } {
  const di = v.puerta_di === true, ti = v.puerta_ti === true, dd = v.puerta_dd === true, td = v.puerta_td === true, m = v.maletera === true;
  const puerta = (vista: Vista) => ({ vista, peso: 2 });
  if ((di || ti) && (dd || td)) return puerta('todas');
  if (di || ti) return puerta(m ? 'atrasIzq' : ti ? 'puertasIzq' : 'conductor');
  if (dd || td) return puerta(m ? 'atrasDer' : td ? 'puertasDer' : 'copiloto');
  if (m) return puerta('maletera');
  if (v.freno === true || (typeof v.velocidad === 'number' && v.velocidad > 2) || ['R', 'N', 'D', 'S'].includes(String(v.marcha))) return { vista: 'manejo', peso: 1 };
  return { vista: 'inicio', peso: 0 };
}
