// Puerta de entrada para assets/web/app.js: el carro 3D como window.Carro3D.
import './compat.ts';
import { Escena } from './escena.ts';
(window as unknown as { Carro3D: typeof Escena }).Carro3D = Escena;
