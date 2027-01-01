package pe.radio.rav4.lite;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.opengl.EGL14;
import android.opengl.GLES30;
import android.opengl.GLSurfaceView;
import android.opengl.GLUtils;
import android.opengl.Matrix;
import android.os.SystemClock;
import android.util.Log;
import android.view.MotionEvent;

import pe.radio.orbita360.Escena;

import java.io.InputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.util.HashMap;
import java.util.Map;

import javax.microedition.khronos.egl.EGL10;
import javax.microedition.khronos.egl.EGLConfig;
import javax.microedition.khronos.egl.EGLDisplay;
import javax.microedition.khronos.opengles.GL10;

/**
 * El carro en 3D dibujado directo con OpenGL ES 3, sin WebView ni librerías. El modelo, sus sombras y sus reflejos vienen ya
 * calculados en assets/carro.bin (se genera con `npm run nativo` en ../auto3d). Mismas vistas y movimientos que la versión web.
 * Solo dibuja cuando algo cambia; quieto no gasta.
 */
final class Carro3D extends GLSurfaceView implements GLSurfaceView.Renderer {
    private static final String[] PUERTAS = {"puerta_di", "puerta_dd", "puerta_ti", "puerta_td", "maletera"};
    // luces, en el mismo orden que exportar.ts
    private static final int BAJA = 0, ALTA = 1, DIA = 2, POSICION = 3, NIEBLA = 4, GIRO_I = 5, GIRO_D = 6, COLA = 7, FRENO = 8, REVERSA = 9, TERCERA = 10, AUX = 11, AUX_BORDE = 12, BARRA = 13, AUX_FONDO = 14, LUCES = 15;

    private final Context ctx;
    // ---- lo que dice el carro (lo escribe la pantalla, lo lee el hilo que dibuja) ----
    private final float[] metaPuerta = new float[5], abre = new float[5], quiere = new float[LUCES], brillo = new float[LUCES];
    private volatile boolean giroI, giroD, apagado;
    private volatile float kmh, metaGuia;
    private float late, barrido;   // pulso de la puerta abierta y altura de la franja de luz que la recorre
    private boolean soloPulso;
    private float guia, giroRueda, pista, movil = 0.16f, tenue = 1;
    // ---- cámara ----
    private float az = 40, el = 13, dist = 10.3f, campo = 26;
    private float az0, el0, dist0, campo0, az1, el1, dist1, campo1, viaje = 1;
    private boolean tocando;
    private float tx, ty, pinza;
    // ---- dibujo ----
    private volatile Datos datos;
    private boolean subido;
    private int prog, progPiso, progDestello, progFondo, progPlaca, texPlaca, vbo, ibo, texSombra, texCubo, vboPlano, vao, vaoPlano;
    private final Map<String, Integer> uni = new HashMap<String, Integer>();
    private int ancho = 1, alto = 1, fbo;
    private final int[] tintas = new int[2];
    private boolean conSuavizado = true;
    private long antes;
    private final float[] P = new float[16], V = new float[16], PV = new float[16], M = new float[16], MVP = new float[16], T1 = new float[16], T2 = new float[16], ojo = new float[3];
    private final float[] emis = new float[64 * 3];
    // ---- medición, para el registro ----
    volatile int fps; volatile long msCarga = -1, msPrimero = -1; volatile String gpu = "", error = "";
    private int cuadros, triangulos; private long cuadrosT;
    private volatile int dibujados;
    private final long nacio = SystemClock.elapsedRealtime();

    /** `grupos`: nodo, capa (1 = transparente), cuántos índices y desde qué ángulos se ve (96 bits); `ruedas`: lo mismo para cada rueda. */
    private static final class Datos { int verts, mats, niveles, sw, sh, grupos; int[] g, ruedas = new int[12];
        /** Del modelo: bisagras de puertas y maletera (x, y, z, eje, grados), ejes de las ruedas, radio y brazo de la repuesto (x, z, grados). */
        final float[][] bisagra = new float[5][5], eje = new float[4][3]; float[][] destellos, placas; final float[] brazo = new float[3]; float radio; float[] m; ByteBuffer sombra, cubo, v, i; }

    private final boolean flotante;

    Carro3D(Context c) { this(c, false); }

    /** `flotante`: sin fondo ni pista, para ponerlo encima de otra app. */
    Carro3D(Context c, boolean flotante) {
        super(c);
        this.flotante = flotante;
        ctx = c.getApplicationContext();
        setEGLContextClientVersion(3);
        setEGLConfigChooser(new Suave(flotante));
        if (flotante) { setZOrderOnTop(true); getHolder().setFormat(android.graphics.PixelFormat.TRANSLUCENT); }
        setPreserveEGLContextOnPause(true);
        setRenderer(this);
        setRenderMode(RENDERMODE_WHEN_DIRTY);
        try { nitidez = ctx.getSharedPreferences("carro3d", Context.MODE_PRIVATE).getFloat("nitidez3", 1f); } catch (Exception e) { }   // al encender, Android aún no da los datos guardados
        new Thread("carro3d") { public void run() { cargar(); } }.start();   // el fondo y los datos ya se ven mientras tanto
    }

    /** Bordes suaves (4 muestras) si la GPU puede. */
    private static final class Suave implements EGLConfigChooser {
        private final int alfa;
        Suave(boolean transparente) { alfa = transparente ? 8 : 0; }
        public EGLConfig chooseConfig(EGL10 egl, EGLDisplay d) {
            for (int s : new int[]{4, 0}) {
                int[] n = new int[1];
                EGLConfig[] c = new EGLConfig[1];
                int[] a = {EGL10.EGL_RED_SIZE, 8, EGL10.EGL_GREEN_SIZE, 8, EGL10.EGL_BLUE_SIZE, 8, EGL10.EGL_ALPHA_SIZE, alfa, EGL10.EGL_DEPTH_SIZE, 24, EGL10.EGL_RENDERABLE_TYPE, 0x40 /* ES3 */,
                        EGL10.EGL_SAMPLE_BUFFERS, s > 0 ? 1 : 0, EGL10.EGL_SAMPLES, s, EGL10.EGL_NONE};
                if (egl.eglChooseConfig(d, a, c, 1, n) && n[0] > 0) return c[0];
            }
            throw new IllegalArgumentException("sin configuración OpenGL ES 3");
        }
    }

    private void cargar() {
        try {
            InputStream in = ctx.getAssets().open("carro.bin");
            ByteBuffer cab = leer(in, 20 * 4);
            if (cab.getInt() != 0x4f524235) throw new IllegalStateException("carro.bin no corresponde");
            Datos d = new Datos();
            d.verts = cab.getInt(); int idx = cab.getInt(); d.mats = cab.getInt(); d.niveles = cab.getInt(); d.sw = cab.getInt(); d.sh = cab.getInt();
            d.grupos = cab.getInt();
            for (int i = 0; i < 12; i++) d.ruedas[i] = cab.getInt();
            d.g = new int[d.grupos * 6];
            leer(in, d.g.length * 4).asIntBuffer().get(d.g);
            java.nio.FloatBuffer mv = leer(in, 42 * 4).asFloatBuffer();
            for (float[] x : d.bisagra) mv.get(x);
            for (float[] x : d.eje) mv.get(x);
            d.radio = mv.get();
            mv.get(d.brazo);
            d.destellos = new float[(int) mv.get()][9];
            mv = leer(in, d.destellos.length * 9 * 4).asFloatBuffer();
            for (float[] x : d.destellos) mv.get(x);
            d.placas = new float[(int) leer(in, 4).getFloat()][10];
            mv = leer(in, d.placas.length * 40).asFloatBuffer();
            for (float[] x : d.placas) mv.get(x);
            d.m = new float[d.mats * 12];
            leer(in, d.m.length * 4).asFloatBuffer().get(d.m);
            d.sombra = leer(in, d.sw * d.sh * 2);
            int n = 0;
            for (int l = 0; l < d.niveles; l++) n += 6 * (128 >> l) * (128 >> l) * 4;
            d.cubo = leer(in, n);
            d.v = leer(in, d.verts * 16);
            d.i = leer(in, idx * 4);
            in.close();
            datos = d;
            msCarga = SystemClock.elapsedRealtime() - nacio;
            requestRender();
        } catch (Exception e) { error = "No se pudo leer el carro: " + e; Log.e("Carro3D", error); }
    }

    private static ByteBuffer leer(InputStream in, int n) throws java.io.IOException {
        ByteBuffer b = ByteBuffer.allocateDirect(n).order(ByteOrder.nativeOrder());
        byte[] t = new byte[65536];
        while (b.hasRemaining()) { int k = in.read(t, 0, Math.min(t.length, b.remaining())); if (k < 0) throw new java.io.EOFException(); b.put(t, 0, k); }
        b.flip();
        return b;
    }

    // ======================= señales =======================
    private static boolean si(Map<String, Object> v, String k) { return Boolean.TRUE.equals(v.get(k)); }

    /** `v`: señales de Obd; `vivo`: si están llegando; `vel`: km/h del carro. */
    void actualizar(Map<String, Object> v, boolean vivo, float vel, boolean reposo) {
        if (!vivo) v = new HashMap<String, Object>();
        synchronized (this) {
            boolean cambia = false;
            for (int i = 0; i < 5; i++) { float m = si(v, PUERTAS[i]) ? 1 : 0; cambia |= m != metaPuerta[i]; metaPuerta[i] = m; }
            boolean em = si(v, "emergencia"), baja = si(v, "luz_baja"), pos = si(v, "luz_posicion"), fr = si(v, "freno"), r = "R".equals(v.get("marcha"));
            boolean gi = em || "Izquierda".equals(v.get("direccional")), gd = em || "Derecha".equals(v.get("direccional"));
            float[] q = new float[LUCES];
            q[BAJA] = baja ? 1 : 0; q[ALTA] = si(v, "luz_alta") ? 1 : 0; q[DIA] = si(v, "luz_dia") ? 1 : 0; q[COLA] = pos || baja ? 1 : 0; q[POSICION] = pos || baja || si(v, "luz_dia") ? 1 : 0;   // la luz de día, si la hay, es el mismo bloque blanco
             q[NIEBLA] = si(v, "luz_niebla") ? 1 : 0;
            q[FRENO] = fr ? 1 : pos || baja ? 0.36f : 0; q[TERCERA] = fr ? 1 : 0; q[REVERSA] = r ? 1 : 0; q[BARRA] = 1;   // la barra, siempre encendida
            q[AUX_BORDE] = faros == SIN_FAROS ? 0 : 1; q[AUX] = q[AUX_FONDO] = faros == FUERTES ? 1 : 0;
            for (int i = 0; i < LUCES; i++) if (i != GIRO_I && i != GIRO_D && q[i] != quiere[i]) { quiere[i] = q[i]; cambia = true; }
            float k = reposo ? 0 : r ? -vel : vel;
            Object w = v.get("volante");
            float g = w instanceof Number ? Math.max(-34, Math.min(34, ((Number) w).floatValue() / 14.8f)) : 0;
            cambia |= gi != giroI || gd != giroD || (k == 0) != (kmh == 0) || Math.abs(g - metaGuia) > 0.1f || reposo != apagado;
            giroI = gi; giroD = gd; kmh = k; metaGuia = g; apagado = reposo;
            if (!fuera && !tocando) seguir(v, vel);
            if (!Config.placa.equals(placaVista)) { placaVista = Config.placa; cambia = true; }
            if (cambia) requestRender();
        }
    }

