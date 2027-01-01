package pe.radio.rav4.lite;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.SystemClock;

import java.util.Map;

/**
 * Une el launcher con Órbita 360 (../orbita-360), que va dentro de esta misma app en un proceso aparte: si la cámara falla, el launcher sigue.
 * Le manda la palanca, direccionales, puertas y velocidad leídas del carro; ella decide qué vista abrir y cuándo devolver la app que estaba.
 */
final class Camara360 {
    private static final int APAGADA = 10, LISTA = 12;   // los de pe.radio.orbita360.Puente
    private final Activity act;
    private final SharedPreferences prefs;
    private final Handler h;
    private String enviado = "";
    private long latido, desdeR, mal;
    private boolean activa;

    Camara360(Activity a, SharedPreferences p, Handler h) { act = a; prefs = p; this.h = h; activa = p.getBoolean("camara360", false); }

    private Intent servicio() { return new Intent().setClassName(act, "pe.radio.orbita360.Servicio"); }

    /** Arranca con la radio solo si ya funcionó alguna vez abriéndola a mano: mientras tanto manda la cámara de fábrica. */
    void iniciar() {
        if (!activa || act.checkSelfPermission("android.permission.CAMERA") != PackageManager.PERMISSION_GRANTED) return;
        try { act.startForegroundService(servicio()); } catch (Exception e) { }
    }

    void abrir() {
        activa = true; mal = 0;
        try { act.startActivity(new Intent().setClassName(act, "pe.radio.orbita360.Principal").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { }
    }

    /** `v` = datos del carro, o null si no están llegando. Se puede llamar seguido: solo manda lo que cambia. */
    void avisar(Map<String, Object> v, boolean reversa, float kmh, final boolean launcherAlFrente) {
        if (!activa) return;
        long t = SystemClock.elapsedRealtime();
        // al mover la palanca de P a D se pasa por R un instante: cuenta solo si se queda
        if (!reversa) desdeR = 0;
        else if (desdeR == 0) { desdeR = t; h.postDelayed(new Runnable() { public void run() { ((Lite) act).revisarPuertas(); } }, 420); }
        boolean r = reversa && t - desdeR >= 400;
        Object m = v == null ? null : v.get("marcha");
        String marcha = r ? "R" : m == null || "R".equals(m) || "–".equals(m) ? "N" : m.toString();
        Object d = v == null ? null : v.get("direccional");
        boolean em = si(v, "emergencia");
        Bundle b = new Bundle();
        b.putString("gear_box", "{\"mode\":\"" + marcha + "\"}");
        b.putString("light", "{\"turn_left\":\"" + (!em && "Izquierda".equals(d) ? "on" : "off") + "\",\"turn_right\":\"" + (!em && "Derecha".equals(d) ? "on" : "off") + "\"}");
        b.putString("double_flash", "{\"double_flash\":" + (em ? 1 : 0) + "}");
        b.putString("door", "{\"front_left\":" + uno(v, "puerta_di") + ",\"front_right\":" + uno(v, "puerta_dd") + ",\"back_left\":" + uno(v, "puerta_ti") + ",\"back_right\":" + uno(v, "puerta_td") + ",\"luggage\":" + uno(v, "maletera") + "}");
        b.putString("speed", "{\"current_speed\":" + Math.round(kmh) + "}");
        Object g = v == null ? null : v.get("volante");   // esta RAV4 manda siempre 0: en ese caso no se pisa el ángulo que dé la radio
        if (g instanceof Number && (((Number) g).intValue() != 0 || enviado.contains("steering"))) b.putString("steering_wheel", "{\"angle\":" + -((Number) g).intValue() + "}");
        StringBuilder s = new StringBuilder();
        for (String k : new java.util.TreeSet<String>(b.keySet())) s.append(k).append(b.getString(k));
        final String todo = s.toString();
        if (todo.equals(enviado) && t - latido < 5000) return;
        enviado = todo; latido = t;
        act.sendOrderedBroadcast(new Intent().setClassName(act, "pe.radio.orbita360.Puente").addFlags(Intent.FLAG_RECEIVER_FOREGROUND).putExtras(b), null, new BroadcastReceiver() {
            public void onReceive(Context c, Intent i) { respuesta(getResultCode(), launcherAlFrente); }
        }, h, 0, null, null);
    }

    private void respuesta(int e, boolean launcherAlFrente) {
        long t = SystemClock.elapsedRealtime();
        if (e == LISTA) { mal = 0; if (!prefs.getBoolean("camara360", false)) prefs.edit().putBoolean("camara360", true).apply(); return; }
        enviado = "";   // en cuanto haya imagen se le repite todo
        latido = t;
        if (e == APAGADA || !launcherAlFrente) { mal = 0; return; }
        if (mal == 0) mal = t;
        else if (t - mal > 40000) { mal = 0; activa = false; act.stopService(servicio()); }   // no consigue imagen: suelta la cámara para la app de fábrica, hasta el próximo arranque
    }

    private static boolean si(Map<String, Object> v, String k) { return v != null && Boolean.TRUE.equals(v.get(k)); }
    private static int uno(Map<String, Object> v, String k) { return si(v, k) ? 1 : 0; }
}
