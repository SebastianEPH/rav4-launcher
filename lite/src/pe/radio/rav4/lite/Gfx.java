package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.SweepGradient;
import android.os.SystemClock;
import android.view.View;

/** Vistas dibujadas a mano del Cockpit (copia liviana de pe.radio.rav4.Views: solo modo oscuro, sin opciones). */
final class Gfx {
    static final int ACC = 0xFF00E5FF, ACC2 = 0xFFFF2D95;

    static int fg(int alpha) { return (alpha << 24) | 0xFFFFFF; }

    /** Carretera neón en perspectiva; la cuadrícula corre más rápido cuanto mayor es la velocidad. */
    static final class Road extends View {
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private float shown = 0, target = 0, offset = 0;
        private long last = 0;
        // los degradados se crean una vez por tamaño, no en cada cuadro
        private LinearGradient bg; private RadialGradient glow;

        Road(Context c) { super(c); }

        void setSpeed(float kmh) { target = Math.max(0, kmh); postInvalidateOnAnimation(); }

        @Override protected void onSizeChanged(int w, int h, int ow, int oh) {
            bg = new LinearGradient(0, 0, 0, h, new int[]{0xFF020306, 0xFF05060C, 0xFF0A0420}, null, Shader.TileMode.CLAMP);
            glow = new RadialGradient(w / 2f, h * 0.52f, Math.max(1, w * 0.6f), new int[]{0x5500E5FF, 0x00000000}, null, Shader.TileMode.CLAMP);
        }

        @Override protected void onDraw(Canvas c) {
            long now = SystemClock.uptimeMillis();
            float dt = last == 0 ? 0.016f : Math.min(0.05f, (now - last) / 1000f);
            last = now;
            shown += (target - shown) * Math.min(1f, dt * 3f);
            float w = getWidth(), h = getHeight(), horizon = h * 0.52f;
            p.setStyle(Paint.Style.FILL);
            p.setShader(bg); c.drawRect(0, 0, w, h, p);
            p.setShader(glow); c.drawRect(0, horizon - h * 0.25f, w, horizon + h * 0.1f, p);
            p.setShader(null);
            float cxp = w / 2f;
            c.save();
            c.clipRect(0, horizon, w, h);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(2);
            p.setColor(0x3300E5FF);
            for (int i = -7; i <= 7; i++) c.drawLine(cxp, horizon, cxp + i * (w / 5f), h, p);
            offset += (0.15f + shown / 90f) * dt;
            if (offset > 1f) offset -= 1f;
            for (int i = 0; i < 12; i++) {
                float t = (i + offset) / 12f;
                float yy = horizon + (h - horizon) * t * t;
                p.setColor(((int) (0x66 * t) << 24) | 0x00FF2D95);
                c.drawLine(0, yy, w, yy, p);
            }
            c.restore();
            p.setStrokeWidth(3);
            p.setColor(ACC2);
            c.drawLine(0, horizon, w, horizon, p);
            if (Math.abs(target - shown) > 0.3f || shown > 0.3f) postInvalidateOnAnimation();
            else last = 0;
        }
    }

    /** Brújula: rosa de los vientos que gira según el rumbo. */
    static final class Compass extends View {
        private float bearing = -1, shown = 0;
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path tri = new Path();

        Compass(Context c) { super(c); }

        void setBearing(float b) { bearing = b; postInvalidateOnAnimation(); }

