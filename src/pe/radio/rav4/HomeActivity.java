package pe.radio.rav4;

import android.app.Activity;
import android.app.ActivityManager;
import android.app.AlertDialog;
import android.bluetooth.BluetoothAdapter;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.location.GnssStatus;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.net.Uri;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.StatFs;
import android.os.SystemClock;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.inputmethod.InputMethodManager;
import android.widget.BaseAdapter;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.GridView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

public class HomeActivity extends Activity {

    /** Brillo mínimo: con valores menores la pantalla de esta radio se apaga. */
    /** Brillo mínimo: 18 % de 255. Por debajo la pantalla de esta radio se apaga. */
    private static final int MIN_BRIGHTNESS = 46;

    private static final String[] PROJECTION_KEYS = {"carlink", "carplay", "android auto", "androidauto",
            "zlink", "mirror", "autokit", "tlink", "easyconn", "carbit", "phonelink", "screen cast", "airplay"};
    private static final String[] DOCK_FIXED = {"com.ivicar.avm"};
    private static final String[] DEFAULT_HIDDEN = {"com.nwd.guidebookskin", "com.nwd.appmall", "com.nwd.can.setting",
            "salvapantalla", "screensaver", "protector", "cd coche", "car cd", "instrucciones", "appstore", "datos del autom"};

    private final Handler h = new Handler();
    private SharedPreferences prefs;
    private Set<String> hidden, pinned, dockKeys = new HashSet<String>();
    private Theme.Pal P;
    private WebHome web;   // != null cuando la interfaz es la web (assets/web)
    private ModernHome modern;   // != null con las interfaces Compose / React Native / Flutter
    private String modernEngine;
    private LauncherData data;
    private boolean lastDark;

    // vistas (pueden ser null según el tema)
    private FrameLayout root;
    private Views.Gauge gauge;
    private Views.Spark spark;
    private TextView clock, date, prompt, chips, sysPanel, gnssMini;
    private TextView tDist, tTime, tAvg, tMax;
    // Cockpit (igual al de la interfaz web)
    private Views.CockpitGauge cockGauge;
    private Views.CockpitRoad cockRoad;
    private Views.Compass cockCompass;
    private Views.Bar cockBattBar;
    private TextView tripBig, tripSub, cockBattV, cockBattState, cockSats, cockGpsSub;
    private LinearLayout dock;
    private View drawer, settings;

    // estado GPS / viaje
    private Location last;
    private float curKmh = 0, distM = 0, maxKmh = 0;
    private long movingMs = 0, lastFix = 0;
    private final long sessionTs = SystemClock.elapsedRealtime();
    private int satsUsed = -1, satsSeen = -1;
    private float batteryV = -1;   // voltaje de la batería del auto (vía CAN de la radio NWD)
    private final android.content.BroadcastReceiver uninstallRx = new android.content.BroadcastReceiver() {
        public void onReceive(Context c, Intent i) {
            String res = i.getStringExtra("result");
            boolean ok = "1".equals(res);
            android.widget.Toast.makeText(HomeActivity.this,
                    ok ? "✅ La radio aceptó la orden de desinstalar." : "⚠️ La radio no pudo desinstalar esa app.",
                    android.widget.Toast.LENGTH_LONG).show();
            h.postDelayed(new Runnable() { public void run() { rebuildDock(); refreshDrawer(); if (homeGrid != null) showPage(homePage); if (web != null) web.appsChanged(); } }, 1500);
        }
    };

