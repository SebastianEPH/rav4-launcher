package pe.radio.orbita360;

import android.app.Activity;
import android.app.Application;
import android.content.Intent;
import android.os.Bundle;

/** Le dice al launcher cuándo se está viendo la cámara 360, para que no ponga encima el aviso de puertas. */
public final class Proceso extends Application implements Application.ActivityLifecycleCallbacks {
    public static final String VIENDO = "pe.radio.orbita360.VIENDO";

    @Override public void onCreate() { super.onCreate(); registerActivityLifecycleCallbacks(this); }

    private void decir(Activity a, boolean si) {
        if (a instanceof Principal) sendBroadcast(new Intent(VIENDO).setPackage(getPackageName()).addFlags(Intent.FLAG_RECEIVER_FOREGROUND).putExtra("si", si));
    }
    @Override public void onActivityStarted(Activity a) { decir(a, true); }
    @Override public void onActivityStopped(Activity a) { decir(a, false); }
    @Override public void onActivityCreated(Activity a, Bundle b) { }
    @Override public void onActivityResumed(Activity a) { }
    @Override public void onActivityPaused(Activity a) { }
    @Override public void onActivitySaveInstanceState(Activity a, Bundle b) { }
    @Override public void onActivityDestroyed(Activity a) { }
}
