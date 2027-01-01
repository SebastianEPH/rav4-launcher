package pe.radio.orbita360;

import android.app.Activity;
import android.content.Context;

/** Dentro del launcher, la cámara 360 se actualiza con él: reemplaza al actualizador propio de Órbita 360. */
final class Act {
    private final Activity act;
    Act(Activity act) { this.act = act; }
    static String currentVersion(Context c) { try { return c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName; } catch (Exception e) { return "?"; } }
    void check() { new pe.radio.rav4.lite.Upd(act, android.R.style.Theme_Material_Dialog_Alert).check(); }
}