        @Override protected void onDraw(Canvas c) {
            float dp = getResources().getDisplayMetrics().density;
            float w = getWidth(), h = getHeight(), cx = w / 2f, cy = h / 2f, r = Math.min(w, h) / 2f - 2 * dp;
            if (bearing >= 0) {
                float d = bearing - shown;
                while (d > 180) d -= 360;
                while (d < -180) d += 360;
                shown += d * 0.2f;
                if (Math.abs(d) > 0.5f) postInvalidateOnAnimation();
            }
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(2);
            p.setColor(fg(0x33));
            c.drawCircle(cx, cy, r, p);
            c.save();
            c.rotate(-shown, cx, cy);
            p.setStyle(Paint.Style.FILL);
            p.setTextAlign(Paint.Align.CENTER);
            p.setTextSize(10 * dp);
            String[] d = {"N", "E", "S", "O"};
            for (int i = 0; i < 4; i++) {
                double a = Math.toRadians(i * 90 - 90);
                p.setColor(i == 0 ? ACC2 : fg(0xFF));
                c.drawText(d[i], cx + (float) Math.cos(a) * (r - 9 * dp), cy + (float) Math.sin(a) * (r - 9 * dp) + 3.5f * dp, p);
            }
            c.restore();
            p.setColor(ACC);
            tri.reset();
            tri.moveTo(cx, cy - r + dp); tri.lineTo(cx - 5 * dp, cy - r + 10 * dp); tri.lineTo(cx + 5 * dp, cy - r + 10 * dp); tri.close();
            c.drawPath(tri, p);
        }
    }

    /** Barra de nivel (0..1) que se llena con suavidad y brilla un momento al cambiar. */
    static final class Bar extends View {
        private float frac = 0, shownF = 0;
        private long pulseT = 0;
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);

        Bar(Context c) { super(c); }

        void setFraction(float f) {
            float n = Math.max(0, Math.min(1, f));
            if (Math.abs(n - frac) > 0.005f) { pulseT = SystemClock.uptimeMillis(); frac = n; postInvalidateOnAnimation(); }
        }

