package pe.radio.rav4.lite;

/**
 * DESDE DÓNDE SE MIRA EL CARRO DEL INICIO. Todas las reglas están aquí; {@link Carro3D} solo mueve la cámara. Sin Android: se prueba en la computadora con lite/pruebas/enfoque.sh.
 *
 * Manda la primera que se cumpla:
 *   1. PUERTA   algo abierto y el carro casi quieto  → esa puerta; si hay abiertas en los dos lados, de frente y desde arriba. Desde 5 km/h manda el camino (pedido del dueño)
 *   2. RAPIDO   25 km/h o más (hasta bajar de 20)    → de atrás, derecho y alineado con la pista
 *   3. MARCHA   la palanca no está en P              → de atrás, mirando hacia adelante; gira un poco hacia donde se dobla (timón o direccional)
 *   4. PARADO   en P, o no se sabe                   → de frente. En P, a los 3 segundos empieza a dar vueltas, despacio
 *
 * NEUTRO NO CAMBIA NADA (pedido del dueño): en N se queda todo como estaba; cuenta la palanca de antes. Solo una puerta manda también en N.
 *
 * EL DEDO MANDA: si la persona movió el carro, se queda como lo dejó hasta que cambie la situación (por ejemplo, pasar de P a D)
 * o hasta pasar de 25 km/h: ahí se endereza y se ve de atrás, como avanzando (pedido del dueño, 02-01-2027). En la cámara 360 vale lo mismo (Reglas, en ../orbita-360): el modelo se mueve, el modo nunca cambia.
 */
final class Enfoque {
    static final int PARADO = 0, MARCHA = 1, RAPIDO = 2, PUERTA = 3;
    static final float RAPIDO_DESDE = 25, RAPIDO_HASTA = 20, AVANZA_DESDE = 25, AVANZA_HASTA = 20, PUERTA_HASTA = 5;

    /** Lo que dice el carro. */
    static final class Datos {
        String marcha = "";
        float velocidad;
        /** Grados que doblan las ruedas; positivo = izquierda. Esta RAV4 manda siempre 0: ahí vale la direccional. */
        float ruedas;
        boolean izquierda, derecha, freno;
        boolean puertaDi, puertaDd, puertaTi, puertaTd, maletera;
    }

    int situacion = -1;
    /** Va por la calle: lo que se haya movido con el dedo antes ya no cuenta. */
    boolean avanza;
    /** Nombre del lugar (ver `lugar`) y grados que se corre hacia un costado. */
    String lugar = "frente"; int corrido;
    String porque = "";
    /** Estacionado en P y sin que lo haya movido el dedo: da vueltas despacio. Sin datos del carro no, para no gastar. */
    boolean gira;
    /** La última palanca que no fue N. */
    private String palanca = "";

    /** Devuelve si hay que mover la cámara. `movido`: la persona la dejó en otro lado. */
    boolean mirar(Datos d, boolean movido) {
        int s; String l; int c = 0; String p;
        boolean neutro = d.marcha.equals("N");
        if (!neutro) palanca = d.marcha;
        boolean izq = d.puertaDi || d.puertaTi, der = d.puertaDd || d.puertaTd;
        boolean antes = avanza;
        avanza = d.velocidad >= AVANZA_DESDE || avanza && d.velocidad >= AVANZA_HASTA;
        if ((izq || der || d.maletera) && d.velocidad < (situacion == PUERTA ? PUERTA_HASTA : 3)) {
            s = PUERTA; p = "Algo está abierto: se mira ese lado";
            l = izq && der ? "todas" : izq ? d.maletera ? "atrasIzq" : d.puertaTi ? "puertasIzq" : "conductor" : der ? d.maletera ? "atrasDer" : d.puertaTd ? "puertasDer" : "copiloto" : "maletera";
        } else if (neutro && situacion >= 0 && situacion != PUERTA) {
            s = situacion; l = lugar; c = corrido; p = "En N no cambia nada";
        } else if (d.velocidad >= RAPIDO_DESDE || situacion == RAPIDO && d.velocidad >= RAPIDO_HASTA) {
            s = RAPIDO; l = "atras"; p = "A " + Math.round(d.velocidad) + " km/h: de atrás, derecho";
        } else if (palanca.isEmpty() ? d.velocidad > 2 || d.freno : !palanca.equals("P")) {
            s = MARCHA; l = "atras";
            float g = Math.abs(d.ruedas);
            int lado = g >= (corrido != 0 ? 3 : 5) ? d.ruedas > 0 ? -1 : 1 : d.izquierda == d.derecha ? 0 : d.izquierda ? -1 : 1;   // emergencia no es doblar
            c = lado * (g >= 14 || g < 3 ? 32 : 18);
            p = "Palanca en " + (palanca.isEmpty() ? "marcha" : palanca) + (lado == 0 ? ": de atrás, mirando adelante" : lado < 0 ? ": dobla a la izquierda" : ": dobla a la derecha");
        } else { s = PARADO; l = "frente"; p = palanca.equals("P") ? "En P: de frente y girando despacio" : "Sin palanca: de frente"; }

        boolean otra = s != situacion || avanza && !antes && movido || s == PUERTA && !l.equals(lugar), mueve = otra || !movido && (!l.equals(lugar) || c != corrido);
        situacion = s; porque = movido && !otra ? "Como lo dejaste con el dedo" : p;
        if (mueve) { lugar = l; corrido = c; }
        gira = s == PARADO && palanca.equals("P") && (otra || !movido);
        return mueve;
    }

    /** Ángulo (0 = de frente, 90 = costado izquierdo, 180 = de atrás), altura y distancia. */
    static float[] donde(String lugar, int corrido) {
        float[] r = base(lugar);
        r[0] += corrido;
        return r;
    }
    private static float[] base(String l) {
        switch (l) {
            case "conductor": return new float[]{88, 14, 7.2f};
            case "copiloto": return new float[]{-88, 14, 7.2f};
            case "puertasIzq": return new float[]{96, 15, 7.6f};
            case "puertasDer": return new float[]{-96, 15, 7.6f};
            case "atrasIzq": return new float[]{135, 15, 9.8f};
            case "atrasDer": return new float[]{-135, 15, 9.2f};
            case "maletera": return new float[]{146, 16, 9.6f};
            case "todas": return new float[]{0, 40, 11};
            case "arriba": return new float[]{180, 87, 14};
            case "atras": return new float[]{180, 17, 8.2f};
            default: return new float[]{0, 10, 7.9f};   // de frente exacto
        }
    }
}
