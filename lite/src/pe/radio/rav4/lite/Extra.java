package pe.radio.rav4.lite;

import android.widget.LinearLayout;

import java.util.Map;

/** Enganche para lo que solo trae la versión QA (carpeta lite/qa). La productiva no compila esa carpeta: ahí {@link Version#extra()} es null. */
abstract class Extra {
    /** Agrega sus botones a la barra del tema Auto. */
    abstract void montar(Lite act, Auto auto, LinearLayout barra);
    /** Datos que reemplazan a los del carro en la pantalla; null = los del carro. */
    abstract Map<String, Object> datos();
    /** Lo mismo para el aviso de puertas encima de otras apps. */
    abstract Map<String, Object> puertas();
    /** true: el aviso sale aunque se esté viendo el launcher. */
    abstract boolean siempre();
    abstract String titulo();
    abstract String detalle();
    abstract void soltar();
}
