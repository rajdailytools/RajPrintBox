import { useState, type ReactNode } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';

export interface ResultMetric {
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
}

interface ResultPanelProps {
  title?: string;
  error?: string | null;
  metrics?: ResultMetric[];
  copyText?: string;
  children?: ReactNode;
  emptyMessage?: string;
}

export function ResultPanel({
  title = 'Calculated Results',
  error,
  metrics = [],
  copyText,
  children,
  emptyMessage = 'Enter your measurements and select Calculate to view results.',
}: ResultPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy via temporary textarea
      const el = document.createElement('textarea');
      el.value = copyText;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-2xl p-5 sm:p-6 bg-[#FFF5F7] dark:bg-[#2A141B] border border-[#F05A7E]/40 text-[#9B1C3E] dark:text-[#FF9EB5]"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#F05A7E]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold">Invalid Input</h3>
            <p className="mt-1 text-sm leading-relaxed">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (metrics.length === 0 && !children) {
    return (
      <div className="rounded-2xl p-6 bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/80 dark:border-slate-800 text-sm text-[#68717C] dark:text-slate-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      aria-live="polite"
      className="rounded-2xl p-5 sm:p-6 bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/90 dark:border-slate-800"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h3 className="text-base font-semibold text-[#17191F] dark:text-white">{title}</h3>
        {copyText && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-[#17191F] dark:text-slate-200 hover:border-[#087E9B] dark:hover:border-[#16B8C4] hover:text-[#087E9B] dark:hover:text-[#16B8C4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#087E9B] dark:text-[#16B8C4]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Result</span>
              </>
            )}
          </button>
        )}
      </div>

      {metrics.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className={`rounded-xl p-4 border ${
                metric.highlight
                  ? 'bg-white dark:bg-[#0D1117] border-[#087E9B]/40 dark:border-[#16B8C4]/45'
                  : 'bg-white dark:bg-[#0D1117] border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <p className="text-xs font-medium text-[#68717C] dark:text-slate-400">{metric.label}</p>
              <p
                className={`mt-1.5 font-mono tabular-nums font-semibold break-words ${
                  metric.highlight
                    ? 'text-xl sm:text-2xl text-[#087E9B] dark:text-[#16B8C4]'
                    : 'text-lg sm:text-xl text-[#17191F] dark:text-white'
                }`}
              >
                {metric.value}
              </p>
              {metric.subtext && (
                <p className="mt-1 text-xs text-[#68717C] dark:text-slate-400">{metric.subtext}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {children && <div className={metrics.length > 0 ? 'mt-5' : ''}>{children}</div>}
    </div>
  );
}
