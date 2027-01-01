package pe.radio.rav4.lite;

import android.graphics.Color;
import android.graphics.Paint;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;

import java.lang.ref.WeakReference;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/**
 * Apariencia de la pantalla. Todo está escrito con los colores del tema oscuro; en los claros, {@link #c} los traduce: lo blanco pasa a tinta, lo negro a papel y los colores vivos se oscurecen
 * para que se lean sobre blanco. Así no hay dos listas de colores que mantener. La cámara 360 y el aviso de puertas siguen siempre oscuros.
 */
final class Tono {
    static final int OSCURO = 0, CLARO = 1, CIELO = 2, CONTRASTE = 3, NEGRO = 4, NOCHE = 5, GRAFITO = 6, AMBAR = 7;
    /** Blanco que no se traduce: letras encima de una etiqueta de color. */
    static final int BLANCO = 0xFFFFFFFE;
    static volatile int estilo = OSCURO;
    private Tono() { }

    /** Letras de cada estilo y, en los oscuros, el color de los recuadros. */
    private static final int[] TINTA = {0, 0xFF1B2329, 0xFF10212E, 0xFF000000, 0xFFFFFFFF, 0xFFE6F0FF, 0xFFF6F3EE, 0xFFFFC27A}, PAPEL = {0, 0, 0, 0, 0xFF101010, 0xFF12203A, 0xFF34363A, 0xFF1C120A};
    /** Del fondo 3D: centro, medio y orilla (en Cielo: abajo, horizonte y arriba), piso y líneas de la pista. */
    private static final float[][] ESCENA = {
            {.149f, .192f, .227f, .078f, .106f, .129f, .043f, .063f, .078f, .178f, .212f, .238f, .62f, .66f, .69f},
            {.965f, .970f, .972f, .900f, .912f, .920f, .815f, .835f, .850f, .930f, .936f, .940f, .66f, .70f, .73f},
            {.800f, .822f, .838f, .905f, .945f, .972f, .560f, .760f, .915f, .735f, .755f, .770f, 1f, 1f, 1f},
            {1f, 1f, 1f, 1f, 1f, 1f, 1f, 1f, 1f, 1f, 1f, 1f, .45f, .45f, .45f},
            {.045f, .047f, .050f, .012f, .012f, .013f, 0f, 0f, 0f, .070f, .073f, .078f, .50f, .52f, .54f},
            {.045f, .070f, .125f, .150f, .235f, .420f, .020f, .035f, .090f, .095f, .130f, .205f, .62f, .74f, .95f},
            {.345f, .352f, .365f, .245f, .250f, .262f, .165f, .170f, .180f, .385f, .392f, .405f, .80f, .80f, .80f},
            {.130f, .078f, .040f, .066f, .039f, .020f, .024f, .014f, .008f, .165f, .102f, .055f, .88f, .56f, .26f}};
    /** Para la muestra de cada estilo: fondo de arriba hacia abajo y color de las letras. */
    static int[] fondo(int e) { int[] r = new int[3]; for (int i = 0; i < 3; i++) { int k = 6 - i * 3; r[i] = Color.rgb(Math.round(ESCENA[e][k] * 255), Math.round(ESCENA[e][k + 1] * 255), Math.round(ESCENA[e][k + 2] * 255)); } return r; }
    static int tinta(int e) { return e == OSCURO ? 0xFFFFFFFF : TINTA[e]; }
    static float[] escena() { return ESCENA[estilo]; }
    static boolean claro() { return estilo >= CLARO && estilo <= CONTRASTE; }
    /** El fondo va de arriba hacia abajo, con horizonte. */
    static boolean horizonte() { return estilo == CIELO || estilo == NOCHE; }

    static int c(int x) {
        if (estilo == OSCURO) return x;
        if (x == BLANCO) return 0xFFFFFFFF;
        if (!claro()) return oscuro(x);
        int a = x >>> 24, r = x >> 16 & 255, g = x >> 8 & 255, b = x & 255, mx = Math.max(r, Math.max(g, b)), mn = Math.min(r, Math.min(g, b));
        if (x == 0xFF4A2022) return 0xFFFFD0CB;   // asiento sin cinturón
        if (x == 0xFFFFD9D5) return 0xFF9C231B;
        if (mx - mn < 0x20) {
            if (mn >= 0xB0) return Math.min(255, Math.round(a * (estilo == CONTRASTE ? 1.55f : 1.35f))) << 24 | TINTA[estilo] & 0xFFFFFF;
            if (mx <= 0x50) { int v = Math.max(190, Math.min(255, 255 - (mx - 0x18))); return Math.min(255, a + 30) << 24 | v << 16 | v << 8 | v; }
        }
        float[] h = new float[3];
        Color.colorToHSV(x, h);
        boolean rojo = h[0] < 15 || h[0] > 345;
        h[1] = Math.min(1, h[1] * 1.25f); h[2] = Math.min(h[2], rojo ? .80f : h[0] < 70 ? .70f : h[0] < 170 ? .52f : .68f);
        return Color.HSVToColor(a, h);
    }

    /** Entre oscuros solo cambian el tono de las letras y el de los recuadros; los colores de aviso quedan igual. */
    private static int oscuro(int x) {
        int r = x >> 16 & 255, g = x >> 8 & 255, b = x & 255, mx = Math.max(r, Math.max(g, b)), mn = Math.min(r, Math.min(g, b));
        if (mx - mn >= 0x20) return x;
        if (mn >= 0xB0) return x & 0xFF000000 | TINTA[estilo] & 0xFFFFFF;
        if (mx > 0x50) return x;
        float k = (mx - 0x18) / 255f;   // los recuadros un poco más claros siguen siéndolo
        int p = PAPEL[estilo], m = 0;
        for (int s = 16; s >= 0; s -= 8) m |= Math.max(0, Math.min(255, Math.round((p >> s & 255) + k * 255))) << s;
        return x & 0xFF000000 | m;
    }

    /** Pincel que traduce solo. */
    static final class Pincel extends Paint {
        Pincel() { super(Paint.ANTI_ALIAS_FLAG); }
        @Override public void setColor(int x) { super.setColor(c(x)); }
    }

    // ---- textos de Android: se recuerda su color original para volver a traducirlo ----
    private static final class Letra { final WeakReference<TextView> t; int color; Letra(TextView t, int c) { this.t = new WeakReference<TextView>(t); color = c; } }
    private static final List<Letra> LETRAS = new ArrayList<Letra>();
    static void letra(TextView t, int color) {
        t.setTextColor(c(color));
        for (Iterator<Letra> i = LETRAS.iterator(); i.hasNext(); ) { Letra l = i.next(); TextView x = l.t.get(); if (x == null) i.remove(); else if (x == t) { l.color = color; return; } }
        LETRAS.add(new Letra(t, color));
    }

    /** Cambia la apariencia al momento, sin reiniciar nada. Desde el hilo de la pantalla. */
    static void poner(int e, View raiz) {
        if (e < 0 || e >= ESCENA.length || e == estilo) return;
        estilo = e;
        for (Letra l : LETRAS) { TextView t = l.t.get(); if (t != null) t.setTextColor(c(l.color)); }
        refrescar(raiz);
    }
    private static void refrescar(View v) { v.invalidate(); if (v instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) v).getChildCount(); i++) refrescar(((ViewGroup) v).getChildAt(i)); }
}
