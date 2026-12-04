import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  calculatePrintMargin,
  formatNumber,
  parseNonNegativeNumber,
  parsePositiveNumber,
  type PrintMarginResult,
} from '../utils/calculators';

const DEFAULTS = {
  pageWidth: '210',
  pageHeight: '297',
  topMargin: '20',
  bottomMargin: '20',
  leftMargin: '15',
  rightMargin: '15',
  unit: 'mm' as 'mm' | 'cm' | 'in',
};

function computeFromStrings(state: typeof DEFAULTS): { data?: PrintMarginResult; error?: string } {
  const pw = parsePositiveNumber(state.pageWidth);
  const ph = parsePositiveNumber(state.pageHeight);
  if (pw === null || ph === null) {
    return { error: 'Page width and page height must be positive numbers.' };
  }
  const top = parseNonNegativeNumber(state.topMargin);
  const bottom = parseNonNegativeNumber(state.bottomMargin);
  const left = parseNonNegativeNumber(state.leftMargin);
  const right = parseNonNegativeNumber(state.rightMargin);
  if (top === null || bottom === null || left === null || right === null) {
    return { error: 'All margin values must be 0 or greater.' };
  }

  return calculatePrintMargin({
    pageWidth: pw,
    pageHeight: ph,
    topMargin: top,
    bottomMargin: bottom,
    leftMargin: left,
    rightMargin: right,
    unit: state.unit,
  });
}

