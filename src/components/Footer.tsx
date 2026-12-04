import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { CATEGORIES } from '../data/tools';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="bg-[#F6FAFB] dark:bg-[#0A0E14] border-t border-slate-200/80 dark:border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" aria-label="RajPrintBox Home" className="inline-block">
              <Logo />
            </Link>
            <p className="text-sm text-[#68717C] dark:text-slate-400 leading-relaxed max-w-xs">
              Free online printing calculators, paper size converters, resolution utilities, and prepress layout tools built for designers, students, print shops, and everyday users worldwide.
            </p>
            <p className="text-xs font-medium text-[#087E9B] dark:text-[#16B8C4]">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-sm font-semibold text-[#17191F] dark:text-white mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  All 10 Printing Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  About RajPrintBox
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Tool Categories */}
          <div>
            <h2 className="text-sm font-semibold text-[#17191F] dark:text-white mb-4">Tool Categories</h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories?category=${cat.id}`}
                    className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Information */}
          <div>
            <h2 className="text-sm font-semibold text-[#17191F] dark:text-white mb-4">Legal &amp; Trust</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#68717C] dark:text-slate-400 hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Brand Relationship */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#68717C] dark:text-slate-400">
          <div className="space-y-1">
            <p>© {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All Rights Reserved.</p>
            <p className="text-xs text-[#68717C] dark:text-slate-500">Part of the {SITE_CONFIG.parentBrand}.</p>
          </div>
          <p className="text-sm font-medium text-[#17191F] dark:text-slate-300">
            Made with ❤️ in India by {SITE_CONFIG.founder}.
          </p>
        </div>
      </div>
    </footer>
  );
}
