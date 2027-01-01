package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.os.SystemClock;
import android.view.MotionEvent;
import android.view.View;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/** Los números y testigos que van encima del carro 3D. Transparente: lo que no es un dato deja ver y girar el carro. */
final class Tablero extends View {
    private static final int TXT = 0xFFF2F5F7, DIM = 0x9EE2EAF0, RAYA = 0x24FFFFFF, VERDE = 0xFF30D158, ROJO = 0xFFFF5A4D, AMBAR = 0xFFFFB020;
    private static final String[] PUERTAS = {"puerta_di", "Conductor", "puerta_dd", "Copiloto", "puerta_ti", "Trasera izquierda", "puerta_td", "Trasera derecha", "maletera", "Maletera"};
    static final String[] TESTIGOS = {"luz_posicion", "luz_baja", "luz_alta", "luz_niebla", "emergencia", "freno_mano", "cinturon", "seguros"};
    private final Paint p = new Tono.Pincel();
    private final Typeface medio = Typeface.create("sans-serif-medium", Typeface.NORMAL);
    private final Path path = new Path();
    private final RectF r = new RectF();
    private final float u;
    private Map<String, Object> v = new HashMap<String, Object>();
    private boolean vivo;
    private float vel, bat = -1, barra;
    private String aviso = "", antes = "";
    Carro3D carro;
    Pie pie;   // la misma fila de testigos, dentro de la cámara

    // ---- entrada ----
    private long entra = -1;
    /** `dentro`: milisegundos hasta que empieza a aparecer. Mientras tanto no se ve. */
    void entrar(int dentro) { entra = SystemClock.uptimeMillis() + dentro; invalidate(); }
    void yaEntro() { entra = -1; invalidate(); }
    /** Cuánto le falta al elemento `i` para llegar a su sitio: 1 = afuera, 0 = en su lugar. */
    private float falta(int i) {
        if (entra < 0) return 0;
        float k = Math.max(0, Math.min(1, (SystemClock.uptimeMillis() - entra - i * 60) / 480f));
        return (float) Math.pow(1 - k, 3);
    }

    private final int[] lugar = new int[2];
    private final RectF donde = new RectF();   // el logo en la pantalla
    private float seVe = 1, quiere = 1;
    private long cuadro, tapado;
    /** Milisegundos que el logo espera, ya sin el carro encima, para volver a salir. */
    private static final int VUELVE = 6000;
    private final Runnable vigila = new Runnable() { public void run() {
        postDelayed(this, 100);
        if (carro == null || donde.isEmpty() || !isShown()) return;
        long t = SystemClock.uptimeMillis();
        float m = 8 * u;
        if (gira() || carro.tapa(donde.left - m, donde.top, donde.right + m, donde.bottom + m)) tapado = t;
        float q = tapado != 0 && t - tapado < VUELVE ? 0 : 1;
        if (q != quiere) { quiere = q; invalidate(); }
    } };
    @Override protected void onDetachedFromWindow() { removeCallbacks(vigila); super.onDetachedFromWindow(); }
    /** El logo y las direccionales van más arriba que esta vista: que nadie los recorte. */
    @Override protected void onAttachedToWindow() {
        super.onAttachedToWindow();
        removeCallbacks(vigila); post(vigila);
        for (android.view.ViewParent q = getParent(); q instanceof android.view.ViewGroup; q = q.getParent()) { ((android.view.ViewGroup) q).setClipChildren(false); ((android.view.ViewGroup) q).setClipToPadding(false); }
    }
    private final Bitmap logo;   // solo la forma: el color se le pone al dibujar

    Tablero(Context c) { super(c); u = getResources().getDisplayMetrics().density; p.setFilterBitmap(true); logo = BitmapFactory.decodeResource(getResources(), R.drawable.logo).extractAlpha(); }

    void poner(Map<String, Object> v, boolean vivo, float vel, float bat, String aviso) {
        if (pie != null) pie.poner(v, vivo);
        this.v = v; this.vivo = vivo; this.vel = vel; this.bat = bat; this.aviso = aviso;
        String s = v.toString() + vivo + Math.round(vel) + bat + aviso + (gira() ? SystemClock.uptimeMillis() % 720 < 380 : "") + (sinCinturon() != 0 ? SystemClock.uptimeMillis() / 90 : "");
        if (!s.equals(antes)) { antes = s; invalidate(); }
    }

