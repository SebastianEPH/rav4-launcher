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
    static final boolean GRABA = false;   // no prueba el codificador de la radio: así un fallo de grabación no ensucia la prueba de la cámara
    interface Aviso { void camara(boolean viva, String error); }

    private final Servicio s;
    private final Aviso aviso;
    private final Surface pantalla, video;
    private final HandlerThread hilo = new HandlerThread("camara", android.os.Process.THREAD_PRIORITY_BACKGROUND);
    private final Handler h;
    private final Paint suave = new Paint(Paint.FILTER_BITMAP_FLAG);
    private Bitmap imagen;
    private boolean quiere, visible, grabando, viva;

    Camara(Context c, Surface pantalla, Surface video, Aviso aviso) {
        s = (Servicio) c;
        this.pantalla = pantalla; this.video = video; this.aviso = aviso;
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
    void grabar(boolean si) { h.post(() -> grabando = si); }

    private final Runnable cuadro = new Runnable() { public void run() {
        if (!quiere) return;
        if (imagen == null) try { byte[] d = leer("vista360/camaras.jpg"); imagen = BitmapFactory.decodeByteArray(d, 0, d.length); } catch (Exception e) { Registro.falla("foto de ejemplo", e); }
        if (imagen == null) { aviso.camara(false, "Esta versión de prueba no trae fotos"); return; }
        if (!viva) { viva = true; aviso.camara(true, null); }
        if (!visible || faltan <= 0) return;
        faltan--;
        pintar(pantalla);
        h.postDelayed(this, 90);
    } };

    private void pintar(Surface x) {
        if (x == null || !x.isValid()) return;
        try {
            Canvas c = x.lockCanvas(null);   // no lockHardwareCanvas: ese usa el hilo que dibuja toda la interfaz, y si la imagen no se consume lo deja trabado (pantalla en negro)
            c.drawBitmap(imagen, null, new RectF(0, 0, c.getWidth(), c.getHeight()), suave);
            x.unlockCanvasAndPost(c);
        } catch (RuntimeException e) { Registro.falla("foto de ejemplo", e); }
    }
}
