package pe.radio.rav4.lite;

import android.content.Context;
import android.content.Intent;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Handler;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Solo QA: un carro de ejemplo que se maneja desde el botón «Demo», siempre a la vista, también sobre la cámara 360. */
final class Qa extends Extra {
    private static final int CELESTE = 0xFF00E5FF, NARANJA = 0xFFF2B23A;
    private Lite act;
    private Auto auto;
    private LinearLayout hoja;
    private View panel;
    private TextView boton, cuenta, falta;
    private Demo demo;
    private final Handler h = new Handler();
    private final Map<String, Object> v = new HashMap<String, Object>();
    private final List<Runnable> pintores = new ArrayList<Runnable>();
    private float vel, meta;
    private int espera;
    private long antes;
    private String haciendo = "";
    { cero(); }

    // ======================= el carro de ejemplo =======================
    private void cero() {
        v.putAll(new Demo().v);
        v.put("rpm", 780); v.put("voltaje", 14.1f); v.put("compresor", false); v.put("copiloto", false); v.put("cinturon_copiloto", false);
        vel = meta = 0; haciendo = "";
    }

    private void parar() { h.removeCallbacksAndMessages(null); demo = null; contar(null); }

    private Object de(String k) { return v.get(k); }
    private boolean si(String k) { return Boolean.TRUE.equals(v.get(k)); }

    /** La velocidad sube y baja de a poco, como manejando. */
    private void rodar() {
        long t = SystemClock.elapsedRealtime();
        float dt = Math.min(0.5f, (t - antes) / 1000f), d = meta - vel;
        antes = t;
        if (d != 0) vel += Math.signum(d) * Math.min(Math.abs(d), 11 * dt);
        v.put("velocidad", Math.round(vel));
        if (d != 0 || vel > 0) { v.put("rpm", vel < 1 ? 780 : Math.round(1000 + vel % 45 * 36 + (d > 1 ? 500 : 0))); }
    }

    private Map<String, Object> ahora() { if (demo != null) { demo.avanzar(); return demo.v; } rodar(); return v; }
    @Override Map<String, Object> datos() { return ahora(); }
    @Override Map<String, Object> puertas() { return ahora(); }
    @Override boolean siempre() { return false; }
    @Override String titulo() { return "Modo demo" + (demo != null ? ": " + demo.texto : haciendo.isEmpty() ? "" : ": " + haciendo); }
    @Override String detalle() { return "Datos de ejemplo, no son de tu carro"; }
    @Override void soltar() { parar(); }

    /** Cambia algo ya, o después de la espera elegida: así alcanza el tiempo para ir a CarPlay. */
    private void hacer(final Runnable r) {
        if (demo != null) { parar(); cero(); }
        final Runnable x = new Runnable() { public void run() { r.run(); refrescar(); } };
        if (espera == 0) { x.run(); return; }
        for (int i = 0; i < espera; i++) { final int q = espera - i; h.postDelayed(new Runnable() { public void run() { contar("En " + q + " s"); } }, i * 1000L); }
        h.postDelayed(new Runnable() { public void run() { contar(null); x.run(); } }, espera * 1000L);
    }
    private void poner(final Object... kv) { hacer(new Runnable() { public void run() { for (int i = 0; i < kv.length; i += 2) uno(kv[i], kv[i + 1]); } }); }
    private void uno(Object k, Object x) { if (k.equals("meta")) meta = (Integer) x; else if (k.equals("ya")) vel = meta = (Integer) x; else v.put((String) k, x); }
    private void refrescar() { for (Runnable r : pintores) r.run(); act.revisarPuertas(); }

    /** Pasos: segundo, clave, valor, clave, valor… "meta" = velocidad a la que va; "ya" = de golpe. Al final vuelve a cero. */
    private void guion(final String nombre, final int fin, final Object[]... pasos) {
        int e = espera;
        parar(); cero();
        haciendo = nombre; cerrar(); refrescar();
        for (final Object[] p : pasos) h.postDelayed(new Runnable() { public void run() { for (int i = 1; i < p.length; i += 2) uno(p[i], p[i + 1]); refrescar(); } }, (e + (Integer) p[0]) * 1000L);
        h.postDelayed(new Runnable() { public void run() { cero(); refrescar(); } }, (e + fin) * 1000L);
    }
    private void trafico(int s) { guion("Tráfico lento", s + 30, en(0, "marcha", "D", "ya", 45, "freno_mano", false), en(s + 2, "meta", 5), en(s + 11, "meta", 20), en(s + 17, "meta", 40)); }
    private static Object[] en(Object... x) { return x; }

