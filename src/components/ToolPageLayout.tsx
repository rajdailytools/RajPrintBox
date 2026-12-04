import type { ReactNode } from 'react';
import { BookOpen, Calculator, CheckCircle2 } from 'lucide-react';
import type { ToolDefinition } from '../data/tools';
import { Breadcrumbs } from './Breadcrumbs';
import { FAQ } from './FAQ';
import { RelatedTools } from './RelatedTools';
import { ToolIcon } from './ToolIcon';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema, buildToolApplicationSchema } from '../utils/seoSchemas';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: ReactNode;
  extraEducation?: ReactNode;
}

export function ToolPageLayout({ tool, children, extraEducation }: ToolPageLayoutProps) {
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
    { name: tool.categoryName, path: `/categories?category=${tool.category}` },
    { name: tool.name, path: tool.path },
  ];

  usePageSEO({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: tool.path,
    schemas: [buildToolApplicationSchema(tool), buildBreadcrumbSchema(breadcrumbItems)],
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* 1. Breadcrumb Navigation */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* 2 & 3. Tool Title & Short Introduction */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-[#087E9B]/10 dark:bg-[#16B8C4]/15 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center shrink-0">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#68717C] dark:text-slate-400">
            <span className="text-[#087E9B] dark:text-[#16B8C4] font-semibold">{tool.categoryName}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Free · Instant Browser Calculation</span>
          </p>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          {tool.name}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#68717C] dark:text-slate-300 leading-relaxed max-w-3xl">
          {tool.intro}
        </p>
      </div>

      {/* 4–8. Calculator Card (Inputs, Calculate/Reset buttons, Results) */}
      <section aria-label={`${tool.name} interactive calculator`} className="mb-12">
        {children}
      </section>

      {/* Optional Domain Explanation (e.g. Paper Standards, Bleed Guide, Imposition Basics) */}
      {extraEducation && <section className="mb-12">{extraEducation}</section>}

      {/* 9 & 10. Formula Explanation & Example Calculation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="rounded-2xl p-6 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800">
          <div className="flex items-center gap-2.5 mb-4">
            <Calculator className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#17191F] dark:text-white">{tool.formulaTitle}</h2>
          </div>
          <div className="space-y-2 rounded-xl p-4 bg-[#F6FAFB] dark:bg-[#0D1117] border border-slate-200/70 dark:border-slate-800">
            {tool.formulaLines.map((line) => (
              <p
                key={line}
                className="font-mono text-xs sm:text-sm text-[#17191F] dark:text-slate-200 leading-relaxed"
              >
                {line}
              </p>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
            {tool.formulaNote}
          </p>
        </div>

        <div className="rounded-2xl p-6 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800">
          <div className="flex items-center gap-2.5 mb-4">
            <BookOpen className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#17191F] dark:text-white">{tool.exampleTitle}</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#68717C] dark:text-slate-300">
            {tool.exampleInputs.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#087E9B] dark:text-[#16B8C4] font-semibold" aria-hidden="true">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold text-[#68717C] dark:text-slate-400 mb-1">Result</p>
            <p className="font-mono text-xs sm:text-sm text-[#087E9B] dark:text-[#16B8C4] font-medium leading-relaxed">
              {tool.exampleResult}
            </p>
          </div>
        </div>
      </section>

      {/* 11. How to Use Instructions */}
      <section className="rounded-2xl p-6 sm:p-7 bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 mb-12">
        <div className="flex items-center gap-2.5 mb-4">
          <CheckCircle2 className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4]" aria-hidden="true" />
          <h2 className="text-lg sm:text-xl font-bold text-[#17191F] dark:text-white">
            How to Use the {tool.name}
          </h2>
        </div>
        <ol className="space-y-3">
          {tool.howToUse.map((step, index) => (
            <li key={step} className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#17191F] dark:text-slate-300">
              <span className="w-6 h-6 rounded-lg bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                {index + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 12. Related Tools */}
      <div className="mb-12">
        <RelatedTools slugs={tool.relatedSlugs} />
      </div>

      {/* 13. Frequently Asked Questions */}
      <FAQ items={tool.faqs} title={`${tool.shortName} FAQs`} />
    </div>
  );
}