    private boolean si(String k) { return vivo && Boolean.TRUE.equals(v.get(k)); }
    private boolean gira() { return si("emergencia") || (vivo && ("Izquierda".equals(v.get("direccional")) || "Derecha".equals(v.get("direccional")))); }

    /** Quién va sin cinturón: 1 conductor, 2 copiloto, 3 los dos. El carro no avisa si hay alguien en el asiento del conductor: se supone que sí, con su puerta cerrada. */
    private int sinCinturon() {
        return (si("cinturon") && "ON".equals(v.get("llave")) && !si("puerta_di") ? 1 : 0) | (si("copiloto") && Boolean.FALSE.equals(v.get("cinturon_copiloto")) ? 2 : 0);
    }

    @Override public boolean onTouchEvent(MotionEvent e) { return carro != null && carro.tocar(e); }

    private float texto(Canvas c, String s, float x, float y, float t, int color, boolean fuerte, Paint.Align a) {
        p.setStyle(Paint.Style.FILL); p.setTextSize(t * u); p.setColor(color); p.setTypeface(fuerte ? medio : Typeface.DEFAULT); p.setTextAlign(a);
        c.drawText(s, x, y, p);
        return p.measureText(s);
    }

    private static String num(Object x, int d) { return x instanceof Number ? String.format(Locale.US, "%." + d + "f", ((Number) x).floatValue()) : "—"; }

