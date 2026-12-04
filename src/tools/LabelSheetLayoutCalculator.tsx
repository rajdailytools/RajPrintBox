import { useState } from 'react';
import { Calculator, RotateCcw, Sparkles } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  calculateLabelSheetLayout,
  formatNumber,
  parseNonNegativeNumber,
  parsePositiveNumber,
  type LabelLayoutResult,
} from '../utils/calculators';

const DEFAULTS = {
  unit: 'mm' as 'mm' | 'cm' | 'in',
  sheetWidth: '210',
  sheetHeight: '297',
  labelWidth: '85',
  labelHeight: '55',
  horizontalGap: '4',
  verticalGap: '4',
  topMargin: '10',
  bottomMargin: '10',
  leftMargin: '10',
  rightMargin: '10',
};

function computeFromStrings(state: typeof DEFAULTS): { data?: LabelLayoutResult; error?: string } {
  const sw = parsePositiveNumber(state.sheetWidth);
  const sh = parsePositiveNumber(state.sheetHeight);
  if (sw === null || sh === null) return { error: 'Sheet width and height must be positive numbers.' };

  const lw = parsePositiveNumber(state.labelWidth);
  const lh = parsePositiveNumber(state.labelHeight);
  if (lw === null || lh === null) return { error: 'Label width and height must be positive numbers.' };

  const hg = parseNonNegativeNumber(state.horizontalGap);
  const vg = parseNonNegativeNumber(state.verticalGap);
  const tm = parseNonNegativeNumber(state.topMargin);
  const bm = parseNonNegativeNumber(state.bottomMargin);
  const lm = parseNonNegativeNumber(state.leftMargin);
  const rm = parseNonNegativeNumber(state.rightMargin);
  if (hg === null || vg === null || tm === null || bm === null || lm === null || rm === null) {
    return { error: 'Gaps and margins must be 0 or greater.' };
  }

  return calculateLabelSheetLayout({
    sheetWidth: sw,
    sheetHeight: sh,
    labelWidth: lw,
    labelHeight: lh,
    horizontalGap: hg,
    verticalGap: vg,
    topMargin: tm,
    bottomMargin: bm,
    leftMargin: lm,
    rightMargin: rm,
    unit: state.unit,
  });
}

