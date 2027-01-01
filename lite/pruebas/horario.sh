#!/bin/bash
# Prueba en la computadora a qué hora cambian los colores, sin emulador.
set -e; cd "$(dirname "$0")/.."; J="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}/bin"; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
"$J/javac" -encoding UTF-8 -d "$T" src/pe/radio/rav4/lite/Horario.java pruebas/HorarioPrueba.java && "$J/java" -cp "$T" pe.radio.rav4.lite.HorarioPrueba
