package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Typeface;
import android.view.View;

import java.util.Map;

/** Abajo a la derecha: la temperatura del motor y, debajo, el aire acondicionado. Solo muestra lo que el carro manda: un dato que no llegó queda con raya o no aparece. */
final class Clima extends View {
    private static final int TXT = 0xFFF2F5F7, DIM = 0x8AE2EAF0, FRIO = 0xFF64D2FF;
    /** Refrigerante: los extremos de la línea. Lo usual es 80 a 100 °C, que queda al centro. */
    private static final int MIN = 50, MAX = 126;
    private int motor = SIN;
    private static final int SIN = -999;
    private static final float GRANDE = 1.1f;
    private final Paint p = new Tono.Pincel();
    private final Path path = new Path();
    private final Typeface medio = Typeface.create("sans-serif-medium", Typeface.NORMAL);
    private final float u;
    private final String[] dato = new String[4];   // null = no se muestra
    private final int[] color = new int[4];
    private String antes = "";

    Clima(Context c) { super(c); u = getResources().getDisplayMetrics().density; }

    void poner(Map<String, Object> v, boolean vivo) {
        Object ac = v.get("ac"), vent = v.get("ventilador"), cab = v.get("cabina"), niv = v.get("vent_nivel");
        boolean sopla = Boolean.TRUE.equals(vent), frio = Boolean.TRUE.equals(v.get("compresor"));
        boolean rec = Boolean.TRUE.equals(v.get("recirculacion")), afuera = Boolean.TRUE.equals(v.get("aire_afuera"));
        int n = niv instanceof Integer ? (Integer) niv : 0;
        celda(0, !vivo || ac == null ? "—" : frio ? "Enfriando" : Boolean.TRUE.equals(ac) ? "Encendido" : "Apagado", vivo && (frio || Boolean.TRUE.equals(ac)), FRIO);
        celda(1, !vivo || vent == null ? "—" : !sopla ? "Apagado" : n > 0 ? "Nivel " + n : "Encendido", vivo && sopla, FRIO);
        celda(2, vivo && cab instanceof Number ? Math.round(((Number) cab).floatValue()) + " °C" : null, false, DIM);
        celda(3, vivo && (rec || afuera) ? rec ? "Recirculando" : "De afuera" : null, rec, FRIO);
        Object tm = v.get("temp_motor");
        motor = vivo && tm instanceof Number ? Math.round(((Number) tm).floatValue()) : SIN;
        String s = motor + java.util.Arrays.toString(dato) + java.util.Arrays.toString(color);
        if (!s.equals(antes)) { antes = s; invalidate(); }
    }

    private void celda(int i, String s, boolean on, int c) { dato[i] = s; color[i] = on ? c : DIM; }

    @Override protected void onDraw(Canvas c) {
        String[] nombre = {"A/C", "Ventilador", "Cabina", "Aire"};
        int n = 0;
        for (String s : dato) if (s != null) n++;
        float paso = 122 * u, x = getWidth() - n * paso, y = getHeight() - 29 * u;
        float d = getWidth() - 6 * u;   // alineado con la lista de la derecha
        c.save(); c.scale(GRANDE, GRANDE, d, y);   // crece hacia arriba y a la izquierda: el borde y la línea de los testigos no se mueven
        c.save(); c.scale(1.25f, 1.25f, d, getHeight() - 78 * u); motor(c, d - 100 * u, d); c.restore();
        for (int i = 0; i < dato.length; i++) {
            if (dato[i] == null) continue;
            icono(c, i, x + 12 * u, y, color[i]);
            p.setStyle(Paint.Style.FILL); p.setTextAlign(Paint.Align.LEFT);
            p.setTypeface(Typeface.DEFAULT); p.setTextSize(11 * u); p.setColor(DIM);
            c.drawText(nombre[i], x + 29 * u, y - 4 * u, p);
            p.setTypeface(medio); p.setTextSize(14 * u); p.setColor(color[i] == DIM ? 0xB3F2F5F7 : TXT);
            c.drawText(dato[i], x + 29 * u, y + 12 * u, p);
            x += paso;
        }
        c.restore();
    }

