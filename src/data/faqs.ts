import type { ToolFAQ } from './tools';

export const HOMEPAGE_FAQS: ToolFAQ[] = [
  {
    question: 'What DPI should I use for professional printing?',
    answer:
      'For crisp brochures, flyers, business cards, books, and photo prints viewed up close, prepare files at 300 DPI at their final physical print size. Large posters or banners viewed from several feet away typically look sharp at 100 to 150 DPI.',
  },
  {
    question: 'How does paper GSM affect my printed project?',
    answer:
      'GSM stands for grams per square metre and measures paper weight density. Everyday office paper is 75–80 GSM, marketing flyers usually range from 130–170 GSM, and business cards or heavy covers are commonly 250–350 GSM.',
  },
  {
    question: 'What is print bleed and how much should I add?',
    answer:
      'Bleed is extra artwork area extending beyond the finished trim edge so cutting tolerances do not leave thin white lines on the border. Most commercial print shops request 3 mm bleed on all sides in metric regions or 0.125 inches (1/8 in) in North America.',
  },
  {
    question: 'How do ISO A-series paper sizes relate to each other?',
    answer:
      'ISO 216 A-series sheets (A0 through A7) share a 1 : √2 aspect ratio. Folding or cutting any A-series sheet in half across its long edge creates the next size down—for example, two A5 sheets equal one A4 sheet, and two A4 sheets equal one A3 sheet.',
  },
  {
    question: 'Are RajPrintBox calculations performed privately in my browser?',
    answer:
      'Yes. All 10 RajPrintBox calculators execute directly in your browser with instant results, requiring no account sign-up, software installation, or file uploads.',
  },
  {
    question: 'Should I confirm critical production specs with my print provider?',
    answer:
      'Yes. While RajPrintBox uses standard print industry formulas, exact press tolerances, paper caliper, ink density, and imposition guidelines can vary by printer and paper supplier. Always verify final specs before a large commercial run.',
  },
];
