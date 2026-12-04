import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ];

  usePageSEO({
    title: 'Privacy Policy | RajPrintBox',
    description:
      'Read the RajPrintBox Privacy Policy covering browser-side calculator processing, cookies, optional analytics, third-party services, and user privacy choices.',
    path: '/privacy-policy',
    schemas: [buildBreadcrumbSchema(breadcrumbs)],
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#68717C] dark:text-slate-400">
          Effective Date: 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain})
        </p>
      </div>

      <div className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-7 text-sm sm:text-[15px] text-[#68717C] dark:text-slate-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">1. Overview</h2>
          <p>
            {SITE_CONFIG.name} respects your privacy. All printing calculators, paper size converters, and layout estimators on this platform run directly inside your web browser. We do not require account registration to use our tools.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">2. Information That May Be Collected</h2>
          <p>
            Measurements, costs, pixel counts, and dimensions entered into our calculators are processed locally in your browser and are not stored on a RajPrintBox database. Standard web server logs operated by our hosting provider may automatically record non-identifying technical data such as IP address, browser type, device type, referring URL, and page timestamps for security and reliability.
          </p>
          <p>
            If you voluntarily contact us through an enabled contact method in the future, only the details you choose to provide (such as your name, email address, and message) will be used to respond to your inquiry.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">3. Cookies &amp; Local Storage</h2>
          <p>
            RajPrintBox uses browser local storage strictly to remember functional preferences such as your selected light or dark colour theme. Cookies may also be used if optional analytics or advertising services are enabled by the site operator. You can clear or block cookies and local storage at any time through your browser settings.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">4. Analytics (If Enabled)</h2>
          <p>
            To understand which printing tools are most useful and to improve site performance, RajPrintBox may use privacy-conscious web analytics services if enabled. Any analytics data is used in aggregate form to measure page traffic, device compatibility, and tool usage trends.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">5. Advertising &amp; Third-Party Services (If Enabled)</h2>
          <p>
            To keep RajPrintBox free for users worldwide, the website may display third-party advertisements or load external assets such as web fonts (for example, Google Fonts). Third-party providers may use cookies or standard request headers according to their own privacy policies. RajPrintBox does not control the independent data practices of external services.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">6. Your Choices &amp; Privacy Controls</h2>
          <p>
            You may disable cookies, clear local storage, use browser tracking protection, or opt out of personalised third-party advertising through your browser settings or applicable industry opt-out tools. Disabling cookies will not stop our printing calculators from working.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#17191F] dark:text-white">7. Updates to This Policy</h2>
          <p>
            We may revise this Privacy Policy periodically to reflect updates in features, analytics, or applicable regulations. Any updates will be published on this page with an updated effective date.
          </p>
        </section>
      </div>
    </article>
  );
}
