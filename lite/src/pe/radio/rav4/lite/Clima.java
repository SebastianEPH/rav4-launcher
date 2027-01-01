package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Typeface;
import android.view.View;

import java.util.Map;

/** Franja de abajo a la derecha con el aire acondicionado. Solo muestra lo que el carro manda: un dato que no llegó queda con raya o no aparece. */
final class Clima extends View {
    private static final int TXT = 0xFFF2F5F7, DIM = 0x8AE2EAF0, FRIO = 0xFF64D2FF, AMBAR = 0xFFFFB020;
    private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path = new Path();
    private final Typeface medio = Typeface.create("sans-serif-medium", Typeface.NORMAL);
    private final float u;
    private final String[] dato = new String[4];   // null = no se muestra
    private final int[] color = new int[4];
    private String antes = "";

    Clima(Context c) { super(c); u = getResources().getDisplayMetrics().density; }

    void poner(Map<String, Object> v, boolean vivo) {
        Object ac = v.get("ac"), vent = v.get("ventilador"), tras = v.get("desemp_tras"), niv = v.get("vent_nivel");
        boolean sopla = Boolean.TRUE.equals(vent), frio = Boolean.TRUE.equals(v.get("compresor")), del = Boolean.TRUE.equals(v.get("desempanador")), atras = Boolean.TRUE.equals(tras);
        boolean rec = Boolean.TRUE.equals(v.get("recirculacion")), afuera = Boolean.TRUE.equals(v.get("aire_afuera"));
        int n = niv instanceof Integer ? (Integer) niv : 0;
        celda(0, !vivo || ac == null ? "—" : frio ? "Enfriando" : Boolean.TRUE.equals(ac) ? "Encendido" : "Apagado", vivo && (frio || Boolean.TRUE.equals(ac)), FRIO);
        celda(1, !vivo || vent == null ? "—" : !sopla ? "Apagado" : n > 0 ? "Nivel " + n : "Encendido", vivo && sopla, FRIO);
        celda(2, !vivo || tras == null && !del ? "—" : del && atras ? "Los dos" : del ? "Delantero" : atras ? "Trasero" : "Apagado", vivo && (del || atras), AMBAR);
        celda(3, vivo && (rec || afuera) ? rec ? "Recirculando" : "De afuera" : null, rec, FRIO);
        String s = java.util.Arrays.toString(dato) + java.util.Arrays.toString(color);
        if (!s.equals(antes)) { antes = s; invalidate(); }
    }

    private void celda(int i, String s, boolean on, int c) { dato[i] = s; color[i] = on ? c : DIM; }

    @Override protected void onDraw(Canvas c) {
        String[] nombre = {"A/C", "Ventilador", "Desempañador", "Aire"};
        int n = dato[3] == null ? 3 : 4;
        float paso = 168 * u, x = getWidth() - n * paso, y = getHeight() / 2f;
        for (int i = 0; i < n; i++, x += paso) {
            if (dato[i] == null) continue;
            icono(c, i, x + 18 * u, y, color[i]);
            p.setStyle(Paint.Style.FILL); p.setTextAlign(Paint.Align.LEFT);
            p.setTypeface(Typeface.DEFAULT); p.setTextSize(13 * u); p.setColor(DIM);
            c.drawText(nombre[i], x + 42 * u, y - 5 * u, p);
            p.setTypeface(medio); p.setTextSize(18 * u); p.setColor(color[i] == DIM ? 0xB3F2F5F7 : TXT);
            c.drawText(dato[i], x + 42 * u, y + 15 * u, p);
        }
    }

    /** Íconos propios de trazo, en una cuadrícula de 24. */
    private void icono(Canvas c, int i, float x, float y, int col) {
        c.save(); c.translate(x, y); c.scale(1.35f * u, 1.35f * u);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.7f); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(col);
        path.reset();
        if (i == 0) for (int k = 0; k < 6; k++) { c.drawLine(0, 0, 0, -10, p); c.drawLine(0, -6.5f, -2.6f, -9, p); c.drawLine(0, -6.5f, 2.6f, -9, p); c.rotate(60); }
        else if (i == 1) {
            c.drawCircle(0, 0, 1.8f, p);
            path.moveTo(0, -2); path.cubicTo(-5, -5, -3, -10.5f, 2, -10); path.cubicTo(5, -9.5f, 4.5f, -5, 1.6f, -1.4f);
            for (int k = 0; k < 3; k++) { c.drawPath(path, p); c.rotate(120); }
        } else if (i == 2) {
            path.moveTo(-10, -4); path.lineTo(-8, -9); path.lineTo(8, -9); path.lineTo(10, -4);
            for (int k = -1; k <= 1; k++) { float a = k * 6; path.moveTo(a, 10); path.cubicTo(a - 4, 6, a + 4, 3, a, -3); }
            c.drawPath(path, p);
        } else {
            path.moveTo(8, -4); path.cubicTo(4, -11, -8, -9, -9, 0); path.moveTo(8, -9.5f); path.lineTo(8, -4); path.lineTo(2.5f, -4);
            path.moveTo(-8, 4); path.cubicTo(-4, 11, 8, 9, 9, 0); path.moveTo(-8, 9.5f); path.lineTo(-8, 4); path.lineTo(-2.5f, 4);
            c.drawPath(path, p);
        }
        c.restore();
    }
}
