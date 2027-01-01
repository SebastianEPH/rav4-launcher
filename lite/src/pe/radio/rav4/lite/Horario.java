package pe.radio.rav4.lite;

/** Cuándo van los colores de día y cuándo los de noche. Sin nada de Android: se prueba con lite/pruebas/horario.sh. */
final class Horario {
    /** De 6:30 de la mañana a 6 de la tarde (pedido del dueño), en minutos desde medianoche. */
    static final int AMANECE = 6 * 60 + 30, ANOCHECE = 18 * 60;
    private Horario() { }
    static boolean dia(int minuto) { return minuto >= AMANECE && minuto < ANOCHECE; }
}
