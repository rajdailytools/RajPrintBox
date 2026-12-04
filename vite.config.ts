import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface StaticRouteSEO {
  route: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  isTool?: boolean;
  categoryName?: string;
}

const DOMAIN = 'https://rajprintbox.tools';

const STATIC_ROUTES: StaticRouteSEO[] = [
  {
    route: '/tools',
    title: 'All Printing Tools & Calculators | RajPrintBox',
    description:
      'Browse and search all 10 free online printing calculators on RajPrintBox: print cost, paper size, GSM, DPI, pixels to print, bleed, margins, ink coverage, booklet, and label layout.',
    h1: 'All Printing Tools',
    summary: 'Explore all 10 free browser-based printing calculators and prepress utilities on RajPrintBox.',
  },
  {
    route: '/categories',
    title: 'Printing Tool Categories | RajPrintBox',
    description:
      'Explore RajPrintBox printing calculators by category: Print Calculators, Paper & Size, Image & Resolution, Print Design, and Production & Layout.',
    h1: 'Printing Tool Categories',
    summary: 'Filter printing tools across Print Calculators, Paper & Size, Image & Resolution, Print Design, and Production & Layout.',
  },
  {
    route: '/about',
    title: 'About RajPrintBox — Smart Printing Tools & Founder Raj Singh',
    description:
      'Learn about RajPrintBox, our mission to simplify printing calculations worldwide, and founder Raj Singh, creator of the RajToolBox Network.',
    h1: 'About RajPrintBox',
    summary: 'RajPrintBox is an online platform founded by Raj Singh, part of the RajToolBox Network, making printing calculations simple and accessible.',
  },
  {
    route: '/contact',
    title: 'Contact Us | RajPrintBox',
    description:
      'Get in touch with RajPrintBox regarding printing calculators, feature suggestions, bug reports, or general questions.',
    h1: 'Contact RajPrintBox',
    summary: 'Contact RajPrintBox with feedback, tool requests, or general questions.',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | RajPrintBox',
    description:
      'Read the RajPrintBox Privacy Policy covering browser-side calculator processing, cookies, optional analytics, third-party services, and user privacy choices.',
    h1: 'Privacy Policy',
    summary: 'Learn how RajPrintBox handles browser-side calculations, cookies, and privacy.',
  },
  {
    route: '/terms-and-conditions',
    title: 'Terms & Conditions | RajPrintBox',
    description:
      'Review the Terms & Conditions governing acceptable use, tool limitations, intellectual property, and liability on RajPrintBox.',
    h1: 'Terms & Conditions',
    summary: 'Terms and conditions governing use of RajPrintBox online printing tools.',
  },
  {
    route: '/disclaimer',
    title: 'Disclaimer | RajPrintBox',
    description:
      'Important disclaimer explaining that RajPrintBox printing calculators provide informational calculations and estimates that should be verified with your print provider.',
    h1: 'Disclaimer',
    summary: 'Calculations on RajPrintBox are informational estimates; verify critical print specs with your print provider.',
  },
  {
    route: '/tools/print-cost-calculator',
    title: 'Print Cost Calculator — Cost per Copy & Margin | RajPrintBox',
    description:
      'Calculate total print job cost, cost per copy, cost per page, and final selling price with profit margin using the free RajPrintBox Print Cost Calculator.',
    h1: 'Print Cost Calculator',
    summary: 'Calculate total print cost, cost per copy, cost per page, and selling price with optional profit margin.',
    isTool: true,
    categoryName: 'Print Calculators',
  },
  {
    route: '/tools/paper-size-converter',
    title: 'Paper Size Converter — A0 to A7, Letter & Pixels | RajPrintBox',
    description:
      'Convert A0–A7, Letter, Legal, Tabloid, and custom paper dimensions between mm, cm, inches, and pixels at any DPI with RajPrintBox.',
    h1: 'Paper Size Converter',
    summary: 'Convert ISO A0–A7, Letter, Legal, Tabloid, and custom paper sizes across mm, cm, inches, and pixels.',
    isTool: true,
    categoryName: 'Paper & Size',
  },
  {
    route: '/tools/gsm-calculator',
    title: 'GSM Calculator — Paper Weight & Reverse GSM Tool | RajPrintBox',
    description:
      'Calculate paper GSM from weight and area or find sheet and ream weight from GSM. Supports grams, kg, oz, mm, cm, inches, and square metres.',
    h1: 'GSM Calculator',
    summary: 'Calculate paper density in GSM (grams per square metre) or reverse-calculate paper weight from GSM.',
    isTool: true,
    categoryName: 'Paper & Size',
  },
  {
    route: '/tools/dpi-calculator',
    title: 'DPI Calculator — Check Image Print Resolution | RajPrintBox',
    description:
      'Calculate horizontal and vertical DPI from pixel width, height, and print size in inches or cm. Check print sharpness before sending files to press.',
    h1: 'DPI Calculator',
    summary: 'Calculate horizontal and vertical print DPI and review print quality guidance before printing.',
    isTool: true,
    categoryName: 'Image & Resolution',
  },
  {
    route: '/tools/pixels-to-print-size',
    title: 'Pixels to Print Size Converter — px to in, cm & mm | RajPrintBox',
    description:
      'Convert image pixel dimensions into exact physical print sizes in inches, cm, and mm at 72, 96, 150, 200, 300, 600, or custom DPI.',
    h1: 'Pixels to Print Size Converter',
    summary: 'Convert image pixel width and height to physical print dimensions in inches, cm, and mm at any DPI.',
    isTool: true,
    categoryName: 'Image & Resolution',
  },
  {
    route: '/tools/print-bleed-calculator',
    title: 'Print Bleed Calculator — Full Bleed & Trim Size | RajPrintBox',
    description:
      'Calculate full print document width and height with top, bottom, left, and right bleed in mm or inches. Essential prepress tool for designers.',
    h1: 'Print Bleed Calculator',
    summary: 'Calculate full print-ready document dimensions by adding bleed margins to your finished trim size.',
    isTool: true,
    categoryName: 'Print Design',
  },
  {
    route: '/tools/print-margin-calculator',
    title: 'Print Margin Calculator — Printable Area & Content Size | RajPrintBox',
    description:
      'Calculate printable area, content width, and content height from page dimensions and top, bottom, left, and right margins in mm, cm, or inches.',
    h1: 'Print Margin Calculator',
    summary: 'Calculate exact printable area, content width, and content height after subtracting page margins.',
    isTool: true,
    categoryName: 'Print Design',
  },
  {
    route: '/tools/ink-coverage-estimator',
    title: 'Ink Coverage Estimator — Print Ink & Toner Cost | RajPrintBox',
    description:
      'Estimate ink and toner print costs using page count, ink coverage percentage, and 100% coverage page cost. Fast browser-based estimator by RajPrintBox.',
    h1: 'Ink Coverage Estimator',
    summary: 'Estimate ink and toner expenses based on page count, coverage percentage, and full-coverage page cost.',
    isTool: true,
    categoryName: 'Print Calculators',
  },
  {
    route: '/tools/booklet-page-calculator',
    title: 'Booklet Page Calculator — Sheets, Spreads & Imposition | RajPrintBox',
    description:
      'Calculate folded booklet sheets, spreads, next multiple of 4, blank pages required, and saddle-stitch imposition order with RajPrintBox.',
    h1: 'Booklet Page Calculator',
    summary: 'Calculate valid multiple-of-4 booklet pages, sheets needed, spreads, blank pages, and saddle-stitch imposition.',
    isTool: true,
    categoryName: 'Production & Layout',
  },
  {
    route: '/tools/label-sheet-layout-calculator',
    title: 'Label & Sheet Layout Calculator — Max Labels per Sheet | RajPrintBox',
    description:
      'Calculate maximum labels or cards per sheet with margins and horizontal/vertical gaps. View rows, columns, leftover space, and a live layout diagram.',
    h1: 'Label & Sheet Layout Calculator',
    summary: 'Calculate maximum labels per sheet, rows, columns, leftover space, and rotated 90-degree fit.',
    isTool: true,
    categoryName: 'Production & Layout',
  },
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates static route HTML files in dist/ with route-specific SEO metadata,
      // JSON-LD structured data, and crawler-readable fallback content so every URL
      // works on direct refresh and serves accurate metadata to search crawlers.
      {
        name: 'prerender-static-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const baseHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseHtmlPath)) return;

          const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

          for (const item of STATIC_ROUTES) {
            const canonical = `${DOMAIN}${item.route}`;
            const escapedTitle = escapeHtml(item.title);
            const escapedDesc = escapeHtml(item.description);

            const graph: Record<string, unknown>[] = [
              {
                '@type': 'BreadcrumbList',
                itemListElement: item.isTool
                  ? [
                      {'@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/`},
                      {'@type': 'ListItem', position: 2, name: 'All Tools', item: `${DOMAIN}/tools`},
                      {'@type': 'ListItem', position: 3, name: item.h1, item: canonical},
                    ]
                  : [
                      {'@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/`},
                      {'@type': 'ListItem', position: 2, name: item.h1, item: canonical},
                    ],
              },
            ];

            if (item.isTool) {
              graph.push({
                '@type': 'SoftwareApplication',
                name: item.h1,
                url: canonical,
                description: item.description,
                applicationCategory: 'UtilitiesApplication',
                operatingSystem: 'Any (Web Browser)',
                isAccessibleForFree: true,
                offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
              });
            }

            const jsonLd = JSON.stringify({'@context': 'https://schema.org', '@graph': graph});

            let html = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
              .replace(
                /<meta\s+name="description"[\s\S]*?\/>/,
                `<meta name="description" content="${escapedDesc}" />`
              )
              .replace(
                /<link\s+rel="canonical"[\s\S]*?\/>/,
                `<link rel="canonical" href="${canonical}" />`
              )
              .replace(
                /<meta\s+property="og:url"[\s\S]*?\/>/,
                `<meta property="og:url" content="${canonical}" />`
              )
              .replace(
                /<meta\s+property="og:title"[\s\S]*?\/>/,
                `<meta property="og:title" content="${escapedTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"[\s\S]*?\/>/,
                `<meta property="og:description" content="${escapedDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"[\s\S]*?\/>/,
                `<meta name="twitter:title" content="${escapedTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"[\s\S]*?\/>/,
                `<meta name="twitter:description" content="${escapedDesc}" />`
              )
              .replace(
                /<script type="application\/ld\+json" id="jsonld-default">[\s\S]*?<\/script>/,
                `<script type="application/ld+json" id="jsonld-default">${jsonLd}</script>`
              )
              .replace(
                /<noscript>[\s\S]*?<\/noscript>/,
                `<noscript><main style="max-width:860px;margin:2rem auto;padding:1.5rem;font-family:sans-serif;line-height:1.6;"><h1>${escapeHtml(item.h1)}</h1><p>${escapeHtml(item.summary)}</p><p><a href="/">Back to RajPrintBox Home</a> · <a href="/tools">All Printing Tools</a></p></main></noscript>`
              );

            const outDir = path.join(distDir, item.route.replace(/^\//, ''));
            fs.mkdirSync(outDir, {recursive: true});
            fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
