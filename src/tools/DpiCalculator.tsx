import { useState } from 'react';
import { AlertTriangle, Calculator, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  calculateDpi,
  formatNumber,
  parsePositiveNumber,
  type DpiResult,
} from '../utils/calculators';

const DEFAULTS = {
  pixelWidth: '2400',
  pixelHeight: '3000',
  printWidth: '8',
  printHeight: '10',
  unit: 'in' as 'in' | 'cm',
};

function computeFromStrings(state: typeof DEFAULTS): { data?: DpiResult; error?: string } {
  const pw = parsePositiveNumber(state.pixelWidth);
  const ph = parsePositiveNumber(state.pixelHeight);
  if (pw === null || ph === null) {
    return { error: 'Image pixel width and height must be positive numbers.' };
  }
  const printW = parsePositiveNumber(state.printWidth);
  const printH = parsePositiveNumber(state.printHeight);
  if (printW === null || printH === null) {
    return { error: 'Print width and height must be positive numbers greater than zero.' };
  }
  return calculateDpi({
    pixelWidth: pw,
    pixelHeight: ph,
    printWidth: printW,
    printHeight: printH,
    unit: state.unit,
  });
}

export function DpiCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => computeFromStrings(DEFAULTS));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(computeFromStrings(form));
  };

  const handleReset = () => {
    setForm(DEFAULTS);
    setOutcome(computeFromStrings(DEFAULTS));
  };

  const result = outcome.data;

  const copyText = result
    ? [
        `RajPrintBox — DPI Calculation`,
        `Image Size: ${form.pixelWidth} × ${form.pixelHeight} px (${formatNumber(result.megapixels, 2)} MP)`,
        `Print Size: ${form.printWidth} × ${form.printHeight} ${form.unit}`,
        `Horizontal DPI: ${formatNumber(result.horizontalDpi, 1)} DPI`,
        `Vertical DPI: ${formatNumber(result.verticalDpi, 1)} DPI`,
        `Quality Assessment: ${result.qualityLabel}`,
      ].join('\n')
    : undefined;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <CalculatorInput
            id="dpi-px-w"
            label="Image Width"
            value={form.pixelWidth}
            onChange={(val) => setForm((p) => ({ ...p, pixelWidth: val }))}
            unit="px"
            min="1"
            step="1"
          />
          <CalculatorInput
            id="dpi-px-h"
            label="Image Height"
            value={form.pixelHeight}
            onChange={(val) => setForm((p) => ({ ...p, pixelHeight: val }))}
            unit="px"
            min="1"
            step="1"
          />
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-[#17191F] dark:text-slate-200">
              Physical Print Size
            </span>
            <div className="flex items-center gap-2" role="group" aria-label="Print size unit">
              {(['in', 'cm'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => {
                    const next = { ...form, unit: u };
                    setForm(next);
                    setOutcome(computeFromStrings(next));
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    form.unit === u
                      ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                      : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#68717C] dark:text-slate-300 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {u === 'in' ? 'Inches (in)' : 'Centimetres (cm)'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <CalculatorInput
              id="dpi-print-w"
              label="Print Width"
              value={form.printWidth}
              onChange={(val) => setForm((p) => ({ ...p, printWidth: val }))}
              unit={form.unit}
              min="0.01"
            />
            <CalculatorInput
              id="dpi-print-h"
              label="Print Height"
              value={form.printHeight}
              onChange={(val) => setForm((p) => ({ ...p, printHeight: val }))}
              unit={form.unit}
              min="0.01"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Calculate DPI</span>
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
        title="Print Resolution Assessment"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Horizontal DPI',
                  value: `${formatNumber(result.horizontalDpi, 1)} DPI`,
                  subtext: `Across ${formatNumber(result.printWidthIn, 2)} in width`,
                  highlight: true,
                },
                {
                  label: 'Vertical DPI',
                  value: `${formatNumber(result.verticalDpi, 1)} DPI`,
                  subtext: `Across ${formatNumber(result.printHeightIn, 2)} in height`,
                  highlight: true,
                },
                {
                  label: 'Effective Print DPI',
                  value: `${formatNumber(result.effectiveDpi, 1)} DPI`,
                  subtext: 'Limiting resolution axis',
                },
                {
                  label: 'Source Resolution',
                  value: `${formatNumber(result.megapixels, 2)} MP`,
                  subtext: `${Number(form.pixelWidth).toLocaleString('en-US')} × ${Number(form.pixelHeight).toLocaleString('en-US')} px`,
                },
              ]
            : []
        }
      >
        {result && (
          <div className="space-y-3">
            <div className="rounded-xl p-4 bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 flex items-start gap-3">
              {result.qualityTier === 'excellent' || result.qualityTier === 'good' ? (
                <CheckCircle2 className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4] shrink-0 mt-0.5" aria-hidden="true" />
              ) : result.qualityTier === 'medium' ? (
                <Info className="w-5 h-5 text-[#D99B00] dark:text-[#F4C542] shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-[#F05A7E] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-semibold text-[#17191F] dark:text-white">
                  Print Quality Guidance: {result.qualityLabel}
                </p>
                <p className="mt-1 text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
                  {result.qualityAdvice}
                </p>
              </div>
            </div>

            {result.aspectMismatch && (
              <div className="rounded-xl p-4 bg-[#FFFDF2] dark:bg-[#29220C] border border-[#F4C542]/50 flex items-start gap-3 text-sm text-[#7A5900] dark:text-[#F4C542]">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Aspect ratio mismatch detected:</strong> Horizontal DPI and vertical DPI differ. Printing at these exact dimensions without cropping will stretch or compress the image.
                </p>
              </div>
            )}
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
