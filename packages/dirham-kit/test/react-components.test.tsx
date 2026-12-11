import * as React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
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
  useDirham,
  type DirhamSymbolPosition,
  type DirhamSymbolType,
} from '../src/react/index';
import * as ServerReact from '../src/react/server';
import type { DirhamSymbolPosition as ServerSymbolPosition } from '../src/react/server';

describe('DirhamIcon & DirhamSymbol', () => {
  it('renders accessible official SVG icon with preserveAspectRatio and currentColor', () => {
    render(<DirhamIcon size={32} title="Dirham" />);
    const svg = screen.getByRole('img', { name: 'UAE Dirham' });
    expect(svg).toHaveAttribute('viewBox', '144 250 1196 1023');
    expect(svg).toHaveAttribute('preserveAspectRatio', 'xMidYMid meet');
    expect(svg).toHaveAttribute('fill', 'currentColor');
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
  });

  it('supports decorative mode', () => {
    const { container } = render(<DirhamIcon decorative />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('role');
  });

  it('renders all 4 symbol types via DirhamSymbol', () => {
    const { container } = render(
      <div>
        <DirhamSymbol type="icon" />
        <DirhamSymbol type="arabic" />
        <DirhamSymbol type="aed" />
        <DirhamSymbol type="dh" />
      </div>,
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(screen.getByText('د.إ')).toBeInTheDocument();
    expect(screen.getByText('AED')).toBeInTheDocument();
    expect(screen.getByText('Dh')).toBeInTheDocument();
  });
});

describe('DirhamPrice, InlineDirhamText, DirhamPriceRange, DirhamSalePrice, DirhamBadge', () => {
  it('renders DirhamPrice with smart decimals, compact, Arabic, and fallback', () => {
    render(
      <div>
        <DirhamPrice amount={1500} symbolType="aed" />
        <DirhamPrice amount={99.99} symbolType="arabic" />
        <DirhamPrice amount={2500000} compact symbolType="aed" />
        <DirhamPrice amount="invalid" fallback="N/A" />
      </div>,
    );
    expect(screen.getByText('1,500')).toBeInTheDocument();
    expect(screen.getByText('99.99')).toBeInTheDocument();
    expect(screen.getByText('د.إ')).toBeInTheDocument();
    expect(screen.getByText('2.5M')).toBeInTheDocument();
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('supports independent symbolColor, amountColor, fontFamily, and verticalAlign', () => {
    const { container } = render(
      <DirhamPrice
        amount={420.5}
        symbolType="icon"
        symbolColor="#0F766E"
        amountColor="#111827"
        fontFamily="Georgia, serif"
        verticalAlign="middle"
      />,
    );
    const root = container.querySelector('.dirham-price') as HTMLElement;
    const svg = container.querySelector('svg') as SVGSVGElement;
    const amountEl = screen.getByText('420.50');
    expect(root.style.fontFamily).toContain('Georgia');
    expect(svg).toHaveAttribute('fill', '#0F766E');
    expect(svg.style.verticalAlign).toBe('middle');
    expect(amountEl.style.color).toBe('rgb(17, 24, 39)');
  });

  it('renders InlineDirhamText with prefix and suffix', () => {
    render(
      <InlineDirhamText prefix="Starting from" amount={99} suffix="per month" symbolType="aed" />,
    );
    expect(screen.getByText(/Starting from/)).toBeInTheDocument();
    expect(screen.getByText('99')).toBeInTheDocument();
    expect(screen.getByText(/per month/)).toBeInTheDocument();
  });

  it('renders DirhamPriceRange with repeated and single symbol modes', () => {
    const { rerender } = render(
      <DirhamPriceRange minAmount={50} maxAmount={150} symbolType="aed" repeatSymbol={true} />,
    );
    expect(screen.getAllByText('AED')).toHaveLength(2);
    expect(screen.getByText('50')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();

    rerender(
      <DirhamPriceRange
        minAmount={50}
        maxAmount={150}
        symbolType="aed"
        repeatSymbol={false}
        separator="to"
      />,
    );
    expect(screen.getAllByText('AED')).toHaveLength(1);
    expect(screen.getByText('to')).toBeInTheDocument();
  });

  it('renders DirhamSalePrice with percentage and saveAmount badges and layouts', () => {
    const { rerender } = render(
      <DirhamSalePrice originalAmount={200} saleAmount={150} symbolType="aed" />,
    );
    expect(screen.getByText('-25%')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
    expect(screen.getByText('200')).toBeInTheDocument();

    rerender(
      <DirhamSalePrice
        originalAmount={500}
        saleAmount={350}
        badgeType="saveAmount"
        layout="vertical"
        symbolType="aed"
      />,
    );
    expect(screen.getByText('Save AED 150')).toBeInTheDocument();
  });

  it('renders DirhamBadge as span or clickable button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <DirhamBadge amount={100} prefix="Free delivery over" suffix="today" onClick={onClick} />,
    );
    const btn = screen.getByRole('button');
    expect(btn).toHaveTextContent('Free delivery over');
    expect(btn).toHaveTextContent('100');
    expect(btn).toHaveTextContent('today');
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('DirhamProvider & nested overrides', () => {
  function ConsumerProbe() {
    const cfg = useDirham();
    return <span data-testid="probe">{`${cfg.locale}|${cfg.symbolType}|${cfg.showDecimals}`}</span>;
  }

  it('provides defaults, supports nested providers, and lets component props override', () => {
    render(
      <DirhamProvider locale="en-AE" symbolType="arabic" showDecimals={true}>
        <DirhamPrice amount={250} />
        <DirhamPrice amount={250} symbolType="aed" showDecimals={false} />
        <DirhamProvider symbolType="dh">
          <ConsumerProbe />
        </DirhamProvider>
      </DirhamProvider>,
    );

    expect(screen.getByText('250.00')).toBeInTheDocument();
    expect(screen.getByText('د.إ')).toBeInTheDocument();
    expect(screen.getByText('250')).toBeInTheDocument();
    expect(screen.getByText('AED')).toBeInTheDocument();
    expect(screen.getByTestId('probe')).toHaveTextContent('en-AE|dh|true');
  });
});

describe('DirhamInput', () => {
  it('formats live typing, handles clear button, and emits numeric & Fils callbacks', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onFilsChange = vi.fn();

    render(
      <DirhamInput
        aria-label="Payment amount"
        showClearButton
        onValueChange={onValueChange}
        onFilsChange={onFilsChange}
      />,
    );

    const input = screen.getByLabelText('Payment amount') as HTMLInputElement;
    await user.type(input, '1250.50');

    expect(input.value).toBe('1,250.50');
    expect(onValueChange).toHaveBeenLastCalledWith(1250.5);
    expect(onFilsChange).toHaveBeenLastCalledWith(125050);

    const clearBtn = screen.getByRole('button', { name: 'Clear amount' });
    await user.click(clearBtn);
    expect(input.value).toBe('');
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });

  it('handles paste of formatted Dirham strings and min/max validation', () => {
    const onValueChange = vi.fn();
    render(
      <DirhamInput
        aria-label="Invoice amount"
        minAmount={100}
        maxAmount={5000}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByLabelText('Invoice amount') as HTMLInputElement;

    fireEvent.paste(input, {
      clipboardData: {
        getData: () => 'AED 2,500.75',
      },
    });

    expect(input.value).toBe('2,500.75');
    expect(onValueChange).toHaveBeenLastCalledWith(2500.75);
    expect(input).not.toHaveAttribute('aria-invalid', 'true');

    // Type value below minAmount -> aria-invalid
    fireEvent.change(input, { target: { value: '50', selectionStart: 2 } });
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('AnimatedDirhamPrice', () => {
  it('immediately snaps when prefers-reduced-motion is enabled', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const onEnd = vi.fn();
    const { rerender } = render(
      <AnimatedDirhamPrice amount={100} duration={400} onAnimationEnd={onEnd} symbolType="aed" />,
    );
    expect(screen.getByText('100')).toBeInTheDocument();

    act(() => {
      rerender(
        <AnimatedDirhamPrice amount={500} duration={400} onAnimationEnd={onEnd} symbolType="aed" />,
      );
    });

    expect(screen.getByText('500')).toBeInTheDocument();
    expect(onEnd).toHaveBeenCalledWith(500);

    window.matchMedia = originalMatchMedia;
  });
});

describe('React SSR, Server-safe entry, HTML passthrough, and padDecimals', () => {
  it('forwards native HTML attributes (id, title, data-*, aria-*) without leaking config props', () => {
    render(
      <div>
        <DirhamPrice
          amount={1250.5}
          id="price-1"
          title="Total price"
          data-testid="price-node"
          data-currency="AED"
          symbolType="aed"
        />
        <DirhamSymbol type="aed" data-testid="sym-node" title="AED symbol" />
        <InlineDirhamText prefix="From" amount={99} data-testid="inline-node" id="inline-1" />
        <DirhamPriceRange minAmount={10} maxAmount={20} data-testid="range-node" />
        <DirhamSalePrice originalAmount={200} saleAmount={150} data-testid="sale-node" />
        <DirhamBadge amount={50} data-testid="badge-node" title="Promo" />
      </div>,
    );

    const priceEl = screen.getByTestId('price-node');
    expect(priceEl).toHaveAttribute('id', 'price-1');
    expect(priceEl).toHaveAttribute('title', 'Total price');
    expect(priceEl).toHaveAttribute('data-currency', 'AED');
    expect(priceEl).toHaveAttribute('aria-label', '1,250.50 UAE Dirhams');
    expect(priceEl).not.toHaveAttribute('symbolType');

    expect(screen.getByTestId('sym-node')).toHaveAttribute('title', 'AED symbol');
    expect(screen.getByTestId('inline-node')).toHaveAttribute('id', 'inline-1');
    expect(screen.getByTestId('range-node')).toBeInTheDocument();
    expect(screen.getByTestId('sale-node')).toBeInTheDocument();
    expect(screen.getByTestId('badge-node')).toHaveAttribute('title', 'Promo');
  });

  it('supports padDecimals and formatOnBlur on DirhamInput without disrupting active typing', async () => {
    const user = userEvent.setup();
    const onFilsChange = vi.fn();

    function ControlledWrapper() {
      const [val, setVal] = React.useState<number | null>(1250.5);
      return (
        <DirhamInput
          aria-label="Padded amount"
          value={val}
          padDecimals
          formatOnBlur
          allowNegative
          onValueChange={setVal}
          onFilsChange={onFilsChange}
        />
      );
    }

    render(<ControlledWrapper />);
    const input = screen.getByLabelText('Padded amount') as HTMLInputElement;

    // Initial blurred controlled numeric value 1250.5 pads to "1,250.50"
    expect(input.value).toBe('1,250.50');

    // Focus, clear, type "-42.5" — stays "-42.5" while typing, pads to "-42.50" on blur
    await user.clear(input);
    await user.type(input, '-42.5');
    expect(input.value).toBe('-42.5');
    expect(onFilsChange).toHaveBeenLastCalledWith(-4250);

    fireEvent.blur(input);
    expect(input.value).toBe('-42.50');
    expect(onFilsChange).toHaveBeenLastCalledWith(-4250);

    // Paste Arabic numerals and blur
    await user.clear(input);
    fireEvent.focus(input);
    fireEvent.paste(input, {
      clipboardData: {
        getData: () => '١٢٥٠٫٥',
      },
    });
    expect(input.value).toBe('1,250.5');
    fireEvent.blur(input);
    expect(input.value).toBe('1,250.50');
    expect(onFilsChange).toHaveBeenLastCalledWith(125050);
  });

  it('re-exports shared types and consistent server component aliases', () => {
    const pos: DirhamSymbolPosition = 'prefix';
    const srvPos: ServerSymbolPosition = pos;
    const symType: DirhamSymbolType = 'icon';
    expect(srvPos).toBe('prefix');
    expect(symType).toBe('icon');
    expect(ServerReact.DirhamPrice).toBe(ServerReact.ServerDirhamPrice);
    expect(ServerReact.DirhamBadge).toBe(ServerReact.ServerDirhamBadge);
  });

  it('renders static components and DirhamInput via renderToString without provider or SSR errors', () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const html = renderToString(
      <div>
        <ServerReact.DirhamIcon size={20} />
        <ServerReact.DirhamPrice amount={1250.5} symbolType="icon" data-testid="ssr-price" />
        <ServerReact.InlineDirhamText prefix="Total:" amount={99} suffix="AED" />
        <ServerReact.DirhamPriceRange minAmount={50} maxAmount={200} />
        <ServerReact.DirhamSalePrice originalAmount={300} saleAmount={210} />
        <ServerReact.DirhamBadge amount={75} prefix="Cashback" />
        <DirhamInput defaultValue={1250.5} padDecimals aria-label="SSR input" />
      </div>,
    );
    errSpy.mockRestore();

    expect(html).toContain('1,250.50');
    expect(html).toContain('data-testid="ssr-price"');
    expect(html).toContain('viewBox="144 250 1196 1023"');
    expect(html).toContain('-30%');
    expect(html).toContain('Cashback');
    expect(html).toContain('value="1,250.50"');
  });
});
