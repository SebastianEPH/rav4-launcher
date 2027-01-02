package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.view.MotionEvent;
import android.view.View;

/** Accesos de la columna izquierda (cámara 360, volumen, brillo, Bluetooth, Wi-Fi) y la barra para arrastrar que abren los dos primeros. */
final class Mando extends View {
    static final int VOLUMEN = 0, BRILLO = 1, BLUETOOTH = 2, WIFI = 3, CAMARA = 4, APPS = 5, CELULAR = 6, CAM = 7;
    private static final int TXT = 0xFFF2F5F7;

    interface Cambio { void poner(float valor, boolean fin); }

    private final Paint p = new Tono.Pincel();
    private final Path path = new Path();
    private final RectF r = new RectF();
    private final float u;
    private final int tipo;
    private final Cambio cambio;   // null = solo el ícono
    private float valor = 1;
    private boolean activo = true, tocando;

    Mando(Context c, int tipo, Cambio cambio) {
        super(c);
        this.tipo = tipo; this.cambio = cambio;
        u = getResources().getDisplayMetrics().density;
        setContentDescription(new String[]{"Volumen", "Brillo", "Bluetooth", "Wi-Fi", "Cámara 360", "Todas las apps", "Teléfono en la pantalla", "Cam"}[tipo]);
    }

    /** `v`: de 0 a 1; `on`: encendido o conectado. Mientras se arrastra manda el dedo. */
    void estado(float v, boolean on) { if (tocando || (v == valor && on == activo)) return; valor = v; activo = on; invalidate(); }

    @Override protected void onDraw(Canvas c) {
        float h = getHeight();
        if (cambio == null) { simbolo(c, getWidth() / 2f, h / 2, 1.5f * u, activo ? TXT : 0x66E2EAF0); return; }
        p.setStyle(Paint.Style.FILL);
        p.setColor(0xFF1A2228); r.set(0, 0, getWidth(), h); c.drawRoundRect(r, 24 * u, 24 * u, p);
        simbolo(c, 38 * u, h / 2, 1.3f * u, TXT);
        float a = ini(), b = fin();
        p.setStyle(Paint.Style.FILL);
        p.setColor(0x2EFFFFFF); r.set(a, h / 2 - 9 * u, b, h / 2 + 9 * u); c.drawRoundRect(r, 9 * u, 9 * u, p);
        p.setColor(TXT); r.right = Math.max(a + 18 * u, a + (b - a) * valor); c.drawRoundRect(r, 9 * u, 9 * u, p);
        c.drawCircle(r.right - 9 * u, h / 2, 15 * u, p);
        p.setTypeface(Typeface.DEFAULT_BOLD); p.setTextSize(18 * u); p.setTextAlign(Paint.Align.RIGHT);
        c.drawText(Math.round(valor * 100) + " %", getWidth() - 20 * u, h / 2 + 6.5f * u, p);
    }

    private float ini() { return 74 * u; }
    private float fin() { return getWidth() - 92 * u; }

    @Override public boolean onTouchEvent(MotionEvent e) {
        if (cambio == null) return super.onTouchEvent(e);
        int m = e.getActionMasked();
        boolean fin = m == MotionEvent.ACTION_UP || m == MotionEvent.ACTION_CANCEL;
        tocando = !fin;
        if (m != MotionEvent.ACTION_CANCEL) valor = Math.max(tipo == BRILLO ? 0.18f : 0, Math.min(1, (e.getX() - ini()) / (fin() - ini())));   // brillo: nunca menos de 18 %
        cambio.poner(valor, fin);
        invalidate();
        return true;
    }

    private static void cuadros(Canvas c, Paint p, RectF r) { for (int k = 0; k < 4; k++) { float a = k % 2 == 0 ? -8.5f : 1.5f, b = k < 2 ? -8.5f : 1.5f; r.set(a, b, a + 7, b + 7); c.drawRoundRect(r, 2.2f, 2.2f, p); } }
    /** El mismo ícono de las apps, para dibujarlo en otra parte. */
    static void apps(Canvas c, Paint p, RectF r, float x, float y, float e, int color) {
        c.save(); c.translate(x, y); c.scale(e, e);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.8f); p.setColor(color);
        cuadros(c, p, r);
        c.restore();
    }

    /** Íconos propios de trazo, en una cuadrícula de 24 centrada en (x, y). */
    private void simbolo(Canvas c, float x, float y, float e, int color) {
        c.save(); c.translate(x, y); c.scale(e, e);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.8f); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(color);
        path.reset();
        if (tipo == VOLUMEN) {
            path.moveTo(-9, -3); path.lineTo(-5, -3); path.lineTo(0, -7.5f); path.lineTo(0, 7.5f); path.lineTo(-5, 3); path.lineTo(-9, 3); path.close();
            if (valor > 0) { path.moveTo(3.5f, -3.5f); path.quadTo(6, 0, 3.5f, 3.5f); } else { path.moveTo(4, -3); path.lineTo(10, 3); path.moveTo(10, -3); path.lineTo(4, 3); }
            if (valor > 0.5f) { path.moveTo(6.5f, -6.5f); path.quadTo(11, 0, 6.5f, 6.5f); }
        } else if (tipo == BRILLO) {
            c.drawCircle(0, 0, 4, p);
            for (int k = 0; k < 8; k++) { c.drawLine(0, -7, 0, -9.5f, p); c.rotate(45); }
        } else if (tipo == BLUETOOTH) { path.moveTo(-5, -5); path.lineTo(5, 5); path.lineTo(0, 10); path.lineTo(0, -10); path.lineTo(5, -5); path.lineTo(-5, 5); }
        else if (tipo == CAMARA) {   // el carro visto desde arriba, con una vuelta alrededor
            r.set(-3.6f, -6.5f, 3.6f, 6.5f); c.drawRoundRect(r, 2.4f, 2.4f, p);
            c.drawLine(-2, -2.2f, 2, -2.2f, p);
            r.set(-10, -10, 10, 10); path.addArc(r, -50, 100); path.addArc(r, 130, 100);
        } else if (tipo == CELULAR) {   // la pantalla de la radio con el teléfono delante
            path.moveTo(0, 5.5f); path.lineTo(-7.5f, 5.5f); path.quadTo(-10, 5.5f, -10, 3); path.lineTo(-10, -6); path.quadTo(-10, -8.5f, -7.5f, -8.5f); path.lineTo(7.5f, -8.5f); path.quadTo(10, -8.5f, 10, -6); path.lineTo(10, -5);
            path.moveTo(-5, 9); path.lineTo(0, 9);
            r.set(3.5f, -1.5f, 10.5f, 10); c.drawRoundRect(r, 1.9f, 1.9f, p);
            c.drawPoint(7, 7.2f, p);
        } else if (tipo == CAM) {   // cámara de video, igual que res/drawable/cam.xml
            r.set(-10, -6.5f, 4, 6.5f); c.drawRoundRect(r, 2.6f, 2.6f, p);
            path.moveTo(4, -1.3f); path.lineTo(10.5f, -5); path.lineTo(10.5f, 5); path.lineTo(4, 1.3f);
            c.drawCircle(-3, 0, 2.3f, p);
        } else if (tipo == APPS) {   // cuatro cuadros redondeados
            cuadros(c, p, r);
        } else {
            for (int k = 1; k <= 3; k++) { float q = k * 4.6f; r.set(-q, 7 - q, q, 7 + q); path.addArc(r, 225, 90); }
            c.drawPoint(0, 7, p);
        }
        c.drawPath(path, p);
        c.restore();
    }
}
