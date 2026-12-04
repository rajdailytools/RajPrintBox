import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolDefinition } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      to={tool.path}
      className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 hover:border-[#087E9B]/50 dark:hover:border-[#16B8C4]/60 hover:shadow-md hover:shadow-[#087E9B]/5 transition-all duration-150 focus-visible:ring-2 focus-visible:ring-[#087E9B]"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#F6FAFB] dark:bg-[#1B2430] border border-slate-200/70 dark:border-slate-700/70 text-[#087E9B] dark:text-[#16B8C4] flex items-center justify-center shrink-0 group-hover:bg-[#087E9B] group-hover:text-white dark:group-hover:bg-[#16B8C4] dark:group-hover:text-[#0D1117] transition-colors">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <span className="text-xs text-[#68717C] dark:text-slate-400 font-medium whitespace-nowrap pt-1">
            Free · Instant
          </span>
        </div>

        <p className="text-xs font-medium text-[#087E9B] dark:text-[#16B8C4] mb-1.5">
          {tool.categoryName}
        </p>

        <h3 className="text-lg font-semibold text-[#17191F] dark:text-white group-hover:text-[#087E9B] dark:group-hover:text-[#16B8C4] transition-colors">
          {tool.name}
        </h3>

        <p className="mt-2 text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-sm font-semibold text-[#087E9B] dark:text-[#16B8C4]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
