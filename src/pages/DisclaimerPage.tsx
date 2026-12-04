import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export function DisclaimerPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Disclaimer', path: '/disclaimer' },
  ];

  usePageSEO({
    title: 'Disclaimer | RajPrintBox',
    description:
      'Important disclaimer explaining that RajPrintBox printing calculators provide informational calculations and estimates that should be verified with your print provider.',
    path: '/disclaimer',
    schemas: [buildBreadcrumbSchema(breadcrumbs)],
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          Disclaimer
        </h1>
        <p className="mt-2 text-sm text-[#68717C] dark:text-slate-400">
          Effective Date: 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain})
        </p>
      </div>

      <div className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-7 text-sm sm:text-[15px] text-[#68717C] dark:text-slate-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">1. Informational &amp; Planning Purpose</h2>
          <p>
            All calculators, converters, reference tables, and guides published on {SITE_CONFIG.name} are provided strictly for general informational, educational, and print-planning purposes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">2. Estimates &amp; Real-World Print Variations</h2>
          <p>
            Where applicable—such as print job costing, ink coverage projections, paper stock weight classifications, and visual layout previews—results represent mathematical estimates rather than exact hardware or production measurements. Actual printed outcomes may differ depending on:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Printer hardware model, press calibration, and mechanical trimming tolerances.</li>
            <li>Paper brand, coating, grain direction, moisture content, and sheet caliper.</li>
            <li>Ink formulation, toner density, CMYK colour profiles, and printer driver settings.</li>
            <li>Design software export presets, imposition templates, and finishing equipment.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">3. Verify Critical Specifications</h2>
          <p>
            Before approving press proofs, purchasing bulk paper stock, or submitting high-value commercial print orders, users should always confirm exact bleed allowances, safe margins, paper GSM, binding creep, and pricing quotes directly with their print provider.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">4. No Guarantees or Certifications</h2>
          <p>
            RajPrintBox makes no representations, warranties, or guarantees regarding commercial fitness, press compliance, or specific financial outcomes from using our tools. Use of any information or calculated figure on this site is solely at your own responsibility.
          </p>
        </section>
      </div>
    </article>
  );
}