    /** Los tres faros redondos. El carro no avisa cómo van: se dibujan con el contorno, que es como los lleva el dueño. Cuando haya un aparato que lo diga (piensa poner un Arduino), basta con llamar a {@link #ponerFaros}. */
    static final int SIN_FAROS = 0, CONTORNO = 1, FUERTES = 2;
    private static volatile int faros = CONTORNO;
    static void ponerFaros(int modo) { faros = modo; }   // se ve en la próxima lectura del carro

    /** Cierra las puertas sin mover la cámara, para que se vea cómo se cierran. */
    void cerrar() { synchronized (this) { java.util.Arrays.fill(metaPuerta, 0); } requestRender(); }

    /** Pone la cámara en su sitio de una vez, sin el viaje. */
    void saltar() { synchronized (this) { viaje = 1; az = az1; el = el1; dist = dist1; campo = campo1; } requestRender(); }

    /** Desde dónde se mira: lo decide {@link Enfoque}. */
    private final Enfoque enfoque = new Enfoque();
    private boolean movido;   // la persona lo giró con el dedo
    /** Vueltas en P: espera de frente, arranca suave y da una vuelta por minuto, un poco más alto (pedido del dueño: despacio). */
    private static final float ESPERA = 3, GRADOS = 6, ALTO = 22, LEJOS = 8.6f * 1.3f;
    private float parado, impulso;
    private boolean vuelta(float dt) {
        if (!enfoque.gira || movido || tocando || viaje < 1 || fuera || flotante || modo != LAUNCHER) { parado = impulso = 0; return false; }
        parado += dt;
        if (parado < ESPERA) return true;
        impulso = Math.min(1, impulso + dt / 2);
        float q = 1 - (float) Math.exp(-dt * 0.5f * impulso);
        az = az1 = (az + GRADOS * impulso * dt) % 360; el = el1 = el + (ALTO - el) * q; dist = dist1 = dist + (LEJOS - dist) * q;
        return true;
    }
    String porque() { return enfoque.porque; }
    private void seguir(Map<String, Object> v, float vel) {
        Enfoque.Datos d = new Enfoque.Datos();
        Object m = v.get("marcha"), w = v.get("volante");
        d.marcha = m == null || "–".equals(m) ? "" : m.toString();
        d.velocidad = vel; d.freno = si(v, "freno");
        d.ruedas = w instanceof Number ? ((Number) w).floatValue() / 14.8f : 0;
        d.izquierda = "Izquierda".equals(v.get("direccional")); d.derecha = "Derecha".equals(v.get("direccional"));
        if (si(v, "emergencia")) d.izquierda = d.derecha = true;
        d.puertaDi = si(v, "puerta_di"); d.puertaDd = si(v, "puerta_dd"); d.puertaTi = si(v, "puerta_ti"); d.puertaTd = si(v, "puerta_td"); d.maletera = si(v, "maletera");
        // La entrada se ve completa: al subir hay una puerta abierta o el freno pisado, y eso la cortaba al primer segundo. Solo la cortan la reversa y el carro andando; lo demás se atiende al terminar
        if (entrando && !d.marcha.equals("R") && vel < 3) return;
        int antes = enfoque.situacion;
        if (enfoque.mirar(d, movido)) { movido = false; ir(enfoque.lugar, enfoque.corrido); if (enfoque.situacion == Enfoque.PARADO) dura = 2.4f; else if (enfoque.situacion == antes && antes != Enfoque.PUERTA) dura = 1.5f; }   // al estacionar y al doblar gira con calma; a una puerta va directo
    }

    /** Hacia dónde va corrido el carro en la pantalla (0 = al centro, 1 = pegado a la izquierda) y hacia abajo; cuánto dura el viaje. */
    private float lado = 0.055f, lado0 = 0.055f, lado1 = 0.055f, bajo = 0.005f, bajo0 = 0.005f, bajo1 = 0.005f, dura = 0.9f;
    /** Cuánto se ve el fondo con la pista: se apaga al llegar a la cámara 360. */
    private float fondo = 1, fondo0 = 1, fondo1 = 1;

    // ======================= cámara 360: se dibuja aquí mismo, alrededor de este mismo carro =======================
    private static final int LAUNCHER = 0, YENDO = 1, CAMARA = 2, SALIENDO = 3;
    private volatile int modo = LAUNCHER;
    private boolean fuera, seguia;
    private float aparece;   // las cámaras, de 0 a 1
    private Escena escena;
    private boolean escenaNueva;
    private Runnable alVerse;
    private final float[] pv360 = new float[16], ojo360 = new float[3];

    Escena escena360() {
        if (escena != null) return escena;
        final Escena e = new Escena(new Escena.Lienzo() {
            public void pedir() { if (modo != LAUNCHER) requestRender(); }
            public void encolar(Runnable r) { queueEvent(r); }
        }, new Escena.Coche() {
            public void nuevoContexto() { }
            public boolean mover(boolean[] p, boolean i, boolean d, boolean em, boolean r, float kmh, float ruedas, float dt, long t) { return false; }   // ya lo mueve el launcher
            public void dibujar(float[] pv, float[] o, int x, int w, int h) { carro360(pv, o, x, w, h); }
        });
        queueEvent(new Runnable() { public void run() { escenaNueva = true; escena = e; } });
        return e;
    }

    // ---- el carro en la cámara 360: se dibuja una vez en una imagen y se reutiliza mientras nada cambie ----
    private final float[] llave = new float[64], llaveAntes = new float[64], llaveHecha = new float[64], pvCopia = new float[16], ojoCopia = new float[3];
    private int texCopia, fboCopia, fboSuave, copiaW, copiaH, progCopia;
    private final int[] rbCopia = new int[2];
    private boolean copiar, hayCopia;

