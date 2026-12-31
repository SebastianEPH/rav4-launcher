// Lo que usa el carro 3D y el WebView 80 de la radio todavía no trae. Debe importarse primero.
const at = function <X>(this: ArrayLike<X>, i: number): X | undefined { const n = Math.trunc(i) || 0; return this[n < 0 ? this.length + n : n]; };
if (!Array.prototype.at) Object.defineProperty(Array.prototype, 'at', { value: at, writable: true, configurable: true });
export {};
