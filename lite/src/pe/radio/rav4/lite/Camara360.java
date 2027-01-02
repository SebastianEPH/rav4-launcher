package pe.radio.rav4.lite;

import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.SystemClock;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.TextView;

import java.util.Map;

import pe.radio.orbita360.Cuadro;
import pe.radio.orbita360.Escena;
import pe.radio.orbita360.Informe;
import pe.radio.orbita360.Registro;
import pe.radio.orbita360.Servicio;
import pe.radio.orbita360.Vista360;

/**
 * La cámara 360 dentro del launcher: misma app, misma pantalla y mismo dibujo 3D. El carro es uno solo ({@link Carro3D}): al abrirla gira y se va al costado, y las cámaras
 * aparecen a su alrededor. El código de la cámara está en ../orbita-360 (Servicio, Escena, Vista360).
 */
final class Camara360 implements Vista360.Anfitrion {
    private final Lite act;
    private final SharedPreferences prefs;
    private final Handler h;
    private final Carro3D carro;
    private final Vista360 vista;
    private final Escena escena;
    private final FrameLayout raiz;
    private String enviado = "";
    private long latido, desdeR, pedida;
    private boolean activa, enMenu, devolver, arrancada;
    /** La cámara manda en la pantalla (desde que el carro empieza a girar hasta que vuelve). */
    boolean abierta;

    Camara360(Lite a, SharedPreferences p, Handler h, Carro3D c, FrameLayout raiz) {
        act = a; prefs = p; this.h = h; carro = c; this.raiz = raiz;
        activa = Version.QA || p.getBoolean("camara360", false);
        Escena e = escena = c.escena360();
        c.alTocar = new Runnable() { public void run() { aMano(); } };
        vista = new Vista360(a, e, this, false);
        vista.pie(a.pie);
        vista.setVisibility(View.GONE);
        raiz.addView(vista, raiz.indexOfChild(a.pie), new FrameLayout.LayoutParams(-1, -1));   // debajo de la fila de testigos, que es la misma en las dos
        Informe.lanzador = new Runnable() { public void run() { h.postDelayed(new Runnable() { public void run() { informe(); } }, 500); } };
        Servicio.abridor = new Servicio.Abridor() { public void abrir() { delCarro(); } };
    }

    /** Arranca con la radio solo si ya funcionó alguna vez abriéndola a mano: mientras tanto manda la cámara de fábrica. */
    void iniciar() {
        if (activa && act.checkSelfPermission("android.permission.CAMERA") == PackageManager.PERMISSION_GRANTED) encender();
    }
    private void encender() { arrancada = true; try { Servicio.iniciar(act); vista.preparar(); } catch (Exception e) { Registro.falla("no arrancó el servicio de la cámara", e); } }

    // ======================= abrir y cerrar =======================
    void aMano() { activa = true; if (!arrancada) encender(); abrir(false, true); }

