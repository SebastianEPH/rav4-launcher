package pe.radio.rav4.lite;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.os.SystemClock;
import android.view.MotionEvent;
import android.view.View;

import java.util.Map;

/**
 * La fila de abajo a la izquierda: el ícono de los cuatro cuadros y los testigos. Es UNA SOLA para el inicio y la cámara 360, encima de las dos (pedido del dueño): al pasar de una a otra no se mueve ni
 * desaparece. Solo cambian los colores y aparece detrás el recuadro oscuro, para que se lea sobre la imagen. En el inicio el ícono abre las apps; en la cámara, la barra de vistas.
 */
final class Pie extends View {
    private static final int N = Tablero.TESTIGOS.length, BLANCO = 0xFFF2F5F7;
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path = new Path();
    private final RectF r = new RectF();
    private final float u;
    private final Object[] dice = new Object[N];   // lo que dice el carro de cada testigo; null = no se sabe
    private boolean apretado;
    private float camara;   // 0 = inicio, 1 = cámara
    private ValueAnimator pasa;
    private long entra = -1;

    Pie(Context c) { super(c); u = getResources().getDisplayMetrics().density; setContentDescription("Todas las apps"); setAlpha(0); }   // aparece con la entrada

    /** Con el margen incluido: así el ícono se puede tocar hasta el borde de la pantalla. */
    int ancho() { return Math.round((132 + 49 * (N - 1) + 28) * u); }
    int alto() { return Math.round(88 * u); }

    void poner(Map<String, Object> v, boolean vivo) {
        boolean cambia = false;
        for (int i = 0; i < N; i++) { Object x = vivo ? v.get(Tablero.TESTIGOS[i]) : null; cambia |= x == null ? dice[i] != null : !x.equals(dice[i]); dice[i] = x; }
        if (cambia) invalidate();
    }

    void enCamara(boolean si, boolean animado) {
        setContentDescription(si ? "Vistas de la cámara" : "Todas las apps");
        if (pasa != null) pasa.cancel();
        float a = si ? 1 : 0;
        if (!animado) { camara = a; invalidate(); return; }
        pasa = ValueAnimator.ofFloat(camara, a).setDuration(300);
        pasa.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() { public void onAnimationUpdate(ValueAnimator x) { camara = (Float) x.getAnimatedValue(); invalidate(); } });
        pasa.start();
    }

    // ---- entrada al encender ----
    /** `dentro`: milisegundos hasta que empieza a llegar. */
    void entrar(int dentro) { setAlpha(1); entra = SystemClock.uptimeMillis() + dentro; invalidate(); }
    void yaEntro() { setAlpha(1); entra = -1; invalidate(); }
    private float falta(int i) {
        if (entra < 0) return 0;
        float k = Math.max(0, Math.min(1, (SystemClock.uptimeMillis() - entra - i * 60) / 480f));
        return (float) Math.pow(1 - k, 3);
    }

    /** De los colores del estilo elegido a los de la cámara, que son siempre claros. */
    private int mezcla(int inicio, int camaraC) {
        int a = Tono.c(inicio), m = 0;
        for (int s = 0; s <= 24; s += 8) m |= Math.round((a >>> s & 255) + ((camaraC >>> s & 255) - (a >>> s & 255)) * camara) << s;
        return m;
    }

    @Override protected void onDraw(Canvas c) {
        float m = getHeight() / 2f;
        p.setStyle(Paint.Style.FILL);
        if (camara > 0) { p.setColor(Math.round(0xB3 * camara) << 24 | 0x101418); c.drawRoundRect(16 * u, m - 28 * u, getWidth(), m + 28 * u, 16 * u, 16 * u, p); }
        if (apretado) { p.setColor(mezcla(0x33FFFFFF, 0x33FFFFFF)); c.drawRoundRect(22 * u, m - 22 * u, 86 * u, m + 22 * u, 11 * u, 11 * u, p); }
        Mando.apps(c, p, r, (54 - falta(5) * 110) * u, m, 1.5f * u, mezcla(BLANCO, BLANCO));
        for (int i = 0; i < N; i++) Tablero.testigo(c, p, path, r, i, (132 + i * 49) * u, m + falta(i) * 110 * u, 1.35f * u, mezcla(Tablero.color(i, dice[i], 0x61F2F5F7, 0x24F2F5F7), Tablero.color(i, dice[i], 0x99F2F5F7, 0x47F2F5F7)));
        if (entra >= 0) { if (SystemClock.uptimeMillis() > entra + 1400) entra = -1; postInvalidateOnAnimation(); }
    }

    /** Solo el ícono se toca; lo demás deja pasar el dedo a lo de abajo. */
    @Override public boolean onTouchEvent(MotionEvent e) {
        int a = e.getActionMasked();
        if (a == MotionEvent.ACTION_DOWN && e.getX() > 104 * u) return false;
        apretado = a == MotionEvent.ACTION_DOWN || a == MotionEvent.ACTION_MOVE && apretado;
        invalidate();
        if (a == MotionEvent.ACTION_UP && e.getX() <= 116 * u && e.getY() > -20 * u) performClick();
        return true;
    }
    @Override public boolean performClick() { return super.performClick(); }
}
