'use client';

import * as React from 'react';
import {
  formatDirham,
  formatDirhamCompact,
  formatDirhamGlyph,
  toFils,
  type DirhamSymbolPosition,
  type DirhamSymbolType,
} from 'dirham-kit';
import {
  AnimatedDirhamPrice,
  DirhamBadge,
  DirhamIcon,
  DirhamInput,
  DirhamPrice,
  DirhamPriceRange,
  DirhamProvider,
  DirhamSalePrice,
  DirhamSymbol,
  InlineDirhamText,
} from 'dirham-kit/react';
import { CodeBlock } from './CodeBlock';

type DemoTab =
  | 'icon'
  | 'price'
  | 'inline'
  | 'range'
  | 'sale'
  | 'discountBadge'
  | 'promoBadge'
  | 'input'
  | 'animated'
  | 'theme';

const TABS: { id: DemoTab; label: string }[] = [
  { id: 'icon', label: 'Standalone Symbol' },
  { id: 'price', label: 'Currency Price' },
  { id: 'inline', label: 'Inline Text' },
  { id: 'range', label: 'Price Range' },
  { id: 'sale', label: 'Sale Price' },
  { id: 'discountBadge', label: 'Discount Badge' },
  { id: 'promoBadge', label: 'Promotional Badge' },
  { id: 'input', label: 'Currency Input' },
  { id: 'animated', label: 'Animated Price' },
  { id: 'theme', label: 'Theme Provider' },
];

