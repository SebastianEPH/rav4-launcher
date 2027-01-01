package pe.radio.rav4.lite;

import android.content.Context;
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
    private static final String[] TESTIGOS = {"luz_posicion", "luz_baja", "luz_alta", "luz_niebla", "emergencia", "freno_mano", "cinturon", "seguros"};
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Typeface medio = Typeface.create("sans-serif-medium", Typeface.NORMAL);
    private final Path path = new Path();
    private final RectF r = new RectF();
    private final float u;
    private Map<String, Object> v = new HashMap<String, Object>();
    private boolean vivo;
    private float vel, bat = -1, barra;
    private String aviso = "", antes = "";
    Carro3D carro;

    Tablero(Context c) { super(c); u = getResources().getDisplayMetrics().density; }

    void poner(Map<String, Object> v, boolean vivo, float vel, float bat, String aviso) {
        this.v = v; this.vivo = vivo; this.vel = vel; this.bat = bat; this.aviso = aviso;
        String s = v.toString() + vivo + Math.round(vel) + bat + aviso + (gira() ? SystemClock.uptimeMillis() % 720 < 380 : "");
        if (!s.equals(antes)) { antes = s; invalidate(); }
    }

    private boolean si(String k) { return vivo && Boolean.TRUE.equals(v.get(k)); }
    private boolean gira() { return si("emergencia") || (vivo && ("Izquierda".equals(v.get("direccional")) || "Derecha".equals(v.get("direccional")))); }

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

        // velocidad y palanca
        p.setLetterSpacing(-0.04f);
        boolean sabe0 = vivo && v.get("velocidad") != null;   // sin el dato del carro no se inventa un cero
        texto(c, sabe0 ? String.valueOf(Math.round(vel)) : "–", 10 * u, 112 * u, 132, TXT, true, I);
        p.setLetterSpacing(0);
        texto(c, "km/h", 18 * u, 140 * u, 19, DIM, false, I);
        String[] g = {"P", "R", "N", "D", "S"};
        for (int i = 0; i < 5; i++) {
            float x = (34 + i * 42) * u;
            boolean on = vivo && g[i].equals(v.get("marcha"));
            if (on) { p.setColor(TXT); r.set(x - 20 * u, 162 * u, x + 20 * u, 208 * u); c.drawRoundRect(r, 11 * u, 11 * u, p); }
            texto(c, g[i], x, 193 * u, 23, on ? 0xFF0B1014 : 0x60E2EAF0, true, M);
        }

        // direccionales
        if (gira() && SystemClock.uptimeMillis() % 720 < 380) for (int s = -1; s <= 1; s += 2)
            if (si("emergencia") || (s < 0 ? "Izquierda" : "Derecha").equals(v.get("direccional"))) flecha(c, w * 0.45f + s * 92 * u, 38 * u, s);

        // datos
        float x0 = w - 244 * u, x1 = w - 6 * u, y = 46 * u;
        int apagado = vivo ? TXT : 0x66F2F5F7;
        float a = texto(c, vivo ? num(v.get("rpm"), 0) : "—", x0, y, 43, apagado, true, I);
        texto(c, "rpm", x0 + a + 7 * u, y, 16, DIM, false, I);
        float rpm = vivo && v.get("rpm") instanceof Number ? ((Number) v.get("rpm")).floatValue() : 0;
        p.setColor(RAYA); r.set(x0, y + 14 * u, x1, y + 22 * u); c.drawRoundRect(r, 4 * u, 4 * u, p);
        p.setColor(rpm > 5500 ? ROJO : TXT); r.right = x0 + (x1 - x0) * Math.min(1, rpm / 7000); if (rpm > 0) c.drawRoundRect(r, 4 * u, 4 * u, p);
        y += 38 * u;
        Object te = v.get("temp_motor"), co = v.get("combustible"), vo = v.get("voltaje"), km = v.get("km");
        float volt = vo instanceof Number ? ((Number) vo).floatValue() : bat;
        String[][] f = {{"Motor", num(te, 0), "°C"}, {"Combustible", num(co, 0), "L"}, {"Batería", volt > 0 ? num(volt, 1) : "—", "V"}, {"Afuera", num(v.get("exterior"), 0), "°C"},
                {"Kilometraje", km instanceof Number ? String.format(Locale.US, "%,d", ((Number) km).intValue()) : "—", "km"}};
        boolean[] mal = {te instanceof Number && ((Number) te).floatValue() > 105, co instanceof Number && ((Number) co).floatValue() < 8, volt > 0 && volt < 11.8f, false, false};
        for (int i = 0; i < f.length; i++) {
            p.setColor(RAYA); c.drawRect(x0, y, x1, y + 1, p);
            texto(c, f[i][0], x0, y + 32 * u, 17, DIM, false, I);
            float b = texto(c, f[i][2], x1, y + 32 * u, 16, mal[i] ? ROJO : DIM, false, D);
            texto(c, f[i][1], x1 - b - 6 * u, y + 32 * u, 25, mal[i] ? ROJO : apagado, true, D);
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
            texto(c, s, cx, by + 7 * u, 20, grave ? 0xFFFFFFFF : 0xFF1C1200, true, M);
        } else if (aviso.length() > 0) texto(c, aviso, cx, by + 7 * u, 18, DIM, false, M);

        // testigos
        for (int i = 0; i < TESTIGOS.length; i++) {
            String k = TESTIGOS[i];
            boolean on = si(k), sabe = vivo && v.get(k) != null;
            int col = !on ? (sabe ? 0x61F2F5F7 : 0x24F2F5F7) : i == 2 ? 0xFF3B9DFF : i >= 4 && i <= 6 ? ROJO : i == 7 ? TXT : VERDE;
            testigo(c, i, (28 + i * 49) * u, h - 29 * u, 1.35f * u, col);
        }
    }

    private void flecha(Canvas c, float x, float y, int s) {
        p.setStyle(Paint.Style.FILL); p.setColor(VERDE);
        path.reset();
        path.moveTo(x + s * 26 * u, y); path.lineTo(x, y - 22 * u); path.lineTo(x, y - 9 * u); path.lineTo(x - s * 24 * u, y - 9 * u); path.lineTo(x - s * 24 * u, y + 9 * u); path.lineTo(x, y + 9 * u); path.lineTo(x, y + 22 * u); path.close();
        c.drawPath(path, p);
    }

    /** Íconos propios de trazo, en una cuadrícula de 24 centrada en (x, y). */
    private void testigo(Canvas c, int i, float x, float y, float e, int color) {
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
