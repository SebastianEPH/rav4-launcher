package pe.radio.orbita360;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

/** Por aquí el launcher le cuenta a la cámara 360 lo que lee del carro por el OBD2. Responde cómo está la cámara. Vive en el proceso de la cámara. */
public final class Puente extends BroadcastReceiver {
    public static final int APAGADA = 10, SIN_IMAGEN = 11, LISTA = 12;

    @Override public void onReceive(Context c, Intent i) {
        Servicio s = Servicio.yo;
        boolean lista = s != null && s.camaraViva && s.cal != null;
        // sin imagen no se le avisa nada: así nunca tapa la cámara de fábrica con una pantalla vacía
        if (lista && i.getExtras() != null) c.sendBroadcast(new Intent(Auto.ACCION_DATOS).setPackage(c.getPackageName()).putExtras(i.getExtras()));
        if (s != null) {   // qué abre sola y de qué lado va la vista de arriba, para que el launcher anime el paso
            Bundle g = new Bundle();
            g.putBoolean("reversa", s.aj.si("abrir_reversa")); g.putBoolean("direccional", s.aj.si("abrir_direccional")); g.putBoolean("emergencia", s.aj.si("abrir_emergencia"));
            g.putBoolean("lento", s.aj.si("abrir_lento") && !s.descartado); g.putInt("lento_abre", s.aj.num("lento_abre")); g.putInt("lento_cierra", s.aj.num("lento_cierra"));
            g.putInt("hasta", s.aj.num("abrir_hasta")); g.putBoolean("derecha", s.aj.si("ave_derecha"));
            setResultExtras(g);
        }
        setResultCode(s == null ? APAGADA : lista ? LISTA : SIN_IMAGEN);
    }
}