export function PlaygroundClient() {
  const [activeTab, setActiveTab] = React.useState<DemoTab>('price');
  const [amount, setAmount] = React.useState<number>(1250.5);
  const [maxAmount, setMaxAmount] = React.useState<number>(2500);
  const [originalAmount, setOriginalAmount] = React.useState<number>(500);
  const [saleAmount, setSaleAmount] = React.useState<number>(350);
  const [symbolType, setSymbolType] = React.useState<DirhamSymbolType>('icon');
  const [symbolPosition, setSymbolPosition] = React.useState<DirhamSymbolPosition>('auto');
  const [locale, setLocale] = React.useState<string>('en-AE');
  const [showDecimals, setShowDecimals] = React.useState<'auto' | 'true' | 'false'>('auto');
  const [compact, setCompact] = React.useState<boolean>(false);
  const [useEasternArabic, setUseEasternArabic] = React.useState<boolean>(false);
  const [color, setColor] = React.useState<string>('#007a3d');
  const [fontSize, setFontSize] = React.useState<number>(28);
  const [fontWeight, setFontWeight] = React.useState<number>(700);
  const [symbolSize, setSymbolSize] = React.useState<number>(26);
  const [spacing, setSpacing] = React.useState<number>(6);
  const [previewDark, setPreviewDark] = React.useState<boolean>(false);

  // Component-specific controls
  const [prefix, setPrefix] = React.useState<string>('Starting from');
  const [suffix, setSuffix] = React.useState<string>('per month');
  const [repeatSymbol, setRepeatSymbol] = React.useState<boolean>(true);
  const [rangeSeparator, setRangeSeparator] = React.useState<string>('–');
  const [saleLayout, setSaleLayout] = React.useState<'horizontal' | 'vertical'>('horizontal');
  const [badgeType, setBadgeType] = React.useState<'percentage' | 'saveAmount'>('percentage');
  const [inputVal, setInputVal] = React.useState<number | null>(1250.5);
  const [inputFils, setInputFils] = React.useState<number | null>(125050);
  const [padDecimals, setPadDecimals] = React.useState<boolean>(true);
  const [animatedAmount, setAnimatedAmount] = React.useState<number>(1250.5);

  const resolvedDecimals =
    showDecimals === 'auto' ? undefined : showDecimals === 'true' ? true : false;

  const sharedProps = {
    symbolType,
    symbolPosition,
    locale,
    showDecimals: resolvedDecimals,
    compact,
    useEasternArabicNumerals: useEasternArabic,
    color,
    fontSize,
    fontWeight,
    symbolSize,
    symbolSpacing: spacing,
  };

  const reactCode = React.useMemo(() => {
    const commonAttrs = [
      symbolType !== 'icon' ? `symbolType="${symbolType}"` : '',
      symbolPosition !== 'auto' ? `symbolPosition="${symbolPosition}"` : '',
      locale !== 'en-AE' ? `locale="${locale}"` : '',
      resolvedDecimals !== undefined ? `showDecimals={${resolvedDecimals}}` : '',
      compact ? 'compact' : '',
      useEasternArabic ? 'useEasternArabicNumerals' : '',
      `fontSize={${fontSize}}`,
      `fontWeight={${fontWeight}}`,
      `color="${color}"`,
    ]
      .filter(Boolean)
      .join('\n  ');

    switch (activeTab) {
      case 'icon':
        return `import { DirhamIcon, DirhamSymbol } from 'dirham-kit/react';\n\n<DirhamIcon size={${symbolSize}} color="${color}" />\n<DirhamSymbol type="${symbolType}" size={${symbolSize}} color="${color}" />`;
      case 'price':
        return `import { DirhamPrice } from 'dirham-kit/react';\n\n<DirhamPrice\n  amount={${amount}}\n  ${commonAttrs}\n/>`;
      case 'inline':
        return `import { InlineDirhamText } from 'dirham-kit/react';\n\n<InlineDirhamText\n  prefix="${prefix}"\n  amount={${amount}}\n  suffix="${suffix}"\n  ${commonAttrs}\n/>`;
      case 'range':
        return `import { DirhamPriceRange } from 'dirham-kit/react';\n\n<DirhamPriceRange\n  minAmount={${amount}}\n  maxAmount={${maxAmount}}\n  separator="${rangeSeparator}"\n  repeatSymbol={${repeatSymbol}}\n  ${commonAttrs}\n/>`;
      case 'sale':
      case 'discountBadge':
        return `import { DirhamSalePrice } from 'dirham-kit/react';\n\n<DirhamSalePrice\n  originalAmount={${originalAmount}}\n  saleAmount={${saleAmount}}\n  layout="${saleLayout}"\n  badgeType="${badgeType}"\n  ${commonAttrs}\n/>`;
      case 'promoBadge':
        return `import { DirhamBadge } from 'dirham-kit/react';\n\n<DirhamBadge\n  amount={${amount}}\n  prefix="${prefix}"\n  suffix="${suffix}"\n  symbolType="${symbolType}"\n/>`;
      case 'input':
        return `import { DirhamInput } from 'dirham-kit/react';\n\n<DirhamInput\n  defaultValue={${amount}}\n  symbolType="${symbolType}"\n  locale="${locale}"\n  showClearButton\n  onValueChange={(value) => console.log('AED:', value)}\n  onFilsChange={(fils) => console.log('Fils:', fils)}\n/>`;
      case 'animated':
        return `import { AnimatedDirhamPrice } from 'dirham-kit/react';\n\n<AnimatedDirhamPrice\n  amount={${animatedAmount}}\n  duration={500}\n  easing="easeOutCubic"\n  ${commonAttrs}\n/>`;
      case 'theme':
        return `import { DirhamProvider, DirhamPrice } from 'dirham-kit/react';\n\n<DirhamProvider\n  locale="${locale}"\n  symbolType="${symbolType}"\n  showDecimals={${resolvedDecimals ?? true}}\n  symbolPosition="${symbolPosition}"\n>\n  <DirhamPrice amount={${amount}} />\n  <DirhamPrice amount={${amount}} symbolType="aed" />\n</DirhamProvider>`;
    }
  }, [
    activeTab,
    amount,
    maxAmount,
    originalAmount,
    saleAmount,
    symbolType,
    symbolPosition,
    locale,
    resolvedDecimals,
    compact,
    useEasternArabic,
    color,
    fontSize,
    fontWeight,
    symbolSize,
    prefix,
    suffix,
    repeatSymbol,
    rangeSeparator,
    saleLayout,
    badgeType,
    animatedAmount,
  ]);

  const jsOutput = React.useMemo(() => {
    const opts = {
      symbolType,
      symbolPosition,
      locale,
      showDecimals: resolvedDecimals,
      useEasternArabicNumerals: useEasternArabic,
    };
    const formatted = compact ? formatDirhamCompact(amount, opts) : formatDirham(amount, opts);
    const glyph = formatDirhamGlyph(amount, {
      locale,
      showDecimals: resolvedDecimals,
      useEasternArabicNumerals: useEasternArabic,
    });
    const fils = toFils(amount);
    return `import { formatDirham, formatDirhamGlyph, toFils } from 'dirham-kit';\n\nformatDirham(${amount}, ${JSON.stringify(opts)})\n// => "${formatted}"\n\nformatDirhamGlyph(${amount})\n// => "${glyph}"\n\ntoFils(${amount})\n// => ${fils}`;
  }, [amount, symbolType, symbolPosition, locale, resolvedDecimals, compact, useEasternArabic]);

  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem' }}>
      <h1 style={{ marginTop: 0, marginBottom: '0.5rem' }}>Interactive Playground</h1>
      <p style={{ color: 'var(--text-muted)', marginTop: 0, marginBottom: '1.5rem' }}>
        Configure properties live using the real <code>dirham-kit</code> package and
        copy production-ready React or JavaScript code.
      </p>

      <div className="tab-strip" role="tablist" aria-label="Component demos">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            data-active={activeTab === t.id}
            className="tab-pill"
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="playground-grid">
        {/* Controls */}
        <aside className="card">
          <h2 style={{ marginTop: 0, fontSize: '1rem' }}>Controls</h2>

          <div className="control-group">
            <label htmlFor="pg-amount">Amount</label>
            <input
              id="pg-amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
            />
          </div>

          {activeTab === 'range' ? (
            <>
              <div className="control-group">
                <label htmlFor="pg-max">Max Amount</label>
                <input
                  id="pg-max"
                  type="number"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(Number(e.target.value) || 0)}
                />
              </div>
              <div className="control-group">
                <label htmlFor="pg-sep">Separator</label>
                <input
                  id="pg-sep"
                  type="text"
                  value={rangeSeparator}
                  onChange={(e) => setRangeSeparator(e.target.value)}
                />
              </div>
              <label style={{ display: 'flex', gap: 8, fontSize: '0.85rem', marginBottom: 12 }}>
                <input
                  type="checkbox"
                  checked={repeatSymbol}
                  onChange={(e) => setRepeatSymbol(e.target.checked)}
                />
                Repeat symbol
              </label>
            </>
          ) : null}

          {activeTab === 'sale' || activeTab === 'discountBadge' ? (
            <>
              <div className="control-group">
                <label htmlFor="pg-orig">Original Amount</label>
                <input
                  id="pg-orig"
                  type="number"
                  value={originalAmount}
                  onChange={(e) => setOriginalAmount(Number(e.target.value) || 0)}
                />
              </div>
              <div className="control-group">
                <label htmlFor="pg-sale">Sale Amount</label>
                <input
                  id="pg-sale"
                  type="number"
                  value={saleAmount}
                  onChange={(e) => setSaleAmount(Number(e.target.value) || 0)}
                />
              </div>
              <div className="control-group">
                <label htmlFor="pg-layout">Layout</label>
                <select
                  id="pg-layout"
                  value={saleLayout}
                  onChange={(e) => setSaleLayout(e.target.value as 'horizontal' | 'vertical')}
                >
                  <option value="horizontal">Horizontal</option>
                  <option value="vertical">Vertical</option>
                </select>
              </div>
              <div className="control-group">
                <label htmlFor="pg-badge-type">Badge Type</label>
                <select
                  id="pg-badge-type"
                  value={badgeType}
                  onChange={(e) => setBadgeType(e.target.value as 'percentage' | 'saveAmount')}
                >
                  <option value="percentage">Percentage (-30%)</option>
                  <option value="saveAmount">Save Amount (Save AED 150)</option>
                </select>
              </div>
            </>
          ) : null}

          {activeTab === 'inline' || activeTab === 'promoBadge' ? (
            <>
              <div className="control-group">
                <label htmlFor="pg-prefix">Prefix</label>
                <input
                  id="pg-prefix"
                  type="text"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                />
              </div>
              <div className="control-group">
                <label htmlFor="pg-suffix">Suffix</label>
                <input
                  id="pg-suffix"
                  type="text"
                  value={suffix}
                  onChange={(e) => setSuffix(e.target.value)}
                />
              </div>
            </>
          ) : null}

          <div className="control-group">
            <label htmlFor="pg-sym">Symbol Type</label>
            <select
              id="pg-sym"
              value={symbolType}
              onChange={(e) => setSymbolType(e.target.value as DirhamSymbolType)}
            >
              <option value="icon">icon (Official SVG)</option>
              <option value="arabic">arabic (د.إ)</option>
              <option value="aed">aed (AED)</option>
              <option value="dh">dh (Dh)</option>
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="pg-pos">Symbol Position</label>
            <select
              id="pg-pos"
              value={symbolPosition}
              onChange={(e) => setSymbolPosition(e.target.value as DirhamSymbolPosition)}
            >
              <option value="auto">auto</option>
              <option value="prefix">prefix</option>
              <option value="suffix">suffix</option>
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="pg-locale">Locale</label>
            <select id="pg-locale" value={locale} onChange={(e) => setLocale(e.target.value)}>
              <option value="en-AE">en-AE</option>
              <option value="ar-AE">ar-AE</option>
              <option value="en-US">en-US</option>
              <option value="de-DE">de-DE</option>
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="pg-dec">Decimals</label>
            <select
              id="pg-dec"
              value={showDecimals}
              onChange={(e) => setShowDecimals(e.target.value as 'auto' | 'true' | 'false')}
            >
              <option value="auto">Smart Auto</option>
              <option value="true">Always Show (.00)</option>
              <option value="false">Hide Decimals</option>
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="pg-color">Color ({color})</label>
            <input
              id="pg-color"
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{ width: '100%', height: 34, cursor: 'pointer' }}
            />
          </div>

          <div className="control-group">
            <label htmlFor="pg-fs">Font Size ({fontSize}px)</label>
            <input
              id="pg-fs"
              type="range"
              min={12}
              max={56}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label htmlFor="pg-fw">Font Weight ({fontWeight})</label>
            <input
              id="pg-fw"
              type="range"
              min={300}
              max={900}
              step={100}
              value={fontWeight}
              onChange={(e) => setFontWeight(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label htmlFor="pg-ss">Symbol Size ({symbolSize}px)</label>
            <input
              id="pg-ss"
              type="range"
              min={12}
              max={64}
              value={symbolSize}
              onChange={(e) => setSymbolSize(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label htmlFor="pg-sp">Spacing ({spacing}px)</label>
            <input
              id="pg-sp"
              type="range"
              min={0}
              max={20}
              value={spacing}
              onChange={(e) => setSpacing(Number(e.target.value))}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem' }}>
            <label style={{ display: 'flex', gap: 8 }}>
              <input
                type="checkbox"
                checked={compact}
                onChange={(e) => setCompact(e.target.checked)}
              />
              Compact notation
            </label>
            <label style={{ display: 'flex', gap: 8 }}>
              <input
                type="checkbox"
                checked={useEasternArabic}
                onChange={(e) => setUseEasternArabic(e.target.checked)}
              />
              Eastern Arabic numerals (٠١٢٣)
            </label>
            <label style={{ display: 'flex', gap: 8 }}>
              <input
                type="checkbox"
                checked={previewDark}
                onChange={(e) => setPreviewDark(e.target.checked)}
              />
              Dark preview canvas
            </label>
          </div>
        </aside>

        {/* Live Preview + Generated Code */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div
            className="card"
            style={{
              minHeight: 200,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              background: previewDark ? '#0e1411' : '#ffffff',
              color: previewDark ? '#f0f5f2' : '#0f1714',
              borderColor: previewDark ? '#24302a' : 'var(--border)',
            }}
          >
            {activeTab === 'icon' ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <DirhamIcon size={symbolSize} color={color} />
                <DirhamSymbol type={symbolType} size={symbolSize} color={color} />
              </div>
            ) : null}

            {activeTab === 'price' ? <DirhamPrice amount={amount} {...sharedProps} /> : null}

            {activeTab === 'inline' ? (
              <InlineDirhamText
                prefix={prefix}
                amount={amount}
                suffix={suffix}
                {...sharedProps}
              />
            ) : null}

            {activeTab === 'range' ? (
              <DirhamPriceRange
                minAmount={amount}
                maxAmount={maxAmount}
                separator={rangeSeparator}
                repeatSymbol={repeatSymbol}
                {...sharedProps}
              />
            ) : null}

            {activeTab === 'sale' || activeTab === 'discountBadge' ? (
              <DirhamSalePrice
                originalAmount={originalAmount}
                saleAmount={saleAmount}
                layout={saleLayout}
                badgeType={badgeType}
                {...sharedProps}
              />
            ) : null}

            {activeTab === 'promoBadge' ? (
              <DirhamBadge
                amount={amount}
                prefix={prefix}
                suffix={suffix}
                symbolType={symbolType}
                locale={locale}
                showDecimals={resolvedDecimals}
              />
            ) : null}

            {activeTab === 'input' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
                <DirhamInput
                  defaultValue={amount}
                  symbolType={symbolType}
                  symbolPosition={symbolPosition}
                  locale={locale}
                  padDecimals={padDecimals}
                  formatOnBlur={padDecimals}
                  showClearButton
                  aria-label="Playground currency input"
                  onValueChange={setInputVal}
                  onFilsChange={setInputFils}
                />
                <label style={{ display: 'flex', gap: 6, fontSize: '0.82rem' }}>
                  <input
                    type="checkbox"
                    checked={padDecimals}
                    onChange={(e) => setPadDecimals(e.target.checked)}
                  />
                  padDecimals &amp; formatOnBlur
                </label>
                <div style={{ fontSize: '0.84rem', opacity: 0.75 }}>
                  Parsed AED: <strong>{inputVal ?? 'null'}</strong> · Fils:{' '}
                  <strong>{inputFils ?? 'null'}</strong>
                </div>
              </div>
            ) : null}

            {activeTab === 'animated' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
                <AnimatedDirhamPrice amount={animatedAmount} duration={500} {...sharedProps} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setAnimatedAmount((v) => Math.max(0, v - 250))}
                  >
                    -250
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setAnimatedAmount((v) => v + 250)}
                  >
                    +250
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setAnimatedAmount(9999.99)}
                  >
                    9,999.99
                  </button>
                </div>
              </div>
            ) : null}

            {activeTab === 'theme' ? (
              <DirhamProvider
                locale={locale}
                symbolType={symbolType}
                showDecimals={resolvedDecimals ?? true}
                symbolPosition={symbolPosition}
                color={color}
                fontSize={fontSize}
                fontWeight={fontWeight}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
                  <DirhamPrice amount={amount} />
                  <DirhamPrice amount={amount} symbolType="aed" />
                </div>
              </DirhamProvider>
            ) : null}
          </div>

          <div>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '0.95rem' }}>React Code</h3>
            <CodeBlock code={reactCode} language="tsx" />
          </div>

          <div>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '0.95rem' }}>
              Core JavaScript Output (Live)
            </h3>
            <CodeBlock code={jsOutput} language="ts" />
          </div>
        </div>
      </div>
    </div>
  );
}