    @Override protected void onDraw(Canvas c) {
        float w = getWidth(), h = getHeight();
        Paint.Align I = Paint.Align.LEFT, D = Paint.Align.RIGHT, M = Paint.Align.CENTER;

        if (entra >= 0) { if (SystemClock.uptimeMillis() > entra + 1400) entra = -1; else postInvalidateOnAnimation(); }
        // velocidad y palanca: desde la izquierda
        c.save(); c.translate(-falta(1) * 420 * u, 0);
        p.setLetterSpacing(-0.04f);
        boolean sabe0 = vivo && v.get("velocidad") != null;   // sin el dato del carro no se inventa un cero
        texto(c, sabe0 ? String.valueOf(Math.round(vel)) : "–", 10 * u, 112 * u, 132, TXT, true, I);
        p.setLetterSpacing(0);
        texto(c, "km/h", 18 * u, 140 * u, 19, DIM, false, I);
        String[] g = {"P", "R", "N", "D", "S"};
        if (Tono.claro()) { p.setColor(0xA0101418); r.set(10 * u, 158 * u, 228 * u, 212 * u); c.drawRoundRect(r, 14 * u, 14 * u, p); }   // base clara: el carro, oscuro, pasa por detrás
        for (int i = 0; i < 5; i++) {
            float x = (34 + i * 42) * u;
            boolean on = vivo && g[i].equals(v.get("marcha"));
            if (on) { p.setColor(TXT); r.set(x - 20 * u, 162 * u, x + 20 * u, 208 * u); c.drawRoundRect(r, 11 * u, 11 * u, p); }
            texto(c, g[i], x, 193 * u, 23, on ? 0xFF0B1014 : 0x60E2EAF0, true, M);
        }

        c.restore();

        // el logo que sale al encender la radio, del color de las letras: negro en los estilos claros, blanco en los oscuros
        // pegado al borde de la pantalla, a la altura de la hora (más abajo estorbaba): se sale hacia arriba de esta vista
        getLocationInWindow(lugar);
        float ly = 30 * u - lugar[1], lh = 230 * u * logo.getHeight() / logo.getWidth();
        r.set(w * 0.45f - 115 * u, ly, w * 0.45f + 115 * u, ly + lh);
        r.offset(0, -falta(0) * 90 * u);
        donde.set(r); donde.offset(lugar[0], lugar[1]);
        if (seVe != quiere) {
            long t = SystemClock.uptimeMillis();
            float paso = cuadro == 0 ? 0.016f : Math.min(0.1f, (t - cuadro) / 1000f);
            cuadro = t;
            seVe = quiere > seVe ? Math.min(1, seVe + paso / 0.7f) : Math.max(0, seVe - paso / 0.25f);   // se va rápido y vuelve con calma
            postInvalidateOnAnimation();
        } else cuadro = 0;
        if (seVe > 0) { p.setColor(TXT); p.setAlpha(Math.round(p.getAlpha() * seVe)); c.drawBitmap(logo, null, r, p); }

        // direccionales
        if (gira() && pe.radio.orbita360.Flechas.prenden()) for (int s = -1; s <= 1; s += 2)
            if (si("emergencia") || (s < 0 ? "Izquierda" : "Derecha").equals(v.get("direccional"))) flecha(c, w * 0.45f + s * 84 * u, ly + lh / 2, s);   // en el lugar del logo, que se aparta

        // datos
        float x0 = w - 244 * u, x1 = w - 6 * u, y = 46 * u;
        int apagado = vivo ? TXT : 0x66F2F5F7;
        c.save(); c.translate(falta(0) * 320 * u, 0);   // los datos: desde la derecha, uno tras otro
        float a = texto(c, vivo ? num(v.get("rpm"), 0) : "—", x0, y, 43, apagado, true, I);
        texto(c, "rpm", x0 + a + 7 * u, y, 16, DIM, false, I);
        float rpm = vivo && v.get("rpm") instanceof Number ? ((Number) v.get("rpm")).floatValue() : 0;
        p.setColor(RAYA); r.set(x0, y + 14 * u, x1, y + 22 * u); c.drawRoundRect(r, 4 * u, 4 * u, p);
        p.setColor(rpm > 5500 ? ROJO : TXT); r.right = x0 + (x1 - x0) * Math.min(1, rpm / 7000); if (rpm > 0) c.drawRoundRect(r, 4 * u, 4 * u, p);
        c.restore();
        y += 38 * u;
        Object co = v.get("combustible"), vo = v.get("voltaje"), km = v.get("km");
        float volt = vo instanceof Number ? ((Number) vo).floatValue() : bat;
        String[][] f = {{"Combustible", num(co, 0), "L"}, {"Batería", volt > 0 ? num(volt, 1) : "—", "V"},
                {"Kilometraje", km instanceof Number ? String.format(Locale.US, "%,d", ((Number) km).intValue()) : "—", "km"}};
        boolean[] mal = {co instanceof Number && ((Number) co).floatValue() < 8, volt > 0 && volt < 11.8f, false, false};
        for (int i = 0; i < f.length; i++) {
            c.save(); c.translate(falta(i + 1) * 320 * u, 0);
            p.setColor(RAYA); c.drawRect(x0, y, x1, y + 1, p);
            texto(c, f[i][0], x0, y + 32 * u, 17, DIM, false, I);
            float b = texto(c, f[i][2], x1, y + 32 * u, 16, mal[i] ? ROJO : DIM, false, D);
            texto(c, f[i][1], x1 - b - 6 * u, y + 32 * u, 25, mal[i] ? ROJO : apagado, true, D);
            c.restore();
            y += 49 * u;
        }

        // puertas abiertas, o qué falta para tener datos
        List<String> ab = new ArrayList<String>();
        for (int i = 0; i < PUERTAS.length; i += 2) if (si(PUERTAS[i])) ab.add(PUERTAS[i + 1]);
        float cx = w * 0.45f, by = h - 104 * u;
        if (!ab.isEmpty()) {
            String s = ab.toString();
            s = (ab.size() == 1 ? "Abierta: " : "Abiertas: ") + s.substring(1, s.length() - 1);
            p.setTextSize(20 * u); p.setTypeface(medio);
            float m = p.measureText(s) / 2 + 22 * u;
            boolean grave = vel > 5;
            p.setColor(grave ? 0xFFE5322A : AMBAR); r.set(cx - m, by - 24 * u, cx + m, by + 24 * u); c.drawRoundRect(r, 16 * u, 16 * u, p);
            texto(c, s, cx, by + 7 * u, 20, grave ? Tono.BLANCO : 0xFF1C1200, true, M);
        } else if (aviso.length() > 0) texto(c, aviso, cx, by + 7 * u, 18, DIM, false, M);

        panel(c);

        // testigos
        for (int i = 0; i < TESTIGOS.length; i++) {
            String k = TESTIGOS[i];
            int col = color(i, vivo ? v.get(k) : null, 0x61F2F5F7, 0x24F2F5F7);
            testigo(c, p, path, r, i, (28 + i * 49) * u, h - 29 * u + falta(i) * 110 * u, 1.35f * u, col);
        }
    }

