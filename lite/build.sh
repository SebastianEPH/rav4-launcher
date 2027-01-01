#!/bin/bash
# Compila Órbita Lite en dos versiones, sin Gradle (aapt2 + javac + d8):
#   ../OrbitaLite.apk  productiva (src + prod)      ../OrbitaQA.apk  para probar, con el demo (src + qa)
# Las dos son la misma app para Android: se instalan una encima de la otra. El nombre OrbitaQA no empieza con OrbitaLite para que el actualizador nunca la tome.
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
rm -rf build && mkdir -p build
$BT/aapt2 compile --dir res -o build/res.zip
# Órbita 360 vive en su propio repositorio: aquí solo se guarda qué commit se usa (orbita360.commit). En la Mac se toma siempre lo último que tenga ../../orbita-360
O360=../../orbita-360
if [ -z "$CI" ] && [ -d $O360/.git ]; then git -C $O360 rev-parse HEAD > orbita360.commit
else O360=build/orbita360.git; git clone -q https://github.com/SebastianEPH/orbita-360 $O360; fi
mkdir -p build/360 && git -C $O360 archive "$(cat orbita360.commit)" app | tar -x -C build/360
rm build/360/app/src/pe/radio/orbita360/{Act,Principal,EscenaVista,Carro}.java   # el actualizador es el del launcher (360/)
# La QA lleva fotos y calibración de ejemplo para ver la cámara 360 sin el carro. Son de la casa del dueño: solo están en su Mac y ese APK no se publica
F=../../orbita-360/vista/datos
if [ -z "$CI" ] && [ -f $F/camaras.png ]; then mkdir -p build/fotos/vista360 && sips -s format jpeg -s formatOptions 88 $F/camaras.png --out build/fotos/vista360/camaras.jpg >/dev/null && cp $F/calibracion.json build/fotos/vista360/; fi
$BT/aapt2 compile --dir build/360/app/res -o build/res360.zip

compilar() {   # carpeta de la variante, APK, nombre de la app, sufijo de versión
variante=$1 apk=$2 sufijo=$4
rm -rf build/classes build/dex && mkdir -p build/classes build/dex
sed "s/android:label=\"Órbita Lite\"/android:label=\"$3\"/" AndroidManifest.xml > build/AndroidManifest.xml
$BT/aapt2 link -I $JAR -A assets $([ $variante = qa ] && [ -d build/fotos ] && echo "-A build/fotos") --manifest build/AndroidManifest.xml --min-sdk-version 26 --target-sdk-version 28 \
    --version-code "${VERSION_CODE:-100}" --version-name "${VERSION_NAME:-1.3-local}$sufijo" --java build/gen --extra-packages pe.radio.orbita360 -o build/base.apk build/res.zip build/res360.zip
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR:$BT/core-lambda-stubs.jar" -d build/classes $(find src $variante 360 build/gen build/360/app/src build/360/app/$([ $variante = vista ] && echo vista || echo prod) $([ $variante = qa ] && echo 360qa) -name '*.java' | { [ $variante = qa ] && grep -v app/prod/pe/radio/orbita360/Camara.java || cat; }) 2>&1 > build/javac.txt || { cat build/javac.txt; echo "Falló javac"; exit 1; }
[ -f build/classes/pe/radio/rav4/lite/Lite.class ] || { echo "Falló javac"; exit 1; }
$BT/d8 --release --min-api 26 --lib $JAR --output build/dex $(find build/classes -name '*.class')
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks "$KS" --ks-pass pass:android --v1-signing-enabled true --v2-signing-enabled true --out ../$apk build/aligned.apk
echo "APK listo: $(cd .. && pwd)/$apk"
}
# Solo para la vista previa del navegador: igual a la productiva, pero escucha al carro simulado (auto3d/vista/carro.mjs). No se entrega
if [ -n "$VISTA" ]; then compilar vista lite/build/OrbitaVista.apk "Órbita Lite" "-vista"; exit 0; fi
compilar qa OrbitaQA.apk "Órbita Lite QA" "-qa"
compilar prod OrbitaLite.apk "Órbita Lite" ""
# la productiva no puede llevar nada de pruebas
if unzip -l ../OrbitaLite.apk | grep -q vista360; then echo "OrbitaLite.apk contiene fotos de prueba"; rm -f ../OrbitaLite.apk; exit 1; fi
if grep -qE "Lpe/radio/rav4/lite/(Demo|Qa)" build/dex/classes.dex || grep -qiE "modo demo|datos de ejemplo|10\.0\.2\.2" build/dex/classes.dex; then echo "OrbitaLite.apk contiene código de pruebas"; rm -f ../OrbitaLite.apk; exit 1; fi
