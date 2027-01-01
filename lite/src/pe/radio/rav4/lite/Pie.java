package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.view.MotionEvent;
import android.view.View;

import java.util.Map;

/**
 * La fila de abajo a la izquierda del inicio, también dentro de la cámara 360 (pedido del dueño): el ícono de los cuatro cuadros y los testigos, en el mismo lugar. Aquí el ícono no abre las apps: abre la barra de vistas.
 * Va sobre una imagen, así que lleva el mismo recuadro oscuro que la palanca y no cambia con los estilos de color.
 */
final class Pie extends View {
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path = new Path();
    private final RectF r = new RectF();
    private final float u;
    private final int[] color = new int[Tablero.TESTIGOS.length];
    private boolean apretado;

    Pie(Context c) { super(c); u = getResources().getDisplayMetrics().density; setContentDescription("Vistas de la cámara"); }

    int ancho() { return Math.round((116 + 49 * (Tablero.TESTIGOS.length - 1) + 28) * u); }
    int alto() { return Math.round(56 * u); }

    void poner(Map<String, Object> v, boolean vivo) {
        boolean cambia = false;
        for (int i = 0; i < color.length; i++) { int q = Tablero.color(i, vivo ? v.get(Tablero.TESTIGOS[i]) : null, 0x99F2F5F7, 0x47F2F5F7); cambia |= q != color[i]; color[i] = q; }
        if (cambia) invalidate();
    }

    @Override protected void onDraw(Canvas c) {
        float m = getHeight() / 2f;
        p.setStyle(Paint.Style.FILL); p.setColor(0xB3101418); c.drawRoundRect(0, 0, getWidth(), getHeight(), 16 * u, 16 * u, p);
        if (apretado) { p.setColor(0x33FFFFFF); c.drawRoundRect(6 * u, 6 * u, 70 * u, getHeight() - 6 * u, 11 * u, 11 * u, p); }
        Mando.apps(c, p, r, 38 * u, m, 1.5f * u, 0xFFF2F5F7);
        for (int i = 0; i < color.length; i++) Tablero.testigo(c, p, path, r, i, (116 + i * 49) * u, m, 1.35f * u, color[i]);
    }

    /** Solo el ícono se toca; lo demás deja pasar el dedo a la imagen. */
    @Override public boolean onTouchEvent(MotionEvent e) {
        int a = e.getActionMasked();
        if (a == MotionEvent.ACTION_DOWN && e.getX() > 88 * u) return false;
        apretado = a == MotionEvent.ACTION_DOWN || a == MotionEvent.ACTION_MOVE && apretado;
        invalidate();
        if (a == MotionEvent.ACTION_UP && e.getX() >= 0 && e.getX() <= 100 * u && e.getY() > -20 * u && e.getY() < getHeight() + 20 * u) performClick();
        return true;
    }
    @Override public boolean performClick() { return super.performClick(); }
}
