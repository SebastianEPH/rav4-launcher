package pe.radio.rav4.lite;

import android.app.Activity;
import android.content.SharedPreferences;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.util.Locale;

/**
 * Datos propios del dueño (la placa), escritos a mano en OrbitaLauncher/configuracion.json de la radio. Nunca van en el código ni en el APK.
 * Si hay un USB con ese mismo archivo, manda el del USB y se copia a la radio: después se puede sacar.
 */
final class Config {
    private static final String RUTA = "OrbitaLauncher/configuracion.json";
    /** Vacía = placa en blanco. */
    static volatile String placa = "";

    private Config() { }

    /** Lo último leído, para el primer cuadro; el archivo se revisa aparte. */
    static void recordar(SharedPreferences p) { placa = p.getString("cfg.placa", ""); }

    static void leer(final Activity a, final SharedPreferences p) {
        new Thread("config") { public void run() { synchronized (Config.class) { revisar(a, p); } } }.start();
    }

    private static void revisar(final Activity a, SharedPreferences p) {
        try {
            File radio = null, usb = null;
            File[] dirs = a.getExternalFilesDirs(null);   // el primero es la memoria de la radio; los demás, USB o tarjetas
            for (int i = 0; i < dirs.length; i++) {
                if (dirs[i] == null) continue;
                String s = dirs[i].getPath();
                int k = s.indexOf("/Android/");
                if (k < 0) continue;
                File f = new File(s.substring(0, k), RUTA);
                if (i == 0) radio = f; else if (usb == null && f.canRead()) usb = f;
            }
            File f = usb != null ? usb : radio;
            if (f == null) return;
            if (!f.exists()) { escribir(f, new JSONObject().put("placa", placa).toString(2)); return; }   // primera vez: queda listo para llenarlo
            String t = texto(f);
            String n = new JSONObject(t).optString("placa", "").trim().toUpperCase(Locale.ROOT);
            if (n.length() > 10) n = n.substring(0, 10);
            if (!n.equals(placa)) { placa = n; p.edit().putString("cfg.placa", n).apply(); }
            if (usb != null && radio != null && !(radio.exists() && texto(radio).equals(t))) escribir(radio, t);
        } catch (org.json.JSONException e) {
            a.runOnUiThread(new Runnable() { public void run() { Toast.makeText(a, "configuracion.json está mal escrito: se usa lo anterior", Toast.LENGTH_LONG).show(); } });
        } catch (Exception e) { }   // sin permiso o sin memoria disponible: se queda lo último leído
    }

    private static String texto(File f) throws java.io.IOException {
        FileInputStream in = new FileInputStream(f);
        try {
            byte[] b = new byte[8192];
            int n = 0;
            for (int k; n < b.length && (k = in.read(b, n, b.length - n)) > 0; ) n += k;
            String s = new String(b, 0, n, "UTF-8");
            return s.startsWith("\uFEFF") ? s.substring(1) : s;   // marca que agregan algunos editores de Windows
        } finally { in.close(); }
    }

    private static void escribir(File f, String s) throws java.io.IOException {
        f.getParentFile().mkdirs();
        FileOutputStream o = new FileOutputStream(f);
        try { o.write(s.getBytes("UTF-8")); } finally { o.close(); }
    }
}
