package pe.radio.rav4.lite;

import java.util.Locale;

/**
 * Íconos propios, de trazo, para las apps de la radio y las más usadas, y cuáles no se muestran (pedido del dueño, 02-01-2027). Las demás conservan el suyo.
 * Se reconocen por el nombre interno y no por el que se lee, que cambia con el idioma de la radio. Varias comparten paquete (com.nwd.toolallinone.app): por eso se mira también la pantalla que abren.
 */
final class Iconos {
    private Iconos() { }

    private static final String[] OCULTAS = {"com.ivicar.avm", "com.nwd.guidebookskin", "com.nwd.appmall", "com.nwd.can.setting", "salvapantalla", "screensaver", "screen saver", "protector", "cd coche", "car cd", "instrucciones", "appstore", "datos del autom",
            "lock.screen.ui", "toolsmanageractivity", "wheel.learning", "wallpaper", "fondo de pantalla", "fondos de pantalla",
            "theme hub", "theme setting", "thememall", "launchertheme", "skinsetting", "de tema", "del tema", "com.k4811.menutest", "k4811 mod", "k4811mod"};
    static boolean oculta(String paquete, String pantalla, String nombre) {
        String s = (paquete + " " + pantalla + " " + nombre).toLowerCase(Locale.ROOT);
        for (String k : OCULTAS) if (s.contains(k)) return true;
        return false;
    }

    /** Lo más específico primero. */
    private static final Object[][] PROPIOS = {
            {"com.nwd.tools.reboot", R.drawable.app_reiniciar}, {"com.nwd.screenoff", R.drawable.app_pantalla_off}, {"com.zjinnova", R.drawable.app_celular},
            {"com.nwd.radio/", R.drawable.app_radio}, {"com.nwd.filemanager/", R.drawable.app_archivos}, {"com.android.documentsui/", R.drawable.app_archivos}, {"com.google.android.documentsui/", R.drawable.app_archivos},
            {"com.android.chrome/", R.drawable.app_web}, {"com.android.car.setting/", R.drawable.app_carro_ajustes}, {"com.nwd.mycar/", R.drawable.app_mi_carro},
            {"com.nwd.android.phone/", R.drawable.app_telefono}, {"com.android.dialer/", R.drawable.app_telefono}, {"com.google.android.dialer/", R.drawable.app_telefono},
            {"com.nwd.android.music.ui/", R.drawable.app_musica}, {"com.nwd.android.video.ui/", R.drawable.app_video}, {"com.android.vending/", R.drawable.app_tienda}, {"com.android.settings/", R.drawable.app_engrane},
            {"com.nwd.auxin", R.drawable.app_entrada}, {"com.nwd.tv/", R.drawable.app_tv}, {"com.nwd.carkithd2cam/", R.drawable.app_grabadora}, {"com.nwd.usb2cvbs/", R.drawable.app_grabadora},
            {"com.nwd.audioset/", R.drawable.app_sonido}, {"inputmethod.latin/", R.drawable.app_teclado}};
    /** 0 = no tiene: va el suyo. */
    static int propio(String paquete, String pantalla) {
        String s = paquete + "/" + pantalla;
        for (Object[] p : PROPIOS) if (s.contains((String) p[0])) return (Integer) p[1];
        return 0;
    }
}
