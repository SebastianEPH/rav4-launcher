package pe.radio.rav4.lite;

import android.app.AlertDialog;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Handler;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.View;
import android.widget.ArrayAdapter;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/** Tema "Auto": el carro en 3D ({@link Carro3D}) con sus datos encima ({@link Tablero}) y, con un botón, la lista completa de lo que llega por el adaptador OBD2. */
final class Auto extends LinearLayout {
    private static final int TXT = 0xFFFFFFFF, DIM = 0x99FFFFFF, OFF = 0x55FFFFFF, VERDE = 0xFF30D158, AMBAR = 0xFFFFB020;
    private final Lite act;
    private final SharedPreferences prefs;
    private final Handler h = new Handler();
    private final float density;
    private final TextView estado, detalle, rpm, vel, marcha, temp, volt;
    private final Carro carro;
    private final Carro3D carro3d;
    private final Tablero tablero;
    private final LinearLayout vistas;
    private final FrameLayout escena;
    private final TextView cambiar;
    private final View pista;   // el fondo del Cockpit: también se usa detrás de la lista
    private TextView botonDemo;   // TEMPORAL, junto con Demo.java
    private Demo demo;
    private boolean activo;
    private volatile boolean viendo;
    private float bat = -1;
    private final LinearLayout cuerpo;
    private final Map<String, TextView> celdas = new HashMap<String, TextView>();

    /** `raiz`: la pantalla completa; el carro se dibuja al fondo de todo. */
    Auto(Lite a, SharedPreferences p, FrameLayout raiz, View pista) {
        super(a);
        act = a; prefs = p; this.pista = pista;
        density = getResources().getDisplayMetrics().density;
        setOrientation(VERTICAL);

        // estado de la conexión + botones
        LinearLayout top = new LinearLayout(a);
        top.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout ts = new LinearLayout(a);
        ts.setOrientation(VERTICAL);
        estado = txt("", 17, TXT, true);
        detalle = txt("", 12, DIM, false);
        detalle.setPadding(0, dp(4), 0, 0);
        ts.addView(estado);
        ts.addView(detalle);
        top.addView(ts, new LayoutParams(0, -2, 1f));
        cambiar = boton("", new OnClickListener() { public void onClick(View v) { prefs.edit().putBoolean("lista", !prefs.getBoolean("lista", false)).apply(); acomodar(); } });
        top.addView(cambiar);
        botonDemo = boton("Demo", new OnClickListener() { public void onClick(View v) { if (demo == null) elegirDemo(); else { demo = null; botonDemo.setText("Demo"); pintar(); } } });
        top.addView(botonDemo);
        top.addView(boton("Registro", new OnClickListener() { public void onClick(View v) { verRegistro(); } }));
        top.addView(boton("Adaptador", new OnClickListener() { public void onClick(View v) { elegir(); } }));
        addView(top, new LayoutParams(-1, dp(56)));

        carro3d = new Carro3D(a);
        raiz.addView(carro3d, 0, new FrameLayout.LayoutParams(-1, -1));
        escena = new FrameLayout(a);
        tablero = new Tablero(a);
        tablero.carro = carro3d;
        escena.addView(tablero, new FrameLayout.LayoutParams(-1, -1));
        vistas = new LinearLayout(a);
        vistas.setPadding(dp(5), dp(5), dp(5), dp(5));
        GradientDrawable vf = new GradientDrawable();
        vf.setColor(0x1FFFFFFF);
        vf.setCornerRadius(dp(19));
        vistas.setBackground(vf);
        String[] nombres = {"Automática", "Diagonal", "Frente", "Costado", "Atrás", "Arriba"};
        for (int i = 0; i < nombres.length; i++) {
            final int n = i;
            TextView t = txt(nombres[i], 16, DIM, false);
            t.setGravity(Gravity.CENTER);
            t.setPadding(dp(16), 0, dp(16), 0);
            t.setOnClickListener(new OnClickListener() { public void onClick(View v) { elegirVista(n); } });
            vistas.addView(t, new LayoutParams(-2, dp(50)));
        }
        escena.addView(vistas, new FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM | Gravity.RIGHT));
        addView(escena, new LayoutParams(-1, 0, 1f));
        elegirVista(0);

