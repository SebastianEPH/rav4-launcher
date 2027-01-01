package pe.radio.rav4.lite;

import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.content.Context;
import android.media.AudioManager;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.provider.Settings;

/** Volumen, Wi-Fi y Bluetooth de la radio. Lo lento se lee en un hilo aparte, para no frenar la pantalla. */
final class Estado {
    volatile String wifi = "—", bt = "—";
    volatile boolean wifiOn, btOn;
    private final Context ctx;
    private long leido;

    Estado(Context c) { ctx = c.getApplicationContext(); }

    /** De 0 a 1. La radio guarda su volumen real aparte (0–40); el de Android solo se usa si ese no existe. */
    float volumen() {
        int v = Settings.System.getInt(ctx.getContentResolver(), "mcu_system_volume", -1), max = Settings.System.getInt(ctx.getContentResolver(), "mcu_max_volume", 40);
        if (v < 0) {
            AudioManager a = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
            v = a.getStreamVolume(AudioManager.STREAM_MUSIC); max = a.getStreamMaxVolume(AudioManager.STREAM_MUSIC);
        }
        return Math.max(0, Math.min(1, v / (float) Math.max(1, max)));
    }

    /** Se puede llamar seguido: solo vuelve a leer cada 3 segundos. */
    void refrescar() {
        long t = android.os.SystemClock.elapsedRealtime();
        if (leido != 0 && t - leido < 3000) return;
        leido = t;
        new Thread("estado") { public void run() { leerWifi(); leerBt(); } }.start();
    }

    private void leerWifi() {
        try {
            WifiManager w = (WifiManager) ctx.getSystemService(Context.WIFI_SERVICE);
            WifiInfo i = w.getConnectionInfo();
            boolean con = w.isWifiEnabled() && i != null && i.getIpAddress() != 0;
            String s = con && i.getSSID() != null ? i.getSSID().replace("\"", "") : "";
            wifi = !w.isWifiEnabled() ? "Apagado" : !con ? "Sin conexión" : s.isEmpty() || s.startsWith("<") ? "Conectado" : s;   // sin permiso de ubicación Android no dice el nombre
            wifiOn = con;
        } catch (Exception e) { wifi = "—"; wifiOn = false; }
    }

    private void leerBt() {
        try {
            BluetoothAdapter b = BluetoothAdapter.getDefaultAdapter();
            String s = b == null ? "No disponible" : !b.isEnabled() ? "Apagado" : "Sin teléfono";
            boolean con = false;
            if (b != null && b.isEnabled()) for (BluetoothDevice d : b.getBondedDevices()) {
                if (Obd.esObd(d) || !Boolean.TRUE.equals(BluetoothDevice.class.getMethod("isConnected").invoke(d))) continue;   // el adaptador OBD2 ya tiene su ícono
                con = true; s = d.getName() == null ? "Conectado" : d.getName();
                break;
            }
            bt = s; btOn = con;
        } catch (Exception e) { bt = "—"; btOn = false; }
    }
}
