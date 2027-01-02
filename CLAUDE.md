# Órbita Launcher — contexto del proyecto

> Nombre de la app: **Órbita Launcher** (antes "RAV4 Launcher"). La app NO debe mencionar el modelo del auto. Se mantienen internos: paquete de código `pe.radio.rav4` (el `applicationId` de las dos versiones es `pe.radio.rav4.lite`, ver "Una sola app"), prefs `rav4`, `window.RAV4` (compatibilidad). Carpeta en USB: `OrbitaLauncher/`. APKs: `OrbitaLauncher.apk`, `OrbitaVolumen.apk`. El Release ya NO publica la copia `RAV4Launcher-*.apk`: las versiones ≤ 1.3.60 no se auto-actualizan, hay que instalar una vez a mano.

Launcher (pantalla de inicio) personalizado para una **autorradio Android china**, montada en un
Toyota RAV4 2013 (4ª gen, XA40), color gris. El dueño es desarrollador backend / DevSecOps,
sin experiencia en UX/UI, por lo que la interfaz debe quedar clara y pulida.

## REGLA: si hay dudas, PREGUNTAR antes de hacer
Si un pedido se puede entender de más de una forma (ej. "temas con React Native" ≠ "pantallas de prueba de rendimiento"),
**preguntar al usuario antes de empezar**, con opciones concretas. No suponer ni reinterpretar el pedido. Ya pasó que se
hizo algo distinto a lo pedido y se perdió mucho tiempo.

## Idioma
- Toda comunicación con el usuario y los textos de la app van en **español**.
- Código y nombres de variables en inglés o español indistinto; comentarios en español.

## La radio (muy importante — no es la que dice ser)

