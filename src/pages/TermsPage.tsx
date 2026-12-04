import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
  ];

  usePageSEO({
    title: 'Terms & Conditions | RajPrintBox',
    description:
      'Review the Terms & Conditions governing acceptable use, tool limitations, intellectual property, and liability on RajPrintBox.',
    path: '/terms-and-conditions',
    schemas: [buildBreadcrumbSchema(breadcrumbs)],
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-[#68717C] dark:text-slate-400">
          Effective Date: 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain})
        </p>
      </div>

      <div className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-7 text-sm sm:text-[15px] text-[#68717C] dark:text-slate-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using {SITE_CONFIG.name} ({SITE_CONFIG.domain}), you agree to be bound by these Terms &amp; Conditions. If you do not agree with any part of these terms, please discontinue using the website.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">2. Acceptable Website Use</h2>
          <p>
            RajPrintBox provides free online printing calculators, paper converters, and layout utilities for personal, educational, and commercial reference. You agree not to misuse the website, attempt to disrupt its availability, scrape content in violation of server limits, or use the site for any unlawful activity.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">3. Tool Limitations</h2>
          <p>
            All calculators and estimators on RajPrintBox are offered on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. While we work to keep standard formulas and unit conversions accurate, print production involves physical tolerances, press calibration, material variations, and vendor-specific requirements outside our control.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">4. Intellectual Property</h2>
          <p>
            Unless otherwise stated, the RajPrintBox name, logo, original illustrations, page copy, interface design, and code are the intellectual property of {SITE_CONFIG.founder} and the {SITE_CONFIG.parentBrand}. You may use calculated outputs freely in your own projects and print workflows, but you may not copy or republish the website’s design or branding as your own platform.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">5. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, {SITE_CONFIG.name} and its founder shall not be liable for any direct, indirect, incidental, or consequential losses—including misprinted jobs, wasted paper stock, missed deadlines, or pricing discrepancies—arising from reliance on calculations produced by this website. Always verify critical print specifications directly with your printer or print provider.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">6. Changes to Terms</h2>
          <p>
            We reserve the right to update, modify, or replace parts of these Terms &amp; Conditions at any time. Continued use of RajPrintBox after changes are posted constitutes acceptance of the revised terms.
          </p>
        </section>
      </div>
    </article>
  );
}