        cuerpo = new LinearLayout(a);
        addView(cuerpo, new LayoutParams(-1, 0, 1f));

        LinearLayout izq = card();
        carro = new Carro(a);
        izq.addView(carro, new LayoutParams(-1, -1));
        cuerpo.addView(izq, new LayoutParams(0, -1, 0.72f));

        LinearLayout der = new LinearLayout(a);
        der.setOrientation(VERTICAL);
        LayoutParams dl = new LayoutParams(0, -1, 1.6f);
        dl.leftMargin = dp(12);
        cuerpo.addView(der, dl);

        LinearLayout nums = card();
        nums.setOrientation(HORIZONTAL);
        rpm = numero(nums, "RPM"); vel = numero(nums, "KM/H"); marcha = numero(nums, "PALANCA");
        temp = numero(nums, "MOTOR °C"); volt = numero(nums, "BATERÍA V");
        der.addView(nums, new LayoutParams(-1, dp(108)));

        LinearLayout f1 = new LinearLayout(a), f2 = new LinearLayout(a);
        f1.addView(tarjeta("PUERTAS", "puerta_di", "Conductor", "puerta_dd", "Copiloto", "puerta_ti", "Trasera izquierda",
                "puerta_td", "Trasera derecha", "maletera", "Maletera", "seguros", "Seguros"), mitad(true));
        f1.addView(tarjeta("LUCES", "luz_posicion", "Posición", "luz_baja", "Bajas", "luz_alta", "Altas", "luz_niebla", "Neblineros",
                "luz_dia", "De día", "direccional", "Direccional", "emergencia", "Emergencia"), mitad(false));
        f2.addView(tarjeta("AIRE ACONDICIONADO", "ac", "Compresor", "ventilador", "Ventilador", "vent_nivel", "Nivel del ventilador",
                "ac_auto", "Modo AUTO", "recirculacion", "Recirculación", "desempanador", "Desempañador", "exterior", "Temperatura exterior"), mitad(true));
        f2.addView(tarjeta("CONDUCCIÓN", "llave", "Llave", "freno", "Pedal de freno", "freno_mano", "Freno de mano", "cinturon", "Cinturón",
                "volante", "Volante", "combustible", "Combustible", "km", "Kilometraje"), mitad(false));
        LayoutParams l1 = new LayoutParams(-1, 0, 1f), l2 = new LayoutParams(-1, 0, 1f);
        l1.topMargin = l2.topMargin = dp(12);
        der.addView(f1, l1);
        der.addView(f2, l2);
        acomodar();
    }

    private void elegirDemo() {
        new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle("Demo")
                .setItems(new String[]{"Recorrido completo: puertas, luces y manejo", "Probar el aviso de puertas encima de otra app"}, new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) {
                    if (i == 0) { demo = new Demo(); botonDemo.setText("Salir del demo"); pintar(); } else probarPuertas();
                } }).setNegativeButton("Cerrar", null).show();
    }

    private boolean[] marcadas = {true, false, false, false, false};

    private void probarPuertas() {
        if (!Aviso.permitido(act)) {
            new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle("Falta un permiso")
                    .setMessage("Para avisar encima de CarPlay y otras apps, activa \"Mostrar sobre otras apps\" para Órbita en la pantalla que se abrirá. Después vuelve y repite la prueba.")
                    .setPositiveButton("Abrir permiso", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { Aviso.pedirPermiso(act); } }).setNegativeButton("Cancelar", null).show();
            return;
        }
        new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle("¿Qué se abre? Luego entra a CarPlay y espera")
                .setMultiChoiceItems(Aviso.NOMBRES, marcadas, new DialogInterface.OnMultiChoiceClickListener() { public void onClick(DialogInterface x, int i, boolean si) { marcadas[i] = si; } })
                .setPositiveButton("En 5 segundos", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { probar(5); } })
                .setNeutralButton("En 15 segundos", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { probar(15); } })
                .setNegativeButton("Cancelar", null).show();
    }

    private void probar(int espera) {
        int m = 0;
        for (int i = 0; i < 5; i++) if (marcadas[i]) m |= 1 << i;
        if (m != 0) act.probar(m, espera);
    }

    /** Cambió una puerta: se dibuja ya, sin esperar el turno. Lo llama el hilo del adaptador. */
    void ya() { h.removeCallbacks(pinta); if (viendo) h.post(pinta); }

    private void elegirVista(int n) {
        for (int i = 0; i < vistas.getChildCount(); i++) {
            TextView t = (TextView) vistas.getChildAt(i);
            GradientDrawable g = new GradientDrawable();
            g.setColor(i == n ? 0xFFF2F5F7 : 0);
            g.setCornerRadius(dp(15));
            t.setBackground(g);
            t.setTextColor(i == n ? 0xFF0B1014 : DIM);
        }
        carro3d.vista(Carro3D.VISTAS[n]);
    }

    /** Carro en 3D o lista de datos, según lo último elegido. */
    private void acomodar() {
        boolean lista = prefs.getBoolean("lista", false);
        cuerpo.setVisibility(lista ? VISIBLE : GONE);
        escena.setVisibility(lista ? GONE : VISIBLE);
        carro3d.setVisibility(activo && !lista ? VISIBLE : GONE);
        pista.setVisibility(activo && !lista ? GONE : VISIBLE);
        cambiar.setText(lista ? "Carro 3D" : "Todos los datos");
    }

    /** Voltaje que da la radio: se usa mientras el adaptador no lo dé. */
    void respaldo(float voltios) { bat = voltios; }

    /** ¿Ese toque es para girar el carro? Entonces no cuenta como gesto de abrir las apps. */
    boolean enCarro(float x, float y) {
        if (!activo || escena.getVisibility() != VISIBLE) return false;
        int[] o = new int[2];
        escena.getLocationInWindow(o);
        return x >= o[0] && y >= o[1];
    }

    /** Con el cajón de apps encima no se dibuja el carro. */
    void tapar(boolean si) { carro3d.setTapado(si); }

    // ======================= encender / apagar =======================
    void encender() {
        activo = true;
        acomodar();
        ver(true);
    }

    /** Deja de dibujar; la conexión con el adaptador sigue, porque el Cockpit también la usa. */
    void apagar() { ver(false); activo = false; acomodar(); }

    /** Solo se redibuja mientras se ve. */
    void ver(boolean si) {
        viendo = si;
        h.removeCallbacks(pinta);
        if (si) { carro3d.despertar(); pinta.run(); } else carro3d.dormir();
    }

    private final Runnable pinta = new Runnable() { public void run() { pintar(); h.postDelayed(this, 100); } };

    // ======================= pantalla =======================
    private void pintar() {
        Obd o = act.obd;
        if (o == null) return;
        if (demo != null) demo.avanzar();
        boolean prueba = act.prueba != null, vivo = prueba || demo != null || o.fase == Obd.VIVO;
        poner(estado, "●  " + (prueba ? "Prueba de puertas" : demo != null ? "Modo demo: " + demo.texto : o.mensaje), prueba || demo != null ? AMBAR : vivo ? VERDE : o.fase == Obd.BUSCANDO ? 0xFFFF6B60 : AMBAR);
        long hace = o.ultima == 0 ? -1 : (SystemClock.elapsedRealtime() - o.ultima) / 1000;
        String d = o.nombre;
        if (vivo) d += " · " + o.porSegundo + " mensajes por segundo";
        else if (hace >= 0) d += " · última lectura hace " + (hace < 60 ? hace + " s" : hace / 60 + " min") + " (los datos de abajo son de ese momento)";
        if (o.reconexiones > 0) d += " · reconexiones: " + o.reconexiones;
        poner(detalle, prueba || demo != null ? "Datos de ejemplo, no son de tu carro" : d, DIM);
        Map<String, Object> v = prueba ? act.prueba.v : demo != null ? demo.v : o.v;
        if (escena.getVisibility() == VISIBLE) {
            float vel = vivo && v.get("velocidad") instanceof Number ? ((Number) v.get("velocidad")).floatValue() : 0;
            carro3d.actualizar(v, vivo, vel, demo == null && o.fase == Obd.REPOSO);
            tablero.poner(v, vivo, vel, bat, carro3d.error.isEmpty() ? "" : "Esta radio no pudo dibujar el carro en 3D. Los datos siguen en vivo");
            return;
        }
        cuerpo.setAlpha(vivo ? 1f : 0.45f);
        num(rpm, v.get("rpm")); num(vel, v.get("velocidad")); num(marcha, v.get("marcha")); num(temp, v.get("temp_motor")); num(volt, v.get("voltaje"));
        for (String k : new String[]{"puerta_di", "puerta_dd", "puerta_ti", "puerta_td", "maletera"}) si(v, k, "Abierta", "Cerrada");
        si(v, "seguros", "Puestos", "Quitados");
        for (String k : new String[]{"luz_posicion", "luz_baja", "luz_alta", "luz_niebla", "luz_dia", "emergencia"}) si(v, k, "Encendidas", "Apagadas");
        for (String k : new String[]{"ac", "ventilador", "ac_auto", "recirculacion"}) si(v, k, "Encendido", "Apagado");
        Object del = v.get("desempanador"), tras = v.get("desemp_tras");
        boolean d1 = Boolean.TRUE.equals(del), d2 = Boolean.TRUE.equals(tras);
        celda("desempanador", del == null ? null : d1 && d2 ? "Los dos" : d1 ? "Delantero" : d2 ? "Trasero" : "Apagado", d1 || d2);
        si(v, "freno", "Pisado", "Suelto"); si(v, "freno_mano", "Puesto", "Suelto"); si(v, "cinturon", "Suelto", "Abrochado");
        Object x = v.get("direccional");
        celda("direccional", x, x != null && !x.equals("Apagada"));
        x = v.get("llave"); celda("llave", x, "ON".equals(x));
        x = v.get("vent_nivel"); celda("vent_nivel", x, x != null && (Integer) x > 0);
        x = v.get("exterior"); celda("exterior", x == null ? null : x + " °C", false);
        x = v.get("volante"); celda("volante", x == null ? null : x + "°", false);
        x = v.get("combustible"); celda("combustible", x == null ? null : x + " L", false);
        x = v.get("km"); celda("km", x == null ? null : String.format(Locale.US, "%,d km", (Integer) x), false);
        carro.poner(v, vivo);
    }

    private void num(TextView t, Object x) { poner(t, x == null ? "—" : String.valueOf(x), x == null ? OFF : TXT); }

    private void si(Map<String, Object> v, String k, String a, String b) {
        Object x = v.get(k);
        celda(k, x == null ? null : (Boolean) x ? a : b, Boolean.TRUE.equals(x));
    }

    /** Raya = ese dato todavía no llegó del carro. */
    private void celda(String k, Object x, boolean activo) { poner(celdas.get(k), x == null ? "—" : String.valueOf(x), x == null ? OFF : activo ? AMBAR : TXT); }

    private static void poner(TextView t, String s, int color) {
        if (!s.contentEquals(t.getText())) t.setText(s);
        if (t.getCurrentTextColor() != color) t.setTextColor(color);
    }

    private TextView numero(LinearLayout fila, String nombre) {
        LinearLayout c = new LinearLayout(act);
        c.setOrientation(VERTICAL);
        c.setGravity(Gravity.CENTER);
        TextView t = txt("—", 34, OFF, true), l = txt(nombre, 11, DIM, true);
        t.setSingleLine(true);
        l.setPadding(0, dp(6), 0, 0);
        t.setGravity(Gravity.CENTER); l.setGravity(Gravity.CENTER);
        c.addView(t, new LayoutParams(-1, -2));
        c.addView(l, new LayoutParams(-1, -2));
        fila.addView(c, new LayoutParams(0, -1, 1f));
        return t;
    }

    private View tarjeta(String titulo, String... kv) {
        LinearLayout c = card();
        TextView t = txt(titulo, 12, Gfx.ACC, true);
        t.setPadding(0, 0, 0, dp(4));
        c.addView(t);
        for (int i = 0; i < kv.length; i += 2) {
            LinearLayout f = new LinearLayout(act);
            f.setGravity(Gravity.CENTER_VERTICAL);
            f.addView(txt(kv[i + 1], 15, DIM, false), new LayoutParams(0, -2, 1f));
            TextView v = txt("—", 16, OFF, true);
            celdas.put(kv[i], v);
            f.addView(v);
            c.addView(f, new LayoutParams(-1, 0, 1f));
        }
        return c;
    }

    private LayoutParams mitad(boolean hueco) {
        LayoutParams l = new LayoutParams(0, -1, 1f);
        if (hueco) l.rightMargin = dp(12);
        return l;
    }

    private LinearLayout card() {
        LinearLayout c = new LinearLayout(act);
        c.setOrientation(VERTICAL);
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xD10E1016);
        g.setCornerRadius(dp(20));
        g.setStroke(1, 0x2900E5FF);
        c.setBackground(g);
        c.setPadding(dp(16), dp(12), dp(16), dp(10));
        return c;
    }

    private TextView boton(String s, OnClickListener f) {
        TextView t = txt(s, 14, Gfx.ACC, true);
        t.setPadding(dp(16), dp(12), dp(16), dp(12));
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xD10E1016);
        g.setCornerRadius(dp(14));
        g.setStroke(dp(1), 0x6600E5FF);
        t.setBackground(g);
        t.setOnClickListener(f);
        LayoutParams l = new LayoutParams(-2, -2);
        l.leftMargin = dp(10);
        t.setLayoutParams(l);
        return t;
    }

    private TextView txt(String s, float sp, int color, boolean bold) {
        TextView t = new TextView(act);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setIncludeFontPadding(false);
        return t;
    }

    private int dp(float x) { return Math.round(x * density); }

    // ======================= registro =======================
    private void verRegistro() {
        final TextView t = txt("", 13, TXT, false);
        t.setTypeface(Typeface.MONOSPACE);
        t.setPadding(dp(20), dp(12), dp(20), dp(12));
        ScrollView s = new ScrollView(act);
        s.addView(t);
        final Runnable r = new Runnable() { public void run() { if (act.obd != null) t.setText(carro3d.resumen() + "\n\n" + act.obd.textoRegistro()); h.postDelayed(this, 1000); } };
        AlertDialog d = new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle("Registro del adaptador")
                .setView(s).setPositiveButton("Cerrar", null).create();
        d.setOnDismissListener(new DialogInterface.OnDismissListener() { public void onDismiss(DialogInterface x) { h.removeCallbacks(r); } });
        d.show();
        r.run();
    }

    // ======================= elegir y emparejar =======================
    private void elegir() {
        final BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
        if (bt == null) {
            new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle("Sin Bluetooth para las apps")
                    .setMessage("Android no ofrece ningún Bluetooth. En esta radio puede ir por un módulo aparte que solo usa el teléfono; en ese caso hace falta un adaptador OBD por USB o WiFi.")
                    .setPositiveButton("Cerrar", null).show();
            return;
        }
        // Android no deja buscar equipos Bluetooth sin el permiso de ubicación aproximada. No se usa para nada más
        if (Build.VERSION.SDK_INT >= 23 && act.checkSelfPermission("android.permission.ACCESS_COARSE_LOCATION") != PackageManager.PERMISSION_GRANTED)
            act.requestPermissions(new String[]{"android.permission.ACCESS_COARSE_LOCATION"}, 2);
        // conectarse y buscar a la vez se estorban: se detiene la conexión mientras se elige
        act.desconectar();
        final List<BluetoothDevice> lista = new ArrayList<BluetoothDevice>();
        final ArrayAdapter<String> filas = new ArrayAdapter<String>(act, android.R.layout.simple_list_item_1);
        for (BluetoothDevice d : bt.getBondedDevices()) agregar(lista, filas, d);
        final BroadcastReceiver rx = new BroadcastReceiver() {
            public void onReceive(Context c, Intent i) {
                if (BluetoothAdapter.ACTION_STATE_CHANGED.equals(i.getAction())) {
                    if (bt.isEnabled()) { for (BluetoothDevice d : bt.getBondedDevices()) agregar(lista, filas, d); bt.startDiscovery(); }
                } else agregar(lista, filas, (BluetoothDevice) i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE));
            }
        };
        IntentFilter f = new IntentFilter(BluetoothDevice.ACTION_FOUND);
        f.addAction(BluetoothDevice.ACTION_NAME_CHANGED);
        f.addAction(BluetoothAdapter.ACTION_STATE_CHANGED);
        act.registerReceiver(rx, f);
        if (bt.isEnabled()) bt.startDiscovery(); else bt.enable();
        AlertDialog d = new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert)
                .setTitle("Elige el adaptador OBD (buscando…)")
                .setAdapter(filas, new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) {
                    BluetoothDevice e = lista.get(i);
                    prefs.edit().putString("obd.mac", e.getAddress()).apply();
                    bt.cancelDiscovery();
                    if (e.getBondState() == BluetoothDevice.BOND_NONE) emparejar(e);
                } })
                .setNeutralButton("Detectar solo", new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { prefs.edit().remove("obd.mac").apply(); } })
                .setNegativeButton("Cerrar", null).create();
        d.setOnDismissListener(new DialogInterface.OnDismissListener() { public void onDismiss(DialogInterface x) {
            act.unregisterReceiver(rx);
            bt.cancelDiscovery();
            act.conectar();
        } });
        d.show();
    }

    private void agregar(List<BluetoothDevice> lista, ArrayAdapter<String> filas, BluetoothDevice d) {
        if (d == null || d.getName() == null) return;
        String s = (Obd.esObd(d) ? "★ " : "") + d.getName() + (d.getBondState() == BluetoothDevice.BOND_BONDED ? "  ·  emparejado" : "") + "\n" + d.getAddress();
        int i = lista.indexOf(d);
        if (i >= 0) return;
        if (Obd.esObd(d)) { lista.add(0, d); filas.insert(s, 0); } else { lista.add(d); filas.add(s); }
    }

    /** Empareja el equipo elegido y contesta el PIN de estos adaptadores (1234). */
    private void emparejar(final BluetoothDevice e) {
        final BroadcastReceiver rx = new BroadcastReceiver() {
            public void onReceive(Context c, Intent i) {
                if (!e.equals(i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE))) return;
                if (i.getIntExtra(BluetoothDevice.EXTRA_PAIRING_VARIANT, -1) != BluetoothDevice.PAIRING_VARIANT_PIN) return;
                try { if (e.setPin("1234".getBytes("UTF-8"))) abortBroadcast(); } catch (Exception x) { }
            }
        };
        IntentFilter f = new IntentFilter(BluetoothDevice.ACTION_PAIRING_REQUEST);
        f.setPriority(IntentFilter.SYSTEM_HIGH_PRIORITY - 1);
        act.registerReceiver(rx, f);
        h.postDelayed(new Runnable() { public void run() { act.unregisterReceiver(rx); } }, 60000);
        e.createBond();
    }

    // ======================= el carro desde arriba, con el frente hacia arriba =======================
    static final class Carro extends View {
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF r = new RectF();
        private final Path path = new Path();
        private final float[] abre = new float[5];   // di, dd, ti, td, maletera: 0 cerrada, 1 abierta
        private static final String[] PUERTAS = {"puerta_di", "puerta_dd", "puerta_ti", "puerta_td", "maletera"};
        private Map<String, Object> v = new HashMap<String, Object>();
        private boolean vivo;
        private String antes = "";

        Carro(Context c) { super(c); }

        void poner(Map<String, Object> nuevos, boolean vivo) {
            v = nuevos; this.vivo = vivo;
            StringBuilder s = new StringBuilder().append(vivo);
            for (String k : new String[]{"puerta_di", "puerta_dd", "puerta_ti", "puerta_td", "maletera", "luz_posicion", "luz_baja", "luz_alta",
                    "luz_niebla", "luz_dia", "direccional", "emergencia", "freno", "seguros", "marcha"}) s.append(v.get(k)).append(',');
            if (parpadea()) s.append(SystemClock.uptimeMillis() / 400 % 2);
            if (!s.toString().equals(antes)) { antes = s.toString(); invalidate(); }
        }

        private boolean on(String k) { return Boolean.TRUE.equals(v.get(k)); }
        private boolean parpadea() { return vivo && (on("emergencia") || "Izquierda".equals(v.get("direccional")) || "Derecha".equals(v.get("direccional"))); }

        @Override protected void onDraw(Canvas c) {
            float w = getWidth(), alto = getHeight(), u = Math.min(alto / 6.6f, w / 4.1f);   // u ≈ 1 m
            float cx = w / 2f, y0 = alto / 2f - 2.0f * u, y1 = y0 + 4.5f * u, mx = 0.92f * u;
            float iz = cx - mx, de = cx + mx;

            // haces de luz
            float haz = on("luz_alta") ? 1.15f : on("luz_baja") ? 0.75f : on("luz_posicion") || on("luz_dia") ? 0.3f : 0;
            if (haz > 0) for (int s = -1; s <= 1; s += 2) {
                float fx = cx + s * 0.62f * u, top = y0 - haz * u;
                path.reset();
                path.moveTo(fx - 0.18f * u, y0 + 0.1f * u); path.lineTo(fx - 0.45f * u, top); path.lineTo(fx + 0.45f * u, top); path.lineTo(fx + 0.18f * u, y0 + 0.1f * u); path.close();
                p.setStyle(Paint.Style.FILL);
                p.setShader(new LinearGradient(0, y0, 0, top, on("luz_alta") ? 0xCCBFE3FF : 0xAAFFF3C4, 0, Shader.TileMode.CLAMP));
                c.drawPath(path, p);
                p.setShader(null);
            }

            // ruedas
            p.setStyle(Paint.Style.FILL);
            p.setColor(0xFF05060A);
            for (int s = -1; s <= 1; s += 2) for (int k = 0; k < 2; k++) {
                float x = cx + s * mx * 0.98f, y = y0 + (k == 0 ? 0.9f : 3.5f) * u;
                r.set(x - 0.12f * u, y - 0.34f * u, x + 0.12f * u, y + 0.34f * u);
                c.drawRoundRect(r, 0.08f * u, 0.08f * u, p);
            }

            // carrocería, vidrios y techo
            r.set(iz, y0, de, y1);
            p.setShader(new LinearGradient(iz, 0, de, 0, new int[]{0xFF59606C, 0xFF9AA2AF, 0xFF59606C}, null, Shader.TileMode.CLAMP));
            c.drawRoundRect(r, 0.45f * u, 0.45f * u, p);
            p.setShader(null);
            p.setColor(0xFF10151F);
            path.reset();
            path.moveTo(cx - 0.62f * u, y0 + 1.6f * u); path.lineTo(cx - 0.76f * u, y0 + 1.12f * u); path.quadTo(cx, y0 + 0.92f * u, cx + 0.76f * u, y0 + 1.12f * u); path.lineTo(cx + 0.62f * u, y0 + 1.6f * u); path.close();
            c.drawPath(path, p);
            r.set(cx - 0.8f * u, y0 + 1.6f * u, cx + 0.8f * u, y0 + 3.85f * u);
            c.drawRoundRect(r, 0.12f * u, 0.12f * u, p);
            r.set(cx - 0.62f * u, y0 + 1.62f * u, cx + 0.62f * u, y0 + 3.75f * u);
            p.setColor(0xFF858D9A);
            c.drawRoundRect(r, 0.14f * u, 0.14f * u, p);
            r.set(cx - 0.6f * u, y0 + 3.92f * u, cx + 0.6f * u, y0 + 4.18f * u);
            p.setColor(0xFF10151F);
            c.drawRoundRect(r, 0.08f * u, 0.08f * u, p);

            // puertas: giran en la bisagra (delante) al abrirse
            boolean mueve = false;
            for (int i = 0; i < 5; i++) {
                float meta = on(PUERTAS[i]) ? 1 : 0;
                abre[i] += (meta - abre[i]) * 0.25f;
                if (Math.abs(meta - abre[i]) < 0.01f) abre[i] = meta; else mueve = true;
                boolean sabe = v.get(PUERTAS[i]) != null;
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeCap(Paint.Cap.ROUND);
                p.setStrokeWidth(0.1f * u);
                p.setColor(!sabe ? 0x44FFFFFF : meta > 0 ? AMBAR : 0xFFD5DAE2);
                if (i < 4) {
                    boolean izq = i % 2 == 0;
                    float bx = izq ? iz + 0.03f * u : de - 0.03f * u, by = y0 + (i < 2 ? 1.35f : 2.42f) * u;
                    c.save();
                    c.rotate((izq ? 1 : -1) * 58 * abre[i], bx, by);
                    c.drawLine(bx, by, bx, by + 0.98f * u, p);
                    c.restore();
                } else {
                    float y = y1 - 0.06f * u + 0.5f * u * abre[i];
                    c.drawLine(cx - 0.6f * u, y, cx + 0.6f * u, y, p);
                    if (abre[i] > 0.05f) { p.setStrokeWidth(0.04f * u); c.drawLine(cx - 0.6f * u, y1 - 0.1f * u, cx - 0.6f * u, y, p); c.drawLine(cx + 0.6f * u, y1 - 0.1f * u, cx + 0.6f * u, y, p); }
                }
            }

            // faros, neblineros, stop, retroceso y direccionales
            p.setStyle(Paint.Style.FILL);
            boolean pos = on("luz_posicion"), cambia = parpadea() && SystemClock.uptimeMillis() / 400 % 2 == 0;
            for (int s = -1; s <= 1; s += 2) {
                faro(c, cx + s * 0.62f * u, y0 + 0.16f * u, 0.2f * u, haz > 0 ? 0xFFFFFFFF : 0xFF3A404B);
                if (on("luz_niebla")) faro(c, cx + s * 0.4f * u, y0 + 0.04f * u, 0.09f * u, 0xFFFFE08A);
                faro(c, cx + s * 0.76f * u, y1 - 0.2f * u, 0.15f * u, on("freno") ? 0xFFFF2B20 : pos ? 0xFFB3261E : 0xFF4A2224);
                if ("R".equals(v.get("marcha"))) faro(c, cx + s * 0.5f * u, y1 - 0.2f * u, 0.09f * u, 0xFFFFFFFF);
                boolean dir = on("emergencia") || (s < 0 ? "Izquierda" : "Derecha").equals(v.get("direccional"));
                if (dir && cambia) { faro(c, cx + s * 0.88f * u, y0 + 0.3f * u, 0.17f * u, 0xFFFF9F0A); faro(c, cx + s * 0.88f * u, y1 - 0.42f * u, 0.17f * u, 0xFFFF9F0A); }
            }

            // resumen en palabras
            String t;
            int abiertas = 0, sin = 0;
            for (String k : PUERTAS) { if (v.get(k) == null) sin++; else if (on(k)) abiertas++; }
            if (sin == 5) t = "Puertas: sin datos todavía";
            else t = abiertas == 0 ? "Todo cerrado" + (on("seguros") ? " y con seguro" : "") : abiertas == 1 ? "1 abierta" : abiertas + " abiertas";
            p.setColor(abiertas > 0 ? AMBAR : DIM);
            p.setTextAlign(Paint.Align.CENTER);
            p.setTextSize(15 * getResources().getDisplayMetrics().density);
            c.drawText(t, cx, alto - 4 * getResources().getDisplayMetrics().density, p);
            if (mueve) postInvalidateOnAnimation();
        }

        private void faro(Canvas c, float x, float y, float rad, int color) {
            p.setColor((color & 0xFFFFFF) | 0x44000000);
            c.drawCircle(x, y, rad * 1.5f, p);
            p.setColor(color);
            c.drawOval(x - rad, y - rad * 0.6f, x + rad, y + rad * 0.6f, p);
        }
    }
}