    // ======================= botón y panel =======================
    private int dp(float x) { return Math.round(x * act.getResources().getDisplayMetrics().density); }
    private FrameLayout raiz() { return (FrameLayout) act.findViewById(android.R.id.content); }

    @Override void montar(Lite a, Auto au, LinearLayout barra) {
        act = a; auto = au; antes = SystemClock.elapsedRealtime();
        boton = texto("Demo", 17, 0xFF12181C);
        boton.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        boton.setPadding(dp(26), dp(11), dp(26), dp(11));
        boton.setBackground(caja(NARANJA, 22));
        boton.setOnClickListener(new View.OnClickListener() { public void onClick(View x) { if (panel != null) cerrar(); else abrir(); } });
        h.post(new Runnable() { public void run() {
            FrameLayout.LayoutParams l = new FrameLayout.LayoutParams(-2, -2, Gravity.TOP | Gravity.CENTER_HORIZONTAL);
            l.topMargin = dp(10);
            raiz().addView(boton, l);
        } });
    }

    private void cerrar() { if (panel != null) raiz().removeView(panel); panel = null; pintores.clear(); }

    private void abrir() {
        pintores.clear();
        hoja = new LinearLayout(act);
        hoja.setOrientation(LinearLayout.VERTICAL);
        hoja.setPadding(dp(16), dp(12), dp(16), dp(18));
        falta = texto("Falta el permiso para mostrarse sobre otras apps. Toca aquí.", 14, 0xFFFFC14D);
        falta.setOnClickListener(new View.OnClickListener() { public void onClick(View x) { Aviso.pedirPermiso(act); } });
        falta.setVisibility(Aviso.permitido(act) ? View.GONE : View.VISIBLE);
        hoja.addView(falta);

        titulo("Cámara 360");
        LinearLayout f = fila();
        chip(f, "Abrir", new Runnable() { public void run() { hacer(new Runnable() { public void run() { act.camara360(true); } }); } }, null);
        chip(f, "Cerrar", new Runnable() { public void run() { act.camara360(false); } }, null);
        chip(f, "Configurar", new Runnable() { public void run() { act.menu360(); } }, null);

        titulo("Cuándo aplicar lo que toques");
        f = fila();
        for (final int s : new int[]{0, 5, 10}) chip(f, s == 0 ? "Ya" : "En " + s + " s", new Runnable() { public void run() { espera = s; refrescar(); } }, new Si() { public boolean es() { return espera == s; } });

        titulo("Palanca");
        f = fila();
        for (final String m : new String[]{"P", "R", "N", "D"}) chip(f, m, new Runnable() { public void run() {
            if (m.equals("P")) poner("marcha", m, "ya", 0, "freno_mano", true); else if (m.equals("R")) poner("marcha", m, "ya", 0, "freno_mano", false); else poner("marcha", m, "freno_mano", false);
        } }, new Si() { public boolean es() { return m.equals(de("marcha")); } });

        titulo("Velocidad (la cámara abre en D a menos de 7 y cierra al pasar de 25)");
        barraDe("km/h", 0, 120, new Valor() { public int lee() { return Math.round(meta); } public void pone(int x) { parar(); uno("meta", x); if (x > 0 && "P".equals(de("marcha"))) { v.put("marcha", "D"); v.put("freno_mano", false); } refrescar(); } });
        f = fila();
        for (final int k : new int[]{0, 5, 15, 30, 60}) chip(f, "" + k, new Runnable() { public void run() { if ("P".equals(de("marcha")) || "N".equals(de("marcha"))) poner("marcha", "D", "freno_mano", false, "meta", k); else poner("meta", k); } }, new Si() { public boolean es() { return Math.round(meta) == k; } });

        titulo("Direccionales y timón");
        f = fila();
        for (final String d : new String[]{"Izquierda", "Derecha"}) chip(f, d, new Runnable() { public void run() { poner("direccional", d.equals(de("direccional")) ? "Apagada" : d); } }, new Si() { public boolean es() { return d.equals(de("direccional")); } });
        llave(f, "Emergencia", "emergencia");
        barraDe("°", -450, 450, new Valor() { public int lee() { return (Integer) de("volante"); } public void pone(int x) { v.put("volante", x); } });

        titulo("Puertas");
        f = fila(); llave(f, "Conductor", "puerta_di"); llave(f, "Copiloto", "puerta_dd"); llave(f, "Maletera", "maletera");
        f = fila(); llave(f, "Atrás izq.", "puerta_ti"); llave(f, "Atrás der.", "puerta_td"); llave(f, "Seguros", "seguros");

        titulo("Cinturones");
        f = fila(); llave(f, "Conductor sin", "cinturon"); llave(f, "Copiloto sentado", "copiloto"); llave(f, "Copiloto con", "cinturon_copiloto");

        titulo("Luces y freno");
        f = fila(); llave(f, "Posición", "luz_posicion"); llave(f, "Bajas", "luz_baja"); llave(f, "Altas", "luz_alta"); llave(f, "Niebla", "luz_niebla");
        f = fila(); llave(f, "Freno", "freno"); llave(f, "De mano", "freno_mano"); llave(f, "Auxiliares", "luz_auxiliar"); llave(f, "Barra led", "luz_barra");

        titulo("Aire acondicionado");
        f = fila();
        chip(f, "A/C", new Runnable() { public void run() { boolean x = !si("ac"); poner("ac", x, "compresor", x, "ventilador", x, "vent_nivel", x ? 3 : 0); } }, new Si() { public boolean es() { return si("ac"); } });
        llave(f, "Recirculación", "recirculacion"); llave(f, "Desempañador", "desemp_tras");

        titulo("Recorridos que van solos");
        boton("Estacionarme", new Runnable() { public void run() { guion("Estacionarse", 30, en(0, "marcha", "D", "ya", 30, "freno_mano", false), en(2, "direccional", "Derecha", "meta", 0), en(6, "direccional", "Apagada", "freno", true), en(8, "marcha", "R", "freno", false, "meta", 4, "volante", -300),
                en(13, "volante", 200), en(17, "meta", 0, "volante", 0, "freno", true), en(20, "marcha", "P", "freno", false, "freno_mano", true), en(25, "puerta_di", true)); } });
        boton("Tráfico: bajar a 5, subir a 20 y acelerar a 40", new Runnable() { public void run() { trafico(0); } });
        boton("Reversa por 12 segundos", new Runnable() { public void run() { guion("Reversa", 13, en(1, "marcha", "R", "freno_mano", false, "meta", 3), en(4, "volante", -300), en(8, "volante", 300)); } });
        boton("Entrada al encender la radio", new Runnable() { public void run() { cerrar(); parar(); cero(); refrescar(); act.entrada(); } });
        boton("Recorrido completo", new Runnable() { public void run() { parar(); cerrar(); demo = new Demo(); act.revisarPuertas(); } });

        titulo("Con CarPlay");
        boton("Abrir CarPlay, bajar a 5 km/h y luego acelerar", new Runnable() { public void run() { if (carplay()) trafico(10); } });
        boton("Abrir CarPlay y poner reversa a los 10 s", new Runnable() { public void run() { if (carplay()) guion("Reversa", 25, en(10, "marcha", "R")); } });
        boton("Abrir CarPlay y una puerta a los 10 s", new Runnable() { public void run() { if (carplay()) guion("Puerta", 20, en(10, "puerta_di", true)); } });
        boton("Volver todo a cero", new Runnable() { public void run() { parar(); cero(); refrescar(); } });

        ScrollView s = new ScrollView(act);
        s.addView(hoja);
        s.setBackground(caja(0xF2141A1F, 20));
        FrameLayout.LayoutParams l = new FrameLayout.LayoutParams(dp(440), -1, Gravity.RIGHT);
        l.topMargin = dp(66); l.bottomMargin = dp(12); l.rightMargin = dp(12);
        panel = s;
        raiz().addView(s, l);
        refrescar();
    }

