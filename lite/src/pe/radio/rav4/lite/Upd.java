package pe.radio.rav4.lite;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Busca el último Release en GitHub y deja elegir entre Órbita Lite y Órbita Completa para instalarla encima. */
public final class Upd {

    private static final String API = "https://api.github.com/repos/SebastianEPH/rav4-launcher/releases/latest";
    private static final String WEB = "https://github.com/SebastianEPH/rav4-launcher/releases";
    private static final String ACTION_STATUS = "pe.radio.rav4.lite.INSTALL_STATUS";

    private final Activity act;
    private final int style;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private AlertDialog progress;

    public Upd(Activity act, int style) {
        this.act = act;
        this.style = style;
    }

    public static String currentVersion(Context c) {
        try { return c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName; }
        catch (Exception e) { return "?"; }
    }

    public void check() {
        progress = new AlertDialog.Builder(act, style).setTitle("Buscar actualización")
                .setMessage("Consultando GitHub…").setCancelable(false).show();
        new Thread(new Runnable() {
            public void run() {
                try {
                    String tag, notes = "", lite = null, completa = null;
                    long pesoLite = 0, pesoCompleta = 0;
                    try {
                        JSONObject rel = new JSONObject(new String(get(API), "UTF-8"));
                        tag = rel.getString("tag_name");
                        notes = rel.optString("body", "");
                        JSONArray assets = rel.getJSONArray("assets");
                        for (int i = 0; i < assets.length(); i++) {   // la app ayudante de volumen no cuenta
                            JSONObject a = assets.getJSONObject(i);
                            String n = a.getString("name");
                            if (!n.endsWith(".apk")) continue;
                            if (n.startsWith("OrbitaLite")) { lite = a.getString("browser_download_url"); pesoLite = a.optLong("size"); }
                            else if (n.startsWith("OrbitaLauncher")) { completa = a.getString("browser_download_url"); pesoCompleta = a.optLong("size"); }
                        }
                    } catch (Exception e) {
                        // La API de GitHub solo admite 60 consultas por hora por conexión, y en internet móvil muchos comparten la misma: la página web no tiene ese límite
                        tag = ultimaPorWeb();
                        String base = WEB + "/download/" + tag + "/";
                        pesoLite = pesoDe(base + "OrbitaLite-" + tag + ".apk"); pesoCompleta = pesoDe(base + "OrbitaLauncher-" + tag + ".apk");
                        if (pesoLite >= 0) lite = base + "OrbitaLite-" + tag + ".apk";
                        if (pesoCompleta >= 0) completa = base + "OrbitaLauncher-" + tag + ".apk";
                    }
                    final String fTag = tag, fNotes = notes;
                    final String[] urls = {lite, completa};
                    final long[] pesos = {pesoLite, pesoCompleta};
                    ui.post(new Runnable() { public void run() { onRelease(fTag, fNotes, urls, pesos); } });
                } catch (final Exception e) {
                    fail("No se pudo consultar GitHub. Revisa que la radio tenga internet (WiFi).\n\n" + e.getMessage());
                }
            }
        }).start();
    }

    /** Las dos versiones son la misma app para Android: se puede elegir cualquiera y se instala encima, aunque el número sea el mismo. */
    private static final boolean SOY_LITE = true;

    private static String peso(long b) { return b <= 0 ? "" : b < 1000000 ? Math.max(1, b / 1000) + " KB" : Math.round(b / 1e6) + " MB"; }

