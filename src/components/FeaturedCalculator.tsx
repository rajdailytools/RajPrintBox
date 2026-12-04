import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PAPER_PRESETS, calculatePaperSize, formatNumber } from '../utils/calculators';

const FEATURED_SIZES = ['A4', 'A3', 'A5', 'Letter', 'Legal', 'Tabloid'] as const;
const FEATURED_DPIS = [72, 150, 300, 600] as const;

export function FeaturedCalculator() {
  const [sizeId, setSizeId] = useState<(typeof FEATURED_SIZES)[number]>('A4');
  const [dpi, setDpi] = useState<number>(300);

  const preset = PAPER_PRESETS.find((p) => p.id === sizeId) ?? PAPER_PRESETS[4];
  const calc = calculatePaperSize(preset.widthMm, preset.heightMm, 'mm', dpi, 'portrait').data!;
  const megapixels = (calc.widthPx * calc.heightPx) / 1_000_000;

  return (
    <div className="rounded-2xl bg-white dark:bg-[#141A23] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4]">
              Interactive Print Preview
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#17191F] dark:text-white tracking-tight">
              Instant Print Size &amp; Pixel Calculator
            </h2>
            <p className="mt-2 text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
              Test common paper formats and target DPI settings right here to check exact physical print dimensions and pixel requirements.
            </p>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-semibold text-[#17191F] dark:text-slate-200">
              Paper Size
            </span>
            <div className="grid grid-cols-3 gap-2">
              {FEATURED_SIZES.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSizeId(id)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    sizeId === id
                      ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                      : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]/60'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-semibold text-[#17191F] dark:text-slate-200">
              Resolution (DPI)
            </span>
            <div className="grid grid-cols-4 gap-2">
              {FEATURED_DPIS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDpi(value)}
                  className={`py-2.5 px-2 rounded-xl text-sm font-mono tabular-nums font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    dpi === value
                      ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                      : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]/60'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <Link
              to="/tools/paper-size-converter"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E9B] dark:text-[#16B8C4] hover:underline"
            >
              <span>Open Full Paper Size Converter</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/tools/dpi-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#68717C] dark:text-slate-400 hover:text-[#17191F] dark:hover:text-white"
            >
              <span>Check Image DPI</span>
            </Link>
          </div>
        </div>

        {/* Right: Live Calibrated Output Panel */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[#F6FAFB] dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <p className="text-xs text-[#68717C] dark:text-slate-400">{preset.standard}</p>
                <p className="text-base font-semibold text-[#17191F] dark:text-white mt-0.5">
                  Paper Size: {preset.name} · Resolution: {dpi} DPI
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4] tabular-nums">
                {formatNumber(megapixels, 2)} MP
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              <div className="rounded-xl bg-white dark:bg-[#141A23] border border-slate-200/80 dark:border-slate-800 p-4">
                <p className="text-xs font-medium text-[#68717C] dark:text-slate-400">
                  Print Dimensions (Metric)
                </p>
                <p className="mt-1.5 text-xl sm:text-2xl font-mono font-semibold tabular-nums text-[#17191F] dark:text-white">
                  {formatNumber(calc.widthMm, 1).replace(/\.0$/, '')} × {formatNumber(calc.heightMm, 1).replace(/\.0$/, '')} mm
                </p>
                <p className="mt-1 text-xs font-mono tabular-nums text-[#68717C] dark:text-slate-400">
                  {formatNumber(calc.widthCm, 2)} × {formatNumber(calc.heightCm, 2)} cm
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#141A23] border border-slate-200/80 dark:border-slate-800 p-4">
                <p className="text-xs font-medium text-[#68717C] dark:text-slate-400">
                  Print Dimensions (Imperial)
                </p>
                <p className="mt-1.5 text-xl sm:text-2xl font-mono font-semibold tabular-nums text-[#17191F] dark:text-white">
                  {formatNumber(calc.widthIn, 2)} × {formatNumber(calc.heightIn, 2)} in
                </p>
                <p className="mt-1 text-xs font-mono tabular-nums text-[#68717C] dark:text-slate-400">
                  Area: {formatNumber(calc.areaSqM, 4)} m²
                </p>
              </div>

              <div className="sm:col-span-2 rounded-xl bg-white dark:bg-[#141A23] border border-[#087E9B]/35 dark:border-[#16B8C4]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#68717C] dark:text-slate-400">
                    Estimated Pixel Dimensions at {dpi} DPI
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#087E9B] dark:text-[#16B8C4]">
                    {calc.widthPx.toLocaleString('en-US')} × {calc.heightPx.toLocaleString('en-US')} px
                  </p>
                </div>
                <div className="text-xs text-[#68717C] dark:text-slate-400 sm:text-right">
                  <p className="font-medium text-[#17191F] dark:text-slate-200">
                    {dpi >= 300 ? 'Commercial Print Quality' : dpi >= 150 ? 'Poster / Viewing Print' : 'Screen / Draft Preview'}
                  </p>
                  <p className="mt-0.5 font-mono tabular-nums">Ratio {calc.aspectRatio}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
