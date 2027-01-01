package pe.radio.rav4.lite;

import android.app.Dialog;
import android.content.DialogInterface;
import android.content.SharedPreferences;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Ajustes de Órbita → Colores: uno para el día y uno para la noche; cuál toca lo decide {@link Horario}. El panel va abajo para ver el carro con el color que se está probando. */
final class Colores {
    private static final int[] DIA = {Tono.CONTRASTE, Tono.CLARO, Tono.CIELO}, NOCHE = {Tono.GRAFITO, Tono.NEGRO, Tono.NOCHE, Tono.AMBAR, Tono.OSCURO};
    private static final String[] NOMBRE = {"Clásico", "Claro", "Cielo", "Contraste", "Negro puro", "Azul noche", "Grafito", "Ámbar"};
    private static final int TXT = 0xFFF2F5F7, DIM = 0xFF9AA5AD, AZUL = 0xFF1E8CFF;
    private final Lite act;
    private final SharedPreferences prefs;
    private Dialog panel;

    Colores(Lite a, SharedPreferences p) { act = a; prefs = p; }

    private int elegido(boolean dia) {
        int[] l = dia ? DIA : NOCHE;
        int v = prefs.getInt(dia ? "color.dia" : "color.noche", l[0]);
        for (int x : l) if (x == v) return v;
        return l[0];
    }
    /** El que toca a esta hora. */
    int toca(int minuto) { return elegido(Horario.dia(minuto)); }
    String resumen() { return "De día, " + NOMBRE[elegido(true)] + " · de noche, " + NOMBRE[elegido(false)]; }
    boolean abierto() { return panel != null; }
    void cerrar() { if (panel != null) panel.dismiss(); }

    void abrir() {
        if (panel != null) return;
        LinearLayout caja = new LinearLayout(act);
        caja.setOrientation(LinearLayout.VERTICAL); caja.setClickable(true); caja.setPadding(px(24), px(14), px(24), px(20));
        GradientDrawable g = new GradientDrawable(); g.setColor(0xFF151B20); g.setStroke(px(1), 0xFF2E3840); g.setCornerRadius(px(24)); caja.setBackground(g);

        LinearLayout cab = new LinearLayout(act); cab.setGravity(Gravity.CENTER_VERTICAL);
        cab.addView(texto("Colores", 22, TXT), new LinearLayout.LayoutParams(0, -2, 1));
        TextView x = texto("Listo", 19, 0xFFFFFFFF); x.setGravity(Gravity.CENTER);
        GradientDrawable b = new GradientDrawable(); b.setColor(AZUL); b.setCornerRadius(px(14)); x.setBackground(b);
        x.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { cerrar(); } });
        cab.addView(x, new LinearLayout.LayoutParams(px(130), px(52)));
        caja.addView(cab);

        LinearLayout f = new LinearLayout(act);
        f.addView(grupo(true), new LinearLayout.LayoutParams(0, -2, DIA.length));
        View raya = new View(act); raya.setBackgroundColor(0xFF2E3840);
        LinearLayout.LayoutParams lr = new LinearLayout.LayoutParams(px(1), -1); lr.setMargins(px(12), px(8), px(12), 0); f.addView(raya, lr);
        f.addView(grupo(false), new LinearLayout.LayoutParams(0, -2, NOCHE.length));
        caja.addView(f);

        final FrameLayout fondo = new FrameLayout(act);
        fondo.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { cerrar(); } });
        FrameLayout.LayoutParams l = new FrameLayout.LayoutParams(-1, -2, Gravity.BOTTOM); l.setMargins(px(16), 0, px(16), px(16));
        fondo.addView(caja, l);

        panel = new Dialog(act, android.R.style.Theme_Translucent_NoTitleBar_Fullscreen);
        panel.setContentView(fondo);
        Window w = panel.getWindow();
        w.setBackgroundDrawable(new ColorDrawable(0)); w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        fondo.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
        panel.setOnDismissListener(new DialogInterface.OnDismissListener() { public void onDismiss(DialogInterface d) { panel = null; act.colorDeLaHora(); } });
        panel.show();
    }

    private LinearLayout grupo(final boolean dia) {
        LinearLayout v = new LinearLayout(act); v.setOrientation(LinearLayout.VERTICAL);
        TextView t = texto(dia ? "De día · " + hora(Horario.AMANECE) + " a " + hora(Horario.ANOCHECE) : "De noche · " + hora(Horario.ANOCHECE) + " a " + hora(Horario.AMANECE), 16, DIM);
        t.setPadding(px(6), px(6), 0, px(6)); v.addView(t);
        final LinearLayout f = new LinearLayout(act);
        for (final int e : dia ? DIA : NOCHE) {
            final Muestra m = new Muestra(e); m.setSelected(e == elegido(dia));
            m.setOnClickListener(new View.OnClickListener() { public void onClick(View q) {
                prefs.edit().putInt(dia ? "color.dia" : "color.noche", e).apply();
                for (int i = 0; i < f.getChildCount(); i++) { f.getChildAt(i).setSelected(f.getChildAt(i) == m); f.getChildAt(i).invalidate(); }
                act.apariencia(e);   // se ve al momento, aunque no sea su hora; al cerrar vuelve el que toca
            } });
            f.addView(m, new LinearLayout.LayoutParams(0, px(126), 1));
        }
        v.addView(f);
        return v;
    }

    static String hora(int m) { int h = m / 60; return ((h + 11) % 12 + 1) + String.format(java.util.Locale.US, ":%02d ", m % 60) + (h < 12 ? "AM" : "PM"); }
    private int px(float v) { return Math.round(v * act.getResources().getDisplayMetrics().density); }
    private TextView texto(String s, int sp, int c) { TextView t = new TextView(act); t.setText(s); t.setTextSize(sp); t.setTextColor(c); t.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL)); return t; }

    /** Un cuadro con el fondo y las letras de ese estilo. */
    private final class Muestra extends View {
        private final int e;
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF r = new RectF();
        Muestra(int e) { super(act); this.e = e; setContentDescription(NOMBRE[e]); }
        @Override protected void onDraw(Canvas c) {
            float u = px(1), w = getWidth(), b = getHeight() - 32 * u;
            r.set(6 * u, 4 * u, w - 6 * u, b);
            p.setStyle(Paint.Style.FILL); p.setColor(0xFFFFFFFF);
            p.setShader(new LinearGradient(0, r.top, 0, b, Tono.fondo(e), null, Shader.TileMode.CLAMP)); c.drawRoundRect(r, 14 * u, 14 * u, p); p.setShader(null);
            p.setTypeface(Typeface.DEFAULT_BOLD); p.setTextAlign(Paint.Align.CENTER); p.setTextSize(34 * u); p.setColor(Tono.tinta(e));
            c.drawText("60", w / 2, (r.top + b) / 2 + 12 * u, p);
            p.setStyle(Paint.Style.STROKE); p.setStrokeWidth((isSelected() ? 4 : 1) * u); p.setColor(isSelected() ? AZUL : 0xFF4B545B); c.drawRoundRect(r, 14 * u, 14 * u, p);
            p.setStyle(Paint.Style.FILL); p.setTextSize(16 * u); p.setColor(isSelected() ? TXT : DIM); c.drawText(NOMBRE[e], w / 2, getHeight() - 9 * u, p);
        }
    }
}
