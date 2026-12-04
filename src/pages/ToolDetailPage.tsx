import type { ComponentType } from 'react';
import { useParams } from 'react-router-dom';
import { getToolBySlug } from '../data/tools';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { NotFoundPage } from './NotFoundPage';
import { PrintCostCalculator } from '../tools/PrintCostCalculator';
import { PaperSizeConverter } from '../tools/PaperSizeConverter';
import { GsmCalculator } from '../tools/GsmCalculator';
import { DpiCalculator } from '../tools/DpiCalculator';
import { PixelsToPrintSize } from '../tools/PixelsToPrintSize';
import { PrintBleedCalculator } from '../tools/PrintBleedCalculator';
import { PrintMarginCalculator } from '../tools/PrintMarginCalculator';
import { InkCoverageEstimator } from '../tools/InkCoverageEstimator';
import { BookletPageCalculator } from '../tools/BookletPageCalculator';
import { LabelSheetLayoutCalculator } from '../tools/LabelSheetLayoutCalculator';

const TOOL_COMPONENTS: Record<string, ComponentType> = {
  'print-cost-calculator': PrintCostCalculator,
  'paper-size-converter': PaperSizeConverter,
  'gsm-calculator': GsmCalculator,
  'dpi-calculator': DpiCalculator,
  'pixels-to-print-size': PixelsToPrintSize,
  'print-bleed-calculator': PrintBleedCalculator,
  'print-margin-calculator': PrintMarginCalculator,
  'ink-coverage-estimator': InkCoverageEstimator,
  'booklet-page-calculator': BookletPageCalculator,
  'label-sheet-layout-calculator': LabelSheetLayoutCalculator,
};

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;
  const ToolComponent = slug ? TOOL_COMPONENTS[slug] : undefined;

  if (!tool || !ToolComponent) {
    return <NotFoundPage />;
  }

  return (
    <ToolPageLayout tool={tool}>
      <ToolComponent />
    </ToolPageLayout>
  );
}
