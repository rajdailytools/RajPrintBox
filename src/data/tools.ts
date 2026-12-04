export type CategoryId =
  | 'print-calculators'
  | 'paper-size'
  | 'image-resolution'
  | 'print-design'
  | 'production-layout';

export type ToolIconName =
  | 'calculator'
  | 'file-spreadsheet'
  | 'scale'
  | 'scan-eye'
  | 'maximize-2'
  | 'crop'
  | 'frame'
  | 'droplets'
  | 'book-open'
  | 'layout-grid';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  path: string;
  name: string;
  shortName: string;
  category: CategoryId;
  categoryName: string;
  icon: ToolIconName;
  shortDescription: string;
  intro: string;
  popular: boolean;
  keywords: string[];
  units: string[];
  seoTitle: string;
  seoDescription: string;
  formulaTitle: string;
  formulaLines: string[];
  formulaNote: string;
  exampleTitle: string;
  exampleInputs: string[];
  exampleResult: string;
  howToUse: string[];
  relatedSlugs: string[];
  faqs: ToolFAQ[];
}

export interface CategoryDefinition {
  id: CategoryId;
  name: string;
  shortDescription: string;
  icon: 'calculator' | 'ruler' | 'image' | 'layers' | 'grid';
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'print-calculators',
    name: 'Print Calculators',
    shortDescription: 'Estimate job costs, per-copy pricing, margins, and ink consumption.',
    icon: 'calculator',
  },
  {
    id: 'paper-size',
    name: 'Paper & Size',
    shortDescription: 'Convert ISO and North American paper dimensions and calculate paper GSM.',
    icon: 'ruler',
  },
  {
    id: 'image-resolution',
    name: 'Image & Resolution',
    shortDescription: 'Verify print sharpness with DPI calculations and pixel-to-print conversions.',
    icon: 'image',
  },
  {
    id: 'print-design',
    name: 'Print Design',
    shortDescription: 'Prepare print-ready artwork with accurate bleed allowances and page margins.',
    icon: 'layers',
  },
  {
    id: 'production-layout',
    name: 'Production & Layout',
    shortDescription: 'Plan folded booklet signatures and maximise label layouts per press sheet.',
    icon: 'grid',
  },
];

