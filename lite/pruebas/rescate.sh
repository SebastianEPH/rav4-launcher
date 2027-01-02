#!/bin/bash
# Prueba en la computadora qué se intenta cuando el adaptador OBD2 no responde, sin emulador.
set -e; cd "$(dirname "$0")/.."; J="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}/bin"; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
"$J/javac" -encoding UTF-8 -d "$T" src/pe/radio/rav4/lite/Rescate.java pruebas/RescatePrueba.java && "$J/java" -cp "$T" pe.radio.rav4.lite.RescatePrueba
