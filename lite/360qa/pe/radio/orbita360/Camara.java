package pe.radio.orbita360;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.os.Handler;
import android.os.HandlerThread;
import android.util.Log;
import android.view.Surface;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;

/** Solo QA: en vez de la cámara de la radio entrega una foto guardada, para probar sin el carro. No toca la cámara real ni guarda la calibración. */
final class Camara {
    interface Aviso { void camara(boolean viva, String error); }

    private final Servicio s;
    private final Aviso aviso;
    private final Surface pantalla, video;
    private final HandlerThread hilo = new HandlerThread("camara");
    private final Handler h;
    private final Paint suave = new Paint(Paint.FILTER_BITMAP_FLAG);
    private Bitmap imagen;
    private boolean quiere, visible, grabando, viva;

    Camara(Context c, Surface pantalla, Surface video, Aviso aviso) {
        s = (Servicio) c;
        this.pantalla = pantalla; this.video = video; this.aviso = aviso;
        if (s.cal == null) try { s.cal = new Calibracion(new String(leer("vista360/calibracion.json"), "UTF-8")); } catch (Exception e) { Log.w("Camara", "calibración de prueba", e); }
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
    void mostrar(boolean si) { h.post(() -> visible = si); }
    void grabar(boolean si) { h.post(() -> grabando = si); }

    private final Runnable cuadro = new Runnable() { public void run() {
        if (!quiere) return;
        if (imagen == null) try { byte[] d = leer("vista360/camaras.jpg"); imagen = BitmapFactory.decodeByteArray(d, 0, d.length); } catch (Exception e) { Log.w("Camara", "foto de prueba", e); }
        if (imagen == null) { aviso.camara(false, "Esta versión de prueba no trae fotos"); return; }
        h.postDelayed(this, 66);
        if (!viva) { viva = true; aviso.camara(true, null); }
        if (visible) pintar(pantalla);
        if (grabando) pintar(video);
    } };

    private void pintar(Surface x) {
        if (x == null || !x.isValid()) return;
        try {
            Canvas c = x.lockHardwareCanvas();
            c.drawBitmap(imagen, null, new RectF(0, 0, c.getWidth(), c.getHeight()), suave);
            x.unlockCanvasAndPost(c);
        } catch (RuntimeException e) { Log.w("Camara", "cuadro", e); }
    }
}
