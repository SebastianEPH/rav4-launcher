package pe.radio.rav4.lite;

/**
 * Qué hacer cuando el adaptador OBD2 no responde: cada intento fallido prueba algo distinto, en vez de repetir lo mismo.
 * Sin Android, para probarlo en la computadora (lite/pruebas/rescate.sh).
 * Mudo = el Bluetooth conecta pero el adaptador no contesta (02-01-2027: pasó 5 minutos así y solo volvió al desenchufarlo). Cerrado = ni siquiera conecta.
 */
final class Rescate {
    static final int NADA = 0, SOLTAR = 1, BLUETOOTH = 2, BUSCAR = 3;
    /** Desde cuántas veces mudo se le dice al dueño que lo desenchufe: para entonces ya se probó todo. */
    static final int COLGADO = 4;
    private Rescate() { }

    /** `n`: veces seguidas. `otros`: hay un teléfono conectado por Bluetooth, y reiniciarlo le cortaría la música o la llamada. */
    static int mudo(int n, boolean otros) {
        if (n == 2) return SOLTAR;
        if (n == 3 || n > COLGADO && n % 8 == 0) return otros ? SOLTAR : BLUETOOTH;
        return n > COLGADO && n % 2 == 0 ? SOLTAR : NADA;
    }
    static int cerrado(int n, boolean otros) {
        if (n == 4 || n == 12 || n > 12 && n % 30 == 0) return BUSCAR;
        return n == 8 && !otros ? BLUETOOTH : NADA;   // una sola vez: puede que simplemente no esté enchufado
    }
}