    /** Se instaló o quitó una app: solo entonces se rehace la lista (antes se releía en cada vuelta a Inicio). */
    private final android.content.BroadcastReceiver packagesRx = new android.content.BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { if (web != null) web.appsChanged(); if (data != null) data.reloadApps(); }
    };

    private final android.content.BroadcastReceiver wakeRx = new android.content.BroadcastReceiver() {
        @Override public void onReceive(Context c, Intent i) {
            if ("com.nwd.action.ACTION_BACKLIGHT_SWITCH_CHANGE".equals(i.getAction()) && !i.getBooleanExtra("extra_backlight_switch", true)) return;
            brightGuard();
        }
    };

    private final android.content.BroadcastReceiver voltageRx = new android.content.BroadcastReceiver() {
        public void onReceive(Context c, Intent i) {
            int raw = i.getIntExtra("extra_voltage_value", -1);
            if (raw >= 0) batteryV = raw / 10f;
        }
    };

    /** Texto corto de batería: voltaje + estado aproximado. */
    private String batteryText() {
        if (batteryV < 0) return "";
        String st = batteryV >= 13.3f ? "cargando" : batteryV >= 12.4f ? "ok" : batteryV >= 12.0f ? "baja" : "muy baja";
        return String.format(Locale.US, "🔋 %.1fV %s", batteryV, st);
    }
    private boolean gpsOn = false;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (waitForUnlock()) return;
        prefs = getSharedPreferences("rav4", MODE_PRIVATE);
        if (!prefs.getBoolean("globalPrefs", false)) {   // antes la web guardaba tema/modo/acento aparte
            SharedPreferences.Editor e = prefs.edit().putBoolean("globalPrefs", true);
            if ("web".equals(prefs.getString("engine", "native")))
                for (String k : new String[]{"theme", "mode", "accent"}) { String v = prefs.getString("web." + k, null); if (v != null) e.putString(k, v); }
            e.apply();
        }
        loadSets();
        applyTheme();
        // Lo demás después del primer cuadro: que la pantalla aparezca primero.
        h.post(new Runnable() {
            public void run() {
                if (Build.VERSION.SDK_INT >= 23 && checkSelfPermission("android.permission.ACCESS_FINE_LOCATION") != PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{"android.permission.ACCESS_FINE_LOCATION"}, 1);
                startGps();
                try { registerReceiver(voltageRx, new android.content.IntentFilter("com.nwd.action.ACTION_CAN_BATTERY_VOLTAGE")); } catch (Exception e) { }
                try { registerReceiver(uninstallRx, new android.content.IntentFilter("com.nwd.action.ACTION_SILENT_UNINSTALL_APK_RESULT")); } catch (Exception e) { }
                android.content.IntentFilter pf = new android.content.IntentFilter();
                pf.addAction(Intent.ACTION_PACKAGE_ADDED);
                pf.addAction(Intent.ACTION_PACKAGE_REMOVED);
                pf.addAction(Intent.ACTION_PACKAGE_CHANGED);
                pf.addDataScheme("package");
                try { registerReceiver(packagesRx, pf); } catch (Exception e) { }
                // al encender el auto / volver la pantalla, la radio restaura SU brillo guardado: re-aplicar el horario
                android.content.IntentFilter wf = new android.content.IntentFilter();
                wf.addAction(Intent.ACTION_SCREEN_ON);
                wf.addAction("com.nwd.action.ACTION_BACKLIGHT_SWITCH_CHANGE");
                wf.addAction("com.nwd.action.ACTION_MCU_STATE_CHANGE");
                wf.addAction("com.android.action.ACTION_INIT_FINISH");
                wf.addAction("com.nwd.ACTION_ILL_STATE_CHANGE");
                try { registerReceiver(wakeRx, wf); } catch (Exception e) { }
                brightGuard();
                tick.run();
            }
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        immersive();
        if (early) return;
        // solo se rearma si en "Ajustes Launcher" cambió algo
        long st = prefs.getLong("stamp", 0);
        if (st != appliedStamp) { appliedStamp = st; if (modern != null || useWeb() != (web != null) || web == null) applyTheme(); else web.js("RAV4.reloadPrefs()"); }
        if (modern != null) modern.resume();
        rebuildDock();
        brightGuard();   // la radio puede restaurar su propio brillo al despertar: se vuelve a aplicar el del horario
        if (web != null) web.js("RAV4.resume()");
        if (!specs.isEmpty()) startViz();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (early) return;
        stopViz();
        if (modern != null) modern.pause();
    }

    // ======================= arranque temprano (directBootAware) =======================
    /** true mientras Android no desbloquea los datos del usuario: solo se ve el splash y ningún otro método debe usar prefs. */
    private boolean early = false;

    /** La radio abre el launcher antes de tiempo. Las interfaces (web, RN, Flutter…) y las prefs aún no se pueden usar: se espera y se recrea. */
    private boolean waitForUnlock() {
        if (Build.VERSION.SDK_INT < 24) return false;
        final android.os.UserManager um = (android.os.UserManager) getSystemService(USER_SERVICE);
        if (um.isUserUnlocked()) return false;
        early = true;
        final android.content.BroadcastReceiver rx = new android.content.BroadcastReceiver() {
            private boolean done = false;
            public void onReceive(Context c, Intent i) {
                if (done) return;
                done = true;
                try { unregisterReceiver(this); } catch (Exception e) { }
                recreate();
            }
        };
        registerReceiver(rx, new android.content.IntentFilter(Intent.ACTION_USER_UNLOCKED));
        if (um.isUserUnlocked()) h.post(new Runnable() { public void run() { rx.onReceive(HomeActivity.this, null); } });   // se desbloqueó justo ahora
        return true;
    }

    private long appliedStamp = -1;
    private static boolean introDone = false;

    /** Abre la ventana aparte "Ajustes Launcher". */
    void openLauncherSettings() {
        try { startActivity(new Intent(this, SettingsActivity.class)); } catch (Exception e) { }
    }

    @Override
    public void onWindowFocusChanged(boolean f) {
        super.onWindowFocusChanged(f);
        if (f) immersive();
        // animaciones de arranque: cuando la pantalla YA se ve (antes corrían detrás del splash y no se notaban)
        if (f && !early && !startupPlayed) {
            startupPlayed = true;
            h.postDelayed(new Runnable() { public void run() { playStartup(); } }, 250);
        }
    }

    private boolean startupPlayed = false;

    /** Al iniciar el launcher corren todas: barrido de agujas, entrada de tarjetas y números desde cero. */
    private void playStartup() {
        if (!Views.anim || useWeb() || root == null) return;
        if (cockGauge != null) cockGauge.sweep();
        // en los demás temas el velocímetro está en una tarjeta que entra animada: barrer cuando ya se ve
        h.postDelayed(new Runnable() { public void run() { if (gauge != null) gauge.sweep(); } }, 600);
        if (themeView != null) enterCards(themeView);
        for (TextView t : new TextView[]{tripBig, cockBattV, altTxt}) if (t != null) t.setTag(0f);
        feedCockpitTrip();
        feedCockpitLive();
    }
    private View themeView;

    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override
    public void onRequestPermissionsResult(int c, String[] p, int[] r) {
        startGps();
        if (c == 41 && !specs.isEmpty()) startViz();
    }

    @Override
    public void onBackPressed() { closeOverlays(); }

    @Override
    protected void onNewIntent(Intent i) { super.onNewIntent(i); closeOverlays(); }

    private void closeOverlays() {
        if (early) return;
        if (web != null) { web.js("RAV4.back()"); return; }
        if (modern != null) { modern.back(); return; }
        if (settings != null && settings.getVisibility() == View.VISIBLE) { settings.setVisibility(View.GONE); immersive(); return; }
        if (isOpen(cc)) { closeCC(); return; }
        closeDrawer();
    }

    private static boolean isOpen(View v) { return v != null && v.getVisibility() == View.VISIBLE; }

    /** Gestos (igual al HTML): ← abre las apps; en Inicio ←/→ cambian de página. No hay gesto hacia abajo. */
    private final Views.GestureFrame.Listener gestures = new Views.GestureFrame.Listener() {
        public boolean wants(int dir) {
            if (isOpen(drawer)) return dir == Views.LEFT || dir == Views.RIGHT;
            return dir == Views.RIGHT || dir == Views.LEFT;
        }
        public void swipe(int dir) {
            if (isOpen(drawer)) {
                if (dir == Views.LEFT) showDrawerPage(drawerPage + 1);
                else if (drawerPage > 0) showDrawerPage(drawerPage - 1);
                else closeDrawer();
            }
            else if (P.home && dir == Views.LEFT) showPage(homePage + 1);
            else if (P.home && dir == Views.RIGHT) showPage(homePage - 1);
            else openDrawer(dir != Views.LEFT);
        }
    };

    // ======================= tema =======================
    private void applyTheme() {
        P = Theme.fromPrefs(prefs);
        Theme.P = P;
        Views.anim = "on".equals(prefs.getString("native.anim", "on"));
        lastDark = P.dark;
        String eng = prefs.getString("engine", "native");
        if (ModernHome.isModern(eng)) {
            if (web != null) { web.destroy(); web = null; }
            if (modern != null && !eng.equals(modernEngine)) { modern.destroy(); modern = null; }
            if (data == null) data = new LauncherData(this);
            if (modern == null) { modern = ModernHome.create(this, eng, data); modernEngine = eng; } else modern.reload();
            if (modern.view().getParent() != null) ((android.view.ViewGroup) modern.view().getParent()).removeView(modern.view());
            setContentView(modern.view());
            immersive();
            return;
        }
        if (modern != null) { modern.destroy(); modern = null; }
        if (useWeb()) {
            dock = null; drawer = null; cc = null; settings = null; homeGrid = null;
            volLabel = brLabel = null; gauge = null; spark = null; clock = date = prompt = chips = sysPanel = gnssMini = null;
            tDist = tTime = tAvg = tMax = null; cockGauge = null; cockRoad = null; cockCompass = null; cockBattBar = null; tripBig = tripSub = cockBattV = cockBattState = cockSats = cockGpsSub = null; cockGauge = null; cockRoad = null; cockCompass = null; cockBattBar = null; tripBig = tripSub = cockBattV = cockBattState = cockSats = cockGpsSub = null;
            netWifi = netWifiSub = netBt = netBtSub = netAp = netApSub = null; cmpBig = null; cmpDir = cmpStreet = altTxt = altSub = accTxt = accSub = ctlVol = ctlBr = null; altLine = null; bigClocks.clear();
            if (web == null) web = new WebHome(this);
            setContentView(web.view());
            immersive();
            return;
        }
        if (web != null) { web.destroy(); web = null; }
        volLabel = brLabel = null; gauge = null; spark = null; clock = date = prompt = chips = sysPanel = gnssMini = null;
        tDist = tTime = tAvg = tMax = null;

        root = new Views.GestureFrame(this, gestures);
        GradientDrawable wall = P.dusk
                ? new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{P.bg, P.bg2, P.bg3})
                : new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{P.bg, P.bg2});
        root.setBackground(wall);
        bgKind = prefs.getString("bg.kind", "theme");
        if (!"theme".equals(bgKind)) addCustomBackground();
        else if (P.glass && !P.dusk && !P.cockpit && !P.home && !P.sound) root.addView(new Views.IosWall(this));
        if ("theme".equals(bgKind) && (P.cockpit || P.home)) {
            android.graphics.Bitmap photo = null;
            if ("rav4".equals(prefs.getString("wall", "ondas")))
                photo = android.graphics.BitmapFactory.decodeResource(getResources(),
                        getResources().getIdentifier("rav4", "drawable", getPackageName()));
            root.addView(new Views.Wallpaper(this, prefs.getString("wall", "ondas"), photo));
        }
        stopViz();
        specs.clear(); spectrum = spectrumBars = null; sndVol = null;
        bgSpecAdded = false;
        themeView = P.sound ? buildSound() : P.home ? buildHome() : P.cockpit ? buildCockpit() : P.dusk ? buildDusk() : P.glass ? buildGlass() : buildTerminal();
        // espectro de fondo: los temas con fondo propio opaco (Cockpit, Sonido) lo ponen encima de su fondo;
        // en el resto va detrás de todo el tema
        if (!bgSpecAdded && "on".equals(prefs.getString("spec.bg", "off"))) root.addView(bgSpec(), new FrameLayout.LayoutParams(-1, -1));
        root.addView(themeView);
        applyFocus(themeView);
        enterCards(themeView);
        if (!specs.isEmpty()) startViz();
        if (gauge != null && startupPlayed) gauge.sweep();
        root.addView(hints());
        drawer = buildDrawer();
        drawer.setVisibility(View.GONE);
        root.addView(drawer);
        settings = null;   // los ajustes viven en SettingsActivity
        setContentView(root);
        if (!introDone && Views.anim) { introDone = true; root.setAlpha(0f); root.setScaleX(1.03f); root.setScaleY(1.03f);
            root.animate().alpha(1f).scaleX(1f).scaleY(1f).setDuration(420).start(); }
        getWindow().setBackgroundDrawable(null);   // la foto de arranque ya no hace falta: evita dibujarla en cada cuadro
        rebuildDock();
        if (last != null) { updateTrip(); feedGauge(curKmh); }
        else updateDriveState();
        immersive();
    }

    // ======================= preferencias =======================
    private void loadSets() {
        if (!prefs.getBoolean("init", false)) {
            Set<String> hs = new HashSet<String>();
            PackageManager pm = getPackageManager();
            for (ResolveInfo r : launchables()) {
                String pkg = r.activityInfo.packageName.toLowerCase(Locale.ROOT);
                String label = String.valueOf(r.loadLabel(pm)).toLowerCase(Locale.ROOT);
                for (String k : DEFAULT_HIDDEN) if (pkg.equals(k) || label.contains(k)) hs.add(key(r));
                if (label.equals("cd")) hs.add(key(r));
            }
            prefs.edit().putStringSet("hidden", hs).putBoolean("init", true).apply();
        }
        hidden = new HashSet<String>(prefs.getStringSet("hidden", new HashSet<String>()));
        hidden.remove(getPackageName() + "/" + SettingsActivity.class.getName());   // Ajustes Launcher nunca se oculta
        pinned = new HashSet<String>(prefs.getStringSet("pinned", new HashSet<String>()));
    }

    private void saveSets() {
        prefs.edit().putStringSet("hidden", new HashSet<String>(hidden))
                .putStringSet("pinned", new HashSet<String>(pinned)).apply();
    }

    private static String key(ResolveInfo r) { return r.activityInfo.packageName + "/" + r.activityInfo.name; }

    private List<ResolveInfo> launchables() {
        Intent i = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> out = new ArrayList<ResolveInfo>();
        for (ResolveInfo r : getPackageManager().queryIntentActivities(i, 0))
            if (!r.activityInfo.name.equals(HomeActivity.class.getName())) out.add(r);   // "Ajustes Launcher" sí aparece
        return out;
    }

    private List<ResolveInfo> sorted(List<ResolveInfo> l) {
        final PackageManager pm = getPackageManager();
        Collections.sort(l, new Comparator<ResolveInfo>() {
            public int compare(ResolveInfo a, ResolveInfo b) {
                return String.valueOf(a.loadLabel(pm)).compareToIgnoreCase(String.valueOf(b.loadLabel(pm)));
            }
        });
        return l;
    }

    // ======================= TEMA TERMINAL =======================
    private View buildTerminal() {
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(14), dp(6), dp(14), dp(10));

        LinearLayout bar = new LinearLayout(this);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        prompt = txt("", 15, P.ok);
        prompt.setSingleLine(true);
        prompt.setEllipsize(android.text.TextUtils.TruncateAt.END);
        bar.addView(prompt, new LinearLayout.LayoutParams(0, -2, 1f));
        date = txt("", 14, P.dim);
        bar.addView(date);
        clock = txt("", 26, P.text);
        clock.setTypeface(P.fontBold);
        clock.setPadding(dp(14), 0, dp(14), 0);
        bar.addView(clock);
        chips = txt("", 13, P.dim);
        chips.setGravity(Gravity.END);
        chips.setSingleLine(true);
        chips.setEllipsize(android.text.TextUtils.TruncateAt.END);
        bar.addView(chips, new LinearLayout.LayoutParams(0, -2, 1f));
        col.addView(bar, new LinearLayout.LayoutParams(-1, dp(42)));

        LinearLayout mid = new LinearLayout(this);
        col.addView(mid, new LinearLayout.LayoutParams(-1, 0, 1f));

        LinearLayout speedP = tPanel("speed.gps");
        gauge = new Views.Gauge(this);
        revOnTouch(gauge);
        speedP.addView(gauge, new LinearLayout.LayoutParams(-1, 0, 1f));
        speedP.addView(tLabel("history[120s]"));
        spark = new Views.Spark(this);
        speedP.addView(spark, new LinearLayout.LayoutParams(-1, dp(70)));
        mid.addView(speedP, weight(0.95f, dp(10)));

        LinearLayout carP = tPanel("vehicle  rav4.xa40 · 2013");
        carP.addView(carImage(), new LinearLayout.LayoutParams(-1, 0, 1f));
        carP.addView(tLabel("trip"));
        carP.addView(tripRow(false));
        TextView reset = txt("[ reset trip ]", 12, P.dim);
        reset.setPadding(0, dp(6), 0, 0);
        reset.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { resetTrip(); } });
        carP.addView(reset);
        addSlot(mid, "terminal.slot1", carP, weight(1.35f, dp(10)));

        LinearLayout sysP = tPanel("telemetry");
        sysPanel = txt("", 13, P.text);
        sysPanel.setLineSpacing(0, 1.18f);
        sysP.addView(sysPanel, new LinearLayout.LayoutParams(-1, 0, 1f));
        addSlot(mid, "terminal.slot2", sysP, weight(0.85f, 0));

        dock = new LinearLayout(this);
        dock.setGravity(Gravity.CENTER_VERTICAL);
        dock.setBackground(box(P.panel, P.border, P.radius));
        dock.setPadding(dp(8), 0, dp(8), 0);
        LinearLayout.LayoutParams dl = new LinearLayout.LayoutParams(-1, dp(104));
        dl.topMargin = dp(10);
        col.addView(dock, dl);
        return col;
    }

    private LinearLayout tPanel(String title) {
        LinearLayout p = new LinearLayout(this);
        p.setOrientation(LinearLayout.VERTICAL);
        p.setBackground(box(P.panel, P.border, P.radius));
        p.setPadding(dp(14), dp(10), dp(14), dp(12));
        TextView t = txt("▸ " + title, 13, P.accent);
        t.setTypeface(P.fontBold);
        t.setSingleLine(true);
        t.setEllipsize(android.text.TextUtils.TruncateAt.END);
        p.addView(t);
        return p;
    }

    private TextView tLabel(String s) {
        TextView t = txt("# " + s, 11, P.dim);
        t.setPadding(0, dp(6), 0, dp(2));
        return t;
    }

    // ======================= Barra lateral flotante (Cockpit / Inicio) =======================
    private LinearLayout sidebar(boolean showControls) {
        LinearLayout side = new LinearLayout(this);
        side.setOrientation(LinearLayout.VERTICAL);
        side.setGravity(Gravity.CENTER_HORIZONTAL);
        side.setBackground(box(P.dark ? 0xCC111114 : 0xCCFFFFFF, 0x33FFFFFF, 28));
        side.setPadding(0, dp(14), 0, dp(14));
        clock = txt("", 22, P.text);
        clock.setTypeface(P.fontBold);
        side.addView(clock);
        chips = txt("", 10, P.dim);
        side.addView(chips);
        dock = new LinearLayout(this);
        dock.setOrientation(LinearLayout.VERTICAL);
        dock.setGravity(Gravity.CENTER_HORIZONTAL);
        LinearLayout.LayoutParams dl = new LinearLayout.LayoutParams(-1, 0, 1f);
        dl.topMargin = dp(12);
        side.addView(dock, dl);
        // botón inicio: vuelve a la primera página / abre ajustes con toque largo
        TextView homeB = txt("▢", 30, P.text);
        homeB.setGravity(Gravity.CENTER);
        homeB.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { if (P.home) showPage(0); else openDrawer(true); } });
        homeB.setOnLongClickListener(new View.OnLongClickListener() { public boolean onLongClick(View v) { openSettings(); return true; } });
        side.addView(homeB);
        return side;
    }

    // ======================= TEMA COCKPIT (tarjetas tipo panel) =======================
    private TextView cockTopMid, cockTopBatt;
    private static boolean bootAnimDone = false, gaugeSwept = false;

    private View buildCockpit() {
        final int ACC = 0xFF00E5FF;
        FrameLayout wrap = new FrameLayout(this);
        cockRoad = new Views.CockpitRoad(this);
        if ("theme".equals(bgKind)) { wrap.addView(cockRoad, new FrameLayout.LayoutParams(-1, -1)); addBgSpecInto(wrap); }

        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(16), dp(10), dp(16), dp(16));
        wrap.addView(col, new FrameLayout.LayoutParams(-1, -1));

        // ---- barra superior: hora/fecha · estado centro · batería ----
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(dp(4), 0, dp(4), dp(8));
        clock = txt("--:--", 22, cTxt());
        clock.setTypeface(P.fontBold);
        top.addView(clock);
        date = txt("", 13, cDim());
        date.setPadding(dp(10), dp(6), 0, 0);
        top.addView(date);
        cockTopMid = txt("", 14, cDim());
        cockTopMid.setGravity(Gravity.CENTER);
        top.addView(cockTopMid, new LinearLayout.LayoutParams(0, -2, 1f));
        cockTopBatt = txt("", 15, ACC);
        cockTopBatt.setTypeface(P.fontBold);
        top.addView(cockTopBatt);
        col.addView(top, new LinearLayout.LayoutParams(-1, -2));

        // ---- cuerpo: dock · velocímetro · columna de tarjetas ----
        LinearLayout row = new LinearLayout(this);
        col.addView(row, new LinearLayout.LayoutParams(-1, 0, 1f));

        // dock de íconos (igual al web): íconos de apps + ajustes + cajón
        LinearLayout leftDock = new LinearLayout(this);
        leftDock.setOrientation(LinearLayout.VERTICAL);
        leftDock.setGravity(Gravity.CENTER_HORIZONTAL);
        dock = new LinearLayout(this);
        dock.setOrientation(LinearLayout.VERTICAL);
        dock.setGravity(Gravity.CENTER);
        leftDock.addView(dock, new LinearLayout.LayoutParams(-1, 0, 1f));
        TextView gear = txt("⚙", 26, cTxt());
        gear.setGravity(Gravity.CENTER);
        gear.setBackground(box(cCard(), 0x2900E5FF, 18));
        LinearLayout.LayoutParams gearL = new LinearLayout.LayoutParams(dp(58), dp(58));
        gearL.bottomMargin = dp(10);
        gear.setLayoutParams(gearL);
        gear.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openSettings(); } });
        leftDock.addView(gear);
        TextView appsBtn = txt("▦", 28, 0xFFFFFFFF);
        appsBtn.setGravity(Gravity.CENTER);
        GradientDrawable ab = new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{ACC, 0xFFBF5AF2});
        ab.setCornerRadius(dp(18));
        appsBtn.setBackground(ab);
        appsBtn.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openDrawer(true); } });
        leftDock.addView(appsBtn, new LinearLayout.LayoutParams(dp(58), dp(58)));
        row.addView(leftDock, new LinearLayout.LayoutParams(dp(76), -1));

        // velocímetro grande
        LinearLayout gaugeCard = cockCard();
        gaugeCard.setTag(R_CARD, null);   // el velocímetro no "entra": queda visible para que se vea el barrido de la aguja
        gaugeCard.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams gl = new LinearLayout.LayoutParams(0, -1, 1.55f);
        gl.leftMargin = dp(12);
        cockGauge = new Views.CockpitGauge(this);
        revOnTouch(cockGauge);
        String gs = prefs.getString("cockpit.size", "m");
        cockGauge.setScale("s".equals(gs) ? 0.74f : "l".equals(gs) ? 1f : 0.88f);
        if (startupPlayed) cockGauge.sweep();   // al cambiar de tema; el arranque lo hace playStartup()
        try { cockGauge.setMax(Math.min(220, Integer.parseInt(prefs.getString("web.t.cockpit.scale", "180")))); } catch (Exception e) { }
        gaugeCard.addView(cockGauge, new LinearLayout.LayoutParams(-1, -1));
        row.addView(gaugeCard, gl);

        // columna derecha
        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams rl = new LinearLayout.LayoutParams(0, -1, 1f);
        rl.leftMargin = dp(12);
        row.addView(right, rl);

        // 4 espacios configurables (Ajustes Launcher → Tema actual)
        right.addView(cockSlot(prefs.getString("cockpit.slot1", "trip")), vWeight(1f, true));
        LinearLayout r2 = new LinearLayout(this);
        r2.addView(cockSlot(prefs.getString("cockpit.slot2", "batt")), hWeight(1f, true));
        r2.addView(cockSlot(prefs.getString("cockpit.slot3", "gps")), hWeight(1f, false));
        right.addView(r2, vWeight(1f, true));
        right.addView(cockSlot(prefs.getString("cockpit.slot4", "music")), vWeight(1f, false));
        feedCockpitTrip();
        feedCockpitLive();
        return wrap;
    }

    // ---- tarjetas intercambiables del Cockpit ----
    private Views.Compass cmpBig;
    private TextView cmpDir, cmpStreet, altTxt, altSub, accTxt, accSub, ctlVol, ctlBr;
    private Views.Line altLine;

    /** Espacio configurable de cualquier tema: si el usuario eligió una tarjeta, la pone en vez de la original. */
    private View slot(String key, View original) {
        String t = prefs.getString(key, "default");
        if ("default".equals(t) || "car".equals(t) && original != null) return original;
        if ("none".equals(t)) return null;
        return cockSlot(t);
    }
    private void addSlot(LinearLayout parent, String key, View original, LinearLayout.LayoutParams lp) {
        View v = slot(key, original);
        if (v != null) parent.addView(v, lp);
    }

    private View cockSlot(String type) {
        final int ACC = P.cockpit ? 0xFF00E5FF : P.accent;
        LinearLayout c = cockCard();
        if ("batt".equals(type)) {
            c.addView(cockLabel("BATERÍA"));
            cockBattV = txt("—", 32, ACC); cockBattV.setTypeface(P.fontBold); c.addView(cockBattV);
            cockBattBar = new Views.Bar(this);
            LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(-1, dp(8)); bl.topMargin = dp(10);
            c.addView(cockBattBar, bl);
            cockBattState = txt("", 12, cDim()); cockBattState.setPadding(0, dp(6), 0, 0); c.addView(cockBattState);
        } else if ("gps".equals(type)) {
            c.addView(cockLabel("GPS"));
            cockSats = txt("—", 32, cTxt()); cockSats.setTypeface(P.fontBold); c.addView(cockSats);
            cockGpsSub = txt("", 13, cDim()); cockGpsSub.setLineSpacing(0, 1.2f); c.addView(cockGpsSub);
        } else if ("music".equals(type)) {
            c.addView(cockLabel("MÚSICA"));
            LinearLayout mc = new LinearLayout(this);
            mc.setGravity(Gravity.CENTER);
            TextView prevB = mediaBtn("⏮", android.view.KeyEvent.KEYCODE_MEDIA_PREVIOUS); prevB.setTextColor(cTxt());
            mc.addView(prevB, new LinearLayout.LayoutParams(0, -2, 1f));
            TextView play = txt("⏯", 30, 0xFFFFFFFF);
            play.setGravity(Gravity.CENTER);
            GradientDrawable pb = new GradientDrawable(); pb.setShape(GradientDrawable.OVAL); pb.setColor(ACC);
            play.setBackground(pb);
            play.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { media(android.view.KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE); } });
            LinearLayout.LayoutParams pl = new LinearLayout.LayoutParams(dp(64), dp(64));
            pl.leftMargin = pl.rightMargin = dp(20);
            mc.addView(play, pl);
            TextView nextB = mediaBtn("⏭", android.view.KeyEvent.KEYCODE_MEDIA_NEXT); nextB.setTextColor(cTxt());
            mc.addView(nextB, new LinearLayout.LayoutParams(0, -2, 1f));
            c.addView(mc, new LinearLayout.LayoutParams(-1, 0, 1f));
        } else if ("compass".equals(type)) {
            c.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout t = new LinearLayout(this); t.setOrientation(LinearLayout.VERTICAL);
            t.addView(cockLabel("RUMBO"));
            cmpDir = txt("—", 30, cTxt()); cmpDir.setTypeface(P.fontBold); t.addView(cmpDir);
            cmpStreet = txt("", 13, cDim()); cmpStreet.setMaxLines(2); t.addView(cmpStreet);
            c.addView(t, new LinearLayout.LayoutParams(0, -1, 1f));
            cmpBig = new Views.Compass(this);
            LinearLayout.LayoutParams cl = new LinearLayout.LayoutParams(dp(80), dp(80)); cl.gravity = Gravity.CENTER_VERTICAL;
            c.addView(cmpBig, cl);
        } else if ("alt".equals(type)) {
            c.addView(cockLabel("ALTITUD"));
            altTxt = txt("—", 28, cTxt()); altTxt.setTypeface(P.fontBold); c.addView(altTxt);
            altSub = txt("", 12, cDim()); c.addView(altSub);
            altLine = new Views.Line(this);
            LinearLayout.LayoutParams ll = new LinearLayout.LayoutParams(-1, 0, 1f); ll.topMargin = dp(4);
            c.addView(altLine, ll);
        } else if ("accel".equals(type)) {
            c.addView(cockLabel("0 – 100 KM/H"));
            accTxt = txt("—", 30, ACC); accTxt.setTypeface(P.fontBold); c.addView(accTxt);
            accSub = txt("", 12, cDim()); accSub.setLineSpacing(0, 1.2f); c.addView(accSub);
            c.setOnLongClickListener(new View.OnLongClickListener() { public boolean onLongClick(View v) {
                prefs.edit().remove("accel.best").apply(); accelBest = 0; gPeak = 0; feedCockpitLive(); return true; } });
        } else if ("shortcuts".equals(type)) {
            c.addView(cockLabel("ACCESOS"));
            LinearLayout row = new LinearLayout(this);
            row.setGravity(Gravity.CENTER);
            int n = 0;
            for (final ResolveInfo ri : shortcutApps()) {
                if (n++ >= 4) break;
                LinearLayout b = new LinearLayout(this);
                b.setOrientation(LinearLayout.VERTICAL);
                b.setGravity(Gravity.CENTER);
                android.widget.ImageView iv = new android.widget.ImageView(this);
                iv.setImageDrawable(appIcon(ri));
                b.addView(iv, new LinearLayout.LayoutParams(dp(48), dp(48)));
                TextView l = txt(shortName(ri), 11, cTxt()); l.setSingleLine(true); l.setGravity(Gravity.CENTER);
                l.setEllipsize(android.text.TextUtils.TruncateAt.END);
                b.addView(l, new LinearLayout.LayoutParams(-1, -2));
                b.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { start(ri); } });
                row.addView(b, new LinearLayout.LayoutParams(0, -2, 1f));
            }
            if (n == 0) row.addView(txt("No encontré ZLINK, CarPlay ni mapas", 13, cDim()));
            c.addView(row, new LinearLayout.LayoutParams(-1, 0, 1f));
        } else if ("controls".equals(type)) {
            c.addView(cockLabel("CONTROLES"));
            LinearLayout g = new LinearLayout(this); g.setOrientation(LinearLayout.VERTICAL); g.setGravity(Gravity.CENTER);
            LinearLayout a = new LinearLayout(this), b = new LinearLayout(this);
            a.setGravity(Gravity.CENTER_VERTICAL); b.setGravity(Gravity.CENTER_VERTICAL);
            ctlVol = txt("", 14, cTxt()); ctlBr = txt("", 14, cTxt());
            a.addView(cBtn("🔉", new View.OnClickListener() { public void onClick(View v) { vol(-1); ctlLater(); } }));
            a.addView(ctlVol, new LinearLayout.LayoutParams(0, -2, 1f)); ctlVol.setGravity(Gravity.CENTER);
            a.addView(cBtn("🔊", new View.OnClickListener() { public void onClick(View v) { vol(1); ctlLater(); } }));
            a.addView(cBtn("🔇", new View.OnClickListener() { public void onClick(View v) { mute(); ctlLater(); } }));
            b.addView(cBtn("☀−", new View.OnClickListener() { public void onClick(View v) { bright(-1); ctlLater(); } }));
            b.addView(ctlBr, new LinearLayout.LayoutParams(0, -2, 1f)); ctlBr.setGravity(Gravity.CENTER);
            b.addView(cBtn("☀+", new View.OnClickListener() { public void onClick(View v) { bright(1); ctlLater(); } }));
            b.addView(cBtn("⚙", new View.OnClickListener() { public void onClick(View v) { openLauncherSettings(); } }));
            g.addView(a, new LinearLayout.LayoutParams(-1, -2));
            LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(-1, -2); bl.topMargin = dp(8);
            g.addView(b, bl);
            c.addView(g, new LinearLayout.LayoutParams(-1, 0, 1f));
        } else if ("spectrum".equals(type)) {
            c.addView(cockLabel("ESPECTRO"));
            c.addView(newSpec(null), new LinearLayout.LayoutParams(-1, 0, 1f));
        } else if ("net".equals(type)) {
            c.addView(cockLabel("CONECTIVIDAD"));
            netWifi = txt("—", 17, cTxt()); netWifi.setTypeface(P.fontBold); netWifi.setSingleLine(true);
            netWifi.setEllipsize(android.text.TextUtils.TruncateAt.END);
            c.addView(netWifi);
            netWifiSub = txt("", 12, cDim()); c.addView(netWifiSub);
            netBt = txt("—", 17, cTxt()); netBt.setTypeface(P.fontBold); netBt.setSingleLine(true);
            netBt.setEllipsize(android.text.TextUtils.TruncateAt.END);
            LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(-1, -2); bl.topMargin = dp(10);
            c.addView(netBt, bl);
            netBtSub = txt("", 12, cDim()); c.addView(netBtSub);
            netAp = txt("—", 17, cTxt()); netAp.setTypeface(P.fontBold); netAp.setSingleLine(true);
            netAp.setEllipsize(android.text.TextUtils.TruncateAt.END);
            LinearLayout.LayoutParams al = new LinearLayout.LayoutParams(-1, -2); al.topMargin = dp(10);
            c.addView(netAp, al);
            netApSub = txt("", 12, cDim()); c.addView(netApSub);
            netAp.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openTether(); } });
            netWifi.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openSys(android.provider.Settings.ACTION_WIFI_SETTINGS); } });
            netBt.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openSys(android.provider.Settings.ACTION_BLUETOOTH_SETTINGS); } });
            watchBtDevices();
        } else if ("clock".equals(type)) {
            c.setGravity(Gravity.CENTER);
            TextView big = txt("", 40, cTxt()); big.setTypeface(P.fontBold); big.setGravity(Gravity.CENTER);
            final TextView sub = txt("", 13, cDim()); sub.setGravity(Gravity.CENTER);
            bigClocks.add(big); bigClocks.add(sub);
            c.addView(big); c.addView(sub);
        } else { // trip
            c.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout tripTxt = new LinearLayout(this);
            tripTxt.setOrientation(LinearLayout.VERTICAL);
            tripTxt.addView(cockLabel("VIAJE"));
            tripBig = txt("0.0 km", 30, cTxt()); tripBig.setTypeface(P.fontBold); tripTxt.addView(tripBig);
            tripSub = txt("", 13, cDim()); tripSub.setLineSpacing(0, 1.2f); tripTxt.addView(tripSub);
            c.addView(tripTxt, new LinearLayout.LayoutParams(0, -1, 1f));
            cockCompass = new Views.Compass(this);
            LinearLayout.LayoutParams cl = new LinearLayout.LayoutParams(dp(72), dp(72)); cl.gravity = Gravity.CENTER_VERTICAL;
            c.addView(cockCompass, cl);
        }
        return c;
    }

    private TextView netWifi, netWifiSub, netBt, netBtSub, netAp, netApSub;

    private void openTether() {
        try { startActivity(new Intent().setClassName("com.android.settings", "com.android.settings.TetherSettings").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return; } catch (Exception e) { }
        openSys(android.provider.Settings.ACTION_WIRELESS_SETTINGS);
    }

    /** Punto de acceso (compartir internet): Android no lo expone públicamente, se lee por reflexión. */
    private void feedHotspot() {
        if (netAp == null) return;
        boolean on = false; String ssid = null;
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
            on = (Boolean) wm.getClass().getMethod("isWifiApEnabled").invoke(wm);
            if (on) {
                Object cfg = wm.getClass().getMethod("getWifiApConfiguration").invoke(wm);
                if (cfg != null) ssid = (String) cfg.getClass().getField("SSID").get(cfg);
            }
        } catch (Throwable t) { }
        netAp.setText("Compartir internet · " + (on ? "activo" : "apagado"));
        netApSub.setText(on ? (ssid != null ? "Red: " + ssid : "La radio comparte su conexión") : "Toca para compartir la conexión de la radio");
    }
    private volatile String btDevices = "";

    private void openSys(String action) {
        try { startActivity(new Intent(action).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { }
    }

    /** Pide al sistema qué equipos Bluetooth están conectados (audio y llamadas). */
    private void watchBtDevices() {
        try {
            final BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
            if (bt == null || !bt.isEnabled()) { btDevices = ""; return; }
            final java.util.Set<String> names = new java.util.LinkedHashSet<String>();
            for (final int prof : new int[]{android.bluetooth.BluetoothProfile.A2DP, android.bluetooth.BluetoothProfile.HEADSET}) {
                bt.getProfileProxy(this, new android.bluetooth.BluetoothProfile.ServiceListener() {
                    public void onServiceConnected(int p, android.bluetooth.BluetoothProfile proxy) {
                        try { for (android.bluetooth.BluetoothDevice d : proxy.getConnectedDevices()) names.add(d.getName()); } catch (Exception e) { }
                        StringBuilder b = new StringBuilder();
                        for (String n : names) { if (b.length() > 0) b.append(", "); b.append(n); }
                        btDevices = b.toString();
                        try { bt.closeProfileProxy(p, proxy); } catch (Exception e) { }
                    }
                    public void onServiceDisconnected(int p) { }
                }, prof);
            }
        } catch (Exception e) { }
    }

    private void feedNet() {
        if (netWifi == null) return;
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
            WifiInfo wi = wm.getConnectionInfo();
            if (!wm.isWifiEnabled()) { netWifi.setText("WiFi apagado"); netWifiSub.setText("Toca para activarlo"); }
            else if (wi != null && wi.getIpAddress() != 0) {
                String ssid = wi.getSSID() == null ? "" : wi.getSSID().replace("\"", "");
                if (ssid.length() == 0 || ssid.contains("unknown")) ssid = "Conectado (nombre oculto: falta permiso de ubicación)";
                int lvl = WifiManager.calculateSignalLevel(wi.getRssi(), 5);
                netWifi.setText("WiFi · " + ssid);
                netWifiSub.setText("Señal " + "▂▄▆█".substring(0, Math.max(1, Math.min(4, lvl))) + "  " + wi.getRssi() + " dBm · " + wi.getLinkSpeed() + " Mbps");
            } else { netWifi.setText("WiFi · sin conexión"); netWifiSub.setText("Toca para elegir una red"); }
        } catch (Exception e) { netWifi.setText("WiFi · sin dato"); }
        boolean on = btOn();
        if (!on) { netBt.setText("Bluetooth apagado"); netBtSub.setText("Toca para activarlo"); }
        else {
            netBt.setText("Bluetooth · " + (btDevices.length() > 0 ? btDevices : "encendido"));
            netBtSub.setText(btDevices.length() > 0 ? "Conectado" : "Sin equipos conectados");
        }
        if ((SystemClock.elapsedRealtime() / 1000) % 10 == 0) watchBtDevices();
        feedHotspot();
    }

    private final List<TextView> bigClocks = new ArrayList<TextView>();

    private TextView cBtn(String t, View.OnClickListener l) {
        TextView b = txt(t, 18, cTxt());
        b.setGravity(Gravity.CENTER);
        b.setBackground(box(P.dark ? 0x22FFFFFF : 0x14000000, 0, 14));
        b.setOnClickListener(l);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(52), dp(46));
        lp.leftMargin = dp(6);
        b.setLayoutParams(lp);
        return b;
    }

    private void ctlLater() { h.postDelayed(new Runnable() { public void run() { feedControls(); } }, 300); }

    private void feedControls() {
        if (ctlVol == null) return;
        ctlVol.setText("Vol " + volNow());
        try {
            int b = android.provider.Settings.System.getInt(getContentResolver(), android.provider.Settings.System.SCREEN_BRIGHTNESS);
            ctlBr.setText("Brillo " + Math.round(b * 100f / 255f) + "%");
        } catch (Exception e) { ctlBr.setText("Brillo --"); }
    }

    /** CarPlay / Android Auto (ZLINK), proyección y mapas, para la tarjeta "Accesos". */
    private List<ResolveInfo> shortcutApps() {
        PackageManager pm = getPackageManager();
        List<ResolveInfo> out = new ArrayList<ResolveInfo>(), maps = new ArrayList<ResolveInfo>();
        for (ResolveInfo r : sorted(launchables())) {
            String s = (r.activityInfo.packageName + " " + r.activityInfo.name + " " + r.loadLabel(pm)).toLowerCase(Locale.ROOT);
            boolean proj = false;
            for (String k : PROJECTION_KEYS) if (s.contains(k)) { proj = true; break; }
            if (proj) out.add(r);
            else if (s.contains("maps") || s.contains("waze") || s.contains("mapa") || s.contains("navi")) maps.add(r);
        }
        out.addAll(maps);
        return out;
    }

    private String shortName(ResolveInfo r) {
        String n = r.activityInfo.name.toLowerCase(Locale.ROOT);
        if (n.contains("carplay")) return "CarPlay";
        if (n.contains("hicar") || n.contains("androidauto") || n.contains("auto")) return "Android Auto";
        return String.valueOf(r.loadLabel(getPackageManager()));
    }

    // aceleración (0-100) y altitud
    private long accelT0 = 0; private float accelBest = 0, gNow = 0, gPeak = 0, lastAccKmh = 0; private long lastAccT = 0;
    private float altLastDist = 0, altLastAlt = Float.NaN, grade = 0;
    private Location geoAt; private String street = ""; private boolean geoBusy = false;

    private void trackExtras(Location l, float kmh, long now) {
        if (accelBest == 0) accelBest = prefs.getFloat("accel.best", 0);
        if (kmh < 3) accelT0 = -1;
        else if (accelT0 == -1) accelT0 = now;
        if (accelT0 > 0 && kmh >= 100) {
            float t = (now - accelT0) / 1000f;
            if (accelBest == 0 || t < accelBest) { accelBest = t; prefs.edit().putFloat("accel.best", t).apply(); }
            lastRun = t; accelT0 = 0;
        }
        if (lastAccT > 0 && now > lastAccT) {
            float g = ((kmh - lastAccKmh) / 3.6f) / ((now - lastAccT) / 1000f) / 9.81f;
            gNow = gNow * 0.6f + g * 0.4f;
            if (Math.abs(gNow) > Math.abs(gPeak)) gPeak = gNow;
        }
        lastAccKmh = kmh; lastAccT = now;
        if (l.hasAltitude()) {
            float a = (float) l.getAltitude();
            if (Float.isNaN(altLastAlt)) { altLastAlt = a; altLastDist = distM; }
            else if (distM - altLastDist > 60) { grade = (a - altLastAlt) / (distM - altLastDist) * 100f; altLastAlt = a; altLastDist = distM; }
            Views.Line.push(a);
        }
        if ((geoAt == null || geoAt.distanceTo(l) > 120) && !geoBusy && cmpStreet != null && android.location.Geocoder.isPresent()) {
            geoBusy = true; geoAt = l;
            final double la = l.getLatitude(), lo = l.getLongitude();
            new Thread(new Runnable() { public void run() {
                String s = "";
                try {
                    List<android.location.Address> a = new android.location.Geocoder(HomeActivity.this, new Locale("es")).getFromLocation(la, lo, 1);
                    if (a != null && !a.isEmpty()) {
                        android.location.Address ad = a.get(0);
                        String st = ad.getThoroughfare(), dist = ad.getSubLocality() != null ? ad.getSubLocality() : ad.getLocality();
                        s = (st != null ? st : "") + (dist != null ? (st != null ? "\n" : "") + dist : "");
                    }
                } catch (Exception e) { }
                street = s; geoBusy = false;
            } }).start();
        }
    }
    private float lastRun = 0;

    private void media(int code) {
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        am.dispatchMediaKeyEvent(new android.view.KeyEvent(android.view.KeyEvent.ACTION_DOWN, code));
        am.dispatchMediaKeyEvent(new android.view.KeyEvent(android.view.KeyEvent.ACTION_UP, code));
    }


    /** Tarjeta del Cockpit: fondo oscuro translúcido, bordes redondeados (igual al web). */
    // Colores del Cockpit según el modo (Oscuro / Claro / Automático)
    private int cTxt() { return P.dark ? 0xFFFFFFFF : 0xFF0B0C10; }
    private int cDim() { return P.dark ? 0x99FFFFFF : 0x99000000; }
    private int cCard() { return Theme.scaleAlpha(P.dark ? 0xD10E1016 : 0xE6FFFFFF, P.cardAlpha); }

    private LinearLayout cockCard() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        if (P.cockpit) {
            GradientDrawable g = new GradientDrawable();
            g.setColor(cCard());
            g.setCornerRadius(dp(20));
            g.setStroke(1, 0x2900E5FF);
            c.setBackground(g);
        } else c.setBackground(box(P.panel, P.border, P.radius));
        c.setPadding(dp(16), dp(14), dp(16), dp(14));
        c.setTag(R_CARD, "card");
        return c;
    }

    private TextView cockLabel(String s) {
        TextView t = txt(s, 12, cDim());
        t.setTypeface(P.fontBold);
        t.setAllCaps(true);
        t.setLetterSpacing(0.1f);
        t.setSingleLine(true);
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2);
        l.bottomMargin = dp(6);
        t.setLayoutParams(l);
        return t;
    }

    private LinearLayout cTile(String title, int color) {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setBackground(box(P.panel, P.border, P.radius));
        c.setPadding(dp(14), dp(12), dp(14), dp(12));
        c.setClipToPadding(true);
        c.setTag(R_CARD, "card");
        TextView t = txt(title, 13, color);
        t.setTypeface(P.fontBold);
        t.setSingleLine(true);
        t.setAllCaps(true);
        t.setLetterSpacing(0.04f);
        t.setEllipsize(android.text.TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(-1, -2);
        tl.bottomMargin = dp(8);
        c.addView(t, tl);
        return c;
    }

    private TextView miniBtn(String label, View.OnClickListener l) {
        TextView b = txt(label, 13, P.text);
        b.setGravity(Gravity.CENTER);
        b.setBackground(box(P.track, 0, 14));
        b.setOnClickListener(l);
        return b;
    }

    private TextView mediaBtn(String t, final int code) {
        TextView b = txt(t, 30, 0xFFFFFFFF);
        b.setGravity(Gravity.CENTER);
        b.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) {
                android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
                am.dispatchMediaKeyEvent(new android.view.KeyEvent(android.view.KeyEvent.ACTION_DOWN, code));
                am.dispatchMediaKeyEvent(new android.view.KeyEvent(android.view.KeyEvent.ACTION_UP, code));
            }
        });
        b.setLayoutParams(new LinearLayout.LayoutParams(0, -1, 1f));
        return b;
    }

    private LinearLayout.LayoutParams vWeight(float w, boolean gap) {
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, 0, w);
        if (gap) l.bottomMargin = dp(12);
        return l;
    }

    private LinearLayout.LayoutParams hWeight(float w, boolean gap) {
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(0, -1, w);
        if (gap) l.rightMargin = dp(12);
        return l;
    }

    // ======================= TEMA SONIDO (visualizador + volumen + lo que suena) =======================
    private Views.Spectrum spectrum, spectrumBars;
    private final List<Views.Spectrum> specs = new ArrayList<Views.Spectrum>();
    private final float[] audio = new float[64];

    /** Espectro con el estilo/colores elegidos (Tema actual → Espectro); recibe el audio en vivo. */
    private Views.Spectrum newSpec(String forceStyle) {
        Views.Spectrum sp = new Views.Spectrum(this);
        float g = 1f;
        try { g = Float.parseFloat(prefs.getString("spec.gain", "1")); } catch (Exception e) { }
        sp.configure(forceStyle != null ? forceStyle : prefs.getString("spec.style", "bars"), prefs.getString("spec.colors", "neon"), g);
        specs.add(sp);
        return sp;
    }
    private TextView sndVol, sndVolLbl, sndTitle, sndArtist, sndApp, sndSrc;
    private ImageView sndArt;
    private android.widget.SeekBar sndSeek;
    private android.media.audiofx.Visualizer viz;
    private boolean vizReal = false, sndTouch = false;
    private final Runnable simTick = new Runnable() { public void run() { simulate(); } };

    private boolean bgSpecAdded = false;
    private String bgKind = "theme";

    /**
     * Fondo de pantalla elegido en Ajustes Launcher → Tema actual → Fondo (vale para todos los temas):
     * theme (el del tema), spectrum (espectro de audio), ondas/noche/atardecer/rav4, color, gradient, photo (imagen propia).
     * Con un fondo propio, Cockpit y Sonido no dibujan el suyo. Encima va un velo para oscurecer (bg.dim).
     */
    private void addCustomBackground() {
        FrameLayout.LayoutParams full = new FrameLayout.LayoutParams(-1, -1);
        int base = prefs.getInt("bg.color", 0xFF0B0B14);
        if ("spectrum".equals(bgKind)) {
            View b = new View(this);
            b.setBackgroundColor(P.dark ? 0xFF05050A : 0xFFF2F2F7);
            root.addView(b, full);
            Views.Spectrum sp = newSpec(prefs.getString("spec.bgStyle", "wave"));
            int al = 70; try { al = prefs.getInt("spec.bgAlpha", 70); } catch (Exception e) { }
            sp.setAlpha(Math.max(0.3f, al / 100f));
            root.addView(sp, full);
            bgSpecAdded = true;
        } else if ("color".equals(bgKind)) {
            View b = new View(this); b.setBackgroundColor(base); root.addView(b, full);
        } else if ("gradient".equals(bgKind)) {
            View b = new View(this);
            b.setBackground(new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{base, prefs.getInt("bg.color2", 0xFF3A1C71)}));
            root.addView(b, full);
        } else if ("photo".equals(bgKind)) {
            ImageView iv = new ImageView(this);
            iv.setScaleType(ImageView.ScaleType.CENTER_CROP);
            try { iv.setImageBitmap(android.graphics.BitmapFactory.decodeFile(new File(getFilesDir(), "bg.jpg").getAbsolutePath())); } catch (Throwable t) { }
            iv.setBackgroundColor(0xFF000000);
            root.addView(iv, full);
        } else if ("ios".equals(bgKind)) {
            root.addView(new Views.IosWall(this), full);
        } else if ("road".equals(bgKind)) {
            View b = new View(this); b.setBackgroundColor(0xFF05030C); root.addView(b, full);
            cockRoad = new Views.CockpitRoad(this);
            root.addView(cockRoad, full);
        } else {   // ondas / noche / atardecer / rav4
            android.graphics.Bitmap photo = null;
            if ("rav4".equals(bgKind)) photo = android.graphics.BitmapFactory.decodeResource(getResources(),
                    getResources().getIdentifier("rav4", "drawable", getPackageName()));
            root.addView(new Views.Wallpaper(this, bgKind, photo), full);
        }
        int dim = 0; try { dim = prefs.getInt("bg.dim", 0); } catch (Exception e) { }
        if (dim > 0) { View v = new View(this); v.setBackgroundColor(((int) (dim * 2.55f) << 24)); root.addView(v, full); }
    }

    private Views.Spectrum bgSpec() {
        Views.Spectrum bgs = newSpec(prefs.getString("spec.bgStyle", "wave"));
        int al = 35; try { al = prefs.getInt("spec.bgAlpha", 35); } catch (Exception e) { }
        bgs.setAlpha(al / 100f);
        bgSpecAdded = true;
        return bgs;
    }

    /** Para temas cuyo fondo propio es opaco: agrega el espectro de fondo justo encima de ese fondo. */
    private void addBgSpecInto(FrameLayout wrap) {
        if ("on".equals(prefs.getString("spec.bg", "off"))) wrap.addView(bgSpec(), new FrameLayout.LayoutParams(-1, -1));
    }

    private View buildSound() {
        final int C1 = 0xFFFF2D95, C2 = 0xFF7C4DFF, C3 = 0xFF00E5FF;
        FrameLayout wrap = new FrameLayout(this);
        View bg = new View(this);
        bg.setBackground(new GradientDrawable(GradientDrawable.Orientation.TL_BR, P.dark
                ? new int[]{0xFF07040F, 0xFF140A2A, 0xFF05101A} : new int[]{0xFFF4EEFF, 0xFFE9E3FB, 0xFFE3F6FB}));
        if ("theme".equals(bgKind)) { wrap.addView(bg, new FrameLayout.LayoutParams(-1, -1)); addBgSpecInto(wrap); }

        LinearLayout row = new LinearLayout(this);
        row.setPadding(dp(16), dp(14), dp(16), dp(16));
        wrap.addView(row, new FrameLayout.LayoutParams(-1, -1));

        // dock izquierdo (lado del conductor)
        LinearLayout leftDock = new LinearLayout(this);
        leftDock.setOrientation(LinearLayout.VERTICAL);
        leftDock.setGravity(Gravity.CENTER_HORIZONTAL);
        clock = txt("--:--", 18, cTxt());
        clock.setTypeface(P.fontBold);
        clock.setGravity(Gravity.CENTER);
        clock.setSingleLine(true);
        leftDock.addView(clock, new LinearLayout.LayoutParams(-1, -2));
        dock = new LinearLayout(this);
        dock.setOrientation(LinearLayout.VERTICAL);
        dock.setGravity(Gravity.CENTER);
        leftDock.addView(dock, new LinearLayout.LayoutParams(-1, 0, 1f));
        TextView appsBtn = txt("▦", 28, 0xFFFFFFFF);
        appsBtn.setGravity(Gravity.CENTER);
        GradientDrawable ab = new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{C1, C2});
        ab.setCornerRadius(dp(18));
        appsBtn.setBackground(ab);
        appsBtn.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openDrawer(true); } });
        leftDock.addView(appsBtn, new LinearLayout.LayoutParams(dp(58), dp(58)));
        row.addView(leftDock, new LinearLayout.LayoutParams(dp(80), -1));

        // centro: visualizador circular con el volumen en medio
        FrameLayout center = new FrameLayout(this);
        spectrum = newSpec("on".equals(prefs.getString("spec.soundUser", "off")) ? null : "circle");
        center.addView(spectrum, new FrameLayout.LayoutParams(-1, -1));
        LinearLayout mid = new LinearLayout(this);
        mid.setOrientation(LinearLayout.VERTICAL);
        mid.setGravity(Gravity.CENTER);
        sndArt = new ImageView(this);
        sndArt.setScaleType(ImageView.ScaleType.CENTER_CROP);
        sndArt.setClipToOutline(true);
        GradientDrawable artBg = new GradientDrawable(); artBg.setShape(GradientDrawable.OVAL); artBg.setColor(0x00000000);
        sndArt.setBackground(artBg);
        sndArt.setVisibility(View.GONE);
        mid.addView(sndArt, new LinearLayout.LayoutParams(dp(120), dp(120)));
        sndVol = txt("--", 72, cTxt());
        sndVol.setTypeface(P.fontBold);
        sndVol.setGravity(Gravity.CENTER);
        mid.addView(sndVol, new LinearLayout.LayoutParams(-1, -2));
        sndVolLbl = txt("VOLUMEN", 13, cDim());
        sndVolLbl.setLetterSpacing(0.25f);
        sndVolLbl.setGravity(Gravity.CENTER);
        mid.addView(sndVolLbl, new LinearLayout.LayoutParams(-1, -2));
        center.addView(mid, new FrameLayout.LayoutParams(-1, -1));
        sndSrc = txt("", 11, cDim());
        center.addView(sndSrc, new FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL));
        LinearLayout.LayoutParams cl = new LinearLayout.LayoutParams(0, -1, 1.35f);
        cl.leftMargin = dp(8);
        row.addView(center, cl);

        // derecha: lo que suena, volumen, barras
        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams rl = new LinearLayout.LayoutParams(0, -1, 1f);
        rl.leftMargin = dp(12);
        row.addView(right, rl);

        LinearLayout now = cockCard();
        now.addView(cockLabel("SONANDO AHORA"));
        sndTitle = txt("Nada sonando", 22, cTxt());
        sndTitle.setTypeface(P.fontBold);
        sndTitle.setSingleLine(true);
        sndTitle.setEllipsize(android.text.TextUtils.TruncateAt.MARQUEE);
        sndTitle.setMarqueeRepeatLimit(-1);
        sndTitle.setSelected(true);
        now.addView(sndTitle);
        sndArtist = txt("", 14, cDim());
        sndArtist.setSingleLine(true);
        now.addView(sndArtist);
        sndApp = txt("", 12, cDim());
        now.addView(sndApp);
        LinearLayout mc = new LinearLayout(this);
        mc.setGravity(Gravity.CENTER);
        TextView prevB = mediaBtn("⏮", android.view.KeyEvent.KEYCODE_MEDIA_PREVIOUS); prevB.setTextColor(cTxt());
        mc.addView(prevB, new LinearLayout.LayoutParams(0, -2, 1f));
        TextView play = txt("⏯", 28, 0xFFFFFFFF);
        play.setGravity(Gravity.CENTER);
        GradientDrawable pb = new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{C1, C2});
        pb.setShape(GradientDrawable.OVAL);
        play.setBackground(pb);
        play.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { media(android.view.KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE); } });
        LinearLayout.LayoutParams pl = new LinearLayout.LayoutParams(dp(60), dp(60));
        pl.leftMargin = pl.rightMargin = dp(16);
        mc.addView(play, pl);
        TextView nextB = mediaBtn("⏭", android.view.KeyEvent.KEYCODE_MEDIA_NEXT); nextB.setTextColor(cTxt());
        mc.addView(nextB, new LinearLayout.LayoutParams(0, -2, 1f));
        now.addView(mc, new LinearLayout.LayoutParams(-1, 0, 1f));
        right.addView(now, vWeight(1.2f, true));

        LinearLayout volC = cockCard();
        volC.addView(cockLabel("VOLUMEN DE LA RADIO"));
        LinearLayout vr = new LinearLayout(this);
        vr.setGravity(Gravity.CENTER_VERTICAL);
        vr.addView(cBtn("🔇", new View.OnClickListener() { public void onClick(View v) { mute(); h.postDelayed(new Runnable() { public void run() { feedSound(); } }, 300); } }));
        vr.addView(cBtn("−", new View.OnClickListener() { public void onClick(View v) { vol(-1); h.postDelayed(new Runnable() { public void run() { feedSound(); } }, 300); } }));
        sndSeek = new android.widget.SeekBar(this);
        sndSeek.setMax(volMax());
        sndSeek.getProgressDrawable().setColorFilter(C1, android.graphics.PorterDuff.Mode.SRC_IN);
        sndSeek.getThumb().setColorFilter(C1, android.graphics.PorterDuff.Mode.SRC_IN);
        sndSeek.setOnSeekBarChangeListener(new android.widget.SeekBar.OnSeekBarChangeListener() {
            public void onProgressChanged(android.widget.SeekBar s, int v, boolean user) { if (user) { setVolume(v); sndVol.setText(String.valueOf(v)); } }
            public void onStartTrackingTouch(android.widget.SeekBar s) { sndTouch = true; s.getParent().requestDisallowInterceptTouchEvent(true); }
            public void onStopTrackingTouch(android.widget.SeekBar s) { sndTouch = false; }
        });
        vr.addView(sndSeek, new LinearLayout.LayoutParams(0, dp(46), 1f));
        vr.addView(cBtn("+", new View.OnClickListener() { public void onClick(View v) { vol(1); h.postDelayed(new Runnable() { public void run() { feedSound(); } }, 300); } }));
        volC.addView(vr, new LinearLayout.LayoutParams(-1, 0, 1f));
        right.addView(volC, vWeight(0.8f, true));

        // tercer espacio configurable (por defecto: ecualizador de barras)
        LinearLayout eq = cockCard();
        eq.addView(cockLabel("ESPECTRO"));
        spectrumBars = newSpec(null);
        eq.addView(spectrumBars, new LinearLayout.LayoutParams(-1, 0, 1f));
        addSlot(right, "sound.slot1", eq, vWeight(1f, false));

        feedSound();
        return wrap;
    }

    /** Captura el audio que sale por Android (Visualizer de la mezcla global). Si la radio no lo permite, se simula. */
    private void startViz() {
        stopViz();
        if (Build.VERSION.SDK_INT >= 23 && checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            try { requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, 41); } catch (Exception e) { }
        } else if ("off".equals(prefs.getString("spec.live", "on"))) {
            vizReal = false;   // sin capturar el audio de Android: solo animación según volumen
        } else try {
            viz = new android.media.audiofx.Visualizer(0);
            viz.setEnabled(false);
            viz.setCaptureSize(android.media.audiofx.Visualizer.getCaptureSizeRange()[1] >= 512 ? 512 : android.media.audiofx.Visualizer.getCaptureSizeRange()[1]);
            viz.setDataCaptureListener(new android.media.audiofx.Visualizer.OnDataCaptureListener() {
                public void onWaveFormDataCapture(android.media.audiofx.Visualizer v, byte[] w, int rate) { }
                public void onFftDataCapture(android.media.audiofx.Visualizer v, byte[] fft, int rate) { onFft(fft); }
            }, Math.min(android.media.audiofx.Visualizer.getMaxCaptureRate(), 20000), false, true);
            viz.setEnabled(true);
            vizReal = true;
        } catch (Throwable t) { viz = null; vizReal = false; }
        h.removeCallbacks(simTick);
        h.post(simTick);
    }

    private void stopViz() {
        h.removeCallbacks(simTick);
        if (viz != null) { try { viz.setEnabled(false); viz.release(); } catch (Throwable t) { } viz = null; }
    }


    private long lastFftAt = 0;

    private void onFft(byte[] fft) {
        if (specs.isEmpty()) return;
        int n = fft.length / 2, bands = audio.length;
        float[] out = new float[bands];
        boolean any = false;
        for (int b = 0; b < bands; b++) {
            // escala logarítmica: los graves ocupan más barras, como un ecualizador real
            int lo = (int) Math.pow(n, (float) b / bands), hi = Math.max(lo + 1, (int) Math.pow(n, (float) (b + 1) / bands));
            float m = 0;
            for (int k = lo; k < hi && k < n; k++) {
                float re = fft[2 * k], im = fft[2 * k + 1];
                m = Math.max(m, (float) Math.hypot(re, im));
            }
            float db = m > 0 ? (float) (20 * Math.log10(m)) : 0;
            out[b] = Math.max(0, Math.min(1, db / 42f));
            if (out[b] > 0.02f) any = true;
        }
        if (!any) {
            // silencio real: quieto al instante (salvo que Android diga que suena música por otra vía, ej. la radio FM)
            android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            if (am.isMusicActive() || prefs.getBoolean("spec.demo", false)) return;
            lastFftAt = SystemClock.elapsedRealtime();
            java.util.Arrays.fill(audio, 0f);
            for (Views.Spectrum sp : specs) java.util.Arrays.fill(sp.mags, 0f);
            return;
        }
        lastFftAt = SystemClock.elapsedRealtime();
        System.arraycopy(out, 0, audio, 0, bands);
        for (Views.Spectrum sp : specs) System.arraycopy(out, 0, sp.mags, 0, bands);
    }

    /** Si no hay datos reales, anima según si hay música sonando y el volumen. */
    private void simulate() {
        if (specs.isEmpty()) return;
        boolean real = SystemClock.elapsedRealtime() - lastFftAt < 600 && !prefs.getBoolean("spec.demo", false);
        if (!real) {
            android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            boolean playing = am.isMusicActive() || prefs.getBoolean("spec.demo", false);
            float lvl = playing ? 0.35f + 0.5f * volNow() / (float) Math.max(1, volMax()) : 0f;
            double t = SystemClock.elapsedRealtime() / 1000.0;
            for (int i = 0; i < audio.length; i++) {
                float shape = 1f - i / (float) audio.length * 0.7f;
                float v = (float) (lvl * shape * (0.55 + 0.45 * Math.sin(t * (3 + i * 0.37) + i) * Math.sin(t * 1.7 + i * 0.9)));
                if (playing && Math.random() < 0.08) v += 0.3f * shape;
                audio[i] = playing ? Math.max(0.02f, Math.min(1, Math.abs(v))) : 0f;
                for (Views.Spectrum sp : specs) sp.mags[i] = audio[i];
            }
        }
        if (sndSrc != null) sndSrc.setText(real ? "audio en vivo (de Android)" : vizReal ? "sin audio de Android · animación según volumen" : "animación según volumen (sin permiso de micrófono/audio)");
        h.postDelayed(simTick, 60);
    }

    /** Volumen y "sonando ahora" (sesiones de música activas; requiere acceso a notificaciones). */
    private void feedSound() {
        if (sndVol == null) return;
        int v = volNow();
        if (!sndTouch) { sndVol.setText(String.valueOf(v)); sndSeek.setMax(volMax()); sndSeek.setProgress(v); }
        sndVolLbl.setText(v == 0 ? "SILENCIO" : "VOLUMEN · " + Math.round(v * 100f / Math.max(1, volMax())) + " %");
        try {
            android.media.session.MediaSessionManager msm = (android.media.session.MediaSessionManager) getSystemService(MEDIA_SESSION_SERVICE);
            List<android.media.session.MediaController> list = msm.getActiveSessions(new android.content.ComponentName(this, MediaListener.class));
            android.media.session.MediaController best = null;
            for (android.media.session.MediaController mc : list) {
                android.media.session.PlaybackState ps = mc.getPlaybackState();
                if (best == null || ps != null && ps.getState() == android.media.session.PlaybackState.STATE_PLAYING) best = mc;
            }
            if (best != null && best.getMetadata() != null) {
                android.media.MediaMetadata md = best.getMetadata();
                String t = md.getString(android.media.MediaMetadata.METADATA_KEY_TITLE);
                String a = md.getString(android.media.MediaMetadata.METADATA_KEY_ARTIST);
                sndTitle.setText(t != null ? t : "Sonando");
                sndArtist.setText(a != null ? a : "");
                String app = best.getPackageName();
                try { app = String.valueOf(getPackageManager().getApplicationLabel(getPackageManager().getApplicationInfo(app, 0))); } catch (Exception e) { }
                android.media.session.PlaybackState ps = best.getPlaybackState();
                sndApp.setText(app + (ps != null && ps.getState() == android.media.session.PlaybackState.STATE_PLAYING ? " · reproduciendo" : " · en pausa"));
                android.graphics.Bitmap art = md.getBitmap(android.media.MediaMetadata.METADATA_KEY_ALBUM_ART);
                if (art == null) art = md.getBitmap(android.media.MediaMetadata.METADATA_KEY_ART);
                if (art != null) { sndArt.setImageBitmap(art); sndArt.setVisibility(View.VISIBLE); sndVol.setTextSize(44); }
                else { sndArt.setVisibility(View.GONE); sndVol.setTextSize(72); }
            } else { sndTitle.setText("Nada sonando"); sndArtist.setText(""); sndApp.setText("Abre la radio, Bluetooth o tu app de música"); sndArt.setVisibility(View.GONE); }
        } catch (SecurityException se) {
            sndTitle.setText("Música");
            sndArtist.setText("");
            sndApp.setText("Para ver qué suena: Ajustes Launcher → Permisos → Notificaciones");
        } catch (Exception e) { }
    }

    // ======================= TEMA INICIO (cuadrícula de íconos con páginas) =======================
    private int homePage = 0;
    private LinearLayout homeGrid, homeDots;
    private static final int HOME_COLS = 5, HOME_ROWS = 2;

    private View buildHome() {
        LinearLayout row = new LinearLayout(this);
        row.setPadding(dp(12), dp(12), dp(12), dp(8));
        row.addView(sidebar(false), new LinearLayout.LayoutParams(dp(96), -1));
        LinearLayout main = new LinearLayout(this);
        main.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams ml = new LinearLayout.LayoutParams(0, -1, 1f);
        ml.leftMargin = dp(20);
        row.addView(main, ml);
        homeGrid = new LinearLayout(this);
        homeGrid.setOrientation(LinearLayout.VERTICAL);
        main.addView(homeGrid, new LinearLayout.LayoutParams(-1, 0, 1f));
        homeDots = new LinearLayout(this);
        homeDots.setGravity(Gravity.CENTER);
        main.addView(homeDots, new LinearLayout.LayoutParams(-1, dp(28)));
        // columna opcional de tarjetas a la derecha (Ajustes Launcher → Tema actual)
        LinearLayout side = new LinearLayout(this);
        side.setOrientation(LinearLayout.VERTICAL);
        addSlot(side, "home.slot1", null, vWeight(1f, true));
        addSlot(side, "home.slot2", null, vWeight(1f, false));
        if (side.getChildCount() > 0) {
            LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(dp(330), -1);
            sl.leftMargin = dp(16);
            row.addView(side, sl);
        }
        homePage = 0;
        h.post(new Runnable() { public void run() { showPage(homePage); } });
        return row;
    }

    private List<ResolveInfo> homeApps() {
        List<ResolveInfo> out = new ArrayList<ResolveInfo>();
        for (ResolveInfo r : sorted(launchables())) if (!hidden.contains(key(r))) out.add(r);
        // fijadas primero
        List<ResolveInfo> first = new ArrayList<ResolveInfo>();
        for (ResolveInfo r : out) if (pinned.contains(key(r))) first.add(r);
        out.removeAll(first);
        first.addAll(out);
        return first;
    }

    private void showPage(int page) {
        if (homeGrid == null) return;
        List<ResolveInfo> apps = homeApps();
        int per = HOME_COLS * HOME_ROWS;
        int pages = Math.max(1, (apps.size() + per - 1) / per);
        page = Math.max(0, Math.min(pages - 1, page));
        homePage = page;
        homeGrid.removeAllViews();
        for (int rI = 0; rI < HOME_ROWS; rI++) {
            LinearLayout line = new LinearLayout(this);
            line.setGravity(Gravity.CENTER_VERTICAL);
            for (int c = 0; c < HOME_COLS; c++) {
                int idx = page * per + rI * HOME_COLS + c;
                View cell;
                if (idx < apps.size()) cell = homeTile(apps.get(idx));
                else cell = new View(this);
                line.addView(cell, new LinearLayout.LayoutParams(0, -1, 1f));
            }
            homeGrid.addView(line, new LinearLayout.LayoutParams(-1, 0, 1f));
        }
        homeDots.removeAllViews();
        for (int i = 0; i < pages; i++) {
            View d = new View(this);
            GradientDrawable g = new GradientDrawable();
            g.setShape(GradientDrawable.OVAL);
            g.setColor(i == page ? (P.dark ? 0xFFFFFFFF : 0xFF000000) : (P.dark ? 0x66FFFFFF : 0x44000000));
            d.setBackground(g);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(9), dp(9));
            lp.setMargins(dp(5), 0, dp(5), 0);
            homeDots.addView(d, lp);
        }
    }

    private View homeTile(final ResolveInfo r) {
        LinearLayout t = new LinearLayout(this);
        t.setOrientation(LinearLayout.VERTICAL);
        t.setGravity(Gravity.CENTER);
        ImageView iv = new ImageView(this);
        iv.setImageDrawable(appIcon(r));   // regla: ícono real, sin placa ni fondo
        t.addView(iv, new LinearLayout.LayoutParams(dp(110), dp(110)));
        TextView tv = txt(String.valueOf(r.loadLabel(getPackageManager())), 17, 0xFFFFFFFF);
        tv.setSingleLine(true);
        tv.setPadding(dp(10), dp(3), dp(10), dp(3));
        tv.setShadowLayer(dp(3), 0, dp(1), 0xCC000000);
        LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(-2, -2);
        tl.topMargin = dp(8);
        t.addView(tv, tl);
        t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { start(r); } });
        t.setOnLongClickListener(new View.OnLongClickListener() { public boolean onLongClick(View v) { appMenu(r); return true; } });
        return t;
    }

    // ======================= TEMA DUSK (fondo degradado + tarjetas + barra inferior) =======================
    private View buildDusk() {
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);

        // cabecera: hora grande + fecha a la izquierda, estado a la derecha
        LinearLayout head = new LinearLayout(this);
        head.setPadding(dp(28), dp(22), dp(28), 0);
        LinearLayout when = new LinearLayout(this);
        when.setOrientation(LinearLayout.VERTICAL);
        clock = txt("", 40, P.text);
        clock.setTypeface(P.fontBold);
        when.addView(clock);
        date = txt("", 20, P.text);
        when.addView(date);
        head.addView(when, new LinearLayout.LayoutParams(0, -2, 1f));
        chips = txt("", 14, P.text);
        chips.setGravity(Gravity.CENTER);
        chips.setPadding(dp(18), dp(10), dp(18), dp(10));
        chips.setBackground(box(P.panel, P.border, 22));
        head.addView(chips, new LinearLayout.LayoutParams(-2, -2));
        col.addView(head, new LinearLayout.LayoutParams(-1, -2));

        // fila de tarjetas: ocupa el alto restante con peso (no alto fijo -> no desborda)
        LinearLayout cards = new LinearLayout(this);
        cards.setPadding(dp(24), dp(16), dp(24), dp(14));

        LinearLayout sp = dCard("Velocidad");
        gauge = new Views.Gauge(this);
        revOnTouch(gauge);
        sp.addView(gauge, new LinearLayout.LayoutParams(-1, 0, 1f));
        cards.addView(sp, dWeight(0.9f, true));

        LinearLayout car = dCard("Mi auto");
        car.addView(carImage(), new LinearLayout.LayoutParams(-1, 0, 1f));
        car.addView(tripRow(true));
        addSlot(cards, "dusk.slot1", car, dWeight(1.45f, true));

        LinearLayout ctl = dCard("Controles");
        View q = quickControls();
        ctl.addView(q, new LinearLayout.LayoutParams(-1, 0, 1f));
        addSlot(cards, "dusk.slot2", ctl, dWeight(0.8f, true));

        LinearLayout gps = dCard("GPS");
        gnssMini = txt("", 15, P.text);
        gnssMini.setLineSpacing(0, 1.3f);
        gps.addView(gnssMini, new LinearLayout.LayoutParams(-1, 0, 1f));
        addSlot(cards, "dusk.slot3", gps, dWeight(0.85f, false));
        col.addView(cards, new LinearLayout.LayoutParams(-1, 0, 1f));

        // barra inferior con las apps (empieza por la izquierda, lado del conductor)
        dock = new LinearLayout(this);
        dock.setGravity(Gravity.CENTER_VERTICAL);
        dock.setPadding(dp(16), dp(6), dp(16), dp(6));
        dock.setBackgroundColor(P.dark ? 0xF0161618 : 0xF2FFFFFF);
        col.addView(dock, new LinearLayout.LayoutParams(-1, dp(96)));
        return col;
    }

    private LinearLayout dCard(String title) {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setBackground(box(P.panel, P.border, P.radius));
        c.setPadding(dp(16), dp(14), dp(16), dp(14));
        c.setClipToPadding(true);
        TextView t = txt(title, 13, P.dim);
        t.setTypeface(P.fontBold);
        t.setSingleLine(true);
        t.setAllCaps(true);
        t.setLetterSpacing(0.04f);
        LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(-1, -2);
        tl.bottomMargin = dp(10);
        c.addView(t, tl);
        return c;
    }

    private LinearLayout.LayoutParams dWeight(float w, boolean gap) {
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(0, -1, w);
        if (gap) l.rightMargin = dp(12);
        return l;
    }

    // ======================= TEMA GLASS (estilo iOS / CarPlay) =======================
    /** Glass: inspirado en iPhone / CarPlay (fondo propio de manchas de color, barra lateral y widgets de vidrio). */
    private View buildGlass() {
        LinearLayout outer = new LinearLayout(this);
        outer.setOrientation(LinearLayout.VERTICAL);

        // barra de menú superior (como la de la Mac): nombre a la izquierda, estado y hora a la derecha
        LinearLayout menu = new LinearLayout(this);
        menu.setGravity(Gravity.CENTER_VERTICAL);
        menu.setPadding(dp(18), 0, dp(18), 0);
        menu.setBackgroundColor(P.dark ? 0x59000000 : 0x8CFFFFFF);
        TextView brand = txt("ÓRBITA", 15, P.text);
        brand.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        menu.addView(brand);
        for (String m : new String[]{"Inicio", "Viaje", "GPS"}) { TextView t = txt(m, 14, P.text); t.setPadding(dp(18), 0, 0, 0); menu.addView(t); }
        menu.addView(new View(this), new LinearLayout.LayoutParams(0, 1, 1f));
        chips = txt("", 13, P.text);
        chips.setSingleLine(true);
        menu.addView(chips);
        clock = txt("", 14, P.text);
        clock.setTypeface(P.fontBold);
        clock.setPadding(dp(18), 0, 0, 0);
        menu.addView(clock);
        outer.addView(menu, new LinearLayout.LayoutParams(-1, dp(34)));

        LinearLayout row = new LinearLayout(this);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setClipChildren(false);
        outer.addView(row, new LinearLayout.LayoutParams(-1, 0, 1f));

        // Dock flotante tipo macOS (a la izquierda, lado del conductor)
        Views.MacDock side = new Views.MacDock(this);
        side.setGravity(Gravity.CENTER_HORIZONTAL);
        GradientDrawable db = new GradientDrawable();
        db.setColor(P.dark ? 0x661E1E22 : 0x73FFFFFF);
        db.setStroke(dp(1), P.dark ? 0x33FFFFFF : 0x80FFFFFF);
        db.setCornerRadius(dp(24));
        side.setBackground(db);
        side.setPadding(dp(8), dp(10), dp(8), dp(10));
        dock = side;
        LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(dp(84), -2);
        sl.leftMargin = dp(10);
        row.addView(side, sl);
        // widgets estilo "Dashboard" de CarPlay: uno grande a la izquierda y dos a la derecha
        LinearLayout area = new LinearLayout(this);
        area.setPadding(dp(16), dp(14), dp(18), dp(18));
        row.addView(area, new LinearLayout.LayoutParams(0, -1, 1f));

        LinearLayout sp = gCard();
        sp.addView(gHead("⦿", "Velocidad", 0xFF0A84FF));
        gauge = new Views.Gauge(this);
        revOnTouch(gauge);
        sp.addView(gauge, new LinearLayout.LayoutParams(-1, 0, 1f));
        area.addView(sp, weight(1f, dp(16)));

        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        area.addView(right, new LinearLayout.LayoutParams(0, -1, 1.3f));

        LinearLayout car = gCard();
        LinearLayout head = new LinearLayout(this);
        head.setGravity(Gravity.CENTER_VERTICAL);
        head.addView(gHead("◆", "Mi auto", 0xFF30D158), new LinearLayout.LayoutParams(0, -2, 1f));
        TextView reset = txt("Reiniciar", 14, P.accent);
        reset.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { resetTrip(); } });
        head.addView(reset);
        car.addView(head);
        car.addView(carImage(), new LinearLayout.LayoutParams(-1, 0, 1f));
        car.addView(tripRow(true));
        LinearLayout.LayoutParams cl = new LinearLayout.LayoutParams(-1, 0, 1.45f);
        cl.bottomMargin = dp(16);
        addSlot(right, "glass.slot1", car, cl);

        LinearLayout bottom = new LinearLayout(this);
        right.addView(bottom, new LinearLayout.LayoutParams(-1, 0, 0.85f));
        LinearLayout dc = gCard();
        dc.setGravity(Gravity.CENTER_VERTICAL);
        date = txt("", 15, P.err);
        date.setTypeface(P.fontBold);
        dc.addView(date);
        TextView bigTime = txt("", 46, P.text);
        bigTime.setTypeface(Typeface_light());
        bigTime.setTag("bigclock");
        dc.addView(bigTime);
        addSlot(bottom, "glass.slot2", dc, weight(1f, dp(16)));
        LinearLayout gc = gCard();
        gc.addView(gHead("➤", "GPS", 0xFFFF9F0A));
        gnssMini = txt("", 15, P.text);
        gnssMini.setLineSpacing(0, 1.25f);
        LinearLayout.LayoutParams gl = new LinearLayout.LayoutParams(-1, -2);
        gl.topMargin = dp(8);
        gc.addView(gnssMini, gl);
        addSlot(bottom, "glass.slot3", gc, weight(1f, 0));
        return outer;
    }

    /** Cabecera de widget estilo iOS: ícono en un cuadrito de color + título. */
    private View gHead(String glyph, String title, int color) {
        LinearLayout h = new LinearLayout(this);
        h.setGravity(Gravity.CENTER_VERTICAL);
        TextView ic = txt(glyph, 13, 0xFFFFFFFF);
        ic.setGravity(Gravity.CENTER);
        ic.setBackground(box(color, 0, 8));
        h.addView(ic, new LinearLayout.LayoutParams(dp(26), dp(26)));
        TextView t = txt(title, 16, P.text);
        t.setTypeface(P.fontBold);
        t.setPadding(dp(10), 0, 0, 0);
        h.addView(t);
        return h;
    }

    private android.graphics.Typeface Typeface_light() {
        return android.graphics.Typeface.create("sans-serif-light", android.graphics.Typeface.NORMAL);
    }

    private LinearLayout gCard() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setBackground(box(P.panel, P.border, P.radius));
        c.setTag(R_CARD, "card");
        c.setPadding(dp(20), dp(16), dp(20), dp(16));
        c.setClipToPadding(true);
        return c;
    }

    private TextView gTitle(String s) {
        TextView t = txt(s, 17, P.text);
        t.setTypeface(P.fontBold);
        t.setSingleLine(true);
        t.setEllipsize(android.text.TextUtils.TruncateAt.END);
        return t;
    }

    // ======================= piezas compartidas =======================
    private View carImage() {
        ImageView img = new ImageView(this);
        img.setImageResource(getResources().getIdentifier("rav4", "drawable", getPackageName()));
        img.setScaleType(ImageView.ScaleType.FIT_CENTER);
        img.setPadding(dp(6), dp(4), dp(6), dp(4));
        return img;
    }

    private View tripRow(boolean glass) {
        LinearLayout trip = new LinearLayout(this);
        tDist = stat(trip, glass ? "Distancia" : "dist");
        tTime = stat(trip, glass ? "En movimiento" : "moving");
        tAvg = stat(trip, glass ? "Promedio" : "avg");
        tMax = stat(trip, glass ? "Máxima" : "max");
        return trip;
    }

    private TextView stat(LinearLayout parent, String k) {
        LinearLayout b = new LinearLayout(this);
        b.setOrientation(LinearLayout.VERTICAL);
        b.setPadding(dp(2), 0, dp(2), 0);
        TextView lab = txt(k, 12, P.dim);
        lab.setSingleLine(true);
        lab.setEllipsize(android.text.TextUtils.TruncateAt.END);
        b.addView(lab);
        TextView v = txt("--", 20, P.text);
        v.setTypeface(P.fontBold);
        v.setSingleLine(true);
        v.setEllipsize(android.text.TextUtils.TruncateAt.END);
        b.addView(v);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1f);
        parent.addView(b, lp);
        return v;
    }

    private View gearButton() {
        TextView g = txt("⚙", 26, P.dim);
        g.setGravity(Gravity.CENTER);
        g.setPadding(dp(12), dp(4), dp(8), dp(4));
        g.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openSettings(); } });
        return g;
    }

    private LinearLayout.LayoutParams weight(float w, int right) {
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(0, -1, w);
        l.rightMargin = right;
        if (!P.glass) l.topMargin = dp(6);
        return l;
    }

    // ======================= dock =======================
    private void rebuildDock() {
        if (dock == null) return;
        dock.removeAllViews();
        PackageManager pm = getPackageManager();
        Map<String, ResolveInfo> items = new LinkedHashMap<String, ResolveInfo>();
        List<ResolveInfo> all = launchables();
        for (ResolveInfo r : all) {
            String s = (r.activityInfo.packageName + " " + r.loadLabel(pm)).toLowerCase(Locale.ROOT);
            for (String k : PROJECTION_KEYS) if (s.contains(k)) { items.put(key(r), r); break; }
        }
        for (String pkg : DOCK_FIXED) for (ResolveInfo r : all) if (r.activityInfo.packageName.equals(pkg)) items.put(key(r), r);
        // las que el usuario quitó del dock (aunque se agreguen solas) no vuelven
        Set<String> undock = prefs.getStringSet("undock", new HashSet<String>());
        for (String k : undock) items.remove(k);
        for (ResolveInfo r : all) if (pinned.contains(key(r))) items.put(key(r), r);
        // si quedó vacío, usar las primeras apps visibles (igual que el dock del web)
        if (items.isEmpty()) for (ResolveInfo r : sorted(all)) { if (!hidden.contains(key(r)) && !undock.contains(key(r))) items.put(key(r), r); if (items.size() >= 5) break; }
        // Ajustes Launcher siempre en el dock, en todos los temas
        // Ajustes Launcher va en el dock salvo que el usuario lo quite (siempre queda en "todas las apps")
        for (ResolveInfo r : all) if (r.activityInfo.name.equals(SettingsActivity.class.getName()) && !undock.contains(key(r))) items.put(key(r), r);
        dockKeys = new HashSet<String>(items.keySet());

        // 3) apps
        int max = P.dusk ? 10 : P.glass ? 6 : 10, i = 0;
        for (ResolveInfo r : items.values()) {
            if (i++ >= max) break;
            if (P.cockpit || P.home || P.sound) {
                if (i > 5) break;
                View t = tile(r, 64, false);
                dock.addView(t, new LinearLayout.LayoutParams(-1, dp(84)));
                continue;
            }
            if (P.dusk) {
                View t = tile(r, 52, false);
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(78), -1);
                dock.addView(t, lp);
                continue;
            }
            if (P.glass) {
                View t = tile(r, 56, false);
                t.setTag("icon");
                dock.addView(t, new LinearLayout.LayoutParams(-1, dp(66)));
                continue;
            }
            View t = tile(r, P.glass ? 60 : 54, !P.glass);
            dock.addView(t, P.glass ? new LinearLayout.LayoutParams(-1, 0, 1f) : new LinearLayout.LayoutParams(0, -1, 1f));
        }
        if (P.glass && !P.dusk && !P.cockpit && !P.home && !P.sound) {
            // separador y "Launchpad" (todas las apps), como al final del Dock de la Mac
            View sep = new View(this);
            sep.setBackgroundColor(P.dark ? 0x40FFFFFF : 0x33000000);
            LinearLayout.LayoutParams spl = new LinearLayout.LayoutParams(dp(44), dp(1));
            spl.topMargin = spl.bottomMargin = dp(8);
            spl.gravity = Gravity.CENTER_HORIZONTAL;
            dock.addView(sep, spl);
            TextView lp = txt("▦", 30, P.text);
            lp.setGravity(Gravity.CENTER);
            lp.setTag("icon");
            lp.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { openDrawer(true); } });
            dock.addView(lp, new LinearLayout.LayoutParams(-1, dp(62)));
        }
    }

    // ======================= controles rápidos =======================
    private TextView volLabel, brLabel;

    /** Bloque 2x3: volumen −/+ , brillo −/+ , modo claro/oscuro, silencio. */
    private View quickControls() {
        LinearLayout g = new LinearLayout(this);
        g.setOrientation(LinearLayout.VERTICAL);
        g.setGravity(Gravity.CENTER);
        LinearLayout r1 = new LinearLayout(this), r2 = new LinearLayout(this);
        r1.setGravity(Gravity.CENTER); r2.setGravity(Gravity.CENTER);
        volLabel = txt("", P.glass ? 12 : 13, P.text);
        brLabel = txt("", P.glass ? 12 : 13, P.text);
        r1.addView(qBtn("−", new View.OnClickListener() { public void onClick(View v) { vol(-1); } }));
        r1.addView(qLabel(volLabel));
        r1.addView(qBtn("+", new View.OnClickListener() { public void onClick(View v) { vol(1); } }));
        r2.addView(qBtn("☀−", new View.OnClickListener() { public void onClick(View v) { bright(-1); } }));
        r2.addView(qLabel(brLabel));
        r2.addView(qBtn("☀+", new View.OnClickListener() { public void onClick(View v) { bright(1); } }));
        g.addView(r1);
        g.addView(r2);
        View modeB = qBtn(P.dark ? "☀" : "☾", new View.OnClickListener() { public void onClick(View v) { toggleMode(); } });
        View muteB = qBtn("🔇", new View.OnClickListener() { public void onClick(View v) { mute(); } });
        if (P.glass) {
            LinearLayout r3 = new LinearLayout(this);
            r3.setGravity(Gravity.CENTER);
            r3.addView(modeB);
            r3.addView(muteB);
            g.addView(r3);
        } else { r1.addView(muteB); r2.addView(modeB); }
        updateQuick();
        return g;
    }

    private TextView qBtn(String t, View.OnClickListener l) {
        TextView b = txt(t, P.glass ? 15 : 16, P.text);
        b.setGravity(Gravity.CENTER);
        b.setBackground(box(P.glass ? P.track : P.iconBg, P.glass ? 0 : P.border, P.glass ? 18 : 8));
        int s = P.glass ? 34 : 40;
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(s), dp(s));
        lp.setMargins(dp(3), dp(3), dp(3), dp(3));
        b.setLayoutParams(lp);
        b.setOnClickListener(l);
        return b;
    }

    private View qLabel(TextView t) {
        t.setGravity(Gravity.CENTER);
        t.setLayoutParams(new LinearLayout.LayoutParams(dp(P.glass ? 30 : 46), -2));
        return t;
    }

    // ======================= volumen real de la radio NWD (MCU) =======================
    // Descubierto en com.nwd.setting.service: el volumen vive en Settings.System "mcu_system_volume"
    // (0..mcu_max_volume, normalmente 40) y se cambia con el broadcast ACTION_REQUEST_SET_SYSTEM_VOLUME.
    private int nwdMax() {
        return android.provider.Settings.System.getInt(getContentResolver(), "mcu_max_volume", 40);
    }

    private int nwdVolume() {
        return android.provider.Settings.System.getInt(getContentResolver(), "mcu_system_volume", -1);
    }

    private boolean isNwd() { return nwdVolume() >= 0; }

    /**
     * Cambia el volumen de la radio. Por defecto en modo SILENCIOSO (sin la barra del sistema en medio de la pantalla):
     * com.nwd.setting.service acepta ACTION_HIGHTEMP_TRIGGER + extra_volume (1–40) y lo aplica con
     * mbSlientSetVolume=true, que salta el aviso de volumen (ver FINDINGS.md). No acepta 0, así que el silencio usa
     * la vía normal. Si en 700 ms el volumen no cambió, se repite por la vía normal.
     */
    private void nwdSetVolume(int v) {
        v = Math.max(0, Math.min(nwdMax(), v));
        final int want = v;
        // 1) con la app ayudante "Órbita Volumen" (targetSdk 22): pone show_toast_panel=1 y la radio no muestra su ventana
        if (hasVolHelper() && !"off".equals(prefs.getString("volume.silent", "on"))) {
            Intent q = new Intent("pe.radio.rav4.vol.QUIET").setClassName("pe.radio.rav4.vol", "pe.radio.rav4.vol.Quiet");
            q.addFlags(Intent.FLAG_INCLUDE_STOPPED_PACKAGES | Intent.FLAG_RECEIVER_FOREGROUND);
            q.putExtra("ms", 2000);
            sendBroadcast(q);
            h.postDelayed(new Runnable() { public void run() { nwdSetVolumeUi(want); } }, 120);
            return;
        }
        if (v >= 1 && !"off".equals(prefs.getString("volume.silent", "on"))) {
            Intent i = new Intent("com.nwd.action.ACTION_HIGHTEMP_TRIGGER");
            i.putExtra("extra_volume", v);
            sendBroadcast(i);
            h.postDelayed(new Runnable() { public void run() {
                if (nwdVolume() != want) nwdSetVolumeUi(want);
            } }, 700);
            return;
        }
        nwdSetVolumeUi(v);
    }

    static boolean hasVolHelper(Context c) {
        try { c.getPackageManager().getPackageInfo("pe.radio.rav4.vol", 0); return true; } catch (Exception e) { return false; }
    }
    private boolean hasVolHelper() { return hasVolHelper(this); }

    private void nwdSetVolumeUi(int v) {
        Intent i = new Intent("com.nwd.action.ACTION_REQUEST_SET_SYSTEM_VOLUME");
        i.putExtra("extra_volume", v);
        sendBroadcast(i);
    }

    private int volNow() {
        if (isNwd()) return nwdVolume();
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        return am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC);
    }

    private int volMax() {
        if (isNwd()) return nwdMax();
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        return am.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC);
    }

    private void updateQuick() {
        if (volLabel == null) return;
        int v = volNow();
        volLabel.setText(P.glass ? String.valueOf(v) : "v" + v);
        try {
            int b = android.provider.Settings.System.getInt(getContentResolver(), android.provider.Settings.System.SCREEN_BRIGHTNESS);
            int pct = Math.round(b * 100f / 255f);
            brLabel.setText(P.glass ? String.valueOf(pct) : pct + "%");
        } catch (Exception e) { brLabel.setText("--"); }
    }

    private void vol(int dir) {
        if (isNwd()) {
            nwdSetVolume(nwdVolume() + (dir > 0 ? 1 : -1));
            h.postDelayed(new Runnable() { public void run() { updateQuick(); if (isOpen(cc)) updateCC(); } }, 250);
            return;
        }
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        int before = am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC);
        int d = dir > 0 ? android.media.AudioManager.ADJUST_RAISE : android.media.AudioManager.ADJUST_LOWER;
        // 1) igual que las teclas físicas de volumen (deja que el sistema/fabricante elija el canal)
        try { am.adjustSuggestedStreamVolume(d, android.media.AudioManager.USE_DEFAULT_STREAM_TYPE, android.media.AudioManager.FLAG_SHOW_UI); } catch (Exception e) { }
        // 2) respaldo: canal de música directo
        if (am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC) == before)
            try { am.adjustStreamVolume(android.media.AudioManager.STREAM_MUSIC, d, 0); } catch (Exception e) { }
        updateQuick();
        if (isOpen(cc)) updateCC();
    }

    private int volBeforeMute = -1;

    private void mute() {
        if (isNwd()) {
            if (nwdVolume() > 0) { volBeforeMute = nwdVolume(); nwdSetVolume(0); }
            else nwdSetVolume(volBeforeMute > 0 ? volBeforeMute : 10);
            h.postDelayed(new Runnable() { public void run() { updateQuick(); if (isOpen(cc)) updateCC(); } }, 250);
            return;
        }
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        am.adjustStreamVolume(android.media.AudioManager.STREAM_MUSIC, android.media.AudioManager.ADJUST_TOGGLE_MUTE,
                android.media.AudioManager.FLAG_SHOW_UI);
        updateQuick();
    }

    private void bright(int dir) {
        guardUntil = 0;   // ajuste manual: se respeta
        if (Build.VERSION.SDK_INT >= 23 && !android.provider.Settings.System.canWrite(this)) {
            // permiso especial: Android pide autorizarlo una sola vez
            try {
                startActivity(new Intent("android.settings.action.MANAGE_WRITE_SETTINGS",
                        Uri.parse("package:" + getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } catch (Exception e) { }
            return;
        }
        try {
            android.content.ContentResolver cr = getContentResolver();
            android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS_MODE, 0);
            int b = android.provider.Settings.System.getInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, 128);
            b = Math.max(MIN_BRIGHTNESS, Math.min(255, b + dir * 25));
            android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, b);
        } catch (Exception e) { }
        updateQuick();
    }

    /** Si algo (el launcher, la radio u otra app) dejó el brillo por debajo del mínimo, lo sube. */
    private void enforceMinBrightness() {
        try {
            android.content.ContentResolver cr = getContentResolver();
            int b = android.provider.Settings.System.getInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, 128);
            if (b < MIN_BRIGHTNESS && (Build.VERSION.SDK_INT < 23 || android.provider.Settings.System.canWrite(this)))
                android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, MIN_BRIGHTNESS);
        } catch (Exception e) { }
        // también la ventana del launcher nunca por debajo del mínimo
        WindowManager.LayoutParams lp = getWindow().getAttributes();
        if (lp.screenBrightness >= 0 && lp.screenBrightness < MIN_BRIGHTNESS / 255f) {
            lp.screenBrightness = MIN_BRIGHTNESS / 255f;
            getWindow().setAttributes(lp);
        }
    }

    private int lastAutoPct = -1;
    private long guardUntil = 0;          // hasta cuándo se impone el horario aunque la radio lo cambie
    private long lastTickAt = 0;

    /** Durante 3 min se impone el brillo del horario: la radio (com.nwd.setting.service, BackLightManager) restaura su
     *  brillo "día/noche" guardado al arrancar o al encender el auto, a veces varios segundos después que el launcher. */
    void brightGuard() {
        long now = SystemClock.elapsedRealtime();
        if (now < guardUntil) return;   // ya está protegiendo: NO se alarga (los broadcasts de la radio la reiniciaban sin fin)
        lastAutoPct = -1;
        guardWrites = 0;
        guardUntil = now + 180000;
    }
    /** Correcciones hechas en la ventana de protección actual (máx. 3, separadas 5 s: si no, el launcher y la radio
     *  se pelean el brillo cada segundo y la pantalla parpadea). */
    private int guardWrites = 0;
    private long lastGuardWrite = 0;
    /** Último valor que escribió el launcher: si al tick siguiente es otro, alguien más lo cambió y se respeta. */
    private int lastWritten = -1;

    /** Brillo automático por horario (pref "autobright" on/off, "autobright.bands" = "hora:porcentaje,..").
     *  Fuera de la ventana de arranque se aplica solo al cambiar el valor del horario, así un ajuste manual se respeta
     *  hasta el siguiente cambio. Dentro de la ventana (arranque, encender el auto, volver al launcher) se impone. */
    private void applyAutoBrightness() {
        long nowEr = SystemClock.elapsedRealtime();
        if (lastTickAt > 0 && nowEr - lastTickAt > 15000) brightGuard();   // la radio estuvo dormida
        lastTickAt = nowEr;
        if (!"on".equals(prefs.getString("autobright", "off"))) { lastAutoPct = -1; return; }
        if (Build.VERSION.SDK_INT >= 23 && !android.provider.Settings.System.canWrite(this)) return;
        java.util.Calendar cal = java.util.Calendar.getInstance();
        float hr = cal.get(java.util.Calendar.HOUR_OF_DAY) + cal.get(java.util.Calendar.MINUTE) / 60f;
        int target = Views.brightAt(prefs.getString("autobright.bands", "7:90,19:55,22:25"),
                prefs.getString("autobright.shape", "curve"), hr);
        if (target < 0) return;
        int goal = Math.max(MIN_BRIGHTNESS, Math.min(255, Math.round(target * 255f / 100f)));
        boolean guarding = nowEr < guardUntil;
        try {
            android.content.ContentResolver cr = getContentResolver();
            int cur = android.provider.Settings.System.getInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, goal);
            if (guarding) {
                // arranque: directo al valor del horario y otra vez si la radio lo pisa, pero como mucho 3 veces cada 5 s.
                // La orden a la radio (ACTION_SET_BRIGHTNESS) va solo la 1.ª vez: ella lo pasa a su escala y escribe
                // otro valor; si se le insistía cada segundo, el brillo subía y bajaba sin parar (parpadeo).
                if (Math.abs(cur - goal) > 3 && guardWrites < 3 && nowEr - lastGuardWrite >= 5000) {
                    writeBrightness(cr, goal, guardWrites == 0 ? target : -1);
                    guardWrites++;
                    lastGuardWrite = nowEr;
                }
                lastAutoPct = target; fadeGoal = -1;
                return;
            }
            if (target != lastAutoPct) { lastAutoPct = target; fadeGoal = goal; lastWritten = -1; }
            if (fadeGoal < 0) return;
            // en plena transición alguien más cambió el brillo (la radio o el usuario): se respeta, no se pelea
            if (lastWritten >= 0 && Math.abs(cur - lastWritten) > 3) { fadeGoal = -1; lastWritten = -1; return; }
            int next = goal;
            // transición suave: llega al valor nuevo en ~30 s (un paso por segundo)
            if ("on".equals(prefs.getString("autobright.fade", "on")) && Math.abs(goal - cur) > 3) {
                int step = Math.max(2, Math.abs(goal - cur) / 30 + 1);
                next = cur + (goal > cur ? Math.min(step, goal - cur) : -Math.min(step, cur - goal));
            }
            if (next != cur) writeBrightness(cr, next, -1);
            if (next == goal) fadeGoal = -1;   // llegó: desde aquí se respeta el ajuste manual
        } catch (Exception e) { fadeGoal = -1; }
    }

    /** Escribe el brillo. Con pct >= 0 también se lo pide a la radio (ACTION_SET_BRIGHTNESS, 0–100): así su
     *  "brillo temporal" y su valor guardado día/noche quedan iguales al del horario y no lo vuelve a pisar. */
    private void writeBrightness(android.content.ContentResolver cr, int v, int pct) {
        android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS_MODE, 0);
        android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, v);
        lastWritten = v;
        if (pct >= 0 && isNwd()) {
            try { sendBroadcast(new Intent("com.nwd.action.ACTION_SET_BRIGHTNESS").putExtra("extra_brightness", Math.max(18, pct))); } catch (Exception e) { }
        }
    }

    private int fadeGoal = -1;

    /** Porcentaje de brillo del tramo que cubre la hora dada; -1 si no hay tramos definidos. */
    private int autoBrightnessFor(int hour) {
        String[] bands = prefs.getString("autobright.bands", "7:90,19:55,22:25").split(",");
        int best = -1, bestHour = -1, lastPct = -1, lastHour = -1;
        for (String band : bands) {
            String[] hp = band.split(":");
            if (hp.length != 2) continue;
            try {
                int bh = Integer.parseInt(hp[0].trim()), bp = Integer.parseInt(hp[1].trim());
                if (bh > lastHour) { lastHour = bh; lastPct = bp; }   // tramo más tardío, por si ninguno cubre
                if (bh <= hour && bh > bestHour) { bestHour = bh; best = bp; }
            } catch (Exception e) { }
        }
        return best >= 0 ? best : lastPct;   // antes del primer tramo del día: aplica el último (envuelve medianoche)
    }

    private void toggleMode() {
        prefs.edit().putString("mode", P.dark ? Theme.LIGHT : Theme.DARK).apply();
        applyTheme();
    }

    private Drawable icon(ResolveInfo r, int sizeDp) { return appIcon(r); }

    private final Map<String, Drawable> customIcons = new java.util.HashMap<String, Drawable>();

    /** Ícono real de la app, sin placa; o el que el usuario eligió en Ajustes Launcher → Apps (pref "icon.<clave>"). */
    private Drawable appIcon(ResolveInfo r) {
        String path = prefs.getString("icon." + key(r), null);
        if (path != null) {
            Drawable d = customIcons.get(path);
            if (d == null) {
                android.graphics.Bitmap b = android.graphics.BitmapFactory.decodeFile(path);
                if (b != null) { d = new android.graphics.drawable.BitmapDrawable(getResources(), b); customIcons.put(path, d); }
            }
            if (d != null) return d;
        }
        return r.loadIcon(getPackageManager());
    }

    private View tile(final ResolveInfo r, int iconDp, boolean label) {
        LinearLayout t = new LinearLayout(this);
        t.setOrientation(LinearLayout.VERTICAL);
        t.setGravity(Gravity.CENTER);
        ImageView iv = new ImageView(this);
        iv.setImageDrawable(icon(r, iconDp));
        t.addView(iv, new LinearLayout.LayoutParams(dp(iconDp), dp(iconDp)));
        if (label) {
            TextView tv = txt(String.valueOf(r.loadLabel(getPackageManager())), 12, P.glass ? P.text : P.dim);
            tv.setTypeface(P.glass ? P.font : android.graphics.Typeface.DEFAULT);
            tv.setSingleLine(true);
            tv.setGravity(Gravity.CENTER);
            tv.setPadding(dp(4), dp(6), dp(4), 0);
            t.addView(tv, new LinearLayout.LayoutParams(-1, -2));
        }
        t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { start(r); } });
        t.setOnLongClickListener(new View.OnLongClickListener() {
            public boolean onLongClick(View v) { appMenu(r); return true; }
        });
        return t;
    }

    private void start(ResolveInfo r) {
        if (r.activityInfo.name.equals(SettingsActivity.class.getName())) { openLauncherSettings(); return; }
        Intent it = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
                .setClassName(r.activityInfo.packageName, r.activityInfo.name)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
        try { startActivity(it); } catch (Exception e) { }
    }

    // Apps del sistema que NUNCA se deben quitar: la radio no arrancaría bien.
    private static final java.util.Set<String> PROTECTED = new java.util.HashSet<String>(java.util.Arrays.asList(
            "com.nwd.kernel", "com.nwd.setting.service", "com.nwd.can.setting", "com.nwd.can.help",
            "com.android.systemui", "com.nwd.audioset", "com.nwd.media.scanner", "com.nwd.install.ex.service",
            "com.spreadtrum.sgps", "com.unisoc.reversecamera", "com.nwd.mycar", "android"));

    private int alertStyle() {
        return P.dark ? android.R.style.Theme_DeviceDefault_Dialog_Alert
                : android.R.style.Theme_DeviceDefault_Light_Dialog_Alert;
    }

    private void appMenu(final ResolveInfo r) {
        final String k = key(r);
        final String pkg = r.activityInfo.packageName;
        final boolean isHidden = hidden.contains(k), isPinned = pinned.contains(k) || dockKeys.contains(k);
        final boolean isSettings = r.activityInfo.name.equals(SettingsActivity.class.getName());
        final String[] opts = isSettings ? new String[]{"Abrir Ajustes Launcher", isPinned ? "Quitar del dock" : "Fijar en el dock"} : new String[]{isPinned ? "Quitar del dock" : "Fijar en el dock",
                isHidden ? "Mostrar" : "Ocultar", "Info de la app", "Desinstalar de la radio"};
        new AlertDialog.Builder(this, alertStyle())
                .setTitle(r.loadLabel(getPackageManager()))
                .setItems(opts, new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) {
                        if (isSettings) { if (w == 0) openLauncherSettings(); else setDocked(k, !isPinned); return; }
                        if (w == 0) setDocked(k, !isPinned);
                        if (w == 1) toggleHidden(k);
                        if (w == 2) appInfo(pkg);
                        if (w == 3) confirmUninstall(r, pkg);
                    }
                }).show();
    }

    private void confirmUninstall(ResolveInfo r, final String pkg) {
        String label = String.valueOf(r.loadLabel(getPackageManager()));
        if (PROTECTED.contains(pkg)) {
            new AlertDialog.Builder(this, alertStyle())
                    .setTitle("No se puede quitar")
                    .setMessage(label + " es parte del sistema de la radio. Quitarla puede dejarla sin arrancar, sin sonido o sin cámara de reversa, así que está protegida.")
                    .setPositiveButton("Entendido", null).show();
            return;
        }
        boolean system = false;
        try { system = (getPackageManager().getApplicationInfo(pkg, 0).flags & android.content.pm.ApplicationInfo.FLAG_SYSTEM) != 0; }
        catch (Exception e) { }
        final boolean sys = system;
        new AlertDialog.Builder(this, alertStyle())
                .setTitle("Desinstalar " + label + "?")
                .setMessage((sys ? "⚠️  Es una app del sistema NWD.\n\n" : "")
                        + "La radio ejecutará:\n   pm uninstall " + pkg + "\n\n"
                        + "Se intentará quitar como administrador del sistema. "
                        + (sys ? "Si la radio queda inestable, restaura el firmware. " : "")
                        + "¿Continuar?")
                .setNegativeButton("Cancelar", null)
                .setPositiveButton("Desinstalar", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) { nwdUninstall(pkg); }
                }).show();
    }

    /** Pide a la radio (servicio KernelService, con privilegios de sistema) ejecutar pm uninstall. */
    private void nwdUninstall(String pkg) {
        Intent i = new Intent("com.nwd.action.ACTION_SILENT_UNINSTALL_APK");
        i.putExtra("pack_name", pkg);
        try { sendBroadcast(i); } catch (Exception e) { }
        android.widget.Toast.makeText(this, "Orden enviada: se intentará quitar " + pkg
                + ". Si sigue apareciendo, la radio no permitió quitarla.", android.widget.Toast.LENGTH_LONG).show();
        h.postDelayed(new Runnable() { public void run() { rebuildDock(); refreshDrawer(); if (homeGrid != null) showPage(homePage); if (web != null) web.appsChanged(); } }, 2500);
    }

    private void setDocked(String k, boolean on) {
        Set<String> undock = new HashSet<String>(prefs.getStringSet("undock", new HashSet<String>()));
        if (on) { pinned.add(k); undock.remove(k); } else { pinned.remove(k); undock.add(k); }
        prefs.edit().putStringSet("undock", undock).apply();
        saveSets(); rebuildDock(); refreshDrawer(); if (web != null) web.appsChanged();
    }

    private void togglePin(String k) { if (!pinned.remove(k)) pinned.add(k); saveSets(); rebuildDock(); refreshDrawer(); if (web != null) web.appsChanged(); }
    private void toggleHidden(String k) { if (!hidden.remove(k)) hidden.add(k); saveSets(); rebuildDock(); refreshDrawer(); if (web != null) web.appsChanged(); }

    private void appInfo(String pkg) {
        try {
            startActivity(new Intent("android.settings.APPLICATION_DETAILS_SETTINGS", Uri.parse("package:" + pkg))
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (Exception e) { }
    }

    // ======================= cajón de apps (páginas horizontales, como el Home) =======================
    private final List<ResolveInfo> shown = new ArrayList<ResolveInfo>();
    private LinearLayout drawerGrid, drawerDots;
    private int drawerPage = 0;
    private int DRAWER_COLS = 6, DRAWER_ROWS = 3, drawerIconDp = 104;
    private TextView drawerCount;

    private View buildDrawer() {
        LinearLayout d = new LinearLayout(this);
        d.setOrientation(LinearLayout.VERTICAL);
        int bgc = P.dark ? 0xFF0E0F13 : 0xFFF2F2F7;
        d.setBackgroundColor(bgc);
        d.setPadding(dp(40), dp(26), dp(40), dp(10));
        d.setClickable(true);

        // cabecera: título grande + contador + botón cerrar
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout titles = new LinearLayout(this);
        titles.setOrientation(LinearLayout.VERTICAL);
        TextView dt = txt("Aplicaciones", 32, P.text);
        dt.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        titles.addView(dt);
        drawerCount = txt("", 15, P.dim);
        titles.addView(drawerCount);
        top.addView(titles, new LinearLayout.LayoutParams(0, -2, 1f));
        TextView close = txt("Cerrar", 17, 0xFFFFFFFF);
        close.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        close.setGravity(Gravity.CENTER);
        close.setPadding(dp(26), dp(12), dp(26), dp(12));
        close.setBackground(box(P.accent, P.accent, 24));
        close.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { closeDrawer(); } });
        top.addView(close);
        d.addView(top);

        // separador fino
        View sep = new View(this);
        sep.setBackgroundColor(P.dark ? 0x22FFFFFF : 0x22000000);
        LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(-1, 1);
        sl.setMargins(0, dp(18), 0, dp(8));
        d.addView(sep, sl);

        drawerGrid = new LinearLayout(this);
        drawerGrid.setOrientation(LinearLayout.VERTICAL);
        d.addView(drawerGrid, new LinearLayout.LayoutParams(-1, 0, 1f));

        drawerDots = new LinearLayout(this);
        drawerDots.setGravity(Gravity.CENTER);
        d.addView(drawerDots, new LinearLayout.LayoutParams(-1, dp(26)));

        TextView hint = txt("Desliza ← / → para ver más apps · mantén presionada una app para fijarla, ocultarla o ver su información", 13, P.dim);
        hint.setGravity(Gravity.CENTER);
        hint.setPadding(0, dp(6), 0, dp(4));
        d.addView(hint);
        return d;
    }

    /** Ícono grande con forma redondeada + nombre en dos líneas, sin cajas. */
    private View drawerTile(final ResolveInfo r) {
        LinearLayout t = new LinearLayout(this);
        t.setOrientation(LinearLayout.VERTICAL);
        t.setGravity(Gravity.CENTER_HORIZONTAL);
        ImageView iv = new ImageView(this);
        iv.setImageDrawable(appIcon(r));   // ícono real (o personalizado), sin placa
        t.addView(iv, new LinearLayout.LayoutParams(dp(drawerIconDp), dp(drawerIconDp)));
        TextView tv = txt(String.valueOf(r.loadLabel(getPackageManager())), 14, P.text);
        tv.setTypeface(Typeface.DEFAULT);
        tv.setGravity(Gravity.CENTER);
        tv.setMaxLines(2);
        tv.setEllipsize(android.text.TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(-1, -2);
        tl.topMargin = dp(10);
        t.addView(tv, tl);
        t.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) {
                v.animate().scaleX(0.92f).scaleY(0.92f).setDuration(80).withEndAction(new Runnable() {
                    public void run() { start(r); }
                }).start();
            }
        });
        t.setOnLongClickListener(new View.OnLongClickListener() { public boolean onLongClick(View v) { appMenu(r); return true; } });
        return t;
    }

    /** true = entra desde la izquierda (deslizar →), false = desde la derecha (deslizar ←). */
    private boolean drawerFromLeft = true;

    private void openDrawer(boolean fromLeft) {
        drawerFromLeft = fromLeft;
        drawerPage = 0;
        applyDrawerBackground();
        refreshDrawer();
        drawer.setTranslationX(fromLeft ? -root.getWidth() : root.getWidth());
        drawer.setVisibility(View.VISIBLE);
        drawer.animate().translationX(0).setDuration(220).start();
    }

    /** Fondo del cajón: opacidad configurable y, si se pide, la pantalla de atrás difuminada (una sola captura al abrir). */
    private void applyDrawerBackground() {
        int alpha = 100;
        try { alpha = Integer.parseInt(prefs.getString("drawer.alpha", "100")); } catch (Exception e) { }
        int base = (P.dark ? 0x0E0F13 : 0xF2F2F7) | (Math.round(alpha * 2.55f) << 24);
        if (!"on".equals(prefs.getString("drawer.blur", "off")) || root.getWidth() == 0) { drawer.setBackgroundColor(base); return; }
        try {
            int w = root.getWidth() / 8, hh = root.getHeight() / 8;
            android.graphics.Bitmap b = android.graphics.Bitmap.createBitmap(w, hh, android.graphics.Bitmap.Config.ARGB_8888);
            android.graphics.Canvas c = new android.graphics.Canvas(b);
            c.scale(1 / 8f, 1 / 8f);
            root.draw(c);
            Views.boxBlur(b, 3);
            android.graphics.drawable.Drawable[] layers = {
                    new android.graphics.drawable.BitmapDrawable(getResources(), b), new android.graphics.drawable.ColorDrawable(base)};
            drawer.setBackground(new android.graphics.drawable.LayerDrawable(layers));
        } catch (Exception e) { drawer.setBackgroundColor(base); }
    }

    private void closeDrawer() {
        if (!isOpen(drawer)) return;
        drawer.animate().translationX(drawerFromLeft ? -root.getWidth() : root.getWidth()).setDuration(200).withEndAction(new Runnable() {
            public void run() { drawer.setVisibility(View.GONE); immersive(); }
        }).start();
    }

    /** Indicadores discretos de los gestos. */
    private View hints() {
        FrameLayout f = new FrameLayout(this);
        TextView left = txt("›", 30, (P.dim & 0x00FFFFFF) | 0x66000000);
        left.setPadding(dp(2), 0, 0, 0);
        f.addView(left, new FrameLayout.LayoutParams(-2, -2, Gravity.START | Gravity.CENTER_VERTICAL));
        TextView right = txt("‹", 30, (P.dim & 0x00FFFFFF) | 0x66000000);
        right.setPadding(0, 0, dp(2), 0);
        f.addView(right, new FrameLayout.LayoutParams(-2, -2, Gravity.END | Gravity.CENTER_VERTICAL));
        return f;
    }

    // ======================= CENTRO DE CONTROL (deslizar ↓) =======================
    private View cc;
    private TextView ccNet, ccBt, ccSys, ccWifiT, ccBtT, ccModeT, ccThemeT, ccMuteT, ccGpsT, ccVolV, ccBrV;
    private android.widget.SeekBar ccVol, ccBr;
    private boolean ccUserTouch = false;

    private View buildCC() {
        LinearLayout sheet = new LinearLayout(this);
        sheet.setOrientation(LinearLayout.VERTICAL);
        int bgc = P.glass ? (P.dark ? 0xF21C1C1E : 0xF2F2F2F7) : ((P.bg & 0x00FFFFFF) | 0xF7000000);
        sheet.setBackground(box(bgc, P.border, P.glass ? 28 : P.radius));
        sheet.setPadding(dp(22), dp(16), dp(22), dp(8));
        sheet.setClickable(true);

        // título
        LinearLayout head = new LinearLayout(this);
        head.setGravity(Gravity.CENTER_VERTICAL);
        TextView t = txt(P.glass ? "Centro de control" : "$ systemctl status rav4", 20, P.text);
        t.setTypeface(P.fontBold);
        head.addView(t, new LinearLayout.LayoutParams(0, -2, 1f));
        TextView gear = txt(P.glass ? "Ajustes del launcher ›" : "> launcher --config", 15, P.accent);
        gear.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { closeCC(); openSettings(); } });
        head.addView(gear);
        sheet.addView(head);

        // fila 1: interruptores
        LinearLayout toggles = new LinearLayout(this);
        LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(-1, dp(84));
        tl.topMargin = dp(12);
        sheet.addView(toggles, tl);
        ccWifiT = toggle(toggles, "WiFi", new View.OnClickListener() { public void onClick(View v) { toggleWifi(); } });
        ccBtT = toggle(toggles, "Bluetooth", new View.OnClickListener() { public void onClick(View v) { toggleBt(); } });
        ccModeT = toggle(toggles, "Modo", new View.OnClickListener() { public void onClick(View v) { cycleMode(); } });
        ccThemeT = toggle(toggles, "Tema", new View.OnClickListener() { public void onClick(View v) { switchTheme(); } });
        ccMuteT = toggle(toggles, "Silencio", new View.OnClickListener() { public void onClick(View v) { mute(); updateCC(); } });
        ccGpsT = toggle(toggles, "GPS", new View.OnClickListener() {
            public void onClick(View v) { sysIntent("android.settings.LOCATION_SOURCE_SETTINGS"); }
        });

        // fila 2: deslizadores
        LinearLayout sliders = new LinearLayout(this);
        LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(-1, dp(78));
        sl.topMargin = dp(10);
        sheet.addView(sliders, sl);
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        ccVolV = new TextView(this);
        ccVol = slider(sliders, "🔊 Volumen", ccVolV, volMax(), dp(10),
                new SliderCb() { public void set(int v) { setVolume(v); } });
        ccBrV = new TextView(this);
        ccBr = slider(sliders, "☀ Brillo", ccBrV, 255, 0, new SliderCb() { public void set(int v) { setBrightness(v); } });
        if (Build.VERSION.SDK_INT >= 26) ccBr.setMin(MIN_BRIGHTNESS);

        // fila 3: detalles
        LinearLayout info = new LinearLayout(this);
        LinearLayout.LayoutParams il = new LinearLayout.LayoutParams(-1, 0, 1f);
        il.topMargin = dp(10);
        sheet.addView(info, il);
        ccNet = infoCard(info, P.glass ? "Red" : "# net", dp(10));
        ccBt = infoCard(info, P.glass ? "Bluetooth" : "# bluetooth", dp(10));
        ccSys = infoCard(info, P.glass ? "Sistema" : "# system", 0);

        // fila 4: accesos a ajustes
        LinearLayout sc = new LinearLayout(this);
        LinearLayout.LayoutParams scl = new LinearLayout.LayoutParams(-1, dp(46));
        scl.topMargin = dp(8);
        sheet.addView(sc, scl);
        shortcut(sc, "WiFi", "android.settings.WIFI_SETTINGS");
        shortcut(sc, "Bluetooth", "android.settings.BLUETOOTH_SETTINGS");
        shortcut(sc, "Pantalla", "android.settings.DISPLAY_SETTINGS");
        shortcut(sc, "Sonido", "android.settings.SOUND_SETTINGS");
        shortcut(sc, "Fecha/hora", "android.settings.DATE_SETTINGS");
        shortcut(sc, "Android", "android.settings.SETTINGS");

        TextView handle = txt(P.glass ? "━━━" : "︽  swipe up to close  ︽", 12, P.dim);
        handle.setGravity(Gravity.CENTER);
        handle.setPadding(0, dp(6), 0, 0);
        handle.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { closeCC(); } });
        sheet.addView(handle, new LinearLayout.LayoutParams(-1, -2));

        FrameLayout wrap = new FrameLayout(this);
        wrap.setBackgroundColor(0x66000000);
        wrap.setClickable(true);
        FrameLayout.LayoutParams wl = new FrameLayout.LayoutParams(-1, -1);
        wl.setMargins(dp(16), dp(10), dp(16), dp(40));
        wrap.addView(sheet, wl);
        return wrap;
    }

    private TextView toggle(LinearLayout parent, String label, View.OnClickListener l) {
        TextView v = txt(label, 13, P.text);
        v.setGravity(Gravity.CENTER);
        v.setOnClickListener(l);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -1, 1f);
        lp.rightMargin = dp(10);
        parent.addView(v, lp);
        return v;
    }

    private void setToggle(TextView v, String title, String state, boolean on) {
        v.setText(title + "\n" + state);
        v.setTextColor(on ? 0xFFFFFFFF : P.text);
        v.setBackground(box(on ? P.accent : (P.glass ? P.track : P.panel), on ? P.accent : P.border, P.glass ? 22 : 10));
    }

    interface SliderCb { void set(int v); }

    private android.widget.SeekBar slider(LinearLayout parent, String label, TextView val, int max, int rightMargin, final SliderCb cb) {
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setBackground(box(P.glass ? P.track : P.panel, P.border, P.glass ? 22 : 10));
        card.setPadding(dp(14), dp(8), dp(14), dp(4));
        LinearLayout top = new LinearLayout(this);
        top.addView(txt(label, 13, P.dim), new LinearLayout.LayoutParams(0, -2, 1f));
        val.setTextColor(P.text);
        val.setTypeface(P.fontBold);
        val.setTextSize(13);
        top.addView(val);
        if (label.startsWith("🔊")) {
            TextView mn = txt("  −  ", 18, P.accent), pl = txt("  +  ", 18, P.accent);
            mn.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { vol(-1); } });
            pl.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { vol(1); } });
            top.addView(mn, 0 + top.getChildCount() - 1);
            top.addView(pl);
        }
        card.addView(top);
        android.widget.SeekBar sb = new android.widget.SeekBar(this);
        sb.setMax(max);
        sb.getProgressDrawable().setColorFilter(P.accent, android.graphics.PorterDuff.Mode.SRC_IN);
        sb.getThumb().setColorFilter(P.accent, android.graphics.PorterDuff.Mode.SRC_IN);
        sb.setOnSeekBarChangeListener(new android.widget.SeekBar.OnSeekBarChangeListener() {
            public void onProgressChanged(android.widget.SeekBar s, int p, boolean user) { if (user) cb.set(p); }
            public void onStartTrackingTouch(android.widget.SeekBar s) { ccUserTouch = true; }
            public void onStopTrackingTouch(android.widget.SeekBar s) { ccUserTouch = false; updateCC(); }
        });
        card.addView(sb, new LinearLayout.LayoutParams(-1, dp(40)));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -1, 1f);
        lp.rightMargin = rightMargin;
        parent.addView(card, lp);
        return sb;
    }

    private TextView infoCard(LinearLayout parent, String title, int rightMargin) {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setBackground(box(P.glass ? P.track : P.panel, P.border, P.glass ? 22 : 10));
        c.setPadding(dp(14), dp(10), dp(14), dp(10));
        TextView tt = txt(title, 13, P.glass ? P.text : P.accent);
        tt.setTypeface(P.fontBold);
        c.addView(tt);
        TextView body = txt("", 12, P.text);
        body.setTypeface(android.graphics.Typeface.MONOSPACE);
        body.setLineSpacing(0, 1.15f);
        body.setPadding(0, dp(6), 0, 0);
        c.addView(body);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -1, 1f);
        lp.rightMargin = rightMargin;
        parent.addView(c, lp);
        return body;
    }

    private void shortcut(LinearLayout parent, String label, final String action) {
        TextView v = txt(P.glass ? label + " ›" : "> " + label.toLowerCase(Locale.ROOT), 13, P.accent);
        v.setGravity(Gravity.CENTER);
        v.setBackground(box(P.glass ? P.track : P.panel, P.border, P.glass ? 18 : 8));
        v.setOnClickListener(new View.OnClickListener() { public void onClick(View x) { sysIntent(action); } });
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -1, 1f);
        lp.rightMargin = dp(8);
        parent.addView(v, lp);
    }

    private void sysIntent(String action) {
        try { startActivity(new Intent(action).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { }
    }

    private void openCC(boolean animate) {
        if (cc == null) return;
        updateCC();
        cc.setVisibility(View.VISIBLE);
        if (animate) {
            cc.setTranslationY(-root.getHeight());
            cc.animate().translationY(0).setDuration(240).start();
        } else cc.setTranslationY(0);
    }

    private void closeCC() {
        if (!isOpen(cc)) return;
        cc.animate().translationY(-root.getHeight()).setDuration(200).withEndAction(new Runnable() {
            public void run() { cc.setVisibility(View.GONE); immersive(); }
        }).start();
    }

    private void updateCC() {
        if (cc == null) return;
        if (cc == null || ccNet == null) return;
        // interruptores
        WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
        boolean wOn = wm != null && wm.isWifiEnabled();
        WifiInfo wi = wm != null ? wm.getConnectionInfo() : null;
        String ssid = wi != null && wi.getIpAddress() != 0 && wi.getSSID() != null ? wi.getSSID().replace("\"", "") : null;
        setToggle(ccWifiT, "WiFi", !wOn ? "Apagado" : ssid != null ? clip(ssid, 12) : "Sin conexión", wOn);
        BluetoothAdapter bt = null;
        try { bt = BluetoothAdapter.getDefaultAdapter(); } catch (Exception e) { }
        boolean bOn = bt != null && bt.isEnabled();
        setToggle(ccBtT, "Bluetooth", bOn ? "Encendido" : "Apagado", bOn);
        String mode = prefs.getString("mode", Theme.DARK);
        setToggle(ccModeT, P.dark ? "☾ Modo" : "☀ Modo", Theme.AUTO.equals(mode) ? "Auto" : P.dark ? "Oscuro" : "Claro", P.dark);
        setToggle(ccThemeT, "Tema", P.home ? "Inicio" : P.cockpit ? "Cockpit" : P.dusk ? "Dusk" : P.glass ? "Glass" : "Terminal", false);
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        boolean muted = Build.VERSION.SDK_INT >= 23 && am.isStreamMute(android.media.AudioManager.STREAM_MUSIC);
        setToggle(ccMuteT, "Silencio", muted ? "Activado" : "No", muted);
        setToggle(ccGpsT, "GPS", fresh() ? "Con señal" : "Sin señal", fresh());

        // deslizadores
        if (!ccUserTouch) {
            int vol = volNow();
            ccVol.setProgress(vol);
            if (ccVolV != null) ccVolV.setText(vol + "/" + volMax());
            try {
                int b = android.provider.Settings.System.getInt(getContentResolver(), android.provider.Settings.System.SCREEN_BRIGHTNESS);
                ccBr.setProgress(b);
                ccBrV.setText(Math.round(b * 100f / 255f) + "%");
            } catch (Exception e) { ccBrV.setText("--"); }
        }

        // red
        StringBuilder n = new StringBuilder();
        if (wi != null && wi.getIpAddress() != 0) {
            n.append(kv("ssid", clip(ssid, 16)));
            n.append(kv("ip", ip4(wi.getIpAddress())));
            try {
                android.net.DhcpInfo d = wm.getDhcpInfo();
                n.append(kv("gateway", ip4(d.gateway)));
                n.append(kv("dns", ip4(d.dns1)));
            } catch (Exception e) { }
            n.append(kv("rssi", wi.getRssi() + " dBm " + bars(wi.getRssi())));
            n.append(kv("link", wi.getLinkSpeed() + " Mbps"));
            if (Build.VERSION.SDK_INT >= 21) n.append(kv("freq", wi.getFrequency() + " MHz"));
        } else n.append(kv("wlan0", wOn ? "no conectado" : "apagado"));
        n.append("\n").append(ifaces());
        ccNet.setText(n.toString());

        // bluetooth
        StringBuilder b = new StringBuilder();
        if (bt == null) b.append("no disponible");
        else {
            try { b.append(kv("nombre", clip(bt.getName(), 16))); } catch (Exception e) { }
            b.append(kv("estado", bOn ? "on" : "off"));
            try {
                Set<android.bluetooth.BluetoothDevice> paired = bt.getBondedDevices();
                b.append(kv("vinculados", String.valueOf(paired == null ? 0 : paired.size())));
                if (paired != null) for (android.bluetooth.BluetoothDevice d : paired) b.append("  · ").append(clip(d.getName(), 22)).append('\n');
            } catch (Exception e) { }
        }
        ccBt.setText(b.toString());

        // sistema
        StringBuilder s = new StringBuilder();
        s.append(kv("android", "10 (API " + Build.VERSION.SDK_INT + ")"));
        s.append(kv("soc", "Unisoc UIS8581A"));
        s.append(kv("cpu.temp", cpuTemp()));
        s.append(kv("battery", batteryV >= 0 ? String.format(Locale.US, "%.1f V", batteryV) : "n/a"));
        try {
            ActivityManager acm = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
            ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
            acm.getMemoryInfo(mi);
            s.append(kv("mem.free", String.format(Locale.US, "%.1f GB", mi.availMem / 1073741824f)));
        } catch (Exception e) { }
        try {
            StatFs st = new StatFs(Environment.getDataDirectory().getPath());
            s.append(kv("disk.free", String.format(Locale.US, "%.1f GB", st.getAvailableBytes() / 1073741824f)));
        } catch (Exception e) { }
        s.append(kv("uptime", dur(SystemClock.elapsedRealtime())));
        s.append(kv("gnss", satsUsed < 0 ? "n/a" : satsUsed + "/" + satsSeen + " sats"));
        s.append(kv("audio", audioStreams()));
        s.append(kv("launcher", "v1.1"));
        ccSys.setText(s.toString());
    }

    /** Nivel de cada canal de audio: m=música s=sistema r=timbre a=alarma n=notif v=voz. */
    private String audioStreams() {
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
        int[] st = {3, 1, 2, 4, 5, 0};
        String[] nm = {"m", "s", "r", "a", "n", "v"};
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < st.length; i++)
            try { b.append(nm[i]).append(am.getStreamVolume(st[i])).append('/').append(am.getStreamMaxVolume(st[i])).append(' '); } catch (Exception e) { }
        return b.toString().trim();
    }

    private String ifaces() {
        StringBuilder s = new StringBuilder();
        try {
            for (java.net.NetworkInterface ni : Collections.list(java.net.NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                for (java.net.InetAddress a : Collections.list(ni.getInetAddresses()))
                    if (a instanceof java.net.Inet4Address) s.append(kv(ni.getName(), a.getHostAddress()));
            }
        } catch (Exception e) { }
        return s.toString();
    }

    private static String ip4(int ip) {
        return String.format(Locale.US, "%d.%d.%d.%d", ip & 255, ip >> 8 & 255, ip >> 16 & 255, ip >> 24 & 255);
    }

    private static String bars(int rssi) {
        return rssi > -55 ? "▂▄▆█" : rssi > -67 ? "▂▄▆_" : rssi > -78 ? "▂▄__" : "▂___";
    }

    private static String clip(String s, int n) {
        if (s == null) return "?";
        return s.length() > n ? s.substring(0, n) + "…" : s;
    }

    @SuppressWarnings("deprecation")
    private void toggleWifi() {
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
            if (!wm.setWifiEnabled(!wm.isWifiEnabled())) sysIntent("android.settings.WIFI_SETTINGS");
        } catch (Exception e) { sysIntent("android.settings.WIFI_SETTINGS"); }
        h.postDelayed(new Runnable() { public void run() { updateCC(); } }, 800);
    }

    private void toggleBt() {
        try {
            BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter();
            boolean ok = bt.isEnabled() ? bt.disable() : bt.enable();
            if (!ok) sysIntent("android.settings.BLUETOOTH_SETTINGS");
        } catch (Exception e) { sysIntent("android.settings.BLUETOOTH_SETTINGS"); }
        h.postDelayed(new Runnable() { public void run() { updateCC(); } }, 800);
    }

    private void cycleMode() {
        String m = prefs.getString("mode", Theme.DARK);
        String next = Theme.DARK.equals(m) ? Theme.LIGHT : Theme.LIGHT.equals(m) ? Theme.AUTO : Theme.DARK;
        prefs.edit().putString("mode", next).apply();
        applyTheme();
        openCC(false);
    }

    private void switchTheme() {
        String cur = prefs.getString("theme", Theme.TERMINAL);
        String[] order = {Theme.TERMINAL, Theme.GLASS, Theme.DUSK, Theme.COCKPIT, Theme.HOME};
        int ix = 0;
        for (int k = 0; k < order.length; k++) if (order[k].equals(cur)) ix = k;
        String nx = order[(ix + 1) % order.length];
        prefs.edit().putString("theme", nx).apply();
        applyTheme();
        openCC(false);
    }

    private void setVolume(int v) {
        if (isNwd()) nwdSetVolume(v);
        else {
            android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            am.setStreamVolume(android.media.AudioManager.STREAM_MUSIC, v, 0);
        }
        if (ccVolV != null) ccVolV.setText(v + "/" + volMax());
        feedSound();
    }

    private void setBrightness(int v) {
        guardUntil = 0;
        if (Build.VERSION.SDK_INT >= 23 && !android.provider.Settings.System.canWrite(this)) {
            ccUserTouch = false;
            try {
                startActivity(new Intent("android.settings.action.MANAGE_WRITE_SETTINGS",
                        Uri.parse("package:" + getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } catch (Exception e) { }
            return;
        }
        try {
            android.content.ContentResolver cr = getContentResolver();
            android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS_MODE, 0);
            android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, Math.max(MIN_BRIGHTNESS, v));
            ccBrV.setText(Math.round(Math.max(MIN_BRIGHTNESS, v) * 100f / 255f) + "%");
            if (v < MIN_BRIGHTNESS) ccBr.setProgress(MIN_BRIGHTNESS);
        } catch (Exception e) { }
    }

    private void refreshDrawer() {
        if (drawerGrid == null) return;
        shown.clear();
        for (ResolveInfo r : launchables()) if (!hidden.contains(key(r))) shown.add(r);
        sorted(shown);
        // orden personalizado (Ajustes Launcher → Cajón de apps → Orden): las de la lista primero, en ese orden
        if ("custom".equals(prefs.getString("drawer.sort", "name"))) {
            final List<String> order = java.util.Arrays.asList(prefs.getString("drawer.order", "").split(","));
            Collections.sort(shown, new Comparator<ResolveInfo>() {
                public int compare(ResolveInfo a, ResolveInfo b) {
                    int ia = order.indexOf(key(a)), ib = order.indexOf(key(b));
                    if (ia < 0) ia = 9999; if (ib < 0) ib = 9999;
                    return ia - ib;
                }
            });
        }
        if (drawerCount != null) drawerCount.setText(shown.size() + " apps · " + hidden.size() + " ocultas");
        showDrawerPage(drawerPage);
    }

    private void showDrawerPage(int page) {
        if (drawerGrid == null) return;
        String sz = prefs.getString("drawer.size", "m");
        DRAWER_COLS = "s".equals(sz) ? 7 : "l".equals(sz) ? 5 : 6;
        drawerIconDp = "s".equals(sz) ? 84 : "l".equals(sz) ? 124 : 104;
        int per = DRAWER_COLS * DRAWER_ROWS;
        int pages = Math.max(1, (shown.size() + per - 1) / per);
        drawerPage = Math.max(0, Math.min(pages - 1, page));
        drawerGrid.removeAllViews();
        for (int rI = 0; rI < DRAWER_ROWS; rI++) {
            LinearLayout line = new LinearLayout(this);
            line.setGravity(Gravity.CENTER_VERTICAL);
            for (int c = 0; c < DRAWER_COLS; c++) {
                int idx = drawerPage * per + rI * DRAWER_COLS + c;
                View cell = idx < shown.size() ? drawerTile(shown.get(idx)) : new View(this);
                line.addView(cell, new LinearLayout.LayoutParams(0, -1, 1f));
            }
            drawerGrid.addView(line, new LinearLayout.LayoutParams(-1, 0, 1f));
        }
        drawerDots.removeAllViews();
        for (int i = 0; pages > 1 && i < pages; i++) {
            View dt = new View(this);
            GradientDrawable g = new GradientDrawable();
            g.setShape(GradientDrawable.OVAL);
            g.setColor(i == drawerPage ? (P.dark ? 0xFFFFFFFF : 0xFF000000) : (P.dark ? 0x66FFFFFF : 0x44000000));
            dt.setBackground(g);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(9), dp(9));
            lp.setMargins(dp(5), 0, dp(5), 0);
            drawerDots.addView(dt, lp);
        }
    }

    // ======================= ajustes del launcher =======================
    private LinearLayout appList;
    private boolean listHiddenOnly = false;

    private View buildSettings() {
        FrameLayout wrap = new FrameLayout(this);
        wrap.setBackgroundColor(0x99000000);
        wrap.setClickable(true);

        LinearLayout sheet = new LinearLayout(this);
        sheet.setOrientation(LinearLayout.VERTICAL);
        sheet.setBackground(box(P.glass ? (P.dark ? 0xFF1C1C1E : 0xFFF2F2F7) : P.bg, P.border, P.glass ? 24 : 14));
        sheet.setPadding(dp(24), dp(18), dp(24), dp(18));
        FrameLayout.LayoutParams sl = new FrameLayout.LayoutParams(-1, -1);
        sl.setMargins(dp(60), dp(30), dp(60), dp(30));
        wrap.addView(sheet, sl);

        LinearLayout head = new LinearLayout(this);
        head.setGravity(Gravity.CENTER_VERTICAL);
        TextView title = txt(P.glass ? "Ajustes del launcher" : "$ launcher --config", 22, P.text);
        title.setTypeface(P.fontBold);
        head.addView(title, new LinearLayout.LayoutParams(0, -2, 1f));
        TextView done = txt(P.glass ? "Listo" : "[ close ]", 18, P.accent);
        done.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { settings.setVisibility(View.GONE); immersive(); }
        });
        head.addView(done);
        sheet.addView(head);

        LinearLayout cols = new LinearLayout(this);
        LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(-1, 0, 1f);
        cp.topMargin = dp(14);
        sheet.addView(cols, cp);

        // --- columna izquierda: apariencia ---
        LinearLayout left = new LinearLayout(this);
        left.setOrientation(LinearLayout.VERTICAL);
        ScrollView leftScroll = new ScrollView(this);
        leftScroll.addView(left);
        cols.addView(leftScroll, new LinearLayout.LayoutParams(0, -1, 0.85f));

        left.addView(section("INTERFAZ"));
        left.addView(choice(new String[]{"Nativa", "Web (animada)", "Compose", "React Native", "Flutter"}, new String[]{"native", "web", "compose", "rn", "flutter"},
                prefs.getString("engine", "native"), "engine"));
        left.addView(section("RELOJ"));
        left.addView(choice(new String[]{"12 h (AM/PM)", "24 h"}, new String[]{"12", "24"},
                prefs.getString("web.clock", "12"), "web.clock"));
        left.addView(section("TEMA"));
        String th = prefs.getString("theme", Theme.TERMINAL);
        String[][] themes = {
                {Theme.TERMINAL, "Terminal", "Estilo consola: telemetría, gráficos y datos técnicos"},
                {Theme.GLASS, "Glass", "Tarjetas translúcidas y barra lateral"},
                {Theme.DUSK, "Dusk", "Fondo degradado, hora grande y tarjetas abajo"},
                {Theme.COCKPIT, "Cockpit", "Panel de tarjetas: velocidad, viaje, auto y música"},
                {Theme.HOME, "Inicio", "Cuadrícula de íconos grandes con páginas"}};
        for (final String[] t : themes) {
            boolean on = t[0].equals(th);
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.VERTICAL);
            row.setPadding(dp(16), dp(10), dp(16), dp(10));
            row.setBackground(box(on ? P.accent : (P.dark ? 0xFF2C2C2E : 0xFFFFFFFF), on ? P.accent : 0x00000000, 14));
            TextView n = txt((on ? "✓  " : "") + t[1], 17, on ? 0xFFFFFFFF : P.text);
            n.setTypeface(P.fontBold);
            row.addView(n);
            row.addView(txt(t[2], 12, on ? 0xDDFFFFFF : P.dim));
            row.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) {
                    prefs.edit().putString("theme", t[0]).apply();
                    applyTheme();
                    openSettings();
                }
            });
            LinearLayout.LayoutParams rl = new LinearLayout.LayoutParams(-1, -2);
            rl.bottomMargin = dp(6);
            left.addView(row, rl);
        }
        left.addView(section("FONDO (Cockpit / Inicio)"));
        left.addView(choice(new String[]{"Ondas", "Noche", "Atardecer", "Mi auto"},
                new String[]{"ondas", "noche", "atardecer", "rav4"}, prefs.getString("wall", "ondas"), "wall"));
        left.addView(section("APARIENCIA"));
        left.addView(choice(new String[]{"Oscuro", "Claro", "Auto"},
                new String[]{Theme.DARK, Theme.LIGHT, Theme.AUTO}, prefs.getString("mode", Theme.DARK), "mode"));
        TextView autoHint = txt("Auto: oscuro de 18:00 a 06:00", 12, P.dim);
        autoHint.setPadding(0, dp(6), 0, 0);
        left.addView(autoHint);

        left.addView(section("SISTEMA"));
        left.addView(action("Elegir launcher predeterminado", new View.OnClickListener() {
            public void onClick(View v) {
                try { startActivity(new Intent("android.settings.HOME_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
                catch (Exception e) { appInfo(getPackageName()); }
            }
        }));
        left.addView(action("Ajustes de Android", new View.OnClickListener() {
            public void onClick(View v) {
                startActivity(new Intent("android.settings.SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            }
        }));
        left.addView(action("Reiniciar viaje", new View.OnClickListener() { public void onClick(View v) { resetTrip(); } }));
        left.addView(action("Buscar actualización", new View.OnClickListener() {
            public void onClick(View v) { new Updater(HomeActivity.this, alertStyle()).check(); }
        }));
        TextView ver = txt("Órbita Launcher v" + Updater.currentVersion(this), 12, P.dim);
        ver.setPadding(0, dp(16), 0, 0);
        left.addView(ver);

        // --- columna derecha: apps ---
        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams rp = new LinearLayout.LayoutParams(0, -1, 1.4f);
        rp.leftMargin = dp(24);
        cols.addView(right, rp);
        LinearLayout ah = new LinearLayout(this);
        ah.setGravity(Gravity.CENTER_VERTICAL);
        ah.addView(section("APPS"), new LinearLayout.LayoutParams(0, -2, 1f));
        final TextView filter = txt("", 13, P.accent);
        filter.setPadding(dp(10), dp(12), 0, dp(4));
        filter.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { listHiddenOnly = !listHiddenOnly; fillAppList(filter); }
        });
        ah.addView(filter);
        right.addView(ah);
        ScrollView sv = new ScrollView(this);
        appList = new LinearLayout(this);
        appList.setOrientation(LinearLayout.VERTICAL);
        sv.addView(appList);
        right.addView(sv, new LinearLayout.LayoutParams(-1, 0, 1f));
        filter.setTag("filter");
        return wrap;
    }

    private void openSettings() {
        if (settings == null) { openLauncherSettings(); return; }
        View f = settings.findViewWithTag("filter");
        listHiddenOnly = false;
        fillAppList((TextView) f);
        settings.setVisibility(View.VISIBLE);
    }

    private void fillAppList(final TextView filter) {
        appList.removeAllViews();
        PackageManager pm = getPackageManager();
        int hc = 0;
        List<ResolveInfo> all = sorted(launchables());
        for (ResolveInfo r : all) if (hidden.contains(key(r))) hc++;
        filter.setText(listHiddenOnly ? "Ver todas" : "Solo ocultas (" + hc + ")");
        for (final ResolveInfo r : all) {
            final String k = key(r);
            if (listHiddenOnly && !hidden.contains(k)) continue;
            LinearLayout row = new LinearLayout(this);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setPadding(dp(10), dp(6), dp(10), dp(6));
            row.setBackground(box(P.glass ? (P.dark ? 0xFF2C2C2E : 0xFFFFFFFF) : P.panel, P.glass ? 0x00000000 : P.border, P.glass ? 12 : 8));
            ImageView iv = new ImageView(this);
            iv.setImageDrawable(icon(r, 40));
            row.addView(iv, new LinearLayout.LayoutParams(dp(40), dp(40)));
            LinearLayout names = new LinearLayout(this);
            names.setOrientation(LinearLayout.VERTICAL);
            names.setPadding(dp(12), 0, 0, 0);
            names.addView(txt(String.valueOf(r.loadLabel(pm)), 15, P.text));
            TextView pk = txt(r.activityInfo.packageName, 11, P.dim);
            pk.setTypeface(android.graphics.Typeface.MONOSPACE);
            pk.setSingleLine(true);
            names.addView(pk);
            row.addView(names, new LinearLayout.LayoutParams(0, -2, 1f));
            boolean hd = hidden.contains(k), pn = pinned.contains(k);
            row.addView(pill(pn ? "★ En dock" : "☆ Dock", pn, new View.OnClickListener() {
                public void onClick(View v) { setDocked(k, !(pinned.contains(k) || dockKeys.contains(k))); fillAppList(filter); }
            }));
            row.addView(pill(hd ? "Oculta" : "Visible", !hd, new View.OnClickListener() {
                public void onClick(View v) { toggleHidden(k); fillAppList(filter); }
            }));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
            lp.bottomMargin = dp(6);
            appList.addView(row, lp);
        }
    }

    private TextView pill(String t, boolean on, View.OnClickListener l) {
        TextView v = txt(t, 13, on ? 0xFFFFFFFF : P.dim);
        v.setGravity(Gravity.CENTER);
        v.setPadding(dp(12), dp(6), dp(12), dp(6));
        v.setBackground(box(on ? P.accent : 0x00000000, on ? P.accent : P.dim, 20));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(104), -2);
        lp.leftMargin = dp(8);
        v.setLayoutParams(lp);
        v.setOnClickListener(l);
        return v;
    }

    private TextView section(String s) {
        TextView t = txt(P.glass ? s : "# " + s.toLowerCase(Locale.ROOT), 12, P.dim);
        t.setPadding(0, dp(14), 0, dp(6));
        return t;
    }

    private View choice(String[] labels, final String[] values, String current, final String prefKey) {
        LinearLayout seg = new LinearLayout(this);
        seg.setBackground(box(P.glass ? (P.dark ? 0xFF2C2C2E : 0xFFE3E3E8) : P.panel, P.border, 12));
        seg.setPadding(dp(3), dp(3), dp(3), dp(3));
        for (int i = 0; i < labels.length; i++) {
            final String val = values[i];
            boolean on = val.equals(current);
            TextView b = txt(labels[i], 14, on ? 0xFFFFFFFF : P.text);
            b.setGravity(Gravity.CENTER);
            b.setPadding(dp(8), dp(10), dp(8), dp(10));
            if (on) b.setBackground(box(P.accent, P.accent, 10));
            b.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) {
                    prefs.edit().putString(prefKey, val).apply();
                    applyTheme();
                    openSettings();
                }
            });
            seg.addView(b, new LinearLayout.LayoutParams(0, -2, 1f));
        }
        return seg;
    }

    private View action(String t, View.OnClickListener l) {
        TextView v = txt(P.glass ? t + "  ›" : "> " + t, 15, P.accent);
        v.setPadding(dp(4), dp(10), dp(4), dp(10));
        v.setOnClickListener(l);
        return v;
    }

    // ======================= datos en vivo =======================
    private final Runnable tick = new Runnable() {
        public void run() {
            if (web != null || modern != null) {
                enforceMinBrightness();
                applyAutoBrightness();
                if ((SystemClock.elapsedRealtime() / 1000) % 3 == 0)
                    try { sendBroadcast(new Intent("com.nwd.action.ACTION_QUERY_CAN_BATTERY_VOLTAGE")); } catch (Exception e) { }
                if (gpsOn && !fresh()) curKmh = 0;
                h.postDelayed(this, 1000);
                return;
            }
            // modo auto: cambia claro/oscuro según la hora
            if (Theme.AUTO.equals(prefs.getString("mode", Theme.DARK)) && Theme.fromPrefs(prefs).dark != lastDark
                    && (settings == null || settings.getVisibility() != View.VISIBLE)) applyTheme();
            applyAutoBrightness();

            Date now = new Date();
            boolean fr = fresh();
            enforceMinBrightness();
            if ((SystemClock.elapsedRealtime() / 1000) % 3 == 0)
                try { sendBroadcast(new Intent("com.nwd.action.ACTION_QUERY_CAN_BATTERY_VOLTAGE")); } catch (Exception e) { }
            if (gpsOn && !fr) { curKmh = 0; gNow = 0; feedGauge(0); }
            updateDriveState();
            Views.Spark.push(curKmh);
            feedCockpitLive();
            if (isOpen(cc)) updateCC();
            updateQuick();
            if (spark != null) spark.invalidate();

            if (!P.glass) {
                clock.setText(clockText(now, true));
                date.setText(new SimpleDateFormat("EEE dd/MM/yyyy", new Locale("es")).format(now));
                termPrompt(curKmh > 0);
                chips.setText(chipLine());
                if (sysPanel != null) typeReveal(sysPanel, telemetry());
            } else {
                if (clock != null) clock.setText(clockText(now, false));
                if (chips != null) chips.setText((wifiConnected() ? "WiFi" : "—") + "  " + (btOn() ? "BT" : "") + (batteryV >= 0 ? "\n" + batteryText() : ""));
                if (date != null) date.setText(new SimpleDateFormat("EEEE d 'de' MMMM", new Locale("es")).format(now).toUpperCase(new Locale("es")));
                View big = root.findViewWithTag("bigclock");
                if (big != null) ((TextView) big).setText(clockText(now, false));
                View dn = root.findViewWithTag("dayname");
                if (dn != null) ((TextView) dn).setText(new SimpleDateFormat("EEEE", new Locale("es")).format(now));
                View dd = root.findViewWithTag("daynum");
                if (dd != null) ((TextView) dd).setText(new SimpleDateFormat("d", Locale.US).format(now));
                View dm = root.findViewWithTag("month");
                if (dm != null) ((TextView) dm).setText(new SimpleDateFormat("MMMM yyyy", new Locale("es")).format(now));
                if (gnssMini != null) gnssMini.setText(gpsMini());
            }
            h.postDelayed(this, 1000);
        }
    };

    /** Hora en 12 h con AM/PM pequeño (por defecto) o en 24 h; misma preferencia que la interfaz web. */
    private CharSequence clockText(Date d, boolean seconds) {
        if ("24".equals(prefs.getString("web.clock", "12")))
            return new SimpleDateFormat(seconds ? "HH:mm:ss" : "HH:mm", Locale.US).format(d);
        String t = new SimpleDateFormat(seconds ? "h:mm:ss" : "h:mm", Locale.US).format(d);
        String ap = new SimpleDateFormat("a", Locale.US).format(d);
        android.text.SpannableString s = new android.text.SpannableString(t + " " + ap);
        s.setSpan(new android.text.style.RelativeSizeSpan(0.45f), t.length() + 1, s.length(), 0);
        return s;
    }

    private boolean fresh() { return lastFix > 0 && SystemClock.elapsedRealtime() - lastFix < 5000; }

    private boolean btOn() {
        try { BluetoothAdapter bt = BluetoothAdapter.getDefaultAdapter(); return bt != null && bt.isEnabled(); }
        catch (Exception e) { return false; }
    }

    private String chipLine() {
        return "wifi:" + (wifiConnected() ? "up" : "down") + "  bt:" + (btOn() ? "on" : "off")
                + "  gnss:" + (fresh() ? "fix" : "nofix")
                + (batteryV >= 0 ? String.format(Locale.US, "  batt:%.1fV", batteryV) : "");
    }

    private boolean wifiConnected() {
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
            WifiInfo wi = wm.getConnectionInfo();
            return wi != null && wi.getIpAddress() != 0;
        } catch (Exception e) { return false; }
    }

    private String gpsMini() {
        if (last == null) return "Satélites  " + (satsUsed < 0 ? "—" : satsUsed + "/" + satsSeen) + "\nEsperando señal…";
        return "Satélites  " + (satsUsed < 0 ? "—" : satsUsed + "/" + satsSeen)
                + "\nRumbo      " + (last.hasBearing() ? heading(last) + " " + Math.round(last.getBearing()) + "°" : "—")
                + String.format(Locale.US, "\nAltitud    %.0f m", last.getAltitude());
    }

    private String telemetry() {
        StringBuilder s = new StringBuilder();
        s.append("# vehicle\n");
        s.append(kv("speed", Math.round(curKmh) + " km/h"));
        s.append(kv("v.max", Math.round(maxKmh) + " km/h"));
        s.append(kv("trip", String.format(Locale.US, "%.1f km · %s", distM / 1000f, dur(movingMs))));
        s.append(kv("battery", batteryV >= 0 ? String.format(Locale.US, "%.1f V %s", batteryV, batteryV >= 13.3f ? "[charging]" : batteryV >= 12.4f ? "[ok]" : "[low]") : "n/a"));
        s.append(kv("volume", volNow() + "/" + volMax()));
        try { s.append(kv("bright", Math.round(android.provider.Settings.System.getInt(getContentResolver(), android.provider.Settings.System.SCREEN_BRIGHTNESS) * 100f / 255f) + "%")); } catch (Exception e) { }
        s.append(kv("bt", btOn() ? "on" : "off"));
        s.append("\n# gnss\n");
        s.append(kv("sats", satsUsed < 0 ? "n/a" : satsUsed + "/" + satsSeen));
        if (last != null) {
            s.append(kv("lat", String.format(Locale.US, "%.5f", last.getLatitude())));
            s.append(kv("lon", String.format(Locale.US, "%.5f", last.getLongitude())));
            s.append(kv("alt", String.format(Locale.US, "%.0f m", last.getAltitude())));
            s.append(kv("acc", String.format(Locale.US, "±%.0f m", last.getAccuracy())));
            s.append(kv("hdg", last.hasBearing() ? heading(last) + " " + Math.round(last.getBearing()) + "°" : "--"));
        } else s.append(kv("fix", "waiting..."));
        s.append("\n# system\n");
        s.append(kv("cpu.temp", cpuTemp()));
        try {
            ActivityManager am = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
            ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
            am.getMemoryInfo(mi);
            s.append(kv("mem.free", String.format(Locale.US, "%.1f GB", mi.availMem / 1073741824f)));
        } catch (Exception e) { }
        try {
            StatFs st = new StatFs(Environment.getDataDirectory().getPath());
            s.append(kv("disk.free", String.format(Locale.US, "%.1f GB", st.getAvailableBytes() / 1073741824f)));
        } catch (Exception e) { }
        s.append(kv("uptime", dur(SystemClock.elapsedRealtime())));
        s.append(kv("session", dur(SystemClock.elapsedRealtime() - sessionTs)));
        s.append(kv("android", Build.VERSION.RELEASE + " (api " + Build.VERSION.SDK_INT + ")"));
        s.append(kv("soc", Build.HARDWARE));
        s.append("\n# net\n");
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
            WifiInfo wi = wm.getConnectionInfo();
            int ip = wi != null ? wi.getIpAddress() : 0;
            if (ip != 0) {
                String ssid = wi.getSSID() == null ? "?" : wi.getSSID().replace("\"", "");
                s.append(kv("ssid", ssid.length() > 12 ? ssid.substring(0, 12) + "…" : ssid));
                s.append(kv("ip", String.format(Locale.US, "%d.%d.%d.%d", ip & 255, ip >> 8 & 255, ip >> 16 & 255, ip >> 24 & 255)));
                s.append(kv("rssi", wi.getRssi() + " dBm"));
            } else s.append(kv("wlan0", "disconnected"));
        } catch (Exception e) { s.append(kv("wlan0", "n/a")); }
        return s.toString();
    }

    // ---- Terminal: texto que se escribe solo ----
    private static final String[] TERM_CMDS = {"gps --watch", "trip --status", "batt --read", "can dump --live",
            "uptime", "sensors", "ping 8.8.8.8", "top -n 1", "logcat -s rav4"};
    private int termCmd = 0, termTyped = 0; private long termNext = 0; private boolean cursorOn = true;

    /** El comando del prompt se teclea letra por letra, con cursor parpadeante, y cambia cada ~7 s. */
    private void termPrompt(boolean driving) {
        long now = SystemClock.elapsedRealtime();
        if (now > termNext) { termCmd = (termCmd + 1) % TERM_CMDS.length; termTyped = 0; termNext = now + 7000; typeTick(); }
        cursorOn = !cursorOn;
        drawPrompt(driving);
    }
    private void typeTick() {
        if (prompt == null) return;
        String cmd = TERM_CMDS[termCmd];
        if (!Views.anim) termTyped = cmd.length();
        if (termTyped < cmd.length()) {
            termTyped++;
            drawPrompt(curKmh > 0);
            h.postDelayed(new Runnable() { public void run() { typeTick(); } }, 55 + (int) (Math.random() * 70));
        } else drawPrompt(curKmh > 0);
    }
    private void drawPrompt(boolean driving) {
        if (prompt == null) return;
        String cmd = TERM_CMDS[termCmd];
        prompt.setText("orbita@k4811:~$ " + cmd.substring(0, Math.min(termTyped, cmd.length())) + (cursorOn || termTyped < cmd.length() ? "▌" : " ")
                + "   [" + (driving ? "driving" : "idle") + "]");
    }

    /** La primera vez el panel se escribe de arriba abajo; después se actualiza directo. */
    private void typeReveal(final TextView t, final String text) {
        if (!Views.anim || "done".equals(t.getTag())) { t.setText(text); return; }
        if ("typing".equals(t.getTag())) return;
        t.setTag("typing");
        final int[] n = {0};
        h.post(new Runnable() { public void run() {
            if (t.getParent() == null) return;
            n[0] = Math.min(text.length(), n[0] + 6);
            t.setText(text.substring(0, n[0]) + (n[0] < text.length() ? "▌" : ""));
            if (n[0] < text.length()) h.postDelayed(this, 16); else t.setTag("done");
        } });
    }

    private String kv(String k, String v) {
        StringBuilder b = new StringBuilder(k);
        while (b.length() < 10) b.append(' ');
        return b.append(v).append('\n').toString();
    }

    private String dur(long ms) {
        long m = ms / 60000;
        return m >= 60 ? (m / 60) + "h " + (m % 60) + "m" : m + "m";
    }

    private String cpuTemp() {
        float best = -1;
        File[] zones = new File("/sys/class/thermal").listFiles();
        if (zones != null) for (File z : zones) {
            if (!z.getName().startsWith("thermal_zone")) continue;
            try {
                BufferedReader r = new BufferedReader(new FileReader(new File(z, "temp")));
                float v = Float.parseFloat(r.readLine().trim());
                r.close();
                if (v > 1000) v /= 1000f;
                if (v > 0 && v < 130 && v > best) best = v;
            } catch (Exception e) { }
        }
        return best < 0 ? "n/a" : String.format(Locale.US, "%.0f °C", best);
    }

    // ======================= GPS =======================
    private void startGps() {
        if (gpsOn) return;
        try {
            LocationManager lm = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
            lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 500, 0, new LocationListener() {
                public void onLocationChanged(Location l) { onFix(l); }
                public void onStatusChanged(String p, int s, Bundle e) { }
                public void onProviderEnabled(String p) { }
                public void onProviderDisabled(String p) { }
            });
            if (Build.VERSION.SDK_INT >= 24) {
                lm.registerGnssStatusCallback(new GnssStatus.Callback() {
                    public void onSatelliteStatusChanged(GnssStatus st) {
                        int used = 0;
                        for (int i = 0; i < st.getSatelliteCount(); i++) if (st.usedInFix(i)) used++;
                        satsUsed = used;
                        satsSeen = st.getSatelliteCount();
                    }
                });
            }
            gpsOn = true;
        } catch (Exception e) {
            if (gauge != null) gauge.setSub("gps: permission denied");
        }
    }

    private void onFix(Location l) {
        long now = SystemClock.elapsedRealtime();
        float kmh = l.hasSpeed() ? l.getSpeed() * 3.6f : 0;
        if (kmh < 2) kmh = 0;
        if (last != null && kmh > 0) { distM += last.distanceTo(l); movingMs += now - lastFix; }
        last = l;
        lastFix = now;
        curKmh = kmh;
        if (kmh > maxKmh) maxKmh = kmh;
        trackExtras(l, kmh, now);
        feedGauge(kmh);
        updateDriveState();
        if (cockCompass != null && l.hasBearing()) cockCompass.setBearing(l.getBearing());
        updateTrip();
    }

    private String heading(Location l) {
        if (!l.hasBearing()) return "--";
        String[] d = {"N", "NE", "E", "SE", "S", "SO", "O", "NO"};
        return d[Math.round(l.getBearing() / 45f) % 8];
    }

    private void resetTrip() { distM = 0; movingMs = 0; maxKmh = 0; updateTrip(); }

    private void updateTrip() {
        if (tDist == null) return;
        tDist.setText(String.format(Locale.US, "%.1f km", distM / 1000f));
        tTime.setText(dur(movingMs));
        float hrs = movingMs / 3600000f;
        tAvg.setText(hrs > 0.003f ? String.format(Locale.US, "%.0f", (distM / 1000f) / hrs) : "--");
        tMax.setText(String.format(Locale.US, "%.0f", maxKmh));
        feedCockpitTrip();
    }

    // ======================= Cockpit: alimentar velocímetro y tarjetas =======================
    // ---- "acelerar" estacionado: mantener el dedo en el velocímetro sube la aguja (solo con 0 km/h) ----
    private boolean revving = false, revHeld = false;
    private float revVal = 0;
    private final Runnable revTick = new Runnable() { public void run() {
        float max = 180;
        try { max = Math.min(220, Integer.parseInt(prefs.getString("web.t.cockpit.scale", "180"))); } catch (Exception e) { }
        float before = revVal;
        if (revHeld) revVal += (max * 0.92f - revVal) * 0.045f + 0.6f;   // sube cada vez más lento, como un motor
        else revVal -= Math.max(1.2f, revVal * 0.06f);                  // al soltar cae
        revVal = Math.max(0, Math.min(max, revVal));
        float g = (revVal - before) / 3.6f / 0.033f / 9.81f;              // "fuerza G" de la animación para el brillo
        if (gauge != null) { gauge.setSpeed(revVal); gauge.setAccel(revHeld ? Math.max(0.2f, g) : (revVal > 1 ? -0.2f : 0)); }
        if (cockGauge != null) { cockGauge.setSpeed(revVal); cockGauge.setAccel(revHeld ? Math.max(0.2f, g) : (revVal > 1 ? -0.2f : 0)); }
        if (cockRoad != null) cockRoad.setSpeed(revVal);
        if (revHeld || revVal > 0) h.postDelayed(this, 33);
        else { revving = false; feedGauge(curKmh); updateDriveState(); }
    } };

    private final Runnable revStart = new Runnable() { public void run() {
        if (curKmh >= 2) return;
        revHeld = true;
        feedGaugeSub(P.glass ? "Acelerando ▲ · demostración" : "rev ▲ · demo");
        if (!revving) { revving = true; h.removeCallbacks(revTick); h.post(revTick); }
    } };

    private void revOnTouch(View v) {
        v.setOnTouchListener(new View.OnTouchListener() { public boolean onTouch(View view, android.view.MotionEvent e) {
            int a = e.getActionMasked();
            if (a == android.view.MotionEvent.ACTION_DOWN) {
                if (curKmh >= 2) {   // en marcha no: solo estacionado
                    android.widget.Toast.makeText(HomeActivity.this, "Solo con el auto estacionado", android.widget.Toast.LENGTH_SHORT).show();
                    return false;
                }
                view.getParent().requestDisallowInterceptTouchEvent(true);
                // la demostración arranca recién tras 3 s con el dedo apoyado
                h.removeCallbacks(revStart);
                h.postDelayed(revStart, 3000);
                return true;
            }
            if (a == android.view.MotionEvent.ACTION_UP || a == android.view.MotionEvent.ACTION_CANCEL) {
                h.removeCallbacks(revStart);
                if (revHeld) { revHeld = false; feedGaugeSub(P.glass ? "Estacionado" : "parked"); }
                return true;
            }
            return revHeld;
        } });
    }

    private void feedGauge(float kmh) {
        if (revving) { if (kmh >= 2) { revHeld = false; revVal = 0; } else return; }   // si el auto arranca, manda el GPS
        if (gauge != null) gauge.setSpeed(kmh);
        if (cockGauge != null) cockGauge.setSpeed(kmh);
        if (cockRoad != null) cockRoad.setSpeed(kmh);
    }

    /**
     * Texto bajo el velocímetro según lo que hace el auto: Estacionado (0 km/h), En marcha, Acelerando ▲ o Frenando ▼
     * (fuerza G estimada por GPS), y le pasa la aceleración al velocímetro para su brillo animado.
     */
    private void updateDriveState() {
        if (revving) return;
        boolean fix = last != null && fresh();
        String st;
        float g = curKmh < 2 ? 0 : gNow;
        boolean term = !P.glass;
        if (curKmh < 2) st = term ? "parked" : "Estacionado";
        else if (g > 0.10f) st = term ? "accel ▲" : "Acelerando ▲";
        else if (g < -0.15f) st = term ? "brake ▼" : "Frenando ▼";
        else st = term ? "driving" : "En marcha";
        String extra;
        if (fix) extra = term ? String.format(Locale.US, " · hdg %s", heading(last)) : " · " + heading(last);
        else if (lastFix > 0) extra = term ? " · gps lost" : " · sin señal GPS";
        else extra = term ? " · gps searching" : " · buscando GPS";
        if (curKmh >= 2 && !fix) extra = "";
        feedGaugeSub(st + (st.startsWith("Estacionado") || st.startsWith("parked") || !fix ? extra : extra));
        if (gauge != null) gauge.setAccel(g);
        if (cockGauge != null) cockGauge.setAccel(g);
    }

    private void feedGaugeSub(String s) {
        if (gauge != null) gauge.setSub(s);
        if (cockGauge != null) cockGauge.setSub(s);
    }

    private void feedCockpitTrip() {
        if (tripBig == null) return;
        roll(tripBig, distM / 1000f, "%.1f km");
        float hrs = movingMs / 3600000f;
        String avg = hrs > 0.003f ? String.format(Locale.US, "%.0f", (distM / 1000f) / hrs) : "--";
        tripSub.setText(dur(movingMs) + " · prom. " + avg + " · máx. " + Math.round(maxKmh) + " km/h");
    }

    /** Actualiza batería y GPS del Cockpit (se llama desde el tick). */
    private void feedCockpitLive() {
        if (cockTopBatt != null) cockTopBatt.setText(batteryV >= 0 ? String.format(Locale.US, "%.1f V", batteryV) : "");
        if (cockTopMid != null) cockTopMid.setText(last != null ? "Rumbo " + heading(last) + String.format(Locale.US, " · %.0f m s. n. m.", last.getAltitude()) : (fresh() ? "" : "Buscando GPS…"));
        feedExtras();
        if (cockBattV != null) {
        if (batteryV >= 0) roll(cockBattV, batteryV, "%.1f V"); else cockBattV.setText("—");
        cockBattState.setText(batteryV < 0 ? "Sin dato" : batteryV >= 13.3f ? "Cargando" : batteryV >= 12.4f ? "Bien" : batteryV >= 12.0f ? "Baja" : "Muy baja");
        if (cockBattBar != null) cockBattBar.setFraction(batteryV < 0 ? 0 : (batteryV - 11.6f) / (14.4f - 11.6f));
        }
        if (cockSats == null) return;
        cockSats.setText(satsUsed < 0 ? "—" : String.valueOf(satsUsed));
        if (last != null) {
            cockGpsSub.setText("sats " + (satsUsed < 0 ? "—" : satsUsed + "/" + satsSeen)
                    + "\n" + String.format(Locale.US, "%.0f m · %s", last.getAltitude(), heading(last)));
            if (cockCompass != null && last.hasBearing()) cockCompass.setBearing(last.getBearing());
        } else cockGpsSub.setText("Buscando señal…");
    }

    private void feedExtras() {
        if (cmpDir != null) {
            cmpDir.setText(last != null && last.hasBearing() ? heading(last) + String.format(Locale.US, " · %.0f°", last.getBearing()) : "—");
            cmpStreet.setText(street.length() > 0 ? street : (last == null ? "Buscando GPS…" : android.location.Geocoder.isPresent() ? "Sin nombre de calle (requiere internet)" : "Esta radio no da nombres de calles"));
            if (last != null && last.hasBearing()) cmpBig.setBearing(last.getBearing());
        }
        if (altTxt != null) {
            if (last != null && last.hasAltitude()) roll(altTxt, (float) last.getAltitude(), "%.0f m"); else altTxt.setText("—");
            altSub.setText(Math.abs(grade) < 0.5f ? "Plano" : String.format(Locale.US, "%s %.0f %% de pendiente", grade > 0 ? "▲ Subida" : "▼ Bajada", Math.abs(grade)));
            altLine.invalidate();
        }
        if (accTxt != null) {
            if (accelBest == 0) accelBest = prefs.getFloat("accel.best", 0);
            float live = accelT0 > 0 ? (SystemClock.elapsedRealtime() - accelT0) / 1000f : 0;
            accTxt.setText(live > 0 ? String.format(Locale.US, "%.1f s…", live) : lastRun > 0 ? String.format(Locale.US, "%.1f s", lastRun) : "Listo");
            accSub.setText("Récord " + (accelBest > 0 ? String.format(Locale.US, "%.1f s", accelBest) : "—")
                    + String.format(Locale.US, "\nFuerza %.2f G · pico %.2f G", gNow, gPeak) + "\nArranca desde 0 · mantén presionado para borrar");
        }
        feedControls();
        feedNet();
        if (sndVol != null && (SystemClock.elapsedRealtime() / 1000) % 2 == 0) feedSound();
        if (!bigClocks.isEmpty() && clock != null) {
            bigClocks.get(0).setText(clock.getText());
            if (date != null) bigClocks.get(1).setText(date.getText());
        }
    }

    /** "Números que ruedan": el valor llega contando en vez de saltar. */
    private void roll(final TextView t, final float to, final String fmt) {
        Object o = t.getTag();
        float from = o instanceof Float ? (Float) o : to;
        t.setTag(to);
        if (!Views.anim || !prefs.getBoolean("anim.roll", true) || Math.abs(to - from) < 0.0001f) { t.setText(String.format(Locale.US, fmt, to)); return; }
        android.animation.ValueAnimator va = android.animation.ValueAnimator.ofFloat(from, to);
        va.setDuration(600);
        va.addUpdateListener(new android.animation.ValueAnimator.AnimatorUpdateListener() {
            public void onAnimationUpdate(android.animation.ValueAnimator a) { t.setText(String.format(Locale.US, fmt, (Float) a.getAnimatedValue())); }
        });
        va.start();
    }

    /**
     * Difuminado focalizado (Ajustes → General → Apariencia → "Resaltar textos sobre el fondo"):
     * halo suave detrás de cada texto y disco difuminado detrás de los velocímetros. "Automático" se activa
     * cuando la intensidad de las tarjetas está bajo 70 % o el fondo es animado/foto.
     */
    private void applyFocus(View root) {
        String m = prefs.getString("focus.mode", "auto");
        float f;
        if ("off".equals(m)) f = 0;
        else if ("soft".equals(m)) f = 0.45f;
        else if ("strong".equals(m)) f = 0.8f;
        else {
            boolean busyBg = !"theme".equals(prefs.getString("bg.kind", "theme")) || "on".equals(prefs.getString("spec.bg", "off")) || P.cockpit;
            f = P.cardAlpha < 0.7f ? 0.6f : busyBg ? 0.35f : 0;
        }
        Views.focus = f;
        Views.focusColor = P.dark ? 0xFF000000 : 0xFFFFFFFF;
        if (cockGauge != null) cockGauge.invalidate();
        if (gauge != null) gauge.invalidate();
        if (f <= 0) return;
        shadowTexts(root, dp(Math.round(2 + 6 * f)), ((int) (255 * Math.min(1f, f + 0.25f)) << 24) | (P.dark ? 0x000000 : 0xFFFFFF));
    }

    private void shadowTexts(View v, float r, int col) {
        if (v instanceof TextView) {
            TextView t = (TextView) v;
            if (t.getBackground() == null) t.setShadowLayer(r, 0, 0, col);   // los botones con fondo propio no lo necesitan
        } else if (v instanceof android.view.ViewGroup) {
            android.view.ViewGroup g = (android.view.ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) shadowTexts(g.getChildAt(i), r, col);
        }
    }

    /** "Entrada de tarjetas": suben y aparecen una tras otra al armar el tema. */
    private void enterCards(View root) {
        if (!Views.anim || !prefs.getBoolean("anim.cards", true)) return;
        List<View> cards = new ArrayList<View>();
        collectCards(root, cards);
        for (int i = 0; i < cards.size(); i++) {
            View v = cards.get(i);
            v.setAlpha(0f); v.setTranslationY(dp(26));
            v.animate().alpha(1f).translationY(0).setStartDelay(80 + i * 70).setDuration(380)
                    .setInterpolator(new android.view.animation.DecelerateInterpolator(2f)).start();
        }
    }

    private void collectCards(View v, List<View> out) {
        if ("card".equals(v.getTag(R_CARD))) { out.add(v); return; }
        if (v instanceof android.view.ViewGroup) {
            android.view.ViewGroup g = (android.view.ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) collectCards(g.getChildAt(i), out);
        }
    }
    private static final int R_CARD = 0x7f0f0f01;

    // ======================= puente para la interfaz web (WebHome) =======================
    private boolean useWeb() { return "web".equals(prefs.getString("engine", "native")); }

    static String keyOf(ResolveInfo r) { return key(r); }
    List<ResolveInfo> webLaunchables() { return launchables(); }
    boolean webIsHidden(String k) { return hidden.contains(k); }
    boolean webIsPinned(String k) { return pinned.contains(k) || dockKeys.contains(k); }
    SharedPreferences webPrefs() { return prefs; }
    Drawable webIcon(ResolveInfo r) { return appIcon(r); }
    void webStart(ResolveInfo r) { start(r); }
    void webAppMenu(ResolveInfo r) { appMenu(r); }
    void webMute() { mute(); }
    void webResetTrip() { resetTrip(); }
    void webCheckUpdate() { new Updater(this, android.R.style.Theme_DeviceDefault_Dialog_Alert).check(); }
    boolean webHasStorage() {
        return Build.VERSION.SDK_INT < 23 || checkSelfPermission("android.permission.WRITE_EXTERNAL_STORAGE") == PackageManager.PERMISSION_GRANTED;
    }
    void webAskStorage() {
        if (Build.VERSION.SDK_INT >= 23)
            requestPermissions(new String[]{"android.permission.WRITE_EXTERNAL_STORAGE", "android.permission.READ_EXTERNAL_STORAGE"}, 2);
    }
    void webUseNative() { prefs.edit().putString("engine", "native").apply(); applyTheme(); }

    void webSetVolume(int v) {
        v = Math.max(0, Math.min(volMax(), v));
        if (isNwd()) nwdSetVolume(v);
        else {
            android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            am.setStreamVolume(android.media.AudioManager.STREAM_MUSIC, v, 0);
        }
    }

    /** Brillo en %, nunca por debajo del mínimo (por debajo la pantalla de la radio se apaga). */
    void webSetBrightness(int pct) {
        if (Build.VERSION.SDK_INT >= 23 && !android.provider.Settings.System.canWrite(this)) return;
        int v = Math.max(MIN_BRIGHTNESS, Math.min(255, Math.round(pct * 255f / 100f)));
        try {
            android.content.ContentResolver cr = getContentResolver();
            android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS_MODE, 0);
            android.provider.Settings.System.putInt(cr, android.provider.Settings.System.SCREEN_BRIGHTNESS, v);
        } catch (Exception e) { }
    }

    private String cpuTempCache = "n/a";
    private long cpuTempAt = -60000;

    org.json.JSONObject webState() throws org.json.JSONException {
        org.json.JSONObject o = new org.json.JSONObject();
        boolean fr = fresh();
        o.put("kmh", fr ? curKmh : 0);
        o.put("maxKmh", maxKmh);
        o.put("distKm", distM / 1000f);
        o.put("movingMin", movingMs / 60000f);
        float hrs = movingMs / 3600000f;
        o.put("avgKmh", hrs > 0.003f ? (distM / 1000f) / hrs : 0);
        o.put("fix", fr);
        o.put("satsUsed", satsUsed);
        o.put("satsSeen", satsSeen);
        if (last != null) {
            o.put("lat", last.getLatitude());
            o.put("lon", last.getLongitude());
            o.put("alt", last.getAltitude());
            o.put("acc", last.getAccuracy());
            o.put("bearing", last.hasBearing() ? last.getBearing() : -1);
            o.put("heading", heading(last));
        }
        o.put("batteryV", batteryV);
        o.put("vol", volNow());
        o.put("volMax", volMax());
        int b = 128;
        try { b = android.provider.Settings.System.getInt(getContentResolver(), android.provider.Settings.System.SCREEN_BRIGHTNESS); } catch (Exception e) { }
        o.put("bright", Math.round(b * 100f / 255f));
        o.put("brightMin", Math.round(MIN_BRIGHTNESS * 100f / 255f));
        o.put("canBright", Build.VERSION.SDK_INT < 23 || android.provider.Settings.System.canWrite(this));
        o.put("wifi", wifiConnected());
        o.put("bt", btOn());
        // leer los sensores térmicos es lento en este Unisoc: como mucho cada 15 s
        if (SystemClock.elapsedRealtime() - cpuTempAt > 15000) { cpuTempCache = cpuTemp(); cpuTempAt = SystemClock.elapsedRealtime(); }
        o.put("cpuTemp", cpuTempCache);
        o.put("sessionMin", (SystemClock.elapsedRealtime() - sessionTs) / 60000f);
        return o;
    }

    // ======================= helpers =======================
    private GradientDrawable box(int fill, int stroke, int radius) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadius(dp(radius));
        g.setStroke(1, stroke);
        return g;
    }

    private TextView txt(String t, float sp, int color) {
        TextView v = new TextView(this);
        v.setText(t);
        v.setTextSize(sp);
        v.setTextColor(color);
        v.setTypeface(P.font);
        return v;
    }

    private int dp(int v) { return Math.round(v * getResources().getDisplayMetrics().density); }
}