| Dato | Lo que muestra | Lo real |
|------|----------------|---------|
| Android | 14 | **Android 10 (API 29)** — la versión 14 es un maquillaje del fabricante |
| RAM/ROM | 8 GB / 128 GB | Probablemente exagerado (valor redondo falseado) |
| SoC | — | **Unisoc UIS8581A**, 8 núcleos, placa `uis8581a2h10` |
| Fabricante | — | **NWD**, plataforma **K4811** (`ro.nwd.platform.name`) |
| Pantalla | — | **1280×800**, horizontal, densidad 160 dpi (~14") |
| Marca build | — | `SPRD` / `NWD`, `ro.product.nwd.customer=K4811_NWD_S212851` |

Trae apps de benchmark (CPU-Z, AnTuTu, AIDA64…) preparadas para mostrar datos falsos.

### Hechos clave de hardware/software
- **GPS**: existe y está activo (`gps` provider enabled). La velocidad se saca por GPS.
- **WiFi y Bluetooth**: sí tiene, aunque el dueño creía que no.
- **USB en modo dispositivo (ADB por cable)**: **bloqueado por firmware** (`ro.boot.enable_usb1=0`,
  `adbd` detenido, `ro.secure=1`). El puerto USB queda fijo en modo host. Por eso no se puede
  conectar la radio a una PC por ADB. Cambiar "USB mode" en Opciones de desarrollador NO lo activa.
- **Launcher por defecto**: `com.android.launcher`, fijado por `persist.nwd.launcher.default`.
  Puede volver al original al reiniciar; el usuario ya lo dejó por defecto manualmente.
- **CAN bus**: la radio recibe datos del auto. App `com.nwd.can.setting` ("Datos del automóvil").
- **Proyección de teléfono**: ZLINK (`com.zjinnova.zlink`) con CarPlay + Android Auto + mirroring.
- El usuario **tiene el ZIP del firmware y sabe restaurarlo**, así que acepta operaciones de riesgo.

## Hallazgos del análisis de las APK del sistema (ver FINDINGS.md)

Las apps del sistema se exportan con la app "Radio Diagnóstico" (ver `../radio-diagnostico/`)
y se descompilan con `jadx`. Hallazgos que ya se usan en el launcher:

1. **Volumen real (resuelto):** la radio NO usa el volumen estándar de Android. El volumen vive en
   `Settings.System` bajo `mcu_system_volume` (escala **0–40**, máx en `mcu_max_volume`). Se cambia
   con el broadcast `com.nwd.action.ACTION_REQUEST_SET_SYSTEM_VOLUME` + extra int `extra_volume`.
   Descubierto en `com.nwd.setting.service` (SettingManager.java).
2. **Voltaje de batería (en vivo):** se pide con broadcast `com.nwd.action.ACTION_QUERY_CAN_BATTERY_VOLTAGE`
   y la radio responde con `com.nwd.action.ACTION_CAN_BATTERY_VOLTAGE` + extra int `extra_voltage_value`
   (voltaje × 10, ej. 126 = 12.6 V). Visto en systemui BatteryVoltageController + SettingManager.
3. **Desinstalar apps como root:** `com.nwd.kernel` (KernelService) escucha
   `com.nwd.action.ACTION_SILENT_UNINSTALL_APK` + extra string `pack_name`. Escribe el comando en
   `/cache/nwdcommand.cmd` y un demonio del firmware lo ejecuta COMO ROOT (`pm uninstall <pkg>`).
   Solo registrado en Android < 11 → funciona en nuestra radio (Android 10). Responde con
   `...ACTION_SILENT_UNINSTALL_APK_RESULT` + extra `result` ("1"=ok, "2"=fallo).
   El launcher lo usa en el menú de cada app, con lista de apps protegidas.

## Arquitectura del launcher

Proyecto Android compilado con **Gradle** vía `./build.sh` (incluye React Native y Flutter; ver "Interfaces compiladas").
SDK en `/opt/homebrew/share/android-commandlinetools`, Java 17 de Homebrew. minSdk 21, targetSdk 28.

Código Java en el paquete `pe.radio.rav4`:
- `HomeActivity.java` — toda la lógica: layouts de los 5 temas, dock, cajón de apps, centro de
  control, ajustes, GPS/viaje, volumen NWD, batería, desinstalar, gestos.
- `Theme.java` — paletas de color por tema y modo (claro/oscuro/auto), íconos squircle, fondos.
- `Views.java` — vistas dibujadas a mano: velocímetro (Gauge), gráfico (Spark), detector de
  gestos (GestureFrame), fondos de pantalla (Wallpaper).
- `WebHome.java` — la interfaz web (ver abajo): WebView + puente JS `Radio`.
- `CanBridge.java` — lee el bus CAN por el servicio AIDL de `com.nwd.can.setting` (ver FINDINGS.md → Bus CAN)
  y graba todo en `RAV4Launcher/can_<fecha>.txt` en el USB para analizarlo en el Mac.
- `SettingsActivity.java` — ventana "Ajustes Launcher" (tema, apariencia, interfaz, permisos, actualización).
- `Updater.java` — "Buscar actualización" (⚙ Ajustes → Sistema): lee el último Release de GitHub,
  compara su tag con `versionName`, descarga el APK y lo instala con `PackageInstaller`. La primera vez
  Android pide permitir "instalar apps de esta fuente". El CI pone `versionCode=100+run_number` y
  `versionName` = tag; el build local queda en `1.3-local` (versionCode 100).

### Dos interfaces: Nativa y Web
⚙ Ajustes → **Interfaz: Nativa / Web (animada)** (pref `engine`). La nativa son los 5 temas en Java.
La **web** está en `assets/web/` (`index.html`, `app.css`, `app.js`) y se carga en un WebView:
- Los mismos 5 temas rehechos con efectos: aurora animada (Glass/Inicio), cielo que cambia con la
  hora con sol/luna/nubes/estrellas (Dusk), carretera neón cuya velocidad sigue a la del auto +
  velocímetro SVG con aguja (Cockpit), CRT + log en vivo + comando tecleándose (Terminal).
- **Sin panel lateral**: toda la configuración vive en la ventana aparte **"Ajustes Launcher"** (`SettingsActivity`,
  **100% nativa, sin WebView**), con ícono propio en la lista de apps y botón ⚙ en el dock. Al volver, el launcher
  compara `stamp` y solo se rearma si algo cambió. Gestos (nativa y web): **← abre las apps**; en Inicio ←/→ cambian
  de página. **No hay gesto hacia abajo ni centro de control** (se quitó del nativo para igualar al HTML).
- 6 temas: Terminal, Glass, Dusk, Cockpit, Inicio y **Auto · CAN** (vidrio líquido estilo iOS con íconos
  propios: puertas animadas, tacómetro, señales y registro en vivo del bus CAN para probar qué llega).
- **Todo configurable** desde el Panel: modo Oscuro/Claro/Automático con **horas configurables**
  (`darkFrom`/`darkTo`), color de acento, reloj 12 h (por defecto) / 24 h, efectos y **opciones propias de cada tema**
  (`THEMES.x.opts`, guardadas como `t.<tema>.<clave>` y expuestas en CSS como `data-o-<clave>`).
- Efectos Altos / Suaves / Ninguno; si la radio no llega a ~35 fps se bajan solos una vez.
- Puente `window.Radio` (WebHome.Bridge): `state()` JSON (GPS, viaje, voltaje, volumen, brillo,
  wifi/bt), `apps()`, `launch`, `appMenu` (diálogo nativo), `setVolume`, `setBrightness`, `media`,
  `open`, `toggle`, `pref/setPref` (SharedPreferences con prefijo `web.`), `checkUpdate`, `useNative`.
  El WebView solo carga `file:///android_asset/` para que ninguna web externa toque el puente.
- **Rendimiento (la radio es lenta, ya pasó que los toques tardaban 5–15 s)**: las llamadas JS→Android son
  síncronas y bloquean la página, así que el puente **solo devuelve copias en caché** (`WebHome` arma `state`/`can`
  en un hilo aparte cada 500 ms). Nada de leer sensores/archivos en cada consulta (CPU cada 15 s, perfil CAN cada 10 s).
  En CSS: sin `filter: blur` en fondos (la aurora usa degradados radiales) y `backdrop-filter` solo con Efectos "Altos";
  por defecto los efectos son "Suaves".
- **Arranque rápido**: el tema de la actividad (`@style/Rav4`) tiene como fondo de ventana `res/drawable/splash.xml`
  (fondo oscuro + foto del RAV4): Android lo pinta antes de que corra nuestro código. Luego `WebHome` muestra un
  reloj nativo y **recién en el cuadro siguiente crea el WebView** (crearlo bloquea varios segundos). Cada arranque
  se registra paso a paso en `RAV4Launcher/arranque.txt` (memoria interna y USB) para medir en la radio real.
- `WebHome` quita el reloj con fundido cuando
  la página llama `Radio.ready()` (primer cuadro). La lista de apps se arma en segundo plano (solo nombres) y se
  rehace solo al instalar/quitar apps (broadcast de paquetes) o al fijar/ocultar, no en cada vuelta a Inicio.
  Los íconos se sirven por `https://rav4.local/icon/<clave>?v=<lastUpdateTime>` (shouldInterceptRequest, caché en
  `cache/icons`), en paralelo. El Panel se arma recién al abrirlo (barra de carga) y los permisos al final.
  El servicio CAN se conecta solo cuando la página lo pide. El Panel muestra los tiempos de arranque medidos.
- **Arranque sin animaciones**: `app.js` fuerza `effFx()="off"` mientras `booting` es true (las animaciones son lo
  que pone lenta la radio al iniciar). Se reactiva el `fx` guardado a los 2.5 s o al primer toque (lo que ocurra
  antes), con `applyLook()` + `initParticles()`.
- **Congelar al tocar**: `pointerdown` añade `body.freeze` (pausa las animaciones de fondo vía CSS y salta el dibujo
  de partículas); `pointerup`/`pointercancel` lo quitan 650 ms después **solo si no hay una hoja abierta**. Mientras el cajón de
  apps (o cualquier `.sheet`) está abierto, las animaciones de fondo quedan detenidas; se reanudan al cerrarlo.
- **Permisos**: Android no permite "permiso total". Ajustes Launcher → Permisos
  pide **todos** los útiles (lista `SettingsActivity.PERMS` con su "para qué"): ubicación, almacenamiento, micrófono,
  cámara, teléfono/contactos, ajustes del sistema, instalar apps, notificaciones (`MediaListener`), mostrar encima,
  acceso de uso, sin optimización de batería, no molestar y launcher predeterminado. Sin accesibilidad ni admin
  del dispositivo (control total, sin uso aquí). "Conceder todos" pide cada uno una vez por recorrido,
  abre la pantalla de cada uno que falte y continúa solo al volver (`SettingsActivity.startPermWizard`).
- Íconos de apps **siempre solos**, el ícono real de cada app sin placa ni contorno, en web y en nativo
  (`HomeActivity.icon()` devuelve el drawable tal cual). Dock del Cockpit **centrado verticalmente**.
- **Compatibilidad**: el WebView de la radio puede ser Chrome ~74 → nada de `?.`, `??`, `:is()`,
  `inset`, `clamp()/min()`, `aspect-ratio`, ni `gap` en flex (en grid sí).
- Probar en el Mac: abrir `assets/web/index.html` en Chrome (usa un simulador). Parámetros:
  `?theme=cockpit&kmh=90&panel=1&drawer=1&fx=low&mode=light&door=0&shot=1` (`shot` congela animaciones para capturas).
  Capturas del README: `docs/img/` (Chrome headless, ver README).

### Temas (⚙ Ajustes del launcher → Tema, o centro de control → Tema)
1. **Terminal** — estilo consola: monoespaciado, telemetría, gráficos, datos técnicos.
2. **Glass** — estilo Mac/iPhone: barra de menú arriba (hora y estado), **Dock flotante tipo macOS** a la izquierda
   (`Views.MacDock`, lupa al pasar el dedo, separador + Launchpad ▦), fondo propio de manchas de color (`Views.IosWall`)
   y widgets de vidrio con ícono de color en el título.
3. **Dusk** — fondo degradado, hora grande, tarjetas abajo (estilo Android Auto).
4. **Cockpit** — rehecho para quedar igual al de la interfaz web: carretera neón animada de fondo (`Views.CockpitRoad`),
   velocímetro con aguja, estela de velocidad y arco con degradado (`Views.CockpitGauge`), brújula (`Views.Compass`),
   y tarjetas Viaje / Batería (`Views.Bar`) / GPS / Música. Reemplazó al Cockpit viejo de tarjetas.
   Los 4 espacios de tarjetas se eligen en **Ajustes Launcher → Tema actual** (`cockpit.slot1..4`, `HomeActivity.cockSlot`):
   Viaje, Batería, GPS, Música, Rumbo + calle (Geocoder), Altitud y pendiente (`Views.Line`), 0–100 y fuerza G
   (`accel.best`), Accesos (ZLINK/CarPlay/mapas: solo los abre, no se pueden incrustar en una tarjeta), Controles, Reloj grande, Conectividad (red WiFi + señal, Bluetooth + equipo conectado; tocar abre los ajustes).
   Las mismas tarjetas se eligen en todos los temas (`<tema>.slotN`, `HomeActivity.addSlot`).
   **Arranque**: `playStartup()` corre al primer foco de la ventana (cuando ya se ve, no detrás del splash): barrido de
   aguja (curva de 1.9 s, `sweepCurve`), entrada de tarjetas y números desde cero. La tarjeta del velocímetro NO lleva
   entrada (si no, el barrido ocurre con la tarjeta invisible).
   Animaciones: barrido de aguja también en Glass/Dusk, números que ruedan (`anim.roll`), barra de voltaje viva,
   entrada de tarjetas (`anim.cards`, tarjetas marcadas con tag `R_CARD`).
5. **Inicio** — cuadrícula de íconos grandes con páginas (estilo pantalla de inicio iOS/CarPlay).

6. **Sonido** (solo nativo; en web cae a Cockpit) — visualizador circular (`Views.Spectrum`) con el audio real vía
   `android.media.audiofx.Visualizer(0)` (necesita RECORD_AUDIO + MODIFY_AUDIO_SETTINGS); si la radio no entrega audio
   (la radio FM/MCU no pasa por Android) se anima según `isMusicActive()` y el volumen. Volumen NWD grande con deslizador,
   "Sonando ahora" por MediaSessionManager (requiere acceso a notificaciones, `MediaListener`), espectro de barras
   (espacio `sound.slot1`).
   **Espectro global** (Tema actual → Espectro): estilos `spec.style` (Barras, Espejo, Onda, LED, Círculo, Anillos, Sol),
   colores `spec.colors` (Neón, Fuego, Océano, Matrix, Atardecer, Hielo, Oro, Arcoíris), sensibilidad `spec.gain`,
   **fondo** detrás de cualquier tema `spec.bg` + `spec.bgStyle` + `spec.bgAlpha`, y tarjeta "Espectro de audio" en
   todos los temas. Todos los `Views.Spectrum` salen de `HomeActivity.newSpec()` y reciben el mismo audio (`specs`).
- **Estilos de espectro (17)**: Barras, Espejo, Desde el centro, Onda, Montañas, LED, Ciudad, Círculo, Anillos, Sol, Gota,
  Partículas, Osciloscopio, Vúmetros, **Solo bajos · parlante**, **Solo bajos · barras**, Pulso (`Views.Spectrum`).
- **Estado bajo el velocímetro** (`HomeActivity.updateDriveState`, todos los temas): Estacionado (0 km/h, aunque no haya
  GPS) / En marcha / Acelerando ▲ / Frenando ▼ (fuerza G por GPS) + rumbo. Al acelerar el velocímetro brilla y salen rayas;
  al frenar brilla en rojo (`setAccel` → `drawAccelGlow`). Probar en emulador: `adb emu geo fix <lon> <lat> 10 8 <nudos>`.
- **Acelerar estacionado** (todos los temas): mantener el dedo **más de 3 s** en el velocímetro con 0 km/h sube la aguja como un motor
  (brillo + carretera) y al soltar baja (`HomeActivity.revOnTouch`/`revTick`). En marcha no hace nada (aviso). Las demás
  tarjetas funcionan siempre.
- **Intensidad de tarjetas** (Ajustes → General → Apariencia): `card.alphaDark` / `card.alphaLight` (10–100 %, int). Se
  aplica en `Theme.fromPrefs` escalando el alfa de `P.panel` (`Theme.scaleAlpha`) y en `HomeActivity.cCard()` → todos los temas.
- **Difuminado focalizado** (Ajustes → General → Apariencia → "Resaltar textos sobre el fondo", `focus.mode` auto/soft/strong/off):
  sin desenfoque real (Android 10 no lo tiene y sería lento con fondos animados). Halo con `setShadowLayer` en cada TextView sin fondo
  + disco radial detrás de los velocímetros (`Views.drawFocus`). Auto: se activa si tarjetas < 70 % o fondo animado/foto.
- **Respaldo y restauración** (Ajustes → Sistema, `Backup.java`; botones fijos "Guardar respaldo ahora" y "Restaurar respaldo…", este último lista los respaldos y permite elegir un .json de cualquier carpeta): .json con todas las prefs tipadas + `files/icons` +
  `files/bg.jpg` en base64; en `files/respaldos` y en `RAV4Launcher/respaldos` del USB. Restaurar guarda antes un respaldo
  automático. Probado en emulador (guardar → cambiar tema → restaurar).
- Tarjeta **Conectividad**: WiFi, Bluetooth y **Compartir internet** (punto de acceso por reflexión; toca → TetherSettings).
- **Fondo de pantalla global** (Tema actual → Fondo, todos los temas): `bg.kind` = theme (el del tema) / spectrum /
  ios (manchas) / road (carretera neón) / ondas / noche / atardecer / rav4 / color (`bg.color`) / gradient (`bg.color2`) /
  photo (`files/bg.jpg`, elegida de galería/USB) + velo `bg.dim` 0–80 %. Con fondo propio, Cockpit y Sonido no dibujan
  el suyo (`HomeActivity.addCustomBackground`).
- Sin música el espectro queda **quieto al instante** (FFT en silencio y `!isMusicActive()` → ceros; caída rápida).
- **Volumen sin la ventana de la radio**: la ventana la dibuja `com.nwd.setting.service` (ToastPanel) y SOLO si
  `Settings.System show_toast_panel == 0` (las apps de NWD lo ponen en 1 cuando están delante). Android 10 no deja
  escribir esa clave a apps con targetSdk ≥ 23 → app ayudante **RAV4 Volumen** (`helper/`, `pe.radio.rav4.vol`,
  targetSdk 22, la compila `build.sh` y va en el Release como `RAV4Volumen.apk`). El launcher le manda `QUIET`
  (explícito, `FLAG_INCLUDE_STOPPED_PACKAGES`), ella pone 1 y a los ~2 s vuelve a 0 (alarma exacta). Hay que abrirla una
  vez tras instalarla. Sin ayudante se usa `ACTION_HIGHTEMP_TRIGGER` y luego la vía normal. El actualizador solo toma
  assets `RAV4Launcher*.apk`.

Fondo configurable (solo Cockpit/Inicio): Ondas, Noche, Atardecer, Mi RAV4 (foto del auto).

### Gestos (interfaz nativa)
- Deslizar ← : abre el cajón de apps (en tema Inicio ←/→ cambian de página).
- **No hay centro de control** (gesto hacia abajo eliminado, igual que en el HTML). Config en "Ajustes Launcher".

### Reglas de UX acordadas con el usuario
- Brillo: **nunca por debajo del 18 %** (`MIN_BRIGHTNESS=46/255`). Por debajo la pantalla se apaga.
  El launcher lo vigila cada segundo y lo corrige lo haya bajado quien lo haya bajado.
- **Brillo automático por tramos** (Ajustes Launcher → Brillo automático): pref `autobright` on/off y
  `autobright.bands` = "hora:porcentaje,.." (ej. "7:90,19:55,22:25"). El tramo vigente es el de mayor hora ≤ ahora
  (envuelve medianoche). Forma `autobright.shape`: **Arco suave** (`curve`, interpolación coseno entre puntos, `Views.brightAtF`) o Escalones (`steps`). `HomeActivity.applyAutoBrightness` lo aplica al cambiar de tramo (un ajuste manual dentro
  del mismo tramo se respeta); nunca baja del 18 %.
  **La radio pisa el brillo**: `com.nwd.setting.service` (BackLightManager) restaura su brillo día/noche guardado al
  arrancar/encender el auto (con `setTemporaryBrightness`), a veces segundos después del launcher. Por eso
  `HomeActivity.brightGuard()` impone el horario durante 3 min tras arrancar, volver al launcher, despertar (hueco
  >15 s entre ticks), SCREEN_ON o broadcasts NWD (`ACTION_BACKLIGHT_SWITCH_CHANGE`, `ACTION_MCU_STATE_CHANGE`,
  `ACTION_INIT_FINISH`, `ACTION_ILL_STATE_CHANGE` = faros). Además se envía `com.nwd.action.ACTION_SET_BRIGHTNESS`
  + `extra_brightness` (0–100) para que la radio guarde ese mismo valor. Editor **táctil grande** (`SettingsActivity.BandGraph`, 440 dp):
  arrastrar un punto (↕ brillo, ↔ hora), tocar un espacio vacío agrega un tramo, mantener presionado lo borra.
  **Anti-parpadeo (bug real en la radio)**: al recibir `ACTION_SET_BRIGHTNESS` la radio pasa el % a su escala y escribe OTRO
  valor; si el launcher lo corregía cada segundo, el brillo subía y bajaba (parpadeo). Ahora: la protección NO se alarga si
  ya está activa, máx. 3 correcciones separadas 5 s, la orden a la radio solo en la 1.ª, y si en la transición suave otro
  cambia el brillo (`lastWritten`) se respeta. Nunca escribir el brillo en cada tick sin límite.
- **Ajustes Launcher en pestañas**: General · Brillo · Apps · Permisos · Sistema (tocar o deslizar ←/→). Corre en su propia
  tarea (`taskAffinity` aparte): sin eso, abrirlo desde el cajón solo traía el launcher al frente y "no abría".
- Brillo: deslizador de brillo actual, perfiles rápidos (Día brillante / Equilibrado / Nocturno), "Aplicar ahora" y
  transición suave entre tramos (`autobright.fade`, ~30 s). Cajón: opacidad del fondo 1–100 % (`drawer.alpha`).
  Cambiar ícono: botón "Cambiar ícono" en cada app (pref `icon.<clave>` = PNG 192 px en `files/icons`).
- **Modo claro en todo lo nativo**: el Cockpit toma sus colores del modo (`Views.fg()`, `HomeActivity.cTxt/cDim/cCard`)
  y Ajustes Launcher arma su paleta con `Theme.fromPrefs` (`SettingsActivity.palette()`); si cambia el modo se recrea.
  Nada de colores oscuros fijos.
- **Configuración global**: tema, modo y acento usan las mismas claves (`theme`, `mode`, `accent`) en la interfaz
  nativa y en la web (`WebHome.globalKey`); las horas del modo automático (`web.darkFrom/To`) valen para ambas.
  Auto · CAN en nativo se muestra como Cockpit. Nada de configuraciones separadas por interfaz.
- El cajón de apps: íconos **grandes y reales (sin placa)**, **páginas horizontales de 6×3** con puntos (nada de scroll
  vertical). Con el cajón abierto: ← página siguiente, → anterior; en la primera página → lo cierra.
- Ocultar/mostrar apps desde **Ajustes Launcher → Apps** (lista con botón Visible/Oculta; escribe el set `hidden`).
- Nada de círculos en los íconos (fue un rechazo explícito).
- **REGLA: los íconos de apps NUNCA llevan fondo, placa, círculo, squircle ni contorno**, en ningún tema (nativo ni web),
  tampoco en temas nuevos. Siempre el ícono real tal cual (`HomeActivity.appIcon(r)` / `<img>` sin fondo en `.app .ic`).
  Nada de `Theme.squircle`/`Theme.circle` ni `iconBg` para íconos de apps. Las etiquetas tampoco llevan fondo (usar sombra).
- Controles y apps empiezan por la **izquierda**, lado del conductor.
- Hora en **12 h con AM/PM por defecto** (pref compartida `web.clock` = "12"/"24"; nativa y web). Los registros técnicos (CAN, log) usan 24 h.
- No copiar íconos de marcas (Apple, Google, Volkswagen): se usan los íconos reales de cada app.

## Una sola app para Android: completa y Lite
- Las dos tienen `applicationId` **`pe.radio.rav4.lite`**, la misma firma y el mismo versionCode por Release: se pasa de una a otra instalando
  el APK encima. Se eligió ese nombre porque el firmware de la radio (zip 006) ya trae la Lite como app de sistema y la pone por defecto. **No cambiarlo.**
- Android no deja instalar un versionCode menor: para cambiar de versión, usar los dos APK del mismo Release (o uno más nuevo).
- Las dos piden **exactamente los mismos permisos** (`build.sh` lo comprueba y falla si no). Hay 6 de app privilegiada (instalar/desinstalar sin
  preguntar, ajustes seguros, reiniciar, cerrar apps, control de música): Android los ignora mientras la app no venga en `/system/priv-app`.
  Con `INSTALL_PACKAGES` concedido, "Buscar actualización" instala sin confirmar.
- **Arranque temprano** (`android:directBootAware` en las dos actividades de inicio): la radio abre el launcher antes de que Android desbloquee los
  datos del usuario. Sin esto entraba primero el launcher de fábrica. En ese momento las prefs normales lanzan excepción: Lite usa
  `createDeviceProtectedStorageContext()`; la completa solo muestra el splash (`early`) y se recrea con `ACTION_USER_UNLOCKED`.
- La completa instalada con el paquete viejo (`pe.radio.rav4`, ≤ v1.3.73) no se actualiza a esta: hay que desinstalarla (guardar respaldo antes).

## Órbita Lite (`lite/`, APK aparte `OrbitaLite.apk`)
Segunda versión pedida por el usuario: **solo el Cockpit (más el tema de prueba Auto · OBD), sin configuraciones, para abrir lo más rápido posible**.
- Paquete `pe.radio.rav4.lite`, el mismo que la completa: se instala encima de ella y al revés. Java puro, sin
  AndroidX/Kotlin/WebView/RN/Flutter; se compila sin Gradle (`lite/build.sh`: aapt2 + javac + d8, ~40 KB). La llama `build.sh`.
- Trae: carretera neón, velocímetro con barrido inicial, brújula, tarjetas fijas Viaje / Batería / GPS / Música, dock
  (proyección + cámara 360) y cajón 6×3 (← abre; dentro ←/→ página; en la 1.ª → cierra). Solo modo oscuro, reloj 12 h.
- Funciones automáticas: brillo mínimo 18 %, brillo por horario fijo (`7:90,19:55,22:25`, curva) con la misma protección
  anti-parpadeo, y "Buscar actualización" (botón en el cajón; `Upd.java`, deja elegir Lite o Completa).
- **Tema "Auto 3D"** (botón arriba a la derecha): `Carro3D.java` dibuja el carro con OpenGL ES 3 directo (sin WebView ni librerías) y `Tablero.java` los datos encima;
  El modelo es `lite/assets/carro.bin`, con sombras y reflejos ya calculados: se genera con `cd auto3d && npm run nativo`
  (`exportar.ts`; si cambia el formato, cambiarlo también en `Carro3D.java`). Tiempos y cuadros por segundo reales: en `obd.txt`, cada minuto.
- **Botón Demo** (`Demo.java`): TEMPORAL, pedido por el usuario para ver el tema sin adaptador. Quitarlo cuando ya use los datos reales.
- **Pantalla limpia (pedido del dueño)**: sin «Todos los datos», «Registro» ni «Adaptador»; solo un ícono OBD2 si no hay conexión. No volver a ponerlos, tampoco la lista de Bluetooth.
- **Datos del carro** (el tema elegido se recuerda en la pref `auto`): puertas, luces, seguros, palanca,
  aire, etc. leídos con el adaptador OBD2 Bluetooth (Vgate iCar Pro 2S, ELM327). `Obd.java` = conexión y decodificación (protocolo portado de
  `../rav4-scanner`: `servidor/elm.ts`, `servidor/motor.ts`, `compartido/can.ts`); `Auto.java` = pantalla.
  - **Para que el adaptador no se apague**: una sola conexión siempre abierta y nunca callada (escucha `ATMA`; con el carro apagado pide `ATRV` cada
    pocos segundos) y reconexión sola (cada 2 s, luego 8 s). Admite **una sola conexión**: al volver al Cockpit se suelta.
  - Con el carro apagado no se le pregunta nada al carro, solo al adaptador. Usa Bluetooth clásico (`V-LINK`); `IOS-Vlink` es solo para iPhone.
  - Registro: solo en el archivo `Android/data/pe.radio.rav4.lite/files/obd.txt` (en el USB si hay uno puesto).
  - En el emulador no hay Bluetooth: `Obd` se conecta por TCP a `10.0.2.2:35000`; ahí se expone `enlaceSimulado` de `../rav4-scanner/servidor/simulador.ts`.
- Las vistas (`Gfx.java`) son copia liviana de `Views` (Road/Gauge/Compass/Bar). Si se cambia el Cockpit, copiar a mano.
- En el emulador abre en ~0.3 s (`am start -W`). Permisos: ubicación y "modificar ajustes del sistema" se piden una vez.

## Tema Auto 3D (interfaz Web) y vista previa en el navegador
- **Vista previa**: `cd auto3d && npm install && npm run vista` → http://localhost:4180. Muestra los archivos reales de `assets/web` a 1280×800 con controles
  (velocidad, palanca, puertas, luces, contacto, día/noche, recorrido completo) y recarga sola al guardar. Lo que el usuario escribe en
  "¿Qué quieres cambiar?" queda en `auto3d/vista/notas.md` (no se versiona): **leerlo antes de seguir con el diseño**.
- **El modelo 3D NO vive aquí**: está en el repositorio privado `../rav4-model` (modelos `estandar` y `custom`; el custom se construye sobre el estándar) y lo comparten
  este proyecto y `../rav4-scanner`. Aquí solo hay una referencia (dirección + commit, en
  `auto3d/package-lock.json`): nunca copiar su código ni meter un repositorio dentro de otro. Los cambios del carro se hacen allá y se suben; `build.sh`, `lite/build.sh` y
  `npm run vista` traen **siempre** el último commit antes de empezar (a mano: `cd auto3d && npm run modelo`), y eso también rehace
  `assets/web/auto3d.js` y `lite/assets/carro.bin` (esos dos sí se versionan: el CI no tiene acceso al repositorio privado). Qué carro se usa: `auto3d/src/modelo.ts`.
  Va con el logo de la marca (pedido del dueño para el carro 3D; las letras del portón no se exportan a Lite). Hoy usa el **custom** (el carro del dueño); la placa va en blanco a propósito: el repositorio es público.
  Para congelar el modelo, crear `auto3d/modelo-fijo.txt`; al borrarlo se vuelve a traer lo último. Al exportar se simplifica (1.4 mm por fuera, 0.9 en ruedas, 12 en el forro): el custom original pasa de 680 mil triángulos. La escena y la cámara (`auto3d/src/escena.ts`) son propias de cada proyecto.
- El WebView de la radio es Chrome 80: lo que le falte va en `auto3d/src/compat.ts`.
- Los datos llegan por `Radio.auto()` = `{fase, mensaje, v}` con las mismas claves que `Obd.v`. **Falta** ese método en `WebHome` (hoy solo existe en el simulador)
  y medir en la radio cuánto tarda en armarse y a cuántos cuadros por segundo va.

- **Dibujo en Lite** (`Carro3D.java` + `exportar.ts` + `visto.mjs`): lunas opacas (polarizado 5 %), menos el **parabrisas, que es claro** y deja ver asientos, timón y tablero (pedido del dueño); atrás se ven los hilos del desempañador **tal cual el modelo** (no engrosarlos ni cambiarles el color; no se simplifican al exportar).
  El parabrisas lleva tapasol de 20 cm y refleja el estudio (modo 4 del dibujo en `Carro3D`). **Faros redondos**: tres modos (apagados, contorno, fuerte); van **siempre en contorno**, que es como los lleva el dueño. Piensa conectar un Arduino a la radio para saberlo en tiempo real: solo hay que llamar a `Carro3D.ponerFaros`. La barra led va siempre encendida, en amarillo puro `#FFFF00` (los redondos llevan otro amarillo, no igualarlos). El resplandor de ambos llega solo a 2 cm (`Carro3D.ALCANCE`, pedido del dueño). **Luz de posición**: el bloque blanco estriado junto a la parrilla; el ámbar de la esquina no se enciende. Pintura: **gris oscuro** casi neutro (`#47474c` en `exportar.ts`, comparado con `rav4_recorte_original.png`) y con pocos reflejos, para que el capó y el techo no se vean claros; con todo cerrado se dibuja
  únicamente lo que se ve desde el ángulo actual (lista precalculada, 24 rumbos × 4 alturas) y con algo abierto, todo. Dibuja a 1.5× y baja solo si no llega a 24 cuadros por segundo.
- **Ver Lite en el navegador**: emulador encendido + `npm run vista` → http://localhost:4180/radio.html (pantalla real a ~40 cuadros por segundo, se puede tocar y arrastrar; `vista/emulador.mjs`).
- Al exportar hay que respetar los colores por punto del modelo (los rines traen sombras pintadas) y en ruedas y repuesto descartar las caras de atrás: sin eso salen manchas.

- **Sin GPS (pedido del dueño)**: en Lite la velocidad, el viaje y el motor salen del adaptador OBD2; la conexión (`Lite.obd`) está siempre abierta, también en el Cockpit. Sin dato se muestra «–», nunca
  un cero inventado. `ACCESS_COARSE_LOCATION` queda solo porque Android lo exige para buscar equipos Bluetooth. **Falta quitarlo de la Completa** (ya no tiene el permiso, pero sus 5 interfaces aún muestran GPS).
- **Aviso de puertas encima de otras apps** (`Aviso.java`): recuadro oscuro transparente con el carro 3D cuando se abre una puerta y el launcher no se ve. Necesita «Mostrar sobre otras apps». Se prueba en
  Auto 3D → Demo → «Probar el aviso de puertas» (abre a los 5 o 15 s y cierra 5 s después). Se oculta sin destruirse: así sale al instante (y destruir su contexto OpenGL tumba el emulador con `-gpu host`).
- **Puertas al instante** (`Obd.trabajar`): nunca dejar de oír el mensaje 620; los demás se buscan con filtros que también lo dejan pasar y las preguntas van de a una. El registro anota cada minuto la mayor espera.

### Datos del dueño: `configuracion.json` en la radio
- La placa se lee de `OrbitaLauncher/configuracion.json` (`{"placa": "ABC-123"}`) en la memoria de la radio (`Config.java`). Si un USB trae ese archivo, manda el del USB y se copia a la radio.
  Si no existe, la app lo crea vacío. Se relee al volver a Órbita y al poner un USB. Vacía = placa en blanco. Necesita el permiso de almacenamiento.
- **NUNCA escribir la placa real** en código, documentación, commits, capturas subidas ni APK: el repositorio es público. En la Mac está en `OrbitaLauncher/` (ignorado por git), listo para copiar al USB.
- `carro.bin` solo trae dónde van las placas; el número lo dibuja `Carro3D.placas`.

### Pantalla de Lite: decisiones del dueño
- Única pantalla: el carro 3D. Sin botón «Cockpit» (su código sigue porque se ve un instante al arrancar).
- **Las puertas abiertas NUNCA van en rojo**: conservan su pintura, con una franja de luz blanca muy leve. El aviso encima de otras apps dice solo «Puerta abierta».
- **Logo RAV4 pegado al borde de arriba, a la altura de la hora, centrado sobre el carro** (más abajo le estorbaba) (`Tablero`, `lite/res/drawable-nodpi/logo.png`): pedido del dueño, es el mismo que puso al encender la radio (`~/Documents/Radio_K4811_Mods/assets/boot_logo`). Toma el color de las letras: negro en los estilos claros, blanco en los oscuros. Es la excepción a no mencionar el modelo. Si el carro lo toca se desvanece, y vuelve 6 s después de quedar libre (`Carro3D.tapa`). Las flechas de las direccionales van a sus lados.
- **Nada de cuadros de Android** (`AlertDialog`): al dueño le parecieron feos y poco profesionales. Avisos, preguntas, opciones y menús van con `Cuadro` (en `../orbita-360`; en el launcher, `new Cuadro(act, Tono::c)` para que siga los colores).
- **Columna izquierda**: proyección (máx. 2 apps; ZLINK con ícono propio de trazo, `Mando.CELULAR`, pedido del dueño) y accesos a cámara 360, volumen y brillo (abren una barra para arrastrar), Bluetooth y Wi-Fi (`Mando.java`, `Estado.java`).
- **El adaptador OBD2 se conecta SOLO** (pedido del dueño: no preguntarle cuál es). `Obd`: el último que funcionó → el emparejado → buscarlo y emparejarlo con 1234, y recién después conectar (hacerlo a la vez falla: pasó en el carro).
  Se llama `Android-Vlink` en la radio y `V-LINK` en la Mac; `IOS-Vlink` es de iPhone y se descarta siempre. **Confirmado en el carro (01-01-2027)**: el Bluetooth de Android de la radio sirve.
- **Se duerme y se despierta solo** (como `../rav4-scanner`): tras 4 min sin que el carro hable se suelta para que el adaptador descanse, y se asoma cada minuto. Lo despiertan el aviso de contacto, la pantalla al encenderse, el fin
  del arranque, un hueco de más de 15 s o 13.2 V (`Lite.contacto`, `Obd.despertar`). No fiarse solo del aviso de contacto: en el carro no llegó el de encendido. Si se corta, reintenta cada 3 s. Probado con el carro simulado; falta en el carro.
- **Al encender, el adaptador es lo primero** (pedido del dueño: pasó medio minuto sin datos del carro). `Lite.onCreate` arranca `Obd` en su hilo antes que nada; espera al Bluetooth mirando cada 0.1 s (el launcher abre antes que él), llama al adaptador
  por su dirección guardada sin depender de la lista de emparejados (vacía, obligaba a buscar 16 s) y reintenta cada 0.25 s durante 2 min (`INSISTE`); después, cada 3 s. Con el primer mensaje del carro ya pasa a «En vivo».
  Los tiempos de cada encendido quedan en `registro.txt` (líneas `obd:`), que guarda muchos; `obd.txt` solo los dos últimos. Probado con el carro simulado; **falta en el carro**: pedir esas líneas.
- **Rescate del adaptador** (`Rescate.java`, pruebas en `lite/pruebas/rescate.sh`): el 02-01-2027 el Bluetooth conectaba pero el adaptador no contestó nada durante 5 minutos, ni al quitar y poner el contacto; volvió al desenchufarlo. Ahora cada intento prueba algo distinto:
  otros saludos, soltarlo 8 s, reiniciar el Bluetooth (no si hay un teléfono conectado) y, si ni conecta, buscarlo y emparejarlo de nuevo. Tras 4 veces mudo avisa en la pantalla que hay que desenchufarlo: por software no se le puede cortar la corriente.
  Causa del cuelgue sin confirmar (¿bajón al arrancar el motor?). Probado con el carro simulado («Adaptador colgado» en `lite.html`); reiniciar el Bluetooth y volver a emparejar, **falta en la radio**.
- **Ícono OBD2**: sale tras 8 s sin datos, también si conecta pero no contesta. Al tocarlo: conectar de nuevo, reiniciar el Bluetooth, buscarlo y emparejarlo de nuevo.
- **El 360 es siempre de 720p** (decisión del dueño): las de 1080p no se ofrecen y, si quedó guardada, se quita sola. No volver a probar 1080p en el 360.
- **Luces, qué está confirmado en este carro** (registro real del 01-01-2027): direccionales (614 byte 3, bits 5-4) y posición (622 byte 3, bit 4). **Sin confirmar**: intermitentes (el dueño las puso y no llegó el bit 3 de 614), bajas, altas, neblineros y luz de día: son de otras Toyota.
  No cambiar códigos a ojo. Ajustes de Órbita → «Comprobar luces» graba el bus entero (también los mensajes impares, que normalmente no se oyen) con cada luz puesta, en `prueba_luces.txt` del USB: se comparan los pasos. `luces.txt` anota cada cambio mientras se maneja.
- **De día el resplandor de las luces se dibuja distinto** (`Carro3D`, `claro`): sumar luz sobre fondo blanco no se ve y el dueño creyó que no encendían.
- **Direccionales**: grandes arriba al centro, en el inicio y sobre la cámara (`Flechas`); el logo se aparta y vuelve a los 6 s. Abren la cámara solo por debajo de 15 km/h.
- **Entrada al encender**: empieza de tres cuartos a ras del piso (vista que eligió el dueño), se queda un segundo con los faros encendidos y da la vuelta.
- **Cinturones** (`Tablero.asientos`): solo si alguien va sin cinturón. Conductor: mensaje 620 (no hay sensor de ocupación: se supone que está si el contacto está puesto
  y su puerta cerrada). Copiloto sentado y su cinturón: 3B1, bytes 3 bits 3-2 y 1-0 (1 = sí, 2 = no; el 2 se vio en el carro, **el 1 falta confirmarlo**). Atrás no hay señales.
  3B1 es impar y no entra en la escucha de medio bus: se busca aparte cada 5 s.
- **Mantener 3 segundos el espacio vacío encima del carro abre ZLINK** (CarPlay), sin ninguna señal ni animación (`Carro3D.encima`). Arrastrar ahí sigue girando el carro.
- **Desde dónde se ve el carro del inicio**: todo en `Enfoque.java` (sin Android, pruebas en `lite/pruebas/enfoque.sh`). En P de frente exacto y, a los 3 s, da vueltas muy despacio (una por minuto, `Carro3D.vuelta`); en N no cambia nada (cuenta la palanca de antes); en R o D de atrás, girando hacia donde dobla; desde 25 km/h derecho; una puerta, directo a esa puerta; en los dos lados, de frente y desde arriba. La entrada al encender termina de frente.
  **Avanzando manda el camino** (pedido del dueño: a 34 km/h se quedó mirando la puerta del copiloto): desde 5 km/h una puerta abierta ya no cambia la vista (queda el aviso rojo), y al pasar de 25 se olvida lo que se movió con el dedo.
  **Regla de los 25 km/h** (aclarada por el dueño el 02-01-2027): si el carro 3D está mirando a otro lado, al pasar de 25 se endereza y se ve de atrás, como avanzando. Vale igual en el inicio (`Enfoque`) y en la cámara (`Reglas.derecho`, `Escena.enderezar`): **se mueve el modelo, nunca se cambia de modo**.
  Si él lo mueve con el dedo **se queda ahí** hasta que cambie la situación (antes volvía solo a los 12 s y le molestaba). Esta RAV4 manda el timón siempre en 0: ahí vale la direccional.
- **Apariencia** (`Tono.java`): los colores se escriben para el tema oscuro y `Tono.c` los traduce (`Tono.Pincel`, `Tono.letra`). Hay 5 oscuros y 3 claros; el dueño elige uno de día y uno de noche en Ajustes de Órbita → Colores (`Colores.java`; de fábrica, Contraste y Grafito, que es el que pidió).
  Cambian solos por la hora: 6:30 AM y 6:00 PM (`Horario.java`, pruebas en `lite/pruebas/horario.sh`). En la vista previa se puede ver de día o de noche sin esperar (`Version.minuto`).
- **Luces de atrás** (en `../rav4-model`): posición y freno, solo la zona roja de afuera; reversa, la blanca; direccional, la ámbar. La carcasa, el rojo del portón y el reflector de abajo son adorno.
- **Temperatura del motor** (`Clima.motor`, encima del aire, pegada a la derecha): simple, como el indicador del tablero (pedido del dueño): C y H arriba, símbolo al medio, base con extremos levantados y un bloque encima, igual que en su foto; sin número ni zonas de colores. Nunca cambia de color (pedido del dueño).
- **Aire** (`Clima.java`, abajo a la derecha): A/C y ventilador. La temperatura de afuera se quitó (al dueño no le sirve; pidió la de cabina, pero este carro no la da: 3B0 byte 1 viene en 0 y el módulo 7C4 rechaza 2121; si llegara, sale sola como «Cabina»); **sin desempañador** (el dueño pidió quitarlo). confirmados en el carro A/C (3B0), compresor (380 byte 0 bit **7**, no 6), ventilador y temperatura exterior (380). Sin confirmar: nivel, recirculación y
  desempañador delantero (381). El carro no dio la temperatura elegida ni la de cabina.

### Cámara 360 dentro del launcher (Órbita 360)
- **Es una sola app** (pedido del dueño): misma pantalla (`Lite`), mismo proceso, mismo dibujo 3D y **un solo carro** (`Carro3D`, con su placa). No volver a separarla en otra actividad ni proceso.
  - `Carro3D.onDrawFrame`: modos LAUNCHER → YENDO (gira y se va al costado; con el otro diseño, `enSitio`, se salta: el carro no se mueve y el fondo se convierte en el lugar) → CAMARA (**nunca una pantalla negra**, pedido del dueño: se sigue viendo el launcher hasta que la imagen se asienta, `Escena.asentada`, y se funde en ella, `velo` y `launcherEncima`) (`Escena.dibujar` alrededor del mismo carro; las cámaras aparecen cuando llega el primer cuadro) → SALIENDO.
  - `Camara360.java`: abre, cierra y cuenta a `Servicio` lo que dice el carro. Desde otra app pasa `Lite` adelante y al terminar la devuelve (`moveTaskToBack`). Tocar el carro va siempre al launcher.
  - El código de la cámara está en `../orbita-360` (público); aquí solo el commit (`lite/orbita360.commit`) y `lite/build.sh` toma **lo ya commiteado** allá. `Principal`, `EscenaVista`, `Carro` y `Act` de allá no se compilan aquí.
- **Nunca pintar la imagen simulada con `lockHardwareCanvas`**: usa el hilo que dibuja la interfaz y la traba (fue la pantalla negra de la 1.3.81 QA). Al probar, comprobar que **se ve la imagen** («cámaras a la vista» en el registro), no solo que abre.
- **La tarjeta gráfica de la radio (PowerVR GE8322) es el límite**, no el procesador. En la 1.3.82 la app creía abrir en 0.6 s y en pantalla tardaba 20: los cuadros se acumulaban y toda la radio se congelaba. Reglas:
  nunca más de un cuadro pendiente (`Carro3D.esperarTarjeta`); no reescribir mallas en uso (`Escena.enviar`); no borrar profundidad a media imagen; nitidez 1; en la cámara el carro se reutiliza como imagen (`hacerCopia`);
  las animaciones avanzan con el tiempo real. Los cálculos pesados van en otro hilo (`Escena.calibracion`). El emulador NO reproduce esto: hay que leer el registro de la radio.
- `Vigia` anota los congelones con su causa; en QA, la primera vez que se abre la cámara se mide cuánto cuesta cada parte («tarjeta gráfica, ms por parte»).
- **registro.txt** (`Registro`): en `Android/data/pe.radio.rav4.lite/files/` de la radio y del USB. Tiempos, GPU, tamaños reales de las cámaras, fallas y cierres. Es lo primero que hay que pedir si algo falla en la radio.
- **Al ir despacio** (menú de la 360 → Ajustes): en D por debajo de 7 km/h abre y se va sola al pasar de 25. **Regla estricta del dueño: si él la quita, no vuelve hasta pasar de 30** (ni por P, ni por subir a 15 y bajar); solo apagar el carro la rearma también.
- Cada cámara llena el recuadro, igual que en la app original (menú → Vistas → «Forma de la imagen»).
- **La fila de abajo a la izquierda es UNA SOLA** (`Pie`, encima del inicio y de la cámara; pedido del dueño): los cuatro cuadros y los testigos no se mueven ni desaparecen al pasar de una vista a otra; solo cambian de color y aparece detrás el recuadro, con el mismo fondo que «Grabación apagada» y la palanca (`0x66101418`; más oscuro no le gustó).
  No volver a hacer dos filas, una en cada vista. En el inicio el ícono abre las apps; en la cámara, la barra de vistas: mientras está abierta se ocultan la fila y la palanca, y al cerrarla (tocando la imagen o a los 6 s) vuelven.
- **Tocar el carro** va y viene: en el launcher, un toque corto (< 0.28 s) abre la cámara y mantenerlo o arrastrar lo gira; en la cámara, tocarlo la quita desde cualquier vista (`Escena.enCarro`) y vuelve a lo que había antes: CarPlay u otra app si se vino de ahí, o el inicio.
- Luces de emergencia: muestran la cámara de atrás.
- **Entrada al encender** (`Lite.entrada`), **una vez por encendido**: al arrancar Android (`BOOT_COUNT`) o si la radio durmió o estuvo sin contacto más de un minuto (`volverAEntrar`; la radio suele dormirse en vez de apagarse y el dueño no la veía nunca). Atarla a cada aviso de contacto la dejó en bucle en la mesa. Ni una puerta ni el freno la cortan, solo la reversa o andar (`Carro3D.seguir`): a oscuras y de frente, encienden los faros, el carro da una vuelta (`Carro3D.entrada`) y los íconos llegan cada grupo desde su lado. Si la cámara 360 se abre antes, se corta al instante (`listo`).
- **Íconos propios en Lite** (`Iconos.java` y `res/drawable/app_*.xml`; pedido del dueño, 02-01-2027, y excepción a «siempre el ícono real»): las apps de la radio y las más usadas llevan íconos de trazo, sin fondo, que cambian de color con la pantalla. Las demás conservan el suyo.
  Ocultas a pedido: Screen Saver, SW Learning, Theme Hub, Theme Settings, ToolBox, Wallpaper y K4811 Mod. Se reconocen por el nombre interno, que no cambia con el idioma. El paquete de Theme Hub y Theme Settings no se sabe: se ocultan por el nombre que muestran.
- **Pantalla de apps de Lite**: solo apps, sin títulos ni botones; 5×3 con íconos de 128.
- Con la 360 en pantalla no sale el aviso de puertas. R cuenta solo si dura 0.25 s (de P a D se pasa por R).
- Arranca sola recién después de abrirla una vez a mano y que dé imagen; mientras tanto manda la de fábrica. Tras 3 fallos del codificador deja de grabar, para no cortar la imagen.
- **En el carro (01-01-2027) las cámaras salían giradas 90°** por aplicar el giro que declara Android; corregido en la 1.3.98 (ver `../orbita-360/CLAUDE.md`). La muestra y los videos grabados en el carro con la 1.3.96 confirman que la imagen llega derecha y en orden; falta ver la pantalla corregida en el carro.
- **Abierta a mano se queda hasta que el dueño la quite** (02-01-2027), a cualquier velocidad; la regla de irse a los 25 km/h vale solo si la abrió el carro. Ver `Reglas.java` en `../orbita-360`.
- **El USB se traba de 1 a 4 s**: nada que reciba datos en vivo (cámara, OBD2) puede escribir en él desde su propio hilo (`Grabador.disco`, `Obd.lapiz`). Falta confirmarlo en el carro: pedir `registro.txt`, líneas «video terminado … memoria:» y «la cámara estuvo … sin dar imagen».
- **Calibración vigente**: la del 02-01-2027, hecha con los videos de un paseo (`../config-360-rav4/auto/video/LEEME.md`).
- **Calibrar sin lona**: menú de la cámara → Calibración → «Empezar a tomar fotos» (carro quieto, USB puesto); las fotos se procesan en `../config-360-rav4` con `auto/fotos.py` y la `calibracion.json` nueva vuelve en `Orbita360/` del USB → «Traer del USB».
- **Avanzado** (menú de la cámara, y Ajustes de Órbita; pedido del dueño): Instalar driver, Tipo de cámara, Probar cámaras y Modo test, todo junto. Lo avanzado nuevo va ahí, con el nombre de lo que hace.
- **Cámara de atrás por el RCA amarillo** (Avanzado → «Cámara de atrás», `PruebaAtras` en `../orbita-360`): una cámara de 1080p aparte de las cuatro, que abre la app sin señal de reversa. Falta probarla en la radio; si da imagen, el siguiente paso es usarla en la vista «atrás».
- **Cam** (ícono en la columna izquierda y en la lista de apps): la cámara aparte, para la cabina. En vivo, permitir y grabar; nada más (pedido del dueño). Dónde y cuándo se graba, igual que el 360: USB si hay al encender, se borra lo más viejo, nada estacionado ni dormida. El código está en `../orbita-360` (`Cam`, `CamAparte`); ver su CLAUDE.md.
- **Modo test** (menú de la cámara → Avanzado, apagado de fábrica): muestra el botón «Guardar» en la cámara. Cada toque, una carpeta nueva `OrbitaPruebas/<fecha_hora>` en el USB; ver `../orbita-360/CLAUDE.md`. Es lo que se usa para corregir uniones y deformaciones
  en la Mac. Solo agrega el botón: el dueño pidió no cambiar cómo se abre ni cómo se ve la cámara.
- **«Guardar informe»** (menú de la cámara, y Ajustes de Órbita): fotos, registros y ajustes a `OrbitaInforme/` del USB. Solo con el botón.
- **Convive con la app 360 original** (pedido del dueño: no desactivarla hasta ver que la nuestra funciona). Desde la 1.3.97 se le pide la cámara (`Camara.pedirla`, ver `../orbita-360/CLAUDE.md`); si en reversa su pantalla tapa la nuestra, `Camara360.destapar` vuelve adelante. Falta confirmarlo en la radio. La original no sale en la lista de apps (`Iconos.OCULTAS`).
- Falta: decidir la Completa. Lite necesita Android 8.
- Vista previa: las fotos y la calibración se ponen a mano en el emulador (`…/files/vista/camaras.png` y `/sdcard/Orbita360/calibracion.json`, desde `../orbita-360/vista/datos`). Nunca subirlas.

### Ver la productiva en el navegador, con botones afuera
http://localhost:4180/lite.html (`npm run vista`; otro puerto con `PUERTO=4181`). La pantalla es la productiva, sin demo; los botones están **fuera** de ella y mueven un carro simulado
(`auto3d/vista/carro.mjs`, habla como el adaptador en el puerto 35000). Se instala en el emulador `lite/build/OrbitaVista.apk` (`VISTA=1 lite/build.sh`): mismo `lite/src`, solo cambia
que se conecta a ese carro (`lite/vista`). No se entrega. Nada en la pantalla debe decir simulador ni demo.
**Los videos de un paseo, en vivo**: `../orbita-360/vista/paseo.py` los prepara desde la copia del USB y lite.html los muestra como si fueran la cámara, con la velocidad, palanca y direccionales de ese momento. Panel izquierdo «Cámaras 360»: detener solo el video, fotos del paseo y **capturas numeradas** en `../orbita-360/vista/datos/capturas/<n>` (`pantalla.png`, `camaras.png` con las cuatro apiladas, `datos.json` con video, momento, `mirada` y la nota del dueño): cuando diga «captura 3», leerlas ahí. Solo el último paseo (pedido del dueño: nada de fotos ni calibraciones de antes).
Con `SOLO_LITE=1`, la portada lleva a lite.html: la otra página es la interfaz web antigua y el dueño creyó que se había perdido todo. Dos vistas a la vez: `EMU=5590 AVD=rav4 PUERTO=4182 PUERTO_OBD=35001`.
**El APK se hace recién cuando el dueño da el Go**, después de verlo aquí.
**Encender y apagar**: doble clic en `Ver Órbita.command` (abre el servidor en el 4181 con `SOLO_LITE=1`, sin armar las otras vistas, y la página). El emulador se maneja con el botón de la página (`auto3d/vista/energia.mjs`) y se apaga solo
a los 5 min sin nadie mirando. Pedido del dueño: le calentaba la Mac. Usa `-gpu host` (mucho menos procesador que `swiftshader_indirect`).
- Con `-gpu host` el emulador **se cae si se mata una app que dibuja en 3D** (`force-stop` o instalar encima). Antes de apagarlo, `sync`: si no, se pierde la app recién instalada.
- **Nunca debe verse Android** (pedido del dueño): en la vista previa, lo que saldría de Órbita solo muestra un aviso (`Version.deja`, en `lite/vista`) y, si aparece otra pantalla, `energia.mjs` vuelve a Órbita.
- Nunca dejar dos emuladores encendidos, y apagar al terminar.

**El emulador 5554 y el puerto 4181 son los que mira el dueño**: no instalar ni probar ahí mientras trabaja (se le cerraba la app y creyó que fallaba). Para probar: otro emulador y `EMU=5582 PUERTO=4182 PUERTO_OBD=35001`, desviando en ese emulador el puerto 35000 al 35001.
Actualizar el suyo una sola vez, al terminar. La página tiene las reglas de la cámara y del carro en vivo; las imágenes de la cámara salen de `../orbita-360/vista/datos/escenas` (no se suben).

### Lite en dos versiones: QA y productiva
- **La QA sirve sin el carro**: siempre usa un carro de ejemplo (`Qa.java`) que se maneja con el botón «Demo», visible también sobre la cámara: palanca, velocidad, timón, puertas, luces, cinturones, aire y recorridos,
  al instante o a los 5/10 s (para ir a CarPlay). La cámara 360 muestra una foto (`lite/360qa`) y la graba. Las fotos son de la casa del dueño: se meten solo al compilar en su Mac y **ese APK no se publica ni se comparte**.
  Versión: siempre un número mayor que la última entregada al dueño (`VERSION_CODE=182 VERSION_NAME=1.3.82 lite/build.sh`). Entregada al dueño: productiva 1.3.101.16 (versionCode 201, 01-01-2027, en su USB); la 1.3.101.17 (201) también está en su USB; la 1.3.101.19 (201, 02-01-2027) también; la 1.3.101.21 (201, entrada 2 de fábrica y cuadrada), en su USB; y la 1.3.101.22 (201, reglas de grabación), también en su USB; la 1.3.101.24 (201, íconos propios), en su USB; la 1.3.101.25 (201, rescate del OBD2 y 360 siempre en 720p), en su USB; y la 1.3.101.26 (201, el USB lento ya no congela la cámara, abierta a mano se queda y calibración con videos), la última, en su USB; la publicada es la 1.3.101. La próxima debe ser mayor, también la publicada.
`lite/build.sh` genera `OrbitaLite.apk` (productiva: `lite/src` + `lite/prod`) y `OrbitaQA.apk` (`lite/src` + `lite/qa`, con el botón Demo y el probador
del aviso de puertas). **Nada de demo en `lite/src`**: va en `lite/qa` y se engancha por `Extra`/`Version`; el build falla si se cuela. El CI solo publica la productiva.
El aviso se oculta en reversa (palanca R u orden de la radio) y pita si el carro va a más de 5 km/h.

## Publicar
- Autorizado por el dueño el 01-01-2027. Sin `[skip ci]` cada push publica un Release; con `[skip ci]`, no. Publicar solo cuando lo pida o al cerrar un arreglo que vaya a instalar.
- El número publicado es `run_number + 22` (`release.yml`) y el versionCode, 100 más. Las compilaciones a mano para el USB deben llevar un número **menor** que el próximo Release y mayor que el último.
- La QA y cualquier foto de las cámaras nunca se publican.

## Buscar actualización: elegir Lite o Completa
- Pantalla propia (no diálogos de Android): estado, novedades en frases, barra de descarga, reintentar. Compara número por número.
- `Upd.java` (Lite) y `Updater.java` (Completa) son el mismo código salvo `SOY_LITE`: si se cambia uno, cambiar el otro. Estando al día también dejan pasar de una a otra.
- La API de GitHub admite 60 consultas por hora por IP (403 al pasarse): entonces se lee la redirección de `releases/latest` y se arma el enlace con el nombre del archivo.
  Por eso los APK del Release deben seguir llamándose `OrbitaLite-<tag>.apk` y `OrbitaLauncher-<tag>.apk`.

## Contacto del carro (ACC) y reposo de la radio
- `com.nwd.kernel` avisa con `com.nwd.action.ACTION_MCU_STATE_CHANGE` + extra **byte** `extra_mcu_state`: 1 = contacto puesto, 3 y 2 = apagándose, 0 = se va a dormir.
  En 0 y 3 cierra las apps en segundo plano, menos el launcher predeterminado; en 0 además pide a Android que duerma.
- Lite lo usa para soltar el adaptador OBD al apagar y reconectar al encender (`Lite.contacto` → `Obd.pausar`). Probado en el emulador; falta confirmarlo en la radio.

## Interfaces compiladas: Compose, React Native y Flutter (Ajustes → General → Interfaz)
Además de Nativa y Web, `engine` = `compose` / `rn` / `flutter`. Por ahora traen **solo el tema Cockpit** (los demás caen a
Cockpit); el usuario pidió empezar por Cockpit y seguir con los demás temas si le gusta.
- `ModernHome` (interfaz común) + `LauncherData` (estado cada 500 ms en hilo aparte = `HomeActivity.webState()`, apps con
  ícono PNG en `cache/icons`, acciones launch/appMenu/openSettings/media). HomeActivity.applyTheme las crea; el `tick` nativo
  no toca vistas cuando `modern != null`.
- **Compose**: `ComposeHome.kt` (HomeActivity no es AndroidX: la vista tiene su propio LifecycleOwner/SavedStateRegistryOwner).
- **React Native**: JS en `rn/App.tsx` (RN 0.88, Hermes, Reanimated, react-native-svg); host en `RnHome.kt` (ReactHost +
  ReactSurface, módulo nativo `Launcher`). `rn/react-native.config.js` apunta el proyecto Android a `../app`; `node_modules` de la
  raíz es un enlace a `rn/node_modules` (las librerías de RN lo buscan ahí).
- **Flutter**: `flutter_ui/lib/main.dart`, compilado como AAR (`flutter build aar` en build.sh, repo en
  `flutter_ui/build/host/outputs/repo`); host en `FlutterHome.kt` (FlutterEngine + FlutterView, canal `launcher`). Incluirlo como
  código fuente choca con el Kotlin de RN, por eso va como librería.
- **Compilación**: el launcher ahora usa **Gradle** (`settings.gradle`, `build.gradle`, `app/build.gradle` con sourceSets en
  `src/ res/ assets/ AndroidManifest.xml`, sin mover archivos). `./build.sh` hace todo. Firma: `debug.keystore` alias `diag`
  (la misma de siempre). Versión por `-PversionCode/-PversionName`. minSdk 24, targetSdk 28. El CI compila solo ARM (`ABIS`).

## Cómo compilar e instalar
```bash
./build.sh                      # genera RAV4Launcher.apk
# copiar el APK a un USB, instalarlo en la radio, elegirlo como launcher por defecto
```
### Releases automáticos (CI)
Cada push a `main` (salvo cambios solo en `.md`, `site/` o `docs/`) dispara `.github/workflows/release.yml`: compila,
firma con la keystore guardada en el secreto `KEYSTORE_B64` (la misma del Mac, para que la radio
instale encima sin desinstalar) y publica un Release `v1.3.<n>` con el APK. No hace falta crear tags.
Las notas del Release las arma `.github/release-notes.sh` desde git: commits desde la versión anterior,
archivos agregados/eliminados, "Qué trae el launcher" (lista fija en el script: **actualizarla al agregar
funciones**) y "Todavía no incluye" (sale de la sección Pendientes de este archivo).
El repo es **público**: nunca subir claves, tokens ni la `debug.keystore`.

## Regla: toda función nueva va en TODOS los temas
Cuando el usuario pide algo (una tarjeta, animación, fondo, opción), debe funcionar en **todos** los temas nativos
(Terminal, Glass, Dusk, Cockpit, Inicio, Sonido) y, si aplica, en la web. **Antes de enviar**, probarlo en el emulador
**tema por tema** con captura de cada uno. Ojo con los temas de fondo propio opaco (Cockpit: carretera; Sonido): lo que
vaya "de fondo" se agrega con `addBgSpecInto(wrap)` encima de ese fondo, no en `root`.
Para ver el espectro moviéndose sin música en el emulador: pref booleana `spec.demo=true`.

## Reglas de git
- **Commitear y hacer push por cada cambio**, con mensaje en español.
- **No agregar a Claude como coautor**: nada de `Co-Authored-By` ni firmas de Claude en commits o PRs.

## Verificar la UI nativa en emulador (antes de enviar)
Hay emulador local (Android 29, misma API de la radio). Para **ver** un cambio nativo sin la radio:
```bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@17; SDK=/opt/homebrew/share/android-commandlinetools
export ANDROID_SDK_ROOT=$SDK; export PATH=$JAVA_HOME/bin:$SDK/platform-tools:$PATH
# AVD "rav4" ya creado a 1280x160dpi horizontal. Arrancar sin ventana:
"$SDK/emulator/emulator" -avd rav4 -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect &
adb wait-for-device; adb root
# fijar tema/interfaz escribiendo las prefs y abrir:
adb push rav4.xml /data/data/pe.radio.rav4.lite/shared_prefs/rav4.xml   # <string name="theme">cockpit</string>, engine=native
adb install -r -g OrbitaLauncher.apk; adb shell am start -n pe.radio.rav4.lite/pe.radio.rav4.HomeActivity
adb shell am broadcast -a com.nwd.action.ACTION_CAN_BATTERY_VOLTAGE --ei extra_voltage_value 138   # simular 13.8 V
adb exec-out screencap -p > /tmp/x.png
```
**Revisar la captura antes de dar algo por bueno.** El emulador no reemplaza la prueba final en la radio
(firmware NWD, CAN real), pero sí evita enviar layouts chuecos.

No hay ADB a la radio en producción, así que **la versión final se prueba instalándola en la radio real**.
Nunca afirmar que algo "funciona" en la radio sin que el usuario lo haya confirmado.

## App hermana: Radio Diagnóstico
En `../radio-diagnostico/`. App para exportar al USB el informe de la radio + las APK del sistema
(o todas). Carpeta de salida: `RadioDiagnostico/` (informe .txt + carpeta `apps/`). Borra el
diagnóstico anterior antes de guardar. Se usa para seguir analizando apps y encontrar más funciones.

## Pendientes / ideas
- Confirmar en la radio qué datos CAN llegan de verdad (tema Auto · CAN) y usar RPM/puertas en los demás temas.
- Más controles de audio (navegación, BT, GPS tienen volúmenes separados).
- Abrir CarPlay/Android Auto directo (ZLINK expone CarPlayActivity y HiCarActivity como LAUNCHER).
- Información de lugares (nombre de la calle/distrito) a partir del GPS.
- Dashboard completo del auto: consumo, temperatura, estado de sistemas (basado en CAN).
