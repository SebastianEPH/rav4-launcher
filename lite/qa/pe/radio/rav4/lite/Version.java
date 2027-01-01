package pe.radio.rav4.lite;

/** Versión QA: la misma app con el recorrido de ejemplo y el probador de avisos. */
final class Version {
    static final boolean QA = true;
    static final String[] EQUIPOS = null;
    static Extra extra() { return new Qa(); }
}