    // ======================= piezas =======================
    private interface Si { boolean es(); }
    private interface Valor { int lee(); void pone(int x); }

    private TextView texto(String s, float sp, int color) { TextView t = new TextView(act); t.setText(s); t.setTextSize(sp); t.setTextColor(color); return t; }
    private GradientDrawable caja(int color, float r) { GradientDrawable g = new GradientDrawable(); g.setColor(color); g.setCornerRadius(dp(r)); return g; }
    private void titulo(String s) { TextView t = texto(s, 13, CELESTE); t.setPadding(dp(4), dp(14), 0, dp(6)); hoja.addView(t); }
    private LinearLayout fila() { LinearLayout f = new LinearLayout(act); LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, dp(48)); l.bottomMargin = dp(8); hoja.addView(f, l); return f; }

    private void chip(LinearLayout f, String s, final Runnable r, final Si on) {
        final TextView t = texto(s, 15, 0xFFFFFFFF);
        t.setGravity(Gravity.CENTER); t.setMaxLines(2);
        t.setBackground(caja(0x24FFFFFF, 12));
        t.setOnClickListener(new View.OnClickListener() { public void onClick(View x) { r.run(); } });
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(0, -1, 1);
        if (f.getChildCount() > 0) l.leftMargin = dp(8);
        f.addView(t, l);
        if (on != null) pintores.add(new Runnable() { public void run() { boolean x = on.es(); t.setBackground(caja(x ? NARANJA : 0x24FFFFFF, 12)); t.setTextColor(x ? 0xFF12181C : 0xFFFFFFFF); } });
    }
    private void llave(LinearLayout f, String s, final String k) { chip(f, s, new Runnable() { public void run() { poner(k, !si(k)); } }, new Si() { public boolean es() { return si(k); } }); }

    private void boton(String s, Runnable r) { chip(fila(), s, r, null); }

    private void barraDe(final String unidad, final int min, final int max, final Valor x) {
        LinearLayout f = fila();
        f.setGravity(Gravity.CENTER_VERTICAL);
        final SeekBar b = new SeekBar(act);
        b.setMax(max - min);
        final TextView t = texto("", 16, 0xFFFFFFFF);
        t.setGravity(Gravity.RIGHT);
        b.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            public void onProgressChanged(SeekBar q, int p, boolean dedo) { t.setText((p + min) + " " + unidad); if (dedo) x.pone(p + min); }
            public void onStartTrackingTouch(SeekBar q) { }
            public void onStopTrackingTouch(SeekBar q) { }
        });
        f.addView(b, new LinearLayout.LayoutParams(0, -1, 1));
        f.addView(t, new LinearLayout.LayoutParams(dp(84), -2));
        pintores.add(new Runnable() { public void run() { int p = x.lee() - min; if (b.getProgress() != p && !b.isPressed()) b.setProgress(p); t.setText((b.getProgress() + min) + " " + unidad); } });
    }

    private boolean carplay() {
        Intent i = act.getPackageManager().getLaunchIntentForPackage("com.zjinnova.zlink");
        if (i == null) { falta.setVisibility(View.VISIBLE); falta.setText("No encuentro la app de CarPlay (ZLINK). Elige «En 10 s», toca R y abre a mano la app que quieras."); ((ScrollView) panel).scrollTo(0, 0); return false; }
        try { act.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return true; } catch (Exception e) { return false; }
    }

    /** Cartelito de la cuenta regresiva, encima de todo y sin estorbar los toques; null lo quita. */
    private void contar(String s) {
        if (act == null || !Aviso.permitido(act)) return;
        WindowManager wm = (WindowManager) act.getApplicationContext().getSystemService(Context.WINDOW_SERVICE);
        if (s == null) { if (cuenta != null) try { wm.removeViewImmediate(cuenta); } catch (Exception e) { } cuenta = null; return; }
        if (cuenta == null) {
            cuenta = new TextView(act.getApplicationContext());
            cuenta.setTextSize(18); cuenta.setTextColor(0xFFFFFFFF); cuenta.setPadding(dp(22), dp(12), dp(22), dp(12)); cuenta.setBackground(caja(0xE60B1014, 24));
            WindowManager.LayoutParams l = new WindowManager.LayoutParams(-2, -2, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN, PixelFormat.TRANSLUCENT);
            l.gravity = Gravity.TOP | Gravity.LEFT; l.x = dp(330); l.y = dp(12);
            try { wm.addView(cuenta, l); } catch (Exception e) { cuenta = null; return; }
        }
        cuenta.setText(s);
    }
}
