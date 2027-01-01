package pe.radio.rav4.lite;

import android.app.AlertDialog;
import android.content.Context;
import android.content.DialogInterface;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.HashMap;
import java.util.Map;

/** Solo QA: botón "Demo" con el recorrido de ejemplo y el probador del aviso de puertas encima de otras apps. */
final class Qa extends Extra {
    private static final int ESTILO = android.R.style.Theme_DeviceDefault_Dialog_Alert;
    private final boolean[] marcadas = {true, false, false, false, false};
    private Lite act;
    private Auto auto;
    private TextView boton, cuenta;
    private Demo demo;
    private Prueba prueba;

    @Override void montar(Lite a, Auto au, LinearLayout barra) {
        act = a; auto = au;
        boton = au.boton("Demo", new View.OnClickListener() { public void onClick(View v) {
            if (demo == null) elegir(); else { demo = null; boton.setText("Demo"); auto.pintar(); }
        } });
        barra.addView(boton);
    }

    @Override Map<String, Object> datos() {
        if (prueba != null) return prueba.v;
        if (demo == null) return null;
        demo.avanzar();
        return demo.v;
    }

    @Override Map<String, Object> puertas() {
        if (prueba == null) return null;
        String s = prueba.avanzar();
        contar(s == null || s.isEmpty() ? null : s);
        Map<String, Object> v = prueba.v;
        if (s == null) prueba = null;
        return v;
    }

    @Override String titulo() { return prueba != null ? "Prueba de puertas" : "Modo demo: " + demo.texto; }
    @Override String detalle() { return "Datos de ejemplo, no son de tu carro"; }
    @Override void soltar() { prueba = null; contar(null); }

    private void elegir() {
        new AlertDialog.Builder(act, ESTILO).setTitle("Demo")
                .setItems(new String[]{"Recorrido completo: puertas, luces y manejo", "Probar el aviso de puertas encima de otra app"}, new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) {
                    if (i == 0) { demo = new Demo(); boton.setText("Salir del demo"); auto.pintar(); } else probarPuertas();
                } }).setNegativeButton("Cerrar", null).show();
    }

    private void probarPuertas() {
        if (!Aviso.permitido(act)) {
            new AlertDialog.Builder(act, ESTILO).setTitle("Falta un permiso")
                    .setMessage("Para avisar encima de CarPlay y otras apps, activa \"Mostrar sobre otras apps\" para Órbita en la pantalla que se abrirá. Después vuelve y repite la prueba.")
                    .setPositiveButton("Abrir permiso", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { Aviso.pedirPermiso(act); } }).setNegativeButton("Cancelar", null).show();
            return;
        }
        new AlertDialog.Builder(act, ESTILO).setTitle("¿Qué se abre? Luego entra a CarPlay y espera")
                .setMultiChoiceItems(Aviso.NOMBRES, marcadas, new DialogInterface.OnMultiChoiceClickListener() { public void onClick(DialogInterface x, int i, boolean si) { marcadas[i] = si; } })
                .setPositiveButton("En 5 segundos", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { probar(5); } })
                .setNeutralButton("En 15 segundos", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { probar(15); } })
                .setNegativeButton("Cancelar", null).show();
    }

    private void probar(int espera) {
        int m = 0;
        for (int i = 0; i < 5; i++) if (marcadas[i]) m |= 1 << i;
        if (m == 0) return;
        prueba = new Prueba(m, espera);
        act.revisarPuertas();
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

    /** Simula que unas puertas se abren después de unos segundos y se cierran 5 segundos más tarde. */
    private static final class Prueba {
        final Map<String, Object> v = new HashMap<String, Object>();
        private final long abre, cierra;
        private final int cuales;

        Prueba(int cuales, int espera) {
            this.cuales = cuales;
            abre = SystemClock.elapsedRealtime() + espera * 1000L;
            cierra = abre + 5000;
            v.put("velocidad", 0); v.put("marcha", "P"); v.put("freno_mano", true);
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