    private void carro360(float[] pv, float[] o, int x, int w, int h) {
        if (datos == null || !subido) return;
        if (enSitio && aparece < 1 && escena.sitioAhora() != null) velo(pv);
        int n = 0;
        for (float q : pv) llave[n++] = q;
        for (float q : abre) llave[n++] = q;
        for (float q : brillo) llave[n++] = Math.round(q * 50);
        llave[n++] = guia; llave[n++] = o[1] > 19 ? 0 : giroRueda;   // desde arriba no se nota si las ruedas dan vueltas: no se redibuja el carro por eso
         llave[n++] = tenue; llave[n++] = w; llave[n++] = h; llave[n++] = Config.placa.hashCode();
        if (hayCopia && java.util.Arrays.equals(llave, llaveHecha)) {
            GLES30.glUseProgram(progCopia);
            GLES30.glBindVertexArray(vaoPlano);
            GLES30.glActiveTexture(GLES30.GL_TEXTURE0);
            GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, texCopia);
            GLES30.glUniform1i(u(progCopia, "s"), 0);
            GLES30.glDisable(GLES30.GL_DEPTH_TEST); GLES30.glEnable(GLES30.GL_BLEND);
            GLES30.glBlendFunc(GLES30.GL_ONE, GLES30.GL_ONE_MINUS_SRC_ALPHA);
            GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4);
            GLES30.glBindVertexArray(0);
            return;
        }
        // quieto dos cuadros seguidos: en el próximo se guarda la copia
        if (java.util.Arrays.equals(llave, llaveAntes)) { copiar = true; copiaW = w; copiaH = h; System.arraycopy(pv, 0, pvCopia, 0, 16); System.arraycopy(o, 0, ojoCopia, 0, 3); requestRender(); }
        System.arraycopy(llave, 0, llaveAntes, 0, llave.length);
        carroEntero(pv, o);
    }

    private void hacerCopia() {
        copiar = false;
        if (progCopia == 0) progCopia = programa("#version 300 es\nlayout(location=0) in vec2 a;out vec2 q;void main(){q=a*.5+.5;gl_Position=vec4(a,0.,1.);}", "#version 300 es\nprecision mediump float;in vec2 q;uniform sampler2D s;out vec4 f;void main(){f=texture(s,q);}");
        int[] n = new int[2];
        if (texCopia != 0) { GLES30.glDeleteTextures(1, new int[]{texCopia}, 0); GLES30.glDeleteFramebuffers(2, new int[]{fboCopia, fboSuave}, 0); GLES30.glDeleteRenderbuffers(2, rbCopia, 0); }
        GLES30.glGenTextures(1, n, 0); texCopia = n[0];
        GLES30.glActiveTexture(GLES30.GL_TEXTURE0);
        GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, texCopia);
        GLES30.glTexImage2D(GLES30.GL_TEXTURE_2D, 0, GLES30.GL_RGBA8, copiaW, copiaH, 0, GLES30.GL_RGBA, GLES30.GL_UNSIGNED_BYTE, null);
        param(GLES30.GL_TEXTURE_2D, GLES30.GL_LINEAR);
        GLES30.glGenFramebuffers(2, n, 0); fboCopia = n[0]; fboSuave = n[1];
        GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, fboCopia);
        GLES30.glFramebufferTexture2D(GLES30.GL_FRAMEBUFFER, GLES30.GL_COLOR_ATTACHMENT0, GLES30.GL_TEXTURE_2D, texCopia, 0);
        GLES30.glGenRenderbuffers(2, rbCopia, 0);
        GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, fboSuave);
        for (int i = 0; i < 2; i++) {
            GLES30.glBindRenderbuffer(GLES30.GL_RENDERBUFFER, rbCopia[i]);
            GLES30.glRenderbufferStorageMultisample(GLES30.GL_RENDERBUFFER, 4, i == 0 ? GLES30.GL_RGBA8 : GLES30.GL_DEPTH_COMPONENT24, copiaW, copiaH);
            GLES30.glFramebufferRenderbuffer(GLES30.GL_FRAMEBUFFER, i == 0 ? GLES30.GL_COLOR_ATTACHMENT0 : GLES30.GL_DEPTH_ATTACHMENT, GLES30.GL_RENDERBUFFER, rbCopia[i]);
        }
        if (GLES30.glCheckFramebufferStatus(GLES30.GL_FRAMEBUFFER) == GLES30.GL_FRAMEBUFFER_COMPLETE) {
            GLES30.glDisable(GLES30.GL_SCISSOR_TEST);
            GLES30.glViewport(0, 0, copiaW, copiaH);
            GLES30.glDepthMask(true);
            GLES30.glClearColor(0, 0, 0, 0);
            GLES30.glClear(GLES30.GL_COLOR_BUFFER_BIT | GLES30.GL_DEPTH_BUFFER_BIT);
            carroEntero(pvCopia, ojoCopia);
            GLES30.glBindFramebuffer(GLES30.GL_READ_FRAMEBUFFER, fboSuave);
            GLES30.glBindFramebuffer(GLES30.GL_DRAW_FRAMEBUFFER, fboCopia);
            GLES30.glBlitFramebuffer(0, 0, copiaW, copiaH, 0, 0, copiaW, copiaH, GLES30.GL_COLOR_BUFFER_BIT, GLES30.GL_NEAREST);
            System.arraycopy(llaveAntes, 0, llaveHecha, 0, llave.length);
            hayCopia = true;
        }
        GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, 0);
        GLES30.glViewport(0, 0, ancho, alto);
    }

    /** El carro de siempre, mirado desde donde lo pide la cámara 360. */
    private void carroEntero(float[] pv, float[] o) {
        Datos d = datos;
        if (d == null || !subido) return;
        System.arraycopy(PV, 0, pv360, 0, 16); System.arraycopy(ojo, 0, ojo360, 0, 3);
        float az9 = az, el9 = el;
        System.arraycopy(pv, 0, PV, 0, 16); System.arraycopy(o, 0, ojo, 0, 3);
        az = (float) Math.toDegrees(Math.atan2(-o[2], o[0])); el = (float) Math.toDegrees(Math.atan2(o[1] - 0.72f, Math.hypot(o[0], o[2])));
        GLES30.glEnable(GLES30.GL_DEPTH_TEST); GLES30.glDepthFunc(GLES30.GL_LEQUAL); GLES30.glDepthMask(true); GLES30.glDisable(GLES30.GL_BLEND);
        preparar(d);
        capa(d, 0);
        GLES30.glDepthMask(false);
        GLES30.glEnable(GLES30.GL_BLEND);
        GLES30.glBlendFuncSeparate(GLES30.GL_SRC_ALPHA, GLES30.GL_ONE_MINUS_SRC_ALPHA, GLES30.GL_ONE, GLES30.GL_ONE_MINUS_SRC_ALPHA);
        capa(d, 1);
        placas(d);
        GLES30.glDepthMask(true); GLES30.glDisable(GLES30.GL_BLEND); GLES30.glDisable(GLES30.GL_DEPTH_TEST);
        GLES30.glBindVertexArray(0);
        az = az9; el = el9;
        System.arraycopy(pv360, 0, PV, 0, 16); System.arraycopy(ojo360, 0, ojo, 0, 3);
    }

    /** Gira el carro hasta verlo desde arriba, en el tercio de un costado, y ahí aparecen las cámaras. Con 0 segundos va directo. */
    void ir360(float segundos, boolean quieto, Runnable alVerse) {
        synchronized (this) {
            fuera = true; tocando = false; aparece = 0; this.alVerse = alVerse; enSitio = quieto;
            if (quieto) { viaje = 1; fondo = 1; modo = CAMARA; }   // el otro diseño: el carro no se mueve y el fondo se convierte en el lugar
            else {
            ir("arriba"); alCostado(); dura = Math.max(0.01f, segundos);
            modo = YENDO;
            if (segundos == 0) { viaje = 1; az = az1; el = el1; dist = dist1; campo = campo1; lado = lado1; bajo = 0; fondo = 1; modo = CAMARA; }
            }
        }
        requestRender();
    }
    private void alCostado() { el1 = 89.5f; campo1 = 6; dist1 = 4.65f / (float) Math.tan(Math.toRadians(3)); lado1 = escena != null && escena.alaDerecha() ? -1 / 3f : 1 / 3f; bajo1 = 0; }

    private boolean enSitio;
    /** Desde dónde se está viendo el carro ahora mismo, como lo pide {@link Escena}. Lo deja quieto. */
    float[] sitio() { synchronized (this) { viaje = 1; return new float[]{az, el, dist, campo, lado, bajo}; } }
    /** Lo mismo cuando el carro va al costado: las cámaras se ven a través del launcher, y el carro queda encima. */
    private void launcherEncima() {
        if (datos == null || !subido) return;
        camara();
        velo(PV);
        carroEntero(PV, ojo);
    }

    /** Mientras aparece el lugar, el fondo y la pista del launcher se van borrando encima: nunca se pasa por negro. */
    private void velo(float[] pv) {
        System.arraycopy(PV, 0, pv360, 0, 16); System.arraycopy(pv, 0, PV, 0, 16);
        GLES30.glBindVertexArray(vaoPlano);
        // Cada punto se pinta una sola vez, pista o cielo: si el cielo también pasara por debajo de la pista, la pista tendría doble capa y se iría después (el dueño lo notó)
        GLES30.glDepthMask(true); GLES30.glClear(GLES30.GL_DEPTH_BUFFER_BIT);
        GLES30.glEnable(GLES30.GL_DEPTH_TEST); GLES30.glDepthFunc(GLES30.GL_LESS); GLES30.glDisable(GLES30.GL_CULL_FACE); GLES30.glEnable(GLES30.GL_BLEND);
        GLES30.glBlendColor(0, 0, 0, 1 - aparece);
        GLES30.glBlendFunc(GLES30.GL_CONSTANT_ALPHA, GLES30.GL_ONE_MINUS_CONSTANT_ALPHA);
        piso(false);
        GLES30.glEnable(GLES30.GL_BLEND);
        GLES30.glUseProgram(progFondo); colores(progFondo); GLES30.glUniform1f(u(progFondo, "apaga"), fondo); GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4);
        GLES30.glBindVertexArray(0);
        GLES30.glClear(GLES30.GL_DEPTH_BUFFER_BIT); GLES30.glDepthFunc(GLES30.GL_LEQUAL);
        System.arraycopy(pv360, 0, PV, 0, 16);
    }

    /** Las cámaras se apagan y el carro regresa a su sitio. */
    void volver360(boolean animada) {
        synchronized (this) {
            if (!fuera) return;
            if (enSitio && (escena == null || escena.sitioAhora() == null)) {   // pasó a otra cámara: el carro está al costado y de ahí vuelve
                enSitio = false;
                ir("arriba"); alCostado(); viaje = 1; az = az1; el = el1; dist = dist1; campo = campo1; lado = lado1; bajo = 0;
            }
            if (animada) modo = modo == YENDO ? LAUNCHER : SALIENDO;
            if (!animada || modo == LAUNCHER) { modo = LAUNCHER; regresar(); if (!animada) { viaje = 1; az = az1; el = el1; dist = dist1; campo = campo1; lado = lado1; bajo = bajo1; fondo = 1; } }
        }
        requestRender();
    }
    private void regresar() {
        fuera = false; aparece = 0;
        if (enSitio) {
            enSitio = false;
            float[] s = escena == null ? null : escena.sitioAhora();
            if (s != null && Math.abs(kmh) < Enfoque.AVANZA_DESDE) {   // se queda como lo dejó (en la calle no: vuelve a verse de atrás); si lo giró, manda el dedo hasta que cambie la situación
                movido |= Math.abs(s[0] - az) > 1 || Math.abs(s[1] - el) > 1 || Math.abs(s[2] - dist) > 0.1f;
                az = s[0] % 360; el = s[1]; dist = s[2];
                if (movido || enfoque.gira) { az1 = az; el1 = el; dist1 = dist; campo1 = campo; lado1 = lado; bajo1 = bajo; viaje = 1; return; }
            }
        }
        movido = false; ir(enfoque.lugar, enfoque.corrido);
    }

    // ======================= entrada al encender la radio =======================
    private boolean entrando;
    /** Parte de la entrada en que el carro está quieto: 1.4 s encendiendo los faros y 1 s mostrándose. */
    private static final float QUIETO = 0.375f;
    /** Se llama una vez, cuando el carro ya se puede dibujar. */
    Runnable alListo;

    /** A ras del piso y de tres cuartos (la vista que eligió el dueño): encienden los faros, se queda un segundo mostrando el carro y da una vuelta hasta quedar de frente. */
    void entrada() {
        synchronized (this) {
            if (fuera || tocando || modo != LAUNCHER) return;
            movido = false;
            az = -28; el = 2; dist = 10.27f; campo = 26; fondo = 0; lado = 0.055f; bajo = 0.005f;
            ir(enfoque.lugar, enfoque.corrido);
            if (az1 > -90) az1 -= 360;   // una vuelta completa, y termina justo donde se va a quedar: de frente si está en P
            dura = 6.4f; entrando = true;
        }
        requestRender();
    }

    private void ir(String v) { ir(v, 0); }
    private void ir(String v, int corrido) {
        entrando = false;
        lado0 = lado; lado1 = 0.055f; bajo0 = bajo; bajo1 = 0.005f; fondo0 = fondo; fondo1 = 1; dura = 0.9f;
        float[] l = Enfoque.donde(v, corrido);
        az0 = az; el0 = el; dist0 = dist; campo0 = campo;
        az1 = az + (((l[0] - az) % 360 + 540) % 360 - 180);   // por el camino corto
        el1 = l[1]; dist1 = v.equals("arriba") ? l[2] : l[2] * (flotante ? 0.86f : 1.3f); campo1 = v.equals("arriba") ? 32.7f : 26;
        viaje = 0;
        requestRender();
    }

    // ======================= dedo: girar y acercar =======================
    Runnable alTocar;
    /** Mantener el dedo 3 segundos en el espacio vacío encima del carro. */
    Runnable alMantenerArriba;
    private boolean arriba;
    private final Runnable mantenido = new Runnable() { public void run() {
        if (!arriba || fuera) return;
        arriba = false;
        synchronized (Carro3D.this) { tocando = false; tx = Float.NaN; }
        if (alMantenerArriba != null) alMantenerArriba.run();
    } };
    private float dx, dy;
    private boolean corto;

    /** ¿El dedo está sobre el carro? */
    private boolean enCarro(MotionEvent e) {
        int[] o = new int[2];
        getLocationOnScreen(o);
        if (getWidth() == 0) return false;
        float x = (e.getRawX() - o[0]) / getWidth() * 2 - 1, y = 1 - (e.getRawY() - o[1]) / getHeight() * 2;
        return enCaja(PV.clone(), ENTERO, x, y);
    }

    // cajas que encierran partes del carro, en metros: atrás, adelante, abajo, arriba y medio ancho
    private static final float[] ENTERO = {-2.45f, 2.25f, 0.05f, 1.6f, 0.92f}, CUERPO = {-2.6f, 2.3f, 0.05f, 1.1f, 0.95f}, CABINA = {-2.3f, 0.7f, 1.1f, 1.82f, 0.72f}, PORTON = {-3.3f, -1.7f, 1.1f, 2.2f, 0.75f};

    /** ¿El carro pasa por ese recuadro de la pantalla? En píxeles, desde arriba a la izquierda. */
    boolean tapa(float x0, float y0, float x1, float y1) {
        if (getWidth() == 0 || datos == null) return false;
        float[] m = PV.clone();
        boolean porton = metaPuerta[4] > 0;
        for (int i = 0; i <= 8; i++) for (int j = 0; j <= 2; j++) {
            float x = (x0 + (x1 - x0) * i / 8) / getWidth() * 2 - 1, y = 1 - (y0 + (y1 - y0) * j / 2) / getHeight() * 2;
            if (enCaja(m, CUERPO, x, y) || enCaja(m, CABINA, x, y) || porton && enCaja(m, PORTON, x, y)) return true;
        }
        return false;
    }

    private static boolean enCaja(float[] m, float[] caja, float x, float y) {
        float[] a = new float[4], b = new float[4], px = new float[8], py = new float[8];
        for (int i = 0; i < 8; i++) {
            a[0] = caja[i & 1]; a[1] = (i & 2) == 0 ? caja[2] : caja[3]; a[2] = (i & 4) == 0 ? -caja[4] : caja[4]; a[3] = 1;
            Matrix.multiplyMV(b, 0, m, 0, a, 0);
            if (b[3] <= 0) return false;
            px[i] = b[0] / b[3]; py[i] = b[1] / b[3];
        }
        // la silueta: el dedo cae dentro de alguna de las seis caras de la caja que encierra al carro
        for (int[] c : new int[][]{{0, 1, 3, 2}, {4, 5, 7, 6}, {0, 1, 5, 4}, {2, 3, 7, 6}, {0, 2, 6, 4}, {1, 3, 7, 5}}) {
            int mas = 0, menos = 0;
            for (int k = 0; k < 4; k++) { int p = c[k], q = c[(k + 1) % 4]; float z = (px[q] - px[p]) * (y - py[p]) - (py[q] - py[p]) * (x - px[p]); if (z > 0) mas++; else menos++; }
            if (mas == 0 || menos == 0) return true;
        }
        return false;
    }

    /** ¿El dedo está en el espacio vacío encima del carro? Entre la velocidad y las revoluciones. */
    private boolean encima(MotionEvent e) {
        android.view.View v = getRootView();
        float x = e.getRawX() / v.getWidth(), y = e.getRawY() / v.getHeight();
        return x > .25f && x < .78f && y < .3f;
    }

    /** La pantalla de datos va encima y le pasa aquí los toques que no son de un botón. */
    boolean tocar(MotionEvent e) {
        // toque corto sobre el carro: abre la cámara 360. Mantenido o arrastrando: lo gira
        int ac = e.getActionMasked();
        if (ac == MotionEvent.ACTION_DOWN) { dx = e.getX(); dy = e.getY(); corto = !fuera && enCarro(e); arriba = !fuera && !corto && encima(e); removeCallbacks(mantenido); if (arriba) postDelayed(mantenido, 3000); }
        else if (ac == MotionEvent.ACTION_POINTER_DOWN || ac == MotionEvent.ACTION_CANCEL || Math.hypot(e.getX() - dx, e.getY() - dy) > 14 * getResources().getDisplayMetrics().density) corto = false;
        // con el carro andando el dedo tiembla: se perdona más que en el toque corto
        if (arriba && (ac == MotionEvent.ACTION_UP || ac == MotionEvent.ACTION_CANCEL || ac == MotionEvent.ACTION_POINTER_DOWN || Math.hypot(e.getX() - dx, e.getY() - dy) > 30 * getResources().getDisplayMetrics().density)) { arriba = false; removeCallbacks(mantenido); }
        if (ac == MotionEvent.ACTION_UP && corto && e.getEventTime() - e.getDownTime() < 280 && alTocar != null) {
            synchronized (this) { tocando = false; }
            alTocar.run();
            return true;
        }
        synchronized (this) {
            if (fuera) return true;
            int n = e.getPointerCount();
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN: tocando = true; viaje = 1; tx = e.getX(); ty = e.getY(); break;
                case MotionEvent.ACTION_POINTER_DOWN: case MotionEvent.ACTION_POINTER_UP: pinza = 0; tx = Float.NaN; break;
                case MotionEvent.ACTION_MOVE:
                    if (arriba) { tx = e.getX(); ty = e.getY(); break; }
                    if (Math.hypot(e.getX() - dx, e.getY() - dy) > 10 * getResources().getDisplayMetrics().density) movido = true;
                    if (n > 1) { float d = (float) Math.hypot(e.getX(0) - e.getX(1), e.getY(0) - e.getY(1)); if (pinza > 0 && d > 0) dist = Math.max(5, Math.min(16, dist * pinza / d)); pinza = d; tx = Float.NaN; }
                    else { if (!Float.isNaN(tx)) { az -= (e.getX() - tx) * 0.32f; el = Math.max(2, Math.min(88, el + (e.getY() - ty) * 0.25f)); } tx = e.getX(); ty = e.getY(); }
                    requestRender();
                    break;
                case MotionEvent.ACTION_UP: case MotionEvent.ACTION_CANCEL:
                    tocando = false; pinza = 0;
                    if (!movido && Math.abs(az - az1) > 1) ir(enfoque.lugar, enfoque.corrido);   // solo la tocó mientras viajaba: termina de llegar
                    break;
            }
        }
        return true;
    }

    // ======================= OpenGL =======================
    private static final String LUZ = "vec3 tono(vec3 c){c*=1./.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);"
            + "c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}\n";

    private static final String VS = "#version 300 es\nprecision highp float;layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 mvp,m;uniform vec4 A[64],B[64];uniform vec3 E[64];uniform vec4 alarma;"
            + "out vec3 n,w,e;flat out vec4 c,d;out float o;void main(){vec3 p=a.xyz*(3./32767.);w=(m*vec4(p,1.)).xyz;n=mat3(m)*b.xyz;float ton=floor((a.w+.5)/64.);int i=int(a.w+.5-ton*64.);c=A[i];c.rgb*=ton/255.;d=B[i];e=E[i];"
            + "if(d.w>.5&&d.w<1.5&&alarma.a>0.){c.rgb*=1.+.15*alarma.a*alarma.x;}o=b.w;gl_Position=mvp*vec4(p,1.);}";
    private static final String FS = "#version 300 es\nprecision highp float;in vec3 n,w,e;flat in vec4 c,d;in float o;uniform vec3 ojo;uniform samplerCube cubo;uniform float amb;uniform vec4 alarma;out vec4 f;\n" + LUZ
            + "vec3 env(vec3 r,float l){vec3 s=textureLod(cubo,r,l).rgb;return s*s*8.;}\n"
            + "vec3 sol(vec3 N,vec3 V,vec3 L,vec3 F,float a2){vec3 H=normalize(L+V);float h=max(dot(N,H),0.),l=max(dot(N,L),0.),v=max(dot(N,V),.05),k=h*h*(a2-1.)+1.;return F*(a2/(3.1416*k*k)*l*.25/max(mix(l*v,1.,.35),.05));}\n"
            + "void main(){vec3 N=normalize(n),V=normalize(ojo-w),al=c.rgb;float met=c.a,rug=max(d.x,.05),ao=clamp(o*.84+.16,0.,1.),bar=d.y;"
            + "if(!gl_FrontFacing){N=-N;if(d.w<1.5&&d.z>.99){al=vec3(.0075,.0091,.0103);met=0.;rug=.95;bar=0.;ao*=.6;}}"
            + "float nv=clamp(dot(N,V),.001,1.);vec3 R=reflect(-V,N);"
            + "if(d.w>3.5){vec3 t=tono(env(R,1.)*(.04+.96*pow(1.-nv,5.))+env(R,4.)*.03);float a=clamp(d.z+max(t.r,max(t.g,t.b)),0.,1.);f=vec4(t/a,a);return;}"   // el parabrisas: se ve lo de adentro y encima el reflejo
            + "vec3 L1=vec3(.28,.874,.396),L2=vec3(-.811,.351,-.473);float s1=smoothstep(.12,.55,ao),so=clamp(ao*1.3+.02,0.,1.);"
            + "vec3 F0=mix(vec3(.04),al,met);vec4 r=rug*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float q=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 ab=vec2(-1.04,1.04)*q+r.zw;"
            + "vec3 dn=fwidth(N);rug=min(1.,sqrt(rug*rug+min(.12,dot(dn,dn)*.35)));float a2=rug*rug*rug*rug;if(d.w>2.5)so*=.12;else if(d.w>.5&&d.w<1.5)so*=.42;float ext=d.w>.5&&d.w<1.5?1.35:1.;vec3 dif=al*(1.-met)*ext*(env(N,6.)*ao*amb*mix(1.,1.25,step(1.1,ext))+(mix(1.5,1.9,step(1.1,ext))*max(dot(N,L1),0.)*s1+1.35*max(dot(N,L2),0.)*mix(.3,1.,s1))/3.1416);"
            + "vec3 esp=env(R,min(rug*5.,5.))*(F0*ab.x+ab.y)*so*amb+sol(N,V,L1,F0,a2)*(d.w>2.5?.25:1.9)*s1;vec3 x=dif+esp;"
            + "if(bar>.5){float k=.04+.96*pow(1.-nv,5.);x=x*(1.-k)+env(R,1.1)*k*so*amb+sol(N,V,L1,vec3(.04),.0001)*.4*s1;}"
            + "if(d.w>.5&&d.w<1.5&&alarma.a>0.){float z=w.y-alarma.y;x+=vec3(.8,.92,1.)*alarma.a*(.012*alarma.x+.09*exp(-z*z*90.));}"
            + "x+=e;float al2=d.z;if(al2<.99){float g=dot(env(R,.1),vec3(.33))*(.04+.96*pow(1.-nv,5.));al2=clamp(al2+g*.35,0.,1.);}f=vec4(tono(x),al2);}";
    // Fondo y piso
    private static final String VF = "#version 300 es\nprecision highp float;layout(location=0) in vec2 a;out vec2 q;void main(){q=a;gl_Position=vec4(a,.9999,1.);}";
    /** Los colores llegan de {@link Tono#escena}. `dia`: 0 = luz de estudio, redonda; 1 = cielo, de arriba hacia abajo. */
    private static final String GRIS = "uniform vec3 fa,fb,fc;uniform float dia;vec3 fondo(vec2 q){float r=length((q-vec2(0.,.08))/vec2(1.42,1.5));vec3 e=mix(mix(fa,fb,smoothstep(0.,.42,r)),fc,smoothstep(.42,.78,r));"
            + "return mix(e,mix(mix(fa,fb,smoothstep(-.9,.12,q.y)),fc,smoothstep(.12,1.,q.y)),dia);}\n";
    private static final String FF = "#version 300 es\nprecision highp float;in vec2 q;uniform float apaga;out vec4 f;\n" + GRIS + "void main(){f=vec4(fondo(q)*apaga+(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.,1.);}";
    private static final String VP = "#version 300 es\nprecision highp float;layout(location=0) in vec2 a;uniform mat4 mvp;out vec2 p;void main(){p=a*vec2(20.,14.);gl_Position=mvp*vec4(p.x,0.,p.y,1.);}";
    private static final String FP = "#version 300 es\nprecision highp float;in vec2 p;uniform vec2 pant;uniform float pista,linea,amb,apaga,duro,junto;uniform vec3 suelo,trazo;uniform float l[15];uniform sampler2D som;out vec4 f;\n" + GRIS
            + "float raya(float z,float c){float d=abs(z-c),k=max(fwidth(z),.001);return 1.-smoothstep(.07-k*.5,.07+k*.5,d);}\n"
            + "float charco(vec2 c,vec2 t){vec2 d=(p-c)/t;return exp(-dot(d,d));}\n"
            + "void main(){vec3 x=fondo(gl_FragCoord.xy/pant*2.-1.);float r=length(p),b=1.-smoothstep(2.,8.5,r);x=mix(x,suelo,b*.75*amb);"
            + "vec2 t=p/vec2(8.,5.)+.5;vec2 s=all(lessThan(abs(t-.5),vec2(.5)))?texture(som,t).rg:vec2(1.);x*=mix(1.,s.r,.92*duro)*mix(1.,s.g,.42*duro*duro*duro);"
            + "float u=fract((p.x+pista)/6.),k=max(fwidth(p.x)/6.,.002),tr=smoothstep(0.,k,u)*(1.-smoothstep(.47-k,.47,u));if(k>.4)tr=.47;"
            + "float m=max(max(raya(p.y,-3.2),raya(p.y,3.2)),max(raya(p.y,-1.9),raya(p.y,1.9))*tr)*(1.-smoothstep(6.,16.,abs(p.x)));x=mix(x,trazo,m*linea*mix(.35,1.,s.r));"
            + "float ad=smoothstep(1.6,3.6,p.x);float h=l[0]*(charco(vec2(4.3,.75),vec2(1.7,.8))+charco(vec2(4.3,-.75),vec2(1.7,.8)))*.34+l[1]*(charco(vec2(6.6,.7),vec2(3.,1.))+charco(vec2(6.6,-.7),vec2(3.,1.)))*.4+l[4]*charco(vec2(3.1,0.),vec2(.8,1.3))*.18;"
            + "x+=h*ad*vec3(.82,.9,1.)*(1.+m*.5);x+=vec3(1.,.07,.04)*(l[8]*charco(vec2(-2.95,0.),vec2(.75,1.))*.42);x+=l[9]*charco(vec2(-3.,0.),vec2(.8,.9))*.26;"
            + "x+=vec3(1.,.5,.06)*.3*(l[6]*(charco(vec2(2.4,1.35),vec2(.6))+charco(vec2(-2.5,1.35),vec2(.6)))+l[5]*(charco(vec2(2.4,-1.35),vec2(.6))+charco(vec2(-2.5,-1.35),vec2(.6))));"
            + "float al=1.-smoothstep(9.,13.5,r);f=junto>.5?vec4(mix(fondo(gl_FragCoord.xy/pant*2.-1.),x,al)*apaga,1.):vec4(x*apaga,al);}";
    /** `forma`: 0 = punto de luz que mira a la cámara; 1 = aro de un faro redondo; 2 = barra led. Las dos últimas van sobre la cara de la luz, en metros, y alumbran solo {@link #ALCANCE} desde su borde (en el faro, menos hacia arriba: ahí está la visera). */
    private static final float ALCANCE = 0.02f;
    private static final String VD = "#version 300 es\nprecision highp float;layout(location=0) in vec2 a;uniform mat4 pv;uniform vec3 c;uniform vec2 t;uniform float forma;out vec2 q;void main(){if(forma>.5){q=a*t;vec4 o=vec4(c+vec3(0.,q.y,q.x),1.),z=pv*(o+vec4(.013,0.,0.,0.));gl_Position=pv*o;gl_Position.z=z.z/z.w*gl_Position.w;return;}q=a;vec4 p=pv*vec4(c,1.);p.xy+=a*t;gl_Position=p;}";
    private static final String FD = "#version 300 es\nprecision highp float;in vec2 q;uniform vec4 col;uniform float forma,claro;out vec4 f;void main(){float r=length(q);"
            + "if(forma>.5){float d=forma<1.5?max(r-.0705,.0585-r):length(max(abs(q)-vec2(.2447,.0075),0.));float e=clamp(1.-d/(" + ALCANCE + "*(forma<1.5&&r<.0585?.5:1.)),0.,1.);f=vec4(col.rgb*col.a*(d<=0.?(forma<1.5?.2:.1+.9*smoothstep(.001,.003,min(abs(q.x)-.0052,min(abs(abs(q.x)-.086),abs(abs(q.x)-.166))))):pow(e,1.4))*(forma<1.5?1.-smoothstep(.01,.05,q.y):1.),1.);return;}"
            + "if(claro>.5){float k=pow(clamp(1.-r,0.,1.),1.7)*col.a,n=smoothstep(.34,.06,r);vec3 t=min(col.r,min(col.g,col.b))>.55?vec3(.60,.80,1.):col.rgb;f=vec4(mix(t,vec3(1.),n*.9)*k,k);return;}"   // sobre fondo claro sumar luz no se ve: el resplandor tapa, con su color (los blancos, celeste)
            + "float a=r<.14?mix(1.,.55,r/.14):r<.4?mix(.55,.12,(r-.14)/.26):mix(.12,0.,clamp((r-.4)/.6,0.,1.));f=vec4(col.rgb*a*col.a,1.);}";

    private static final String VL = "#version 300 es\nprecision highp float;layout(location=0) in vec2 a;uniform mat4 mvp;uniform vec3 c,x,y;out vec2 q;void main(){q=vec2(a.x,-a.y)*.5+.5;gl_Position=mvp*vec4(c+x*a.x+y*a.y,1.);}";
    private static final String FL = "#version 300 es\nprecision mediump float;in vec2 q;uniform sampler2D s;out vec4 f;void main(){f=texture(s,q);}";

    @Override public void onSurfaceCreated(GL10 g, EGLConfig c) {
        try {
            uni.clear(); subido = false; texPlaca = 0; placaPuesta = "";
            gpu = GLES30.glGetString(GLES30.GL_RENDERER) + " · " + GLES30.glGetString(GLES30.GL_VERSION);
            int[] ms = new int[1];
            GLES30.glGetIntegerv(GLES30.GL_SAMPLES, ms, 0);
            conSuavizado = ms[0] > 1;
            fbo = 0;   // el contexto es nuevo: lo anterior ya no existe
            cerco = 0;
            escenaNueva = escena != null;
            hayCopia = copiar = false; texCopia = progCopia = 0;
            gpu += " · suavizado " + (conSuavizado ? "de pantalla" : "propio");
            prog = programa(VS, FS); progFondo = programa(VF, FF); progPiso = programa(VP, FP); progDestello = programa(VD, FD); progPlaca = programa(VL, FL);
            int[] n = new int[1];
            GLES30.glGenVertexArrays(1, n, 0); vaoPlano = n[0];
            GLES30.glGenBuffers(1, n, 0); vboPlano = n[0];
            ByteBuffer q = ByteBuffer.allocateDirect(32).order(ByteOrder.nativeOrder());
            for (float x : new float[]{-1, -1, 1, -1, -1, 1, 1, 1}) q.putFloat(x);
            q.flip();
            GLES30.glBindVertexArray(vaoPlano);
            GLES30.glBindBuffer(GLES30.GL_ARRAY_BUFFER, vboPlano);
            GLES30.glBufferData(GLES30.GL_ARRAY_BUFFER, 32, q, GLES30.GL_STATIC_DRAW);
            GLES30.glEnableVertexAttribArray(0);
            GLES30.glVertexAttribPointer(0, 2, GLES30.GL_FLOAT, false, 0, 0);
            GLES30.glBindVertexArray(0);
        } catch (Exception e) { error = String.valueOf(e.getMessage()); Log.e("Carro3D", error); }
    }

    @Override public void onSurfaceChanged(GL10 g, int w, int h) {
        ancho = w; alto = h;
        GLES30.glViewport(0, 0, w, h);
        if (!conSuavizado) lienzoSuave();
    }

    /** Si la pantalla no ofrece bordes suaves, se dibuja en un lienzo aparte de 4 muestras y se copia al final. */
    private void lienzoSuave() {
        int[] n = new int[2];
        if (fbo != 0) { GLES30.glDeleteFramebuffers(1, new int[]{fbo}, 0); GLES30.glDeleteRenderbuffers(2, tintas, 0); fbo = 0; }
        GLES30.glGetIntegerv(GLES30.GL_MAX_SAMPLES, n, 0);
        int m = Math.min(4, n[0]);
        if (m < 2) return;
        GLES30.glGetIntegerv(GLES30.GL_ALPHA_BITS, n, 0);
        int color = n[0] > 0 ? GLES30.GL_RGBA8 : GLES30.GL_RGB8;
        GLES30.glGenFramebuffers(1, n, 0); fbo = n[0];
        GLES30.glGenRenderbuffers(2, tintas, 0);
        GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, fbo);
        for (int i = 0; i < 2; i++) {
            GLES30.glBindRenderbuffer(GLES30.GL_RENDERBUFFER, tintas[i]);
            GLES30.glRenderbufferStorageMultisample(GLES30.GL_RENDERBUFFER, m, i == 0 ? color : GLES30.GL_DEPTH_COMPONENT24, ancho, alto);
            GLES30.glFramebufferRenderbuffer(GLES30.GL_FRAMEBUFFER, i == 0 ? GLES30.GL_COLOR_ATTACHMENT0 : GLES30.GL_DEPTH_ATTACHMENT, GLES30.GL_RENDERBUFFER, tintas[i]);
        }
        if (GLES30.glCheckFramebufferStatus(GLES30.GL_FRAMEBUFFER) != GLES30.GL_FRAMEBUFFER_COMPLETE) { GLES30.glDeleteFramebuffers(1, n, 0); GLES30.glDeleteRenderbuffers(2, tintas, 0); fbo = 0; }
        GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, 0);
    }

    private static int programa(String v, String f) {
        int p = GLES30.glCreateProgram();
        String[] s = {v, f};
        for (int i = 0; i < 2; i++) {
            int o = GLES30.glCreateShader(i == 0 ? GLES30.GL_VERTEX_SHADER : GLES30.GL_FRAGMENT_SHADER);
            GLES30.glShaderSource(o, s[i]);
            GLES30.glCompileShader(o);
            int[] ok = new int[1];
            GLES30.glGetShaderiv(o, GLES30.GL_COMPILE_STATUS, ok, 0);
            if (ok[0] == 0) throw new IllegalStateException("sombreado: " + GLES30.glGetShaderInfoLog(o));
            GLES30.glAttachShader(p, o);
        }
        GLES30.glLinkProgram(p);
        int[] ok = new int[1];
        GLES30.glGetProgramiv(p, GLES30.GL_LINK_STATUS, ok, 0);
        if (ok[0] == 0) throw new IllegalStateException("programa: " + GLES30.glGetProgramInfoLog(p));
        return p;
    }

    private int u(int p, String n) {
        String k = p + n;
        Integer i = uni.get(k);
        if (i == null) { i = GLES30.glGetUniformLocation(p, n); uni.put(k, i); }
        return i;
    }

    private void subir(Datos d) {
        int[] n = new int[2];
        GLES30.glGenVertexArrays(1, n, 0); vao = n[0];
        GLES30.glBindVertexArray(vao);
        GLES30.glGenBuffers(2, n, 0); vbo = n[0]; ibo = n[1];
        GLES30.glBindBuffer(GLES30.GL_ARRAY_BUFFER, vbo);
        GLES30.glBufferData(GLES30.GL_ARRAY_BUFFER, d.v.limit(), d.v, GLES30.GL_STATIC_DRAW);
        GLES30.glBindBuffer(GLES30.GL_ELEMENT_ARRAY_BUFFER, ibo);
        GLES30.glBufferData(GLES30.GL_ELEMENT_ARRAY_BUFFER, d.i.limit(), d.i, GLES30.GL_STATIC_DRAW);
        GLES30.glEnableVertexAttribArray(0); GLES30.glVertexAttribPointer(0, 4, GLES30.GL_SHORT, false, 16, 0);
        GLES30.glEnableVertexAttribArray(1); GLES30.glVertexAttribPointer(1, 4, GLES30.GL_SHORT, true, 16, 8);
        GLES30.glBindVertexArray(0);
        GLES30.glPixelStorei(GLES30.GL_UNPACK_ALIGNMENT, 1);
        GLES30.glGenTextures(2, n, 0); texSombra = n[0]; texCubo = n[1];
        GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, texSombra);
        GLES30.glTexImage2D(GLES30.GL_TEXTURE_2D, 0, GLES30.GL_RG8, d.sw, d.sh, 0, GLES30.GL_RG, GLES30.GL_UNSIGNED_BYTE, d.sombra);
        param(GLES30.GL_TEXTURE_2D, GLES30.GL_LINEAR);
        GLES30.glBindTexture(GLES30.GL_TEXTURE_CUBE_MAP, texCubo);
        int p = 0;
        for (int l = 0; l < d.niveles; l++) for (int c = 0; c < 6; c++) {
            int t = 128 >> l;
            d.cubo.position(p); p += t * t * 4;
            GLES30.glTexImage2D(GLES30.GL_TEXTURE_CUBE_MAP_POSITIVE_X + c, l, GLES30.GL_RGBA8, t, t, 0, GLES30.GL_RGBA, GLES30.GL_UNSIGNED_BYTE, d.cubo);
        }
        param(GLES30.GL_TEXTURE_CUBE_MAP, GLES30.GL_LINEAR_MIPMAP_LINEAR);
        GLES30.glTexParameteri(GLES30.GL_TEXTURE_CUBE_MAP, GLES30.GL_TEXTURE_MAX_LEVEL, d.niveles - 1);
        float[] a = new float[256], b = new float[256];
        for (int i = 0; i < d.mats; i++) { System.arraycopy(d.m, i * 12, a, i * 4, 4); System.arraycopy(d.m, i * 12 + 4, b, i * 4, 4); }
        GLES30.glUseProgram(prog);
        GLES30.glUniform4fv(u(prog, "A"), 64, a, 0);
        GLES30.glUniform4fv(u(prog, "B"), 64, b, 0);
        GLES30.glUniform1i(u(prog, "cubo"), 1);
        subido = true;
    }

    private static void param(int t, int min) {
        GLES30.glTexParameteri(t, GLES30.GL_TEXTURE_MIN_FILTER, min);
        GLES30.glTexParameteri(t, GLES30.GL_TEXTURE_MAG_FILTER, GLES30.GL_LINEAR);
        GLES30.glTexParameteri(t, GLES30.GL_TEXTURE_WRAP_S, GLES30.GL_CLAMP_TO_EDGE);
        GLES30.glTexParameteri(t, GLES30.GL_TEXTURE_WRAP_T, GLES30.GL_CLAMP_TO_EDGE);
    }

    private static float hacia(float de, float a, float dt, float v) { float d = a - de; return Math.abs(d) < 0.003f ? a : de + d * (1 - (float) Math.exp(-dt * v)); }

    @Override public void onDrawFrame(GL10 g) {
        if (flotante) { cuadro(); return; }
        pe.radio.orbita360.Vigia.dibujo = Thread.currentThread();
        long a = SystemClock.uptimeMillis();
        pe.radio.orbita360.Vigia.cuadroDesde = a;
        int m = modo;
        if (m != modoAntes) { anotarTarjeta(new String[]{"launcher", "yendo a la cámara", "en la cámara", "volviendo"}[modoAntes]); modoAntes = m; }
        cuadro();
        long d = SystemClock.uptimeMillis() - a;
        pe.radio.orbita360.Vigia.cuadroDesde = 0;
        // resumen de cada paso a la cámara: cuántos cuadros y el más lento
        if (m == YENDO || m == SALIENDO) { pasoN++; pasoPeor = Math.max(pasoPeor, antesFin == 0 ? d : a + d - antesFin); antesFin = a + d; }
        else if (pasoN > 0) { pe.radio.orbita360.Registro.anotar("giro del carro: " + pasoN + " cuadros, el más lento " + pasoPeor + " ms · nitidez " + nitidez); pasoN = 0; pasoPeor = 0; antesFin = 0; }
    }
    private int modoAntes, pasoN; private long pasoPeor, antesFin;

    // ---- freno: nunca más de un cuadro pendiente en la tarjeta gráfica ----
    // Sin esto el programa sigue mandando cuadros, la tarjeta los va mostrando con segundos de atraso y toda la pantalla de la radio se congela
    private long cerco; private int gpuPeor, gpuN; private long gpuSuma;
    private boolean medida;

    private void esperarTarjeta() {
        if (cerco == 0) return;
        long a = SystemClock.uptimeMillis();
        GLES30.glClientWaitSync(cerco, GLES30.GL_SYNC_FLUSH_COMMANDS_BIT, 3000000000L);
        GLES30.glDeleteSync(cerco); cerco = 0;
        int d = (int) (SystemClock.uptimeMillis() - a);
        gpuPeor = Math.max(gpuPeor, d); gpuSuma += d; gpuN++;
    }
    private void anotarTarjeta(String que) {
        if (gpuN > 0) pe.radio.orbita360.Registro.anotar(que + ": " + gpuN + " cuadros, espera a la tarjeta " + gpuSuma / gpuN + " ms en promedio, la mayor " + gpuPeor + " ms");
        gpuN = gpuPeor = 0; gpuSuma = 0;
    }

    private void cuadro() {
        if (!flotante) esperarTarjeta();
        long t = SystemClock.uptimeMillis();
        if (prog == 0 || progDestello == 0) { GLES30.glClearColor(.05f, .07f, .09f, 1); GLES30.glClear(GLES30.GL_COLOR_BUFFER_BIT); return; }
        boolean sigue, corre;
        synchronized (this) { sigue = mover(!seguia || antes == 0 ? 0.016f : Math.min(0.5f, (t - antes) / 1000f), t); corre = viaje < 1 || tocando || modo != LAUNCHER; seguia = sigue; }
        antes = t;
        Datos d = datos;
        if (d != null && !subido) subir(d);
        Escena e360 = escena;
        if (e360 != null && escenaNueva) try { escenaNueva = false; long t9 = SystemClock.elapsedRealtime(); e360.nuevoContexto(); pe.radio.orbita360.Registro.anotar("cámara 360 preparada en " + (SystemClock.elapsedRealtime() - t9) + " ms · " + gpu); } catch (RuntimeException x) { escena = null; pe.radio.orbita360.Registro.falla("esta GPU no pudo preparar la cámara 360", x); }
        boolean en360 = e360 != null && escena != null && modo >= CAMARA && aparece > 0;   // hasta que llegue la imagen se sigue viendo el launcher: nunca una pantalla negra (pedido del dueño)
        if (en360 || e360 != null && escena != null && modo != LAUNCHER) sigue |= e360.avanzar(t);   // mientras gira ya va recibiendo la imagen

        if (copiar && en360) hacerCopia();
        if (fbo != 0) GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, fbo);
        if (en360) {
            if (Version.QA && !medida && aparece >= 1) { medida = true; String s = e360.medir(ancho, alto); if (s != null) pe.radio.orbita360.Registro.anotar(s); }
            triangulos = 0; e360.dibujar(ancho, alto, 1); GLES30.glDepthMask(true); if (aparece < 1 && !(enSitio && e360.sitioAhora() != null)) launcherEncima();
        }
        else {
        if (flotante) GLES30.glClearColor(0, 0, 0, 0); else GLES30.glClearColor(.05f, .07f, .09f, 1);
        GLES30.glClear(GLES30.GL_COLOR_BUFFER_BIT | GLES30.GL_DEPTH_BUFFER_BIT);
        camara();
        GLES30.glDisable(GLES30.GL_CULL_FACE);
        GLES30.glDisable(GLES30.GL_BLEND);
        // De adelante hacia atrás: primero el carro, y el fondo solo donde el carro no tapa
        GLES30.glEnable(GLES30.GL_DEPTH_TEST);
        GLES30.glDepthFunc(GLES30.GL_LEQUAL);
        triangulos = 0;
        if (subido) { preparar(d); capa(d, 0); }
        GLES30.glBindVertexArray(vaoPlano);
        GLES30.glDepthMask(false);
        if (!flotante) { GLES30.glUseProgram(progFondo); colores(progFondo); GLES30.glUniform1f(u(progFondo, "apaga"), fondo); GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4); }
        if (subido) {
            if (!flotante) piso(true);
            GLES30.glEnable(GLES30.GL_BLEND);
            GLES30.glBlendFuncSeparate(GLES30.GL_SRC_ALPHA, GLES30.GL_ONE_MINUS_SRC_ALPHA, GLES30.GL_ONE, GLES30.GL_ONE_MINUS_SRC_ALPHA);
            capa(d, 1);
            placas(d);
            destellos();
        }
        GLES30.glDepthMask(true);
        if (subido) {
            dibujados = triangulos;
            if (alListo != null) { post(alListo); alListo = null; }
            if (msPrimero < 0) { msPrimero = SystemClock.elapsedRealtime() - nacio; Log.i("Carro3D", "primer cuadro con el carro a los " + msPrimero + " ms (lectura " + msCarga + " ms) · " + gpu); }
        }
        }
        GLES30.glBindVertexArray(0);
        if (fbo != 0) {
            GLES30.glInvalidateFramebuffer(GLES30.GL_FRAMEBUFFER, 1, new int[]{GLES30.GL_DEPTH_ATTACHMENT}, 0);
            GLES30.glBindFramebuffer(GLES30.GL_READ_FRAMEBUFFER, fbo);
            GLES30.glBindFramebuffer(GLES30.GL_DRAW_FRAMEBUFFER, 0);
            GLES30.glBlitFramebuffer(0, 0, ancho, alto, 0, 0, ancho, alto, GLES30.GL_COLOR_BUFFER_BIT, GLES30.GL_NEAREST);
            GLES30.glBindFramebuffer(GLES30.GL_FRAMEBUFFER, 0);
        }
        if (!flotante) cerco = GLES30.glFenceSync(GLES30.GL_SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (error.isEmpty()) { int e = GLES30.glGetError(); if (e != 0) { if (en360) { pe.radio.orbita360.Registro.anotar("OpenGL " + e + " en la cámara 360"); } else { error = "OpenGL " + e; Log.e("Carro3D", error); } } }

        cuadros++;
        if (t - cuadrosT > 1000) { fps = cuadrosT == 0 || t - cuadrosT > 2000 ? 0 : (int) (cuadros * 1000L / (t - cuadrosT)); cuadros = 0; cuadrosT = t; medirFluidez(sigue && !soloPulso); }
        if (sigue && !tapado) {
            // manejando bastan unos 30 cuadros por segundo; al girar el carro o cambiar de vista, todos los que dé
            if (!corre) { long queda = (soloPulso ? 50 : 30) - (SystemClock.uptimeMillis() - t); if (queda > 0) SystemClock.sleep(queda); }
            requestRender();
        }
    }

    /** Avanza todo lo que se mueve. Devuelve si hay que seguir dibujando. */
    private boolean mover(float dt, long t) {
        boolean s = false;
        for (int i = 0; i < 5; i++) if (abre[i] != metaPuerta[i]) { abre[i] = hacia(abre[i], metaPuerta[i], dt, 8); s = true; }
        boolean prende = t % 720 < 380;
        quiere[GIRO_I] = giroI && prende ? 1 : 0; quiere[GIRO_D] = giroD && prende ? 1 : 0;
        s |= giroI || giroD;
        for (int i = 0; i < LUCES; i++) if (brillo[i] != quiere[i]) { brillo[i] = hacia(brillo[i], quiere[i], dt, 22); s = true; }
        if (entrando) {   // dos destellos, encienden, y se apagan al final (si de verdad están prendidas, siguen)
            float f = viaje < 0.05f ? 0 : viaje < 0.08f ? 1 : viaje < 0.11f ? 0 : viaje < 0.14f ? 0.7f : viaje < 0.17f ? 0.1f : Math.min(1, (viaje - 0.17f) / 0.05f) * Math.min(1, Math.max(0, (1 - viaje) / 0.15f));
            for (int l : new int[]{BAJA, DIA, POSICION, COLA}) brillo[l] = Math.max(quiere[l], f);
            if (viaje >= 1) entrando = false;
            s = true;
        }
        if (guia != metaGuia) { guia = hacia(guia, metaGuia, dt, 10); s = true; }
        float ml = kmh != 0 ? 0.6f : 0.2f, mt = apagado ? 0.45f : 1 - 0.12f * Math.max(brillo[BAJA], brillo[ALTA]);
        if (movil != ml) { movil = hacia(movil, ml, dt, 3); s = true; }
        if (tenue != mt) { tenue = hacia(tenue, mt, dt, 5); s = true; }
        if (kmh != 0) { float a = kmh / 3.6f * dt; pista = (pista + a) % 6; giroRueda = (giroRueda - (float) Math.toDegrees(a / (datos == null ? 0.37f : datos.radio))) % 360; s = true; }
        if (viaje < 1) {
            viaje = Math.min(1, viaje + dt / dura);
            float q = Math.max(0, (viaje - QUIETO) / (1 - QUIETO)), k = entrando ? (q < 0.5f ? 4 * q * q * q : 1 - (float) Math.pow(2 - 2 * q, 3) / 2) : fuera ? viaje * viaje * (3 - 2 * viaje) : 1 - (float) Math.pow(1 - viaje, 3);
            lado = lado0 + (lado1 - lado0) * k; bajo = bajo0 + (bajo1 - bajo0) * k;
            float kf = fondo1 < fondo0 ? Math.max(0, viaje * 2 - 1) : Math.min(1, viaje * (entrando ? 3.5f : 2)); fondo = fondo0 + (fondo1 - fondo0) * kf;
            az = az0 + (az1 - az0) * k; el = el0 + (el1 - el0) * k; campo = campo0 + (campo1 - campo0) * k;
            // se interpola el tamaño con que se ve, no la distancia: la cámara 360 mira desde muy lejos, casi sin perspectiva
            float h0 = dist0 * tan(campo0), h1 = dist1 * tan(campo1); dist = (h0 + (h1 - h0) * k) / tan(campo);
            s = true;
        }
        s |= vuelta(dt);
        if (modo == YENDO && viaje >= 1) modo = CAMARA;
        if (modo == CAMARA && aparece < 1 && escena != null && escena.asentada()) { if (aparece == 0 && alVerse != null) { post(alVerse); alVerse = null; } aparece = Math.min(1, aparece + dt / (enSitio ? 0.6f : 0.35f)); s = true; }
        if (modo == SALIENDO) { aparece -= dt / (enSitio ? 0.4f : 0.2f); if (aparece <= 0) { modo = LAUNCHER; regresar(); } s = true; }
        boolean abierta = false;
        for (float a : abre) abierta |= a > 0;
        if (modo == CAMARA) { late = 0; barrido = -9; abierta = false; }
        soloPulso = abierta && !s;
        if (abierta) { float f = t % 1500 / 1500f; late = 0.5f - 0.5f * (float) Math.cos(f * 2 * Math.PI); barrido = 0.1f + 1.9f * f; }
        return s || abierta;
    }

    private static float tan(float campo) { return (float) Math.tan(Math.toRadians(campo / 2)); }

    private void camara() {
        double a = Math.toRadians(az), e = Math.toRadians(el);
        ojo[0] = (float) (Math.cos(a) * Math.cos(e) * dist) - 0.02f; ojo[1] = Math.max(0.12f, (float) (Math.sin(e) * dist) + 0.72f); ojo[2] = (float) (-Math.sin(a) * Math.cos(e) * dist);
        float n = Math.max(1, dist - 30), al = (float) Math.tan(Math.toRadians(campo / 2)) * n, an = al * ancho / alto, cx = flotante ? 0 : an * 2 * lado, cy = -al * 2 * bajo;   // el carro va un poco a la izquierda: a la derecha están los datos
        Matrix.frustumM(P, 0, -an + cx, an + cx, -al - cy, al - cy, n, 130);
        Matrix.setLookAtM(V, 0, ojo[0], ojo[1], ojo[2], -0.02f, 0.72f, 0, 0, 1, 0);
        Matrix.multiplyMM(PV, 0, P, 0, V, 0);
    }

    private void colores(int prog) {
        float[] e = Tono.escena();
        GLES30.glUniform3f(u(prog, "fa"), e[0], e[1], e[2]); GLES30.glUniform3f(u(prog, "fb"), e[3], e[4], e[5]); GLES30.glUniform3f(u(prog, "fc"), e[6], e[7], e[8]);
        GLES30.glUniform1f(u(prog, "dia"), Tono.horizonte() ? 1 : 0);
    }

    private void piso(boolean solo) {
        GLES30.glUseProgram(progPiso);
        GLES30.glEnable(GLES30.GL_BLEND);
        if (solo) GLES30.glBlendFunc(GLES30.GL_SRC_ALPHA, GLES30.GL_ONE_MINUS_SRC_ALPHA);
        GLES30.glActiveTexture(GLES30.GL_TEXTURE0);
        GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, texSombra);
        GLES30.glUniformMatrix4fv(u(progPiso, "mvp"), 1, false, PV, 0);
        GLES30.glUniform2f(u(progPiso, "pant"), ancho, alto);
        GLES30.glUniform1f(u(progPiso, "pista"), pista);
        GLES30.glUniform1f(u(progPiso, "linea"), movil);
        GLES30.glUniform1f(u(progPiso, "amb"), tenue);
        GLES30.glUniform1f(u(progPiso, "apaga"), fondo);
        GLES30.glUniform1f(u(progPiso, "junto"), solo ? 0 : 1);
        colores(progPiso);
        float[] e = Tono.escena();
        GLES30.glUniform3f(u(progPiso, "suelo"), e[9], e[10], e[11]);
        GLES30.glUniform3f(u(progPiso, "trazo"), e[12], e[13], e[14]);
        GLES30.glUniform1f(u(progPiso, "duro"), Tono.claro() ? .72f : 1);
        GLES30.glUniform1fv(u(progPiso, "l"), LUCES, brillo, 0);
        GLES30.glUniform1i(u(progPiso, "som"), 0);
        GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4);
        GLES30.glDisable(GLES30.GL_BLEND);
    }

    private void nodo(int n) {   // 0 cuerpo, 1..5 puertas, 7 brazo de la repuesto
        Matrix.setIdentityM(M, 0);
        if (n == 7) {   // se hace a un lado con la maletera, adelantado para dejarle libre el paso
            float q = 1 - abre[4];
            if (q == 1) return;
            float[] z = datos.brazo;
            Matrix.translateM(M, 0, z[0], 0, z[1]);
            Matrix.rotateM(M, 0, z[2] * (1 - q * q * q * q), 0, 1, 0);
            Matrix.translateM(M, 0, -z[0], 0, -z[1]);
            return;
        }
        if (n == 0 || abre[n - 1] == 0) return;
        float[] b = datos.bisagra[n - 1];
        Matrix.translateM(M, 0, b[0], b[1], b[2]);
        Matrix.rotateM(M, 0, b[4] * abre[n - 1], 0, b[3] == 0 ? 1 : 0, b[3] == 0 ? 0 : 1);
        Matrix.translateM(M, 0, -b[0], -b[1], -b[2]);
    }

    /** Luces y cámara del carro para este cuadro. */
    private void preparar(Datos d) {
        GLES30.glUseProgram(prog);
        GLES30.glBindVertexArray(vao);
        GLES30.glActiveTexture(GLES30.GL_TEXTURE1);
        GLES30.glBindTexture(GLES30.GL_TEXTURE_CUBE_MAP, texCubo);
        for (int i = 0; i < d.mats; i++) {
            int l = (int) d.m[i * 12 + 11];
            float k = l < 0 ? 1 : brillo[l];
            for (int j = 0; j < 3; j++) emis[i * 3 + j] = d.m[i * 12 + 8 + j] * k;
        }
        GLES30.glUniform3fv(u(prog, "E"), 64, emis, 0);
        GLES30.glUniform3fv(u(prog, "ojo"), 1, ojo, 0);
        GLES30.glUniform1f(u(prog, "amb"), tenue);
    }

    /** Ángulo desde el que se mira, como bit de las listas de exportar.ts: 24 rumbos × 4 alturas. */
    private int sector() {
        int a = (int) Math.floor((az % 360 + 360) % 360 / 15) % 24, c = el < 13 ? 0 : el < 27 ? 1 : el < 52 ? 2 : 3;
        return c * 24 + a;
    }

    /** Dibuja una capa (0 lo opaco, 1 lo transparente) saltándose lo que no se ve desde aquí. Con algo abierto se dibuja todo. */
    private void capa(Datos d, int capa) {
        boolean todo = false;
        for (float x : abre) todo |= x > 0;
        int s = sector(), p = s >> 5, b = 1 << (s & 31), desde = 0, nodo = -1, ini = 0, n = 0;
        GLES30.glUseProgram(prog);
        GLES30.glBindVertexArray(vao);
        for (int i = 0; i <= d.grupos; i++) {
            boolean hay = i < d.grupos, va = hay && d.g[i * 6 + 1] == capa && (todo || d.g[i * 6] == 6 || d.g[i * 6] >= 8 || (d.g[i * 6 + 3 + p] & b) != 0);
            int este = hay ? d.g[i * 6] : -1, cuantos = hay ? d.g[i * 6 + 2] : 0;
            if (va && este == nodo && ini + n == desde) n += cuantos;   // seguidos: van en una sola pasada
            else {
                if (n > 0) { pieza(d, nodo, ini, n, todo, p, b); n = 0; }
                if (va) { nodo = este; ini = desde; n = cuantos; }
            }
            desde += cuantos;
        }
        GLES30.glDisable(GLES30.GL_CULL_FACE);
    }

    private void pieza(Datos d, int nodo, int ini, int n, boolean todo, int p, int b) {
        // Ruedas y repuesto tienen caras opuestas pegadas: sin descartar la de atrás se pelean y salen manchas
        if (nodo >= 6) GLES30.glEnable(GLES30.GL_CULL_FACE); else GLES30.glDisable(GLES30.GL_CULL_FACE);
        GLES30.glUniform4f(u(prog, "alarma"), late, barrido, 0, nodo >= 1 && nodo <= 5 ? abre[nodo - 1] : 0);
        if (nodo < 6 || nodo == 7) { nodo(nodo); dibujar(ini, n); return; }
        for (int r = nodo == 10 ? 1 : 0; r < (nodo == 9 ? 1 : nodo == 10 ? 2 : 4); r++) {
            if (!todo && (d.ruedas[r * 3 + p] & b) == 0) continue;
            boolean del = r < 2, izq = r % 2 == 1;
            Matrix.setIdentityM(M, 0);
            float[] e = d.eje[r];
            Matrix.translateM(M, 0, e[0], e[1], e[2]);
            if (del) Matrix.rotateM(M, 0, guia, 0, 1, 0);
            if (nodo >= 9) Matrix.translateM(M, 0, -e[0], -e[1], -e[2]);   // las mordazas ya están en su sitio: solo doblan
            else {
                if (nodo == 6) Matrix.rotateM(M, 0, giroRueda, 0, 0, 1);   // el neumático va aplastado contra el piso: no da vueltas
                if (izq) Matrix.rotateM(M, 0, 180, 0, 1, 0);
            }
            dibujar(ini, n);
        }
    }

    private void dibujar(int ini, int n) {
        Matrix.multiplyMM(MVP, 0, PV, 0, M, 0);
        triangulos += n / 3;
        GLES30.glUniformMatrix4fv(u(prog, "mvp"), 1, false, MVP, 0);
        GLES30.glUniformMatrix4fv(u(prog, "m"), 1, false, M, 0);
        GLES30.glDrawElements(GLES30.GL_TRIANGLES, n, GLES30.GL_UNSIGNED_INT, ini * 4);
    }

    private String placaPuesta = "", placaVista = "";

    /** El número de la placa ({@link Config}), pintado encima de las dos placas en blanco del modelo. */
    private void placas(Datos d) {
        String s = Config.placa;
        if (!s.equals(placaPuesta)) { placaPuesta = s; pintarPlaca(s); }
        if (s.isEmpty()) return;
        GLES30.glUseProgram(progPlaca);
        GLES30.glBindVertexArray(vaoPlano);
        GLES30.glActiveTexture(GLES30.GL_TEXTURE0);
        GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, texPlaca);
        GLES30.glUniform1i(u(progPlaca, "s"), 0);
        GLES30.glBlendFunc(GLES30.GL_ONE, GLES30.GL_ONE_MINUS_SRC_ALPHA);
        GLES30.glEnable(GLES30.GL_CULL_FACE);
        for (float[] p : d.placas) {
            nodo((int) p[0]);
            Matrix.multiplyMM(MVP, 0, PV, 0, M, 0);
            GLES30.glUniformMatrix4fv(u(progPlaca, "mvp"), 1, false, MVP, 0);
            GLES30.glUniform3fv(u(progPlaca, "c"), 1, p, 1);
            GLES30.glUniform3fv(u(progPlaca, "x"), 1, p, 4);
            GLES30.glUniform3fv(u(progPlaca, "y"), 1, p, 7);
            GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4);
        }
        GLES30.glDisable(GLES30.GL_CULL_FACE);
    }

    private void pintarPlaca(String s) {
        if (texPlaca != 0) { GLES30.glDeleteTextures(1, new int[]{texPlaca}, 0); texPlaca = 0; }
        if (s.isEmpty()) return;
        Bitmap b = Bitmap.createBitmap(600, 296, Bitmap.Config.ARGB_8888);   // 2 puntos por milímetro
        Canvas c = new Canvas(b);
        Paint t = new Paint(Paint.ANTI_ALIAS_FLAG);
        t.setColor(0xFF101214); t.setTypeface(Typeface.DEFAULT_BOLD); t.setTextAlign(Paint.Align.CENTER);
        letras(c, t, "PERÚ", 44, 180, 36);
        letras(c, t, s, 176, 530, 176);
        int[] n = new int[1];
        GLES30.glGenTextures(1, n, 0); texPlaca = n[0];
        GLES30.glActiveTexture(GLES30.GL_TEXTURE0);
        GLES30.glBindTexture(GLES30.GL_TEXTURE_2D, texPlaca);
        GLUtils.texImage2D(GLES30.GL_TEXTURE_2D, 0, b, 0);
        GLES30.glGenerateMipmap(GLES30.GL_TEXTURE_2D);
        param(GLES30.GL_TEXTURE_2D, GLES30.GL_LINEAR_MIPMAP_LINEAR);
        b.recycle();
    }

    private static void letras(Canvas c, Paint t, String s, float alto, float ancho, float y) {
        t.setTextSize(alto); t.setTextScaleX(1);
        t.setTextScaleX(Math.min(1.15f, ancho / t.measureText(s)));
        c.drawText(s, 300, y + alto * 0.36f, t);
    }

    /** El resplandor de cada luz encendida: solo se ve mirándola de frente. */
    private void destellos() {
        GLES30.glUseProgram(progDestello);
        GLES30.glBindVertexArray(vaoPlano);
        GLES30.glDisable(GLES30.GL_DEPTH_TEST);
        GLES30.glEnable(GLES30.GL_BLEND);
        GLES30.glBlendFuncSeparate(GLES30.GL_ONE, GLES30.GL_ONE, GLES30.GL_ZERO, GLES30.GL_ONE);   // el resplandor suma luz, no tapa
        GLES30.glUniformMatrix4fv(u(progDestello, "pv"), 1, false, PV, 0);
        nodo(5);
        float[] c = new float[4], r = new float[4];
        for (float[] h : datos.destellos) for (int lado = 1; lado >= -1; lado -= 2) {
            if (lado < 0 && h[3] == 0) continue;
            int l = (int) h[0];
            if (l == GIRO_D && lado < 0) l = GIRO_I;
            if (brillo[l] < 0.01f) continue;
            c[0] = h[1]; c[1] = h[2]; c[2] = h[3] * lado; c[3] = 1;
            if (h[8] == 1) { Matrix.multiplyMV(r, 0, M, 0, c, 0); System.arraycopy(r, 0, c, 0, 3); }
            float mx = Math.signum(c[0]), mz = Math.abs(c[2]) > 0.3f ? Math.signum(c[2]) * 0.45f : 0, ml = (float) Math.hypot(mx, mz);
            float hx = ojo[0] - c[0], hy = ojo[1] - c[1], hz = ojo[2] - c[2], hl = (float) Math.sqrt(hx * hx + hy * hy + hz * hz);
            float f = Math.max((mx * hx + mz * hz) / (ml * hl), 0.62f * paso(0.8f, 0.97f, hy / hl));
            f = paso(0.05f, 0.75f, f) * brillo[l] * (l == COLA ? 0.35f : 0.8f);
            if (f <= 0.003f) continue;
            int forma = l == AUX_BORDE ? 1 : l == BARRA ? 2 : 0;
            boolean dia = forma == 0 && Tono.claro();
            if (dia) f = Math.min(1, f * (l == COLA ? 2.2f : l == FRENO || l == TERCERA || l == GIRO_I || l == GIRO_D ? 1.25f : 0.95f));
            GLES30.glUniform1f(u(progDestello, "claro"), dia ? 1 : 0);
            GLES30.glBlendFuncSeparate(GLES30.GL_ONE, dia ? GLES30.GL_ONE_MINUS_SRC_ALPHA : GLES30.GL_ONE, GLES30.GL_ZERO, GLES30.GL_ONE);
            if (forma == 0) GLES30.glDisable(GLES30.GL_DEPTH_TEST); else { GLES30.glEnable(GLES30.GL_DEPTH_TEST); f = Math.min(1, f * 1.25f); }   // a estos los tapa lo que sobresalga más de 1.3 cm, como la visera del faro
            GLES30.glUniform1f(u(progDestello, "forma"), forma);
            GLES30.glBlendEquation(forma == 2 ? GLES30.GL_MAX : GLES30.GL_FUNC_ADD);   // la barra no suma: así sale su amarillo puro, sin aclararse
            GLES30.glUniform3f(u(progDestello, "c"), c[0], c[1], c[2]);
            if (forma == 0) GLES30.glUniform2f(u(progDestello, "t"), h[4] / 2 * P[0] * (dia ? 1.15f : 1), h[4] / 2 * P[5] * (dia ? 1.15f : 1));
            else GLES30.glUniform2f(u(progDestello, "t"), (forma == 1 ? 0.0705f : 0.2447f) + ALCANCE, (forma == 1 ? 0.0705f : 0.0075f) + ALCANCE);
            GLES30.glUniform4f(u(progDestello, "col"), h[5], h[6], h[7], f);
            GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4);
        }
        GLES30.glDisable(GLES30.GL_DEPTH_TEST);
        GLES30.glBlendEquation(GLES30.GL_FUNC_ADD);
        GLES30.glDisable(GLES30.GL_BLEND);
    }

    // ======================= pausa =======================
    private float nitidez = 1f;
    private int lentos;

    /** Empieza con la mejor nitidez y la baja un paso si, moviéndose, no llega a unos 24 cuadros por segundo. Queda recordado. */
    private void medirFluidez(boolean sigue) {
        lentos = sigue && fps > 0 && fps < 24 ? lentos + 1 : 0;
        if (lentos < 3 || nitidez <= 0.8f) return;
        lentos = 0;
        final float n = 0.8f;
        post(new Runnable() { public void run() { ponerNitidez(n); ctx.getSharedPreferences("carro3d", Context.MODE_PRIVATE).edit().putFloat("nitidez3", n).apply(); } });
    }

    private void ponerNitidez(float n) { nitidez = n; if (getWidth() > 0) getHolder().setFixedSize(Math.round(getWidth() * n), Math.round(getHeight() * n)); }

    @Override protected void onSizeChanged(int w, int h, int w0, int h0) { super.onSizeChanged(w, h, w0, h0); getHolder().setFixedSize(Math.round(w * nitidez), Math.round(h * nitidez)); }

    private boolean dormido = true;
    private volatile boolean tapado;
    void dormir() { if (!dormido) { dormido = true; onPause(); } }
    void despertar() { if (dormido) { dormido = false; antes = 0; onResume(); requestRender(); } }
    /** Deja de dibujar y cierra las puertas de golpe, sin soltar lo ya cargado. */
    void reposar() { dormir(); synchronized (this) { java.util.Arrays.fill(metaPuerta, 0); java.util.Arrays.fill(abre, 0); } }
    void setTapado(boolean si) { tapado = si; if (!si) requestRender(); }

    private static float paso(float a, float b, float x) { float k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); }

    String resumen() {
        return "Carro 3D: " + (error.isEmpty() ? "" : "ERROR " + error + " · ") + "lectura " + msCarga + " ms · visible a los " + msPrimero + " ms · " + fps + " cuadros por segundo · " + dibujados / 1000 + " mil triángulos · nitidez " + nitidez + "\n" + gpu;
    }
}
