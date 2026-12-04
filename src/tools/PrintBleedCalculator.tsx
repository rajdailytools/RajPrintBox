import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  calculatePrintBleed,
  formatNumber,
  parseNonNegativeNumber,
  parsePositiveNumber,
  type PrintBleedResult,
} from '../utils/calculators';

const DEFAULTS = {
  finalWidth: '210',
  finalHeight: '297',
  docUnit: 'mm' as 'mm' | 'in',
  bleedMode: 'uniform' as 'uniform' | 'custom',
  uniformBleed: '3',
  topBleed: '3',
  bottomBleed: '3',
  leftBleed: '3',
  rightBleed: '3',
  bleedUnit: 'mm' as 'mm' | 'in',
};

function computeFromStrings(state: typeof DEFAULTS): { data?: PrintBleedResult; error?: string } {
  const fw = parsePositiveNumber(state.finalWidth);
  const fh = parsePositiveNumber(state.finalHeight);
  if (fw === null || fh === null) {
    return { error: 'Final document width and height must be positive numbers.' };
  }

  let top: number | null;
  let bottom: number | null;
  let left: number | null;
  let right: number | null;

  if (state.bleedMode === 'uniform') {
    const u = parseNonNegativeNumber(state.uniformBleed);
    if (u === null) return { error: 'Bleed amount must be 0 or greater.' };
    top = bottom = left = right = u;
  } else {
    top = parseNonNegativeNumber(state.topBleed);
    bottom = parseNonNegativeNumber(state.bottomBleed);
    left = parseNonNegativeNumber(state.leftBleed);
    right = parseNonNegativeNumber(state.rightBleed);
    if (top === null || bottom === null || left === null || right === null) {
      return { error: 'Top, bottom, left, and right bleed values must be 0 or greater.' };
    }
  }

  return calculatePrintBleed({
    finalWidth: fw,
    finalHeight: fh,
    docUnit: state.docUnit,
    topBleed: top,
    bottomBleed: bottom,
    leftBleed: left,
    rightBleed: right,
    bleedUnit: state.bleedUnit,
  });
}

