import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const pkg = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'packages/dirham-kit/package.json'), 'utf8'),
);
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nadeerep07.github.io/dirham-kit';

const docRoutes = [
  '/',
  '/docs',
  '/docs/installation',
  '/docs/quick-start',
  '/docs/core/formatting',
  '/docs/core/parsing',
  '/docs/core/fils-conversion',
  '/docs/react/dirham-icon',
  '/docs/react/dirham-price',
  '/docs/react/inline-dirham-text',
  '/docs/react/price-range',
  '/docs/react/sale-price',
  '/docs/react/discount-badge',
  '/docs/react/currency-input',
  '/docs/react/animated-price',
  '/docs/react/theme-provider',
  '/docs/guides/nextjs',
  '/docs/guides/vanilla-javascript',
  '/docs/guides/typescript',
  '/docs/guides/tailwind-css',
  '/docs/guides/arabic-rtl',
  '/docs/guides/ecommerce',
  '/docs/guides/flutter-migration',
  '/docs/api-reference',
  '/playground',
  '/examples',
  '/benchmarks',
  '/changelog',
];

const today = new Date().toISOString().slice(0, 10);

// 1. Generate sitemap.xml
const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  docRoutes
    .map(
      (route) =>
        `  <url>\n    <loc>${siteUrl}${route === '/' ? '' : route}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
    )
    .join('\n') +
  `\n</urlset>\n`;

// 2. Generate llms.txt
const llmsTxt = `# dirham-kit

> ${pkg.description}

- Package: \`${pkg.name}\`
- Version: \`${pkg.version}\`
- License: ${pkg.license}
- Author: Nadeer E P (https://www.nadeerep.in/)
- Repository: https://github.com/nadeerep07/dirham-kit
- Flutter Counterpart: https://pub.dev/packages/dirham_symbol

## Installation
\`\`\`bash
npm install dirham-kit
\`\`\`

## Supported Frameworks
- Node.js >= 18 (ESM & CJS)
- Vanilla JavaScript & TypeScript (zero React dependencies in core)
- React 18 & 19 (optional peerDependency)
- Next.js 14 & 15 App Router (dedicated \`dirham-kit/react/server\` RSC entry + \`dirham-kit/react\` client entry)

## Documentation
- Installation: ${siteUrl}/docs/installation
- Quick Start: ${siteUrl}/docs/quick-start
- Core Formatting: ${siteUrl}/docs/core/formatting
- Core Parsing: ${siteUrl}/docs/core/parsing
- Fils Conversion: ${siteUrl}/docs/core/fils-conversion
- DirhamIcon & DirhamSymbol: ${siteUrl}/docs/react/dirham-icon
- DirhamPrice: ${siteUrl}/docs/react/dirham-price
- InlineDirhamText: ${siteUrl}/docs/react/inline-dirham-text
- DirhamPriceRange: ${siteUrl}/docs/react/price-range
- DirhamSalePrice: ${siteUrl}/docs/react/sale-price
- DirhamBadge: ${siteUrl}/docs/react/discount-badge
- DirhamInput: ${siteUrl}/docs/react/currency-input
- AnimatedDirhamPrice: ${siteUrl}/docs/react/animated-price
- DirhamProvider & useDirham: ${siteUrl}/docs/react/theme-provider
- Next.js App Router Guide: ${siteUrl}/docs/guides/nextjs
- Arabic & RTL Guide: ${siteUrl}/docs/guides/arabic-rtl
- E-Commerce Guide: ${siteUrl}/docs/guides/ecommerce
- Flutter Migration Guide: ${siteUrl}/docs/guides/flutter-migration
- API Reference: ${siteUrl}/docs/api-reference
- Benchmarks: ${siteUrl}/benchmarks
- Interactive Playground: ${siteUrl}/playground
- Full Consolidated Reference: ${siteUrl}/llms-full.txt
`;

// 3. Generate llms-full.txt by consolidating authoritative docs
const publicApi = fs.readFileSync(path.join(rootDir, 'docs/PUBLIC_API.md'), 'utf8');
const aiGuide = fs.readFileSync(path.join(rootDir, 'docs/AI_INTEGRATION_GUIDE.md'), 'utf8');
const compat = fs.readFileSync(path.join(rootDir, 'docs/FRAMEWORK_COMPATIBILITY.md'), 'utf8');
const parity = fs.readFileSync(path.join(rootDir, 'docs/FEATURE_PARITY.md'), 'utf8');
const benchmarks = fs.readFileSync(path.join(rootDir, 'docs/BENCHMARKS.md'), 'utf8');

const llmsFullTxt = [
  llmsTxt.trim(),
  '---',
  publicApi.trim(),
  '---',
  aiGuide.trim(),
  '---',
  compat.trim(),
  '---',
  parity.trim(),
  '---',
  benchmarks.trim(),
].join('\n\n') + '\n';

const publicDir = path.join(rootDir, 'apps/docs/public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf8');

console.log(
  `Synced sitemap.xml (${docRoutes.length} routes), llms.txt (${llmsTxt.length} chars), llms-full.txt (${llmsFullTxt.length} chars) for ${pkg.name}@${pkg.version}`,
);
