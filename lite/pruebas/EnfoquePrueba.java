package pe.radio.rav4.lite;

/** Desde dónde se mira el carro del inicio, paso a paso. Correr con lite/pruebas/enfoque.sh */
public final class EnfoquePrueba {
    private static Enfoque e = new Enfoque(); private static Enfoque.Datos d = new Enfoque.Datos(); private static boolean dedo; private static int mal, n;
    private static void es(String paso, String lugar, int corrido) {
        if (e.mirar(d, dedo)) dedo = false;
        n++; boolean ok = !dedo && e.lugar.equals(lugar) && e.corrido == corrido || dedo && lugar.equals("dedo"); if (!ok) mal++;
        System.out.printf("%s %-46s %-10s %+d  %s%n", ok ? "ok  " : "MAL ", paso, dedo ? "dedo" : e.lugar, e.corrido, e.porque);
    }
    private static void giro(String paso, boolean si) {
        if (e.mirar(d, dedo)) dedo = false;
        n++; boolean ok = e.gira == si; if (!ok) mal++;
        System.out.printf("%s %-46s %s%n", ok ? "ok  " : "MAL ", paso, e.gira ? "da vueltas" : "no da vueltas");
    }
    public static void main(String[] a) {
        d.marcha = "P"; es("enciende en P", "frente", 0);
        d.marcha = "N"; es("de P a N: no cambia", "frente", 0);
        d.derecha = true; es("direccional en N: no cambia", "frente", 0); d.derecha = false;
        d.marcha = "R"; es("R", "atras", 0);
        d.marcha = "N"; es("de R a N: no cambia", "atras", 0);
        d.marcha = "D"; es("D", "atras", 0);
        d.derecha = true; es("D con direccional", "atras", 32);
        d.marcha = "N"; d.derecha = false; es("de D a N: se queda igual", "atras", 32);
        d.puertaDi = true; es("puerta en N: se ve", "conductor", 0);
        d.puertaDi = false; es("la cierra en N: como venía en D", "atras", 0);
        d.marcha = "P"; es("P", "frente", 0);
        d.marcha = "D"; es("D", "atras", 0);
        d.velocidad = 12; d.ruedas = -8; es("dobla un poco a la derecha", "atras", 18);
        d.ruedas = -20; es("dobla mucho a la derecha", "atras", 32);
        d.ruedas = 20; es("dobla a la izquierda", "atras", -32);
        d.ruedas = 0; es("endereza", "atras", 0);
        d.derecha = true; es("timón en 0 y direccional derecha", "atras", 32);
        d.velocidad = 31; es("a 31: derecho aunque siga la direccional", "atras", 0);
        d.velocidad = 22; es("a 22 sigue derecho", "atras", 0);
        d.velocidad = 19; es("a 19 vuelve a girar", "atras", 32);
        d.izquierda = true; es("emergencia: las dos, no dobla", "atras", 0);
        d.izquierda = d.derecha = false; dedo = true; es("lo mueve con el dedo: se queda", "dedo", 0);
        d.ruedas = 20; es("dobla: sigue como lo dejó", "dedo", 0);
        d.velocidad = 25; es("llega a 25: se alinea", "atras", 0);
        d.velocidad = 0; d.ruedas = 0; d.marcha = "P"; es("estaciona", "frente", 0);
        dedo = true; es("lo mueve en P: se queda", "dedo", 0);
        d.puertaDi = true; es("abre su puerta", "conductor", 0);
        dedo = true; d.puertaDd = true; es("abre otra", "todas", 0);
        d.puertaDi = d.puertaDd = false; es("cierra todo", "frente", 0);
        d.marcha = ""; d.velocidad = 8; es("sin palanca, pero anda", "atras", 0);
        giro("sin palanca, andando", false); d.velocidad = 0; d.marcha = "P"; giro("en P", true); d.marcha = "N"; giro("de P a N: sigue igual", true);
        d.marcha = "P"; dedo = true; giro("lo movió con el dedo", false); d.puertaTi = true; giro("puerta abierta", false); d.puertaTi = false; giro("la cierra", true);
        d.marcha = "D"; giro("en D", false); d.marcha = "N"; giro("de D a N", false);
        // manejando
        d = new Enfoque.Datos(); e = new Enfoque(); dedo = false;
        d.marcha = "P"; d.puertaDd = true; es("estacionado, abre el copiloto", "copiloto", 0);
        d.marcha = "D"; es("en D, todavía quieto: sigue la puerta", "copiloto", 0);
        d.velocidad = 4; es("rueda a 4: sigue la puerta", "copiloto", 0);
        d.velocidad = 6; es("avanza con la puerta abierta: de atrás", "atras", 0);
        d.velocidad = 34; es("a 34", "atras", 0);
        d.velocidad = 4; es("frena a 4: todavía de atrás", "atras", 0);
        d.velocidad = 0; es("se detiene: vuelve a la puerta", "copiloto", 0);
        d.puertaDd = false; es("la cierra", "atras", 0);
        dedo = true; es("en D parado, lo mueve con el dedo", "dedo", 0);
        d.velocidad = 12; es("a 12 sigue como lo dejó", "dedo", 0);
        d.velocidad = 24; es("a 24 sigue como lo dejó", "dedo", 0);
        d.velocidad = 25; es("a 25 se endereza solo", "atras", 0);
        d.velocidad = 30; dedo = true; es("lo mueve andando a 30: se queda", "dedo", 0);
        d.velocidad = 22; es("a 22, sin haber bajado de 20: se queda", "dedo", 0);
        d.velocidad = 5; es("casi se detiene", "atras", 0); dedo = true; es("lo mueve otra vez", "dedo", 0);
        d.velocidad = 26; es("vuelve a pasar de 25: se endereza", "atras", 0);
        System.out.println((n - mal) + " de " + n + " bien"); if (mal > 0) System.exit(1);
    }
}
