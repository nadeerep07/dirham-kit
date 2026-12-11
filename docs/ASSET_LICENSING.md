# Asset Licensing & Unicode Status Audit

Last audited: 2026-12-11

## 1. Original Flutter Package Assets
Audited `dirham_symbol` (`v0.5.3`, MIT License, Copyright (c) 2025 Nadeer E P):

1. **`fonts/dirham_font.ttf` (EXCLUDED from `dirham-kit`)**
   - Binary `name` table inspection revealed:
     - `Copyright (c) 2025, arehm`
     - `FontForge 2.0 : Untitled5 : 28-3-2025`
     - No embedded SPDX or open-source license notice.
   - **Decision**: Because the third-party `.ttf` font file does not carry a verified open-source redistribution license, `dirham_font.ttf` is **NOT** bundled or redistributed in `dirham-kit`.

2. **`lib/src/widgets/dirham_vector_icon.dart` (REUSED under MIT)**
   - Contains the vector path geometry (`DirhamCustomPainter`) authored directly in the MIT-licensed `dirham_symbol` repository depicting the public official UAE Dirham currency symbol unveiled by the Central Bank of the UAE (CBUAE) on March 27, 2025.
   - **Decision**: Ported cleanly as `DIRHAM_SVG_PATH_DATA` (`viewBox="144 250 1196 1023"`, `preserveAspectRatio="xMidYMid meet"`) for OS-independent SVG rendering under the MIT License.

## 2. Unicode Standard Status
- **Official Code Point**: `U+20C3` (**UAE DIRHAM SIGN**, `\u20c3`).
- **Standard Release**: Formally published in **Unicode 18.0** on **September 16, 2026**.
- **Cross-Platform Rendering Guidance**: Native OS and system font adoption of Unicode 18.0 is rolling out progressively across macOS, iOS, Windows, Android, and Linux. Therefore:
  - `DirhamIcon` and `DirhamPrice` (`symbolType="icon"`) render the crisp SVG symbol by default for 100% consistent display across all browsers and operating systems.
  - `formatDirhamGlyph()` and `DIRHAM_UNICODE_CHAR` expose the verified official `U+20C3` code point for plain-text and future native-font environments.
