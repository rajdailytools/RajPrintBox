import {
  BookOpen,
  Calculator,
  Crop,
  Droplets,
  FileSpreadsheet,
  Frame,
  Grid2x2,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Maximize2,
  Ruler,
  Scale,
  ScanEye,
} from 'lucide-react';
import type { CategoryDefinition, ToolIconName } from '../data/tools';

export function ToolIcon({ name, className = 'w-5 h-5' }: { name: ToolIconName; className?: string }) {
  switch (name) {
    case 'calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'file-spreadsheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'scan-eye':
      return <ScanEye className={className} aria-hidden="true" />;
    case 'maximize-2':
      return <Maximize2 className={className} aria-hidden="true" />;
    case 'crop':
      return <Crop className={className} aria-hidden="true" />;
    case 'frame':
      return <Frame className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'layout-grid':
      return <LayoutGrid className={className} aria-hidden="true" />;
  }
}

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: CategoryDefinition['icon'];
  className?: string;
}) {
  switch (name) {
    case 'calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'image':
      return <ImageIcon className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'grid':
      return <Grid2x2 className={className} aria-hidden="true" />;
  }
}
