package pe.radio.rav4.lite;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.SystemClock;
import android.os.UserManager;
import android.provider.Settings;
import android.text.SpannableString;
import android.text.TextUtils;
import android.text.style.RelativeSizeSpan;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.text.Collator;
import pe.radio.orbita360.Cuadro;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Órbita Lite: el Cockpit y, aparte, el tema "Auto · OBD" ({@link Auto}). Sin ajustes, sin WebView, sin librerías.
 * Lo pesado (lista de apps, íconos, adaptador, receptores) va después del primer cuadro o en un hilo aparte.
 */
public class Lite extends Activity {

    /** Brillo mínimo: 18 % de 255. Por debajo la pantalla de esta radio se apaga. */
    private static final int MIN_BRIGHTNESS = 46;
    /** Horario de brillo fijo (hora:porcentaje), curva suave entre puntos. */
    private static final String BANDS = "7:90,19:55,22:25";
    private static final String[] PROJECTION_KEYS = {"carlink", "carplay", "android auto", "androidauto",
            "zlink", "mirror", "autokit", "tlink", "easyconn", "carbit", "phonelink", "screen cast", "airplay"};
    private static final String[] HIDDEN = {"com.ivicar.avm", "com.nwd.guidebookskin", "com.nwd.appmall", "com.nwd.can.setting",
            "salvapantalla", "screensaver", "protector", "cd coche", "car cd", "instrucciones", "appstore", "datos del autom"};
    private static final int COLS = 5, ROWS = 3, PER_PAGE = COLS * ROWS;
    private static final int TXT = 0xFFFFFFFF, DIM = 0x99FFFFFF, CARD = 0xD10E1016;

    private final Handler h = new Handler();
    private SharedPreferences prefs;
    private float density;

    // vistas
    private FrameLayout root;
    private Gfx.Road road;
    private Gfx.Gauge gauge;
    private Gfx.Bar battBar;
    private TextView clock, date, topBatt, tripBig, tripSub, battV, battState, motorV, motorSub;
    private LinearLayout dock, row;
    private View gaugeView, rightView;
    private Auto auto;   // se crea recién al elegir ese tema
    private FrameLayout drawer;
    private LinearLayout dots;
    private final List<View> tiles = new ArrayList<View>();

    // datos
    private static final class App {
        final String label, pkg, cls; volatile Drawable icon;
        App(String l, String p, String c) { label = l; pkg = p; cls = c; }
    }
    private volatile List<App> apps = new ArrayList<App>();
    private int page = 0;
    /** Conexión con el carro por el adaptador OBD2: de aquí salen la velocidad, el viaje y el motor. */
    Obd obd;
    private long movingMs = 0, lastVel = 0, guardUntil = 0, lastTickAt = 0;
    private float distM = 0, curKmh = 0, maxKmh = 0, gNow = 0, batteryV = -1;
    private int lastAutoPct = -1, fadeGoal = -1, lastMinute = -1;
    private boolean started = false, swept = false;

