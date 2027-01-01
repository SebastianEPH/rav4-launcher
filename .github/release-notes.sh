#!/bin/bash
# Genera las notas de un Release a partir de git (no hay pull requests: se sube directo a main).
# Uso: .github/release-notes.sh <versión> [commit]     → imprime Markdown
set -e
VERSION="$1"
REF="${2:-HEAD}"
REPO="${GITHUB_REPOSITORY:-SebastianEPH/rav4-launcher}"
PREV=$(git describe --tags --abbrev=0 --match 'v1.3.*' --exclude "$VERSION" "$REF" 2>/dev/null || true)
RANGE="${PREV:+$PREV..}$REF"

area() {
  case "$1" in
    src/*) echo "Launcher nativo (Java)" ;;
    lite/*) echo "Órbita Lite" ;;
    assets/web/*) echo "Interfaz web" ;;
    res/*) echo "Recursos" ;;
    AndroidManifest.xml) echo "Permisos y versión" ;;
    .github/*) echo "Compilación y publicación (CI)" ;;
    site/*) echo "Demo en GitHub Pages" ;;
    docs/*) echo "Capturas" ;;
    *.md) echo "Documentación" ;;
    *) echo "Otros" ;;
  esac
}

echo "Instala desde el launcher: **Ajustes Launcher → Buscar actualización**."
echo "O descarga el \`.apk\` de abajo, cópialo a un USB e instálalo en la radio: está firmado con la misma clave y se instala encima."
echo
echo "## Novedades desde ${PREV:-el inicio}"
git log --no-merges --pretty='- %s' "$RANGE"
echo

if [ -n "$PREV" ]; then
  ADDED=$(git diff --name-status "$PREV" "$REF" | awk '$1=="A"{print $2}')
  REMOVED=$(git diff --name-status "$PREV" "$REF" | awk '$1=="D"{print $2}')
  CHANGED=$(git diff --name-status "$PREV" "$REF" | awk '$1 ~ /^[MR]/{print $NF}')
  if [ -n "$ADDED" ]; then
    echo "### ➕ Agregado"
    for f in $ADDED; do echo "- \`$f\` — $(area "$f")"; done
    echo
  fi
  if [ -n "$REMOVED" ]; then
    echo "### ➖ Eliminado"
    for f in $REMOVED; do echo "- \`$f\` — $(area "$f")"; done
    echo
  fi
  if [ -n "$CHANGED" ]; then
    echo "### ✏️ Modificado"
    for f in $CHANGED; do area "$f"; done | sort | uniq -c | sort -rn | awk '{n=$1; $1=""; sub(/^ /,""); print "- " $0 " (" n (n==1?" archivo":" archivos") ")"}'
    echo
  fi
fi

echo "## Qué trae el launcher"
cat <<'EOF'
- **Órbita Lite**: el carro en 3D con sus datos por el adaptador OBD2 (se conecta solo), cámara 360 propia con vista desde arriba, guías y grabación, fotos seguidas al USB para calibrarla, y un botón para guardar un informe en el USB.
- Cinco interfaces: **Nativa** (Java), **Web animada**, **Compose**, **React Native** y **Flutter** (estas tres por ahora con el tema Cockpit). La web trae 6 temas: Terminal, Glass, Dusk, Cockpit, Inicio y Auto · CAN.
- Cockpit con tarjetas a elección (rumbo y calle, altitud y pendiente, 0–100 y fuerza G, accesos a CarPlay/mapas, controles, reloj) en Ajustes Launcher → Tema actual.
- Tema Sonido: visualizador del audio que suena, volumen grande con deslizador y lo que se está reproduciendo.
- Respaldo y restauración de toda la configuración (radio y USB); acelerar el velocímetro estacionado como demostración.
- Cámara 360 (Ajustes → Sistema): crea las carpetas que necesita para grabar y revisa su activación.
- Espectro de audio con 17 estilos (incluye solo bajos) y 8 paletas, como tarjeta en cualquier tema o de fondo; volumen sin la barra del sistema.
- Velocidad y viaje por GPS, voltaje de la batería del auto, volumen real de la radio (NWD) y brillo con mínimo seguro.
- **Bus CAN en vivo** (tema Auto · CAN): puertas, RPM, luces, freno de mano, cinturón… y grabación en `.txt` al USB.
- Temas configurables: modo claro/oscuro/automático por horas, color de acento, reloj 12/24 h y opciones de cada tema.
- **Órbita Lite** (`OrbitaLite-*.apk`): versión liviana con el Cockpit y el tema Auto 3D, sin ajustes ni librerías (~2 MB), para abrir lo más rápido posible. Es la misma app que la completa para Android.
- **Auto 3D** (en Órbita Lite): el carro en 3D con puertas, luces, palanca y pista en movimiento, y los datos en vivo de un adaptador OBD2 Bluetooth ELM327. Al apagar el contacto suelta el adaptador para no gastar batería y al encender se reconecta.
- **Buscar actualización** deja elegir entre Órbita Lite y Órbita Completa.
- Abre al encender, sin que aparezca antes el launcher de fábrica (arranque temprano).
- Brillo automático sin parpadeo: si la radio cambia el brillo, el launcher corrige como mucho 3 veces y luego lo respeta.
- **Ajustes Launcher** en ventana aparte (launcher liviano), desinstalar apps del sistema y actualización desde el propio launcher.
EOF
echo

# Lo que todavía no está: sale de la sección "Pendientes / ideas" de CLAUDE.md
PENDING=$(git show "$REF:CLAUDE.md" 2>/dev/null | awk '/^## Pendientes/{f=1;next} /^## /{f=0} f && /^- /')
if [ -n "$PENDING" ]; then
  echo "## Todavía no incluye"
  echo "$PENDING"
  echo
fi

[ -n "$PREV" ] && echo "**Comparar con la versión anterior:** https://github.com/$REPO/compare/$PREV...$VERSION"
exit 0