export function LabelSheetLayoutCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => computeFromStrings(DEFAULTS));

  const applyPreset = (next: typeof DEFAULTS) => {
    setForm(next);
    setOutcome(computeFromStrings(next));
  };

  const handleSwapLabelOrientation = () => {
    const next = {
      ...form,
      labelWidth: form.labelHeight,
      labelHeight: form.labelWidth,
    };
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
        `RajPrintBox — Label & Sheet Layout Plan`,
        `Sheet: ${formatNumber(result.sheetWidth, dec)} × ${formatNumber(result.sheetHeight, dec)} ${result.unit}`,
        `Label: ${formatNumber(result.labelWidth, dec)} × ${formatNumber(result.labelHeight, dec)} ${result.unit}`,
        `Layout: ${result.columns} columns × ${result.rows} rows = ${result.totalLabels} labels per sheet`,
        `Leftover Usable Space: ${formatNumber(result.leftoverHorizontal, dec)} ${result.unit} horizontal · ${formatNumber(result.leftoverVertical, dec)} ${result.unit} vertical`,
        `Sheet Utilisation: ${formatNumber(result.utilizationPercent, 1)}%`,
      ].join('\n')
    : undefined;

  // Build scaled SVG coordinates for live sheet grid preview
  const svgGrid = (() => {
    if (!result) return null;
    const viewW = 240;
    const viewH = 260;
    const pad = 16;
    const scale = Math.min((viewW - pad * 2) / result.sheetWidth, (viewH - pad * 2) / result.sheetHeight);
    const sheetW = result.sheetWidth * scale;
    const sheetH = result.sheetHeight * scale;
    const ox = (viewW - sheetW) / 2;
    const oy = (viewH - sheetH) / 2;

    const cells: Array<{ x: number; y: number; w: number; h: number; key: string }> = [];
    const maxRenderCols = Math.min(result.columns, 25);
    const maxRenderRows = Math.min(result.rows, 25);

    for (let r = 0; r < maxRenderRows; r++) {
      for (let c = 0; c < maxRenderCols; c++) {
        cells.push({
          key: `${r}-${c}`,
          x: ox + (result.leftMargin + c * (result.labelWidth + result.horizontalGap)) * scale,
          y: oy + (result.topMargin + r * (result.labelHeight + result.verticalGap)) * scale,
          w: result.labelWidth * scale,
          h: result.labelHeight * scale,
        });
      }
    }

    return {
      viewW,
      viewH,
      ox,
      oy,
      sheetW,
      sheetH,
      usableX: ox + result.leftMargin * scale,
      usableY: oy + result.topMargin * scale,
      usableW: result.usableWidth * scale,
      usableH: result.usableHeight * scale,
      cells,
      truncated: result.columns > 25 || result.rows > 25,
    };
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
              onClick={() => applyPreset(DEFAULTS)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              A4 Business Cards (85×55 mm)
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  unit: 'mm',
                  sheetWidth: '320',
                  sheetHeight: '450',
                  labelWidth: '90',
                  labelHeight: '50',
                  horizontalGap: '4',
                  verticalGap: '4',
                  topMargin: '10',
                  bottomMargin: '10',
                  leftMargin: '10',
                  rightMargin: '10',
                })
              }
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              SRA3 Press Sheet (320×450 mm)
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  unit: 'in',
                  sheetWidth: '8.5',
                  sheetHeight: '11',
                  labelWidth: '2.625',
                  labelHeight: '1',
                  horizontalGap: '0.125',
                  verticalGap: '0',
                  topMargin: '0.5',
                  bottomMargin: '0.5',
                  leftMargin: '0.1875',
                  rightMargin: '0.1875',
                })
              }
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              Letter 30-Up Address Labels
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

        {/* Sheet & Label Dimensions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CalculatorInput
            id="ls-sheet-w"
            label="Sheet Width"
            value={form.sheetWidth}
            onChange={(val) => setForm((p) => ({ ...p, sheetWidth: val }))}
            unit={form.unit}
            min="0.01"
          />
          <CalculatorInput
            id="ls-sheet-h"
            label="Sheet Height"
            value={form.sheetHeight}
            onChange={(val) => setForm((p) => ({ ...p, sheetHeight: val }))}
            unit={form.unit}
            min="0.01"
          />
          <CalculatorInput
            id="ls-label-w"
            label="Label Width"
            value={form.labelWidth}
            onChange={(val) => setForm((p) => ({ ...p, labelWidth: val }))}
            unit={form.unit}
            min="0.01"
          />
          <CalculatorInput
            id="ls-label-h"
            label="Label Height"
            value={form.labelHeight}
            onChange={(val) => setForm((p) => ({ ...p, labelHeight: val }))}
            unit={form.unit}
            min="0.01"
          />
        </div>

        {/* Gaps & Margins */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <CalculatorInput
            id="ls-hgap"
            label="Horizontal Gap"
            value={form.horizontalGap}
            onChange={(val) => setForm((p) => ({ ...p, horizontalGap: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="ls-vgap"
            label="Vertical Gap"
            value={form.verticalGap}
            onChange={(val) => setForm((p) => ({ ...p, verticalGap: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="ls-top-m"
            label="Top Margin"
            value={form.topMargin}
            onChange={(val) => setForm((p) => ({ ...p, topMargin: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="ls-bot-m"
            label="Bottom Margin"
            value={form.bottomMargin}
            onChange={(val) => setForm((p) => ({ ...p, bottomMargin: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="ls-left-m"
            label="Left Margin"
            value={form.leftMargin}
            onChange={(val) => setForm((p) => ({ ...p, leftMargin: val }))}
            unit={form.unit}
            min="0"
          />
          <CalculatorInput
            id="ls-right-m"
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
            <span>Calculate Sheet Layout</span>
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
        title="Maximum Labels per Sheet & Yield"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Maximum Labels per Sheet',
                  value: `${result.totalLabels} label${result.totalLabels === 1 ? '' : 's'}`,
                  subtext: `${result.columns} column${result.columns === 1 ? '' : 's'} × ${result.rows} row${result.rows === 1 ? '' : 's'}`,
                  highlight: true,
                },
                {
                  label: 'Sheet Utilisation',
                  value: `${formatNumber(result.utilizationPercent, 1)}%`,
                  subtext: `Usable area: ${formatNumber(result.usableWidth, dec)} × ${formatNumber(result.usableHeight, dec)} ${result.unit}`,
                  highlight: true,
                },
                {
                  label: 'Leftover Horizontal Space',
                  value: `${formatNumber(result.leftoverHorizontal, dec)} ${result.unit}`,
                  subtext: 'Unused width inside side margins',
                },
                {
                  label: 'Leftover Vertical Space',
                  value: `${formatNumber(result.leftoverVertical, dec)} ${result.unit}`,
                  subtext: 'Unused height inside top/bottom margins',
                },
              ]
            : []
        }
      >
        {result && svgGrid && (
          <div className="space-y-4">
            {result.rotated.isBetter && (
              <div className="rounded-xl p-4 bg-[#FFFDF2] dark:bg-[#29220C] border border-[#F4C542]/50 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-sm text-[#7A5900] dark:text-[#F4C542]">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong>Better Yield Tip:</strong> Rotating labels 90° fits{' '}
                    <span className="font-mono font-semibold">{result.rotated.totalLabels} labels</span> (
                    {result.rotated.columns} × {result.rotated.rows}) per sheet instead of {result.totalLabels}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSwapLabelOrientation}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#17191F] dark:bg-[#F4C542] text-white dark:text-[#17191F] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Rotate Labels 90°
                </button>
              </div>
            )}

            <div className="rounded-xl p-5 bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center gap-6">
              <svg
                viewBox={`0 0 ${svgGrid.viewW} ${svgGrid.viewH}`}
                className="w-56 h-60 shrink-0"
                role="img"
                aria-label={`Scaled sheet layout showing ${result.columns} columns by ${result.rows} rows`}
              >
                {/* Sheet boundary */}
                <rect
                  x={svgGrid.ox}
                  y={svgGrid.oy}
                  width={svgGrid.sheetW}
                  height={svgGrid.sheetH}
                  rx="3"
                  className="fill-[#F6FAFB] dark:fill-[#141A23] stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="1.5"
                />
                {/* Usable area outline */}
                <rect
                  x={svgGrid.usableX}
                  y={svgGrid.usableY}
                  width={svgGrid.usableW}
                  height={svgGrid.usableH}
                  fill="none"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="0.9"
                  strokeDasharray="3 3"
                />
                {/* Individual Labels */}
                {svgGrid.cells.map((cell) => (
                  <rect
                    key={cell.key}
                    x={cell.x}
                    y={cell.y}
                    width={Math.max(1, cell.w)}
                    height={Math.max(1, cell.h)}
                    rx="1.5"
                    className="fill-[#087E9B]/18 dark:fill-[#16B8C4]/25 stroke-[#087E9B] dark:stroke-[#16B8C4]"
                    strokeWidth="1"
                  />
                ))}
              </svg>

              <div className="space-y-2.5 text-sm text-[#68717C] dark:text-slate-400">
                <h4 className="font-semibold text-[#17191F] dark:text-white">Sheet Imposition Preview</h4>
                {result.totalLabels === 0 ? (
                  <p className="text-[#D93860] dark:text-[#FF7A99] font-medium">
                    Zero labels fit with the current dimensions and margins. Try reducing label size, margins, or rotating the label orientation.
                  </p>
                ) : (
                  <>
                    <p className="leading-relaxed">
                      Each teal rectangle represents one {formatNumber(result.labelWidth, dec)} × {formatNumber(result.labelHeight, dec)} {result.unit} label spaced by {formatNumber(result.horizontalGap, dec)} {result.unit} horizontally and {formatNumber(result.verticalGap, dec)} {result.unit} vertically.
                    </p>
                    <p className="leading-relaxed">
                      Used grid block spans{' '}
                      <span className="font-mono text-[#17191F] dark:text-slate-200">
                        {formatNumber(result.usedWidth, dec)} × {formatNumber(result.usedHeight, dec)} {result.unit}
                      </span>{' '}
                      within the dashed usable sheet boundary.
                    </p>
                    {svgGrid.truncated && (
                      <p className="text-xs italic">
                        Preview displays up to a 25 × 25 grid sample for visual clarity; numeric totals above are exact.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
