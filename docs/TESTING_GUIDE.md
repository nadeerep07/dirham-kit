# Testing Guide

## Automated Test Suites
Run all unit, React component, accessibility, SSR, and built-export verification tests:

```bash
pnpm test
```

### Coverage Areas
- `test/format.test.ts`: Smart decimals, fraction digit bounds, symbol types & positions, Arabic numerals, RTL isolate, negative/zero/large numbers, explicit rounding modes, invalid-input errors, compact notation, Unicode `U+20C3` glyph, SVG output.
- `test/parse-fils-input.test.ts`: Currency string parsing, Eastern Arabic & Persian numerals, European decimal commas, invalid input `null`/strict throw, float-safe Fils conversion, live input formatting & caret preservation, discount & savings math.
- `test/react-components.test.tsx`: All React components, `DirhamProvider` & nested override precedence, `DirhamInput` typing/paste/clear/validation, `AnimatedDirhamPrice` reduced-motion support, React SSR `renderToString` on `dirham-kit/react/server`.
- `test/exports.test.ts`: ESM/CJS/DTS/CSS distribution artifacts, zero-React core verification, `'use client'` boundary verification, Node.js CJS runtime execution.

## Packed Tarball Consumer Verification
Always verify the packed `.tgz` artifact in an isolated directory outside the workspace before releasing:

```bash
cd packages/dirham-kit
npm pack --pack-destination ../../.pack-check
tar -tzf ../../.pack-check/dirham-kit-0.1.0.tgz
```
