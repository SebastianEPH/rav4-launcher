package pe.radio.orbita360;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Por aquí el launcher le cuenta a la cámara 360 lo que lee del carro por el OBD2. Responde cómo está la cámara. Vive en el proceso de la cámara. */
public final class Puente extends BroadcastReceiver {
    public static final int APAGADA = 10, SIN_IMAGEN = 11, LISTA = 12;

    @Override public void onReceive(Context c, Intent i) {
        Servicio s = Servicio.yo;
        boolean lista = s != null && s.camaraViva && s.cal != null;
        // sin imagen no se le avisa nada: así nunca tapa la cámara de fábrica con una pantalla vacía
        if (lista && i.getExtras() != null) c.sendBroadcast(new Intent(Auto.ACCION_DATOS).setPackage(c.getPackageName()).putExtras(i.getExtras()));
        setResultCode(s == null ? APAGADA : lista ? LISTA : SIN_IMAGEN);
    }
}
