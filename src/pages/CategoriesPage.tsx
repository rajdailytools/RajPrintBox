import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { CATEGORIES, TOOLS, type CategoryId } from '../data/tools';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

const VALID_CATS = new Set<string>(CATEGORIES.map((c) => c.id));

export function CategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category') || 'all';
  const [selected, setSelected] = useState<CategoryId | 'all'>(
    VALID_CATS.has(paramCat) ? (paramCat as CategoryId) : 'all'
  );

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setSelected(VALID_CATS.has(cat) ? (cat as CategoryId) : 'all');
  }, [searchParams]);

  const activeCategory = CATEGORIES.find((c) => c.id === selected);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/categories' },
  ];

  usePageSEO({
    title: activeCategory
      ? `${activeCategory.name} — Printing Tools | RajPrintBox`
      : 'Printing Tool Categories | RajPrintBox',
    description:
      'Explore RajPrintBox printing calculators by category: Print Calculators, Paper & Size, Image & Resolution, Print Design, and Production & Layout.',
    path: '/categories',
    schemas: [buildBreadcrumbSchema(breadcrumbs)],
  });

  const handleSelect = (cat: CategoryId | 'all') => {
    setSelected(cat);
    if (cat === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const displayedTools = useMemo(
    () => (selected === 'all' ? TOOLS : TOOLS.filter((t) => t.category === selected)),
    [selected]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          Printing Tool Categories
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-[#68717C] dark:text-slate-300 max-w-2xl">
          Browse calculators organized by stage of the print workflow—from pricing and paper selection to prepress bleed and sheet layout.
        </p>
      </div>

      {/* Category Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => handleSelect('all')}
          className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
            selected === 'all'
              ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
              : 'bg-white dark:bg-[#141A23] text-[#17191F] dark:text-white border-slate-200/85 dark:border-slate-800 hover:border-[#087E9B]'
          }`}
        >
          <p className="text-xs font-mono font-semibold opacity-80">{TOOLS.length} Tools</p>
          <h2 className="mt-1 text-lg font-bold">All Categories</h2>
          <p className={`mt-1.5 text-sm leading-relaxed ${selected === 'all' ? 'opacity-90' : 'text-[#68717C] dark:text-slate-400'}`}>
            View every printing calculator, converter, and layout estimator together.
          </p>
        </button>

        {CATEGORIES.map((cat) => {
          const isActive = selected === cat.id;
          const count = TOOLS.filter((t) => t.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.id)}
              className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                  : 'bg-white dark:bg-[#141A23] text-[#17191F] dark:text-white border-slate-200/85 dark:border-slate-800 hover:border-[#087E9B]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isActive
                      ? 'bg-white/20 dark:bg-[#0D1117]/15'
                      : 'bg-[#F6FAFB] dark:bg-[#0D1117] text-[#087E9B] dark:text-[#16B8C4] border border-slate-200/70 dark:border-slate-800'
                  }`}
                >
                  <CategoryIcon name={cat.icon} className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-semibold opacity-80">{count} Tools</span>
              </div>
              <h2 className="mt-3 text-lg font-bold">{cat.name}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${isActive ? 'opacity-90' : 'text-[#68717C] dark:text-slate-400'}`}>
                {cat.shortDescription}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filtered Results */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#17191F] dark:text-white">
            {activeCategory ? activeCategory.name : 'All 10 Printing Tools'}
          </h2>
          {selected !== 'all' && (
            <button
              type="button"
              onClick={() => handleSelect('all')}
              className="text-sm font-semibold text-[#087E9B] dark:text-[#16B8C4] hover:underline cursor-pointer"
            >
              Show all categories
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
