package pe.radio.rav4.lite;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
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
    /** La cámara 360 está en pantalla. */
    boolean viendo;
    private final BroadcastReceiver rx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { viendo = i.getBooleanExtra("si", false); if (viendo) manual = false; else enviado = ""; ((Lite) act).revisarPuertas(); }
    };

    Camara360(Activity a, SharedPreferences p, Handler h) { act = a; prefs = p; this.h = h; activa = Version.QA || p.getBoolean("camara360", false); a.registerReceiver(rx, new IntentFilter("pe.radio.orbita360.VIENDO")); }

    void soltar() { try { act.unregisterReceiver(rx); } catch (Exception e) { } }

    private Intent servicio() { return new Intent().setClassName(act, "pe.radio.orbita360.Servicio"); }

    /** Arranca con la radio solo si ya funcionó alguna vez abriéndola a mano: mientras tanto manda la cámara de fábrica. */
    void iniciar() {
        if (!activa || act.checkSelfPermission("android.permission.CAMERA") != PackageManager.PERMISSION_GRANTED) return;
        try { act.startForegroundService(servicio()); } catch (Exception e) { }
    }

    // ======================= el paso de una pantalla a la otra =======================
    private static final int PASO = 650;   // ms que dura el viaje del carro antes de pedir la cámara
    private boolean lista;
    private Bundle gustos;   // qué abre la cámara sola, según sus propios ajustes
    private long saliendo;

    private boolean abriria(boolean r, boolean dir, boolean em, float kmh) {
        if (gustos == null) return false;
        int hasta = gustos.getInt("hasta");
        return r ? gustos.getBoolean("reversa") : dir ? gustos.getBoolean("direccional") && (hasta == 0 || kmh < hasta) : em && gustos.getBoolean("emergencia") || lento && gustos.getBoolean("lento");
    }

    private boolean lento;
    /** Misma cuenta que hace la cámara (Servicio.medirLento), para animar el paso a tiempo. `vel` null = el carro no la está diciendo. */
    private void medirLento(String marcha, Object vel, float kmh) {
        if (gustos == null || marcha.equals("P") || kmh > gustos.getInt("lento_cierra")) lento = false;
        else if ((marcha.equals("D") || marcha.equals("S")) && vel != null && Math.round(kmh) < gustos.getInt("lento_abre")) lento = true;
    }

    private final Runnable seguir = new Runnable() { public void run() { ((Lite) act).revisarPuertas(); } };
    /** Si la cámara no llegó a abrirse, todo vuelve a su sitio. */
    private final Runnable rendirse = new Runnable() { public void run() { if (!viendo) deshacer(); } };

    private boolean empezar() {
        if (!((Lite) act).ir360(gustos != null && gustos.getBoolean("derecha"), PASO / 1000f)) return false;
        saliendo = SystemClock.elapsedRealtime();
        h.removeCallbacks(rendirse);
        h.postDelayed(rendirse, 3500);
        return true;
    }

    private void deshacer() { h.removeCallbacks(rendirse); manual = false; if (saliendo == 0) return; saliendo = 0; ((Lite) act).volver360(); }

    /** El launcher vuelve a estar delante. */
    void volvio() { if (saliendo != 0 && SystemClock.elapsedRealtime() - saliendo > PASO + 300) { h.removeCallbacks(regreso); h.postDelayed(regreso, 300); } }
    private final Runnable regreso = new Runnable() { public void run() { if (((Lite) act).seVe()) deshacer(); } };   // espera a que la cámara termine de desvanecerse, para que se vea todo el camino

    void aMano() { manual = true; if (empezar()) h.postDelayed(new Runnable() { public void run() { abrir(); } }, PASO); else abrir(); }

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
        boolean em = si(v, "emergencia"), dir = !em && ("Izquierda".equals(d) || "Derecha".equals(d));
        Object vel = v == null ? null : v.get("velocidad");
        medirLento(marcha, vel, kmh);
        if (lista && !viendo) {
            boolean quiere = abriria(reversa && t - desdeR >= 180, dir, em, kmh);
            if (reversa && t - desdeR < 180) h.postDelayed(seguir, 200);
            if (quiere && saliendo == 0 && !enviadoAbre && launcherAlFrente && empezar()) h.postDelayed(seguir, PASO + 10);
            if (!quiere && saliendo != 0 && !enviadoAbre && !aManoVa(t)) deshacer();   // se arrepintió a medio camino
            if (quiere && saliendo != 0 && t - saliendo < PASO) return;   // el carro todavía va en camino
            enviadoAbre = quiere;
        }
        Bundle b = new Bundle();
        b.putString("gear_box", "{\"mode\":\"" + marcha + "\"}");
        b.putString("light", "{\"turn_left\":\"" + (!em && "Izquierda".equals(d) ? "on" : "off") + "\",\"turn_right\":\"" + (!em && "Derecha".equals(d) ? "on" : "off") + "\"}");
        b.putString("double_flash", "{\"double_flash\":" + (em ? 1 : 0) + "}");
        b.putString("door", "{\"front_left\":" + uno(v, "puerta_di") + ",\"front_right\":" + uno(v, "puerta_dd") + ",\"back_left\":" + uno(v, "puerta_ti") + ",\"back_right\":" + uno(v, "puerta_td") + ",\"luggage\":" + uno(v, "maletera") + "}");
        if (vel != null) b.putString("speed", "{\"current_speed\":" + Math.round(kmh) + "}");
        Object g = v == null ? null : v.get("volante");   // esta RAV4 manda siempre 0: en ese caso no se pisa el ángulo que dé la radio
        if (g instanceof Number && (((Number) g).intValue() != 0 || enviado.contains("steering"))) b.putString("steering_wheel", "{\"angle\":" + -((Number) g).intValue() + "}");
        StringBuilder s = new StringBuilder();
        for (String k : new java.util.TreeSet<String>(b.keySet())) s.append(k).append(b.getString(k));
        final String todo = s.toString();
        if (todo.equals(enviado) && t - latido < 5000) return;
        enviado = todo; latido = t;
        act.sendOrderedBroadcast(new Intent().setClassName(act, "pe.radio.orbita360.Puente").addFlags(Intent.FLAG_RECEIVER_FOREGROUND).putExtras(b), null, new BroadcastReceiver() {
            public void onReceive(Context c, Intent i) { Bundle g = getResultExtras(false); if (g != null && g.containsKey("reversa")) gustos = g; respuesta(getResultCode(), launcherAlFrente); }
        }, h, 0, null, null);
    }

    private void respuesta(int e, boolean launcherAlFrente) {
        long t = SystemClock.elapsedRealtime();
        lista = e == LISTA;
        if (e == LISTA) { mal = 0; if (!prefs.getBoolean("camara360", false)) prefs.edit().putBoolean("camara360", true).apply(); return; }
        enviado = "";   // en cuanto haya imagen se le repite todo
        latido = t;
        if (e == APAGADA) viendo = false;   // se cerró de golpe y no alcanzó a avisar
        if (e == APAGADA || !launcherAlFrente) { mal = 0; return; }
        if (mal == 0) mal = t;
        else if (t - mal > 40000) { mal = 0; activa = false; act.stopService(servicio()); }   // no consigue imagen: suelta la cámara para la app de fábrica, hasta el próximo arranque
    }

    private boolean enviadoAbre;
    private boolean aManoVa(long t) { return manual && t - saliendo < 3000; }
    private boolean manual;

    private static boolean si(Map<String, Object> v, String k) { return v != null && Boolean.TRUE.equals(v.get(k)); }
    private static int uno(Map<String, Object> v, String k) { return si(v, k) ? 1 : 0; }
}
