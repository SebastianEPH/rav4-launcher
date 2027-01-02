package pe.radio.orbita360;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.os.Handler;
import android.os.HandlerThread;
import android.view.Surface;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;

/** Solo QA: en vez de la cámara de la radio entrega una foto guardada, para probar sin el carro. No toca la cámara real ni guarda la calibración. */
final class Camara {
    /** En el emulador no se graba: su codificador mezcla memoria y mete pedazos de pantalla y de otras cámaras en los videos. */
    static final boolean GRABA = !android.os.Build.HARDWARE.equals("ranchu");
    /** El codificador normal del emulador mezcla pedazos de otras imágenes; en la radio se usa el suyo. */
    static final String CODIFICADOR = android.os.Build.HARDWARE.equals("ranchu") ? "OMX.google.h264.encoder" : null;
    static final String DECODIFICADOR = android.os.Build.HARDWARE.equals("ranchu") ? "OMX.google.h264.decoder" : null;
    interface Aviso { void camara(boolean viva, String error); }

    private final Servicio s;
    private final Aviso aviso;
    private final Surface pantalla;
    private final Grabador g;
    private byte[] nv21;
    private final HandlerThread hilo = new HandlerThread("camara", android.os.Process.THREAD_PRIORITY_BACKGROUND);
    private final Handler h;
    private final Paint suave = new Paint(Paint.FILTER_BITMAP_FLAG);
    private Bitmap imagen;
    private boolean quiere, visible, grabando, viva;

    private final Tipo tipo;
    private volatile int mira;
    volatile int recibe = -1;
    void mirar(int c) { h.post(() -> { if (c == mira) return; recibe = -1; mira = c; viva = false; faltan = 4; h.removeCallbacks(cuadro); h.postDelayed(cuadro, 700); }); }

    Camara(Context c, Tipo tipo, int mira, Surface pantalla, Grabador g, Aviso aviso) {
        s = (Servicio) c;
        this.tipo = tipo; this.mira = mira;
        this.pantalla = pantalla; this.g = g; this.aviso = aviso;
        if (s.cal == null) try { s.cal = new Calibracion(new String(leer("vista360/calibracion.json"), "UTF-8")); } catch (Exception e) { Registro.falla("calibración de ejemplo", e); }
        hilo.start(); h = new Handler(hilo.getLooper());
    }

    private byte[] leer(String n) throws java.io.IOException {
        InputStream in = s.getAssets().open(n);
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[65536];
        for (int k; (k = in.read(b)) > 0; ) o.write(b, 0, k);
        in.close();
        return o.toByteArray();
    }

    void abrir() { h.post(() -> { quiere = true; h.removeCallbacks(cuadro); h.post(cuadro); }); }
    void cerrar() { h.post(() -> { quiere = viva = false; h.removeCallbacks(cuadro); }); }
    void terminar() { cerrar(); hilo.quitSafely(); }
    void mostrar(boolean si) { h.post(() -> { visible = si; faltan = 4; h.removeCallbacks(cuadro); h.post(cuadro); }); }
    private int faltan;   // la foto no cambia: unos cuadros al abrir y se deja quieta
    void grabar(boolean si) { h.post(() -> { grabando = si; h.removeCallbacks(filma); if (si) h.post(filma); }); }

    /** La foto, 20 veces por segundo, en el formato de la cámara de la radio. */
    private final Runnable filma = new Runnable() { public void run() {
        if (!grabando || !quiere || imagen == null) return;
        h.postDelayed(this, 50);
        if (nv21 == null) nv21 = Vista360.nv21(imagen);
        final int w = Calibracion.W, al = Calibracion.H * 4;
        final long us = System.nanoTime() / 1000;
        g.h.removeCallbacksAndMessages(nv21);
        g.h.postAtTime(() -> {
            java.nio.ByteBuffer y = java.nio.ByteBuffer.wrap(nv21, 0, w * al).slice(), v = java.nio.ByteBuffer.wrap(nv21, w * al, w * al / 2).slice(), u = java.nio.ByteBuffer.wrap(nv21, w * al + 1, w * al / 2 - 1).slice();
            g.cuadro(y, w, u, v, w, 2, w, al, us);
        }, nv21, 0);
    } };

    private final Runnable cuadro = new Runnable() { public void run() {
        if (!quiere) return;
        if (imagen == null) try { byte[] d = leer("vista360/camaras.jpg"); imagen = BitmapFactory.decodeByteArray(d, 0, d.length); } catch (Exception e) { Registro.falla("foto de ejemplo", e); }
        if (imagen == null) { aviso.camara(false, "Esta versión de prueba no trae fotos"); return; }
        if (!viva) { viva = true; recibe = mira; aviso.camara(true, null); }
        if (!visible || faltan <= 0) return;
        faltan--;
        pintar(pantalla);
        h.postDelayed(this, 90);
    } };

    private void pintar(Surface x) {
        if (x == null || !x.isValid()) return;
        try {
            Canvas c = x.lockCanvas(null);   // no lockHardwareCanvas: ese usa el hilo que dibuja toda la interfaz, y si la imagen no se consume lo deja trabado (pantalla en negro)
            int alto = imagen.getHeight() / 4, y = Calibracion.FRANJA[mira] * alto;
            c.drawBitmap(imagen, tipo.juntas ? null : new android.graphics.Rect(0, y, imagen.getWidth(), y + alto), new RectF(0, 0, c.getWidth(), c.getHeight()), suave);
            x.unlockCanvasAndPost(c);
        } catch (RuntimeException e) { Registro.falla("foto de ejemplo", e); }
    }
}
