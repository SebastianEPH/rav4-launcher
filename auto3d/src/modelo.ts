// Qué carro llevan el launcher Lite y la vista previa. El modelo se cambia en el repositorio rav4-model, no aquí.
import { crearModelo, type Modelo, type NombreModelo } from 'rav4-model';

const MODELO: NombreModelo = 'estandar'; // 'estandar' o 'custom'
/** Con el logo de la marca adelante y atrás, como lo pidió el dueño. */
export const crearCarro = (): Modelo => crearModelo(MODELO, { marcas: true });
