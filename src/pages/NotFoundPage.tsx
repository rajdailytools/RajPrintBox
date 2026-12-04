import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageSEO } from '../hooks/usePageSEO';

export function NotFoundPage() {
  usePageSEO({
    title: 'Page Not Found | RajPrintBox',
    description: 'The requested page could not be found on RajPrintBox. Browse our 10 free online printing calculators.',
    path: '/404',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200 dark:border-slate-800 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>
      <p className="font-mono text-sm font-semibold text-[#087E9B] dark:text-[#16B8C4]">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
        Page Not Found
      </h1>
      <p className="text-base text-[#68717C] dark:text-slate-400">
        The printing tool or page you requested does not exist or may have moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:text-[#0D1117] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] text-sm font-semibold transition-colors"
        >
          <span>Browse All Tools</span>
        </Link>
      </div>
    </div>
  );
}
