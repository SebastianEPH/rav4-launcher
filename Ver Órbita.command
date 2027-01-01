#!/bin/bash
# Doble clic: abre la vista previa de Órbita Lite. El emulador se enciende y se apaga con el botón de la página.
cd "$(dirname "$0")/auto3d" || exit 1
NODE="$(command -v node || ls -t "$HOME"/.nvm/versions/node/*/bin/node /opt/homebrew/bin/node /usr/local/bin/node 2>/dev/null | head -1)"
if [ -z "$NODE" ]; then echo "No se encontró Node en esta Mac."; exit 1; fi
if ! lsof -tnP -iTCP:4181 -sTCP:LISTEN >/dev/null; then
  SOLO_LITE=1 PUERTO=4181 nohup "$NODE" vista/servidor.mjs >/tmp/orbita-vista.log 2>&1 &
  for i in $(seq 30); do curl -s -o /dev/null http://localhost:4181/lite.html && break; sleep 0.5; done
fi
open http://localhost:4181/lite.html
