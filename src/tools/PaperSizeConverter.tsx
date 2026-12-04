import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  PAPER_PRESETS,
  calculatePaperSize,
  formatNumber,
  parsePositiveNumber,
  type PaperPresetId,
  type PaperSizeResult,
  type PaperUnit,
} from '../utils/calculators';

const DEFAULT_PRESET: PaperPresetId = 'A4';
const DEFAULT_DPI = '300';

export function PaperSizeConverter() {
  const [preset, setPreset] = useState<PaperPresetId>(DEFAULT_PRESET);
  const [customWidth, setCustomWidth] = useState('210');
  const [customHeight, setCustomHeight] = useState('297');
  const [customUnit, setCustomUnit] = useState<PaperUnit>('mm');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [dpi, setDpi] = useState(DEFAULT_DPI);

  const compute = (
    p: PaperPresetId,
    cw: string,
    ch: string,
    cu: PaperUnit,
    ori: 'portrait' | 'landscape',
    dpiStr: string
  ): { data?: PaperSizeResult; error?: string } => {
    const dpiVal = parsePositiveNumber(dpiStr);
    if (dpiVal === null) return { error: 'DPI must be a positive number greater than zero.' };

    if (p === 'Custom') {
      const w = parsePositiveNumber(cw);
      const h = parsePositiveNumber(ch);
      if (w === null || h === null) {
        return { error: 'Custom width and height must be positive numbers greater than zero.' };
      }
      return calculatePaperSize(w, h, cu, dpiVal, ori);
    }

    const found = PAPER_PRESETS.find((item) => item.id === p);
    if (!found) return { error: 'Selected paper preset was not found.' };
    return calculatePaperSize(found.widthMm, found.heightMm, 'mm', dpiVal, ori);
  };

  const [outcome, setOutcome] = useState<{ data?: PaperSizeResult; error?: string }>(() =>
    compute(DEFAULT_PRESET, '210', '297', 'mm', 'portrait', DEFAULT_DPI)
  );

  const handlePresetSelect = (nextPreset: PaperPresetId) => {
    setPreset(nextPreset);
    if (nextPreset !== 'Custom') {
      const found = PAPER_PRESETS.find((item) => item.id === nextPreset);
      if (found) {
        setCustomWidth(String(found.widthMm));
        setCustomHeight(String(found.heightMm));
        setCustomUnit('mm');
      }
    }
    setOutcome(compute(nextPreset, customWidth, customHeight, customUnit, orientation, dpi));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(compute(preset, customWidth, customHeight, customUnit, orientation, dpi));
  };

  const handleReset = () => {
    setPreset(DEFAULT_PRESET);
    setCustomWidth('210');
    setCustomHeight('297');
    setCustomUnit('mm');
    setOrientation('portrait');
    setDpi(DEFAULT_DPI);
    setOutcome(compute(DEFAULT_PRESET, '210', '297', 'mm', 'portrait', DEFAULT_DPI));
  };

  const result = outcome.data;
  const activePresetInfo = PAPER_PRESETS.find((item) => item.id === preset);

  const copyText = result
    ? [
        `RajPrintBox — Paper Size Conversion (${preset}, ${orientation})`,
        `Millimetres: ${formatNumber(result.widthMm, 2)} × ${formatNumber(result.heightMm, 2)} mm`,
        `Centimetres: ${formatNumber(result.widthCm, 2)} × ${formatNumber(result.heightCm, 2)} cm`,
        `Inches: ${formatNumber(result.widthIn, 2)} × ${formatNumber(result.heightIn, 2)} in`,
        `Pixels (${result.dpi} DPI): ${result.widthPx.toLocaleString('en-US')} × ${result.heightPx.toLocaleString('en-US')} px`,
        `Area: ${formatNumber(result.areaSqM, 4)} m² (${formatNumber(result.areaSqIn, 2)} sq in)`,
      ].join('\n')
    : undefined;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-6"
      >
        <div className="space-y-3">
          <span className="block text-sm font-semibold text-[#17191F] dark:text-white">
            Select Standard Paper Size or Custom
          </span>
          <div className="flex flex-wrap gap-2">
            {[...PAPER_PRESETS.map((p) => p.id), 'Custom' as const].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handlePresetSelect(id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  preset === id
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
          {activePresetInfo && (
            <p className="text-xs text-[#68717C] dark:text-slate-400">
              {activePresetInfo.standard} · Common use: {activePresetInfo.commonUse}
            </p>
          )}
        </div>

        {preset === 'Custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <CalculatorInput
              id="ps-width"
              label="Custom Width"
              value={customWidth}
              onChange={setCustomWidth}
              unit={customUnit}
              min="0.01"
            />
            <CalculatorInput
              id="ps-height"
              label="Custom Height"
              value={customHeight}
              onChange={setCustomHeight}
              unit={customUnit}
              min="0.01"
            />
            <div className="space-y-1.5">
              <label htmlFor="ps-unit" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
                Input Unit
              </label>
              <select
                id="ps-unit"
                value={customUnit}
                onChange={(e) => setCustomUnit(e.target.value as PaperUnit)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white focus:border-[#087E9B] focus:outline-none"
              >
                <option value="mm">Millimetres (mm)</option>
                <option value="cm">Centimetres (cm)</option>
                <option value="in">Inches (in)</option>
                <option value="px">Pixels (px)</option>
              </select>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
              Orientation
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['portrait', 'landscape'] as const).map((ori) => (
                <button
                  key={ori}
                  type="button"
                  onClick={() => {
                    setOrientation(ori);
                    setOutcome(compute(preset, customWidth, customHeight, customUnit, ori, dpi));
                  }}
                  className={`h-11 rounded-xl text-sm font-medium border capitalize transition-colors cursor-pointer ${
                    orientation === ori
                      ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                      : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {ori}
                </button>
              ))}
            </div>
          </div>

          <CalculatorInput
            id="ps-dpi"
            label="Resolution for Pixel Conversion"
            value={dpi}
            onChange={setDpi}
            unit="DPI"
            min="1"
            helperText="300 DPI for print, 72 or 96 DPI for screen"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Convert Paper Size</span>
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
        title={`Dimensions — ${preset} (${orientation})`}
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Millimetres (Width × Height)',
                  value: `${formatNumber(result.widthMm, 2)} × ${formatNumber(result.heightMm, 2)} mm`,
                  highlight: true,
                },
                {
                  label: `Pixels at ${result.dpi} DPI`,
                  value: `${result.widthPx.toLocaleString('en-US')} × ${result.heightPx.toLocaleString('en-US')} px`,
                  highlight: true,
                },
                {
                  label: 'Centimetres (Width × Height)',
                  value: `${formatNumber(result.widthCm, 2)} × ${formatNumber(result.heightCm, 2)} cm`,
                },
                {
                  label: 'Inches (Width × Height)',
                  value: `${formatNumber(result.widthIn, 2)} × ${formatNumber(result.heightIn, 2)} in`,
                  subtext: `Aspect ratio ${result.aspectRatio} · Area ${formatNumber(result.areaSqM, 4)} m²`,
                },
              ]
            : []
        }
      />

      {/* Quick Reference Table of All Standard Sizes */}
      <div className="rounded-2xl p-6 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-[#17191F] dark:text-white">
            Paper Size Standards Explained (ISO 216 &amp; North American ANSI)
          </h3>
          <p className="mt-1.5 text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
            ISO 216 defines the international A-series (A0–A7), where A0 has an exact area of 1 square metre and every subsequent size halves the previous area while preserving a 1 : √2 aspect ratio. North American ANSI sizes (Letter, Legal, Tabloid) are defined directly in inches and are standard across the United States and Canada.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-[#68717C] dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">Size</th>
                <th className="py-2.5 px-3 font-semibold">Millimetres</th>
                <th className="py-2.5 px-3 font-semibold">Inches</th>
                <th className="py-2.5 pl-3 font-semibold text-right">300 DPI Pixels</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {PAPER_PRESETS.map((p) => {
                const pxW = Math.round((p.widthMm / 25.4) * 300);
                const pxH = Math.round((p.heightMm / 25.4) * 300);
                return (
                  <tr key={p.id} className="hover:bg-[#F6FAFB] dark:hover:bg-[#1A2330]">
                    <td className="py-2.5 pr-4 font-semibold text-[#17191F] dark:text-white whitespace-nowrap">{p.name}</td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-[#68717C] dark:text-slate-300 whitespace-nowrap">
                      {p.widthMm} × {p.heightMm} mm
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-[#68717C] dark:text-slate-300 whitespace-nowrap">
                      {formatNumber(p.widthMm / 25.4, 2)} × {formatNumber(p.heightMm / 25.4, 2)} in
                    </td>
                    <td className="py-2.5 pl-3 font-mono tabular-nums text-right text-[#087E9B] dark:text-[#16B8C4] whitespace-nowrap">
                      {pxW.toLocaleString('en-US')} × {pxH.toLocaleString('en-US')} px
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
