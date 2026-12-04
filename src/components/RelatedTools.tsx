import { getToolBySlug, type ToolDefinition } from '../data/tools';
import { ToolCard } from './ToolCard';

interface RelatedToolsProps {
  slugs: string[];
}

export function RelatedTools({ slugs }: RelatedToolsProps) {
  const related = slugs
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is ToolDefinition => Boolean(tool));

  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-tools-heading" className="space-y-5">
      <h2 id="related-tools-heading" className="text-xl sm:text-2xl font-bold text-[#17191F] dark:text-white tracking-tight">
        Related Printing Tools
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {related.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
}