        @Override protected void onDraw(Canvas c) {
            float w = getWidth(), h = getHeight(), r = h / 2f;
            shownF += (frac - shownF) * 0.12f;
            if (Math.abs(frac - shownF) < 0.002f) shownF = frac; else postInvalidateOnAnimation();
            long dt = SystemClock.uptimeMillis() - pulseT;
            p.setShader(null);
            p.setColor(fg(0x1A));
            c.drawRoundRect(0, 0, w, h, r, r, p);
            if (shownF > 0.01f) {
                float fw = Math.max(h, w * shownF);
                p.setShader(new LinearGradient(0, 0, fw, 0, ACC, ACC2, Shader.TileMode.CLAMP));
                c.drawRoundRect(0, 0, fw, h, r, r, p);
                p.setShader(null);
                if (dt < 900) {
                    p.setColor(android.graphics.Color.argb((int) (120 * (1 - dt / 900f)), 255, 255, 255));
                    c.drawRoundRect(0, 0, fw, h, r, r, p);
                    postInvalidateOnAnimation();
                }
            }
        }
    }

    /** Velocímetro: arco con degradado, marcas, números, aguja con estela, brillo al acelerar/frenar y barrido inicial. */
    static final class Gauge extends View {
        private static final float START = 135, SWEEP = 270;
        private float target = 0, shown = 0, max = 180, accel = 0, glow = 0, pending = 0;
        private String sub = "";
        private final float[] trail = new float[6];
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF r = new RectF();
        private final Path needle = new Path();
        private boolean sweeping = false;
        private long sweepT0 = 0;
        private SweepGradient arcShader; private float shaderCx = -1, shaderCy = -1;

        Gauge(Context c) { super(c); }

        /** Barrido de encendido: la aguja sube al máximo y vuelve a la velocidad actual (1.9 s). */
        void sweep() { pending = target; sweeping = true; sweepT0 = SystemClock.uptimeMillis(); postInvalidateOnAnimation(); }

        static float sweepCurve(long t, float max, float end) {
            if (t < 900) { float f = t / 900f; return max * (1 - (1 - f) * (1 - f) * (1 - f)); }
            if (t < 1100) return max;
            float f = Math.min(1, (t - 1100) / 800f);
            return max + (end - max) * (f * f * (3 - 2 * f));
        }

        void setSpeed(float kmh) {
            float v = Math.max(0, Math.min(max, kmh));
            if (sweeping) { pending = v; return; }
            if (v != target) { target = v; postInvalidateOnAnimation(); }
        }

        void setSub(String s) { if (!s.equals(sub)) { sub = s; invalidate(); } }

        void setAccel(float g) { if (g != accel) { accel = g; postInvalidateOnAnimation(); } }

        private boolean drawAccelGlow(Canvas c, float cx, float cy, float rad) {
            float want = accel > 0.10f ? Math.min(1, accel * 3) : accel < -0.15f ? Math.min(1, -accel * 2.5f) : 0;
            glow += (want - glow) * 0.12f;
            if (glow < 0.01f) { glow = 0; return false; }
            int col = accel < 0 ? 0xFFFF3B30 : ACC;
            long t = SystemClock.uptimeMillis();
            float pulse = 0.75f + 0.25f * (float) Math.sin(t / 90.0);
            p.setStyle(Paint.Style.STROKE);
            for (int k = 3; k >= 1; k--) {
                p.setStrokeWidth(rad * 0.05f * k);
                p.setColor((col & 0xFFFFFF) | ((int) (glow * pulse * 70 / k) << 24));
                c.drawCircle(cx, cy, rad * (1.04f + 0.02f * k), p);
            }
            if (accel > 0) {   // rayas de velocidad hacia afuera
                p.setStrokeWidth(Math.max(2, rad * 0.012f));
                p.setColor((col & 0xFFFFFF) | ((int) (glow * 160) << 24));
                for (int k = 0; k < 18; k++) {
                    double a = Math.toRadians(k * 20 + (t / 6 % 20));
                    float r0 = rad * (1.12f + ((t / 4 + k * 37) % 100) / 400f), r1 = r0 + rad * 0.08f * glow;
                    c.drawLine(cx + (float) Math.cos(a) * r0, cy + (float) Math.sin(a) * r0, cx + (float) Math.cos(a) * r1, cy + (float) Math.sin(a) * r1, p);
                }
            }
            p.setAlpha(255);
            return true;
        }

        @Override protected void onDraw(Canvas c) {
            boolean moving;
            if (sweeping) {
                long t = SystemClock.uptimeMillis() - sweepT0;
                shown = sweepCurve(t, max, pending);
                if (t >= 1900) { sweeping = false; target = pending; shown = pending; }
                moving = true;
            } else {
                shown += (target - shown) * 0.18f;
                moving = Math.abs(target - shown) > 0.15f;
                if (!moving) shown = target;
            }
            System.arraycopy(trail, 1, trail, 0, trail.length - 1);
            trail[trail.length - 1] = shown;
            boolean trailMoving = Math.abs(trail[0] - shown) > 0.1f;

            float w = getWidth(), h = getHeight();
            float rad = Math.min(w * 0.44f, h * 0.42f) * 0.88f;
            float cx = w / 2f, cy = h * 0.5f, frac = shown / max;
            r.set(cx - rad, cy - rad, cx + rad, cy + rad);
            boolean glowing = drawAccelGlow(c, cx, cy, rad);

            p.setStyle(Paint.Style.STROKE);
            p.setStrokeCap(Paint.Cap.ROUND);
            p.setStrokeWidth(rad * 0.1f);
            p.setShader(null);
            p.setColor(fg(0x14));
            c.drawArc(r, START, SWEEP, false, p);

            p.setStrokeCap(Paint.Cap.BUTT);
            for (int v = 0; v <= max; v += 10) {
                boolean major = v % 20 == 0;
                double a = Math.toRadians(START + SWEEP * v / max);
                float r1 = rad * 0.88f, r2 = rad * (major ? 0.76f : 0.82f);
                p.setStrokeWidth(major ? 3 : 2);
                p.setColor(major ? fg(0xD8) : fg(0x66));
                c.drawLine(cx + (float) Math.cos(a) * r1, cy + (float) Math.sin(a) * r1, cx + (float) Math.cos(a) * r2, cy + (float) Math.sin(a) * r2, p);
            }
            p.setStyle(Paint.Style.FILL);
            p.setTextAlign(Paint.Align.CENTER);
            p.setColor(fg(0xB3));
            p.setTextSize(rad * 0.1f);
            for (int v = 0; v <= max; v += 20) {
                double a = Math.toRadians(START + SWEEP * v / max);
                c.drawText(String.valueOf(v), cx + (float) Math.cos(a) * rad * 0.62f, cy + (float) Math.sin(a) * rad * 0.62f + rad * 0.035f, p);
            }

            p.setStyle(Paint.Style.STROKE);
            p.setStrokeCap(Paint.Cap.ROUND);
            if (frac > 0.003f) {
                if (arcShader == null || shaderCx != cx || shaderCy != cy) {
                    arcShader = new SweepGradient(cx, cy, new int[]{ACC, 0xFF7C4DFF, ACC2, ACC2}, new float[]{0, 0.4f, 0.75f, 1f});
                    shaderCx = cx; shaderCy = cy;
                }
                p.setShader(arcShader);
                float gl = 0.3f + 0.7f * frac;
                p.setStrokeWidth(rad * 0.1f + rad * 0.12f * gl);
                p.setAlpha((int) (70 * gl));
                c.drawArc(r, START, SWEEP * frac, false, p);
                p.setAlpha(255);
                p.setStrokeWidth(rad * 0.1f);
                c.drawArc(r, START, SWEEP * frac, false, p);
                p.setShader(null);
            }

            for (int i = 0; i < trail.length - 1; i++) {
                int al = (int) (90 * (i + 1f) / trail.length);
                drawNeedle(c, cx, cy, rad, START + SWEEP * (trail[i] / max), (0x00FFFFFF & ACC2) | (al << 24), rad * 0.025f);
            }
            drawNeedle(c, cx, cy, rad, START + SWEEP * frac, ACC2, rad * 0.035f);
            p.setStyle(Paint.Style.FILL);
            p.setColor(0xFF0B0D14);
            c.drawCircle(cx, cy, rad * 0.08f, p);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(3);
            p.setColor(ACC);
            c.drawCircle(cx, cy, rad * 0.08f, p);

            p.setStyle(Paint.Style.FILL);
            p.setColor(fg(0xFF));
            p.setFakeBoldText(true);
            p.setTextSize(rad * 0.52f);
            c.drawText(String.valueOf(Math.round(shown)), cx, cy + rad * 0.68f, p);
            p.setFakeBoldText(false);
            p.setColor(fg(0x99));
            p.setTextSize(rad * 0.1f);
            c.drawText("KM/H", cx, cy + rad * 0.86f, p);
            if (sub.length() > 0) {
                p.setTextSize(rad * 0.085f);
                c.drawText(sub, cx, cy + rad * 1.04f, p);
            }
            if (moving || glowing || trailMoving) postInvalidateOnAnimation();
        }

        private void drawNeedle(Canvas c, float cx, float cy, float rad, float angle, int color, float baseW) {
            double a = Math.toRadians(angle), perp = a + Math.PI / 2;
            float tipX = cx + (float) Math.cos(a) * rad * 0.82f, tipY = cy + (float) Math.sin(a) * rad * 0.82f;
            float bx = (float) Math.cos(perp) * baseW, by = (float) Math.sin(perp) * baseW;
            needle.reset();
            needle.moveTo(cx + bx, cy + by); needle.lineTo(tipX, tipY); needle.lineTo(cx - bx, cy - by); needle.close();
            p.setStyle(Paint.Style.FILL);
            p.setColor(color);
            c.drawPath(needle, p);
        }
    }

    private Gfx() { }
}
