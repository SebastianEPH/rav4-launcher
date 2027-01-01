package pe.radio.rav4.lite;

import android.content.Context;
import android.content.Intent;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.util.HashMap;
import java.util.Map;

/** Solo QA: botón "Demo" con el recorrido de ejemplo y el probador del aviso de puertas encima de otras apps. */
final class Qa extends Extra {
    private Lite act;
    private Auto auto;
    private TextView boton, cuenta, aviso;
    private View panel;
    private Demo demo;
    private Prueba prueba;

    @Override void montar(Lite a, Auto au, LinearLayout barra) {
        act = a; auto = au;
        boton = au.boton("Demo", new View.OnClickListener() { public void onClick(View v) {
            if (panel != null) salir(); else { demo = new Demo(); abrirPanel(); boton.setText("Salir del demo"); auto.pintar(); }
        } });
        barra.addView(boton);
    }

    private void salir() { demo = null; prueba = null; contar(null); cerrarPanel(); boton.setText("Demo"); act.revisarPuertas(); auto.pintar(); }

    @Override Map<String, Object> datos() {
        if (prueba != null) return prueba.v;
        if (demo == null) return null;
        demo.avanzar();
        return demo.v;
    }

    @Override Map<String, Object> puertas() {
        if (prueba == null) {   // el recorrido completo también avisa cuando se está en otra app
            if (demo == null) return null;
            demo.avanzar();
            return demo.v;
        }
        String s = prueba.avanzar();
        contar(s == null || s.isEmpty() ? null : s);
        Map<String, Object> v = prueba.v;
        if (s == null) prueba = null;
        return v;
    }

    @Override boolean siempre() { return prueba != null; }

    @Override String titulo() { return prueba != null ? prueba.nombre : "Modo demo: " + demo.texto; }
    @Override String detalle() { return "Datos de ejemplo, no son de tu carro"; }
    @Override void soltar() { prueba = null; contar(null); }

    // ======================= lista de opciones, siempre a la vista mientras el demo está encendido =======================
    private int dp(float x) { return Math.round(x * act.getResources().getDisplayMetrics().density); }