    /** `x`: lo que dice el carro, o null si no se sabe. */
    static int color(int i, Object x, int apagado, int sinDato) { return !Boolean.TRUE.equals(x) ? (x != null ? apagado : sinDato) : i == 2 ? 0xFF3B9DFF : i >= 4 && i <= 6 ? ROJO : i == 7 ? TXT : VERDE; }

    private long cambio;
    private int sinAntes;
    private boolean alerta;

    /** El recuadro de abajo a la derecha: aparece solo si alguien va sin cinturón. */
    private void panel(Canvas c) {
        int sin = sinCinturon();
        long t = SystemClock.uptimeMillis();
        if (sin != 0) sinAntes = sin;
        if (alerta != (sin != 0)) { alerta = sin != 0; cambio = t; }
        float k = cambio == 0 ? 1 : Math.min(1, (t - cambio) / 320f), ancho = 238 * u, alto = 262 * u;
        if (k < 1) postInvalidateOnAnimation();
        float av = alerta ? k : 1 - k;
        if (sinAntes == 0 || av == 0) return;
        c.save();
        c.translate(getWidth() - 244 * u, 288 * u);
        c.saveLayerAlpha(0, 0, ancho, alto, Math.round(255 * av));
        p.setStyle(Paint.Style.FILL); p.setColor(0xCC0E1418);
        r.set(0, 0, ancho, alto); c.drawRoundRect(r, 22 * u, 22 * u, p);
        asientos(c, sinAntes, ancho);
        c.restore();
        c.restore();
    }

    /** Los cinco asientos vistos desde arriba, con el frente hacia arriba. */
    private void asientos(Canvas c, int sin, float ancho) {
        float late = 0.5f + 0.5f * (float) Math.sin(SystemClock.uptimeMillis() / 900.0 * 2 * Math.PI);
        texto(c, "Sin cinturón", ancho / 2, 32 * u, 19, ROJO, true, Paint.Align.CENTER);
        texto(c, sin == 3 ? "Conductor y copiloto" : sin == 1 ? "Conductor" : "Copiloto", ancho / 2, 53 * u, 14, DIM, false, Paint.Align.CENTER);
        asiento(c, 74, 74, 62, (sin & 1) != 0 ? 2 : 1, late);
        asiento(c, 164, 74, 62, (sin & 2) != 0 ? 2 : si("copiloto") ? 1 : 0, late);
        for (int i = 0; i < 3; i++) asiento(c, 53 + i * 66, 172, 54, 0, late);   // atrás el carro no tiene sensores: siempre apagados
    }

    /** `como`: 0 vacío o sin dato, 1 con cinturón, 2 sin cinturón (late en rojo y el cinturón se cruza una y otra vez). */
    private void asiento(Canvas c, float x, float y, float w, int como, float late) {
        c.save(); c.translate(x * u, y * u); float e = w / 58 * u; c.scale(e, e);
        if (como == 2) { p.setStyle(Paint.Style.FILL); p.setColor(Math.round(20 + 70 * late) << 24 | 0xFF5A4D); r.set(-35, -5, 35, 83); c.drawRoundRect(r, 17, 17, p); }
        p.setStyle(Paint.Style.FILL);
        p.setColor(como == 2 ? 0xFF4A2022 : como == 1 ? 0xFF3A464E : 0xFF1F282D);
        r.set(-24, 2, 24, 50); c.drawRoundRect(r, 11, 11, p);          // base
        r.set(-27, 46, 27, 66); c.drawRoundRect(r, 9, 9, p);           // respaldo
        r.set(-13, 67, 13, 77); c.drawRoundRect(r, 5, 5, p);           // cabecera
        if (como > 0) {
            int piel = como == 2 ? 0xFFFFD9D5 : 0xFFE6EDF1;
            p.setColor(piel); r.set(-20, 34, 20, 56); c.drawRoundRect(r, 11, 11, p);   // hombros
            p.setColor(como == 2 ? 0xFF4A2022 : 0xFF3A464E); c.drawCircle(0, 44, 12.5f, p);
            p.setColor(piel); c.drawCircle(0, 44, 10, p);
            p.setStyle(Paint.Style.STROKE); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeWidth(4.5f);
            float k = como == 1 ? 1 : Math.min(1, SystemClock.uptimeMillis() % 1800 / 1100f);
            k = k * k * (3 - 2 * k);
            p.setColor(como == 1 ? VERDE : ROJO);
            c.drawLine(-19, 34, -19 + 36 * k, 34 - 24 * k, p);
            if (como == 2) { p.setStyle(Paint.Style.FILL); c.drawCircle(17, 10, 4 + 1.5f * late, p); }
        }
        c.restore();
    }