    private void onRelease(final String tag, final String notes, final String[] urls, final long[] pesos) {
        progress.dismiss();
        if (act.isFinishing()) return;
        if (urls[0] == null && urls[1] == null) { fail("La versión " + tag + " todavía no tiene APK publicado. Intenta en unos minutos."); return; }
        final String mine = "v" + currentVersion(act);
        final boolean alDia = tag.equals(mine);
        final int mia = SOY_LITE ? 0 : 1;
        String[] nombres = {"Órbita Lite", "Órbita Completa"}, que = {"abre más rápido, sin ajustes", "todos los temas y ajustes"};
        CharSequence[] filas = new CharSequence[2];
        for (int i = 0; i < 2; i++) filas[i] = nombres[i] + (i == mia ? "  (la que tienes)" : "") + "\n" + (urls[i] == null ? "no está en esta versión" : que[i] + " · " + peso(pesos[i]));
        final int[] elegida = {mia};
        AlertDialog d = new AlertDialog.Builder(act, style).setTitle(alDia ? "Estás al día (" + mine + "). ¿Qué versión quieres usar?" : "Nueva versión " + tag + " (tienes " + mine + ")")
                .setSingleChoiceItems(filas, mia, new DialogInterface.OnClickListener() { public void onClick(DialogInterface x, int i) { elegida[0] = i; } })
                .setNegativeButton("Ahora no", null)
                .setNeutralButton("Ver novedades", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface x, int w) {
                        new AlertDialog.Builder(act, style).setTitle("Novedades de " + tag).setMessage(notes.isEmpty() ? "No se pudieron cargar las novedades. Están en la página del proyecto en GitHub." : notes)
                                .setPositiveButton("Volver", new DialogInterface.OnClickListener() { public void onClick(DialogInterface y, int k) { onRelease(tag, notes, urls, pesos); } }).show();
                    }
                })
                .setPositiveButton("Descargar e instalar", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface x, int w) {
                        int i = elegida[0];
                        if (urls[i] == null) fail("Esa versión no está publicada en " + tag + ".");
                        else if (alDia && i == mia) android.widget.Toast.makeText(act, "Ya tienes esa versión", android.widget.Toast.LENGTH_LONG).show();
                        else download(urls[i]);
                    }
                }).create();
        d.show();
    }

    private void download(final String apkUrl) {
        // Android 8+: el launcher necesita permiso para "instalar apps desconocidas" (se pide una sola vez).
        if (Build.VERSION.SDK_INT >= 26 && !act.getPackageManager().canRequestPackageInstalls()
                && act.checkSelfPermission("android.permission.INSTALL_PACKAGES") != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            new AlertDialog.Builder(act, style).setTitle("Falta un permiso")
                    .setMessage("Para actualizarse solo, el launcher necesita permiso para instalar apps.\n\n"
                            + "Activa \"Permitir de esta fuente\" en la pantalla que se abrirá, vuelve atrás "
                            + "y pulsa otra vez \"Buscar actualización\".")
                    .setPositiveButton("Abrir permiso", new DialogInterface.OnClickListener() {
                        public void onClick(DialogInterface d, int w) {
                            act.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                    Uri.parse("package:" + act.getPackageName())));
                        }
                    }).setNegativeButton("Cancelar", null).show();
            return;
        }
        progress = new AlertDialog.Builder(act, style).setTitle("Descargando actualización")
                .setMessage("0 %").setCancelable(false).show();
        new Thread(new Runnable() {
            public void run() {
                PackageInstaller.Session session = null;
                try {
                    HttpURLConnection c = open(apkUrl);
                    long total = c.getContentLength();
                    PackageInstaller pi = act.getPackageManager().getPackageInstaller();
                    PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                    sp.setAppPackageName(act.getPackageName());
                    session = pi.openSession(pi.createSession(sp));
                    InputStream in = c.getInputStream();
                    OutputStream out = session.openWrite("launcher.apk", 0, total);
                    byte[] buf = new byte[64 * 1024];
                    long done = 0;
                    int n, lastPct = -1;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        done += n;
                        final int pct = total > 0 ? (int) (done * 100 / total) : -1;
                        if (pct != lastPct) {
                            lastPct = pct;
                            ui.post(new Runnable() { public void run() { progress.setMessage(pct >= 0 ? pct + " %" : "Descargando…"); } });
                        }
                    }
                    session.fsync(out);
                    out.close();
                    in.close();
                    ui.post(new Runnable() { public void run() { progress.setMessage("Instalando…"); } });
                    listenForResult();
                    Intent status = new Intent(ACTION_STATUS).setPackage(act.getPackageName());
                    session.commit(PendingIntent.getBroadcast(act, 0, status, PendingIntent.FLAG_UPDATE_CURRENT).getIntentSender());
                    session.close();
                } catch (Exception e) {
                    if (session != null) session.abandon();
                    fail("Falló la descarga: " + e.getMessage());
                }
            }
        }).start();
    }

    private void listenForResult() {
        act.getApplicationContext().registerReceiver(new BroadcastReceiver() {
            public void onReceive(Context c, Intent i) {
                int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
                if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                    // Android muestra su pantalla de confirmación; al aceptar, el launcher se reinicia ya actualizado.
                    Intent confirm = (Intent) i.getParcelableExtra(Intent.EXTRA_INTENT);
                    if (confirm != null) act.startActivity(confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                    return;
                }
                try { c.unregisterReceiver(this); } catch (Exception e) { }
                if (st != PackageInstaller.STATUS_SUCCESS)
                    fail("Android no instaló la actualización: " + i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE));
                else if (progress != null) progress.dismiss();
            }
        }, new IntentFilter(ACTION_STATUS));
    }

    private void fail(final String msg) {
        ui.post(new Runnable() {
            public void run() {
                if (progress != null) progress.dismiss();
                if (act.isFinishing()) return;
                new AlertDialog.Builder(act, style).setTitle("Actualización").setMessage(msg).setPositiveButton("OK", null).show();
            }
        });
    }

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
        c.setRequestProperty("User-Agent", "Orbita-Lite");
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
