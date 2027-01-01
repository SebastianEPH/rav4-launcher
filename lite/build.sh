#!/bin/bash
# Compila Órbita Lite (solo Cockpit, sin configuraciones) → ../OrbitaLite.apk. Sin Gradle: aapt2 + javac + d8.
# Uso: lite/build.sh [keystore]   (VERSION_CODE / VERSION_NAME del entorno, igual que el launcher completo)
set -e
cd "$(dirname "$0")"
export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}"; export PATH="$JAVA_HOME/bin:$PATH"
SDK="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}}"
BT="$SDK/build-tools/34.0.0"; [ -d "$BT" ] || BT="$(ls -d "$SDK"/build-tools/* 2>/dev/null | sort -V | tail -1)"
JAR="$SDK/platforms/android-33/android.jar"; [ -f "$JAR" ] || JAR="$(ls "$SDK"/platforms/*/android.jar 2>/dev/null | sort -V | tail -1)"
KS="${1:-../debug.keystore}"
# El carro 3D viene de otro repositorio (rav4-model): antes de compilar se trae su último commit. El CI usa los archivos ya generados
if [ -z "$CI" ] && [ -z "$MODELO_LISTO" ] && [ -d ../auto3d/node_modules ]; then (cd ../auto3d && npm run -s modelo) || echo "Modelo 3D: se usa el que ya estaba"; fi
export MODELO_LISTO=1
rm -rf build && mkdir -p build/classes build/dex
$BT/aapt2 compile --dir res -o build/res.zip
$BT/aapt2 link -I $JAR -A assets --manifest AndroidManifest.xml --min-sdk-version 21 --target-sdk-version 28 \
    --version-code "${VERSION_CODE:-100}" --version-name "${VERSION_NAME:-1.3-local}" -o build/base.apk build/res.zip
javac -nowarn -source 8 -target 8 -bootclasspath $JAR -d build/classes $(find src -name '*.java') 2>&1 | grep -v "^warning\|^Note\|^[0-9] warning" || true
[ -f build/classes/pe/radio/rav4/lite/Lite.class ] || { echo "Falló javac"; exit 1; }
$BT/d8 --release --min-api 21 --lib $JAR --output build/dex $(find build/classes -name '*.class')
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks "$KS" --ks-pass pass:android --v1-signing-enabled true --v2-signing-enabled true --out ../OrbitaLite.apk build/aligned.apk
echo "APK listo: $(cd .. && pwd)/OrbitaLite.apk"
