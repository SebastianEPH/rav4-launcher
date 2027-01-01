package pe.radio.rav4.lite;

final class HorarioPrueba {
    public static void main(String[] a) {
        int[][] q = {{0, 0, 0}, {5, 59, 0}, {6, 29, 0}, {6, 30, 1}, {12, 0, 1}, {17, 59, 1}, {18, 0, 0}, {23, 59, 0}};
        int mal = 0;
        for (int[] x : q) { boolean d = Horario.dia(x[0] * 60 + x[1]), ok = d == (x[2] == 1); if (!ok) mal++; System.out.printf("%s %02d:%02d %s%n", ok ? "ok " : "MAL", x[0], x[1], d ? "día" : "noche"); }
        System.out.println((q.length - mal) + " de " + q.length + " bien");
        if (mal > 0) System.exit(1);
    }
}
