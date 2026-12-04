import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';
import {
  calculateBookletPages,
  parsePositiveInteger,
  type BookletResult,
} from '../utils/calculators';

const DEFAULT_PAGES = '18';

function computeFromString(raw: string): { data?: BookletResult; error?: string } {
  const count = parsePositiveInteger(raw);
  if (count === null) {
    return { error: 'Total content pages must be a positive whole number (for example: 8, 12, or 18).' };
  }
  return calculateBookletPages(count);
}

export function BookletPageCalculator() {
  const [contentPages, setContentPages] = useState(DEFAULT_PAGES);
  const [outcome, setOutcome] = useState(() => computeFromString(DEFAULT_PAGES));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(computeFromString(contentPages));
  };

  const handleReset = () => {
    setContentPages(DEFAULT_PAGES);
    setOutcome(computeFromString(DEFAULT_PAGES));
  };

  const result = outcome.data;

  const copyText = result
    ? [
        `RajPrintBox — Booklet Page & Imposition Plan`,
        `Content Pages Entered: ${result.contentPages}`,
        `Final Valid Booklet Pages (Multiple of 4): ${result.totalBookletPages}`,
        `Blank Pages Required: ${result.blankPagesRequired}`,
        `Physical Folded Sheets Needed: ${result.physicalSheets}`,
        `Total 2-Page Spreads: ${result.totalSpreads}`,
      ].join('\n')
    : undefined;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-6"
      >
        <div className="max-w-md">
          <CalculatorInput
            id="bk-pages"
            label="Total Content Pages"
            value={contentPages}
            onChange={setContentPages}
            unit="pages"
            min="1"
            max="2000"
            step="1"
            helperText="Include front cover, back cover, and all interior content pages (whole numbers only)"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[8, 12, 16, 18, 24, 36].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setContentPages(String(preset));
                setOutcome(computeFromString(String(preset)));
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium border transition-colors cursor-pointer ${
                contentPages === String(preset)
                  ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                  : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]'
              }`}
            >
              {preset} pages
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Calculate Booklet Layout</span>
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
        title="Booklet Structure & Sheet Requirements"
        error={outcome.error}
        copyText={copyText}
        metrics={
          result
            ? [
                {
                  label: 'Valid Booklet Page Count',
                  value: `${result.totalBookletPages} pages`,
                  subtext:
                    result.blankPagesRequired === 0
                      ? 'Already an exact multiple of 4'
                      : `Rounded up from ${result.contentPages} to next multiple of 4`,
                  highlight: true,
                },
                {
                  label: 'Physical Folded Sheets',
                  value: `${result.physicalSheets} sheet${result.physicalSheets === 1 ? '' : 's'}`,
                  subtext: 'Double-sided sheets (4 pages per folded sheet)',
                  highlight: true,
                },
                {
                  label: 'Booklet Spreads',
                  value: `${result.totalSpreads} spreads`,
                  subtext: `1 cover spread + ${result.interiorSpreads} interior spread${result.interiorSpreads === 1 ? '' : 's'}`,
                },
                {
                  label: 'Blank Pages Required',
                  value: `${result.blankPagesRequired} blank page${result.blankPagesRequired === 1 ? '' : 's'}`,
                  subtext:
                    result.blankPagesRequired === 0
                      ? 'No padding pages needed'
                      : 'Add inside cover or notes pages to complete final signature',
                },
              ]
            : []
        }
      >
        {result && (
          <div className="space-y-4">
            <div className="rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#17191F] dark:text-white">
                  Saddle-Stitch Sheet Imposition Order
                </h4>
                <span className="text-xs text-[#68717C] dark:text-slate-400">
                  Outer sheet (Sheet 1) to centresheet
                </span>
              </div>
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-xs text-[#68717C] dark:text-slate-400">
                    <th className="py-2.5 px-4 font-semibold">Sheet</th>
                    <th className="py-2.5 px-4 font-semibold">Front Side (Left | Right)</th>
                    <th className="py-2.5 px-4 font-semibold">Back Side (Left | Right)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-mono tabular-nums text-xs sm:text-sm">
                  {result.impositionSheets.map((sheet) => {
                    const fmtPage = (p: number) =>
                      p > result.contentPages ? `${p} (Blank)` : `Page ${p}`;
                    return (
                      <tr key={sheet.sheetNumber}>
                        <td className="py-2.5 px-4 font-semibold text-[#087E9B] dark:text-[#16B8C4] whitespace-nowrap">
                          Sheet {sheet.sheetNumber}
                        </td>
                        <td className="py-2.5 px-4 text-[#17191F] dark:text-slate-200 whitespace-nowrap">
                          {fmtPage(sheet.frontLeft)} <span className="text-slate-400 mx-1">|</span> {fmtPage(sheet.frontRight)}
                        </td>
                        <td className="py-2.5 px-4 text-[#17191F] dark:text-slate-200 whitespace-nowrap">
                          {fmtPage(sheet.backLeft)} <span className="text-slate-400 mx-1">|</span> {fmtPage(sheet.backRight)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {result.impositionTruncated && (
                <p className="px-4 py-2.5 text-xs text-[#68717C] dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
                  Showing the first 16 sheets out of {result.physicalSheets} total folded sheets.
                </p>
              )}
            </div>

            <div className="rounded-xl p-4 bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
              <strong className="text-[#17191F] dark:text-white">Booklet Imposition Basics:</strong>{' '}
              In saddle-stitch binding, sheets are stacked, folded in half, and stapled along the spine. Because every flat sheet holds 2 pages on the front and 2 pages on the back, Sheet 1 pairs the very last page with Page 1 on the outside front, and Page 2 with the second-to-last page on the inside.
            </div>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
