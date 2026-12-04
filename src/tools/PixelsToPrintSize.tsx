import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  calculatePixelsToPrintSize,
  formatNumber,
  parsePositiveNumber,
  type PixelsToPrintResult,
} from '../utils/calculators';

const DPI_PRESETS = [72, 96, 150, 200, 300, 600] as const;

export function PixelsToPrintSize() {
  const [pixelWidth, setPixelWidth] = useState('3600');
  const [pixelHeight, setPixelHeight] = useState('2400');
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(300);
  const [customDpi, setCustomDpi] = useState('300');

  const compute = (
    pwStr: string,
    phStr: string,
    preset: number | 'custom',
    customStr: string
  ): { data?: PixelsToPrintResult; error?: string } => {
    const pw = parsePositiveNumber(pwStr);
    const ph = parsePositiveNumber(phStr);
    if (pw === null || ph === null) {
      return { error: 'Pixel width and pixel height must be positive numbers.' };
    }
    const dpiVal = preset === 'custom' ? parsePositiveNumber(customStr) : preset;
    if (dpiVal === null) {
      return { error: 'Custom DPI must be a positive number greater than zero.' };
    }
    return calculatePixelsToPrintSize({ pixelWidth: pw, pixelHeight: ph, dpi: dpiVal });
  };

  const [outcome, setOutcome] = useState(() => compute('3600', '2400', 300, '300'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(compute(pixelWidth, pixelHeight, selectedPreset, customDpi));
  };

  const handleReset = () => {
    setPixelWidth('3600');
    setPixelHeight('2400');
    setSelectedPreset(300);
    setCustomDpi('300');
    setOutcome(compute('3600', '2400', 300, '300'));
  };

  const result = outcome.data;

  const copyText = result
    ? [
        `RajPrintBox — Pixels to Print Size (${pixelWidth} × ${pixelHeight} px at ${result.dpi} DPI)`,
        `Inches: ${formatNumber(result.widthIn, 2)} × ${formatNumber(result.heightIn, 2)} in`,
        `Centimetres: ${formatNumber(result.widthCm, 2)} × ${formatNumber(result.heightCm, 2)} cm`,
        `Millimetres: ${formatNumber(result.widthMm, 1)} × ${formatNumber(result.heightMm, 1)} mm`,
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
            id="p2p-width"
            label="Image Pixel Width"
            value={pixelWidth}
            onChange={setPixelWidth}
            unit="px"
            min="1"
            step="1"
          />
          <CalculatorInput
            id="p2p-height"
            label="Image Pixel Height"
            value={pixelHeight}
            onChange={setPixelHeight}
            unit="px"
            min="1"
            step="1"
          />
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
            Select Resolution (DPI)
          </span>
          <div className="flex flex-wrap gap-2">
            {DPI_PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setSelectedPreset(val);
                  setCustomDpi(String(val));
                  setOutcome(compute(pixelWidth, pixelHeight, val, String(val)));
                }}
                className={`px-4 py-2 rounded-xl text-sm font-mono tabular-nums font-medium border transition-colors cursor-pointer ${
                  selectedPreset === val
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]'
                }`}
              >
                {val} DPI
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedPreset('custom')}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                selectedPreset === 'custom'
                  ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                  : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]'
              }`}
            >
              Custom DPI
            </button>
          </div>

          {selectedPreset === 'custom' && (
            <div className="max-w-xs pt-2">
              <CalculatorInput
                id="p2p-custom-dpi"
                label="Custom DPI Value"
                value={customDpi}
                onChange={setCustomDpi}
                unit="DPI"
                min="1"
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
            <span>Convert to Print Size</span>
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
        title={result ? `Physical Print Dimensions at ${result.dpi} DPI` : 'Physical Print Dimensions'}
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Inches (in)',
                  value: `${formatNumber(result.widthIn, 2)} × ${formatNumber(result.heightIn, 2)} in`,
                  highlight: true,
                },
                {
                  label: 'Centimetres (cm)',
                  value: `${formatNumber(result.widthCm, 2)} × ${formatNumber(result.heightCm, 2)} cm`,
                  highlight: true,
                },
                {
                  label: 'Millimetres (mm)',
                  value: `${formatNumber(result.widthMm, 1)} × ${formatNumber(result.heightMm, 1)} mm`,
                },
                {
                  label: 'Image Metadata',
                  value: `${formatNumber(result.megapixels, 2)} MP`,
                  subtext: `Aspect ratio ${result.aspectRatio}`,
                },
              ]
            : []
        }
      >
        {result && (
          <div className="rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-xs text-[#68717C] dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">DPI</th>
                  <th className="py-3 px-4 font-semibold">Inches</th>
                  <th className="py-3 px-4 font-semibold">Centimetres</th>
                  <th className="py-3 px-4 font-semibold">Typical Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {result.comparisons.map((row) => (
                  <tr
                    key={row.dpi}
                    className={
                      row.dpi === result.dpi
                        ? 'bg-[#087E9B]/5 dark:bg-[#16B8C4]/10 font-medium'
                        : ''
                    }
                  >
                    <td className="py-2.5 px-4 font-mono tabular-nums text-[#087E9B] dark:text-[#16B8C4] whitespace-nowrap">
                      {row.dpi} DPI
                    </td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-[#17191F] dark:text-white whitespace-nowrap">
                      {formatNumber(row.widthIn, 2)} × {formatNumber(row.heightIn, 2)} in
                    </td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-[#68717C] dark:text-slate-300 whitespace-nowrap">
                      {formatNumber(row.widthCm, 2)} × {formatNumber(row.heightCm, 2)} cm
                    </td>
                    <td className="py-2.5 px-4 text-[#68717C] dark:text-slate-400 whitespace-nowrap">
                      {row.useCase}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