    /** Igual que el del tablero de la RAV4: C y H arriba en las puntas, el símbolo al medio, una base con los extremos levantados y un bloque que se mueve encima. */
    private void motor(Canvas c, float a, float b) {
        boolean hay = motor != SIN;
        float y = getHeight() - 78 * u, t = y - 20 * u;   // la base y el centro de las letras
        c.save(); c.translate((a + b) / 2, t); c.scale(0.68f * u, 0.68f * u);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.9f); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(DIM);
        path.reset();
        path.moveTo(0, -10); path.lineTo(0, 2); path.moveTo(0, -9); path.lineTo(4, -9); path.moveTo(0, -5); path.lineTo(4, -5);
        path.moveTo(-10, 4); path.quadTo(-7.5f, 1.5f, -5, 4); path.moveTo(5, 4); path.quadTo(7.5f, 1.5f, 10, 4);
        path.moveTo(-10, 9.5f); path.quadTo(-7.5f, 7, -5, 9.5f); path.quadTo(-2.5f, 12, 0, 9.5f); path.quadTo(2.5f, 7, 5, 9.5f); path.quadTo(7.5f, 12, 10, 9.5f);
        c.drawPath(path, p);
        p.setStyle(Paint.Style.FILL); c.drawCircle(0, 3.5f, 2.6f, p);
        c.restore();
        p.setTypeface(medio); p.setTextSize(12 * u); p.setColor(DIM); p.setTextAlign(Paint.Align.LEFT);
        c.drawText("C", a, t + 4 * u, p);
        p.setColor(DIM); p.setTextAlign(Paint.Align.RIGHT);
        c.drawText("H", b, t + 4 * u, p);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.5f * u); p.setStrokeCap(Paint.Cap.BUTT); p.setStrokeJoin(Paint.Join.MITER); p.setColor(DIM);
        path.reset(); path.moveTo(a, y - 9 * u); path.lineTo(a, y); path.lineTo(b, y); path.lineTo(b, y - 9 * u);
        c.drawPath(path, p);
        p.setStyle(Paint.Style.FILL);
        if (!hay) return;
        float m = 5 * u, x = a + m + (b - a - 2 * m) * (Math.max(MIN, Math.min(MAX, motor)) - MIN) / (MAX - MIN);
        p.setColor(TXT); c.drawRect(x - 2.5f * u, y - 8 * u, x + 2.5f * u, y - 1.5f * u, p);
    }

    /** Íconos propios de trazo, en una cuadrícula de 24. */
    private void icono(Canvas c, int i, float x, float y, int col) {
        c.save(); c.translate(x, y); c.scale(0.95f * u, 0.95f * u);
        p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(1.7f); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(col);
        path.reset();
        if (i == 0) for (int k = 0; k < 6; k++) { c.drawLine(0, 0, 0, -10, p); c.drawLine(0, -6.5f, -2.6f, -9, p); c.drawLine(0, -6.5f, 2.6f, -9, p); c.rotate(60); }
        else if (i == 1) {
            c.drawCircle(0, 0, 1.8f, p);
            path.moveTo(0, -2); path.cubicTo(-5, -5, -3, -10.5f, 2, -10); path.cubicTo(5, -9.5f, 4.5f, -5, 1.6f, -1.4f);
            for (int k = 0; k < 3; k++) { c.drawPath(path, p); c.rotate(120); }
        } else if (i == 2) {
            path.moveTo(-3, 2); path.lineTo(-3, -7); path.arcTo(-3, -10, 3, -4, 180, 180, false); path.lineTo(3, 2); path.arcTo(-5, 0, 5, 10, -53, 286, false);   // termómetro
            path.moveTo(0, 5); path.lineTo(0, -4); path.moveTo(6.5f, -8); path.lineTo(9, -8); path.moveTo(6.5f, -4); path.lineTo(9, -4);
            c.drawPath(path, p);
        } else {
            path.moveTo(8, -4); path.cubicTo(4, -11, -8, -9, -9, 0); path.moveTo(8, -9.5f); path.lineTo(8, -4); path.lineTo(2.5f, -4);
            path.moveTo(-8, 4); path.cubicTo(-4, 11, 8, 9, 9, 0); path.moveTo(-8, 9.5f); path.lineTo(-8, 4); path.lineTo(-2.5f, 4);
            c.drawPath(path, p);
        }
        c.restore();
    }
}