    private void flecha(Canvas c, float x, float y, int s) {
        p.setStyle(Paint.Style.FILL); p.setColor(VERDE);
        float e = 1.45f * u;
        path.reset();
        path.moveTo(x + s * 26 * e, y); path.lineTo(x, y - 20 * e); path.lineTo(x, y - 9 * e); path.lineTo(x - s * 24 * e, y - 9 * e); path.lineTo(x - s * 24 * e, y + 9 * e); path.lineTo(x, y + 9 * e); path.lineTo(x, y + 20 * e); path.close();
        c.drawPath(path, p);
    }

    /** Íconos propios de trazo, en una cuadrícula de 24 centrada en (x, y). */
    static void testigo(Canvas c, Paint p, Path path, RectF r, int i, float x, float y, float e, int color) {
        c.save(); c.translate(x, y); c.scale(e, e); c.translate(-12, -12);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.8f); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(color);
        path.reset();
        switch (i) {
            case 0:
                c.drawCircle(12, 12, 3.5f, p);
                for (int k = 0; k < 8; k++) { double q = k * Math.PI / 4; c.drawLine(12 + 6.5f * (float) Math.cos(q), 12 + 6.5f * (float) Math.sin(q), 12 + 9 * (float) Math.cos(q), 12 + 9 * (float) Math.sin(q), p); }
                break;
            case 1: case 2: case 3:
                path.moveTo(11, 5); path.cubicTo(6.5f, 5, 4, 8.2f, 4, 12); path.cubicTo(4, 15.8f, 6.5f, 19, 11, 19); path.close();
                float b = i == 1 ? 2 : 0;
                for (int k = 0; k < 3; k++) { path.moveTo(14, 8 + k * 4); path.lineTo(20.5f, 8 + k * 4 + b); }
                if (i == 3) { path.moveTo(17.5f, 5.5f); path.cubicTo(16, 8, 19, 10, 17.5f, 12); path.cubicTo(16, 14, 19, 16, 17.5f, 18.5f); }
                break;
            case 4: path.moveTo(12, 3.5f); path.lineTo(21, 19.5f); path.lineTo(3, 19.5f); path.close(); path.moveTo(12, 9); path.lineTo(16, 16); path.lineTo(8, 16); path.close(); break;
            case 5:
                c.drawCircle(12, 12, 6.5f, p);
                path.moveTo(10.5f, 15.5f); path.lineTo(10.5f, 8.5f); path.lineTo(12.7f, 8.5f); path.cubicTo(15.3f, 8.5f, 15.3f, 12.5f, 12.7f, 12.5f); path.lineTo(10.5f, 12.5f);
                path.moveTo(3.5f, 7.5f); path.quadTo(1, 12, 3.5f, 16.5f); path.moveTo(20.5f, 7.5f); path.quadTo(23, 12, 20.5f, 16.5f);
                break;
            case 6: c.drawCircle(12, 4.5f, 2, p); path.moveTo(7.5f, 21); path.lineTo(7.5f, 14); path.cubicTo(7.5f, 8, 16.5f, 8, 16.5f, 14); path.lineTo(16.5f, 21); path.moveTo(8.5f, 9.5f); path.lineTo(16.5f, 19.5f); break;
            default: r.set(5, 11, 19, 21); c.drawRoundRect(r, 2.5f, 2.5f, p); path.moveTo(8, 11); path.lineTo(8, 8); path.cubicTo(8, 2.7f, 16, 2.7f, 16, 8); path.lineTo(16, 11);
        }
        c.drawPath(path, p);
        c.restore();
    }
}
