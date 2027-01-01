package pe.radio.rav4.lite;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;

/** Vista previa en el navegador: la productiva, conectada al carro simulado. Los botones de afuera (lite.html) cambian la apariencia y abren la cámara con un aviso de Android. */
final class Version {
    static final boolean QA = true;
    static Extra extra() { return null; }
    static void iniciar(final Lite a) {
        // qué regla de la cámara manda ahora: la página lo lee de este archivo
        final android.os.Handler h = new android.os.Handler(); final java.io.File f = new java.io.File(a.getExternalFilesDir(null), "vista/reglas.json");
        f.getParentFile().mkdirs();
        h.post(new Runnable() { String antes = ""; @Override public void run() {
            String s = pe.radio.orbita360.Servicio.reglasJson().replaceFirst("\\}$", ",\"carro\":\"" + a.porqueCarro() + "\"}");
            if (!s.equals(antes)) try (java.io.FileOutputStream o = new java.io.FileOutputStream(f)) { o.write(s.getBytes("UTF-8")); antes = s; } catch (java.io.IOException e) { }
            h.postDelayed(this, 300);
        } });
        a.registerReceiver(new BroadcastReceiver() { @Override public void onReceive(Context c, Intent i) {
            if (i.hasExtra("tono")) a.apariencia(i.getIntExtra("tono", 0));
            if (i.hasExtra("camara")) a.camara360(i.getBooleanExtra("camara", true));
        } }, new IntentFilter("pe.radio.rav4.lite.VISTA"));
    }
}
