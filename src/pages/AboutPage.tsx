import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target, User } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../utils/seoSchemas';

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  usePageSEO({
    title: 'About RajPrintBox — Smart Printing Tools & Founder Raj Singh',
    description:
      'Learn about RajPrintBox, our mission to simplify printing calculations worldwide, and founder Raj Singh, creator of the RajToolBox Network.',
    path: '/about',
    schemas: [buildOrganizationSchema(), buildBreadcrumbSchema(breadcrumbs)],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <p className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4]">
          {SITE_CONFIG.parentBrand}
        </p>
        <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          About RajPrintBox
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#68717C] dark:text-slate-300 leading-relaxed">
          RajPrintBox is an online platform created to make printing calculations and print-related tasks easier for everyone.
        </p>
      </div>

      {/* Platform Overview */}
      <section className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-4 text-[#68717C] dark:text-slate-300 leading-relaxed">
        <p>
          The platform provides useful free tools for paper sizes, print dimensions, resolution, GSM, print costs, bleed, margins, ink estimates and production layouts.
        </p>
        <p>
          Our goal is to simplify complicated printing calculations through accessible, fast and easy-to-use online utilities. Whether you are preparing a brochure for commercial press, verifying image resolution before printing a photo, checking booklet signatures, or estimating per-copy print costs, RajPrintBox delivers clear formulas and instant results directly in your browser.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6 sm:p-7 bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center">
            <Target className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-[#17191F] dark:text-white">Our Mission</h2>
          <p className="text-sm sm:text-[15px] text-[#68717C] dark:text-slate-300 leading-relaxed">
            To make useful printing tools accessible to users worldwide through a simple, reliable and user-friendly platform.
          </p>
        </div>

        <div className="rounded-2xl p-6 sm:p-7 bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-[#17191F] dark:text-white">Our Vision</h2>
          <p className="text-sm sm:text-[15px] text-[#68717C] dark:text-slate-300 leading-relaxed">
            To build a trusted destination for free online printing calculators and practical print production utilities.
          </p>
        </div>
      </section>

      {/* About the Founder */}
      <section className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#087E9B]/10 dark:bg-[#16B8C4]/15 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center shrink-0">
            <User className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4]">
              About the Founder
            </p>
            <h2 className="text-2xl font-bold text-[#17191F] dark:text-white">
              {SITE_CONFIG.founder}
            </h2>
            <p className="text-sm text-[#68717C] dark:text-slate-400">
              Founder of {SITE_CONFIG.name} · Creator of the {SITE_CONFIG.parentBrand}
            </p>
          </div>
        </div>

        <div className="space-y-3 text-sm sm:text-base text-[#68717C] dark:text-slate-300 leading-relaxed">
          <p>
            Raj Singh is the founder of RajPrintBox and the creator of the RajToolBox Network.
          </p>
          <p>
            His vision is to build simple, useful and accessible online tools that help people solve everyday digital and professional tasks.
          </p>
          <p>
            RajPrintBox is one of the specialised platforms within this wider tools ecosystem.
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors"
        >
          <span>Explore All Printing Tools</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] text-sm font-semibold transition-colors"
        >
          <span>Contact RajPrintBox</span>
        </Link>
      </div>
    </div>
  );
}
