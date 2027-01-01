package pe.radio.rav4.lite;

import android.content.Context;
import android.content.Intent;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.SystemClock;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Aviso de puerta abierta encima de cualquier app (CarPlay, mapas…): el carro en 3D mirando hacia esa puerta y su nombre, sobre un recuadro
 * oscuro transparente. Solo sale cuando el launcher no se está viendo. No bloquea la app de abajo; tocar el recuadro lo quita.
 */
final class Aviso {
    static final String[] PUERTAS = {"puerta_di", "puerta_dd", "puerta_ti", "puerta_td", "maletera"};
    static final String[] NOMBRES = {"Puerta del conductor", "Puerta del copiloto", "Puerta trasera izquierda", "Puerta trasera derecha", "Maletera"};
    private final Context ctx;
    private final WindowManager wm;
    private final Handler h = new Handler();
    private final float density;
    private FrameLayout caja;
    private Carro3D carro;
    private TextView titulo, detalle, cuenta;
    private int abiertas = 0, quitadas = 0;   // un bit por puerta; `quitadas`: las que se descartaron tocando
    private boolean cerrando, puesto;   // `puesto`: se está viendo. Al ocultarse se guarda ya armado, para que el siguiente salga al instante

    Aviso(Context c) { ctx = c.getApplicationContext(); wm = (WindowManager) ctx.getSystemService(Context.WINDOW_SERVICE); density = ctx.getResources().getDisplayMetrics().density; }

    static boolean permitido(Context c) { return Build.VERSION.SDK_INT < 23 || Settings.canDrawOverlays(c); }

    static void pedirPermiso(Context c) {
        try { c.startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + c.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { }
    }

    /** `launcherVisible`: si ya se está viendo el launcher, el aviso sobra. `v` en null = no llegan datos. */
    void actualizar(Map<String, Object> v, float vel, boolean launcherVisible) {
        int ahora = 0;
        if (v != null) for (int i = 0; i < PUERTAS.length; i++) if (Boolean.TRUE.equals(v.get(PUERTAS[i]))) ahora |= 1 << i;
        quitadas &= ahora;   // al cerrarse, esa puerta puede volver a avisar
        if (launcherVisible || !permitido(ctx)) { quitar(); abiertas = ahora; return; }
        int mostrar = (ahora & ~quitadas) != 0 ? ahora : 0;
        if (mostrar != 0) {
            if (!puesto) poner();
            if (!puesto) return;
            if (cerrando) { cerrando = false; h.removeCallbacks(fin); caja.animate().cancel(); caja.setAlpha(1); }
            List<String> n = new ArrayList<String>();
            for (int i = 0; i < PUERTAS.length; i++) if ((ahora & 1 << i) != 0) n.add(NOMBRES[i]);
            boolean marcha = vel > 5;
            titulo.setText(n.size() == 1 ? n.get(0) + " abierta" : n.size() == 5 ? "Todo abierto" : n.size() + " puertas abiertas");
            titulo.setTextColor(marcha ? 0xFFFF6B60 : 0xFFFFC14D);
            detalle.setText(marcha ? "¡Cuidado! El carro está en movimiento" : n.size() == 1 ? "Toca para ocultar" : lista(n));
            pintar(ahora);
        } else if (puesto && !cerrando) {
            if (ahora != 0) quitar();   // se ocultó tocando
            else {   // todo cerrado: se ve cerrar la puerta y se va
                cerrando = true;
                titulo.setText((abiertas & (abiertas - 1)) == 0 ? "Puerta cerrada" : "Todo cerrado");
                if (abiertas == 16) titulo.setText("Maletera cerrada");
                titulo.setTextColor(0xFF30D158);
                detalle.setText("");
                pintar(0);
                h.postDelayed(fin, 1700);
            }
        }
        abiertas = ahora;
    }

    private static String lista(List<String> n) {
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < n.size(); i++) s.append(i == 0 ? "" : i == n.size() - 1 ? " y " : ", ").append(n.get(i).replace("Puerta del ", "").replace("Puerta ", "").toLowerCase(new java.util.Locale("es")));
        return Character.toUpperCase(s.charAt(0)) + s.substring(1);
    }

    private void pintar(int ahora) {
        Map<String, Object> m = new HashMap<String, Object>();
        for (int i = 0; i < PUERTAS.length; i++) m.put(PUERTAS[i], (ahora & 1 << i) != 0);
        m.put("marcha", "P");
        boolean nuevo = carro.getTag() == null;
        if (ahora != 0 || nuevo) carro.actualizar(m, true, 0, false); else carro.cerrar();
        if (nuevo) { carro.setTag("listo"); carro.saltar(); }
    }

    private final Runnable fin = new Runnable() { public void run() {
        if (!puesto) return;
        caja.animate().alpha(0).setDuration(260).withEndAction(new Runnable() { public void run() { if (cerrando) quitar(); } }).start();
    } };

