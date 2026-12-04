import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ToolFAQ } from '../data/tools';

interface FAQProps {
  items: ToolFAQ[];
  title?: string;
}

export function FAQ({ items, title = 'Frequently Asked Questions' }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="space-y-4">
      <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-[#17191F] dark:text-white tracking-tight">
        {title}
      </h2>
      <div className="divide-y divide-slate-200/80 dark:divide-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#141A23] overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-[#F6FAFB] dark:hover:bg-[#1A2330] transition-colors cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold text-[#17191F] dark:text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#68717C] dark:text-slate-400 shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#087E9B] dark:text-[#16B8C4]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 text-sm sm:text-[15px] text-[#68717C] dark:text-slate-300 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
