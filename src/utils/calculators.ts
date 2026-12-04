// Pure, framework-independent calculation engine for all 10 RajPrintBox tools.

export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP';

export const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string }> = {
  USD: { symbol: '$', label: 'USD ($)' },
  INR: { symbol: '₹', label: 'INR (₹)' },
  EUR: { symbol: '€', label: 'EUR (€)' },
  GBP: { symbol: '£', label: 'GBP (£)' },
};

export function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  const fixed = value.toFixed(decimals);
  // Strip unnecessary trailing zeros only if decimals > 2
  return decimals > 2 ? Number(fixed).toString() : Number(fixed).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatCompact(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export function formatCurrency(value: number, currency: CurrencyCode): string {
  const sym = CURRENCIES[currency].symbol;
  return `${sym}${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function parsePositiveNumber(raw: string): number | null {
  if (raw.trim() === '') return null;
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num;
}

export function parseNonNegativeNumber(raw: string): number | null {
  if (raw.trim() === '') return null;
  const num = Number(raw);
  if (!Number.isFinite(num) || num < 0) return null;
  return num;
}

export function parsePositiveInteger(raw: string): number | null {
  if (raw.trim() === '') return null;
  const num = Number(raw);
  if (!Number.isFinite(num) || !Number.isInteger(num) || num < 1) return null;
  return num;
}

// ---------------------------------------------------------------------------
// TOOL 1: Print Cost Calculator
// ---------------------------------------------------------------------------
export interface PrintCostInput {
  copies: number;
  pagesPerCopy: number;
  costPerPage: number;
  paperCostPerPage: number;
  inkCostPerPage: number;
  finishingCost: number;
  profitMarginPercent: number;
}

export interface PrintCostResult {
  totalPages: number;
  basePrintTotal: number;
  paperTotal: number;
  inkTotal: number;
  finishingTotal: number;
  totalPrintCost: number;
  costPerCopy: number;
  costPerPage: number;
  profitMarginPercent: number;
  profitAmount: number;
  sellingPrice: number;
  sellingPricePerCopy: number;
}

export function calculatePrintCost(input: PrintCostInput): { data?: PrintCostResult; error?: string } {
  if (!Number.isInteger(input.copies) || input.copies < 1) {
    return { error: 'Number of copies must be a whole number of at least 1.' };
  }
  if (!Number.isInteger(input.pagesPerCopy) || input.pagesPerCopy < 1) {
    return { error: 'Pages per copy must be a whole number of at least 1.' };
  }
  if (
    input.costPerPage < 0 ||
    input.paperCostPerPage < 0 ||
    input.inkCostPerPage < 0 ||
    input.finishingCost < 0
  ) {
    return { error: 'Costs cannot be negative.' };
  }
  if (input.profitMarginPercent < 0 || input.profitMarginPercent >= 100) {
    return { error: 'Profit margin must be between 0% and 99.9%.' };
  }

  const totalPages = input.copies * input.pagesPerCopy;
  const basePrintTotal = totalPages * input.costPerPage;
  const paperTotal = totalPages * input.paperCostPerPage;
  const inkTotal = totalPages * input.inkCostPerPage;
  const finishingTotal = input.finishingCost;
  const totalPrintCost = basePrintTotal + paperTotal + inkTotal + finishingTotal;
  const costPerCopy = totalPrintCost / input.copies;
  const costPerPage = totalPrintCost / totalPages;
  const sellingPrice =
    input.profitMarginPercent === 0
      ? totalPrintCost
      : totalPrintCost / (1 - input.profitMarginPercent / 100);
  const profitAmount = sellingPrice - totalPrintCost;
  const sellingPricePerCopy = sellingPrice / input.copies;

  return {
    data: {
      totalPages,
      basePrintTotal,
      paperTotal,
      inkTotal,
      finishingTotal,
      totalPrintCost,
      costPerCopy,
      costPerPage,
      profitMarginPercent: input.profitMarginPercent,
      profitAmount,
      sellingPrice,
      sellingPricePerCopy,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 2: Paper Size Converter
// ---------------------------------------------------------------------------
export type PaperPresetId =
  | 'A0'
  | 'A1'
  | 'A2'
  | 'A3'
  | 'A4'
  | 'A5'
  | 'A6'
  | 'A7'
  | 'Letter'
  | 'Legal'
  | 'Tabloid'
  | 'Custom';

export type PaperUnit = 'mm' | 'cm' | 'in' | 'px';

export interface PaperPreset {
  id: Exclude<PaperPresetId, 'Custom'>;
  name: string;
  standard: 'ISO 216 (A-Series)' | 'North American (ANSI)';
  widthMm: number;
  heightMm: number;
  commonUse: string;
}

export const PAPER_PRESETS: PaperPreset[] = [
  { id: 'A0', name: 'A0', standard: 'ISO 216 (A-Series)', widthMm: 841, heightMm: 1189, commonUse: 'Technical blueprints, architectural drawings, large exhibition posters' },
  { id: 'A1', name: 'A1', standard: 'ISO 216 (A-Series)', widthMm: 594, heightMm: 841, commonUse: 'Flip charts, engineering schematics, large retail posters' },
  { id: 'A2', name: 'A2', standard: 'ISO 216 (A-Series)', widthMm: 420, heightMm: 594, commonUse: 'Wall calendars, medium posters, design boards' },
  { id: 'A3', name: 'A3', standard: 'ISO 216 (A-Series)', widthMm: 297, heightMm: 420, commonUse: 'Folded A4 booklets, spreadsheets, posters, portfolios' },
  { id: 'A4', name: 'A4', standard: 'ISO 216 (A-Series)', widthMm: 210, heightMm: 297, commonUse: 'Standard international letters, reports, magazines, office printing' },
  { id: 'A5', name: 'A5', standard: 'ISO 216 (A-Series)', widthMm: 148, heightMm: 210, commonUse: 'Notebooks, flyers, brochures, greeting cards' },
  { id: 'A6', name: 'A6', standard: 'ISO 216 (A-Series)', widthMm: 105, heightMm: 148, commonUse: 'Postcards, pocket notebooks, invitations' },
  { id: 'A7', name: 'A7', standard: 'ISO 216 (A-Series)', widthMm: 74, heightMm: 105, commonUse: 'Mini cards, event tickets, compact labels' },
  { id: 'Letter', name: 'US Letter', standard: 'North American (ANSI)', widthMm: 215.9, heightMm: 279.4, commonUse: 'Standard US/Canada office documents, resumes, flyers (8.5 × 11 in)' },
  { id: 'Legal', name: 'US Legal', standard: 'North American (ANSI)', widthMm: 215.9, heightMm: 355.6, commonUse: 'Legal contracts, formal agreements, long forms (8.5 × 14 in)' },
  { id: 'Tabloid', name: 'Tabloid / Ledger', standard: 'North American (ANSI)', widthMm: 279.4, heightMm: 431.8, commonUse: 'Newspapers, folded Letter booklets, posters (11 × 17 in)' },
];

export interface PaperSizeResult {
  widthMm: number;
  heightMm: number;
  widthCm: number;
  heightCm: number;
  widthIn: number;
  heightIn: number;
  widthPx: number;
  heightPx: number;
  dpi: number;
  areaSqM: number;
  areaSqIn: number;
  aspectRatio: string;
}

export function convertToMm(value: number, unit: PaperUnit, dpi = 300): number {
  switch (unit) {
    case 'mm':
      return value;
    case 'cm':
      return value * 10;
    case 'in':
      return value * 25.4;
    case 'px':
      return (value / dpi) * 25.4;
  }
}

export function calculatePaperSize(
  width: number,
  height: number,
  inputUnit: PaperUnit,
  dpi: number,
  orientation: 'portrait' | 'landscape'
): { data?: PaperSizeResult; error?: string } {
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) {
    return { error: 'Width and height must be positive numbers greater than zero.' };
  }
  if (!Number.isFinite(dpi) || dpi <= 0) {
    return { error: 'DPI must be a positive number greater than zero.' };
  }

  let widthMm = convertToMm(width, inputUnit, dpi);
  let heightMm = convertToMm(height, inputUnit, dpi);

  if (orientation === 'landscape' && widthMm < heightMm) {
    [widthMm, heightMm] = [heightMm, widthMm];
  } else if (orientation === 'portrait' && widthMm > heightMm) {
    [widthMm, heightMm] = [heightMm, widthMm];
  }

  const widthCm = widthMm / 10;
  const heightCm = heightMm / 10;
  const widthIn = widthMm / 25.4;
  const heightIn = heightMm / 25.4;
  const widthPx = Math.round(widthIn * dpi);
  const heightPx = Math.round(heightIn * dpi);
  const areaSqM = (widthMm / 1000) * (heightMm / 1000);
  const areaSqIn = widthIn * heightIn;
  const ratio = Math.max(widthMm, heightMm) / Math.min(widthMm, heightMm);

  return {
    data: {
      widthMm,
      heightMm,
      widthCm,
      heightCm,
      widthIn,
      heightIn,
      widthPx,
      heightPx,
      dpi,
      areaSqM,
      areaSqIn,
      aspectRatio: `1 : ${ratio.toFixed(3)}`,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 3: GSM Calculator
// ---------------------------------------------------------------------------
export type WeightUnit = 'g' | 'kg' | 'oz' | 'lb';
export type AreaUnit = 'm2' | 'cm2' | 'in2';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in';

export function weightToGrams(value: number, unit: WeightUnit): number {
  switch (unit) {
    case 'g':
      return value;
    case 'kg':
      return value * 1000;
    case 'oz':
      return value * 28.349523125;
    case 'lb':
      return value * 453.59237;
  }
}

export function areaToSqMeters(value: number, unit: AreaUnit): number {
  switch (unit) {
    case 'm2':
      return value;
    case 'cm2':
      return value / 10000;
    case 'in2':
      return value * 0.00064516;
  }
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return value / 1000;
    case 'cm':
      return value / 100;
    case 'm':
      return value;
    case 'in':
      return value * 0.0254;
  }
}

export function getGsmCategory(gsm: number): { label: string; usage: string } {
  if (gsm < 55) return { label: 'Ultra-Light / Newsprint', usage: 'Newspapers, tissue, bible paper, lightweight inserts' };
  if (gsm < 95) return { label: 'Standard Office Paper', usage: 'Everyday printing, copy paper, letterheads, book interiors' };
  if (gsm < 135) return { label: 'Premium Text / Letterhead', usage: 'Quality letterheads, presentation sheets, magazine pages' };
  if (gsm < 200) return { label: 'Flyer & Brochure Stock', usage: 'Marketing flyers, folded brochures, posters, catalogues' };
  if (gsm < 300) return { label: 'Light Card / Cover Stock', usage: 'Booklet covers, certificates, menus, postcards' };
  if (gsm <= 400) return { label: 'Heavy Cardstock', usage: 'Business cards, luxury invitations, rigid packaging sleeves' };
  return { label: 'Extra-Heavy Board', usage: 'Rigid boxes, display boards, heavy coasters, bookbinding boards' };
}

export interface GsmForwardResult {
  gsm: number;
  weightGrams: number;
  singleSheetWeightGrams: number;
  areaSqM: number;
  sheetCount: number;
  category: { label: string; usage: string };
}

export function calculateGsmForward(params: {
  weight: number;
  weightUnit: WeightUnit;
  areaSqM: number;
  sheetCount: number;
}): { data?: GsmForwardResult; error?: string } {
  if (!Number.isFinite(params.weight) || params.weight <= 0) {
    return { error: 'Paper weight must be greater than zero.' };
  }
  if (!Number.isFinite(params.areaSqM) || params.areaSqM <= 0) {
    return { error: 'Paper area must be greater than zero.' };
  }
  if (!Number.isInteger(params.sheetCount) || params.sheetCount < 1) {
    return { error: 'Number of sheets must be a whole number of at least 1.' };
  }

  const totalGrams = weightToGrams(params.weight, params.weightUnit);
  const singleSheetWeightGrams = totalGrams / params.sheetCount;
  const gsm = singleSheetWeightGrams / params.areaSqM;

  return {
    data: {
      gsm,
      weightGrams: totalGrams,
      singleSheetWeightGrams,
      areaSqM: params.areaSqM,
      sheetCount: params.sheetCount,
      category: getGsmCategory(gsm),
    },
  };
}

export interface GsmReverseResult {
  gsm: number;
  areaSqM: number;
  sheetCount: number;
  singleSheetGrams: number;
  totalGrams: number;
  totalKg: number;
  totalOz: number;
  totalLb: number;
  category: { label: string; usage: string };
}

export function calculateGsmReverse(params: {
  gsm: number;
  areaSqM: number;
  sheetCount: number;
}): { data?: GsmReverseResult; error?: string } {
  if (!Number.isFinite(params.gsm) || params.gsm <= 0) {
    return { error: 'GSM value must be greater than zero.' };
  }
  if (!Number.isFinite(params.areaSqM) || params.areaSqM <= 0) {
    return { error: 'Paper area must be greater than zero.' };
  }
  if (!Number.isInteger(params.sheetCount) || params.sheetCount < 1) {
    return { error: 'Number of sheets must be a whole number of at least 1.' };
  }

  const singleSheetGrams = params.gsm * params.areaSqM;
  const totalGrams = singleSheetGrams * params.sheetCount;

  return {
    data: {
      gsm: params.gsm,
      areaSqM: params.areaSqM,
      sheetCount: params.sheetCount,
      singleSheetGrams,
      totalGrams,
      totalKg: totalGrams / 1000,
      totalOz: totalGrams / 28.349523125,
      totalLb: totalGrams / 453.59237,
      category: getGsmCategory(params.gsm),
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 4: DPI Calculator
// ---------------------------------------------------------------------------
export interface DpiResult {
  horizontalDpi: number;
  verticalDpi: number;
  effectiveDpi: number;
  printWidthIn: number;
  printHeightIn: number;
  megapixels: number;
  aspectMismatch: boolean;
  qualityTier: 'excellent' | 'good' | 'medium' | 'low' | 'poor';
  qualityLabel: string;
  qualityAdvice: string;
}

export function calculateDpi(params: {
  pixelWidth: number;
  pixelHeight: number;
  printWidth: number;
  printHeight: number;
  unit: 'in' | 'cm';
}): { data?: DpiResult; error?: string } {
  if (
    !Number.isFinite(params.pixelWidth) ||
    params.pixelWidth <= 0 ||
    !Number.isFinite(params.pixelHeight) ||
    params.pixelHeight <= 0
  ) {
    return { error: 'Image pixel width and height must be positive numbers.' };
  }
  if (
    !Number.isFinite(params.printWidth) ||
    params.printWidth <= 0 ||
    !Number.isFinite(params.printHeight) ||
    params.printHeight <= 0
  ) {
    return { error: 'Print width and height must be positive numbers greater than zero.' };
  }

  const printWidthIn = params.unit === 'cm' ? params.printWidth / 2.54 : params.printWidth;
  const printHeightIn = params.unit === 'cm' ? params.printHeight / 2.54 : params.printHeight;

  const horizontalDpi = params.pixelWidth / printWidthIn;
  const verticalDpi = params.pixelHeight / printHeightIn;
  const effectiveDpi = Math.min(horizontalDpi, verticalDpi);
  const megapixels = (params.pixelWidth * params.pixelHeight) / 1_000_000;
  const dpiRatioDiff = Math.abs(horizontalDpi - verticalDpi) / Math.max(horizontalDpi, verticalDpi);
  const aspectMismatch = dpiRatioDiff > 0.02;

  let qualityTier: DpiResult['qualityTier'];
  let qualityLabel: string;
  let qualityAdvice: string;

  if (effectiveDpi >= 300) {
    qualityTier = 'excellent';
    qualityLabel = 'Commercial / High-Resolution Print';
    qualityAdvice = 'Ideal sharpness for photos, brochures, magazines, business cards, and close-range reading.';
  } else if (effectiveDpi >= 200) {
    qualityTier = 'good';
    qualityLabel = 'Good Quality Print';
    qualityAdvice = 'Clean output suitable for flyers, handouts, newsletters, and everyday prints.';
  } else if (effectiveDpi >= 150) {
    qualityTier = 'medium';
    qualityLabel = 'Medium-Distance Print';
    qualityAdvice = 'Acceptable for posters, wall displays, and presentation boards viewed from arm’s length or further.';
  } else if (effectiveDpi >= 72) {
    qualityTier = 'low';
    qualityLabel = 'Large-Format / Far-Distance Only';
    qualityAdvice = 'Best limited to banners or signage viewed from several metres away. Close-up prints may look soft.';
  } else {
    qualityTier = 'poor';
    qualityLabel = 'Low Resolution — Pixelation Expected';
    qualityAdvice = 'Too low for sharp printing at this size. Reduce the print dimensions or use a higher-resolution source image.';
  }

  return {
    data: {
      horizontalDpi,
      verticalDpi,
      effectiveDpi,
      printWidthIn,
      printHeightIn,
      megapixels,
      aspectMismatch,
      qualityTier,
      qualityLabel,
      qualityAdvice,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 5: Pixels to Print Size Converter
// ---------------------------------------------------------------------------
export interface PixelsToPrintResult {
  dpi: number;
  widthIn: number;
  heightIn: number;
  widthCm: number;
  heightCm: number;
  widthMm: number;
  heightMm: number;
  megapixels: number;
  aspectRatio: string;
  comparisons: Array<{
    dpi: number;
    widthIn: number;
    heightIn: number;
    widthCm: number;
    heightCm: number;
    useCase: string;
  }>;
}

export function calculatePixelsToPrintSize(params: {
  pixelWidth: number;
  pixelHeight: number;
  dpi: number;
}): { data?: PixelsToPrintResult; error?: string } {
  if (
    !Number.isFinite(params.pixelWidth) ||
    params.pixelWidth <= 0 ||
    !Number.isFinite(params.pixelHeight) ||
    params.pixelHeight <= 0
  ) {
    return { error: 'Pixel width and height must be positive numbers.' };
  }
  if (!Number.isFinite(params.dpi) || params.dpi <= 0) {
    return { error: 'DPI must be a positive number greater than zero.' };
  }

  const widthIn = params.pixelWidth / params.dpi;
  const heightIn = params.pixelHeight / params.dpi;
  const widthCm = widthIn * 2.54;
  const heightCm = heightIn * 2.54;
  const widthMm = widthIn * 25.4;
  const heightMm = heightIn * 25.4;
  const megapixels = (params.pixelWidth * params.pixelHeight) / 1_000_000;
  const ratio = Math.max(params.pixelWidth, params.pixelHeight) / Math.min(params.pixelWidth, params.pixelHeight);

  const presets: Array<{ dpi: number; useCase: string }> = [
    { dpi: 72, useCase: 'Screen / Large Banner' },
    { dpi: 150, useCase: 'Poster / Wall Print' },
    { dpi: 300, useCase: 'Commercial / Photo Print' },
    { dpi: 600, useCase: 'Fine Art / Line Detail' },
  ];

  const comparisons = presets.map((p) => {
    const wIn = params.pixelWidth / p.dpi;
    const hIn = params.pixelHeight / p.dpi;
    return {
      dpi: p.dpi,
      widthIn: wIn,
      heightIn: hIn,
      widthCm: wIn * 2.54,
      heightCm: hIn * 2.54,
      useCase: p.useCase,
    };
  });

  return {
    data: {
      dpi: params.dpi,
      widthIn,
      heightIn,
      widthCm,
      heightCm,
      widthMm,
      heightMm,
      megapixels,
      aspectRatio: `${ratio.toFixed(2)} : 1`,
      comparisons,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 6: Print Bleed Calculator
// ---------------------------------------------------------------------------
export interface PrintBleedResult {
  unit: 'mm' | 'in';
  trimWidth: number;
  trimHeight: number;
  topBleed: number;
  bottomBleed: number;
  leftBleed: number;
  rightBleed: number;
  fullWidth: number;
  fullHeight: number;
  fullWidthMm: number;
  fullHeightMm: number;
  fullWidthIn: number;
  fullHeightIn: number;
}

export function calculatePrintBleed(params: {
  finalWidth: number;
  finalHeight: number;
  docUnit: 'mm' | 'in';
  topBleed: number;
  bottomBleed: number;
  leftBleed: number;
  rightBleed: number;
  bleedUnit: 'mm' | 'in';
}): { data?: PrintBleedResult; error?: string } {
  if (
    !Number.isFinite(params.finalWidth) ||
    params.finalWidth <= 0 ||
    !Number.isFinite(params.finalHeight) ||
    params.finalHeight <= 0
  ) {
    return { error: 'Final document width and height must be positive numbers.' };
  }
  if (
    params.topBleed < 0 ||
    params.bottomBleed < 0 ||
    params.leftBleed < 0 ||
    params.rightBleed < 0
  ) {
    return { error: 'Bleed values cannot be negative.' };
  }

  // Convert bleed into the document's selected unit for consistent display
  const bleedFactor =
    params.bleedUnit === params.docUnit
      ? 1
      : params.bleedUnit === 'mm' && params.docUnit === 'in'
        ? 1 / 25.4
        : 25.4;

  const top = params.topBleed * bleedFactor;
  const bottom = params.bottomBleed * bleedFactor;
  const left = params.leftBleed * bleedFactor;
  const right = params.rightBleed * bleedFactor;

  const fullWidth = params.finalWidth + left + right;
  const fullHeight = params.finalHeight + top + bottom;

  const fullWidthMm = params.docUnit === 'mm' ? fullWidth : fullWidth * 25.4;
  const fullHeightMm = params.docUnit === 'mm' ? fullHeight : fullHeight * 25.4;
  const fullWidthIn = fullWidthMm / 25.4;
  const fullHeightIn = fullHeightMm / 25.4;

  return {
    data: {
      unit: params.docUnit,
      trimWidth: params.finalWidth,
      trimHeight: params.finalHeight,
      topBleed: top,
      bottomBleed: bottom,
      leftBleed: left,
      rightBleed: right,
      fullWidth,
      fullHeight,
      fullWidthMm,
      fullHeightMm,
      fullWidthIn,
      fullHeightIn,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 7: Print Margin Calculator
// ---------------------------------------------------------------------------
export interface PrintMarginResult {
  unit: 'mm' | 'cm' | 'in';
  pageWidth: number;
  pageHeight: number;
  topMargin: number;
  bottomMargin: number;
  leftMargin: number;
  rightMargin: number;
  contentWidth: number;
  contentHeight: number;
  printableArea: number;
  totalPageArea: number;
  usablePercentage: number;
}

export function calculatePrintMargin(params: {
  pageWidth: number;
  pageHeight: number;
  topMargin: number;
  bottomMargin: number;
  leftMargin: number;
  rightMargin: number;
  unit: 'mm' | 'cm' | 'in';
}): { data?: PrintMarginResult; error?: string } {
  if (
    !Number.isFinite(params.pageWidth) ||
    params.pageWidth <= 0 ||
    !Number.isFinite(params.pageHeight) ||
    params.pageHeight <= 0
  ) {
    return { error: 'Page width and height must be positive numbers.' };
  }
  if (
    params.topMargin < 0 ||
    params.bottomMargin < 0 ||
    params.leftMargin < 0 ||
    params.rightMargin < 0
  ) {
    return { error: 'Margin values cannot be negative.' };
  }

  const contentWidth = params.pageWidth - params.leftMargin - params.rightMargin;
  const contentHeight = params.pageHeight - params.topMargin - params.bottomMargin;

  if (contentWidth <= 0) {
    return {
      error: `Left + right margins (${formatCompact(params.leftMargin + params.rightMargin)} ${params.unit}) equal or exceed page width (${formatCompact(params.pageWidth)} ${params.unit}).`,
    };
  }
  if (contentHeight <= 0) {
    return {
      error: `Top + bottom margins (${formatCompact(params.topMargin + params.bottomMargin)} ${params.unit}) equal or exceed page height (${formatCompact(params.pageHeight)} ${params.unit}).`,
    };
  }

  const printableArea = contentWidth * contentHeight;
  const totalPageArea = params.pageWidth * params.pageHeight;
  const usablePercentage = (printableArea / totalPageArea) * 100;

  return {
    data: {
      unit: params.unit,
      pageWidth: params.pageWidth,
      pageHeight: params.pageHeight,
      topMargin: params.topMargin,
      bottomMargin: params.bottomMargin,
      leftMargin: params.leftMargin,
      rightMargin: params.rightMargin,
      contentWidth,
      contentHeight,
      printableArea,
      totalPageArea,
      usablePercentage,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 8: Ink Coverage Estimator
// ---------------------------------------------------------------------------
export interface InkCoverageResult {
  pageCount: number;
  coveragePercent: number;
  fullCoverageCost: number;
  estimatedTotalCost: number;
  estimatedCostPerPage: number;
  equivalentFullPages: number;
}

export function calculateInkCoverage(params: {
  pageCount: number;
  coveragePercent: number;
  fullCoverageCost: number;
}): { data?: InkCoverageResult; error?: string } {
  if (!Number.isInteger(params.pageCount) || params.pageCount < 1) {
    return { error: 'Page count must be a positive whole number.' };
  }
  if (!Number.isFinite(params.coveragePercent) || params.coveragePercent < 0 || params.coveragePercent > 100) {
    return { error: 'Ink coverage percentage must be between 0% and 100%.' };
  }
  if (!Number.isFinite(params.fullCoverageCost) || params.fullCoverageCost < 0) {
    return { error: 'Ink cost per page at 100% coverage cannot be negative.' };
  }

  const estimatedTotalCost = (params.pageCount * params.fullCoverageCost * params.coveragePercent) / 100;
  const estimatedCostPerPage = (params.fullCoverageCost * params.coveragePercent) / 100;
  const equivalentFullPages = (params.pageCount * params.coveragePercent) / 100;

  return {
    data: {
      pageCount: params.pageCount,
      coveragePercent: params.coveragePercent,
      fullCoverageCost: params.fullCoverageCost,
      estimatedTotalCost,
      estimatedCostPerPage,
      equivalentFullPages,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 9: Booklet Page Calculator
// ---------------------------------------------------------------------------
export interface BookletImpositionSheet {
  sheetNumber: number;
  frontLeft: number;
  frontRight: number;
  backLeft: number;
  backRight: number;
}

export interface BookletResult {
  contentPages: number;
  totalBookletPages: number;
  blankPagesRequired: number;
  physicalSheets: number;
  totalSpreads: number;
  interiorSpreads: number;
  impositionSheets: BookletImpositionSheet[];
  impositionTruncated: boolean;
}

export function calculateBookletPages(contentPages: number): { data?: BookletResult; error?: string } {
  if (!Number.isFinite(contentPages) || !Number.isInteger(contentPages) || contentPages < 1) {
    return { error: 'Total content pages must be a positive whole number (1 or greater).' };
  }
  if (contentPages > 2000) {
    return { error: 'Please enter a page count of 2,000 or fewer for saddle-stitch booklet planning.' };
  }

  const totalBookletPages = Math.ceil(contentPages / 4) * 4;
  const blankPagesRequired = totalBookletPages - contentPages;
  const physicalSheets = totalBookletPages / 4;
  const totalSpreads = totalBookletPages / 2;
  const interiorSpreads = Math.max(0, totalSpreads - 1);

  const maxPreviewSheets = 16; // Up to 64-page preview table
  const sheetPreviewCount = Math.min(physicalSheets, maxPreviewSheets);
  const impositionSheets: BookletImpositionSheet[] = [];

  for (let s = 0; s < sheetPreviewCount; s++) {
    const frontLeft = totalBookletPages - 2 * s;
    const frontRight = 1 + 2 * s;
    const backLeft = 2 + 2 * s;
    const backRight = totalBookletPages - 1 - 2 * s;
    impositionSheets.push({
      sheetNumber: s + 1,
      frontLeft,
      frontRight,
      backLeft,
      backRight,
    });
  }

  return {
    data: {
      contentPages,
      totalBookletPages,
      blankPagesRequired,
      physicalSheets,
      totalSpreads,
      interiorSpreads,
      impositionSheets,
      impositionTruncated: physicalSheets > maxPreviewSheets,
    },
  };
}

// ---------------------------------------------------------------------------
// TOOL 10: Label & Sheet Layout Calculator
// ---------------------------------------------------------------------------
export interface LabelLayoutResult {
  unit: 'mm' | 'cm' | 'in';
  sheetWidth: number;
  sheetHeight: number;
  labelWidth: number;
  labelHeight: number;
  horizontalGap: number;
  verticalGap: number;
  topMargin: number;
  bottomMargin: number;
  leftMargin: number;
  rightMargin: number;
  usableWidth: number;
  usableHeight: number;
  columns: number;
  rows: number;
  totalLabels: number;
  usedWidth: number;
  usedHeight: number;
  leftoverHorizontal: number;
  leftoverVertical: number;
  utilizationPercent: number;
  rotated: {
    columns: number;
    rows: number;
    totalLabels: number;
    isBetter: boolean;
  };
}

export function calculateLabelSheetLayout(params: {
  sheetWidth: number;
  sheetHeight: number;
  labelWidth: number;
  labelHeight: number;
  horizontalGap: number;
  verticalGap: number;
  topMargin: number;
  bottomMargin: number;
  leftMargin: number;
  rightMargin: number;
  unit: 'mm' | 'cm' | 'in';
}): { data?: LabelLayoutResult; error?: string } {
  if (
    !Number.isFinite(params.sheetWidth) ||
    params.sheetWidth <= 0 ||
    !Number.isFinite(params.sheetHeight) ||
    params.sheetHeight <= 0
  ) {
    return { error: 'Sheet width and height must be positive numbers.' };
  }
  if (
    !Number.isFinite(params.labelWidth) ||
    params.labelWidth <= 0 ||
    !Number.isFinite(params.labelHeight) ||
    params.labelHeight <= 0
  ) {
    return { error: 'Label width and height must be positive numbers.' };
  }
  if (
    params.horizontalGap < 0 ||
    params.verticalGap < 0 ||
    params.topMargin < 0 ||
    params.bottomMargin < 0 ||
    params.leftMargin < 0 ||
    params.rightMargin < 0
  ) {
    return { error: 'Gaps and margins cannot be negative.' };
  }

  const usableWidth = params.sheetWidth - params.leftMargin - params.rightMargin;
  const usableHeight = params.sheetHeight - params.topMargin - params.bottomMargin;

  if (usableWidth <= 0 || usableHeight <= 0) {
    return { error: 'Margins exceed the available sheet dimensions. Reduce margins or increase sheet size.' };
  }

  const fitCount = (available: number, item: number, gap: number): number => {
    if (available + 1e-9 < item) return 0;
    return Math.floor((available + gap + 1e-9) / (item + gap));
  };

  const columns = fitCount(usableWidth, params.labelWidth, params.horizontalGap);
  const rows = fitCount(usableHeight, params.labelHeight, params.verticalGap);
  const totalLabels = columns * rows;

  const usedWidth = columns > 0 ? columns * params.labelWidth + (columns - 1) * params.horizontalGap : 0;
  const usedHeight = rows > 0 ? rows * params.labelHeight + (rows - 1) * params.verticalGap : 0;

  const leftoverHorizontal = Math.max(0, usableWidth - usedWidth);
  const leftoverVertical = Math.max(0, usableHeight - usedHeight);

  const labelArea = totalLabels * params.labelWidth * params.labelHeight;
  const sheetArea = params.sheetWidth * params.sheetHeight;
  const utilizationPercent = (labelArea / sheetArea) * 100;

  // Check 90-degree rotated orientation
  const rotColumns = fitCount(usableWidth, params.labelHeight, params.horizontalGap);
  const rotRows = fitCount(usableHeight, params.labelWidth, params.verticalGap);
  const rotTotal = rotColumns * rotRows;

  return {
    data: {
      unit: params.unit,
      sheetWidth: params.sheetWidth,
      sheetHeight: params.sheetHeight,
      labelWidth: params.labelWidth,
      labelHeight: params.labelHeight,
      horizontalGap: params.horizontalGap,
      verticalGap: params.verticalGap,
      topMargin: params.topMargin,
      bottomMargin: params.bottomMargin,
      leftMargin: params.leftMargin,
      rightMargin: params.rightMargin,
      usableWidth,
      usableHeight,
      columns,
      rows,
      totalLabels,
      usedWidth,
      usedHeight,
      leftoverHorizontal,
      leftoverVertical,
      utilizationPercent,
      rotated: {
        columns: rotColumns,
        rows: rotRows,
        totalLabels: rotTotal,
        isBetter: rotTotal > totalLabels,
      },
    },
  };
}
