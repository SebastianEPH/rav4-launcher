package pe.radio.rav4.lite;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Handler;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.Map;

/** Tema "Auto": el carro en 3D ({@link Carro3D}) con sus datos encima ({@link Tablero}) y un ícono OBD2 para elegir el adaptador. */
final class Auto extends LinearLayout {
    private static final int TXT = 0xFFFFFFFF, DIM = 0x99FFFFFF, VERDE = 0xFF30D158, AMBAR = 0xFFFFB020;
    private final Lite act;
    private final SharedPreferences prefs;
    private final Handler h = new Handler();
    private final float density;
    private final TextView estado, detalle;
    private final IconoObd icono;
    private final Clima clima;
    private final Carro3D carro3d;
    private final Tablero tablero;
    private final FrameLayout escena;
    private final View pista;   // el fondo del Cockpit
    private boolean activo;
    private volatile boolean viendo;
    private float bat = -1;
    private long medido, sinObd;

    /** `raiz`: la pantalla completa; el carro se dibuja al fondo de todo. */
    Auto(Lite a, SharedPreferences p, FrameLayout raiz, View pista) {
        super(a);
        act = a; prefs = p; this.pista = pista;
        density = getResources().getDisplayMetrics().density;
        setOrientation(VERTICAL);

        // estado de la conexión + botones
        LinearLayout top = new LinearLayout(a);
        top.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout ts = new LinearLayout(a);
        ts.setOrientation(VERTICAL);
        estado = txt("", 17, TXT, true);
        detalle = txt("", 12, DIM, false);
        detalle.setPadding(0, dp(4), 0, 0);
        ts.addView(estado);
        ts.addView(detalle);
        top.addView(ts, new LayoutParams(0, -2, 1f));
        if (act.extra != null) act.extra.montar(act, this, top);
        icono = new IconoObd(a);
        icono.setOnClickListener(new OnClickListener() { public void onClick(View v) { elegir(); } });
        LayoutParams il = new LayoutParams(dp(60), dp(48));
        il.leftMargin = dp(10);
        top.addView(icono, il);
        addView(top, new LayoutParams(-1, dp(56)));

        carro3d = new Carro3D(a);
        raiz.addView(carro3d, 0, new FrameLayout.LayoutParams(-1, -1));
        escena = new FrameLayout(a);
        tablero = new Tablero(a);
        tablero.carro = carro3d; tablero.pie = a.pie;
        escena.addView(tablero, new FrameLayout.LayoutParams(-1, -1));
        clima = new Clima(a);
        escena.addView(clima, new FrameLayout.LayoutParams(dp(546), dp(154), Gravity.BOTTOM | Gravity.RIGHT));
        addView(escena, new LayoutParams(-1, 0, 1f));

        acomodar();
    }

    /** Cambió una puerta: se dibuja ya, sin esperar el turno. Lo llama el hilo del adaptador. */
    void ya() { h.removeCallbacks(pinta); if (viendo) h.post(pinta); }

    /** El carro 3D tapa la carretera del Cockpit: solo se dibuja uno de los dos. */
    private void acomodar() {
        carro3d.setVisibility(activo ? VISIBLE : GONE);
        pista.setVisibility(activo ? GONE : VISIBLE);
    }

    /** Voltaje que da la radio: se usa mientras el adaptador no lo dé. */
    void respaldo(float voltios) { bat = voltios; }

    /** ¿Ese toque es para girar el carro? Entonces no cuenta como gesto de abrir las apps. */
    boolean enCarro(float x, float y) {
        if (!activo) return false;
        int[] o = new int[2];
        escena.getLocationInWindow(o);
        return x >= o[0] && y >= o[1];
    }

    Carro3D carro() { return carro3d; }

    /** Los datos entran cada uno desde su lado: los de la derecha desde la derecha y los de abajo desde abajo. */
    void entrar(int dentro) {
        tablero.entrar(dentro);
        desde(clima, 0, dp(170), dentro + 250);
        desde((View) estado.getParent(), 0, -dp(110), dentro);
    }
    void yaEntro() { tablero.yaEntro(); for (View v : new View[]{clima, (View) estado.getParent()}) { v.animate().cancel(); v.setTranslationX(0); v.setTranslationY(0); } }
    static void desde(View v, float x, float y, int dentro) {
        v.animate().cancel();
        v.setTranslationX(x); v.setTranslationY(y);
        v.animate().translationX(0).translationY(0).setStartDelay(dentro).setDuration(480).setInterpolator(new android.view.animation.DecelerateInterpolator(2)).start();
    }