    // ======================= ciclo de vida =======================
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        density = getResources().getDisplayMetrics().density;
        prefs = openPrefs();
        Config.recordar(prefs);
        colores = new Colores(this, prefs);
        Tono.estilo = colores.toca(minuto());   // antes de armar la pantalla: así el primer cuadro ya sale con su color
        setContentView(build());
        immersive();
        updateClock();
        // todo lo demás, recién después del primer cuadro
        h.post(new Runnable() { public void run() { startServices(); } });
        conectar();   // el adaptador OBD2, en su propio hilo y sin esperar a nada: mientras se dibuja la pantalla ya se lo está llamando
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) immersive();
        alFrente = hasFocus;
        if (!hasFocus && visible) brilloAntes = brilloActual();
        else if (hasFocus && brilloAntes >= 0) {   // ¿se movió el brillo en el panel? Entonces manda ese valor
            if (Math.abs(brilloActual() - brilloAntes) > 3) { guardUntil = 0; lastAutoPct = Math.round(brightAt(horaDecimal())); fadeGoal = -1; lastWritten = -1; }
            brilloAntes = -1;
        }
        if (!isOpen()) { if (autoOn()) auto.quieto(!hasFocus); else if (road != null) road.setVisibility(hasFocus ? View.VISIBLE : View.INVISIBLE); }
        if (hasFocus && !swept) { swept = true; gauge.sweep(); }   // cuando ya se ve, no detrás del splash
    }

    @Override
    protected void onResume() {
        super.onResume();
        visible = true;
        immersive();
        brightGuard();
        if (auto != null) auto.ver(true);
        if (camara != null) camara.seVe();
        if (userReady) Config.leer(this, prefs);   // por si se editó el archivo
        entrarSiToca();
    }

    @Override
    protected void onStop() {
        super.onStop();
        visible = false;
        if (camara != null) camara.noSeVe();
        h.post(puertasTick);   // si quedó una puerta abierta, avisa encima de la app que se abrió
        if (auto != null) auto.ver(false);   // deja de dibujar, pero la conexión con el adaptador sigue
    }

    @Override
    protected void onDestroy() {
        h.removeCallbacks(marcha);
        h.removeCallbacks(puertasTick);
        if (aviso != null) aviso.soltar();
        if (camara != null) camara.soltar();
        if (extra != null) extra.soltar();
        if (auto != null) auto.apagar();
        desconectar();
        super.onDestroy();
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (i.getBooleanExtra("camara360", false)) return;   // viene a mostrar la cámara
        if (camara != null && camara.abierta) camara.alLauncher();
        closeDrawer();   // botón Inicio con el cajón abierto: vuelve al Cockpit
    }

    @Override
    public void onBackPressed() { if (camara != null && camara.abierta) camara.salir(); else closeDrawer(); }

    // ======================= arranque temprano (directBootAware) =======================
    /** La radio abre el launcher antes de que Android desbloquee los datos del usuario; hasta entonces no hay prefs normales ni lista de apps. */
    private boolean unlocked() {
        return Build.VERSION.SDK_INT < 24 || ((UserManager) getSystemService(USER_SERVICE)).isUserUnlocked();
    }

    /** Preferencias en el almacenamiento que ya está disponible al arrancar (las que hubiera antes se mudan solas). */
    private SharedPreferences openPrefs() {
        if (Build.VERSION.SDK_INT < 24) return getSharedPreferences("lite", MODE_PRIVATE);
        Context early = createDeviceProtectedStorageContext();
        if (unlocked()) early.moveSharedPreferencesFrom(this, "lite");
        return early.getSharedPreferences("lite", MODE_PRIVATE);
    }

    private final BroadcastReceiver usbRx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { if (userReady) { Config.leer(Lite.this, prefs); if (Build.VERSION.SDK_INT >= 26) pe.radio.orbita360.Registro.alUsb(); } }
    };
    private final BroadcastReceiver unlockRx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { onUnlocked(); }
    };
    private boolean userReady = false;

    /** Android terminó de cargar: ahora sí se ven todas las apps y se pueden pedir permisos. */
    private void onUnlocked() {
        if (userReady || !unlocked()) return;
        userReady = true;
        Config.leer(this, prefs);
        loadApps();
        desbloqueado = true;
        armarCamara();
        // permisos: se piden una sola vez, un rato después de arrancar para no frenar la primera pantalla
        h.postDelayed(new Runnable() { public void run() { askPermissionsOnce(); } }, 2500);
    }

    private boolean desbloqueado;
    void camara360(boolean abrir) { if (camara == null) return; if (abrir) camara.aMano(); else camara.alLauncher(); }
    /** La cámara 360 se engancha al carro 3D en cuanto existen los dos. */
    private void armarCamara() {
        if (camara != null || auto == null || !desbloqueado || Build.VERSION.SDK_INT < 26) return;
        pe.radio.orbita360.Registro.iniciar(this);
        camara = new Camara360(this, prefs, h, auto.carro(), root);
        Version.iniciar(this);
        camara.iniciar();
    }

    private void startServices() {
        if (started) return;
        started = true;
        if (!unlocked()) registerReceiver(unlockRx, new IntentFilter(Intent.ACTION_USER_UNLOCKED));
        onUnlocked();
        registerReceiver(voltageRx, new IntentFilter("com.nwd.action.ACTION_CAN_BATTERY_VOLTAGE"));
        IntentFilter pf = new IntentFilter();
        pf.addAction(Intent.ACTION_PACKAGE_ADDED);
        pf.addAction(Intent.ACTION_PACKAGE_REMOVED);
        pf.addAction(Intent.ACTION_PACKAGE_CHANGED);
        pf.addDataScheme("package");
        registerReceiver(packagesRx, pf);
        IntentFilter mf = new IntentFilter(Intent.ACTION_MEDIA_MOUNTED);   // USB recién puesto: puede traer configuracion.json
        mf.addDataScheme("file");
        registerReceiver(usbRx, mf);
        IntentFilter wf = new IntentFilter();
        wf.addAction(Intent.ACTION_SCREEN_ON);
        wf.addAction("com.nwd.action.ACTION_BACKLIGHT_SWITCH_CHANGE");
        wf.addAction("com.nwd.action.ACTION_MCU_STATE_CHANGE");
        wf.addAction("com.android.action.ACTION_INIT_FINISH");
        wf.addAction("com.nwd.ACTION_ILL_STATE_CHANGE");
        registerReceiver(wakeRx, wf);
        registerReceiver(reversaRx, new IntentFilter("com.android.action.ACTION_BACKCAR_STATE_CHANGE"));
        brightGuard();
        tick.run();
        marcha.run();
        puertasTick.run();
        showAuto(true);   // única pantalla
        auto.carro().alMantenerArriba = new Runnable() { public void run() { abrirZlink(); } };
        auto.carro().alListo = new Runnable() { public void run() { if (entro) return; if (recienEncendida()) entrada(); else listo(); } };
        h.postDelayed(new Runnable() { public void run() { if (!entro) listo(); } }, 5000);
    }

    private void askPermissionsOnce() {
        if (Build.VERSION.SDK_INT < 23 || isFinishing()) return;
        if ((checkSelfPermission("android.permission.WRITE_EXTERNAL_STORAGE") != PackageManager.PERMISSION_GRANTED || checkSelfPermission("android.permission.CAMERA") != PackageManager.PERMISSION_GRANTED
                || checkSelfPermission("android.permission.ACCESS_COARSE_LOCATION") != PackageManager.PERMISSION_GRANTED) && !prefs.getBoolean("askedTodo", false)) {   // configuracion.json, la cámara 360 y buscar el adaptador (Android lo exige para Bluetooth)
            prefs.edit().putBoolean("askedTodo", true).apply();
            requestPermissions(new String[]{"android.permission.WRITE_EXTERNAL_STORAGE", "android.permission.READ_EXTERNAL_STORAGE", "android.permission.CAMERA", "android.permission.ACCESS_COARSE_LOCATION"}, 1);
        }
        else if (!Settings.System.canWrite(this) && !prefs.getBoolean("askedWrite", false)) {
            prefs.edit().putBoolean("askedWrite", true).apply();
            try {
                startActivity(new Intent("android.settings.action.MANAGE_WRITE_SETTINGS", Uri.parse("package:" + getPackageName())));
            } catch (Exception e) { }
        }
        else if (!Aviso.permitido(this) && !prefs.getBoolean("askedOverlay", false)) {   // avisos de puertas encima de CarPlay
            prefs.edit().putBoolean("askedOverlay", true).apply();
            Aviso.pedirPermiso(this);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        Config.leer(this, prefs);
        if (camara != null) camara.permisos();
        if (code == 1) h.postDelayed(new Runnable() { public void run() { askPermissionsOnce(); } }, 800);
    }

    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    // ======================= pantalla =======================
    private View build() {
        root = new FrameLayout(this);
        road = new Gfx.Road(this);
        root.addView(road, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout col = new LinearLayout(this);
        encima = col;
        col.setAlpha(0);   // aparece con la entrada
        road.setVisibility(View.INVISIBLE);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(16), dp(10), dp(16), dp(16));
        root.addView(col, new FrameLayout.LayoutParams(-1, -1));

        // barra superior: hora/fecha · rumbo · voltaje
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(dp(4), 0, dp(4), dp(8));
        clock = txt("", 22, TXT, true);
        top.addView(clock);
        date = txt("", 13, DIM, false);
        date.setPadding(dp(10), dp(6), 0, 0);
        top.addView(date);
        top.addView(new View(this), new LinearLayout.LayoutParams(0, 1, 1f));
        topBatt = txt("", 15, Gfx.ACC, true);
        top.addView(topBatt);
        arriba = top;
        col.addView(top, new LinearLayout.LayoutParams(-1, -2));

        row = new LinearLayout(this);
        col.addView(row, new LinearLayout.LayoutParams(-1, 0, 1f));

        // dock: proyección (ZLINK/CarPlay…) + cámara + botón de todas las apps
        LinearLayout left = new LinearLayout(this);
        columna = left;
        left.setOrientation(LinearLayout.VERTICAL);
        left.setGravity(Gravity.CENTER_HORIZONTAL);
        dock = new LinearLayout(this);
        dock.setOrientation(LinearLayout.VERTICAL);
        dock.setGravity(Gravity.CENTER);
        left.addView(dock, new LinearLayout.LayoutParams(-1, 0, 1f));
        left.addView(new View(this), new LinearLayout.LayoutParams(-1, dp(72)));
        row.addView(left, new LinearLayout.LayoutParams(dp(76), -1));

        // velocímetro
        LinearLayout gaugeCard = card();
        LinearLayout.LayoutParams gl = new LinearLayout.LayoutParams(0, -1, 1.55f);
        gl.leftMargin = dp(12);
        gauge = new Gfx.Gauge(this);
        gauge.setSub("Conectando con el carro");
        gaugeCard.addView(gauge, new LinearLayout.LayoutParams(-1, -1));
        row.addView(gaugeCard, gl);
        gaugeView = gaugeCard;

        // tarjetas fijas: Viaje / Batería + Motor / Música
        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams rl = new LinearLayout.LayoutParams(0, -1, 1f);
        rl.leftMargin = dp(12);
        row.addView(right, rl);
        rightView = right;
        right.addView(tripCard(), weight(true, true));
        LinearLayout r2 = new LinearLayout(this);
        r2.addView(battCard(), weight(false, true));
        r2.addView(motorCard(), weight(false, false));
        right.addView(r2, weight(true, true));
        right.addView(musicCard(), weight(true, false));

        pie = new Pie(this);
        pie.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { if (camara != null && camara.abierta) camara.barra(); else openDrawer(); } });
        root.addView(pie, new FrameLayout.LayoutParams(pie.ancho(), pie.alto(), Gravity.BOTTOM | Gravity.LEFT));
        root.addView(buildDrawer(), new FrameLayout.LayoutParams(-1, -1));
        return root;
    }

    private boolean autoOn() { return auto != null && auto.getVisibility() == View.VISIBLE; }

    /** Pone la pantalla del carro 3D en lugar del Cockpit. */
    private void showAuto(boolean on) {
        if (on && auto == null) {
            auto = new Auto(this, prefs, root, road);
            auto.respaldo(batteryV);
            LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(0, -1, 1f);
            l.leftMargin = dp(12);
            row.addView(auto, l);
            armarCamara();
        }
        gaugeView.setVisibility(on ? View.GONE : View.VISIBLE);
        rightView.setVisibility(on ? View.GONE : View.VISIBLE);
        if (auto != null) {
            auto.setVisibility(on ? View.VISIBLE : View.GONE);
            if (on) auto.encender(); else auto.apagar();
        }
    }

    private View tripCard() {
        LinearLayout c = card();
        c.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout t = new LinearLayout(this);
        t.setOrientation(LinearLayout.VERTICAL);
        t.addView(label("VIAJE"));
        tripBig = txt("0.0 km", 30, TXT, true);
        t.addView(tripBig);
        tripSub = txt("0m · prom. -- · máx. 0 km/h", 13, DIM, false);
        t.addView(tripSub);
        c.addView(t, new LinearLayout.LayoutParams(0, -1, 1f));
        return c;
    }

    private View battCard() {
        LinearLayout c = card();
        c.addView(label("BATERÍA"));
        battV = txt("—", 32, Gfx.ACC, true);
        c.addView(battV);
        battBar = new Gfx.Bar(this);
        LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(-1, dp(8));
        bl.topMargin = dp(10);
        c.addView(battBar, bl);
        battState = txt("Sin dato", 12, DIM, false);
        battState.setPadding(0, dp(6), 0, 0);
        c.addView(battState);
        return c;
    }

    private View motorCard() {
        LinearLayout c = card();
        c.addView(label("MOTOR"));
        motorV = txt("—", 32, TXT, true);
        c.addView(motorV);
        motorSub = txt("Sin datos del carro", 13, DIM, false);
        c.addView(motorSub);
        return c;
    }

    private View musicCard() {
        LinearLayout c = card();
        c.addView(label("MÚSICA"));
        LinearLayout mc = new LinearLayout(this);
        mc.setGravity(Gravity.CENTER);
        mc.addView(mediaBtn("⏮", 26, KeyEvent.KEYCODE_MEDIA_PREVIOUS), new LinearLayout.LayoutParams(0, -2, 1f));
        TextView play = mediaBtn("⏯", 30, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE);
        GradientDrawable pb = new GradientDrawable();
        pb.setShape(GradientDrawable.OVAL);
        pb.setColor(Gfx.ACC);
        play.setBackground(pb);
        LinearLayout.LayoutParams pl = new LinearLayout.LayoutParams(dp(64), dp(64));
        pl.leftMargin = pl.rightMargin = dp(20);
        mc.addView(play, pl);
        mc.addView(mediaBtn("⏭", 26, KeyEvent.KEYCODE_MEDIA_NEXT), new LinearLayout.LayoutParams(0, -2, 1f));
        c.addView(mc, new LinearLayout.LayoutParams(-1, 0, 1f));
        return c;
    }

    private TextView mediaBtn(String s, int size, final int code) {
        TextView t = txt(s, size, TXT, false);
        t.setGravity(Gravity.CENTER);
        t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) {
            AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
            am.dispatchMediaKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, code));
            am.dispatchMediaKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, code));
        } });
        return t;
    }

    private LinearLayout card() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        GradientDrawable g = new GradientDrawable();
        g.setColor(CARD);
        g.setCornerRadius(dp(20));
        g.setStroke(1, 0x2900E5FF);
        c.setBackground(g);
        c.setPadding(dp(16), dp(14), dp(16), dp(14));
        return c;
    }

    private TextView label(String s) {
        TextView t = txt(s, 12, DIM, true);
        t.setLetterSpacing(0.1f);
        t.setSingleLine(true);
        t.setPadding(0, 0, 0, dp(6));
        return t;
    }

    private TextView txt(String s, float sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        Tono.letra(t, color);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setIncludeFontPadding(false);
        return t;
    }

    private LinearLayout.LayoutParams weight(boolean vertical, boolean gapAfter) {
        LinearLayout.LayoutParams l = vertical ? new LinearLayout.LayoutParams(-1, 0, 1f) : new LinearLayout.LayoutParams(0, -1, 1f);
        if (gapAfter) { if (vertical) l.bottomMargin = dp(12); else l.rightMargin = dp(12); }
        return l;
    }

    private int dp(float v) { return Math.round(v * density); }

    // ======================= apps: dock y cajón 6×3 =======================
    private void loadApps() {
        new Thread(new Runnable() { public void run() {
            PackageManager pm = getPackageManager();
            Intent i = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
            List<App> out = new ArrayList<App>();
            for (ResolveInfo r : pm.queryIntentActivities(i, 0)) {
                String pkg = r.activityInfo.packageName;
                if (pkg.equals(getPackageName())) continue;
                String label = String.valueOf(r.loadLabel(pm));
                String s = (pkg + " " + label).toLowerCase(Locale.ROOT);
                boolean hide = false;
                for (String k : HIDDEN) if (s.contains(k)) { hide = true; break; }
                if (!hide) out.add(new App(label, pkg, r.activityInfo.name));
            }
            final Collator col = Collator.getInstance(new Locale("es"));
            Collections.sort(out, new Comparator<App>() { public int compare(App a, App b) { return col.compare(a.label, b.label); } });
            App cam = new App("Cam", getPackageName(), "cam");
            cam.icon = getDrawable(R.drawable.cam);
            if (Build.VERSION.SDK_INT >= 26) out.add(cam);
            App aj = new App("Ajustes de Órbita", getPackageName(), "");   // al final: lo que antes estorbaba arriba
            aj.icon = getDrawable(R.drawable.ajustes);
            out.add(aj);
            // íconos del dock primero, así el dock aparece enseguida
            final List<App> dockApps = pickDock(out);
            for (App a : dockApps) a.icon = loadIcon(pm, a);
            apps = out;
            h.post(new Runnable() { public void run() { fillDock(dockApps); if (isOpen()) bindPage(); } });
            for (App a : out) if (a.icon == null) a.icon = loadIcon(pm, a);
            h.post(new Runnable() { public void run() { if (isOpen()) bindPage(); } });
        } }).start();
    }

    private Drawable loadIcon(PackageManager pm, App a) {
        try { return pm.getActivityIcon(new ComponentName(a.pkg, a.cls)); } catch (Exception e) { return null; }
    }

    private List<App> pickDock(List<App> all) {
        List<App> d = new ArrayList<App>();
        for (App a : all) {
            String s = (a.pkg + " " + a.label).toLowerCase(Locale.ROOT);
            for (String k : PROJECTION_KEYS) if (s.contains(k)) { d.add(a); break; }
        }
        while (d.size() > 2) d.remove(d.size() - 1);
        return d;
    }

    private App zlink;
    /** Lo mismo que el ícono de ZLINK, pero sin efecto al abrir (pedido del dueño: mantener 3 s encima del carro, sin ninguna señal). */
    private void abrirZlink() { if (zlink != null && !isOpen()) { launch(zlink); overridePendingTransition(0, 0); } }

    private void fillDock(List<App> d) {
        dock.removeAllViews();
        zlink = null;
        boolean celular = false;
        for (final App a : d) {
            if (!celular && a.pkg.contains("zjinnova")) {   // ZLINK: ícono propio, a juego con los demás de la columna (pedido del dueño). En la lista de apps va el suyo
                celular = true; zlink = a;
                View m = new Mando(this, Mando.CELULAR, null);
                m.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { launch(a); } });
                dock.addView(m, new LinearLayout.LayoutParams(-1, dp(72)));
                continue;
            }
            ImageView iv = new ImageView(this);
            iv.setImageDrawable(a.icon);   // ícono real, sin placa ni contorno
            iv.setPadding(dp(10), dp(10), dp(10), dp(10));
            iv.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { launch(a); } });
            dock.addView(iv, new LinearLayout.LayoutParams(-1, dp(84)));
        }
        for (int i : new int[]{Mando.CAMARA, Mando.CAM, Mando.VOLUMEN, Mando.BRILLO, Mando.BLUETOOTH, Mando.WIFI}) {
            final int tipo = i;
            if (mandos[i] == null) {
                mandos[i] = new Mando(this, i, null);
                mandos[i].setOnClickListener(new View.OnClickListener() { public void onClick(View v) { mando(tipo); } });
            }
            dock.addView(mandos[i], new LinearLayout.LayoutParams(-1, dp(72)));
        }
        pintarMandos();
    }

    // ======================= volumen, brillo, Bluetooth y Wi-Fi =======================
    private final Mando[] mandos = new Mando[Mando.CAM + 1];
    private Estado estado;
    private FrameLayout barra;
    private Mando barraMando;
    private long volEnviado;
    private final Runnable cerrarBarra = new Runnable() { public void run() { if (barra != null) root.removeView(barra); barra = null; barraMando = null; } };

    private float brilloPct() { return Math.max(0.18f, Math.min(1, brilloActual() / 255f)); }

    private void pintarMandos() {
        if (mandos[0] == null) return;
        if (estado == null) estado = new Estado(this);
        estado.refrescar();
        mandos[Mando.VOLUMEN].estado(estado.volumen(), true);
        mandos[Mando.BLUETOOTH].estado(1, estado.btOn);
        mandos[Mando.WIFI].estado(1, estado.wifiOn);
        if (barraMando != null) barraMando.estado(barra.getTag().equals(Mando.VOLUMEN) ? estado.volumen() : brilloPct(), true);
    }

    private void mando(final int tipo) {
        if (tipo == Mando.CAMARA) { camara.aMano(); return; }
        if (tipo == Mando.CAM) { cam(); return; }
        if (tipo == Mando.BLUETOOTH || tipo == Mando.WIFI) {
            try { startActivity(new Intent(tipo == Mando.WIFI ? Settings.ACTION_WIFI_SETTINGS : Settings.ACTION_BLUETOOTH_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { }
            return;
        }
        if (tipo == Mando.BRILLO && !canWrite()) {
            try { startActivity(new Intent("android.settings.action.MANAGE_WRITE_SETTINGS", Uri.parse("package:" + getPackageName()))); } catch (Exception e) { }
            return;
        }
        cerrarBarra.run();
        barra = new FrameLayout(this);
        barra.setTag(tipo);
        barra.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { cerrarBarra.run(); } });   // tocar afuera la cierra
        barraMando = new Mando(this, tipo, new Mando.Cambio() { public void poner(float v, boolean fin) {
            h.removeCallbacks(cerrarBarra);
            if (fin) h.postDelayed(cerrarBarra, 3500);
            if (tipo == Mando.VOLUMEN) ponerVolumen(v, fin); else ponerBrillo(v, fin);
        } });
        barraMando.estado(tipo == Mando.VOLUMEN ? estado.volumen() : brilloPct(), true);
        int[] o = new int[2], q = new int[2];
        mandos[tipo].getLocationInWindow(o); root.getLocationInWindow(q);
        FrameLayout.LayoutParams l = new FrameLayout.LayoutParams(dp(460), dp(76));
        l.leftMargin = dp(96); l.topMargin = o[1] - q[1] + (mandos[tipo].getHeight() - dp(76)) / 2;
        barra.addView(barraMando, l);
        root.addView(barra, new FrameLayout.LayoutParams(-1, -1));
        h.removeCallbacks(cerrarBarra);
        h.postDelayed(cerrarBarra, 4500);
    }

    /** El volumen de la radio va por sus propias órdenes (ver FINDINGS.md): primero sin su ventana en medio; si no hizo caso, la normal. */
    private void ponerVolumen(float v, boolean fin) {
        long t = SystemClock.elapsedRealtime();
        if (!fin && t - volEnviado < 120) return;
        volEnviado = t;
        ContentResolver cr = getContentResolver();
        if (Settings.System.getInt(cr, "mcu_system_volume", -1) < 0) {
            android.media.AudioManager a = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            try { a.setStreamVolume(android.media.AudioManager.STREAM_MUSIC, Math.round(v * a.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC)), 0); } catch (Exception e) { }
            return;
        }
        final int n = Math.round(v * Settings.System.getInt(cr, "mcu_max_volume", 40));
        if (n > 0) sendBroadcast(new Intent("com.nwd.action.ACTION_HIGHTEMP_TRIGGER").putExtra("extra_volume", n));
        h.removeCallbacks(volSeguro);
        volPedido = n;
        if (fin) h.postDelayed(volSeguro, n > 0 ? 700 : 0);
    }
    private int volPedido;
    private final Runnable volSeguro = new Runnable() { public void run() {
        if (Settings.System.getInt(getContentResolver(), "mcu_system_volume", -1) != volPedido)
            sendBroadcast(new Intent("com.nwd.action.ACTION_REQUEST_SET_SYSTEM_VOLUME").putExtra("extra_volume", volPedido));
    } };

    /** A mano manda el dedo: el horario no lo toca hasta su próximo cambio. A la radio se le avisa una sola vez, al soltar. */
    private void ponerBrillo(float v, boolean fin) {
        guardUntil = 0; fadeGoal = -1; lastAutoPct = Math.round(brightAt(horaDecimal()));
        try { writeBrightness(getContentResolver(), Math.max(MIN_BRIGHTNESS, Math.round(v * 255)), fin ? Math.round(v * 100) : -1); } catch (Exception e) { }
        lastWritten = -1;
    }

    /** La configuración de la cámara 360; si la cámara está abierta, sigue abierta al volver. */
    void menu360() { if (camara != null && camara.abierta) camara.alMenu(); startActivity(new Intent().setClassName(this, "pe.radio.orbita360.Menu")); }

    private void ajustes() {
        Obd o = obd;
        new Cuadro(this, Tono::c).menu("Ajustes de Órbita", "Versión " + version().replaceFirst("(-local)?(-vista)?$", ""),
                new Cuadro.Fila(Cuadro.COLORES, "Colores", colores.resumen(), () -> { closeDrawer(); colores.abrir(); }),
                new Cuadro.Fila(Cuadro.CAMARA, "Cámara 360", "Cómo se abre, guías, grabaciones y calibración", this::menu360),
                new Cuadro.Fila(Cuadro.OBD, "Adaptador OBD2", o == null ? "Se conecta solo" : o.fase == Obd.VIVO ? "Conectado al carro" : o.mensaje, () -> { closeDrawer(); if (auto != null) auto.elegir(); }),
                new Cuadro.Fila(Cuadro.LUZ, "Comprobar luces", "Enciendes una por una y el carro dice cómo avisa cada una", () -> { closeDrawer(); probarLuces(0); }),
                new Cuadro.Fila(Cuadro.INFORME, "Guardar informe", "Fotos y registros en el USB, para revisar una falla", () -> { closeDrawer(); if (camara != null) camara.informe(); }),
                new Cuadro.Fila(Cuadro.BAJAR, "Actualizar Órbita", "Busca si hay una versión nueva", () -> new Upd(Lite.this, android.R.style.Theme_DeviceDefault_Dialog_Alert).check()));
    }

    // ======================= prueba guiada de luces =======================
    private static final String[][] PRUEBA = {{"Todo apagado", "Con el motor encendido y en P, apaga todas las luces."}, {"Intermitentes", "Enciende las luces intermitentes (el triángulo rojo) y déjalas puestas."},
            {"Direccional izquierda", "Apaga las intermitentes y pon la direccional izquierda."}, {"Direccional derecha", "Ahora la direccional derecha."}, {"Luces de posición", "Apaga la direccional y enciende las luces de posición (el primer giro de la perilla)."},
            {"Luces bajas", "Enciende las luces bajas."}, {"Luces altas", "Pon las luces altas."}, {"Neblineros", "Vuelve a las bajas y enciende los neblineros. Si no tienes, toca «Saltar»."},
            {"Freno", "Apaga las luces y mantén pisado el freno."}, {"Aire acondicionado", "Suelta el freno y enciende el aire acondicionado con el ventilador."}};

    private void probarLuces(final int i) {
        final Cuadro c = new Cuadro(this, Tono::c);
        if (i >= PRUEBA.length) { c.aviso("Listo, prueba terminada", "Quedó guardada en el USB. Llévalo a la computadora y con eso se corrige cada luz.", "Listo", null, null); return; }
        c.aviso((i + 1) + " de " + PRUEBA.length + " · " + PRUEBA[i][0], PRUEBA[i][1] + "\n\nCuando esté, toca «Ya está» y no cambies nada por 7 segundos.", "Ya está", () -> {
            final Cuadro l = new Cuadro(this, Tono::c);
            final boolean[] deja = {false};
            boolean va = obd != null && obd.probar(PRUEBA[i][0], () -> h.post(() -> { if (deja[0]) return; l.cerrar(); probarLuces(i + 1); }));
            if (va) l.aviso("Leyendo el carro…", PRUEBA[i][0] + ". No cambies nada todavía.", "Cancelar", () -> deja[0] = true, null);
            else l.aviso("El carro no está respondiendo", "Hace falta el adaptador OBD2 conectado y el contacto puesto.", "Listo", null, null);
        }, i == 0 ? "Cancelar" : "Saltar", i == 0 ? null : () -> probarLuces(i + 1));
    }

    private void launch(App a) {
        if (a.cls.isEmpty()) { ajustes(); return; }
        if (a.cls.equals("cam")) { cam(); return; }
        try {
            startActivity(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
                    .setComponent(new ComponentName(a.pkg, a.cls))
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED));
        } catch (Exception e) {
            android.widget.Toast.makeText(this, "No se pudo abrir " + a.label, android.widget.Toast.LENGTH_SHORT).show();
        }
    }

    /** La cámara aparte de las cuatro del 360: verla, grabarla y dónde guardar. */
    private void cam() { startActivity(new Intent().setClassName(this, "pe.radio.orbita360.Cam")); }

    private void fondoApps() {
        float[] e = Tono.escena();
        drawer.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, Tono.estilo != Tono.OSCURO ? new int[]{rgb(e, 6), rgb(e, 3)} : new int[]{0xFF0B1014, 0xFF1A2228}));
    }
    private static int rgb(float[] e, int i) { return 0xFF000000 | Math.round(e[i] * 255) << 16 | Math.round(e[i + 1] * 255) << 8 | Math.round(e[i + 2] * 255); }

    @Override public void startActivity(Intent i) { if (Version.deja(this, i)) super.startActivity(i); }

    /** Por qué el carro se ve desde donde se ve. */
    String porqueCarro() { return auto == null ? "" : auto.carro().porque(); }

    Colores colores;
    private static int minuto() { Calendar c = Calendar.getInstance(); return Version.minuto(c.get(Calendar.HOUR_OF_DAY) * 60 + c.get(Calendar.MINUTE)); }
    /** De día uno y de noche otro. Mientras se eligen, manda el que se está probando. */
    void colorDeLaHora() { if (colores.abierto()) return; int t = colores.toca(minuto()); if (t != Tono.estilo) apariencia(t); }

    /** Cambia los colores de toda la pantalla al momento. */
    void apariencia(int tono) {
        Tono.poner(tono, root);
        fondoApps();
        if (isOpen()) bindPage();
        if (auto != null) auto.carro().requestRender();
    }

    private View buildDrawer() {
        drawer = new FrameLayout(this);
        fondoApps();
        drawer.setVisibility(View.GONE);
        drawer.setClickable(true);
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(30), dp(26), dp(30), dp(14));
        drawer.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { closeDrawer(); } });   // tocar un espacio vacío lo cierra
        drawer.addView(col, new FrameLayout.LayoutParams(-1, -1));

        // solo apps, sin títulos ni botones. 3 filas × 5 columnas; las casillas se crean una vez y se rellenan por página
        grid = new LinearLayout(this);
        grid.setOrientation(LinearLayout.VERTICAL);
        for (int r = 0; r < ROWS; r++) {
            LinearLayout line = new LinearLayout(this);
            for (int c = 0; c < COLS; c++) {
                LinearLayout t = new LinearLayout(this);
                t.setOrientation(LinearLayout.VERTICAL);
                t.setGravity(Gravity.CENTER);
                ImageView iv = new ImageView(this);
                t.addView(iv, new LinearLayout.LayoutParams(dp(128), dp(128)));
                TextView l = txt("", 18, TXT, false);
                l.setSingleLine(true);
                l.setEllipsize(TextUtils.TruncateAt.END);
                l.setGravity(Gravity.CENTER);
                l.setPadding(dp(4), dp(12), dp(4), 0);
                t.addView(l, new LinearLayout.LayoutParams(-1, -2));
                tiles.add(t);
                line.addView(t, new LinearLayout.LayoutParams(0, -1, 1f));
            }
            grid.addView(line, new LinearLayout.LayoutParams(-1, 0, 1f));
        }
        col.addView(grid, new LinearLayout.LayoutParams(-1, 0, 1f));
        dots = new LinearLayout(this);
        dots.setGravity(Gravity.CENTER);
        col.addView(dots, new LinearLayout.LayoutParams(-1, dp(24)));
        return drawer;
    }

    private LinearLayout grid;
    private int pages() { return Math.max(1, (apps.size() + PER_PAGE - 1) / PER_PAGE); }

    private void bindPage() {
        final List<App> list = apps;
        page = Math.max(0, Math.min(page, pages() - 1));
        for (int i = 0; i < PER_PAGE; i++) {
            ViewGroup t = (ViewGroup) tiles.get(i);
            int idx = page * PER_PAGE + i;
            if (idx >= list.size()) { t.setVisibility(View.INVISIBLE); t.setOnClickListener(null); t.setOnLongClickListener(null); continue; }
            final App a = list.get(idx);
            t.setVisibility(View.VISIBLE);
            ((ImageView) t.getChildAt(0)).setImageDrawable(a.icon);
            if (a.pkg.equals(getPackageName()) && a.icon != null) a.icon.setTint(Tono.c(0xFFF2F5F7));   // los de Ajustes y Cam son nuestros y van con la pantalla; los de las apps no se tocan
            TextView l = (TextView) t.getChildAt(1);
            l.setText(a.label);
            l.setShadowLayer(Tono.claro() ? 0 : dp(3), 0, dp(1), 0xCC000000);   // etiqueta sin fondo; sobre oscuro, con sombra
            t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { launch(a); } });
            t.setOnLongClickListener(new View.OnLongClickListener() { public boolean onLongClick(View v) {
                if (!a.pkg.equals(getPackageName())) try {
                    startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + a.pkg))
                            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                } catch (Exception e) { }
                return true;
            } });
        }
        dots.removeAllViews();
        int n = pages();
        for (int i = 0; n > 1 && i < n; i++) {
            View d = new View(this);
            GradientDrawable g = new GradientDrawable();
            g.setShape(GradientDrawable.OVAL);
            g.setColor(Tono.c(i == page ? Gfx.ACC : 0x44FFFFFF));
            d.setBackground(g);
            LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(dp(9), dp(9));
            l.leftMargin = l.rightMargin = dp(5);
            dots.addView(d, l);
        }
    }

    private boolean isOpen() { return drawer.getVisibility() == View.VISIBLE; }

    private void openDrawer() {
        if (isOpen()) return;
        page = 0;
        bindPage();
        drawer.setTranslationX(root.getWidth());
        drawer.setVisibility(View.VISIBLE);
        drawer.animate().translationX(0).setDuration(200).withEndAction(new Runnable() {
            public void run() { root.requestTransparentRegion(drawer); drawer.requestLayout(); if (autoOn()) auto.tapar(true); else road.setVisibility(View.INVISIBLE); }   // tapada: no se dibuja
        }).start();
    }

    private void closeDrawer() {
        if (!isOpen()) return;
        if (autoOn()) auto.tapar(false); else road.setVisibility(View.VISIBLE);
        drawer.animate().translationX(root.getWidth()).setDuration(180).withEndAction(new Runnable() {
            public void run() { drawer.setVisibility(View.GONE); immersive(); }
        }).start();
    }

    // ======================= gestos: ← abre el cajón; dentro, ←/→ cambian de página =======================
    private float downX, downY;
    private boolean swiping;

    @Override
    public boolean dispatchTouchEvent(MotionEvent e) {
        switch (e.getActionMasked()) {
            case MotionEvent.ACTION_DOWN:
                downX = e.getX(); downY = e.getY(); swiping = false;
                enCarro = !isOpen() && autoOn() && auto.enCarro(downX, downY);
                break;
            case MotionEvent.ACTION_MOVE:
                if (!swiping && !enCarro && barra == null && (camara == null || !camara.abierta)) {
                    float dx = e.getX() - downX, dy = e.getY() - downY;
                    if (Math.abs(dx) > dp(40) && Math.abs(dx) > Math.abs(dy) * 1.5f) {
                        swiping = true;   // a partir de aquí es un gesto: se cancela el toque en la vista de abajo
                        MotionEvent c = MotionEvent.obtain(e);
                        c.setAction(MotionEvent.ACTION_CANCEL);
                        super.dispatchTouchEvent(c);
                        c.recycle();
                    }
                }
                if (swiping) return true;
                break;
            case MotionEvent.ACTION_UP:
                if (swiping) {
                    swiping = false;
                    float dx = e.getX() - downX;
                    if (Math.abs(dx) > dp(80)) onSwipe(dx < 0);
                    return true;
                }
                break;
            case MotionEvent.ACTION_CANCEL:
                swiping = false;
                break;
        }
        return super.dispatchTouchEvent(e);
    }

    private boolean enCarro = false;   // girando el carro 3D: no abre las apps

    /** Cambia de página con un deslizamiento corto. */
    private void pasar(int lado) {
        bindPage();
        grid.animate().cancel();
        grid.setTranslationX(lado * root.getWidth() / 3f); grid.setAlpha(0);
        grid.animate().translationX(0).alpha(1).setDuration(200).withLayer().start();
    }

    private void onSwipe(boolean toLeft) {
        if (!isOpen()) { if (toLeft) openDrawer(); return; }
        if (toLeft) { if (page < pages() - 1) { page++; pasar(1); } }
        else if (page == 0) closeDrawer();
        else { page--; pasar(-1); }
    }

    // ======================= datos del carro y viaje =======================
    void conectar() { if (obd == null) { obd = new Obd(this, prefs); if (!accOn) obd.pausar(true); obd.alCambiar = new Runnable() { public void run() { h.post(puertasTick); if (auto != null) auto.ya(); } }; obd.iniciar(); } }

    void desconectar() { if (obd != null) obd.parar(); obd = null; }

    private boolean vivo() { return obd != null && obd.fase == Obd.VIVO; }

    private Object dato(String k) { return vivo() ? obd.v.get(k) : null; }

    /** Cada 200 ms: velocidad del carro al velocímetro y suma del recorrido. */
    private final Runnable marcha = new Runnable() {
        public void run() {
            long now = SystemClock.elapsedRealtime();
            Object x = dato("velocidad");
            float kmh = x instanceof Number ? ((Number) x).floatValue() : 0;
            float dt = lastVel == 0 ? 0 : Math.min(1f, (now - lastVel) / 1000f);
            if (dt > 0) {
                gNow = gNow * 0.8f + ((kmh - curKmh) / 3.6f / dt / 9.81f) * 0.2f;
                if (kmh > 0) { distM += kmh / 3.6f * dt; movingMs += (long) (dt * 1000); }
            }
            lastVel = now;
            if (kmh != curKmh) { curKmh = kmh; gauge.setSpeed(kmh); road.setSpeed(kmh); }
            if (kmh > maxKmh) maxKmh = kmh;
            h.postDelayed(this, 200);
        }
    };

    // ======================= aviso de puertas encima de otras apps =======================
    private Aviso aviso;
    private boolean visible = false;
    /** Lo que solo trae la versión QA; en la productiva es null. */
    final Extra extra = Version.extra();

    void revisarPuertas() { h.removeCallbacks(puertasTick); puertasTick.run(); }

    /** Con la reversa puesta manda la cámara: el aviso no debe taparla. Lo dice el carro por el adaptador o la propia radio. */
    private boolean reversaRadio = false;
    private Camara360 camara;
    Pie pie;   // el ícono de las apps y los testigos: una sola fila para el inicio y la cámara
    private View encima, columna;   // todo lo que va sobre el carro; la columna de íconos

    /** Los datos y los íconos se retiran para dejar sitio a la cámara 360, o vuelven. */
    void esconder(final boolean si, boolean animado) {
        if (si) colores.cerrar();   // la cámara manda
        if (barra != null) cerrarBarra.run();
        if (si) listo();
        if (si && isOpen()) closeDrawer();
        pie.enCamara(si, animado);
        encima.animate().cancel(); columna.animate().cancel();
        encima.setVisibility(View.VISIBLE);
        int d = animado ? 260 : 0, e = animado && !si ? 650 : 0;
        encima.animate().alpha(si ? 0 : 1).setStartDelay(e).setDuration(d).withLayer().withEndAction(new Runnable() { public void run() { if (si) encima.setVisibility(View.INVISIBLE); } }).start();
        columna.animate().translationX(si ? -dp(90) : 0).setStartDelay(e).setDuration(d).start();
    }

    boolean seVe() { return visible; }

    // ======================= entrada al encender la radio =======================
    private View arriba;
    private boolean entro;

    /** Una sola vez por encendido de la radio. Ni los avisos de contacto (sueltan muchos) ni que la app se reinicie la repiten. */
    private boolean recienEncendida() {
        int n = Build.VERSION.SDK_INT >= 24 ? Settings.Global.getInt(getContentResolver(), Settings.Global.BOOT_COUNT, -1) : -1;
        if (n == prefs.getInt("entrada.encendido", -2)) return false;
        prefs.edit().putInt("entrada.encendido", n).apply();
        return true;
    }

    /** La radio casi nunca se apaga del todo: al quitar el contacto se duerme, y al volver Android no cuenta un encendido nuevo. También vale si estuvo apagada o dormida más de un minuto; los avisos seguidos de contacto, no. */
    private static final long DORMIDA = 60000;
    private long entroEn, entrarHasta;
    private void volverAEntrar(String por) {
        long t = SystemClock.elapsedRealtime();
        if (!entro || entroEn > 0 && t - entroEn < DORMIDA) return;
        entrarHasta = t + 5000;   // si en ese rato no se ve el inicio (quedó CarPlay adelante), no se hace
        if (Build.VERSION.SDK_INT >= 26) pe.radio.orbita360.Registro.anotar("entrada: toca otra vez, " + por);
        entrarSiToca();
    }
    private void entrarSiToca() {
        if (!visible || SystemClock.elapsedRealtime() > entrarHasta) return;
        entrarHasta = 0;
        if (!enReversa() && curKmh < 3) entrada();
    }

    /** El carro hace su entrada y después llegan los íconos, cada grupo desde su lado. */
    void entrada() {
        if (!autoOn() || isOpen() || camara != null && camara.abierta) { listo(); return; }
        entro = true; entroEn = SystemClock.elapsedRealtime();
        if (Build.VERSION.SDK_INT >= 26) pe.radio.orbita360.Registro.anotar("entrada: se muestra");
        auto.carro().entrada();
        int d = 3700;
        encima.setAlpha(1); encima.setVisibility(View.VISIBLE);
        auto.entrar(d);
        Auto.desde(arriba, 0, -dp(80), d);
        int n = 0;
        for (int i = 0; i < dock.getChildCount(); i++) Auto.desde(dock.getChildAt(i), -dp(110), 0, d + 70 * n++);
        pie.entrar(d);
    }

    /** Todo en su sitio, sin animación: si algo urgente interrumpe la entrada, o si el carro no se pudo dibujar. */
    private void listo() {
        entro = true;
        if (auto != null) auto.yaEntro();
        pie.yaEntro();
        List<View> v = new ArrayList<View>();
        for (int i = 0; i < dock.getChildCount(); i++) v.add(dock.getChildAt(i));
        v.add(arriba);
        for (View x : v) { x.animate().cancel(); x.setTranslationX(0); x.setTranslationY(0); }
        if (camara == null || !camara.abierta) encima.setAlpha(1);
    }

    private boolean enReversa() { return reversaRadio || "R".equals(dato("marcha")); }
    private final BroadcastReceiver reversaRx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { reversaRadio = i.getByteExtra("extra_back_state", (byte) 0) != 0; revisarPuertas(); }
    };

    private final Runnable puertasTick = new Runnable() {
        public void run() {
            h.removeCallbacks(this);
            if (aviso == null) aviso = new Aviso(Lite.this);
            Map<String, Object> otro = extra == null ? null : extra.puertas();
            if (camara != null) { if (otro != null) camara.avisar(otro, "R".equals(otro.get("marcha")), ((Number) otro.get("velocidad")).floatValue()); else camara.avisar(vivo() ? obd.v : null, enReversa(), curKmh); }
            aviso.actualizar(otro != null ? otro : vivo() ? obd.v : null, otro != null ? ((Number) otro.get("velocidad")).floatValue() : curKmh, (camara != null && camara.abierta) || Build.VERSION.SDK_INT >= 26 && pe.radio.orbita360.PruebaCamara.seVe() || (extra == null || !extra.siempre()) && (visible || (otro != null ? "R".equals(otro.get("marcha")) : enReversa())));
            h.postDelayed(this, otro != null ? 100 : 500);   // con el carro real no espera: el adaptador lo llama apenas cambia una puerta
        }
    };

    private void updateDriveState() {
        float g = curKmh < 2 ? 0 : gNow;
        gauge.setSub(dato("velocidad") == null ? (obd == null || !accOn ? "Contacto apagado" : obd.fase == Obd.APAGADO ? "Pon el contacto en ON" : "Conecta el adaptador para ver la velocidad")
                : curKmh < 2 ? "Estacionado" : g > 0.10f ? "Acelerando ▲" : g < -0.15f ? "Frenando ▼" : "En marcha");
        gauge.setAccel(g);
    }

    private void updateTrip() {
        tripBig.setText(String.format(Locale.US, "%.1f km", distM / 1000f));
        float hrs = movingMs / 3600000f;
        String avg = hrs > 0.003f ? String.format(Locale.US, "%.0f", (distM / 1000f) / hrs) : "--";
        long m = movingMs / 60000;
        String dur = m >= 60 ? (m / 60) + "h " + (m % 60) + "m" : m + "m";
        tripSub.setText(dur + " · prom. " + avg + " · máx. " + Math.round(maxKmh) + " km/h");
    }

    private void feedLive() {
        topBatt.setText(batteryV >= 0 ? String.format(Locale.US, "%.1f V", batteryV) : "");
        if (batteryV >= 0) battV.setText(String.format(Locale.US, "%.1f V", batteryV)); else battV.setText("—");
        battState.setText(batteryV < 0 ? "Sin dato" : batteryV >= 13.3f ? "Cargando" : batteryV >= 12.4f ? "Bien" : batteryV >= 12.0f ? "Baja" : "Muy baja");
        battBar.setFraction(batteryV < 0 ? 0 : (batteryV - 11.6f) / (14.4f - 11.6f));
        Object t = dato("temp_motor"), r = dato("rpm");
        motorV.setText(t instanceof Number ? ((Number) t).intValue() + " °C" : "—");
        motorSub.setText(r instanceof Number ? ((Number) r).intValue() + " rpm" : "Sin datos del carro");
    }

    // ======================= reloj y tick de 1 s =======================
    private void updateClock() {
        Calendar c = Calendar.getInstance();
        int min = c.get(Calendar.HOUR_OF_DAY) * 60 + c.get(Calendar.MINUTE);
        if (min == lastMinute) return;
        lastMinute = min;
        int h12 = c.get(Calendar.HOUR);
        String t = (h12 == 0 ? 12 : h12) + ":" + String.format(Locale.US, "%02d", c.get(Calendar.MINUTE));
        SpannableString s = new SpannableString(t + " " + (c.get(Calendar.AM_PM) == Calendar.AM ? "AM" : "PM"));
        s.setSpan(new RelativeSizeSpan(0.45f), t.length() + 1, s.length(), 0);
        clock.setText(s);
        String d = new java.text.SimpleDateFormat("EEE d MMM", new Locale("es")).format(c.getTime());
        date.setText(d);
    }

    private final Runnable tick = new Runnable() {
        public void run() {
            updateClock();
            colorDeLaHora();
            revisarContacto();
            if (alFrente || !visible) { enforceMinBrightness(); applyAutoBrightness(); }   // con el panel de la radio abierto no se toca el brillo
            if ((SystemClock.elapsedRealtime() / 1000) % 3 == 0)
                try { sendBroadcast(new Intent("com.nwd.action.ACTION_QUERY_CAN_BATTERY_VOLTAGE")); } catch (Exception e) { }
            if (auto != null) auto.respaldo(batteryV);
            pintarMandos();
            if (!isOpen()) { updateDriveState(); updateTrip(); feedLive(); }
            h.postDelayed(this, 1000);
        }
    };

    // ======================= receptores =======================
    private final BroadcastReceiver voltageRx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) {
            int raw = i.getIntExtra("extra_voltage_value", -1);
            if (raw >= 132 && batteryV < 13.2f && obd != null) obd.despertar("el motor encendió (" + raw / 10f + " V)");
            if (raw >= 0) batteryV = raw / 10f;
        }
    };

    private final BroadcastReceiver packagesRx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { if (userReady) loadApps(); }
    };

    private final BroadcastReceiver wakeRx = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) {
            if ("com.nwd.action.ACTION_BACKLIGHT_SWITCH_CHANGE".equals(i.getAction()) && !i.getBooleanExtra("extra_backlight_switch", true)) return;
            if ("com.nwd.action.ACTION_MCU_STATE_CHANGE".equals(i.getAction())) contacto(i);
            else if (Intent.ACTION_SCREEN_ON.equals(i.getAction()) || "com.android.action.ACTION_INIT_FINISH".equals(i.getAction())) despertar("la radio encendió");
            brightGuard();
        }
    };

    /**
     * La radio avisa el contacto (ACC): 1 = encendido, 2 y 3 = apagándose, 0 = se va a dormir (com.nwd.kernel, DeviceState).
     * Al apagar el carro se suelta el adaptador OBD para que pueda dormirse y no gaste la batería; al encender se vuelve a conectar.
     */
    private void contacto(Intent i) {
        Object x = i.getExtras() == null ? null : i.getExtras().get("extra_mcu_state");   // la radio lo manda como byte
        if (!(x instanceof Number)) return;
        int e = ((Number) x).intValue();
        if (Build.VERSION.SDK_INT >= 26) pe.radio.orbita360.Registro.anotar("contacto (launcher): " + e);
        if (e == 1) {
            long fuera = apagadoEn == 0 ? 0 : SystemClock.elapsedRealtime() - apagadoEn;
            apagadoEn = 0;
            despertar("la radio avisa que hay contacto");
            if (fuera > DORMIDA) volverAEntrar("el contacto estuvo quitado " + fuera / 1000 + " s");
            return;
        }
        accOn = false; apagadoEn = SystemClock.elapsedRealtime();
        if (obd != null) obd.pausar(true);
    }
    private boolean accOn = true;
    private long apagadoEn;

    /** El aviso de contacto a veces no llega: cualquier señal de que la radio está despierta sirve para volver a buscar el adaptador y la cámara. */
    private void despertar(String por) {
        boolean antes = accOn;
        accOn = true;
        if (obd != null) { if (!antes) obd.pausar(false); obd.despertar(por); }
        if (Build.VERSION.SDK_INT >= 26) pe.radio.orbita360.Servicio.despertar();
    }

    /** Cada segundo: si la radio dijo «apagado» pero sigue encendida, no estaba apagada. */
    private void revisarContacto() {
        if (accOn || SystemClock.elapsedRealtime() - apagadoEn < 20000) return;
        android.os.PowerManager p = (android.os.PowerManager) getSystemService(POWER_SERVICE);
        if (p.isInteractive()) despertar("la radio sigue encendida");
    }

    // ======================= brillo: mínimo 18 % + horario fijo =======================
    private boolean canWrite() { return Build.VERSION.SDK_INT < 23 || Settings.System.canWrite(this); }

    /** Si algo (la radio u otra app) dejó el brillo por debajo del mínimo, lo sube. */
    private void enforceMinBrightness() {
        try {
            ContentResolver cr = getContentResolver();
            int b = Settings.System.getInt(cr, Settings.System.SCREEN_BRIGHTNESS, 128);
            if (b < MIN_BRIGHTNESS && canWrite()) Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS, MIN_BRIGHTNESS);
        } catch (Exception e) { }
    }

    /** La radio (BackLightManager de NWD) restaura su brillo guardado al arrancar/encender el auto: se impone 3 min. */
    private void brightGuard() {
        long now = SystemClock.elapsedRealtime();
        if (now < guardUntil) return;   // no se alarga: si no, los broadcasts de la radio la mantienen para siempre
        lastAutoPct = -1;
        guardWrites = 0;
        guardUntil = now + 180000;
    }
    /** Máx. 3 correcciones por ventana, separadas 5 s (sin esto, launcher y radio se pelean el brillo y parpadea). */
    private int guardWrites = 0, lastWritten = -1;
    private long lastGuardWrite = 0;

    private boolean alFrente = true;
    private int brilloAntes = -1;
    private int brilloActual() { return Settings.System.getInt(getContentResolver(), Settings.System.SCREEN_BRIGHTNESS, 128); }
    private static float horaDecimal() { Calendar c = Calendar.getInstance(); return c.get(Calendar.HOUR_OF_DAY) + c.get(Calendar.MINUTE) / 60f; }

    private void applyAutoBrightness() {
        long now = SystemClock.elapsedRealtime();
        if (lastTickAt > 0 && now - lastTickAt > 15000) { brightGuard(); despertar("la radio estuvo dormida"); if (now - lastTickAt > DORMIDA) volverAEntrar("la radio durmió " + (now - lastTickAt) / 1000 + " s"); }
        lastTickAt = now;
        if (!canWrite()) return;
        Calendar cal = Calendar.getInstance();
        float hr = cal.get(Calendar.HOUR_OF_DAY) + cal.get(Calendar.MINUTE) / 60f;
        int target = Math.round(brightAt(hr));
        int goal = Math.max(MIN_BRIGHTNESS, Math.min(255, Math.round(target * 255f / 100f)));
        try {
            ContentResolver cr = getContentResolver();
            int cur = Settings.System.getInt(cr, Settings.System.SCREEN_BRIGHTNESS, goal);
            if (now < guardUntil) {
                // la orden a la radio va solo la 1.ª vez: ella la pasa a su escala y escribe otro valor
                if (Math.abs(cur - goal) > 3 && guardWrites < 3 && now - lastGuardWrite >= 5000) {
                    writeBrightness(cr, goal, guardWrites == 0 ? target : -1);
                    guardWrites++;
                    lastGuardWrite = now;
                }
                lastAutoPct = target; fadeGoal = -1;
                return;
            }
            // fuera del arranque: solo al cambiar el valor del horario (un ajuste manual se respeta), con transición de ~30 s
            if (target != lastAutoPct) { lastAutoPct = target; fadeGoal = goal; lastWritten = -1; }
            if (fadeGoal < 0) return;
            if (lastWritten >= 0 && Math.abs(cur - lastWritten) > 3) { fadeGoal = -1; lastWritten = -1; return; }   // otro lo cambió: se respeta
            int next = goal;
            if (Math.abs(goal - cur) > 3) {
                int step = Math.max(2, Math.abs(goal - cur) / 30 + 1);
                next = cur + (goal > cur ? Math.min(step, goal - cur) : -Math.min(step, cur - goal));
            }
            if (next != cur) writeBrightness(cr, next, -1);
            if (next == goal) fadeGoal = -1;
        } catch (Exception e) { fadeGoal = -1; }
    }

    /** Escribe el brillo; con pct >= 0 también se lo pide a la radio NWD para que no lo vuelva a pisar. */
    private void writeBrightness(ContentResolver cr, int v, int pct) {
        Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS_MODE, 0);
        Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS, v);
        lastWritten = v;
        if (pct >= 0) {
            try { sendBroadcast(new Intent("com.nwd.action.ACTION_SET_BRIGHTNESS").putExtra("extra_brightness", Math.max(18, pct))); } catch (Exception e) { }
        }
    }

    /** Porcentaje del horario a la hora dada: curva suave (coseno) entre puntos, nunca menos de 18 %. */
    private static float brightAt(float hour) {
        String[] parts = BANDS.split(",");
        int[][] l = new int[parts.length][2];
        for (int i = 0; i < parts.length; i++) {
            String[] hp = parts[i].split(":");
            l[i][0] = Integer.parseInt(hp[0]); l[i][1] = Integer.parseInt(hp[1]);
        }
        int[] prev = l[l.length - 1], next = l[0];
        for (int i = 0; i < l.length; i++) if (l[i][0] <= hour) { prev = l[i]; next = l[(i + 1) % l.length]; }
        float span = next[0] - prev[0];
        if (span <= 0) span += 24;
        float t = hour - prev[0];
        if (t < 0) t += 24;
        float f = Math.max(0, Math.min(1, t / span));
        return Math.max(18f, prev[1] + (next[1] - prev[1]) * (1 - (float) Math.cos(Math.PI * f)) / 2f);
    }

    private String version() {
        try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return "?"; }
    }
}
