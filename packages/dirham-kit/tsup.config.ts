import { defineConfig } from 'tsup';

export default defineConfig([
  // 1. Core framework-independent entry (Node.js, browsers, Vanilla JS, TypeScript)
  {
    entry: {
      index: 'src/index.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    outExtension({ format }) {
      return {
        js: format === 'esm' ? '.mjs' : '.cjs',
      };
    },
  },
  // 2. React server-safe entry (zero 'use client', safe in Next.js RSC)
  {
    entry: {
      'react/server': 'src/react/server.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: false,
    treeshake: true,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    outExtension({ format }) {
      return {
        js: format === 'esm' ? '.mjs' : '.cjs',
      };
    },
  },
  // 3. Full React entry (client-boundary components + context + static components)
  {
    entry: {
      'react/index': 'src/react/index.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: false,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    banner: {
      js: "'use client';",
    },
    outExtension({ format }) {
      return {
        js: format === 'esm' ? '.mjs' : '.cjs',
      };
    },
  },
]);
