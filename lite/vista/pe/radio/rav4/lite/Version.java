package pe.radio.rav4.lite;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;

/** Vista previa en el navegador: la productiva, conectada al carro simulado. Los botones de afuera (lite.html) cambian la hora y abren la cámara con un aviso de Android. */
final class Version {
    static final boolean QA = true;
    static Extra extra() { return null; }
    /** Aquí nunca se sale de Órbita: el dueño no quiere ver pantallas de Android, y al salir el emulador se congela. */
    static boolean deja(Lite a, Intent i) {
        android.content.ComponentName c = i.resolveActivity(a.getPackageManager());
        if (c != null && c.getPackageName().equals(a.getPackageName())) return true;
        String n = c == null ? "" : c.getPackageName(), que = n.contains("zjinnova") ? "CarPlay" : "";
        if (que.isEmpty()) { String x = String.valueOf(i.getAction()); que = x.contains("WIFI") ? "los ajustes de Wi-Fi" : x.contains("BLUETOOTH") ? "los ajustes de Bluetooth" : x.contains("SETTINGS") ? "los ajustes de la radio" : "esa app"; }
        android.widget.Toast.makeText(a, "En la radio, esto abre " + que, android.widget.Toast.LENGTH_SHORT).show();
        return false;
    }
    /** Desde la página se puede ver de día o de noche sin esperar la hora. -1 = la hora real. */
    private static int minuto = -1;
    static int minuto(int real) { return minuto < 0 ? real : minuto; }
    static void iniciar(final Lite a) {
        // qué regla de la cámara manda ahora: la página lo lee de este archivo
        final android.os.Handler h = new android.os.Handler(); final java.io.File f = new java.io.File(a.getExternalFilesDir(null), "vista/reglas.json");
        f.getParentFile().mkdirs();
        h.post(new Runnable() { String antes = ""; @Override public void run() {
            String s = pe.radio.orbita360.Servicio.reglasJson().replaceFirst("\\}$", ",\"carro\":\"" + a.porqueCarro() + "\",\"mirada\":" + java.util.Arrays.toString(a.mirada()) + "}");
            if (!s.equals(antes)) try (java.io.FileOutputStream o = new java.io.FileOutputStream(f)) { o.write(s.getBytes("UTF-8")); antes = s; } catch (java.io.IOException e) { }
            h.postDelayed(this, 300);
        } });
        a.registerReceiver(new BroadcastReceiver() { @Override public void onReceive(Context c, Intent i) {
            if (i.hasExtra("minuto")) { minuto = i.getIntExtra("minuto", -1); a.colorDeLaHora(); }
            if (i.hasExtra("faros")) Carro3D.ponerFaros(i.getIntExtra("faros", Carro3D.CONTORNO));
            if (i.hasExtra("colores")) a.colores.abrir();
            if (i.hasExtra("camara")) a.camara360(i.getBooleanExtra("camara", true));
        } }, new IntentFilter("pe.radio.rav4.lite.VISTA"));
    }
}
