import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  CURRENCIES,
  calculatePrintCost,
  formatCurrency,
  parseNonNegativeNumber,
  parsePositiveInteger,
  type CurrencyCode,
  type PrintCostResult,
} from '../utils/calculators';

const DEFAULTS = {
  currency: 'USD' as CurrencyCode,
  copies: '250',
  pagesPerCopy: '4',
  costPerPage: '0.03',
  paperCostPerPage: '0.02',
  inkCostPerPage: '0.04',
  finishingCost: '15',
  profitMarginPercent: '30',
};

function computeFromStrings(state: typeof DEFAULTS): { data?: PrintCostResult; error?: string } {
  const copies = parsePositiveInteger(state.copies);
  if (copies === null) return { error: 'Number of copies must be a positive whole number (1 or greater).' };

  const pagesPerCopy = parsePositiveInteger(state.pagesPerCopy);
  if (pagesPerCopy === null) return { error: 'Pages per copy must be a positive whole number (1 or greater).' };

  const costPerPage = parseNonNegativeNumber(state.costPerPage);
  if (costPerPage === null) return { error: 'Cost per page must be 0 or greater.' };

  const paperCostPerPage = parseNonNegativeNumber(state.paperCostPerPage);
  if (paperCostPerPage === null) return { error: 'Paper cost per page must be 0 or greater.' };

  const inkCostPerPage = parseNonNegativeNumber(state.inkCostPerPage);
  if (inkCostPerPage === null) return { error: 'Ink/toner cost per page must be 0 or greater.' };

  const finishingCost = parseNonNegativeNumber(state.finishingCost);
  if (finishingCost === null) return { error: 'Additional finishing cost must be 0 or greater.' };

  const profitMarginPercent =
    state.profitMarginPercent.trim() === '' ? 0 : parseNonNegativeNumber(state.profitMarginPercent);
  if (profitMarginPercent === null || profitMarginPercent >= 100) {
    return { error: 'Profit margin must be between 0% and 99.9%.' };
  }

  return calculatePrintCost({
    copies,
    pagesPerCopy,
    costPerPage,
    paperCostPerPage,
    inkCostPerPage,
    finishingCost,
    profitMarginPercent,
  });
}