export function PrintMarginCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => computeFromStrings(DEFAULTS));

  const applyPreset = (w: string, h: string, t: string, b: string, l: string, r: string, unit: 'mm' | 'cm' | 'in') => {
    const next = { pageWidth: w, pageHeight: h, topMargin: t, bottomMargin: b, leftMargin: l, rightMargin: r, unit };
    setForm(next);
    setOutcome(computeFromStrings(next));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(computeFromStrings(form));
  };

  const handleReset = () => {
    setForm(DEFAULTS);
    setOutcome(computeFromStrings(DEFAULTS));
  };

  const result = outcome.data;
  const dec = result?.unit === 'in' ? 3 : 2;

  const copyText = result
    ? [
        `RajPrintBox — Print Margin & Printable Area`,
        `Page Size: ${formatNumber(result.pageWidth, dec)} × ${formatNumber(result.pageHeight, dec)} ${result.unit}`,
        `Margins (T / B / L / R): ${formatNumber(result.topMargin, dec)} / ${formatNumber(result.bottomMargin, dec)} / ${formatNumber(result.leftMargin, dec)} / ${formatNumber(result.rightMargin, dec)} ${result.unit}`,
        `Content Area: ${formatNumber(result.contentWidth, dec)} × ${formatNumber(result.contentHeight, dec)} ${result.unit}`,
        `Printable Area: ${formatNumber(result.printableArea, 2)} ${result.unit}² (${formatNumber(result.usablePercentage, 1)}% of page)`,
      ].join('\n')
    : undefined;

  // Compute proportional SVG box for preview
  const svgPreview = (() => {
    if (!result) return null;
    const maxW = 140;
    const maxH = 160;
    const scale = Math.min(maxW / result.pageWidth, maxH / result.pageHeight);
    const boxW = result.pageWidth * scale;
    const boxH = result.pageHeight * scale;
    const originX = (180 - boxW) / 2;
    const originY = (180 - boxH) / 2;
    const contentX = originX + result.leftMargin * scale;
    const contentY = originY + result.topMargin * scale;
    const contentW = result.contentWidth * scale;
    const contentH = result.contentHeight * scale;
    return { originX, originY, boxW, boxH, contentX, contentY, contentW, contentH };
  })();

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyPreset('210', '297', '20', '20', '15', '15', 'mm')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              A4 Standard (mm)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('8.5', '11', '1', '1', '1', '1', 'in')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              Letter 1&quot; Margins
            </button>
            <button
              type="button"
              onClick={() => applyPreset('14.8', '21', '1.5', '1.5', '1.8', '1.2', 'cm')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              A5 Book Gutter (cm)
            </button>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Unit selector">
            {(['mm', 'cm', 'in'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => {
                  const next = { ...form, unit: u };
                  setForm(next);
                  setOutcome(computeFromStrings(next));
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                  form.unit === u
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-white dark:bg-[#0D1117] text-[#68717C] dark:text-slate-300 border-slate-200 dark:border-slate-800'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <CalculatorInput
            id="pm-width"
            label="Page Width"
            value={form.pageWidth}
            onChange={(val) => setForm((p) => ({ ...p, pageWidth: val }))}
            unit={form.unit}
            min="0.01"
          />
          <CalculatorInput
            id="pm-height"
            label="Page Height"
            value={form.pageHeight}
            onChange={(val) => setForm((p) => ({ ...p, pageHeight: val }))}
            unit={form.unit}
            min="0.01"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <CalculatorInput
            id="pm-top"
            label="Top Margin"
            value={form.topMargin}
            onChange={(val) => setForm((p) => ({ ...p, topMargin: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="pm-bottom"
            label="Bottom Margin"
            value={form.bottomMargin}
            onChange={(val) => setForm((p) => ({ ...p, bottomMargin: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="pm-left"
            label="Left Margin"
            value={form.leftMargin}
            onChange={(val) => setForm((p) => ({ ...p, leftMargin: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="pm-right"
            label="Right Margin"
            value={form.rightMargin}
            onChange={(val) => setForm((p) => ({ ...p, rightMargin: val }))}
            unit={form.unit}
            min="0"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Calculate Printable Area</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel
        title="Printable Content Area"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Content Width',
                  value: `${formatNumber(result.contentWidth, dec)} ${result.unit}`,
                  subtext: `Page width minus ${formatNumber(result.leftMargin + result.rightMargin, dec)} ${result.unit} side margins`,
                  highlight: true,
                },
                {
                  label: 'Content Height',
                  value: `${formatNumber(result.contentHeight, dec)} ${result.unit}`,
                  subtext: `Page height minus ${formatNumber(result.topMargin + result.bottomMargin, dec)} ${result.unit} vertical margins`,
                  highlight: true,
                },
                {
                  label: 'Printable Area',
                  value: `${formatNumber(result.printableArea, 2)} ${result.unit}²`,
                  subtext: `Out of ${formatNumber(result.totalPageArea, 2)} ${result.unit}² total page area`,
                },
                {
                  label: 'Usable Page Coverage',
                  value: `${formatNumber(result.usablePercentage, 1)}%`,
                  subtext: `${formatNumber(100 - result.usablePercentage, 1)}% reserved as whitespace margins`,
                },
              ]
            : []
        }
      >
        {result && svgPreview && (
          <div className="rounded-xl p-5 bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-6">
            <svg viewBox="0 0 180 180" className="w-44 h-44 shrink-0" role="img" aria-label="Proportional page margin diagram">
              <rect
                x={svgPreview.originX}
                y={svgPreview.originY}
                width={svgPreview.boxW}
                height={svgPreview.boxH}
                rx="3"
                className="fill-[#F6FAFB] dark:fill-[#141A23] stroke-slate-300 dark:stroke-slate-700"
                strokeWidth="1.5"
              />
              <rect
                x={svgPreview.contentX}
                y={svgPreview.contentY}
                width={svgPreview.contentW}
                height={svgPreview.contentH}
                rx="2"
                className="fill-[#087E9B]/15 dark:fill-[#16B8C4]/20 stroke-[#087E9B] dark:stroke-[#16B8C4]"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
            </svg>
            <div className="space-y-2 text-sm text-[#68717C] dark:text-slate-400">
              <h4 className="font-semibold text-[#17191F] dark:text-white">Proportional Live Page Preview</h4>
              <p className="leading-relaxed">
                The outer rectangle represents your full page ({formatNumber(result.pageWidth, dec)} × {formatNumber(result.pageHeight, dec)} {result.unit}), and the dashed teal box shows your exact printable content frame ({formatNumber(result.contentWidth, dec)} × {formatNumber(result.contentHeight, dec)} {result.unit}).
              </p>
            </div>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