export function PrintBleedCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => computeFromStrings(DEFAULTS));

  const applyPreset = (w: string, h: string, docUnit: 'mm' | 'in', bleed: string, bleedUnit: 'mm' | 'in') => {
    const next = {
      ...form,
      finalWidth: w,
      finalHeight: h,
      docUnit,
      bleedMode: 'uniform' as const,
      uniformBleed: bleed,
      topBleed: bleed,
      bottomBleed: bleed,
      leftBleed: bleed,
      rightBleed: bleed,
      bleedUnit,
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
        `RajPrintBox — Print Bleed Specification`,
        `Final Trim Size: ${formatNumber(result.trimWidth, dec)} × ${formatNumber(result.trimHeight, dec)} ${result.unit}`,
        `Bleed (T / B / L / R): ${formatNumber(result.topBleed, dec)} / ${formatNumber(result.bottomBleed, dec)} / ${formatNumber(result.leftBleed, dec)} / ${formatNumber(result.rightBleed, dec)} ${result.unit}`,
        `Full Document Size: ${formatNumber(result.fullWidth, dec)} × ${formatNumber(result.fullHeight, dec)} ${result.unit}`,
        `Metric Equivalent: ${formatNumber(result.fullWidthMm, 2)} × ${formatNumber(result.fullHeightMm, 2)} mm`,
        `Imperial Equivalent: ${formatNumber(result.fullWidthIn, 3)} × ${formatNumber(result.fullHeightIn, 3)} in`,
      ].join('\n')
    : undefined;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <span className="text-sm font-semibold text-[#17191F] dark:text-white">Quick Presets</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyPreset('210', '297', 'mm', '3', 'mm')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              A4 + 3 mm Bleed
            </button>
            <button
              type="button"
              onClick={() => applyPreset('8.5', '11', 'in', '0.125', 'in')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              US Letter + 0.125 in Bleed
            </button>
            <button
              type="button"
              onClick={() => applyPreset('85', '55', 'mm', '3', 'mm')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] cursor-pointer"
            >
              Business Card (85×55 mm)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <CalculatorInput
            id="pb-width"
            label="Final Trim Width"
            value={form.finalWidth}
            onChange={(val) => setForm((p) => ({ ...p, finalWidth: val }))}
            unit={form.docUnit}
            min="0.01"
          />
          <CalculatorInput
            id="pb-height"
            label="Final Trim Height"
            value={form.finalHeight}
            onChange={(val) => setForm((p) => ({ ...p, finalHeight: val }))}
            unit={form.docUnit}
            min="0.01"
          />
          <div className="space-y-1.5">
            <label htmlFor="pb-doc-unit" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
              Document Unit
            </label>
            <select
              id="pb-doc-unit"
              value={form.docUnit}
              onChange={(e) => setForm((p) => ({ ...p, docUnit: e.target.value as 'mm' | 'in' }))}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white focus:border-[#087E9B] focus:outline-none"
            >
              <option value="mm">Millimetres (mm)</option>
              <option value="in">Inches (in)</option>
            </select>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, bleedMode: 'uniform' }))}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  form.bleedMode === 'uniform'
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800'
                }`}
              >
                Uniform Bleed (All Sides)
              </button>
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, bleedMode: 'custom' }))}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  form.bleedMode === 'custom'
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800'
                }`}
              >
                Individual Sides
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#68717C] dark:text-slate-400">Bleed Unit:</span>
              {(['mm', 'in'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, bleedUnit: u }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                    form.bleedUnit === u
                      ? 'bg-[#087E9B]/10 dark:bg-[#16B8C4]/15 text-[#087E9B] dark:text-[#16B8C4] border-[#087E9B]/40'
                      : 'bg-white dark:bg-[#0D1117] text-[#68717C] dark:text-slate-400 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {form.bleedMode === 'uniform' ? (
            <div className="max-w-xs">
              <CalculatorInput
                id="pb-uniform"
                label="Bleed Amount (Each Side)"
                value={form.uniformBleed}
                onChange={(val) =>
                  setForm((p) => ({
                    ...p,
                    uniformBleed: val,
                    topBleed: val,
                    bottomBleed: val,
                    leftBleed: val,
                    rightBleed: val,
                  }))
                }
                unit={form.bleedUnit}
                min="0"
                helperText="Standard: 3 mm or 0.125 in"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <CalculatorInput
                id="pb-top"
                label="Top Bleed"
                value={form.topBleed}
                onChange={(val) => setForm((p) => ({ ...p, topBleed: val }))}
                unit={form.bleedUnit}
                min="0"
              />
              <CalculatorInput
                id="pb-bottom"
                label="Bottom Bleed"
                value={form.bottomBleed}
                onChange={(val) => setForm((p) => ({ ...p, bottomBleed: val }))}
                unit={form.bleedUnit}
                min="0"
              />
              <CalculatorInput
                id="pb-left"
                label="Left Bleed"
                value={form.leftBleed}
                onChange={(val) => setForm((p) => ({ ...p, leftBleed: val }))}
                unit={form.bleedUnit}
                min="0"
              />
              <CalculatorInput
                id="pb-right"
                label="Right Bleed"
                value={form.rightBleed}
                onChange={(val) => setForm((p) => ({ ...p, rightBleed: val }))}
                unit={form.bleedUnit}
                min="0"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Calculate Bleed Size</span>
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
        title="Full Document & Bleed Dimensions"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: `Full Document Size (with Bleed, ${result.unit})`,
                  value: `${formatNumber(result.fullWidth, dec)} × ${formatNumber(result.fullHeight, dec)} ${result.unit}`,
                  subtext: 'Set your design artboard / PDF export canvas to this size',
                  highlight: true,
                },
                {
                  label: 'Final Trim Size (Cut Edge)',
                  value: `${formatNumber(result.trimWidth, dec)} × ${formatNumber(result.trimHeight, dec)} ${result.unit}`,
                  subtext: 'Finished physical size after trimming',
                },
                {
                  label: 'Metric / Imperial Equivalent',
                  value: `${formatNumber(result.fullWidthMm, 2)} × ${formatNumber(result.fullHeightMm, 2)} mm`,
                  subtext: `${formatNumber(result.fullWidthIn, 3)} × ${formatNumber(result.fullHeightIn, 3)} in`,
                },
                {
                  label: 'Applied Bleed (T / B / L / R)',
                  value: `${formatNumber(result.topBleed, dec)} / ${formatNumber(result.bottomBleed, dec)} / ${formatNumber(result.leftBleed, dec)} / ${formatNumber(result.rightBleed, dec)} ${result.unit}`,
                  subtext: `Total added: +${formatNumber(result.leftBleed + result.rightBleed, dec)} W, +${formatNumber(result.topBleed + result.bottomBleed, dec)} H`,
                },
              ]
            : []
        }
      >
        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center rounded-xl p-5 bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800">
            <div className="flex justify-center">
              <svg viewBox="0 0 240 190" className="w-full max-w-[230px] h-auto" role="img" aria-label="Bleed and trim zone diagram">
                {/* Outer Bleed Box */}
                <rect x="20" y="16" width="200" height="158" rx="4" className="fill-[#F05A7E]/12 stroke-[#F05A7E]" strokeWidth="1.5" strokeDasharray="5 3" />
                {/* Trim Box */}
                <rect x="38" y="34" width="164" height="122" rx="2" className="fill-[#087E9B]/10 dark:fill-[#16B8C4]/15 stroke-[#087E9B] dark:stroke-[#16B8C4]" strokeWidth="1.8" />
                {/* Safe Zone */}
                <rect x="52" y="48" width="136" height="94" rx="2" className="fill-white dark:fill-[#141A23] stroke-[#68717C]/40" strokeWidth="1" strokeDasharray="3 3" />
                <text x="120" y="92" textAnchor="middle" className="fill-[#17191F] dark:fill-white" fontSize="10" fontWeight="600">
                  Final Trim Area
                </text>
                <text x="120" y="108" textAnchor="middle" className="fill-[#087E9B] dark:fill-[#16B8C4]" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  {formatNumber(result.trimWidth, 1)} × {formatNumber(result.trimHeight, 1)} {result.unit}
                </text>
                <text x="120" y="28" textAnchor="middle" fill="#F05A7E" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  BLEED ZONE (TRIMMED OFF)
                </text>
              </svg>
            </div>
            <div className="space-y-2.5 text-sm text-[#68717C] dark:text-slate-400">
              <h4 className="font-semibold text-[#17191F] dark:text-white">How Bleed &amp; Trimming Work</h4>
              <p className="leading-relaxed">
                Printing presses print on larger stock and guillotine-trim sheets down to the finished size. Extending background artwork into the dashed pink bleed zone guarantees edge-to-edge colour with zero white border slivers.
              </p>
              <p className="leading-relaxed">
                Keep logos, headlines, and page numbers inside the inner safe area (at least 3–5 mm away from the solid teal trim line).
              </p>
            </div>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