    /** El carro la pide. Si se está en otra app, el launcher pasa adelante ya con la cámara puesta y al terminar devuelve esa app. */
    private void delCarro() {
        if (abierta) return;
        if (act.seVe()) { abrir(true, true); return; }
        devolver = true;
        abrir(true, false);
        act.startActivity(new Intent(act, Lite.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("camara360", true));
    }

    private void abrir(final boolean porCarro, boolean animada) {
        if (abierta) return;
        abierta = true; delCarro = porCarro;
        pedida = SystemClock.elapsedRealtime();
        Registro.anotar("se abre la cámara" + (porCarro ? " (la pidió el carro)" : " a mano") + (animada ? "" : " desde otra app"));
        // los dos diseños para abrirla a mano (menú de la cámara → Ajustes → «Al tocar el carro»)
        float[] sitio = !porCarro && animada && vista.enSuSitio() && escena.listaEn3D() ? carro.sitio() : null;
        act.esconder(true, animada);
        vista.animate().cancel();
        vista.setAlpha(0); vista.setVisibility(View.VISIBLE);
        vista.animate().alpha(1).setStartDelay(animada ? 450 : 0).setDuration(250).withLayer().start();
        vista.arrancar(porCarro, sitio);   // la imagen se va pidiendo mientras el carro gira
        carro.ir360(animada ? 0.6f : 0, sitio != null, new Runnable() { public void run() {
            Registro.anotar("cámaras a la vista a los " + (SystemClock.elapsedRealtime() - pedida) + " ms");
            if (!prefs.getBoolean("camara360", false)) prefs.edit().putBoolean("camara360", true).apply();
        } });
    }

    /** Terminó la maniobra, se tocó el carro o se pulsó atrás. */
    @Override public void salir() {
        if (!abierta) return;
        boolean otra = devolver && act.seVe();
        cerrar(!otra);
        if (otra) act.moveTaskToBack(true);
    }

    private void cerrar(boolean animada) {
        abierta = false; devolver = false; enMenu = false;
        vista.parar();
        vista.animate().cancel();
        if (animada) vista.animate().alpha(0).setStartDelay(0).setDuration(180).withEndAction(new Runnable() { public void run() { if (!abierta) vista.setVisibility(View.GONE); } }).start();
        else vista.setVisibility(View.GONE);
        carro.volver360(animada);
        act.esconder(false, animada);
        Registro.anotar("se cierra la cámara · " + carro.resumen().replace('\n', ' '));
    }

    /** Tocar el carro la quita y vuelve a lo que había antes: la otra app (CarPlay) o el inicio. */
    @Override public void tocarCarro() { salir(); }

    /** El botón de inicio de la radio: al launcher, aunque se viniera de otra app. */
    void alLauncher() { devolver = false; salir(); }

    void barra() { vista.alternarBarra(); }
    /** Desde dónde se está mirando el lugar en 3D: 6 números si el carro está en su sitio (Escena.sitioAhora), 3 si se entró con el botón 3D (Escena.girada), o null. */
    float[] mirada() { if (!abierta) return null; float[] s = escena.sitioAhora(); return s != null ? s : escena.girada(); }

    @Override public void alMenu() { enMenu = true; }
    @Override public android.view.SurfaceView dibujo() { return carro; }

    // ======================= ciclo de la pantalla =======================
    void seVe() { if (abierta) vista.arrancar(false); if (enMenu) { enMenu = false; vista.alVolver(); } }
    void noSeVe() {
        if (!abierta) return;
        if (enMenu) { vista.pausar(); return; }
        boolean tapada = delCarro && SystemClock.elapsedRealtime() - pedida < 8000, otra = devolver;
        cerrar(false);
        if (tapada && tapones < 3) { devolver = otra; h.postDelayed(destapar, 300); }
    }
    /** En reversa la app 360 de fábrica también abre su pantalla y puede tapar esta: se le avisa que se quite y se vuelve adelante. */
    private final Runnable destapar = new Runnable() { public void run() {
        if (abierta) return;
        act.sendBroadcast(new Intent("com.nwd.action.360.activity.out").setPackage("com.ivicar.avm"));
        boolean otra = devolver;
        if (Servicio.reabrirReversa()) { tapones++; devolver = otra; Registro.anotar("otra pantalla tapó la cámara en reversa: se vuelve a poner adelante"); }
    } };
    private boolean delCarro;
    private int tapones;
    void permisos() { if (arrancada) vista.permisos(); else iniciar(); }
    void soltar() { Servicio.abridor = null; Informe.lanzador = null; if (abierta) cerrar(false); vista.soltar(); raiz.removeView(vista); }

    // ======================= informe en el USB =======================
    private java.io.File destino;
    private TextView letrero;
    private static final String[] FOTOS = {"vista_adelante", "vista_atras", "vista_izquierda", "vista_derecha", "vista_llantas", "vista_3d"};

    /** Botón «Guardar informe»: abre la cámara, saca una foto de cada vista y junta registros, ajustes y calibración en una carpeta del USB. */
    void informe() {
        if (destino != null) return;
        destino = Informe.carpeta(act);
        if (destino == null) { avisar("No encuentro ningún USB", "Pon un USB en la radio, espera unos segundos y toca otra vez «Guardar informe»."); return; }
        letrero = new TextView(act);
        letrero.setTextSize(19); letrero.setTextColor(0xFFF2F5F7); letrero.setPadding(36, 20, 36, 20);
        android.graphics.drawable.GradientDrawable g = new android.graphics.drawable.GradientDrawable(); g.setColor(0xF0151B20); g.setCornerRadius(40); letrero.setBackground(g);
        letrero.setText("Guardando el informe…");
        raiz.addView(letrero, new FrameLayout.LayoutParams(-2, -2, android.view.Gravity.TOP | android.view.Gravity.CENTER_HORIZONTAL) {{ topMargin = 28; }});
        final boolean estaba = abierta;
        if (!estaba && act.checkSelfPermission("android.permission.CAMERA") == PackageManager.PERMISSION_GRANTED) aMano();
        h.postDelayed(new Runnable() { public void run() { retratar(0, estaba); } }, estaba ? 300 : 3500);
    }

    private void retratar(final int i, final boolean estaba) {
        if (i >= FOTOS.length || !abierta) { terminarInforme(estaba); return; }
        letrero.setText("Guardando el informe…  " + (i + 1) + " de " + (FOTOS.length + 1));
        vista.ir(i);
        h.postDelayed(new Runnable() { public void run() {
            if (carro.getWidth() == 0 || !carro.getHolder().getSurface().isValid()) { terminarInforme(estaba); return; }
            final android.graphics.Bitmap b = android.graphics.Bitmap.createBitmap(carro.getWidth(), carro.getHeight(), android.graphics.Bitmap.Config.ARGB_8888);
            final java.io.File d = destino;
            android.view.PixelCopy.request(carro, b, new android.view.PixelCopy.OnPixelCopyFinishedListener() { public void onPixelCopyFinished(final int r) {
                new Thread(new Runnable() { public void run() { if (r == android.view.PixelCopy.SUCCESS) Informe.foto(d, FOTOS[i], b); b.recycle(); h.post(new Runnable() { public void run() { retratar(i + 1, estaba); } }); } }).start();
            } }, h);
        } }, 1100);
    }

    private void terminarInforme(final boolean estaba) {
        letrero.setText("Guardando el informe…  " + (FOTOS.length + 1) + " de " + (FOTOS.length + 1));
        final java.io.File d = destino;
        new Thread(new Runnable() { public void run() {
            Informe.datos(act, d);
            h.post(new Runnable() { public void run() {
                raiz.removeView(letrero); letrero = null; destino = null;
                if (abierta) { vista.ir(0); if (!estaba) salir(); }
                // con un aviso encima el dibujo se detiene: primero que el carro vuelva a su sitio
                h.postDelayed(new Runnable() { public void run() { avisar("Informe guardado", "Está en el USB, en la carpeta " + Informe.CARPETA + "/" + d.getName() + ".\n\nYa puedes sacar el USB y llevarlo a la computadora."); } }, estaba ? 0 : 1500);
            } });
        } }, "informe").start();
    }

    private void avisar(String t, String m) { new Cuadro(act, Tono::c).aviso(t, m, "Listo", null, null); }

    // ======================= lo que dice el carro =======================
    /** `v` = datos del carro, o null si no están llegando. Se puede llamar seguido: solo cuenta lo que cambia. */
    void avisar(Map<String, Object> v, boolean reversa, float kmh) {
        if (!activa) return;
        long t = SystemClock.elapsedRealtime();
        // al mover la palanca de P a D se pasa por R un instante: cuenta solo si se queda
        if (!reversa) { desdeR = 0; tapones = 0; }
        else if (desdeR == 0) { desdeR = t; h.postDelayed(new Runnable() { public void run() { act.revisarPuertas(); } }, 270); }
        boolean r = reversa && t - desdeR >= 250;
        Object m = v == null ? null : v.get("marcha");
        String marcha = r ? "R" : m == null || "R".equals(m) || "–".equals(m) ? "N" : m.toString();
        Object d = v == null ? null : v.get("direccional");
        boolean em = si(v, "emergencia");
        Bundle b = new Bundle();
        if (v != null && v.get("velocidad") != null) b.putString("speed", "{\"current_speed\":" + Math.round(kmh) + "}");
        b.putString("gear_box", "{\"mode\":\"" + marcha + "\",\"palanca\":\"" + (m == null || "–".equals(m) ? "" : m) + "\"}");
        if (v != null && v.get("freno_mano") instanceof Boolean) b.putString("hand_brake", "{\"on\":" + v.get("freno_mano") + "}");
        b.putString("light", "{\"turn_left\":\"" + (!em && "Izquierda".equals(d) ? "on" : "off") + "\",\"turn_right\":\"" + (!em && "Derecha".equals(d) ? "on" : "off") + "\"}");
        b.putString("double_flash", "{\"double_flash\":" + (em ? 1 : 0) + "}");
        b.putString("door", "{\"front_left\":" + uno(v, "puerta_di") + ",\"front_right\":" + uno(v, "puerta_dd") + ",\"back_left\":" + uno(v, "puerta_ti") + ",\"back_right\":" + uno(v, "puerta_td") + ",\"luggage\":" + uno(v, "maletera") + "}");
        Object g = v == null ? null : v.get("volante");   // esta RAV4 manda siempre 0: en ese caso no se pisa el ángulo que dé la radio
        if (g instanceof Number && (((Number) g).intValue() != 0 || enviado.contains("steering"))) b.putString("steering_wheel", "{\"angle\":" + -((Number) g).intValue() + "}");
        StringBuilder s = new StringBuilder();
        for (String k : new java.util.TreeSet<String>(b.keySet())) s.append(k).append(b.getString(k));
        String todo = s.toString();
        if (todo.equals(enviado) && t - latido < 5000) return;
        if (Servicio.contar(b)) enviado = todo; else enviado = "";   // en cuanto esté lista se le repite todo
        latido = t;
    }

    private static boolean si(Map<String, Object> v, String k) { return v != null && Boolean.TRUE.equals(v.get(k)); }
    private static int uno(Map<String, Object> v, String k) { return si(v, k) ? 1 : 0; }
}