    private void abrirPanel() {
        LinearLayout c = new LinearLayout(act);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setPadding(dp(12), dp(10), dp(12), dp(10));
        aviso = texto("", 13, 0xFFFFC14D);
        aviso.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { Aviso.pedirPermiso(act); } });
        c.addView(aviso);
        titulo(c, "SE MUEVE SOLO");
        opcion(c, "Recorrido: puertas, luces y manejo", new Runnable() { public void run() { prueba = null; contar(null); demo = new Demo(); act.revisarPuertas(); } });
        titulo(c, "ABRIR EN 5 SEGUNDOS");
        for (int i = 0; i < 5; i++) { final int m = 1 << i; opcion(c, Aviso.NOMBRES[i], new Runnable() { public void run() { probar(m, 0, "P"); } }); }
        opcion(c, "Todas a la vez", new Runnable() { public void run() { probar(31, 0, "P"); } });
        opcion(c, "Conductor, manejando a 40 km/h", new Runnable() { public void run() { probar(1, 40, "D"); } });
        titulo(c, "ENCIMA DE CARPLAY");
        opcion(c, "Abrir CarPlay y la puerta en 10 s", new Runnable() { public void run() { carplay(); } });
        ScrollView s = new ScrollView(act);
        s.addView(c);
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xF20E1016); g.setCornerRadius(dp(18)); g.setStroke(1, 0x4400E5FF);
        s.setBackground(g);
        FrameLayout.LayoutParams l = new FrameLayout.LayoutParams(dp(330), -1, Gravity.RIGHT);
        l.topMargin = dp(112); l.bottomMargin = dp(96); l.rightMargin = dp(16);
        panel = s;
        ((FrameLayout) act.findViewById(android.R.id.content)).addView(s, l);
        permiso();
    }

    private void cerrarPanel() { if (panel != null) ((FrameLayout) panel.getParent()).removeView(panel); panel = null; }

    private boolean permiso() {
        boolean si = Aviso.permitido(act);
        aviso.setVisibility(si ? View.GONE : View.VISIBLE);
        aviso.setText("Falta el permiso para mostrar encima de otras apps. Toca aquí y actívalo para Órbita.");
        return si;
    }

    private TextView texto(String s, float sp, int color) { TextView t = new TextView(act); t.setText(s); t.setTextSize(sp); t.setTextColor(color); return t; }

    private void titulo(LinearLayout c, String s) { TextView t = texto(s, 12, 0xFF00E5FF); t.setPadding(dp(4), dp(10), 0, dp(4)); c.addView(t); }

    private void opcion(LinearLayout c, String s, final Runnable r) {
        TextView t = texto(s, 16, 0xFFFFFFFF);
        t.setPadding(dp(14), dp(11), dp(14), dp(11));
        GradientDrawable g = new GradientDrawable();
        g.setColor(0x1FFFFFFF); g.setCornerRadius(dp(12));
        t.setBackground(g);
        t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { r.run(); } });
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2);
        l.bottomMargin = dp(6);
        c.addView(t, l);
    }

    private void probar(int puertas, int vel, String marcha) { lanzar(new Prueba(puertas, 5, 6, vel, marcha)); }

    private void lanzar(Prueba p) { permiso(); prueba = p; act.revisarPuertas(); auto.pintar(); }

    private void carplay() {
        if (!permiso()) return;
        Intent i = act.getPackageManager().getLaunchIntentForPackage("com.zjinnova.zlink");
        if (i == null) { aviso.setVisibility(View.VISIBLE); aviso.setText("No encuentro la app de CarPlay (ZLINK) en esta radio."); return; }
        lanzar(new Prueba(1, 10, 8, 0, "P"));
        try { act.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { }
    }

    /** Cartelito de la cuenta regresiva, encima de todo y sin estorbar los toques; null lo quita. */
    private void contar(String s) {
        if (act == null || !Aviso.permitido(act)) return;
        WindowManager wm = (WindowManager) act.getApplicationContext().getSystemService(Context.WINDOW_SERVICE);
        if (s == null) { if (cuenta != null) try { wm.removeViewImmediate(cuenta); } catch (Exception e) { } cuenta = null; return; }
        if (cuenta == null) {
            float d = act.getResources().getDisplayMetrics().density;
            cuenta = new TextView(act.getApplicationContext());
            cuenta.setTextSize(18); cuenta.setTextColor(0xFFFFFFFF);
            cuenta.setPadding((int) (22 * d), (int) (12 * d), (int) (22 * d), (int) (12 * d));
            GradientDrawable g = new GradientDrawable();
            g.setColor(0xCC0B1014); g.setCornerRadius(24 * d);
            cuenta.setBackground(g);
            WindowManager.LayoutParams l = new WindowManager.LayoutParams(-2, -2, Build.VERSION.SDK_INT >= 26 ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY : WindowManager.LayoutParams.TYPE_SYSTEM_ALERT,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN, PixelFormat.TRANSLUCENT);
            l.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL; l.y = (int) (18 * d);
            try { wm.addView(cuenta, l); } catch (Exception e) { cuenta = null; return; }
        }
        cuenta.setText(s);
    }

    /** Simula que unas puertas se abren después de `espera` segundos y se cierran `dura` segundos más tarde. */
    private static final class Prueba {
        final Map<String, Object> v = new HashMap<String, Object>();
        final String nombre = "Prueba de puertas";
        private final long abre, cierra;
        private final int cuales;

        Prueba(int cuales, int espera, int dura, int vel, String marcha) {
            this.cuales = cuales;
            abre = SystemClock.elapsedRealtime() + espera * 1000L;
            cierra = abre + dura * 1000L;
            v.put("velocidad", vel); v.put("marcha", marcha); v.put("freno_mano", vel == 0); v.put("rpm", vel == 0 ? 780 : 1600); v.put("luz_baja", vel > 0);
            for (String k : Aviso.PUERTAS) v.put(k, false);
        }

        /** Avanza; devuelve el texto de la cuenta, o null al terminar. */
        String avanzar() {
            long t = SystemClock.elapsedRealtime();
            boolean si = t >= abre && t < cierra;
            for (int i = 0; i < Aviso.PUERTAS.length; i++) v.put(Aviso.PUERTAS[i], si && (cuales & 1 << i) != 0);
            if (t < abre) return "Se abre en " + ((abre - t) / 1000 + 1) + " s";
            if (t < cierra) return "Se cierra en " + ((cierra - t) / 1000 + 1) + " s";
            return t < cierra + 2500 ? "" : null;
        }
    }
}
