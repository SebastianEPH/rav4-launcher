package pe.radio.rav4.lite;

import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothSocket;
import android.content.Context;
import android.os.Build;
import android.os.SystemClock;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Adaptador OBD2 Bluetooth (ELM327, probado en la Mac con un Vgate iCar Pro 2S). Misma forma de trabajar que ../rav4-scanner:
 * una sola conexión siempre abierta, escuchando el bus CAN (ATMA) casi todo el tiempo y con preguntas cortas en medio.
 * Nunca queda callado (con el carro apagado pide el voltaje cada medio segundo) y, si la conexión se cae, la vuelve a abrir solo.
 * Todo corre en su propio hilo; la pantalla solo lee {@link #v}.
 */
final class Obd implements Runnable {
    static final int BUSCANDO = 0, CONECTANDO = 1, APAGADO = 2, VIVO = 3, REPOSO = 4;
    static final String[] NOMBRES = {"vlink", "v-link", "vgate", "icar", "obd", "elm"};
    private static final UUID SPP = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB");
    /** Mensajes con el número de serie del carro: no se guardan en el registro. */
    private static final String PRIVADOS = " 580 581 582 63C 63D 63E ";

    /** Últimos valores leídos (Integer, Float, Boolean o String). Se conservan si se corta, la pantalla los atenúa. */
    final Map<String, Object> v = new ConcurrentHashMap<String, Object>();
    volatile int fase = BUSCANDO;
    volatile String mensaje = "Buscando el adaptador";
    volatile String nombre = "";
    volatile long ultima = 0;          // elapsedRealtime del último mensaje del carro
    volatile int porSegundo = 0, reconexiones = 0;

    private final Context ctx;
    private final android.content.SharedPreferences prefs;
    private volatile boolean sigue = true;
    private volatile Closer enlace;
    private OutputStream out;
    private final StringBuilder buf = new StringBuilder();   // también es el candado del lector
    private boolean cerrado;
    private String formato = "", modulo = "";
    private int cuenta = 0; private long cuentaT = 0;
    private final Set<String> vistos = new HashSet<String>();
    private final Map<String, String> crudo = new TreeMap<String, String>();
    private final Map<String, Long> anotado = new HashMap<String, Long>();
    private final Object registro = new Object();   // candado del archivo
    private FileWriter archivo; private long escrito = 0;

    private interface Closer { void close() throws IOException; }

    Obd(Context c, android.content.SharedPreferences p) { ctx = c.getApplicationContext(); prefs = p; }

    void iniciar() { new Thread(this, "obd").start(); }

    void parar() { sigue = false; synchronized (pausa) { pausa.notifyAll(); } cerrar(); }

    private final Object pausa = new Object();
    private volatile boolean pausado = false;

    /** Contacto apagado: corta la conexión y no vuelve a buscar hasta que se encienda, para no mantener despierto al adaptador. */
    void pausar(boolean si) {
        if (si == pausado) return;
        pausado = si;
        hito(si ? "Contacto apagado: se suelta el adaptador" : "Contacto encendido: se vuelve a buscar el adaptador");
        if (!si) insistir();
        if (si) cerrar(); else synchronized (pausa) { pausa.notifyAll(); }
    }

    private volatile boolean prisa;   // hay que intentarlo ya, sin terminar la espera
    private volatile boolean descansa;
    private long llamado;
    /** Hasta cuándo se insiste sin pausa: al encender, cada segundo sin datos se nota. Después se afloja, por si el adaptador no está puesto. */
    private volatile long apuro;
    private static final long INSISTE = 120000;
    private volatile long empezo;      // desde cuándo se lo está llamando
    private boolean apurado() { return SystemClock.elapsedRealtime() < apuro; }
    private void insistir() { empezo = SystemClock.elapsedRealtime(); apuro = empezo + INSISTE; }

    /** Lo importante de la conexión, también en registro.txt, que guarda muchos encendidos (obd.txt solo los dos últimos). */
    private void hito(String s) {
        anotar(s);
        if (Build.VERSION.SDK_INT >= 26) pe.radio.orbita360.Registro.anotar("obd: " + s);
    }
    private static String seg(long ms) { return String.format(Locale.US, "%.1f s", ms / 1000f); }

    /** La radio despertó o el carro encendió: se intenta de inmediato. Abrirle la conexión es lo que despierta al adaptador. */
    void despertar(String por) {
        long t = SystemClock.elapsedRealtime();
        if (fase == VIVO || fase == CONECTANDO || fase == APAGADO && !descansa || t - llamado < 4000) return;
        llamado = t;
        hito("A despertar el adaptador: " + por);
        if (!apurado()) insistir();
        prisa = true; pausado = false; descansa = false;
        synchronized (pausa) { pausa.notifyAll(); }
    }

    // ======================= rescate: cuando no responde, cada intento prueba algo distinto (Rescate) =======================
    /** Veces seguidas que conectó pero no contestó, y que ni siquiera conectó. */
    private int mudas, cerradas;
    /** Ya se probó todo y sigue mudo: solo queda desenchufarlo. Lo muestra la pantalla. */
    volatile boolean colgado;
    private volatile int orden;   // lo que pidió el dueño desde la pantalla
    private static final class Mudo extends IOException { Mudo(String m) { super(m); } }

    /** El dueño lo pide desde la pantalla: se corta lo que se esté haciendo y se hace ya. `que`: una de {@link Rescate}. */
    void pedir(int que) {
        hito("Pedido desde la pantalla: " + (que == Rescate.BLUETOOTH ? "reiniciar el Bluetooth" : que == Rescate.BUSCAR ? "buscarlo y emparejarlo de nuevo" : "conectar de nuevo"));
        mensaje = "Conectando de nuevo"; fase = BUSCANDO;
        orden = que == Rescate.NADA ? -1 : que; pausado = false; descansa = false; prisa = true;
        insistir();
        cerrar();
        synchronized (pausa) { pausa.notifyAll(); }
    }

    private void rescatar(int que) {
        BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
        if (que == Rescate.SOLTAR) {
            hito("Rescate: se lo suelta unos segundos para que se reinicie solo");
            dormir(mudas < Rescate.COLGADO ? 8000 : 15000);
        } else if (bt == null) return;
        else if (que == Rescate.BLUETOOTH) {
            hito("Rescate: se reinicia el Bluetooth de la radio");
            mensaje = "Reiniciando el Bluetooth de la radio";
            bt.disable();
            for (long t = SystemClock.elapsedRealtime(); sigue && bt.getState() != BluetoothAdapter.STATE_OFF && SystemClock.elapsedRealtime() - t < 10000; ) SystemClock.sleep(100);
            SystemClock.sleep(1000);
            bt.enable();   // abrir() espera a que esté listo
        } else if (que == Rescate.BUSCAR) {
            hito("Rescate: se lo busca de nuevo");
            try { esperarBluetooth(bt); } catch (IOException e) { return; }
            BluetoothDevice d = buscar(bt, true);
            hito(d == null ? "No está a la vista, o no se dejó emparejar" : "Está a la vista y emparejado de nuevo");
        }
    }

    /** ¿Hay un teléfono u otro equipo conectado por Bluetooth? */
    private static boolean otrosConectados() {
        BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
        if (bt != null) try {
            for (BluetoothDevice d : bt.getBondedDevices()) if (!esObd(d) && Boolean.TRUE.equals(BluetoothDevice.class.getMethod("isConnected").invoke(d))) return true;
        } catch (Exception e) { return true; }   // no se sabe: mejor no cortarle nada
        return false;
    }

    /** Espera, sin gastar, mientras el contacto esté apagado. */
    private void reposar() {
        synchronized (pausa) {
            while (pausado && sigue) {
                fase = REPOSO; mensaje = "Contacto apagado. Adaptador suelto para no gastar batería"; porSegundo = 0;
                try { pausa.wait(); } catch (InterruptedException e) { }
            }
        }
    }

    // ======================= ciclo: conectar, trabajar, reconectar =======================
    @Override public void run() {
        new Thread("obd-registro") { public void run() { abrirRegistro(); } }.start();   // recién encendida la radio, la memoria puede tardar: no se la espera
        insistir();
        hito("Se empieza a llamar al adaptador, a los " + seg(empezo) + " de encendida la radio");
        int fallas = 0;
        while (sigue) {
            if (pausado) { reposar(); fallas = 0; continue; }
            if (prisa) { prisa = false; fallas = 0; cerradas = 0; }
            int o = orden;
            if (o != 0) { orden = 0; mudas = 0; colgado = false; if (o > 0) rescatar(o); if (orden != 0) continue; }
            boolean abrio = false;
            int toca = Rescate.NADA;
            try {
                abrir();
                abrio = true;
                fase = CONECTANDO; if (!colgado) mensaje = "Preparando el adaptador";
                preparar();
                hito("Adaptador listo en " + seg(SystemClock.elapsedRealtime() - empezo) + (fallas == 0 ? "" : ", al intento " + (fallas + 1)));
                fallas = 0; cerradas = 0; colgado = false; estrena = true;
                trabajar();
            } catch (Exception e) {
                if (!sigue) break;
                if (pausado || orden != 0) continue;   // se soltó a propósito
                if (descansa) { descansar(); fallas = 0; continue; }
                fallas++;
                if (abrio) { reconexiones++; mensaje = "Se cortó la conexión. Reconectando"; }
                fase = BUSCANDO;
                String que = (abrio ? "Conexión perdida: " : "Sin conexión: ") + e.getMessage();
                if (abrio) insistir();
                if (abrio || fallas <= 5) hito(que); else anotar(que);
                if (e instanceof Mudo) {
                    mudas++; cerradas = 0; toca = Rescate.mudo(mudas, otrosConectados());
                    colgado = mudas >= Rescate.COLGADO;
                    if (mudas == Rescate.COLGADO) hito("Colgado: conecta pero no contesta a nada. Hay que desenchufarlo");
                    mensaje = colgado ? "OBD2 colgado: desenchúfalo y enchúfalo" : "El OBD2 no responde. Reintentando";
                } else if (!abrio) {
                    toca = Rescate.cerrado(++cerradas, otrosConectados());
                    if (cerradas >= 8) colgado = false;   // ya ni conecta: lo desenchufaron o se durmió
                }
            } finally { cerrar(); }
            if (toca != Rescate.NADA && !pausado && !prisa) rescatar(toca);
            // Un adaptador dormido despierta a fuerza de llamarlo: recién encendido se lo llama sin descanso; después, cada 3 segundos y sin rendirse
            if (!pausado && apurado()) dormir(250);
            else if (!pausado) { if (actual != null && fallas % 2 == 1) try { actual.fetchUuidsWithSdp(); } catch (RuntimeException x) { } dormir(3000); }
        }
        cerrar();
        synchronized (registro) { final FileWriter w = archivo; archivo = null; if (w != null) lapiz.execute(new Runnable() { public void run() { try { w.close(); } catch (IOException e) { } } }); }
    }

    /** Sin el carro encendido no hay nada que oír: se suelta para que el adaptador se duerma, y se vuelve a probar cada tanto o apenas algo avise. */
    private void descansar() {
        cerrar();
        fase = REPOSO; mensaje = "Carro apagado. El adaptador descansa y se despierta solo al encender"; porSegundo = 0;
        anotar("Carro apagado: se deja dormir al adaptador");
        long hasta = SystemClock.elapsedRealtime() + 60000;
        synchronized (pausa) { while (sigue && descansa && !pausado && SystemClock.elapsedRealtime() < hasta) try { pausa.wait(1000); } catch (InterruptedException e) { break; } }
        // si solo pasó el minuto, se asoma unos segundos a ver si ya hay carro
        asomado = descansa; descansa = false;
    }
    private boolean asomado;

    private static boolean emulador() { return Build.HARDWARE.equals("ranchu") || Build.HARDWARE.equals("goldfish"); }

    private void abrir() throws IOException {
        InputStream in;
        if (Version.QA && emulador()) {   // en el emulador no hay Bluetooth: carro simulado de ../rav4-scanner por TCP en la Mac
            final Socket s = new Socket();
            enlace = new Closer() { public void close() throws IOException { s.close(); } };
            s.connect(new InetSocketAddress("10.0.2.2", 35000), 3000);
            in = s.getInputStream(); out = s.getOutputStream(); nombre = "V-LINK";   // como el adaptador real: la pantalla queda igual a la productiva
        } else {
            BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
            if (bt == null) throw falla("Android no ve ningún Bluetooth en esta radio");
            esperarBluetooth(bt);
            BluetoothDevice d = emparejado(bt);
            if (d == null) d = buscar(bt, false);
            if (d == null) throw falla("No encuentro el adaptador OBD2. Revisa que esté enchufado y con el contacto puesto");
            nombre = d.getName() != null ? d.getName() : prefs.getString("obd.nombre", "el adaptador OBD2");
            if (!colgado) mensaje = "Conectando con " + nombre;
            actual = d;
            BluetoothSocket s = conectar(bt, d);
            in = s.getInputStream(); out = s.getOutputStream();
        }
        if (!sigue || pausado) throw new IOException("detenido");
        anotar("Conectado con " + nombre);
        synchronized (buf) { buf.setLength(0); cerrado = false; }
        leer(in, out);
    }

    /** Al encender el carro el launcher abre antes que el Bluetooth: se entra apenas esté listo, sin pausas fijas. */
    private void esperarBluetooth(BluetoothAdapter bt) throws IOException {
        if (bt.isEnabled()) return;
        long t0 = SystemClock.elapsedRealtime(), pedido = 0;
        hito("El Bluetooth todavía no está encendido: se espera");
        mensaje = "Encendiendo el Bluetooth";
        while (!bt.isEnabled()) {
            long t = SystemClock.elapsedRealtime();
            if (!sigue || pausado) throw new IOException("detenido");
            if (t - t0 > 90000) throw falla("El Bluetooth de Android está apagado");
            if (bt.getState() == BluetoothAdapter.STATE_OFF && (pedido == 0 || t - pedido > 3000)) { pedido = t; bt.enable(); }
            SystemClock.sleep(100);
        }
        hito("Bluetooth listo a los " + seg(SystemClock.elapsedRealtime() - t0));
    }

    private IOException falla(String m) { mensaje = m; return new IOException(m); }

    // ======================= encontrarlo solo: nunca se le pregunta al dueño cuál es =======================
    private int turno, llamadas;
    /** El último que funcionó; si no, el que ya esté emparejado. Con varios, se van turnando. */
    private BluetoothDevice emparejado(BluetoothAdapter bt) {
        if (prefs.getBoolean("obd.repetir", false)) return null;   // se le borró el emparejamiento y falta hacerlo de nuevo
        String bueno = prefs.getString("obd.bueno", "");
        // Ya se sabe cuál es: se lo llama directo por su dirección. Recién encendido, Android puede dar vacía la lista de emparejados, y buscarlo de nuevo cuesta 16 segundos
        if (BluetoothAdapter.checkBluetoothAddress(bueno) && ++llamadas % 4 != 0) return bt.getRemoteDevice(bueno);
        java.util.List<BluetoothDevice> l = new java.util.ArrayList<BluetoothDevice>();
        for (BluetoothDevice d : bt.getBondedDevices()) if (esObd(d)) { if (d.getAddress().equals(bueno)) l.add(0, d); else l.add(d); }
        return l.isEmpty() ? null : l.get(turno++ % l.size());
    }

    /** Lo busca, lo empareja con su clave (1234) y recién cuando termina lo devuelve: emparejar y conectar a la vez se estorban. */
    private BluetoothDevice buscar(final BluetoothAdapter bt, boolean rehacer) {
        final Object aviso = new Object();
        final BluetoothDevice[] hallado = new BluetoothDevice[1];
        final boolean[] fin = new boolean[1];
        android.content.BroadcastReceiver rx = new android.content.BroadcastReceiver() {
            public void onReceive(Context c, android.content.Intent i) {
                BluetoothDevice d = i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE);
                String a = i.getAction();
                if (BluetoothDevice.ACTION_PAIRING_REQUEST.equals(a)) {
                    if (d == null || !d.equals(hallado[0]) || i.getIntExtra(BluetoothDevice.EXTRA_PAIRING_VARIANT, -1) != BluetoothDevice.PAIRING_VARIANT_PIN) return;
                    try { if (d.setPin("1234".getBytes("UTF-8"))) abortBroadcast(); } catch (Exception e) { anotar("clave: " + e); }
                    return;
                }
                synchronized (aviso) {
                    if (BluetoothAdapter.ACTION_DISCOVERY_FINISHED.equals(a)) fin[0] = true;
                    else if (d != null && hallado[0] == null && d.getName() != null) { anotar("A la vista: " + d.getName() + (esObd(d) ? "  ← este es" : "")); if (esObd(d)) hallado[0] = d; }
                    aviso.notifyAll();
                }
            }
        };
        android.content.IntentFilter f = new android.content.IntentFilter(BluetoothDevice.ACTION_FOUND);
        for (String a : new String[]{BluetoothDevice.ACTION_NAME_CHANGED, BluetoothDevice.ACTION_BOND_STATE_CHANGED, BluetoothDevice.ACTION_PAIRING_REQUEST, BluetoothAdapter.ACTION_DISCOVERY_FINISHED}) f.addAction(a);
        f.setPriority(android.content.IntentFilter.SYSTEM_HIGH_PRIORITY - 1);
        if (!colgado) mensaje = "Buscando el adaptador OBD2";
        ctx.registerReceiver(rx, f);
        try {
            if (!bt.startDiscovery()) { anotar("Android no dejó buscar equipos (falta el permiso de ubicación, o la ubicación está apagada)"); return null; }
            esperar(aviso, 16000, new Listo() { public boolean es() { return hallado[0] != null || fin[0]; } });
            bt.cancelDiscovery();
            BluetoothDevice d = hallado[0];
            if (d == null) { anotar("El adaptador no está a la vista"); return null; }
            if (rehacer && d.getBondState() == BluetoothDevice.BOND_BONDED) {   // solo si está a la vista: así nunca se pierde el emparejamiento por gusto
                anotar("Se borra el emparejamiento anterior");
                prefs.edit().putBoolean("obd.repetir", true).commit();
                try { BluetoothDevice.class.getMethod("removeBond").invoke(d); } catch (Exception e) { anotar("No se pudo borrar: " + e); }
                final BluetoothDevice q = d;
                esperar(aviso, 5000, new Listo() { public boolean es() { return q.getBondState() == BluetoothDevice.BOND_NONE; } });
            }
            if (d.getBondState() != BluetoothDevice.BOND_BONDED) {
                mensaje = "Emparejando " + d.getName();
                anotar("Se empareja " + d.getName());
                dormir(500);
                d.createBond();
                final BluetoothDevice q = d;
                esperar(aviso, 30000, new Listo() { boolean empezo; public boolean es() { int s = q.getBondState(); empezo |= s == BluetoothDevice.BOND_BONDING; return s == BluetoothDevice.BOND_BONDED || empezo && s == BluetoothDevice.BOND_NONE; } });
                anotar(d.getBondState() == BluetoothDevice.BOND_BONDED ? "Emparejado" : "No se pudo emparejar");
                if (d.getBondState() != BluetoothDevice.BOND_BONDED) return null;
                dormir(1200);   // el adaptador se toma un momento antes de aceptar la conexión
            }
            prefs.edit().remove("obd.repetir").apply();
            return d;
        } finally { ctx.unregisterReceiver(rx); }
    }

    private interface Listo { boolean es(); }
    private void esperar(Object aviso, long ms, Listo l) {
        long hasta = SystemClock.elapsedRealtime() + ms;
        synchronized (aviso) { while (sigue && !pausado && orden == 0 && !l.es() && SystemClock.elapsedRealtime() < hasta) try { aviso.wait(300); } catch (InterruptedException e) { return; } }
    }

    /** El adaptador se anuncia dos veces: "V-LINK" (el que sirve aquí) e "IOS-Vlink", solo para iPhone. */
    static boolean esObd(BluetoothDevice d) {
        String n = d.getName() == null ? "" : d.getName().toLowerCase(Locale.ROOT);
        if (n.startsWith("ios")) return false;
        for (String k : NOMBRES) if (n.contains(k)) return true;
        return false;
    }

    private int forma, intentos;
    private BluetoothDevice actual;
    /** Tres formas de abrir el canal serie: no todas las radios aceptan la primera. */
    private BluetoothSocket conectar(BluetoothAdapter bt, BluetoothDevice d) throws IOException {
        IOException ultimo = null;
        int primera = prefs.getInt("obd.forma", 0);   // la que funcionó la última vez, primero
        boolean conocida = prefs.contains("obd.bueno");   // ya se sabe qué forma sirve: dos de cada tres veces se insiste solo con esa, que es más rápido
        for (int q = 0; q < (conocida && ++intentos % 3 != 0 ? 1 : 3) && sigue && !pausado && orden == 0; q++) {
            int i = (primera + q) % 3;
            forma = i;
            BluetoothSocket s = null;
            try {
                bt.cancelDiscovery();   // buscar equipos mientras se conecta hace fallar la conexión
                s = i == 0 ? d.createRfcommSocketToServiceRecord(SPP) : i == 1 ? d.createInsecureRfcommSocketToServiceRecord(SPP)
                        : (BluetoothSocket) d.getClass().getMethod("createRfcommSocket", int.class).invoke(d, 1);
                final BluetoothSocket f = s;
                enlace = new Closer() { public void close() throws IOException { f.close(); } };
                s.connect();
                anotar("Canal abierto (forma " + (i + 1) + ")");
                return s;
            } catch (Exception e) {
                ultimo = new IOException("forma " + (i + 1) + ": " + e.getMessage());
                anotar(ultimo.getMessage());
                if (s != null) try { s.close(); } catch (IOException x) { }
                dormir(300);
            }
        }
        if (!colgado) mensaje = nombre + " no contesta. Revisa que esté enchufado y que ningún otro equipo lo use";
        throw ultimo == null ? new IOException("detenido") : ultimo;
    }

    private void leer(final InputStream in, final OutputStream mio) {
        new Thread("obd-lector") { public void run() {
            byte[] b = new byte[1024];
            try {
                for (int n; (n = in.read(b)) > 0; ) synchronized (buf) {
                    if (out != mio) return;   // quedó de una conexión anterior
                    for (int i = 0; i < n; i++) if (b[i] != 0) buf.append((char) (b[i] & 0xFF));
                    buf.notifyAll();
                }
            } catch (IOException e) { }
            synchronized (buf) { if (out == mio) { cerrado = true; buf.notifyAll(); } }
        } }.start();
    }

    private void cerrar() {
        Closer c = enlace;
        enlace = null;
        if (c != null) try { c.close(); } catch (IOException e) { }
        synchronized (buf) { cerrado = true; buf.notifyAll(); }
    }

    // ======================= conversación con el ELM327 =======================
    private void escribir(String s) throws IOException { out.write(s.getBytes("ISO-8859-1")); out.flush(); }

    /** Espera datos nuevos (con el candado tomado). */
    private void esperar(long ms) throws IOException {
        if (cerrado || !sigue) throw new IOException("el adaptador cerró la conexión");
        try { buf.wait(Math.max(1, ms)); } catch (InterruptedException e) { }
    }

    private String cmd(String c, long ms) throws IOException {
        synchronized (buf) { buf.setLength(0); }
        escribir(c + "\r");
        long fin = SystemClock.elapsedRealtime() + ms;
        synchronized (buf) {
            while (buf.indexOf(">") < 0) {
                long queda = fin - SystemClock.elapsedRealtime();
                if (queda <= 0) throw new Mudo("no contestó a " + c + (buf.length() == 0 ? "" : " (solo llegó: " + buf.toString().trim() + ")"));
                esperar(queda);
            }
            String r = buf.toString().replace(">", "").trim();
            buf.setLength(0);
            return r;
        }
    }

    private void preparar() throws IOException {
        prisa = false;
        escribir("\r");   // lo despierta y corta cualquier escucha que hubiera quedado abierta
        dormir(400);
        String r = null;
        String[] saludos = {"ATZ", mudas == 0 ? "ATZ" : "ATI", mudas == 0 ? "ATZ" : "ATWS"};   // si ya venía mudo, se le habla de otras formas
        for (int i = 0; r == null; i++) try { r = cmd(saludos[i], i == 0 ? 3000 : 2000).replace('\r', ' '); }   // recién conectado a veces no oye el primero
        catch (Mudo e) { if (i == 2) throw e; anotar(e.getMessage() + ": se repite"); escribir("\r\r\r"); dormir(600); }
        anotar("Saludo → " + r);
        // si contestó vacío, eso era de antes y falta la respuesta verdadera: sin esperarla, todas quedarían corridas un lugar
        dormir(r.replaceAll("AT(Z|I|WS)", "").trim().isEmpty() ? 1500 : 200);
        if (actual != null) prefs.edit().putString("obd.bueno", actual.getAddress()).putInt("obd.forma", forma).putString("obd.nombre", nombre).remove("obd.mac").apply();
        cmd("ATE0", 5000);
        cmd("ATSP6", 5000);   // CAN de 11 bits a 500 kbps
        formato = modulo = "";
    }

    private void dirigir(String m) throws IOException {
        if (!formato.equals("consulta")) {
            for (String c : new String[]{"ATH0", "ATS1", "ATCAF1", "ATAR"}) cmd(c, 3000);
            formato = "consulta"; modulo = "";
        }
        if (modulo.equals(m)) return;
        cmd("ATSH" + m, 3000);
        cmd("ATCRA" + String.format(Locale.US, "%03X", Integer.parseInt(m, 16) + 8), 3000);
        modulo = m;
    }

    /** Primer byte de datos de una respuesta corta, o -1 si el carro no la da. */
    private int dato(String m, String pedido) throws IOException {
        dirigir(m);
        String eco = String.format(Locale.US, "%02X", Integer.parseInt(pedido.substring(0, 2), 16) + 0x40) + pedido.substring(2);
        for (String l : cmd(pedido, 6000).split("[\r\n]+")) {
            String h = l.replaceFirst("^[0-9A-F]:", "").replace(" ", "");
            if (h.startsWith(eco) && h.length() >= eco.length() + 2)
                try { return Integer.parseInt(h.substring(eco.length(), eco.length() + 2), 16); } catch (NumberFormatException e) { return -1; }
        }
        return -1;
    }

    private void voltaje() throws IOException {
        String r = cmd("ATRV", 3000).replace("V", "").trim();
        try { v.put("voltaje", Float.parseFloat(r)); } catch (NumberFormatException e) { }
    }

    private static final String CUALQUIERA = "*";   // basta con oír algo
    /**
     * Escucha el bus sin transmitir nada, hasta `hasta`, hasta oír `espera` o tras `silencio` ms sin mensajes.
     * @return true si el adaptador cortó solo (memoria llena).
     */
    private boolean escuchar(String cf, String cm, long hasta, long silencio, String... espera) throws IOException {
        if (!formato.equals("can")) {
            for (String c : new String[]{"ATAR", "ATH1", "ATS0", "ATCAF0", "ATCSM1"}) cmd(c, 3000);
            formato = "can"; modulo = "";
        }
        cmd("ATCF" + cf, 3000);
        cmd("ATCM" + cm, 3000);
        vistos.clear();
        escribir("ATMA\r");
        long oido = SystemClock.elapsedRealtime();
        boolean corte = false;
        for (;;) {
            String lineas = null;
            synchronized (buf) {
                if (buf.indexOf(">") >= 0) corte = true;
                int i = buf.lastIndexOf("\r");
                if (i >= 0) { lineas = buf.substring(0, i); buf.delete(0, i + 1); }
                else if (!corte) esperar(50);
            }
            long ahora = SystemClock.elapsedRealtime();
            if (lineas != null) { procesar(lineas); oido = ahora; }
            if (corte) { synchronized (buf) { buf.setLength(0); } return true; }
            boolean todos = espera.length > 0;
            for (String e : espera) if (e.equals(CUALQUIERA) ? vistos.isEmpty() : !vistos.contains(e)) todos = false;
            if (todos || ahora >= hasta || ahora - oido > silencio) break;
        }
        escribir("\r");   // cualquier tecla detiene la escucha
        long fin = SystemClock.elapsedRealtime() + 2000;
        String resto;
        synchronized (buf) {
            while (buf.indexOf(">") < 0 && SystemClock.elapsedRealtime() < fin) esperar(100);
            resto = buf.toString();
            buf.setLength(0);
        }
        int i = resto.lastIndexOf('\r');
        if (i > 0) procesar(resto.substring(0, i));
        return false;
    }

    private void procesar(String lineas) {
        for (String l : lineas.split("\r")) {
            l = l.trim();
            if (!l.isEmpty() && !trama(l) && !l.equals("STOPPED") && !l.equals(">")) anotar("Adaptador: " + l);
        }
    }

    // ======================= qué se lee y cada cuánto =======================
    /**
     * Puertas, luces y seguros (620, 622, 638) mandan: todo lo demás se busca con filtros que también los dejan pasar, y las preguntas
     * van de a una. Así nunca se dejan de oír más que lo que tarda una pregunta.
     */
    private long calladoDesde;
    private boolean estrena;   // conexión nueva que todavía no da datos
    private void trabajar() throws IOException {
        calladoDesde = 0;
        boolean vivo = false;
        int cortes = 0, turno = 0;
        long clima = 0, km = 0, fondo = 0, asientos = 0, desde = SystemClock.elapsedRealtime();
        while (sigue) {
            long t0 = SystemClock.elapsedRealtime();
            if (paso != null) { capturar(); continue; }
            if (vivo) {
                boolean tranquilo = t0 - movido > 8000;   // recién abrieron o cerraron algo: no se distrae con nada más
                if (tranquilo && t0 >= clima) {
                    escuchar("200", "25E", t0 + 900, 1200, "381");   // deja pasar 381 y también 620
                    clima = SystemClock.elapsedRealtime() + (vistos.contains("381") ? 8000 : 30000);
                } else if (t0 >= asientos && t0 - movido > 1500) {
                    escuchar("220", "26E", t0 + 1300, 1200, "3B1");   // el carro lo manda una vez por segundo; también pasa 620
                    asientos = SystemClock.elapsedRealtime() + (vistos.contains("3B1") ? 5000 : 30000);
                } else if (tranquilo && t0 >= km) {
                    escuchar("600", "7CE", t0 + 900, 1200, "611");   // 611 y también 620
                    km = SystemClock.elapsedRealtime() + (vistos.contains("611") ? 60000 : 30000);
                } else if (tranquilo && t0 >= fondo) {
                    preguntar(turno++);
                    fondo = SystemClock.elapsedRealtime() + 2500;
                }
                long t = SystemClock.elapsedRealtime(), hasta = Math.max(t + 1000, Math.min(asientos, Math.min(fondo, clima)));
                if (cortes < 3) {   // medio bus de corrido: todo lo que se ve en pantalla llega al instante
                    boolean c = escuchar("000", "001", hasta, 1200);
                    long duro = SystemClock.elapsedRealtime() - t;
                    if (duro >= 2000) cortes = 0;
                    else if (c && ultima >= t && ++cortes == 3) anotar("El Bluetooth no alcanza para medio bus: puertas y luces de corrido, motor y velocidad por momentos");
                } else {
                    escuchar("000", "0C1", t + 500, 1200);                                  // pocas tramas: puertas, luces, seguros, freno
                    escuchar("000", "00A", SystemClock.elapsedRealtime() + 120, 1200, "0B4", "1C4");   // velocidad y revoluciones; también pasa 620
                    escuchar("220", "261", SystemClock.elapsedRealtime() + 150, 1200, "3BC");          // palanca; también 620, 622 y 638
                }
            } else escuchar("000", "00A", t0 + 3000, 3000, CUALQUIERA);
            vivo = ultima >= t0;
            if (vivo || t0 - desde > 30000) mudas = 0;   // recién ahora se da por sano: a veces contesta al conectar y se cuelga enseguida
            if (vivo) {
                if (fase != VIVO) { String s = "Llegan mensajes del carro"; if (estrena) { estrena = false; hito(s + ", " + seg(SystemClock.elapsedRealtime() - empezo) + " después de empezar a llamar"); } else anotar(s); }
                fase = VIVO; mensaje = "En vivo"; calladoDesde = 0; asomado = false;
            } else {
                // A un carro apagado no se le pregunta nada, para no despertar sus computadoras. Solo se le habla al adaptador, que así no se duerme
                if (fase != APAGADO) anotar("Sin mensajes del carro: contacto apagado");
                if (calladoDesde == 0) calladoDesde = t0;
                if (t0 - calladoDesde > (asomado ? 9000 : 240000)) { calladoDesde = 0; descansa = true; throw new IOException("carro apagado"); }
                fase = APAGADO; mensaje = "Adaptador conectado. Pon el contacto en ON para ver los datos";
                porSegundo = 0; oidaPuerta = 0;
                voltaje();
                dormir(400);
            }
        }
    }

    /** Una sola pregunta por vez: la temperatura seguido; lo demás, que cambia lento, de vez en cuando. */
    private void preguntar(int turno) throws IOException {
        if (turno % 2 == 0) { int x = dato("7E0", "0105"); if (x >= 0) v.put("temp_motor", x - 40); return; }
        if (turno / 2 % 2 == 0) { voltaje(); return; }
        int x = dato("7C0", "2129"); if (x >= 0) v.put("combustible", x / 2f);
    }

    // ---- qué tan al instante llegan las puertas ----
    private static final String VIGILADAS = " puerta_di puerta_dd puerta_ti puerta_td maletera seguros marcha direccional emergencia ";
    /** Se llama apenas cambia una puerta o los seguros, desde el hilo del adaptador. */
    volatile Runnable alCambiar;
    private volatile long movido = -10000;
    private long oidaPuerta = 0, sumaEspera = 0; private int nEspera = 0, peorEspera = 0; private long desdeEspera = 0, anotadoRitmo = 0;
    volatile String ritmoPuertas = "";

    private void poner(String k, Object x) {
        Object antes = v.put(k, x);
        if (antes == null || antes.equals(x) || !VIGILADAS.contains(" " + k + " ")) return;
        movido = SystemClock.elapsedRealtime();
        Runnable r = alCambiar;
        if (r != null) r.run();
    }

    /** Mide cada cuánto se oye el mensaje de las puertas, para ver en el registro si algo lo demora. */
    private void medirPuertas(long t) {
        if (oidaPuerta > 0) { int e = (int) (t - oidaPuerta); sumaEspera += e; nEspera++; peorEspera = Math.max(peorEspera, e); }
        oidaPuerta = t;
        if (desdeEspera == 0) desdeEspera = t;
        if (t - desdeEspera > 15000) {
            if (nEspera > 0) { ritmoPuertas = "Puertas: un mensaje cada " + sumaEspera / nEspera + " ms, la mayor espera " + peorEspera + " ms (últimos 15 s)";
                if (t - anotadoRitmo > 60000 || anotadoRitmo == 0) { anotadoRitmo = t; anotar(ritmoPuertas); }
            }
            desdeEspera = t; sumaEspera = 0; nEspera = peorEspera = 0;
        }
    }

    // ======================= mensajes del carro =======================
    private static boolean bit(int[] b, int i, int n) { return (b[i] >> n & 1) == 1; }

    /** false si la línea no es un mensaje del carro (avisos del propio adaptador). */
    private boolean trama(String l) {
        int n = (l.length() - 3) / 2;
        if (l.length() < 5 || l.length() > 19 || l.length() % 2 == 0) return false;
        for (int i = 0; i < l.length(); i++) if (Character.digit(l.charAt(i), 16) < 0) return false;
        String id = l.substring(0, 3);
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[i] = Integer.parseInt(l.substring(3 + i * 2, 5 + i * 2), 16);
        long t = SystemClock.elapsedRealtime();
        ultima = t;
        vistos.add(id);
        if (id.equals("620")) medirPuertas(t);
        cuenta++;
        if (t - cuentaT >= 1000) { porSegundo = (int) (cuenta * 1000L / Math.max(1, t - cuentaT)); cuenta = 0; cuentaT = t; }
        guardarTrama(id, l, t);
        if (oido != null) { Set<String> q = oido.get(id); if (q == null) oido.put(id, q = new java.util.LinkedHashSet<String>()); if (q.size() < 40) q.add(l.substring(3)); }
        decodificar(id, b);
        anotarClave(id, l);
        return true;
    }

    /** Significado de cada mensaje: mismas tablas que rav4-scanner (compartido/can.ts y datos/can-toyota.json, de commaai/opendbc, MIT). */
    private void decodificar(String id, int[] b) {
        int n = b.length;
        if (id.equals("1C4") && n >= 4) {
            v.put("rpm", Math.round((b[0] * 256 + b[1]) * 0.78125f));
            v.put("motor", bit(b, 3, 3));
        } else if (id.equals("0B4") && n >= 7) v.put("velocidad", Math.round((b[5] * 256 + b[6]) * 0.01f));
        else if (id.equals("224") && n >= 1) v.put("freno", bit(b, 0, 5));
        else if (id.equals("260") && n >= 5) v.put("volante", Math.round((short) (b[3] * 256 + b[4]) * 0.0573f));
        else if (id.equals("611") && n >= 8) v.put("km", b[5] * 65536 + b[6] * 256 + b[7]);
        else if (id.equals("620") && n >= 8) {
            poner("puerta_di", bit(b, 5, 5)); poner("puerta_dd", bit(b, 5, 4));
            poner("puerta_td", bit(b, 5, 3)); poner("puerta_ti", bit(b, 5, 2));
            poner("maletera", bit(b, 5, 1));
            v.put("llave", bit(b, 4, 5) ? "ON" : bit(b, 4, 4) ? "Accesorios" : "Apagada");
            v.put("freno_mano", bit(b, 7, 4)); v.put("cinturon", bit(b, 7, 6));
        } else if (id.equals("3B1") && n >= 4) {   // airbag. Códigos de 2 bits: 1 = sí, 2 = no; otro = no sabe
            sino("copiloto", b[3] >> 2 & 3); sino("cinturon_copiloto", b[3] & 3);
        } else if (id.equals("614") && n >= 4) {
            int d = b[3] >> 4 & 3;
            poner("direccional", d == 1 ? "Izquierda" : d == 2 ? "Derecha" : "Apagada");
            poner("emergencia", bit(b, 3, 3));
        } else if (id.equals("622") && n >= 4) {
            v.put("luz_posicion", bit(b, 3, 4)); v.put("luz_baja", bit(b, 3, 5)); v.put("luz_alta", bit(b, 3, 6));
            v.put("luz_niebla", bit(b, 3, 3)); v.put("luz_dia", bit(b, 3, 7));
        } else if (id.equals("638") && n >= 3) poner("seguros", !bit(b, 2, 4));
        else if (id.equals("3BC") && n >= 2) {
            int m = b[1] & 0x3F;
            poner("marcha", m == 0 ? "D" : m == 1 ? "S" : m == 8 ? "N" : m == 16 ? "R" : m == 32 ? "P" : "–");
        } else if (id.equals("380") && n >= 2) {   // en esta RAV4 el compresor es el bit 7; el 6, de otras Toyota, no cambia
            v.put("compresor", bit(b, 0, 7)); v.put("ventilador", bit(b, 1, 7));
            if (n >= 7) v.put("exterior", Math.round((byte) b[6] * 6.25f) / 10f);
        } else if (id.equals("3B0") && n >= 6) { v.put("ac", bit(b, 5, 3)); v.put("desemp_tras", bit(b, 0, 7)); if (b[1] != 0) v.put("cabina", (b[1] & 255) * 0.25f - 6.5f); else v.remove("cabina"); }   // 0 = sin dato: es lo que manda este carro
        else if (id.equals("381") && n >= 3) {
            v.put("ac_auto", bit(b, 1, 7)); v.put("desempanador", bit(b, 1, 5)); v.put("aire_afuera", bit(b, 1, 1));
            v.put("recirculacion", bit(b, 1, 2)); v.put("vent_nivel", b[2] & 15);
        }
    }

    private void sino(String k, int c) { if (c == 1 || c == 2) v.put(k, c == 1); else v.remove(k); }

    // ======================= registro (solo archivo) =======================
    private void abrirRegistro() {
        for (int i = 0; i < 60 && sigue; i++) {
            try {
                File dir = null;
                for (File f : ctx.getExternalFilesDirs(null)) if (f != null && android.os.Environment.MEDIA_MOUNTED.equals(android.os.Environment.getExternalStorageState(f))) dir = f;   // el último es el USB, si hay uno puesto
                if (dir != null) synchronized (registro) {
                    if (!sigue) return;
                    File f = new File(dir, "obd.txt"), antes = new File(dir, "obd_anterior.txt");
                    if (f.exists()) { antes.delete(); f.renameTo(antes); }
                    FileWriter w = new FileWriter(f);
                    w.write(previo.toString()); w.flush(); previo.setLength(0);
                    archivo = w;
                    return;
                }
            } catch (Exception e) { }
            SystemClock.sleep(1500);
        }
    }
    private final StringBuilder previo = new StringBuilder();   // lo anotado antes de que la memoria de la radio estuviera lista

    private static String hora() { return new SimpleDateFormat("HH:mm:ss.SSS", Locale.US).format(new Date()); }

    void anotar(String s) {
        String l = hora() + "  " + s;
        synchronized (registro) {
            escribirArchivo(l, true);
        }
    }

    /** Al archivo van solo los mensajes que cambian, como mucho uno por segundo de cada tipo. */
    private void guardarTrama(String id, String l, long t) {
        if (PRIVADOS.contains(id)) return;
        synchronized (registro) {
            if (l.equals(crudo.get(id))) return;
            crudo.put(id, l);
            Long a = anotado.get(id);
            if (a != null && t - a < 1000) return;
            anotado.put(id, t);
            escribirArchivo(hora() + "  " + id + " " + l.substring(3), false);
        }
    }

    // ---- prueba guiada de luces: en cada paso se oye el bus entero (pares e impares) y se guarda todo lo distinto que llegó. Comparando los pasos sale el código de cada luz en este carro ----
    private volatile String paso;
    private Runnable alCapturar;
    private Map<String, Set<String>> oido;
    /** Pide grabar `nombre` y avisa (en el hilo del adaptador) al terminar. false = el carro no está hablando. */
    boolean probar(String nombre, Runnable fin) {
        if (fase != VIVO && fase != APAGADO) return false;
        alCapturar = fin; paso = nombre;
        return true;
    }
    private void capturar() throws IOException {
        String n = paso;
        oido = new java.util.TreeMap<String, Set<String>>();
        try { for (int i = 0; i < 2; i++) for (String par : new String[]{"000", "001"}) escuchar(par, "001", SystemClock.elapsedRealtime() + 1600, 1600); }
        finally {
            StringBuilder s = new StringBuilder("## ").append(n).append("  ").append(hora()).append('\n');
            for (Map.Entry<String, Set<String>> e : oido.entrySet()) if (!PRIVADOS.contains(" " + e.getKey() + " ")) s.append(e.getKey()).append(' ').append(e.getValue().toString().replaceAll("[\\[\\],]", "")).append('\n');
            oido = null; paso = null;
            for (File d : ctx.getExternalFilesDirs(null)) if (d != null) try { FileWriter w = new FileWriter(new File(d, "prueba_luces.txt"), true); w.write(s.toString()); w.close(); } catch (IOException x) { }
            Runnable r = alCapturar; alCapturar = null;
            if (r != null) r.run();
        }
    }

    // ---- luces.txt: cada cambio de luces, intermitentes y aire, tal como llega, con lo que se entendió. Los códigos vienen de otras Toyota y en este carro falta comprobarlos ----
    private static final String CLAVE = " 614 622 620 638 380 381 3B0 ";
    private final Map<String, String> clave = new HashMap<String, String>();
    private FileWriter luces;
    private int lucesN;

    private void anotarClave(String id, String l) {
        if (!CLAVE.contains(" " + id + " ") || l.equals(clave.get(id))) return;
        clave.put(id, l);
        try {
            if (luces == null) {
                File d = ctx.getExternalFilesDir(null), f = new File(d, "luces.txt"), antes = new File(d, "luces_anterior.txt");
                if (f.exists()) { antes.delete(); f.renameTo(antes); }
                luces = new FileWriter(f);
            }
            if (lucesN > 1500000) return;
            StringBuilder s = new StringBuilder(hora()).append("  ").append(id);
            for (int i = 3; i + 1 < l.length(); i += 2) s.append(' ').append(l, i, i + 2);
            s.append("   ");
            for (String k : id.equals("614") ? new String[]{"direccional", "emergencia"} : id.equals("622") ? new String[]{"luz_posicion", "luz_baja", "luz_alta", "luz_niebla", "luz_dia"} : id.equals("620") ? new String[]{"llave", "freno_mano"} : id.equals("638") ? new String[]{"seguros"} : new String[]{"ac", "ventilador", "compresor", "cabina", "exterior"})
                s.append(k).append('=').append(v.get(k)).append(' ');
            s.append('\n');
            luces.write(s.toString()); luces.flush(); lucesN += s.length();
        } catch (Exception e) { lucesN = Integer.MAX_VALUE; }
    }

    private final java.util.concurrent.ThreadPoolExecutor lapiz = new java.util.concurrent.ThreadPoolExecutor(1, 1, 5, java.util.concurrent.TimeUnit.SECONDS, new java.util.concurrent.LinkedBlockingQueue<Runnable>(4000));
    { lapiz.allowCoreThreadTimeOut(true); }
    private void escribirArchivo(final String l, final boolean ya) {
        if (archivo == null && previo.length() < 60000) previo.append(l).append('\n');
        if (archivo == null || escrito > 5000000) return;
        escrito += l.length() + 1;
        final FileWriter w = archivo;
        // en su propio hilo: el USB se queda a ratos varios segundos sin aceptar datos, y quien escribe aquí es quien escucha al carro
        try { lapiz.execute(new Runnable() { public void run() { try { w.write(l + "\n"); if (ya) w.flush(); } catch (IOException e) { synchronized (registro) { if (archivo == w) archivo = null; } } } }); } catch (java.util.concurrent.RejectedExecutionException e) { }
    }

    private void dormir(long ms) {
        long fin = SystemClock.elapsedRealtime() + ms;
        while (sigue && !prisa && SystemClock.elapsedRealtime() < fin)
            try { Thread.sleep(Math.min(100, ms)); } catch (InterruptedException e) { return; }
    }
}
