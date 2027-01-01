package pe.radio.rav4;

import android.app.Activity;
import android.app.Dialog;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageInstaller;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * La pantalla de actualización: busca el último Release en GitHub, cuenta qué trae y lo instala. También deja pasar de Órbita Lite a Completa y al revés.
 * lite/…/Upd.java y src/…/Updater.java son el mismo código salvo el nombre, el paquete y SOY_LITE: si se cambia uno, cambiar el otro.
 */
public final class Updater {

    private static final String API = "https://api.github.com/repos/SebastianEPH/rav4-launcher/releases/latest";
    private static final String WEB = "https://github.com/SebastianEPH/rav4-launcher/releases";
    private static final String ACTION_STATUS = "pe.radio.rav4.INSTALL_STATUS";
    /** Las dos versiones son la misma app para Android: se instala cualquiera encima de la otra, aunque el número sea el mismo. */
    private static final boolean SOY_LITE = false;
    private static final String[] NOMBRE = {"Órbita Lite", "Órbita Completa"};
    private static final int TXT = 0xFFF2F5F7, DIM = 0xFF93A1AB, CAJA = 0xFF151B20, LINEA = 0xFF28323A, AZUL = 0xFF1E8CFF, VERDE = 0xFF43C478;

    private final Activity act;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final int mia = SOY_LITE ? 0 : 1;
    private Dialog ventana;
    private LinearLayout cuerpo;
    private boolean ocupado;   // descargando o instalando: no se cierra
    private String tag = "", notas = "";
    private final String[] url = new String[2];
    private final long[] peso = new long[2];

    public Updater(Activity act, int style) { this.act = act; }

    public static String currentVersion(Context c) {
        try { return c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName; }
        catch (Exception e) { return "?"; }
    }

    // ======================= la ventana =======================
    private int px(float v) { return Math.round(v * act.getResources().getDisplayMetrics().density); }

    private static GradientDrawable forma(int color, int borde, float radio) { GradientDrawable g = new GradientDrawable(); g.setColor(color); g.setCornerRadius(radio); if (borde != 0) g.setStroke(2, borde); return g; }

    private TextView texto(String s, int sp, int color, boolean fuerte) {
        TextView t = new TextView(act);
        t.setText(s); t.setTextSize(sp); t.setTextColor(color); t.setTypeface(Typeface.create(fuerte ? "sans-serif-medium" : "sans-serif", Typeface.NORMAL));
        return t;
    }

