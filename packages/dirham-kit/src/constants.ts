/** ISO 4217 currency code for the UAE Dirham. */
export const DIRHAM_CURRENCY_CODE = 'AED' as const;

/** Standard Arabic abbreviation for the UAE Dirham. */
export const DIRHAM_ARABIC_SYMBOL = 'د.إ' as const;

/** Common Latin short abbreviation for the UAE Dirham. */
export const DIRHAM_SHORT_SYMBOL = 'Dh' as const;

/**
 * Official Unicode 18.0 code point for UAE DIRHAM SIGN (released September 16, 2026).
 * Note: Native OS/font glyph coverage is rolling out progressively; prefer the SVG renderer
 * (`DirhamIcon` / `getDirhamSvgString`) for consistent cross-platform rendering.
 */
export const DIRHAM_UNICODE_CODEPOINT = 'U+20C3' as const;

/** Official Unicode 18.0 character for UAE DIRHAM SIGN (`U+20C3`). */
export const DIRHAM_UNICODE_CHAR = '\u20c3' as const;

/** Number of minor units (Fils) per 1 UAE Dirham. */
export const FILS_PER_DIRHAM = 100 as const;

/** Default BCP 47 locale used for formatting. */
export const DEFAULT_LOCALE = 'en-AE' as const;

/**
 * Tight, distortion-free SVG viewBox matching the official UAE Dirham vector geometry
 * ported from the MIT-licensed `dirham_symbol` Flutter package (`DirhamCustomPainter`).
 */
export const DIRHAM_SVG_VIEWBOX = '144 250 1196 1023' as const;

/** Aspect ratio (width / height) of the official UAE Dirham symbol viewBox. */
export const DIRHAM_SVG_ASPECT_RATIO = 1196 / 1023;

/**
 * Verified official UAE Dirham symbol vector path (outer contour + top & bottom counter holes).
 * Render with `fill-rule="evenodd"` and `preserveAspectRatio="xMidYMid meet"`.
 */
export const DIRHAM_SVG_PATH_DATA =
  'M474.94 1272.7L263.1 1272.7C260 1272.7 258 1272.5 256.64 1269.31' +
  'C287.57 1235.01 297.13 1192.54 302.78 1148.59' +
  'C304.5 1132 305.5 1115 305.62 1098.82' +
  'C305.72 1037.48 305.62 976.15 305.83 914.82' +
  'C305.83 908.57 304.33 906.69 297.94 906.82' +
  'C280.36 907.27 262.75 906.95 245.16 906.95' +
  'C204.85 906.95 178.16 885.95 160.36 851.61' +
  'C148.36 828.37 148.36 803.11 148.66 777.85' +
  'C153.5 782 160 788 178.83 798.49' +
  'C190 803 201 803.3 203.83 803.3' +
  'L293.7 803.43L293.7 713.57L238.79 713.7' +
  'C206.15 713.7 181.79 698.47 163.79 672.2' +
  'C150.4 652.67 144.42 630.73 144.29 607.13' +
  'C155 615 168 627 199.75 630.64L287.48 630.64' +
  'C286.77 565.27 287.36 499.89 286.32 434.53' +
  'C285.61 389.88 277.98 346.3 258.32 305.53' +
  'C250 287 242 270 230 253L260 250' +
  'C387.91 250 515.82 249.7 643.72 250.28' +
  'C712.09 250.59 779.37 259.76 845.13 279.17' +
  'C913.13 299.25 975.13 330.8 1028.88 377.31' +
  'C1069.23 412.2 1101.17 453.93 1125.88 501.19' +
  'C1142 532 1156 570 1166.5 609.33L1238.5 609.33' +
  'C1279.19 609.42 1305.58 631.01 1323.08 665.79' +
  'C1334.47 688.42 1334.78 712.86 1334.55 737.37' +
  'C1324 727 1310 714 1280.6 712.38L1188.6 712.23' +
  'L1188.67 801.98L1240.01 801.74' +
  'C1286.2 799.5 1320.81 832.45 1333.44 872.47' +
  'C1339.44 891.62 1339.25 911.24 1339.08 930.92' +
  'C1328 920 1313 907 1285.95 905.81L1178.25 905.65' +
  'C1163.01 967.84 1137.9 1025.54 1099.11 1076.91' +
  'C1060.32 1128.28 1011.69 1168.01 954.67 1197.52' +
  'C884.94 1233.6 810.12 1251.63 732.47 1259.66' +
  'C697.47 1263.28 662.36 1264.39 627.19 1264.34L474.94 1272.7Z' +
  'M730.42 593.1L991.36 593.24' +
  'C981.14 539.37 965.51 487.49 937.21 439.97' +
  'C907.6 390.24 867.14 352.29 815.21 326.81' +
  'C768.42 293 711.22 282.73 652.46 280.59' +
  'C591.9 278.37 531.28 280.2 470.68 279.59L470.68 576.87Z' +
  'M730.62 907L470.32 906.84L470.54 1192.84' +
  'C530.88 1191.94 591.27 1195.32 651.54 1190.57' +
  'C703.54 1186.47 753.85 1175.75 801.32 1153.57' +
  'C851.72 1129.98 892.62 1095.3 923.53 1048.86' +
  'C956.53 999.26 974.32 943.92 985.59 886.04Z';

/** Metadata describing the official UAE Dirham symbol representation. */
export const DIRHAM_SYMBOL_METADATA = {
  currencyCode: DIRHAM_CURRENCY_CODE,
  arabicSymbol: DIRHAM_ARABIC_SYMBOL,
  shortSymbol: DIRHAM_SHORT_SYMBOL,
  unicodeCodePoint: DIRHAM_UNICODE_CODEPOINT,
  unicodeChar: DIRHAM_UNICODE_CHAR,
  unicodeVersion: '18.0',
  viewBox: DIRHAM_SVG_VIEWBOX,
  aspectRatio: DIRHAM_SVG_ASPECT_RATIO,
} as const;
