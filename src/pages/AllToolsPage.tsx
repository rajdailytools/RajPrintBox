import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { ToolCard } from '../components/ToolCard';
import { CATEGORIES, TOOLS, searchTools, type CategoryId } from '../data/tools';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const paramCat = searchParams.get('category') || 'all';
  const initialCat: CategoryId | 'all' = VALID_CATEGORIES.has(paramCat)
    ? (paramCat as CategoryId)
    : 'all';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCat);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    const cat = searchParams.get('category') || 'all';
    setCategory(VALID_CATEGORIES.has(cat) ? (cat as CategoryId) : 'all');
  }, [searchParams]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
  ];

  usePageSEO({
    title: 'All Printing Tools & Calculators | RajPrintBox',
    description:
      'Browse and search all 10 free online printing calculators on RajPrintBox: print cost, paper size, GSM, DPI, pixels to print, bleed, margins, ink coverage, booklet, and label layout.',
    path: '/tools',
    schemas: [buildBreadcrumbSchema(breadcrumbs)],
  });

  const handleQueryChange = (next: string) => {
    setQuery(next);
    const params = new URLSearchParams(searchParams);
    if (next.trim()) params.set('q', next);
    else params.delete('q');
    setSearchParams(params, { replace: true });
  };

  const handleCategoryChange = (next: CategoryId | 'all') => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next !== 'all') params.set('category', next);
    else params.delete('category');
    setSearchParams(params, { replace: true });
  };

  const clearAll = () => {
    setQuery('');
    setCategory('all');
    setSearchParams({}, { replace: true });
  };

  const filteredTools = useMemo(() => searchTools(query, category), [query, category]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: TOOLS.length };
    CATEGORIES.forEach((c) => {
      map[c.id] = TOOLS.filter((t) => t.category === c.id).length;
    });
    return map;
  }, []);

  const hasFilters = query.trim() !== '' || category !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          All Printing Tools
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-[#68717C] dark:text-slate-300 max-w-2xl">
          Every calculator on RajPrintBox runs instantly in your browser with validated formulas and unit conversions.
        </p>
      </div>

      <div className="space-y-4">
        <div className="max-w-2xl">
          <SearchBar id="all-tools-search" value={query} onChange={handleQueryChange} />
        </div>
        <CategoryFilter selected={category} onSelect={handleCategoryChange} counts={counts} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#68717C] dark:text-slate-400">
        <p>
          Showing{' '}
          <span className="font-mono font-semibold text-[#17191F] dark:text-white">
            {filteredTools.length}
          </span>{' '}
          of {TOOLS.length} tools
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-[#087E9B] dark:text-[#16B8C4] hover:underline cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl p-12 text-center bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800">
          <p className="text-base font-semibold text-[#17191F] dark:text-white">
            No matching tools found
          </p>
          <p className="mt-1.5 text-sm text-[#68717C] dark:text-slate-400">
            No tools matched &ldquo;{query}&rdquo;. Try another keyword such as DPI, GSM, A4, bleed, margin, or booklet.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] text-sm font-semibold cursor-pointer"
          >
            Clear Search &amp; Filters
          </button>
        </div>
      )}
    </div>
  );
}