    private void poner(View v, int arriba) { LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2); l.topMargin = px(arriba); cuerpo.addView(v, l); }

    private TextView boton(String s, boolean principal, final Runnable r) {
        TextView b = texto(s, 19, principal ? 0xFFFFFFFF : TXT, true);
        b.setGravity(Gravity.CENTER);
        b.setBackground(new RippleDrawable(ColorStateList.valueOf(0x40FFFFFF), forma(principal ? AZUL : 0xFF232C33, 0, px(16)), null));
        b.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { r.run(); } });
        return b;
    }

    /** Uno o dos botones grandes, uno al lado del otro. */
    private void botones(String a, Runnable ra, String b, Runnable rb) {
        LinearLayout f = new LinearLayout(act);
        if (b != null) { LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(0, px(66), 1); l.rightMargin = px(14); f.addView(boton(b, false, rb), l); }
        f.addView(boton(a, true, ra), new LinearLayout.LayoutParams(0, px(66), b == null ? 1 : 1.6f));
        poner(f, 26);
    }

    private final Runnable cerrar = new Runnable() { public void run() { if (!ocupado && ventana != null) ventana.dismiss(); } };
    private final Runnable buscar = new Runnable() { public void run() { buscar(); } };

    private void abrir() {
        ventana = new Dialog(act, android.R.style.Theme_Translucent_NoTitleBar_Fullscreen) { @Override public void onBackPressed() { cerrar.run(); } };
        FrameLayout fondo = new FrameLayout(act);
        fondo.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { cerrar.run(); } });
        LinearLayout caja = new LinearLayout(act);
        caja.setOrientation(LinearLayout.VERTICAL); caja.setClickable(true);
        caja.setBackground(forma(CAJA, LINEA, px(26))); caja.setPadding(px(36), px(30), px(36), px(32));

        LinearLayout cab = new LinearLayout(act); cab.setGravity(Gravity.CENTER_VERTICAL);
        ImageView ic = new ImageView(act); ic.setImageDrawable(act.getApplicationInfo().loadIcon(act.getPackageManager()));
        cab.addView(ic, new LinearLayout.LayoutParams(px(64), px(64)));
        LinearLayout n = new LinearLayout(act); n.setOrientation(LinearLayout.VERTICAL); n.setPadding(px(18), 0, 0, 0);
        n.addView(texto(NOMBRE[mia], 24, TXT, true)); n.addView(texto("Tienes la versión " + currentVersion(act), 15, DIM, false));
        cab.addView(n, new LinearLayout.LayoutParams(0, -2, 1));
        TextView x = texto("✕", 24, DIM, false); x.setGravity(Gravity.CENTER); x.setContentDescription("Cerrar");
        x.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { cerrar.run(); } });
        cab.addView(x, new LinearLayout.LayoutParams(px(64), px(64)));
        caja.addView(cab);
        cuerpo = new LinearLayout(act); cuerpo.setOrientation(LinearLayout.VERTICAL);
        caja.addView(cuerpo, new LinearLayout.LayoutParams(-1, -2));
        fondo.addView(caja, new FrameLayout.LayoutParams(px(760), -2, Gravity.CENTER));
        ventana.setContentView(fondo);
        ventana.getWindow().setBackgroundDrawable(new ColorDrawable(0xD9070A0D));
        ventana.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        fondo.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
        ventana.show();
    }

    private boolean lista(String titulo, String detalle, int color) {
        if (act.isFinishing() || ventana == null || !ventana.isShowing()) return false;
        cuerpo.removeAllViews();
        poner(texto(titulo, 28, color, true), 26);
        if (detalle != null) { TextView d = texto(detalle, 17, DIM, false); d.setLineSpacing(0, 1.2f); poner(d, 6); }
        return true;
    }

    private ProgressBar barra(boolean sinFin) {
        ProgressBar b = new ProgressBar(act, null, android.R.attr.progressBarStyleHorizontal);
        b.setIndeterminate(sinFin); b.setMax(1000);
        b.setProgressTintList(ColorStateList.valueOf(AZUL)); b.setIndeterminateTintList(ColorStateList.valueOf(AZUL)); b.setProgressBackgroundTintList(ColorStateList.valueOf(0xFF3A464F));
        b.setScaleY(2.4f);
        poner(b, 24);
        return b;
    }

    // ======================= buscar =======================
    public void check() { abrir(); buscar(); }

    private void buscar() {
        ocupado = false;
        if (!lista("Buscando actualizaciones…", "Solo toma un momento", TXT)) return;
        barra(true);
        new Thread(new Runnable() { public void run() {
            try {
                String t, n = ""; final String[] u = new String[2]; final long[] q = new long[2];
                try {
                    JSONObject rel = new JSONObject(new String(get(API), "UTF-8"));
                    t = rel.getString("tag_name"); n = rel.optString("body", "");
                    JSONArray as = rel.getJSONArray("assets");
                    for (int i = 0; i < as.length(); i++) {   // la app ayudante de volumen no cuenta
                        JSONObject a = as.getJSONObject(i);
                        String f = a.getString("name");
                        int k = !f.endsWith(".apk") ? -1 : f.startsWith("OrbitaLite") ? 0 : f.startsWith("OrbitaLauncher") ? 1 : -1;
                        if (k >= 0) { u[k] = a.getString("browser_download_url"); q[k] = a.optLong("size"); }
                    }
                } catch (Exception e) {
                    // La API de GitHub solo admite 60 consultas por hora por conexión, y en internet móvil muchos comparten la misma: la página web no tiene ese límite
                    t = ultimaPorWeb();
                    for (int k = 0; k < 2; k++) { String x = WEB + "/download/" + t + "/" + (k == 0 ? "OrbitaLite-" : "OrbitaLauncher-") + t + ".apk"; q[k] = pesoDe(x); if (q[k] >= 0) u[k] = x; }
                }
                final String ft = t, fn = n;
                ui.post(new Runnable() { public void run() { tag = ft; notas = fn; for (int k = 0; k < 2; k++) { url[k] = u[k]; peso[k] = q[k]; } resultado(); } });
            } catch (Exception e) { fallo("No hay conexión", "La radio no pudo entrar a internet. Conéctala a un WiFi o comparte internet desde el teléfono, y vuelve a intentar.", buscar); }
        } }).start();
    }

    /** Compara número por número: «1.3.100» es mayor que «1.3.99». */
    private static int comparar(String a, String b) {
        String[] x = a.replaceAll("[^0-9.].*$", "").split("\\."), y = b.replaceAll("[^0-9.].*$", "").split("\\.");
        for (int i = 0; i < Math.max(x.length, y.length); i++) {
            int p = i < x.length && !x[i].isEmpty() ? Integer.parseInt(x[i]) : 0, q = i < y.length && !y[i].isEmpty() ? Integer.parseInt(y[i]) : 0;
            if (p != q) return p < q ? -1 : 1;
        }
        return 0;
    }

    private static String mb(long b) { return b <= 0 ? "" : String.format(new Locale("es"), b < 10000000 ? "%.1f MB" : "%.0f MB", b / 1e6); }

    /** Solo lo que se agregó o cambió, en frases: lo demás del Release es para programadores. */
    private List<String> novedades() {
        List<String> r = new ArrayList<String>();
        boolean dentro = false;
        for (String l : notas.split("\n")) {
            l = l.trim();
            if (l.startsWith("#")) { if (dentro) break; dentro = l.contains("Novedades"); continue; }
            if (!dentro || !l.startsWith("- ")) continue;
            l = l.substring(2).replace("[skip ci]", "").trim();
            if (l.startsWith("Notas:") || l.startsWith("Merge")) continue;
            l = l.replaceFirst("^Órbita Lite( QA)?: ", "");
            if (!l.isEmpty()) r.add(Character.toUpperCase(l.charAt(0)) + l.substring(1));
        }
        return r;
    }

    private void resultado() {
        final String num = tag.startsWith("v") ? tag.substring(1) : tag, mio = currentVersion(act);
        boolean nueva = comparar(mio, num) < 0;
        if (nueva && url[mia] == null) { fallo("La versión " + num + " se está preparando", "Ya está anunciada, pero el archivo todavía no aparece. Intenta en unos minutos.", buscar); return; }
        if (!lista(nueva ? "Versión " + num + " disponible" : "Estás al día", nueva ? "Descarga de " + mb(peso[mia]) + ". Se instala encima y no se pierde nada." : "No hay nada más nuevo que tu versión. La última publicada es la " + num + ".", nueva ? TXT : VERDE)) return;
        List<String> l = novedades();
        if (nueva && !l.isEmpty()) {
            LinearLayout h = new LinearLayout(act); h.setOrientation(LinearLayout.VERTICAL); h.setPadding(px(22), px(8), px(22), px(16));
            for (String x : l) { TextView t = texto("•  " + x, 16, 0xFFD3DBE0, false); t.setLineSpacing(0, 1.15f); t.setPadding(0, px(9), 0, 0); h.addView(t); }
            ScrollView sc = new ScrollView(act); sc.setBackground(forma(0xFF10151A, LINEA, px(16))); sc.addView(h);
            poner(texto("Qué trae", 15, DIM, true), 20);
            poner(sc, 8);
            if (l.size() > 4) sc.getLayoutParams().height = px(250);
        }
        if (nueva) botones("Actualizar ahora", new Runnable() { public void run() { descargar(mia); } }, "Ahora no", cerrar);
        else botones("Listo", cerrar, "Buscar de nuevo", buscar);
        final int otra = 1 - mia;
        if (url[otra] != null && comparar(mio, num) <= 0) {
            TextView t = texto("Cambiar a " + NOMBRE[otra] + " · " + (otra == 0 ? "abre más rápido, sin ajustes" : "todos los temas y ajustes") + " · " + mb(peso[otra]), 15, DIM, false);
            t.setGravity(Gravity.CENTER); t.setPadding(0, px(14), 0, px(4));
            t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { confirmar(otra); } });
            poner(t, 8);
        }
    }

    private void confirmar(final int cual) {
        if (!lista("¿Cambiar a " + NOMBRE[cual] + "?", "Reemplaza a " + NOMBRE[mia] + ". Puedes volver cuando quieras desde esta misma pantalla.", TXT)) return;
        botones("Cambiar", new Runnable() { public void run() { descargar(cual); } }, "Volver", new Runnable() { public void run() { resultado(); } });
    }

    // ======================= descargar e instalar =======================
    private void descargar(final int cual) {
        // Android 8+: hace falta el permiso para instalar apps (se pide una sola vez)
        if (Build.VERSION.SDK_INT >= 26 && !act.getPackageManager().canRequestPackageInstalls() && act.checkSelfPermission("android.permission.INSTALL_PACKAGES") != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            if (!lista("Falta un permiso", "Se abrirá una pantalla de Android: activa «Permitir de esta fuente», vuelve atrás y toca Continuar. Solo se hace una vez.", TXT)) return;
            botones("Continuar", new Runnable() { public void run() { descargar(cual); } }, "Abrir el permiso", new Runnable() { public void run() {
                act.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + act.getPackageName())));
            } });
            return;
        }
        if (!lista("Descargando…", "No apagues la radio", TXT)) return;
        ocupado = true;
        final ProgressBar b = barra(false);
        final TextView cuanto = texto("0 %", 17, TXT, true); poner(cuanto, 14);
        final Runnable otraVez = new Runnable() { public void run() { descargar(cual); } };
        new Thread(new Runnable() { public void run() {
            PackageInstaller.Session ses = null;
            try {
                HttpURLConnection c = open(url[cual]);
                final long total = c.getContentLength();
                PackageInstaller pi = act.getPackageManager().getPackageInstaller();
                PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                sp.setAppPackageName(act.getPackageName());
                ses = pi.openSession(pi.createSession(sp));
                InputStream in = c.getInputStream();
                OutputStream out = ses.openWrite("launcher.apk", 0, total);
                byte[] buf = new byte[64 * 1024];
                long hecho = 0; int n, antes = -1;
                while ((n = in.read(buf)) > 0) {
                    out.write(buf, 0, n); hecho += n;
                    final int mil = total > 0 ? (int) (hecho * 1000 / total) : 0; final long h = hecho;
                    if (mil / 5 != antes) { antes = mil / 5; ui.post(new Runnable() { public void run() { b.setProgress(mil); cuanto.setText(mil / 10 + " %   ·   " + mb(h) + (total > 0 ? " de " + mb(total) : "")); } }); }
                }
                ses.fsync(out); out.close(); in.close();
                if (total > 0 && hecho != total) throw new java.io.IOException("descarga incompleta");
                ui.post(new Runnable() { public void run() { if (lista("Instalando…", "Si Android pregunta, toca «Instalar». Órbita se abre sola al terminar.", TXT)) barra(true); } });
                escuchar(otraVez);
                ses.commit(PendingIntent.getBroadcast(act, 0, new Intent(ACTION_STATUS).setPackage(act.getPackageName()), PendingIntent.FLAG_UPDATE_CURRENT).getIntentSender());
                ses.close();
            } catch (Exception e) {
                if (ses != null) ses.abandon();
                fallo("Se cortó la descarga", "Revisa la conexión a internet y vuelve a intentar. Tu versión actual sigue igual.", otraVez);
            }
        } }).start();
    }

    private void escuchar(final Runnable otraVez) {
        act.getApplicationContext().registerReceiver(new BroadcastReceiver() {
            public void onReceive(Context c, Intent i) {
                int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
                if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                    // Android muestra su pantalla de confirmación; al aceptar, el launcher se reinicia ya actualizado
                    Intent k = (Intent) i.getParcelableExtra(Intent.EXTRA_INTENT);
                    if (k != null) act.startActivity(k.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                    return;
                }
                try { c.unregisterReceiver(this); } catch (Exception e) { }
                if (st == PackageInstaller.STATUS_SUCCESS) { ocupado = false; cerrar.run(); }
                else if (st == PackageInstaller.STATUS_FAILURE_ABORTED) fallo("No se instaló", "Se canceló la instalación. Tu versión actual sigue igual.", otraVez);
                else fallo("Android no la instaló", String.valueOf(i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE)), otraVez);
            }
        }, new IntentFilter(ACTION_STATUS));
    }

    private void fallo(final String titulo, final String detalle, final Runnable otraVez) {
        ui.post(new Runnable() { public void run() {
            ocupado = false;
            if (lista(titulo, detalle, TXT)) botones("Reintentar", otraVez, "Cerrar", cerrar);
        } });
    }

    // ======================= la red =======================
    /** La página "último Release" redirige a .../tag/vX: de ahí sale el número. */
    private static String ultimaPorWeb() throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(WEB + "/latest").openConnection();
        c.setInstanceFollowRedirects(false);
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        String l = c.getHeaderField("Location");
        c.disconnect();
        if (l == null || !l.contains("/tag/")) throw new Exception("GitHub no respondió (HTTP " + c.getResponseCode() + ")");
        return l.substring(l.lastIndexOf('/') + 1);
    }

    /** Tamaño del archivo; -1 si no existe en ese Release. */
    private static long pesoDe(String url) {
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            c.setRequestMethod("HEAD");
            c.setConnectTimeout(15000);
            c.setReadTimeout(30000);
            long n = c.getResponseCode() == 200 ? Math.max(0, c.getContentLength()) : -1;
            c.disconnect();
            return n;
        } catch (Exception e) { return -1; }
    }

    private static HttpURLConnection open(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setRequestProperty("User-Agent", "Orbita-Launcher");
        c.setRequestProperty("Accept", "application/vnd.github+json");
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setInstanceFollowRedirects(true);
        if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
        return c;
    }

    private static byte[] get(String url) throws Exception {
        InputStream in = open(url).getInputStream();
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        byte[] b = new byte[8192];
        int n;
        while ((n = in.read(b)) > 0) bo.write(b, 0, n);
        in.close();
        return bo.toByteArray();
    }
}
