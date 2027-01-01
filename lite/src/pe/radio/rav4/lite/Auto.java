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
import android.graphics.Paint;
import android.graphics.Path;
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
import android.widget.TextView;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/** Tema "Auto": el carro en 3D ({@link Carro3D}) con sus datos encima ({@link Tablero}) y un ícono OBD2 para elegir el adaptador. */
final class Auto extends LinearLayout {
    private static final int TXT = 0xFFFFFFFF, DIM = 0x99FFFFFF, VERDE = 0xFF30D158, AMBAR = 0xFFFFB020;
    private final Lite act;
    private final SharedPreferences prefs;
    private final Handler h = new Handler();
    private final float density;
    private final TextView estado, detalle;
    private final IconoObd icono;
    private final Clima clima;
    private final Carro3D carro3d;
    private final Tablero tablero;
    private final LinearLayout vistas;
    private final FrameLayout escena;
    private final View pista;   // el fondo del Cockpit
    private boolean activo;
    private volatile boolean viendo;
    private float bat = -1;
    private long medido;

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
        top.addView(ts, new LayoutParams(dp(300), -2));
        clima = new Clima(a);
        top.addView(clima, new LayoutParams(0, -1, 1f));
        if (act.extra != null) act.extra.montar(act, this, top);
        icono = new IconoObd(a);
        icono.setOnClickListener(new OnClickListener() { public void onClick(View v) { elegir(); } });
        LayoutParams il = new LayoutParams(dp(60), dp(48));
        il.leftMargin = dp(10);
        top.addView(icono, il);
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

        acomodar();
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

    /** El carro 3D tapa la carretera del Cockpit: solo se dibuja uno de los dos. */
    private void acomodar() {
        carro3d.setVisibility(activo ? VISIBLE : GONE);
        pista.setVisibility(activo ? GONE : VISIBLE);
    }

    /** Voltaje que da la radio: se usa mientras el adaptador no lo dé. */
    void respaldo(float voltios) { bat = voltios; }

    /** ¿Ese toque es para girar el carro? Entonces no cuenta como gesto de abrir las apps. */
    boolean enCarro(float x, float y) {
        if (!activo) return false;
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

    /** Panel del sistema (volumen, brillo) o un diálogo encima: se congela el dibujo para no quitarle el procesador a la radio. */
    void quieto(boolean si) {
        if (!viendo) return;
        h.removeCallbacks(pinta);
        carro3d.setTapado(si);
        if (!si) pinta.run();
    }

    private final Runnable pinta = new Runnable() { public void run() { pintar(); h.postDelayed(this, 100); } };

    // ======================= pantalla =======================
    void pintar() {
        Obd o = act.obd;
        if (o == null) return;
        Map<String, Object> otro = act.extra == null ? null : act.extra.datos();   // null: se muestra lo que dice el carro
        boolean vivo = otro != null || o.fase == Obd.VIVO;
        int color = otro != null ? AMBAR : vivo ? VERDE : o.fase == Obd.BUSCANDO ? 0xFFFF6B60 : AMBAR;
        poner(estado, "●  " + (otro != null ? act.extra.titulo() : o.mensaje), color);
        icono.color(color);
        long hace = o.ultima == 0 ? -1 : (SystemClock.elapsedRealtime() - o.ultima) / 1000;
        String d = o.nombre;
        if (vivo) d += " · " + o.porSegundo + " mensajes por segundo";
        else if (hace >= 0) d += " · última lectura hace " + (hace < 60 ? hace + " s" : hace / 60 + " min") + " (los datos de abajo son de ese momento)";
        if (o.reconexiones > 0) d += " · reconexiones: " + o.reconexiones;
        poner(detalle, otro != null ? act.extra.detalle() : d, DIM);
        Map<String, Object> v = otro != null ? otro : o.v;
        float vel = vivo && v.get("velocidad") instanceof Number ? ((Number) v.get("velocidad")).floatValue() : 0;
        carro3d.actualizar(v, vivo, vel, otro == null && o.fase == Obd.REPOSO);
        clima.poner(v, vivo);
        tablero.poner(v, vivo, vel, bat, carro3d.error.isEmpty() ? "" : "Esta radio no pudo dibujar el carro en 3D. Los datos siguen en vivo");
        long t = SystemClock.elapsedRealtime();
        if (t - medido > 60000) { if (medido > 0) o.anotar(carro3d.resumen()); medido = t; }   // al archivo, para revisar después cómo anduvo en la radio
    }

    private static void poner(TextView t, String s, int color) {
        if (!s.contentEquals(t.getText())) t.setText(s);
        if (t.getCurrentTextColor() != color) t.setTextColor(color);
    }

    TextView boton(String s, OnClickListener f) {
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

    // ======================= elegir y emparejar =======================
    private void elegir() {
        final BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
        if (bt == null && Version.EQUIPOS != null) {   // vista previa: el emulador no tiene Bluetooth
            new AlertDialog.Builder(act, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle("Elige el adaptador OBD (buscando…)")
                    .setItems(Version.EQUIPOS, null).setNeutralButton("Detectar solo", null).setNegativeButton("Cerrar", null).show();
            return;
        }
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

    /** Conector OBD2 (16 pines). El color dice cómo va la conexión; al tocarlo se elige el adaptador. */
    private static final class IconoObd extends View {
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path path = new Path();
        private int color = AMBAR;

        IconoObd(Context c) { super(c); setContentDescription("Elegir adaptador OBD2"); }

        void color(int c) { if (c != color) { color = c; invalidate(); } }

        @Override protected void onDraw(Canvas c) {
            float u = getWidth() / 60f;   // dibujado en una cuadrícula de 60 × 48
            p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(2.4f * u); p.setStrokeJoin(Paint.Join.ROUND); p.setColor(color);
            path.reset();
            path.moveTo(9 * u, 5 * u); path.lineTo(51 * u, 5 * u); path.lineTo(46 * u, 28 * u); path.lineTo(14 * u, 28 * u); path.close();
            c.drawPath(path, p);
            p.setStyle(Paint.Style.FILL);
            for (int f = 0; f < 2; f++) for (int i = 0; i < 8; i++) {
                float x = (30 + (i - 3.5f) * (f == 0 ? 4.3f : 3.6f)) * u, y = (f == 0 ? 10 : 18.5f) * u;
                c.drawRect(x - 0.95f * u, y, x + 0.95f * u, y + 5 * u, p);
            }
            p.setTextAlign(Paint.Align.CENTER); p.setTypeface(Typeface.DEFAULT_BOLD); p.setTextSize(12.5f * u);
            c.drawText("OBD2", 30 * u, 44 * u, p);
        }
    }
}
