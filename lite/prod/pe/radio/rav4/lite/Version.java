package pe.radio.rav4.lite;

/** Versión productiva: sin nada de pruebas. */
final class Version {
    static final boolean QA = false;
    static Extra extra() { return null; }
    static void iniciar(Lite a) { }
    static int minuto(int real) { return real; }
    static boolean deja(Lite a, android.content.Intent i) { return true; }
}