export const TOOLS: ToolDefinition[] = [
  {
    id: 'print-cost-calculator',
    slug: 'print-cost-calculator',
    path: '/tools/print-cost-calculator',
    name: 'Print Cost Calculator',
    shortName: 'Print Cost',
    category: 'print-calculators',
    categoryName: 'Print Calculators',
    icon: 'calculator',
    shortDescription: 'Calculate total print cost, cost per copy, cost per page, and selling price with profit margin.',
    intro:
      'Estimate the complete production cost of a print job by combining click charges, paper stock, ink or toner, finishing expenses, and your target profit margin.',
    popular: true,
    keywords: ['cost', 'price', 'pricing', 'profit', 'margin', 'quote', 'print shop', 'copy', 'finishing', 'toner'],
    units: ['copies', 'pages', 'USD', 'INR', 'EUR', 'GBP', '%'],
    seoTitle: 'Print Cost Calculator — Cost per Copy & Margin | RajPrintBox',
    seoDescription:
      'Calculate total print job cost, cost per copy, cost per page, and final selling price with profit margin using the free RajPrintBox Print Cost Calculator.',
    formulaTitle: 'Print Cost & Selling Price Formula',
    formulaLines: [
      'Total Pages = Copies × Pages per Copy',
      'Total Print Cost = (Total Pages × (Click Cost + Paper Cost + Ink Cost)) + Finishing Cost',
      'Cost per Copy = Total Print Cost ÷ Copies',
      'Selling Price = Total Print Cost ÷ (1 − Profit Margin ÷ 100)',
    ],
    formulaNote:
      'When profit margin is 0%, the final selling price equals the total production cost. Gross profit margin ensures the entered percentage represents your share of the final selling price.',
    exampleTitle: 'Example: 250 4-Page Flyers with 30% Margin',
    exampleInputs: [
      '250 copies × 4 pages per copy (1,000 total pages)',
      'Base cost: $0.03/page · Paper: $0.02/page · Ink: $0.04/page',
      'Finishing (folding & trimming): $15.00 · Profit Margin: 30%',
    ],
    exampleResult: 'Total Print Cost = $105.00 · Cost per Copy = $0.42 · Final Selling Price = $150.00 ($45.00 profit).',
    howToUse: [
      'Choose your preferred currency symbol for the estimate.',
      'Enter the number of copies and pages per copy in your print run.',
      'Add per-page printing, paper, and ink/toner costs plus any flat finishing cost.',
      'Optionally enter a target profit margin percentage to compute the final selling price.',
      'Select Calculate to review the full itemized breakdown or copy the summary.',
    ],
    relatedSlugs: ['ink-coverage-estimator', 'gsm-calculator', 'booklet-page-calculator'],
    faqs: [
      {
        question: 'What is the difference between profit margin and markup?',
        answer:
          'Profit margin is the percentage of the final selling price that is profit, calculated as Total Cost ÷ (1 − Margin%). A 25% margin on a $75 cost gives a $100 selling price ($25 profit). Markup is added directly onto cost.',
      },
      {
        question: 'Should I enter double-sided printing as 2 pages per copy?',
        answer:
          'Yes. If your click charge and ink costs are billed per printed impression (each side of a sheet), enter the number of printed sides as pages per copy.',
      },
      {
        question: 'What belongs in Additional Finishing Cost?',
        answer:
          'Include flat job expenses such as cutting, scoring, laminating, saddle-stitching, spiral binding, or setup fees.',
      },
    ],
  },
  {
    id: 'paper-size-converter',
    slug: 'paper-size-converter',
    path: '/tools/paper-size-converter',
    name: 'Paper Size Converter',
    shortName: 'Paper Size',
    category: 'paper-size',
    categoryName: 'Paper & Size',
    icon: 'file-spreadsheet',
    shortDescription: 'Convert A0–A7, Letter, Legal, Tabloid, and custom paper sizes across mm, cm, inches, and pixels.',
    intro:
      'Instantly check and convert standard international ISO A-series and North American paper sizes—or enter custom dimensions—across millimetres, centimetres, inches, and print-ready pixels.',
    popular: true,
    keywords: ['A4', 'A3', 'A5', 'A0', 'A1', 'A2', 'A6', 'A7', 'letter', 'legal', 'tabloid', 'ISO 216', 'dimensions', 'mm', 'cm', 'inches', 'pixels'],
    units: ['mm', 'cm', 'in', 'px', 'DPI'],
    seoTitle: 'Paper Size Converter — A0 to A7, Letter & Pixels | RajPrintBox',
    seoDescription:
      'Convert A0–A7, Letter, Legal, Tabloid, and custom paper dimensions between mm, cm, inches, and pixels at any DPI with RajPrintBox.',
    formulaTitle: 'Paper Dimension Conversion Formulas',
    formulaLines: [
      'Centimetres = Millimetres ÷ 10',
      'Inches = Millimetres ÷ 25.4',
      'Pixels = Round(Inches × DPI)',
    ],
    formulaNote:
      'ISO 216 A-series paper sizes use an exact aspect ratio of 1 : √2 (approximately 1 : 1.4142). Cutting any A-series sheet in half parallel to its shorter side produces the next smaller size with the same proportion.',
    exampleTitle: 'Example: Standard A4 Sheet at 300 DPI',
    exampleInputs: ['Paper Size: A4 (Portrait)', 'Resolution: 300 DPI'],
    exampleResult: '210 × 297 mm · 21.00 × 29.70 cm · 8.27 × 11.69 in · 2480 × 3508 px.',
    howToUse: [
      'Select a standard paper size (A0–A7, Letter, Legal, Tabloid) or choose Custom Dimensions.',
      'Toggle Portrait or Landscape orientation if needed.',
      'Set your target DPI (300 DPI is standard for commercial printing) to calculate exact pixel dimensions.',
      'Click Convert Size to view dimensions in mm, cm, inches, and pixels simultaneously.',
    ],
    relatedSlugs: ['pixels-to-print-size', 'dpi-calculator', 'print-bleed-calculator'],
    faqs: [
      {
        question: 'Why does A4 differ from US Letter?',
        answer:
          'A4 follows the international ISO 216 standard (210 × 297 mm), while US Letter follows the North American ANSI standard (8.5 × 11 in, or 215.9 × 279.4 mm). A4 is slightly taller and narrower than Letter.',
      },
      {
        question: 'Why do pixel dimensions change when I change DPI?',
        answer:
          'Physical paper dimensions stay fixed in mm or inches, while DPI defines how many pixels fit inside each inch. Doubling the DPI doubles both pixel width and pixel height.',
      },
      {
        question: 'What DPI should I select for A4 printing?',
        answer:
          'Use 300 DPI for sharp brochures, flyers, photos, and handheld documents. For large posters viewed from a distance (A1 or A0), 150 DPI is commonly sufficient.',
      },
    ],
  },
  {
    id: 'gsm-calculator',
    slug: 'gsm-calculator',
    path: '/tools/gsm-calculator',
    name: 'GSM Calculator',
    shortName: 'GSM Calculator',
    category: 'paper-size',
    categoryName: 'Paper & Size',
    icon: 'scale',
    shortDescription: 'Calculate paper weight in grams per square metre (GSM) or reverse-calculate sheet and stack weight.',
    intro:
      'Measure paper density accurately in GSM (grams per square metre) from a sheet’s weight and dimensions, or reverse-calculate the exact weight of single sheets and paper packs from a known GSM rating.',
    popular: true,
    keywords: ['gsm', 'paper weight', 'grammage', 'grams', 'square metres', 'cardstock', 'thickness', 'ream', 'stock'],
    units: ['g', 'kg', 'oz', 'lb', 'm²', 'cm²', 'mm', 'cm', 'in', 'GSM'],
    seoTitle: 'GSM Calculator — Paper Weight & Reverse GSM Tool | RajPrintBox',
    seoDescription:
      'Calculate paper GSM from weight and area or find sheet and ream weight from GSM. Supports grams, kg, oz, mm, cm, inches, and square metres.',
    formulaTitle: 'GSM & Reverse Weight Formulas',
    formulaLines: [
      'GSM (g/m²) = Weight in Grams ÷ Area in Square Metres',
      'Sheet Area (m²) = (Width in m) × (Height in m)',
      'Reverse Weight (g) = GSM × Area in Square Metres × Number of Sheets',
    ],
    formulaNote:
      'GSM measures paper mass per unit area, not physical thickness (caliper). Coated and uncoated stocks with the same GSM can feel slightly different in stiffness and thickness.',
    exampleTitle: 'Example: Weighing One Standard A4 Office Sheet',
    exampleInputs: ['Sheet Dimensions: 210 × 297 mm (Area = 0.06237 m²)', 'Measured Sheet Weight: 5 grams'],
    exampleResult: 'GSM = 5 ÷ 0.06237 = 80.17 GSM (Standard 80 GSM Office Paper).',
    howToUse: [
      'Choose whether you want to Calculate GSM from Weight or Reverse Calculate Weight from GSM.',
      'Pick whether to enter Sheet Area directly or Sheet Width and Height.',
      'Select your preferred measurement units (grams, kg, oz, mm, cm, or inches).',
      'Click Calculate to get the GSM value, paper category guidance, or total pack weight.',
    ],
    relatedSlugs: ['paper-size-converter', 'print-cost-calculator', 'booklet-page-calculator'],
    faqs: [
      {
        question: 'What GSM is standard printer paper?',
        answer:
          'Everyday office copy paper is usually 75 to 80 GSM. Premium letterheads and presentations typically use 90 to 120 GSM.',
      },
      {
        question: 'What GSM is recommended for flyers and business cards?',
        answer:
          'Flyers and brochures commonly range from 130 to 170 GSM. Business cards, postcards, and heavy covers usually range from 250 to 350 GSM.',
      },
      {
        question: 'Can I weigh a stack of 10 sheets for better accuracy?',
        answer:
          'Yes. Kitchen and postal scales are more accurate with heavier weights. Weigh 10 or 50 identical sheets and enter the sheet count so the calculator divides automatically.',
      },
    ],
  },
  {
    id: 'dpi-calculator',
    slug: 'dpi-calculator',
    path: '/tools/dpi-calculator',
    name: 'DPI Calculator',
    shortName: 'DPI Calculator',
    category: 'image-resolution',
    categoryName: 'Image & Resolution',
    icon: 'scan-eye',
    shortDescription: 'Calculate horizontal and vertical print DPI from pixel dimensions and physical print size.',
    intro:
      'Check whether your digital image has enough resolution for crisp printing. Enter pixel dimensions and target print size in inches or centimetres to get horizontal DPI, vertical DPI, and print quality guidance.',
    popular: true,
    keywords: ['dpi', 'ppi', 'resolution', 'print quality', 'sharpness', 'pixels', 'inches', 'cm', 'photo print'],
    units: ['px', 'in', 'cm', 'DPI'],
    seoTitle: 'DPI Calculator — Check Image Print Resolution | RajPrintBox',
    seoDescription:
      'Calculate horizontal and vertical DPI from pixel width, height, and print size in inches or cm. Check print sharpness before sending files to press.',
    formulaTitle: 'Print DPI Formula',
    formulaLines: [
      'Horizontal DPI = Image Width (px) ÷ Print Width (in)',
      'Vertical DPI = Image Height (px) ÷ Print Height (in)',
      'Centimetres to Inches = Dimension (cm) ÷ 2.54',
    ],
    formulaNote:
      'If horizontal and vertical DPI differ noticeably, the image aspect ratio does not match your chosen print dimensions and will either crop or stretch when printed.',
    exampleTitle: 'Example: 2400 × 3000 px Photo Printed at 8 × 10 Inches',
    exampleInputs: ['Image Size: 2400 × 3000 pixels', 'Print Size: 8 × 10 inches'],
    exampleResult: 'Horizontal DPI = 300 DPI · Vertical DPI = 300 DPI · Commercial / High-Resolution Print Quality.',
    howToUse: [
      'Enter your digital image width and height in pixels.',
      'Select inches or centimetres as your physical print measurement unit.',
      'Enter the intended print width and height.',
      'Click Calculate DPI to check horizontal DPI, vertical DPI, aspect ratio alignment, and print quality guidance.',
    ],
    relatedSlugs: ['pixels-to-print-size', 'paper-size-converter', 'print-bleed-calculator'],
    faqs: [
      {
        question: 'What is the ideal DPI for high-quality printing?',
        answer:
          '300 DPI is the industry benchmark for crisp photos, brochures, books, and business cards held at normal reading distance.',
      },
      {
        question: 'Is 150 DPI acceptable for large posters?',
        answer:
          'Yes. Large posters, roll-up stands, and wall signs viewed from several feet away usually look sharp at 150 DPI, and outdoor banners often print well at 72–100 DPI.',
      },
      {
        question: 'What is the difference between DPI and PPI?',
        answer:
          'PPI (pixels per inch) refers to digital image pixel density, while DPI (dots per inch) refers to physical ink dots placed by a printer. In everyday print preparation, both terms are commonly used interchangeably to specify print resolution.',
      },
    ],
  },
  {
    id: 'pixels-to-print-size',
    slug: 'pixels-to-print-size',
    path: '/tools/pixels-to-print-size',
    name: 'Pixels to Print Size Converter',
    shortName: 'Pixels to Print',
    category: 'image-resolution',
    categoryName: 'Image & Resolution',
    icon: 'maximize-2',
    shortDescription: 'Convert pixel width and height into physical print dimensions in inches, cm, and mm at any DPI.',
    intro:
      'Find out the exact physical print size your image will produce at 72, 96, 150, 200, 300, 600, or any custom DPI, shown simultaneously in inches, centimetres, and millimetres.',
    popular: true,
    keywords: ['pixels', 'px', 'print size', 'inches', 'cm', 'mm', 'dpi', 'resolution', 'photo size', 'convert'],
    units: ['px', 'DPI', 'in', 'cm', 'mm'],
    seoTitle: 'Pixels to Print Size Converter — px to in, cm & mm | RajPrintBox',
    seoDescription:
      'Convert image pixel dimensions into exact physical print sizes in inches, cm, and mm at 72, 96, 150, 200, 300, 600, or custom DPI.',
    formulaTitle: 'Pixels to Physical Print Size Formula',
    formulaLines: [
      'Print Width (in) = Pixel Width ÷ DPI',
      'Print Height (in) = Pixel Height ÷ DPI',
      'Centimetres = Inches × 2.54  |  Millimetres = Inches × 25.4',
    ],
    formulaNote:
      'Higher DPI values pack more pixels into every inch, resulting in a smaller but sharper physical print from the same image file.',
    exampleTitle: 'Example: 3600 × 2400 px Camera Photo at 300 DPI',
    exampleInputs: ['Image Resolution: 3600 × 2400 pixels', 'Target Resolution: 300 DPI'],
    exampleResult: '12.00 × 8.00 in · 30.48 × 20.32 cm · 304.80 × 203.20 mm.',
    howToUse: [
      'Enter the pixel width and pixel height of your image.',
      'Select a standard DPI preset (72, 96, 150, 200, 300, 600) or enter a custom DPI value.',
      'Click Convert to see physical dimensions in inches, centimetres, and millimetres, plus a multi-DPI comparison chart.',
    ],
    relatedSlugs: ['dpi-calculator', 'paper-size-converter', 'print-bleed-calculator'],
    faqs: [
      {
        question: 'How big can I print a 4000 × 3000 pixel photo?',
        answer:
          'At 300 DPI, a 4000 × 3000 px photo prints cleanly at 13.33 × 10 inches (33.87 × 25.40 cm). At 150 DPI for wall viewing, it can scale up to 26.67 × 20 inches.',
      },
      {
        question: 'Which DPI preset is used for screens versus print?',
        answer:
          '72 and 96 DPI are standard screen display references, whereas 150 to 300 DPI is used for physical paper printing and 600 DPI for fine line art or high-detail text.',
      },
    ],
  },
  {
    id: 'print-bleed-calculator',
    slug: 'print-bleed-calculator',
    path: '/tools/print-bleed-calculator',
    name: 'Print Bleed Calculator',
    shortName: 'Print Bleed',
    category: 'print-design',
    categoryName: 'Print Design',
    icon: 'crop',
    shortDescription: 'Calculate full document dimensions including top, bottom, left, and right bleed in mm or inches.',
    intro:
      'Compute exact print-ready canvas dimensions by adding bleed margins to your finished trim size so background colours and photos extend cleanly past the cutting blade without white edges.',
    popular: true,
    keywords: ['bleed', 'trim', 'crop marks', 'prepress', 'document size', 'mm', 'inches', 'safe zone', 'full bleed'],
    units: ['mm', 'in'],
    seoTitle: 'Print Bleed Calculator — Full Bleed & Trim Size | RajPrintBox',
    seoDescription:
      'Calculate full print document width and height with top, bottom, left, and right bleed in mm or inches. Essential prepress tool for designers.',
    formulaTitle: 'Full Document Size with Bleed Formula',
    formulaLines: [
      'Full Width = Final Trim Width + Left Bleed + Right Bleed',
      'Full Height = Final Trim Height + Top Bleed + Bottom Bleed',
    ],
    formulaNote:
      'Standard commercial bleed is 3 mm on every edge in metric regions and 0.125 in (1/8 inch) in North America. Keep essential text and logos inside a safe margin at least 3–5 mm inward from the trim edge.',
    exampleTitle: 'Example: A4 Flyer with 3 mm Bleed on All Sides',
    exampleInputs: ['Final Trim Size: 210 × 297 mm', 'Bleed: 3 mm on top, bottom, left, and right'],
    exampleResult: 'Full Document Size = 216 × 303 mm (8.50 × 11.93 in).',
    howToUse: [
      'Enter your finished (trimmed) document width and height and choose mm or inches.',
      'Choose Uniform Bleed (same on all four edges) or Custom Bleed per side.',
      'Set your bleed value and bleed unit (for example, 3 mm or 0.125 in).',
      'Click Calculate Bleed to get the exact canvas size to configure in your design software.',
    ],
    relatedSlugs: ['print-margin-calculator', 'paper-size-converter', 'dpi-calculator'],
    faqs: [
      {
        question: 'Why do print shops require bleed?',
        answer:
          'Mechanical guillotines and trimmers have slight cutting tolerances (often ±0.5 to 1 mm). Extending artwork past the trim edge prevents unwanted thin white slivers along the border after cutting.',
      },
      {
        question: 'What is the difference between bleed and margin?',
        answer:
          'Bleed extends outside the final trim line and gets cut off. Margins sit inside the trim line to protect important text and logos from being trimmed too closely.',
      },
    ],
  },
  {
    id: 'print-margin-calculator',
    slug: 'print-margin-calculator',
    path: '/tools/print-margin-calculator',
    name: 'Print Margin Calculator',
    shortName: 'Print Margin',
    category: 'print-design',
    categoryName: 'Print Design',
    icon: 'frame',
    shortDescription: 'Calculate exact printable content width, height, and usable area after subtracting page margins.',
    intro:
      'Determine the exact live content area of any page size by subtracting top, bottom, left, and right margins, complete with automatic overflow validation and a live proportional page diagram.',
    popular: false,
    keywords: ['margin', 'printable area', 'safe area', 'content width', 'page layout', 'gutter', 'mm', 'cm', 'inches'],
    units: ['mm', 'cm', 'in'],
    seoTitle: 'Print Margin Calculator — Printable Area & Content Size | RajPrintBox',
    seoDescription:
      'Calculate printable area, content width, and content height from page dimensions and top, bottom, left, and right margins in mm, cm, or inches.',
    formulaTitle: 'Printable Content Area Formula',
    formulaLines: [
      'Content Width = Page Width − Left Margin − Right Margin',
      'Content Height = Page Height − Top Margin − Bottom Margin',
      'Printable Area = Content Width × Content Height',
    ],
    formulaNote:
      'Combined left and right margins must remain strictly less than the page width, and combined top and bottom margins must remain strictly less than the page height.',
    exampleTitle: 'Example: A4 Page with 20 mm Top/Bottom & 15 mm Side Margins',
    exampleInputs: ['Page Size: 210 × 297 mm', 'Top & Bottom: 20 mm · Left & Right: 15 mm'],
    exampleResult: 'Content Width = 180 mm · Content Height = 257 mm · Printable Area = 46,260 mm² (74.17% of page).',
    howToUse: [
      'Select your measurement unit (mm, cm, or inches) or click a quick preset like A4 or US Letter.',
      'Enter the overall page width and height.',
      'Enter the top, bottom, left, and right margin values.',
      'Click Calculate Margins to see exact content dimensions, usable area percentage, and a live layout visual.',
    ],
    relatedSlugs: ['print-bleed-calculator', 'paper-size-converter', 'label-sheet-layout-calculator'],
    faqs: [
      {
        question: 'What is a safe minimum margin for desktop printers?',
        answer:
          'Most standard office inkjet and laser printers have a non-printable mechanical border of about 5 mm (0.2 in). For comfortable reading, 12.7 mm (0.5 in) to 25.4 mm (1 in) margins are common.',
      },
      {
        question: 'Should bound books use a larger inside margin?',
        answer:
          'Yes. When binding booklets or books, adding extra inside (gutter) margin prevents text near the spine from disappearing into the fold.',
      },
    ],
  },
  {
    id: 'ink-coverage-estimator',
    slug: 'ink-coverage-estimator',
    path: '/tools/ink-coverage-estimator',
    name: 'Ink Coverage Estimator',
    shortName: 'Ink Coverage',
    category: 'print-calculators',
    categoryName: 'Print Calculators',
    icon: 'droplets',
    shortDescription: 'Estimate total ink or toner cost from page count, coverage percentage, and full-coverage page cost.',
    intro:
      'Project approximate ink or toner expenses across multi-page print runs based on average page coverage—from light 5% text documents to heavy photo spreads.',
    popular: false,
    keywords: ['ink', 'toner', 'coverage', 'percentage', 'cartridge', 'yield', 'print cost', 'estimate', 'pages'],
    units: ['pages', '%', 'USD', 'INR', 'EUR', 'GBP'],
    seoTitle: 'Ink Coverage Estimator — Print Ink & Toner Cost | RajPrintBox',
    seoDescription:
      'Estimate ink and toner print costs using page count, ink coverage percentage, and 100% coverage page cost. Fast browser-based estimator by RajPrintBox.',
    formulaTitle: 'Ink Coverage Cost Formula',
    formulaLines: [
      'Estimated Ink Cost = Page Count × Full Coverage Ink Cost × (Coverage % ÷ 100)',
      'Cost per Page = Full Coverage Ink Cost × (Coverage % ÷ 100)',
      'Equivalent 100% Pages = Page Count × (Coverage % ÷ 100)',
    ],
    formulaNote:
      'Important: This calculation provides a planning estimate, not an exact printer hardware measurement. Real ink consumption varies with paper stock absorption, CMYK colour density, printer driver settings, and cleaning cycles.',
    exampleTitle: 'Example: 500 Pages at 20% Coverage',
    exampleInputs: ['Page Count: 500 pages', 'Coverage: 20%', 'Full (100%) Coverage Ink Cost: $0.40 per page'],
    exampleResult: 'Estimated Ink Cost = $40.00 total ($0.08 per page · 100 equivalent full-coverage pages).',
    howToUse: [
      'Choose your currency and enter the total number of printed pages.',
      'Select a typical coverage preset (5% text, 15% report, 30% graphics, 50% flyer, 80% photo) or enter a custom percentage.',
      'Enter the ink or toner cost for a single page at 100% full coverage.',
      'Click Estimate Ink Cost to review total estimated cost and cost per page.',
    ],
    relatedSlugs: ['print-cost-calculator', 'dpi-calculator', 'booklet-page-calculator'],
    faqs: [
      {
        question: 'What does 5% ink coverage look like?',
        answer:
          '5% coverage is the ISO/IEC testing standard manufacturers use to rate cartridge page yields. It represents a typical double-spaced business letter with plain black text and no graphics.',
      },
      {
        question: 'Why is this tool labelled an estimator?',
        answer:
          'Actual ink or toner usage depends on colour saturation, rich black mixing, printer head maintenance, and paper absorbency. Use this number for budgeting and quoting estimates.',
      },
    ],
  },
  {
    id: 'booklet-page-calculator',
    slug: 'booklet-page-calculator',
    path: '/tools/booklet-page-calculator',
    name: 'Booklet Page Calculator',
    shortName: 'Booklet Pages',
    category: 'production-layout',
    categoryName: 'Production & Layout',
    icon: 'book-open',
    shortDescription: 'Find required physical sheets, spreads, next multiple of 4, blank pages, and imposition order.',
    intro:
      'Plan saddle-stitched or folded booklets without guesswork. Enter your content page count to automatically calculate the next valid multiple of 4, sheets needed, spreads, blank pages, and sheet-by-sheet imposition.',
    popular: false,
    keywords: ['booklet', 'imposition', 'saddle stitch', 'signatures', 'multiple of 4', 'sheets', 'spreads', 'zine', 'brochure'],
    units: ['pages', 'sheets', 'spreads'],
    seoTitle: 'Booklet Page Calculator — Sheets, Spreads & Imposition | RajPrintBox',
    seoDescription:
      'Calculate folded booklet sheets, spreads, next multiple of 4, blank pages required, and saddle-stitch imposition order with RajPrintBox.',
    formulaTitle: 'Saddle-Stitch Booklet Formula',
    formulaLines: [
      'Total Booklet Pages = Ceil(Content Pages ÷ 4) × 4',
      'Blank Pages Required = Total Booklet Pages − Content Pages',
      'Physical Folded Sheets = Total Booklet Pages ÷ 4',
      'Total 2-Page Spreads = Total Booklet Pages ÷ 2',
    ],
    formulaNote:
      'Every single sheet of paper folded in half and printed double-sided creates exactly 4 booklet pages (2 on the front, 2 on the back). Therefore, folded booklets must always be a multiple of 4 pages.',
    exampleTitle: 'Example: 18-Page Event Programme',
    exampleInputs: ['Total Content Pages: 18'],
    exampleResult: 'Valid Booklet Size = 20 pages · 5 physical sheets · 10 spreads · 2 blank pages required.',
    howToUse: [
      'Enter the total number of designed content pages (must be a positive whole number).',
      'Click Calculate Booklet to compute the next valid multiple of 4.',
      'Review the number of sheets, spreads, blank pages needed, and the sheet-by-sheet saddle-stitch imposition chart.',
    ],
    relatedSlugs: ['print-margin-calculator', 'print-bleed-calculator', 'print-cost-calculator'],
    faqs: [
      {
        question: 'Why must a saddle-stitched booklet be a multiple of 4 pages?',
        answer:
          'When you fold one flat sheet in half, it forms four printable faces (front-left, front-right, back-left, back-right). Adding or removing one sheet always changes the booklet count by 4 pages.',
      },
      {
        question: 'Where should blank pages be placed in a booklet?',
        answer:
          'Designers usually place extra blank pages on the inside front cover (page 2), the inside back cover (second-to-last page), or as a dedicated notes page at the end.',
      },
    ],
  },
  {
    id: 'label-sheet-layout-calculator',
    slug: 'label-sheet-layout-calculator',
    path: '/tools/label-sheet-layout-calculator',
    name: 'Label & Sheet Layout Calculator',
    shortName: 'Label Layout',
    category: 'production-layout',
    categoryName: 'Production & Layout',
    icon: 'layout-grid',
    shortDescription: 'Calculate maximum labels per sheet, rows, columns, leftover space, and rotated fit on any sheet.',
    intro:
      'Maximise press sheet yield for stickers, address labels, business cards, and die-cut packaging. Compute exact rows, columns, leftover margins, sheet utilisation, and check whether rotating labels 90° fits more per sheet.',
    popular: false,
    keywords: ['label', 'sticker', 'sheet layout', 'n-up', 'imposition', 'rows', 'columns', 'business cards', 'gap', 'yield'],
    units: ['mm', 'cm', 'in', 'labels'],
    seoTitle: 'Label & Sheet Layout Calculator — Max Labels per Sheet | RajPrintBox',
    seoDescription:
      'Calculate maximum labels or cards per sheet with margins and horizontal/vertical gaps. View rows, columns, leftover space, and a live layout diagram.',
    formulaTitle: 'Sheet Imposition / N-Up Layout Formula',
    formulaLines: [
      'Usable Width = Sheet Width − Left Margin − Right Margin',
      'Usable Height = Sheet Height − Top Margin − Bottom Margin',
      'Columns = Floor((Usable Width + Horizontal Gap) ÷ (Label Width + Horizontal Gap))',
      'Rows = Floor((Usable Height + Vertical Gap) ÷ (Label Height + Vertical Gap))',
      'Max Labels per Sheet = Columns × Rows',
    ],
    formulaNote:
      'Adding one gap width to the usable span accounts for the fact that N labels require only (N − 1) gaps between them, yielding the exact mathematical maximum fit.',
    exampleTitle: 'Example: 85 × 55 mm Business Cards on A4 Sheet',
    exampleInputs: [
      'Sheet: 210 × 297 mm (A4)',
      'Label: 85 × 55 mm · Horizontal & Vertical Gap: 4 mm · Margins: 10 mm',
    ],
    exampleResult: '2 columns × 4 rows = 8 labels per sheet (Rotated 90° fits 3 × 3 = 9 labels per sheet).',
    howToUse: [
      'Select your unit (mm, cm, or inches) and enter sheet width and height (or pick an A4 / Letter / SRA3 preset).',
      'Enter each label’s width and height.',
      'Specify horizontal and vertical spacing gaps plus top/bottom and left/right sheet margins.',
      'Click Calculate Layout to see rows, columns, leftover space, rotated 90° comparison, and a scaled visual grid.',
    ],
    relatedSlugs: ['print-margin-calculator', 'print-bleed-calculator', 'paper-size-converter'],
    faqs: [
      {
        question: 'Why does rotating labels 90 degrees sometimes fit more per sheet?',
        answer:
          'When label proportions align better with the sheet’s alternate axis, leftover edge strips shrink and allow an extra row or column—significantly reducing paper waste on large runs.',
      },
      {
        question: 'Should I include bleed inside my label dimensions or gap?',
        answer:
          'If your labels have full bleed, either keep the trim size as label width/height and set the gap to at least twice the bleed (for example, 6 mm gap for 3 mm bleed) so neighbouring bleeds do not overlap.',
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategoryById(id: CategoryId): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function searchTools(query: string, category: CategoryId | 'all' = 'all'): ToolDefinition[] {
  const normalized = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    const matchesCategory = category === 'all' || tool.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    const haystack = [
      tool.name,
      tool.shortName,
      tool.categoryName,
      tool.shortDescription,
      ...tool.keywords,
      ...tool.units,
    ]
      .join(' ')
      .toLowerCase();
    return normalized.split(/\s+/).every((term) => haystack.includes(term));
  });
}
