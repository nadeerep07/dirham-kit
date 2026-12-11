# Benchmarks & Bundle Sizes

Measured on: **2026-12-11** · Runtime: **Node.js v26.9.0** (macOS) · Package: **`dirham-kit@0.1.0`**

## 1. Entry-Point Bundle Sizes

Measured directly from built distribution artifacts (`packages/dirham-kit/dist/*`) with `zlib.gzipSync(level: 9)` and `zlib.brotliCompressSync()`.

| Entry Point | Unminified Raw | Gzip (L9) | Brotli | Runtime Dependencies |
| :--- | :---: | :---: | :---: | :---: |
| `dirham-kit` (core ESM) | `21.46 kB` | `6.55 kB` | `5.67 kB` | `0` |
| `dirham-kit/react/server` (ESM) | `31.59 kB` | `8.04 kB` | `6.93 kB` | `0` (`react` peerDep) |
| `dirham-kit/react` (ESM) | `50.97 kB` | `12.40 kB` | `10.80 kB` | `0` (`react` peerDep) |
| `dirham-kit/styles.css` | `3.14 kB` | `0.94 kB` | `0.75 kB` | `0` |

## 2. Core Runtime Throughput

Methodology: `2,000` warm-up iterations followed by `50,000` timed iterations via `perf_hooks.performance.now()` on Node.js v26.9.0.

| Operation | 50,000 ops | Throughput |
| :--- | :---: | :---: |
| `formatDirham(1250.5)` | `39.4 ms` | `~1,267,688 ops/sec` |
| `formatDirham(1250.5, { symbolType: 'arabic', useEasternArabicNumerals: true })` | `38.5 ms` | `~1,297,651 ops/sec` |
| `formatDirhamCompact(2500000)` | `27.2 ms` | `~1,835,960 ops/sec` |
| `parseDirham("AED 1,250.50")` | `24.2 ms` | `~2,069,401 ops/sec` |
| `toFils(19.99)` | `2.8 ms` | `~17,923,826 ops/sec` |
| `formatDirhamInput("1234567.89")` | `51.2 ms` | `~977,375 ops/sec` |