export function PrintCostCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState<{ data?: PrintCostResult; error?: string }>(() =>
    computeFromStrings(DEFAULTS)
  );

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
        `RajPrintBox — Print Cost Estimate (${form.currency})`,
        `Copies: ${form.copies} × ${form.pagesPerCopy} pages/copy (${result.totalPages.toLocaleString('en-US')} total pages)`,
        `Base Print Cost: ${formatCurrency(result.basePrintTotal, form.currency)}`,
        `Paper Cost: ${formatCurrency(result.paperTotal, form.currency)}`,
        `Ink/Toner Cost: ${formatCurrency(result.inkTotal, form.currency)}`,
        `Finishing Cost: ${formatCurrency(result.finishingTotal, form.currency)}`,
        `Total Print Cost: ${formatCurrency(result.totalPrintCost, form.currency)}`,
        `Cost per Copy: ${formatCurrency(result.costPerCopy, form.currency)}`,
        `Cost per Page: ${formatCurrency(result.costPerPage, form.currency)}`,
        `Profit Margin (${result.profitMarginPercent}%): ${formatCurrency(result.profitAmount, form.currency)}`,
        `Final Selling Price: ${formatCurrency(result.sellingPrice, form.currency)} (${formatCurrency(result.sellingPricePerCopy, form.currency)}/copy)`,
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
            Print Job Parameters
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
                    : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#68717C] dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <CalculatorInput
            id="pc-copies"
            label="Number of Copies"
            value={form.copies}
            onChange={(val) => setForm((p) => ({ ...p, copies: val }))}
            min="1"
            step="1"
            unit="copies"
          />
          <CalculatorInput
            id="pc-pages"
            label="Pages per Copy"
            value={form.pagesPerCopy}
            onChange={(val) => setForm((p) => ({ ...p, pagesPerCopy: val }))}
            min="1"
            step="1"
            unit="pages"
            helperText="Count each printed side as 1 page"
          />
          <CalculatorInput
            id="pc-cost-page"
            label="Base Cost per Page"
            value={form.costPerPage}
            onChange={(val) => setForm((p) => ({ ...p, costPerPage: val }))}
            min="0"
            prefix={sym}
            unit="/page"
            helperText="Machine / click charge"
          />
          <CalculatorInput
            id="pc-paper"
            label="Paper Cost per Page"
            value={form.paperCostPerPage}
            onChange={(val) => setForm((p) => ({ ...p, paperCostPerPage: val }))}
            min="0"
            prefix={sym}
            unit="/page"
          />
          <CalculatorInput
            id="pc-ink"
            label="Ink / Toner Cost per Page"
            value={form.inkCostPerPage}
            onChange={(val) => setForm((p) => ({ ...p, inkCostPerPage: val }))}
            min="0"
            prefix={sym}
            unit="/page"
          />
          <CalculatorInput
            id="pc-finishing"
            label="Additional Finishing Cost"
            value={form.finishingCost}
            onChange={(val) => setForm((p) => ({ ...p, finishingCost: val }))}
            min="0"
            prefix={sym}
            unit="total"
            helperText="Cutting, binding, lamination, setup"
          />
        </div>

        <div className="max-w-xs">
          <CalculatorInput
            id="pc-margin"
            label="Optional Profit Margin"
            value={form.profitMarginPercent}
            onChange={(val) => setForm((p) => ({ ...p, profitMarginPercent: val }))}
            min="0"
            max="99.9"
            unit="%"
            helperText="Leave 0 for break-even cost only"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Calculate Print Cost</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      <ResultPanel
        title="Print Cost Breakdown"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Total Print Cost',
                  value: formatCurrency(result.totalPrintCost, form.currency),
                  subtext: `For ${result.totalPages.toLocaleString('en-US')} total printed pages`,
                  highlight: true,
                },
                {
                  label: `Final Selling Price (${result.profitMarginPercent}% Margin)`,
                  value: formatCurrency(result.sellingPrice, form.currency),
                  subtext: `Estimated profit: ${formatCurrency(result.profitAmount, form.currency)} (${formatCurrency(result.sellingPricePerCopy, form.currency)}/copy)`,
                  highlight: true,
                },
                {
                  label: 'Cost per Copy',
                  value: formatCurrency(result.costPerCopy, form.currency),
                  subtext: `Across ${form.copies} copies`,
                },
                {
                  label: 'Cost per Page',
                  value: formatCurrency(result.costPerPage, form.currency),
                  subtext: 'Includes proportional finishing cost',
                },
              ]
            : []
        }
      >
        {result && (
          <div className="rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-left text-xs text-[#68717C] dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">Cost Component</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                <tr>
                  <td className="py-2.5 px-4 text-[#17191F] dark:text-slate-200">Base Printing / Click Cost</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#17191F] dark:text-white">
                    {formatCurrency(result.basePrintTotal, form.currency)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[#17191F] dark:text-slate-200">Paper Stock Cost</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#17191F] dark:text-white">
                    {formatCurrency(result.paperTotal, form.currency)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[#17191F] dark:text-slate-200">Ink / Toner Cost</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#17191F] dark:text-white">
                    {formatCurrency(result.inkTotal, form.currency)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[#17191F] dark:text-slate-200">Additional Finishing</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#17191F] dark:text-white">
                    {formatCurrency(result.finishingTotal, form.currency)}
                  </td>
                </tr>
                <tr className="bg-[#F6FAFB] dark:bg-[#141A23] font-semibold">
                  <td className="py-3 px-4 text-[#17191F] dark:text-white">Total Production Cost</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#087E9B] dark:text-[#16B8C4]">
                    {formatCurrency(result.totalPrintCost, form.currency)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
