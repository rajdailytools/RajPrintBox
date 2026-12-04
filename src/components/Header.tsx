import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { ToolIcon } from './ToolIcon';
import { searchTools } from '../data/tools';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setQuery('');
  }, [location.pathname, location.search]);

  // Focus search input when overlay opens & allow Escape to close
  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 20);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSearchOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', onKeyDown);
      };
    }
  }, [searchOpen]);

  const filteredTools = searchTools(query, 'all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-16 bg-white/95 dark:bg-[#0D1117]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/90">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo */}
          <Link
            to="/"
            aria-label="RajPrintBox Home"
            className="inline-flex items-center shrink-0 focus-visible:rounded-lg"
          >
            <Logo />
          </Link>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'text-[#087E9B] dark:text-[#16B8C4] border-[#087E9B] dark:border-[#16B8C4]'
                      : 'text-[#68717C] dark:text-slate-300 border-transparent hover:text-[#17191F] dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Search, Theme Toggle, Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search printing tools"
              title="Search tools"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] dark:hover:border-[#16B8C4] hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] dark:hover:border-[#16B8C4] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 z-30 bg-white dark:bg-[#0D1117] border-b border-slate-200 dark:border-slate-800 shadow-lg">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F6FAFB] dark:bg-[#141A23] text-[#087E9B] dark:text-[#16B8C4]'
                      : 'text-[#17191F] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#141A23]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      {/* Instant Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search RajPrintBox tools"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white dark:bg-[#141A23] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4] shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools by name, category, keyword, or unit (e.g. A4, DPI, GSM, mm)..."
                aria-label="Search printing tools"
                className="w-full bg-transparent text-sm sm:text-base text-[#17191F] dark:text-white placeholder:text-[#68717C] dark:placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-[#68717C] hover:text-[#17191F] dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </form>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredTools.length > 0 ? (
                filteredTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#F6FAFB] dark:hover:bg-[#1A2330] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#087E9B]/10 dark:bg-[#16B8C4]/15 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center shrink-0">
                        <ToolIcon name={tool.icon} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#17191F] dark:text-white truncate">{tool.name}</p>
                        <p className="text-xs text-[#68717C] dark:text-slate-400 truncate">
                          {tool.categoryName} · {tool.units.slice(0, 4).join(', ')}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#68717C] dark:text-slate-400 shrink-0" aria-hidden="true" />
                  </Link>
                ))
              ) : (
                <div className="px-6 py-10 text-center">
                  <p className="text-sm font-medium text-[#17191F] dark:text-white">No printing tools match &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-[#68717C] dark:text-slate-400 mt-1">
                    Try searching for A4, DPI, GSM, bleed, margins, booklet, or labels.
                  </p>
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#F6FAFB] dark:bg-[#0D1117]/70 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-[#68717C] dark:text-slate-400">
              <span>{filteredTools.length} of 10 tools shown</span>
              <Link to="/tools" className="font-medium text-[#087E9B] dark:text-[#16B8C4] hover:underline">
                View all tools
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
