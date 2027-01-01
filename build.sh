#!/bin/bash
# Compila Órbita Launcher con Gradle → OrbitaLauncher.apk (+ la ayudante OrbitaVolumen.apk).
# Incluye las interfaces Nativa, Web, Compose, React Native (rn/) y Flutter.
set -e
cd "$(dirname "$0")"
# La completa y la Lite son la misma app para Android: deben pedir los mismos permisos (si no, al cambiar de versión se pierden).
perms() { grep -o 'uses-permission android:name="[^"]*"' "$1" | sort; }
diff <(perms AndroidManifest.xml) <(perms lite/AndroidManifest.xml) || { echo "Los permisos de AndroidManifest.xml y lite/AndroidManifest.xml no coinciden"; exit 1; }
export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}"; export PATH="$JAVA_HOME/bin:$PATH"
export ANDROID_HOME="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}}"
# El carro 3D viene de otro repositorio (rav4-model): antes de compilar se trae su último commit. El CI usa los archivos ya generados
if [ -z "$CI" ] && [ -z "$MODELO_LISTO" ] && [ -d auto3d/node_modules ]; then (cd auto3d && npm run -s modelo) || echo "Modelo 3D: se usa el que ya estaba"; fi
export MODELO_LISTO=1
[ -d rn/node_modules ] || (cd rn && npm ci)
ln -sfn rn/node_modules node_modules          # las librerías de RN buscan node_modules en la raíz
(cd flutter_ui && flutter build aar --no-debug --no-profile >/dev/null)   # interfaz Flutter como librería → flutter_ui/build/host/outputs/repo
[ -f debug.keystore ] || keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias diag -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Radio Diag" >/dev/null 2>&1
./gradlew --no-daemon -q assembleRelease ${ABIS:+-Pabis=$ABIS -PreactNativeArchitectures=$ABIS} ${VERSION_CODE:+-PversionCode=$VERSION_CODE} ${VERSION_NAME:+-PversionName=$VERSION_NAME}
cp app/build/outputs/apk/release/app-release.apk OrbitaLauncher.apk
echo "APK listo: $(pwd)/OrbitaLauncher.apk"
[ -d helper ] && ./helper/build.sh "$(pwd)/${KEYSTORE_PATH:-debug.keystore}" >/dev/null && echo "Ayudante lista: $(pwd)/OrbitaVolumen.apk"
# versión Lite (solo Cockpit, sin ajustes, sin librerías): se compila en segundos con lite/build.sh
[ -d lite ] && ./lite/build.sh "$(pwd)/${KEYSTORE_PATH:-debug.keystore}" >/dev/null && echo "Lite lista: $(pwd)/OrbitaLite.apk"
