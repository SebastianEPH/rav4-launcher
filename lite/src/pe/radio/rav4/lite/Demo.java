package pe.radio.rav4.lite;

import android.os.SystemClock;

import java.util.HashMap;
import java.util.Map;

/** TEMPORAL: recorrido de ejemplo para ver el tema Auto 3D sin el adaptador. Usa las mismas señales que Obd y se repite solo. */
final class Demo {
    /** Segundo, texto y cambios ("meta" = velocidad a la que va; "gira" = volante al que va). */
    private static final Object[][] PASOS = {
        {0f, "Quitando seguros", "seguros", false, "cinturon", true},
        {2f, "Puerta del conductor", "puerta_di", true}, {5f, "Puerta del copiloto", "puerta_di", false, "puerta_dd", true},
        {8f, "Puerta trasera izquierda", "puerta_dd", false, "puerta_ti", true}, {11f, "Puerta trasera derecha", "puerta_ti", false, "puerta_td", true},
        {14f, "Maletera", "puerta_td", false, "maletera", true}, {17f, "Todas abiertas", "puerta_di", true, "puerta_dd", true, "puerta_ti", true, "puerta_td", true},
        {21f, "Todo cerrado", "puerta_di", false, "puerta_dd", false, "puerta_ti", false, "puerta_td", false, "maletera", false},
        {24f, "Enciende el motor", "rpm", 780, "voltaje", 14.1f, "cinturon", false}, {26f, "Luces de posición", "luz_posicion", true}, {28f, "Luces bajas", "luz_baja", true},
        {30f, "Luces altas", "luz_alta", true}, {32f, "Neblineros", "luz_alta", false, "luz_niebla", true}, {33.5f, "Faros auxiliares y barra led", "luz_niebla", false, "luz_auxiliar", true, "luz_barra", true}, {36.5f, "Emergencia", "luz_auxiliar", false, "luz_barra", false, "emergencia", true},
        {39f, "Pisa el freno", "emergencia", false, "freno", true}, {40f, "Retrocede", "marcha", "R", "freno_mano", false}, {41f, "Retrocede", "freno", false, "meta", 7f, "gira", -260f},
        {45f, "Frena", "meta", 0f, "freno", true, "gira", 0f}, {47f, "Sale a la izquierda", "marcha", "D", "direccional", "Izquierda"}, {48f, "Sale a la izquierda", "freno", false, "meta", 35f, "gira", 120f},
        {51f, "Acelera", "gira", 0f, "direccional", "Apagada", "seguros", true, "meta", 60f}, {56f, "Carretera", "meta", 95f}, {63f, "Frena y gira a la derecha", "freno", true, "meta", 40f, "direccional", "Derecha"},
        {67f, "Gira a la derecha", "freno", false, "gira", -90f}, {70f, "Se detiene", "gira", 0f, "direccional", "Apagada", "freno", true, "meta", 0f},
        {75f, "Estaciona", "marcha", "P", "freno_mano", true, "freno", false}, {77f, "Apaga las luces y el motor", "luz_baja", false, "luz_posicion", false, "rpm", 0, "voltaje", 12.6f}};
    private static final float FIN = 80;

    final Map<String, Object> v = new HashMap<String, Object>();
    String texto = "";
    private long inicio, antes;
    private int paso;
    private float vel, meta, giro, gira;

    Demo() { empezar(); }

    private void empezar() {
        inicio = antes = SystemClock.elapsedRealtime();
        paso = 0; vel = meta = giro = gira = 0;
        for (String k : new String[]{"puerta_di", "puerta_dd", "puerta_ti", "puerta_td", "maletera", "luz_posicion", "luz_baja", "luz_alta", "luz_niebla", "luz_dia", "luz_auxiliar", "luz_barra", "emergencia", "freno",
                "ac", "ventilador", "ac_auto", "recirculacion", "desempanador", "desemp_tras"}) v.put(k, false);
        v.put("seguros", true); v.put("freno_mano", true); v.put("cinturon", false); v.put("direccional", "Apagada"); v.put("marcha", "P"); v.put("llave", "ON");
        v.put("rpm", 0); v.put("velocidad", 0); v.put("volante", 0); v.put("vent_nivel", 0); v.put("voltaje", 12.6f); v.put("temp_motor", 88); v.put("combustible", 34f); v.put("exterior", 21.5f); v.put("km", 100000);
    }

    void avanzar() {
        long t = SystemClock.elapsedRealtime();
        float s = (t - inicio) / 1000f, dt = Math.min(0.5f, (t - antes) / 1000f);
        antes = t;
        if (s >= FIN) { empezar(); s = 0; }
        while (paso < PASOS.length && s >= (Float) PASOS[paso][0]) {
            Object[] p = PASOS[paso++];
            texto = (String) p[1];
            for (int i = 2; i < p.length; i += 2) {
                if (p[i].equals("meta")) meta = (Float) p[i + 1];
                else if (p[i].equals("gira")) gira = (Float) p[i + 1];
                else v.put((String) p[i], p[i + 1]);
            }
        }
        float d = meta - vel;
        vel += Math.signum(d) * Math.min(Math.abs(d), (d > 0 ? 14 : 22) * dt);
        giro += (gira - giro) * Math.min(1, dt * 2.5f);
        v.put("velocidad", Math.round(vel));
        v.put("volante", Math.round(giro));
        if (vel > 0) v.put("rpm", Math.round(1100 + vel % 45 * 38 + (d > 1 ? 500 : 0)));
        else if (((Integer) v.get("rpm")) > 780) v.put("rpm", 780);
    }
}