    /** Con el cajón de apps encima no se dibuja el carro. */
    void tapar(boolean si) { carro3d.setTapado(si); }

    // ======================= encender / apagar =======================
    void encender() {
        activo = true;
        acomodar();
        ver(true);
    }

    /** Deja de dibujar; la conexión con el adaptador sigue, porque el Cockpit también la usa. */
    void apagar() { ver(false); activo = false; acomodar(); }

    /** Solo se redibuja mientras se ve. */
    void ver(boolean si) {
        viendo = si;
        h.removeCallbacks(pinta);
        if (si) { carro3d.despertar(); pinta.run(); } else carro3d.dormir();
    }

    /** Panel del sistema (volumen, brillo) o un diálogo encima: se congela el dibujo para no quitarle el procesador a la radio. */
    void quieto(boolean si) {
        if (!viendo) return;
        h.removeCallbacks(pinta);
        carro3d.setTapado(si);
        if (!si) pinta.run();
    }

    private final Runnable pinta = new Runnable() { public void run() { pintar(); h.postDelayed(this, 100); } };

    // ======================= pantalla =======================
    void pintar() {
        Obd o = act.obd;
        if (o == null) return;
        Map<String, Object> otro = act.extra == null ? null : act.extra.datos();   // null: se muestra lo que dice el carro
        boolean vivo = otro != null || o.fase == Obd.VIVO;
        int color = otro != null ? AMBAR : vivo ? VERDE : o.fase == Obd.BUSCANDO || o.colgado ? 0xFFFF6B60 : AMBAR;
        poner(estado, "●  " + (otro != null ? act.extra.titulo() : o.mensaje), color);
        icono.color(color);
        // el ícono solo estorba si ya hay adaptador: sale tras 8 s sin encontrarlo. Para cambiarlo está el botón del cajón de apps
        long ahora = SystemClock.elapsedRealtime();
        if (otro != null || o.fase != Obd.BUSCANDO && o.fase != Obd.CONECTANDO) sinObd = 0; else if (sinObd == 0) sinObd = ahora;
        icono.setVisibility(sinObd != 0 && ahora - sinObd > 8000 ? VISIBLE : INVISIBLE);
        long hace = o.ultima == 0 ? -1 : (SystemClock.elapsedRealtime() - o.ultima) / 1000;
        String d = o.nombre;
        if (vivo) d += " · " + o.porSegundo + " mensajes por segundo";
        else if (hace >= 0) d += " · última lectura hace " + (hace < 60 ? hace + " s" : hace / 60 + " min") + " (los datos de abajo son de ese momento)";
        if (o.reconexiones > 0) d += " · reconexiones: " + o.reconexiones;
        poner(detalle, otro != null ? act.extra.detalle() : d, DIM);
        Map<String, Object> v = otro != null ? otro : o.v;
        float vel = vivo && v.get("velocidad") instanceof Number ? ((Number) v.get("velocidad")).floatValue() : 0;
        carro3d.actualizar(v, vivo, vel, otro == null && o.fase == Obd.REPOSO);
        clima.poner(v, vivo);
        tablero.poner(v, vivo, vel, bat, carro3d.error.isEmpty() ? "" : "Esta radio no pudo dibujar el carro en 3D. Los datos siguen en vivo");
        long t = SystemClock.elapsedRealtime();
        if (t - medido > 60000) { if (medido > 0) o.anotar(carro3d.resumen()); medido = t; }   // al archivo, para revisar después cómo anduvo en la radio
    }

    private static void poner(TextView t, String s, int color) {
        if (!s.contentEquals(t.getText())) t.setText(s);
        if (t.getCurrentTextColor() != Tono.c(color)) Tono.letra(t, color);
    }

