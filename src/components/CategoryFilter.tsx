import { CATEGORIES, type CategoryId } from '../data/tools';
import { CategoryIcon } from './ToolIcon';

interface CategoryFilterProps {
  selected: CategoryId | 'all';
  onSelect: (category: CategoryId | 'all') => void;
  counts?: Record<string, number>;
}

export function CategoryFilter({ selected, onSelect, counts }: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter tools by category"
      className="flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selected === 'all'}
        onClick={() => onSelect('all')}
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
          selected === 'all'
            ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
            : 'bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]/60 dark:hover:border-[#16B8C4]/60'
        }`}
      >
        <span>All Tools</span>
        {counts && typeof counts.all === 'number' && (
          <span className="font-mono text-xs opacity-80 tabular-nums">{counts.all}</span>
        )}
      </button>

      {CATEGORIES.map((category) => {
        const isActive = selected === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              isActive
                ? 'bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] border-[#087E9B] dark:border-[#16B8C4]'
                : 'bg-white dark:bg-[#141A23] text-[#17191F] dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#087E9B]/60 dark:hover:border-[#16B8C4]/60'
            }`}
          >
            <CategoryIcon name={category.icon} className="w-4 h-4 shrink-0" />
            <span>{category.name}</span>
            {counts && typeof counts[category.id] === 'number' && (
              <span className="font-mono text-xs opacity-80 tabular-nums">{counts[category.id]}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
