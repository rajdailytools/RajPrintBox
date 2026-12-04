import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
  label?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search by tool name, category, keyword, or unit (e.g. A4, DPI, GSM, mm)...',
  id = 'tool-search-input',
  label = 'Search printing tools',
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        className="w-5 h-5 text-[#68717C] dark:text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-12 sm:h-13 pl-12 pr-11 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141A23] text-sm sm:text-base text-[#17191F] dark:text-white placeholder:text-[#68717C] dark:placeholder:text-slate-400 shadow-xs focus:border-[#087E9B] dark:focus:border-[#16B8C4] focus:outline-none transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search query"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#68717C] hover:text-[#17191F] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
