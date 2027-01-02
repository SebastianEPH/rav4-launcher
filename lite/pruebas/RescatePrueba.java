package pe.radio.rav4.lite;

final class RescatePrueba {
    static int mal = 0, n = 0;
    static void es(String q, int a, int b) { n++; if (a != b) mal++; System.out.println((a == b ? "ok  " : "MAL ") + q + " → " + a); }
    public static void main(String[] a) {
        es("mudo 1: se repite", Rescate.mudo(1, false), Rescate.NADA);
        es("mudo 2: se suelta", Rescate.mudo(2, false), Rescate.SOLTAR);
        es("mudo 3: reinicia el Bluetooth", Rescate.mudo(3, false), Rescate.BLUETOOTH);
        for (int i = 1; i < 200; i++) if (Rescate.mudo(i, true) == Rescate.BLUETOOTH || Rescate.cerrado(i, true) == Rescate.BLUETOOTH) es("con teléfono no se reinicia, intento " + i, 1, 0);
        es("cerrado 4: lo busca", Rescate.cerrado(4, false), Rescate.BUSCAR);
        es("cerrado 8: reinicia el Bluetooth", Rescate.cerrado(8, false), Rescate.BLUETOOTH);
        int bt = 0; for (int i = 1; i < 500; i++) if (Rescate.cerrado(i, false) == Rescate.BLUETOOTH) bt++;
        es("sin adaptador puesto, el Bluetooth se reinicia una sola vez", bt, 1);
        System.out.println((n - mal) + " de " + n + " bien");
        if (mal > 0) System.exit(1);
    }
}
