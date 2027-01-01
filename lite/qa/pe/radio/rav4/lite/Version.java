package pe.radio.rav4.lite;

/** Versión QA: la misma app con el recorrido de ejemplo y el probador de avisos. */
final class Version {
    static final boolean QA = true;
    static Extra extra() { return new Qa(); }
    static void iniciar(Lite a) { }
    static boolean deja(Lite a, android.content.Intent i) { return true; }
}
