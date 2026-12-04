import { useState } from 'react';
import { Calculator, Info, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  CURRENCIES,
  calculateInkCoverage,
  formatCurrency,
  formatNumber,
  parseNonNegativeNumber,
  parsePositiveInteger,
  type CurrencyCode,
  type InkCoverageResult,
} from '../utils/calculators';

const COVERAGE_PRESETS = [
  { label: '5% Text Letter', value: '5' },
  { label: '15% Report', value: '15' },
  { label: '30% Mixed Graphics', value: '30' },
  { label: '50% Heavy Flyer', value: '50' },
  { label: '80% Photo Page', value: '80' },
];

const DEFAULTS = {
  currency: 'USD' as CurrencyCode,
  pageCount: '500',
  coveragePercent: '20',
  fullCoverageCost: '0.40',
};

function computeFromStrings(state: typeof DEFAULTS): { data?: InkCoverageResult; error?: string } {
  const pages = parsePositiveInteger(state.pageCount);
  if (pages === null) return { error: 'Page count must be a positive whole number (1 or greater).' };

  const cov = parseNonNegativeNumber(state.coveragePercent);
  if (cov === null || cov > 100) {
    return { error: 'Estimated ink coverage percentage must be between 0% and 100%.' };
  }

  const fullCost = parseNonNegativeNumber(state.fullCoverageCost);
  if (fullCost === null) {
    return { error: 'Ink cost per page at 100% coverage must be 0 or greater.' };
  }

  return calculateInkCoverage({
    pageCount: pages,
    coveragePercent: cov,
    fullCoverageCost: fullCost,
  });
}

export function InkCoverageEstimator() {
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

  const sym = CURRENCIES[form.currency].symbol;
  const result = outcome.data;

  const copyText = result
    ? [
        `RajPrintBox — Ink Coverage Cost Estimate (${form.currency})`,
        `Pages: ${result.pageCount.toLocaleString('en-US')}`,
        `Coverage: ${result.coveragePercent}%`,
        `100% Coverage Cost/Page: ${formatCurrency(result.fullCoverageCost, form.currency)}`,
        `Estimated Total Ink Cost: ${formatCurrency(result.estimatedTotalCost, form.currency)}`,
        `Estimated Ink Cost/Page: ${formatCurrency(result.estimatedCostPerPage, form.currency)}`,
        `Note: Planning estimate only; actual printer ink consumption varies.`,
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
          <h2 className="text-base font-semibold text-[#17191F] dark:text-white">
            Ink Estimate Inputs
          </h2>
          <div className="flex items-center gap-1.5" role="group" aria-label="Currency selector">
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, currency: code }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  form.currency === code
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#68717C] dark:text-slate-300 border-slate-200 dark:border-slate-800'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-[#68717C] dark:text-slate-400">
            Typical Coverage Presets
          </span>
          <div className="flex flex-wrap gap-2">
            {COVERAGE_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => {
                  const next = { ...form, coveragePercent: preset.value };
                  setForm(next);
                  setOutcome(computeFromStrings(next));
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  form.coveragePercent === preset.value
                    ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <CalculatorInput
            id="ink-pages"
            label="Page Count"
            value={form.pageCount}
            onChange={(val) => setForm((p) => ({ ...p, pageCount: val }))}
            unit="pages"
            min="1"
            step="1"
          />
          <CalculatorInput
            id="ink-coverage"
            label="Estimated Ink Coverage"
            value={form.coveragePercent}
            onChange={(val) => setForm((p) => ({ ...p, coveragePercent: val }))}
            unit="%"
            min="0"
            max="100"
            helperText="Enter any custom value 0–100%"
          />
          <CalculatorInput
            id="ink-full-cost"
            label="Ink Cost at 100% Coverage"
            value={form.fullCoverageCost}
            onChange={(val) => setForm((p) => ({ ...p, fullCoverageCost: val }))}
            prefix={sym}
            unit="/page"
            min="0"
            helperText="Cost for one solid full-page print"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Estimate Ink Cost</span>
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
        title="Estimated Ink Consumption & Cost"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Estimated Total Ink Cost',
                  value: formatCurrency(result.estimatedTotalCost, form.currency),
                  subtext: `Across ${result.pageCount.toLocaleString('en-US')} pages at ${result.coveragePercent}% average coverage`,
                  highlight: true,
                },
                {
                  label: 'Estimated Ink Cost per Page',
                  value: formatCurrency(result.estimatedCostPerPage, form.currency),
                  subtext: `Based on ${formatCurrency(result.fullCoverageCost, form.currency)} at 100% coverage`,
                  highlight: true,
                },
                {
                  label: 'Equivalent 100%-Coverage Pages',
                  value: `${formatNumber(result.equivalentFullPages, 2)} pages`,
                  subtext: 'Total ink volume expressed as solid pages',
                },
                {
                  label: 'Coverage Level',
                  value: `${formatNumber(result.coveragePercent, 1)}%`,
                  subtext:
                    result.coveragePercent <= 10
                      ? 'Light text density'
                      : result.coveragePercent <= 35
                        ? 'Moderate business graphics'
                        : 'Heavy colour / photographic coverage',
                },
              ]
            : []
        }
      >
        {result && (
          <div className="rounded-xl p-4 bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 flex items-start gap-3 text-sm text-[#68717C] dark:text-slate-400">
            <Info className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[#17191F] dark:text-white">Estimate Notice:</strong> This result is a mathematical planning estimate, not a direct measurement from your printer. Actual ink or toner consumption varies depending on printer model, head-cleaning cycles, paper absorbency, CMYK colour profiles, and print quality mode.
            </p>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