    TextView boton(String s, OnClickListener f) {
        TextView t = txt(s, 14, Gfx.ACC, true);
        t.setPadding(dp(16), dp(12), dp(16), dp(12));
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xD10E1016);
        g.setCornerRadius(dp(14));
        g.setStroke(dp(1), 0x6600E5FF);
        t.setBackground(g);
        t.setOnClickListener(f);
        LayoutParams l = new LayoutParams(-2, -2);
        l.leftMargin = dp(10);
        t.setLayoutParams(l);
        return t;
    }

    private TextView txt(String s, float sp, int color, boolean bold) {
        TextView t = new TextView(act);
        t.setText(s);
        t.setTextSize(sp);
        Tono.letra(t, color);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setIncludeFontPadding(false);
        return t;
    }

    private int dp(float x) { return Math.round(x * density); }

    // ======================= elegir y emparejar =======================
    /** No hay nada que elegir: la app sabe cuál es. Muestra cómo va y deja probar a mano lo mismo que la app intenta sola. */
    void elegir() {
        Obd o = act.obd;
        if (o == null) return;
        new pe.radio.orbita360.Cuadro(act, Tono::c).menu("Adaptador OBD2", o.mensaje,
                new pe.radio.orbita360.Cuadro.Fila(pe.radio.orbita360.Cuadro.OBD, "Conectar de nuevo", "Corta lo que esté haciendo y vuelve a llamarlo ya", () -> o.pedir(Rescate.NADA)),
                new pe.radio.orbita360.Cuadro.Fila(pe.radio.orbita360.Cuadro.OBD, "Reiniciar el Bluetooth", "Apaga y enciende el de la radio. Corta el teléfono unos segundos", () -> o.pedir(Rescate.BLUETOOTH)),
                new pe.radio.orbita360.Cuadro.Fila(pe.radio.orbita360.Cuadro.OBD, "Buscarlo y emparejarlo de nuevo", "Como la primera vez. Tarda hasta un minuto", () -> o.pedir(Rescate.BUSCAR)),
                new pe.radio.orbita360.Cuadro.Fila(pe.radio.orbita360.Cuadro.OBD, "Si nada funciona, desenchúfalo", "Espera 5 segundos y enchúfalo: la app se conecta sola", () -> o.pedir(Rescate.NADA)));
    }

    /** Conector OBD2 (16 pines). El color dice cómo va la conexión; al tocarlo se elige el adaptador. */
    private static final class IconoObd extends View {
        private final Paint p = new Tono.Pincel();
        private final Path path = new Path();
        private int color = AMBAR;

        IconoObd(Context c) { super(c); setContentDescription("Elegir adaptador OBD2"); }

        void color(int c) { if (c != color) { color = c; invalidate(); } }

        @Override protected void onDraw(Canvas c) {
            float u = getWidth() / 60f;   // dibujado en una cuadrícula de 60 × 48
            // cuerpo macizo con esquinas redondeadas y una oreja a cada lado
            p.setColor(color); p.setStyle(Paint.Style.FILL);
            c.drawRoundRect(1 * u, 11 * u, 59 * u, 20 * u, 3 * u, 3 * u, p);
            path.reset();
            path.moveTo(11 * u, 4 * u); path.lineTo(49 * u, 4 * u); path.lineTo(46 * u, 27 * u); path.lineTo(14 * u, 27 * u); path.close();
            p.setStyle(Paint.Style.FILL_AND_STROKE); p.setStrokeWidth(5 * u); p.setStrokeJoin(Paint.Join.ROUND);
            c.drawPath(path, p);
            // huecos: tornillos, dos filas de 8 pines y la guía del medio
            p.setStyle(Paint.Style.FILL); p.setColor(0xFF0D1317);
            c.drawCircle(4.6f * u, 15.5f * u, 1.7f * u, p); c.drawCircle(55.4f * u, 15.5f * u, 1.7f * u, p);
            for (int f = 0; f < 2; f++) for (int k = 0; k < 8; k++) {
                float x = (30 + (k - 3.5f) * (f == 0 ? 4.7f : 4.2f)) * u, y = (f == 0 ? 5 : 20.5f) * u;
                c.drawRect(x - 1.15f * u, y, x + 1.15f * u, y + 5 * u, p);
            }
            c.drawRoundRect(17 * u, 13.6f * u, 43 * u, 16.8f * u, 1.5f * u, 1.5f * u, p);
            p.setColor(color);
            p.setTextAlign(Paint.Align.CENTER); p.setTypeface(Typeface.DEFAULT_BOLD); p.setTextSize(12.5f * u);
            c.drawText("OBD2", 30 * u, 44 * u, p);
        }
    }
}