    private void poner() {
        if (caja == null) crear();
        if (caja == null) return;
        puesto = true;
        carro.setTag(null);
        caja.setVisibility(View.VISIBLE);
        caja.setAlpha(0);
        caja.animate().alpha(1).setDuration(160).start();
        carro.despertar();
    }

    private void crear() {
        int w = dp(560), alto = dp(400);
        FrameLayout f = new FrameLayout(ctx);
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xC80B1014);
        g.setCornerRadius(dp(28));
        f.setBackground(g);
        carro = new Carro3D(ctx, true);
        FrameLayout.LayoutParams lc = new FrameLayout.LayoutParams(-1, dp(300));
        lc.topMargin = dp(8);
        f.addView(carro, lc);
        LinearLayout t = new LinearLayout(ctx);
        t.setOrientation(LinearLayout.VERTICAL);
        t.setGravity(Gravity.CENTER);
        titulo = texto(27, 0xFFFFC14D, true); detalle = texto(16, 0xB3FFFFFF, false);
        t.addView(titulo); t.addView(detalle);
        f.addView(t, new FrameLayout.LayoutParams(-1, dp(92), Gravity.BOTTOM));
        f.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { quitadas = abiertas; quitar(); } });
        try {
            wm.addView(f, ventana(w, alto, Gravity.CENTER, false));
            caja = f;
        } catch (Exception e) { carro = null; }
    }

    private void quitar() {
        h.removeCallbacks(fin);
        cerrando = false;
        if (!puesto) return;
        puesto = false;
        caja.animate().cancel();
        carro.reposar();
        caja.setVisibility(View.GONE);
    }

    /** Cartelito de la cuenta regresiva del probador; null lo quita. */
    void contar(String s) {
        if (!permitido(ctx)) return;
        if (s == null) { if (cuenta != null) try { wm.removeViewImmediate(cuenta); } catch (Exception e) { } cuenta = null; return; }
        if (cuenta == null) {
            cuenta = texto(18, 0xFFFFFFFF, true);
            cuenta.setPadding(dp(22), dp(12), dp(22), dp(12));
            GradientDrawable g = new GradientDrawable();
            g.setColor(0xCC0B1014);
            g.setCornerRadius(dp(24));
            cuenta.setBackground(g);
            try { WindowManager.LayoutParams l = ventana(-2, -2, Gravity.TOP | Gravity.CENTER_HORIZONTAL, true); l.y = dp(18); wm.addView(cuenta, l); } catch (Exception e) { cuenta = null; return; }
        }
        cuenta.setText(s);
    }

    void soltar() {
        quitar();
        contar(null);
        if (caja != null) { carro.dormir(); try { wm.removeViewImmediate(caja); } catch (Exception e) { } }
        caja = null; carro = null;
    }

    private WindowManager.LayoutParams ventana(int w, int alto, int donde, boolean intocable) {
        int tipo = Build.VERSION.SDK_INT >= 26 ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY : WindowManager.LayoutParams.TYPE_SYSTEM_ALERT;
        WindowManager.LayoutParams l = new WindowManager.LayoutParams(w, alto, tipo, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL
                | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED | (intocable ? WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE : 0), PixelFormat.TRANSLUCENT);
        l.gravity = donde;
        return l;
    }

    private TextView texto(float sp, int color, boolean fuerte) {
        TextView t = new TextView(ctx);
        t.setTextSize(sp); t.setTextColor(color); t.setGravity(Gravity.CENTER);
        if (fuerte) t.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        return t;
    }

    private int dp(float x) { return Math.round(x * density); }

    // ======================= probador =======================
    /** Simula que unas puertas se abren después de unos segundos y se cierran 5 segundos más tarde, para probar el aviso sin el carro. */
    static final class Prueba {
        final Map<String, Object> v = new HashMap<String, Object>();
        private final long abre, cierra;
        private final int cuales;

        Prueba(int cuales, int espera) {
            this.cuales = cuales;
            abre = SystemClock.elapsedRealtime() + espera * 1000L;
            cierra = abre + 5000;
            v.put("velocidad", 0); v.put("marcha", "P"); v.put("freno_mano", true);
            for (String k : PUERTAS) v.put(k, false);
        }

        /** Avanza; devuelve el texto de la cuenta, o null al terminar. */
        String avanzar() {
            long t = SystemClock.elapsedRealtime();
            boolean si = t >= abre && t < cierra;
            for (int i = 0; i < PUERTAS.length; i++) v.put(PUERTAS[i], si && (cuales & 1 << i) != 0);
            if (t < abre) return "Se abre en " + ((abre - t) / 1000 + 1) + " s";
            if (t < cierra) return "Se cierra en " + ((cierra - t) / 1000 + 1) + " s";
            return t < cierra + 2500 ? "" : null;
        }
    }
}
