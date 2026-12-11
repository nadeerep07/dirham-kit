import * as fs from 'node:fs';
import * as path from 'node:path';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const distDir = path.resolve(__dirname, '../dist');
const require = createRequire(import.meta.url);

describe('Package distribution & exports verification', () => {
  it('produces all declared ESM, CJS, DTS, and CSS artifacts', () => {
    const requiredFiles = [
      'index.mjs',
      'index.cjs',
      'index.d.ts',
      'index.d.cts',
      'react/index.mjs',
      'react/index.cjs',
      'react/index.d.ts',
      'react/server.mjs',
      'react/server.cjs',
      'react/server.d.ts',
      'styles.css',
    ];

    for (const file of requiredFiles) {
      expect(fs.existsSync(path.join(distDir, file)), `Missing ${file}`).toBe(true);
    }
  });

  it('core entry point contains zero React or browser-only dependencies', () => {
    const coreEsm = fs.readFileSync(path.join(distDir, 'index.mjs'), 'utf8');
    expect(coreEsm).not.toMatch(/from\s+["']react["']/);
    expect(coreEsm).not.toMatch(/use client/);
  });

  it('server React entry contains no "use client" directive', () => {
    const serverEsm = fs.readFileSync(path.join(distDir, 'react/server.mjs'), 'utf8');
    expect(serverEsm).not.toMatch(/^['"]use client['"]/);
  });

  it('client React entry starts with "use client" directive', () => {
    const clientEsm = fs.readFileSync(path.join(distDir, 'react/index.mjs'), 'utf8');
    expect(clientEsm.trimStart().startsWith("'use client'")).toBe(true);
  });

  it('CJS core bundle loads and executes cleanly in Node.js', () => {
    const cjs = require(path.join(distDir, 'index.cjs')) as typeof import('../src/index');
    expect(cjs.formatDirham(1500)).toBe('AED 1,500');
    expect(cjs.toFils(19.99)).toBe(1999);
    expect(cjs.parseDirham('AED 1,250.50')).toBe(1250.5);
  });
});
