import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  Lock,
  Smartphone,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { HeroIllustration } from '../components/HeroIllustration';
import { FeaturedCalculator } from '../components/FeaturedCalculator';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon, ToolIcon } from '../components/ToolIcon';
import { FAQ } from '../components/FAQ';
import { CATEGORIES, TOOLS, searchTools, type CategoryId } from '../data/tools';
import { HOMEPAGE_FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildOrganizationSchema, buildWebSiteSchema } from '../utils/seoSchemas';

const WHY_CHOOSE_ITEMS = [
  {
    icon: CheckCircle2,
    title: 'Free online tools',
    description: 'Access every print calculator and converter at zero cost with no hidden tiers or account walls.',
  },
  {
    icon: Download,
    title: 'No installation required',
    description: 'Open any tool directly in your modern desktop or mobile browser—no downloads or plugins needed.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-friendly interface',
    description: 'Check paper sizes, margins, and job quotes comfortably from your phone, tablet, or studio workstation.',
  },
  {
    icon: Zap,
    title: 'Fast calculations',
    description: 'Instant browser-side math delivers unit conversions, layouts, and breakdowns in milliseconds.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Easy-to-use interface',
    description: 'Clean labels, sensible presets, clear validation, and one-click result copying keep workflows moving.',
  },
  {
    icon: Lock,
    title: 'Privacy-conscious processing',
    description: 'Your dimensions, pricing, and job numbers are computed locally in your browser without server uploads.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select your printing tool',
    description: 'Choose from 10 focused calculators covering costs, paper sizes, GSM, DPI, bleed, margins, booklets, and label sheets.',
  },
  {
    step: '02',
    title: 'Enter your measurements',
    description: 'Type your dimensions, pixel counts, paper weight, or job quantities in your preferred metric or imperial units.',
  },
  {
    step: '03',
    title: 'Get your calculated result',
    description: 'Review clear breakdowns, visual layout previews, and copy-ready specifications for your press or design software.',
  },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  usePageSEO({
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    path: '/',
    schemas: [buildWebSiteSchema(), buildOrganizationSchema()],
  });

  const popularTools = useMemo(() => TOOLS.filter((t) => t.popular), []);
  const filteredTools = useMemo(
    () => searchTools(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: TOOLS.length };
    CATEGORIES.forEach((c) => {
      counts[c.id] = TOOLS.filter((t) => t.category === c.id).length;
    });
    return counts;
  }, []);

  const hasActiveFilter = searchQuery.trim() !== '' || selectedCategory !== 'all';

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#F6FAFB] to-white dark:from-[#101620] dark:to-[#0D1117] border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#087E9B] dark:text-[#16B8C4]">
                RajPrintBox — Smart Printing Tools for Everyone
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#17191F] dark:text-white tracking-tight leading-[1.08]">
                Professional Printing Tools. Made Simple.
              </h1>

              <p className="text-base sm:text-lg text-[#68717C] dark:text-slate-300 leading-relaxed max-w-xl">
                Calculate print sizes, paper dimensions, DPI, GSM, bleed, ink coverage and more with free online printing tools. Make your printing workflow easier and more accurate.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] dark:hover:border-[#16B8C4] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Browse Categories</span>
                </Link>
              </div>

              {/* Popular Tools Shortcuts */}
              <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80">
                <p className="text-xs font-semibold text-[#68717C] dark:text-slate-400 mb-3">
                  Popular Printing Shortcuts
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularTools.map((tool) => (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] dark:hover:border-[#16B8C4] hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors whitespace-nowrap"
                    >
                      <ToolIcon name={tool.icon} className="w-3.5 h-3.5 text-[#087E9B] dark:text-[#16B8C4]" />
                      <span>{tool.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Interactive Printing Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18">
        <FeaturedCalculator />
      </section>

      {/* Search & Categories & All 10 Tools Directory */}
      <section id="tools-explorer" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4]">
              Complete Suite · 10 Free Utilities
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#17191F] dark:text-white tracking-tight">
              Search &amp; Explore All Printing Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68717C] dark:text-slate-400 max-w-2xl">
              Search instantly by tool name, category, keyword, or measurement unit—or filter by workflow category below.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E9B] dark:text-[#16B8C4] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open full directory</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Search Input */}
        <div className="max-w-2xl">
          <SearchBar
            id="home-tool-search"
            value={searchQuery}
            onChange={setSearchQuery}
          />
        </div>

        {/* Category Filter Tabs */}
        <CategoryFilter
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          counts={categoryCounts}
        />

        {/* Category Overview Strip when viewing all with empty search */}
        {!hasActiveFilter && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className="text-left p-4 rounded-2xl bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/80 dark:border-slate-800 hover:border-[#087E9B] dark:hover:border-[#16B8C4] transition-colors cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center mb-3 group-hover:bg-[#087E9B] group-hover:text-white dark:group-hover:bg-[#16B8C4] dark:group-hover:text-[#0D1117] transition-colors">
                  <CategoryIcon name={category.icon} className="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold text-[#17191F] dark:text-white">{category.name}</p>
                <p className="mt-1 text-xs text-[#68717C] dark:text-slate-400 leading-relaxed">
                  {category.shortDescription}
                </p>
              </button>
            ))}
          </div>
        )}

        {/* Active Filter Status */}
        {hasActiveFilter && (
          <div className="flex flex-wrap items-center justify-between gap-3 py-2 text-sm text-[#68717C] dark:text-slate-400">
            <p>
              Showing <span className="font-mono font-semibold text-[#17191F] dark:text-white">{filteredTools.length}</span> of 10 tools
              {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Tool Cards Grid or Empty State */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl p-10 text-center bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800">
            <p className="text-base font-semibold text-[#17191F] dark:text-white">
              No printing tools match your current filter.
            </p>
            <p className="mt-1.5 text-sm text-[#68717C] dark:text-slate-400">
              Try searching for terms like A4, DPI, GSM, bleed, margin, booklet, ink, or labels.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] text-sm font-semibold cursor-pointer"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        )}
      </section>

      {/* Why Choose RajPrintBox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-2xl bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/80 dark:border-slate-800 p-7 sm:p-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4]">
              Built for Accuracy &amp; Speed
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#17191F] dark:text-white tracking-tight">
              Why Choose RajPrintBox?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68717C] dark:text-slate-400">
              Practical utilities designed for graphic designers, print shop operators, students, and everyday office printing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200/80 dark:border-slate-800 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#17191F] dark:text-white">{item.title}</h3>
                  <p className="text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4]">
            Three Simple Steps
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#17191F] dark:text-white tracking-tight">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-3"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4C542]/20 dark:bg-[#F4C542]/15 font-mono text-sm font-bold text-[#9A7100] dark:text-[#F4C542] tabular-nums">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold text-[#17191F] dark:text-white">{item.title}</h3>
              <p className="text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Homepage FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <FAQ items={HOMEPAGE_FAQS} title="Printing & Prepress Frequently Asked Questions" />
      </section>

      {/* Quiet Bottom CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-2xl p-7 sm:p-10 bg-[#087E9B] dark:bg-[#11333E] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4C542]">
              <Cpu className="w-4 h-4" aria-hidden="true" />
              <span>RajPrintBox · Part of the RajToolBox Network</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to calculate your next print job?
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Open any of our 10 free online printing calculators and get instant, copy-ready specifications.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#087E9B] hover:bg-[#F6FAFB] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore All 10 Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
