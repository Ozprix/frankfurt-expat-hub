/**
 * toolLandingPages.js
 * Public SEO content for each tool landing page.
 * These pages explain the tool, show example output, answer FAQs,
 * and CTA into signup — so search users get value before registering.
 */

export const toolLandingPages = [
  {
    slug: 'german-tax-calculator-frankfurt',
    toolId: 'tax',
    title: '2026 German Gross-to-Net Salary Calculator | Frankfurt Expat Services',
    heading: '2026 German Salary Calculator for Frankfurt Expats',
    tagline: 'See what a gross salary offer could mean for your monthly budget. Estimate your 2026 take-home pay after wage tax and employee social contributions.',
    metaDescription:
      'Estimate German take-home pay in 2026 for a regular employee with statutory health insurance. Includes wage tax, solidarity surcharge and social contributions.',
    icon: '🧮',
    questions: [
      {
        heading: 'What do I need to calculate my take-home pay?',
        body: 'Start with gross monthly pay from your job offer or payslip, before taxes and contributions. Add your tax class, your health insurer’s full Zusatzbeitrag (add-on rate), and any church tax rate. If you have children, use the child allowance in your payroll details and enter your care insurance information separately.',
      },
      {
        heading: 'What gets deducted from German gross pay?',
        body: 'The estimate separates wage tax (Lohnsteuer), solidarity surcharge and any church tax from your shares of statutory health, long-term care, pension and unemployment insurance. Use the monthly result for budgeting. The annual figure simply multiplies an unchanged monthly payslip estimate by 12.',
      },
      {
        heading: 'Who can use this estimate?',
        body: 'It covers 2026 regular monthly pay above €2,000 for employees aged 18–63 with one job, statutory health insurance and standard social contributions. It does not cover private insurance, Minijobs, Midijobs, bonuses, tax class VI, or tax class IV with a factor. If your offer is for 2027, do not use this as a 2027 payslip forecast.',
      },
    ],
    faqs: [
      {
        question: 'Where do the 2026 figures come from?',
        answer: 'Wage withholding follows the Federal Ministry of Finance’s official 2026 payroll specification. The 2026 monthly contribution ceilings are €5,812.50 for health and care and €8,450 for pension and unemployment. The health insurer add-on defaults to the 2.90% official benchmark; replace it with your fund’s actual rate.',
      },
      {
        question: 'Is the salary estimate the same as my final income tax?',
        answer: 'No. The calculator estimates what payroll withholds from regular wages, not what your tax return will ultimately assess. If you have freelance income, cross-border pay, bonuses or other special circumstances, ask payroll or a qualified tax adviser.',
      },
      {
        question: 'Do I have to share or save my salary?',
        answer: 'No. You need a free account to open the tools, but the salary calculation runs in your browser. The calculator does not save or send what you enter.',
      },
    ],
    ctaHeading: 'Estimate your monthly take-home pay',
    ctaBody: 'Create a free account to use the 2026 calculator and the other relocation tools.',
    relatedDirectory: { label: 'Find a tax advisor', path: '/directory/tax-advisors-frankfurt' },
    relatedBlog: [
      { label: 'German tax class basics for expats', slug: 'german-tax-class-frankfurt-expats' },
      { label: 'Freelancer tax basics in Frankfurt', slug: 'freelancer-tax-basics-frankfurt' },
      { label: 'Tax return deadlines in Germany', slug: 'german-tax-return-deadlines' },
    ],
  },

  {
    slug: 'currency-converter-frankfurt',
    toolId: 'currency',
    title: 'Currency Converter Frankfurt Expats | Frankfurt Expat Services',
    heading: 'Currency Converter for Frankfurt Expats',
	    tagline: 'Convert your home currency to euros at live reference rates with a free account.',
    metaDescription:
      'Free currency converter for Frankfurt expats using live ECB reference rates. Convert GBP, USD, CHF, and other currencies to EUR for salary comparisons, rent budgeting, and cost planning.',
    icon: '💱',
    questions: [
      {
        heading: 'Why use ECB rates rather than bank rates?',
        body: 'The European Central Bank publishes daily reference exchange rates used as an objective benchmark. Bank and card exchange rates include a markup of 0.5–3% above this rate. Knowing the ECB rate gives you a fair baseline to judge the cost of any currency exchange or international transfer.',
      },
      {
        heading: 'How should Frankfurt newcomers think about salary in euros?',
        body: 'When comparing a Frankfurt offer to a home-country salary, factor in: net salary after German taxes (not gross), rent (typically €1,200–2,200/month for a one-bedroom), mandatory health insurance, and the EUR value of any savings targets. Our tax calculator and currency converter together give you a useful starting picture.',
      },
      {
        heading: 'What are the best ways to move money internationally as an expat?',
        body: 'International wire transfers from regular banks typically carry 1–3% currency fees plus fixed fees per transfer. Specialist services like Wise (formerly TransferWise), Revolut, and similar platforms typically offer rates much closer to the ECB rate. The converter helps you see what you should expect to receive before choosing a transfer method.',
      },
      {
        heading: 'Does the EUR/GBP or EUR/USD rate affect Frankfurt expat daily life?',
        body: 'For ongoing day-to-day expenses once settled, currency rates matter less — your euro salary and euro expenses are aligned. Rates matter most for: one-time transfers when you arrive or leave, sending money home, international investments, and any home-country financial obligations (mortgage, pension, loan) still denominated in another currency.',
      },
    ],
    faqs: [
      {
        question: 'How often are the exchange rates updated?',
        answer: 'The converter uses ECB reference rates updated on each working day, typically around 16:00 CET. Weekend and holiday rates reflect the last available working day rate.',
      },
      {
        question: 'Which currencies does the converter support?',
        answer: 'All currencies published in the ECB\'s daily reference rate data — this includes USD, GBP, CHF, JPY, AUD, CAD, SEK, NOK, DKK, PLN, HUF, CZK, RON, and many others. The full list covers all major expat source currencies.',
      },
      {
        question: 'Can I use this converter for tax or accounting purposes?',
        answer: 'ECB rates are widely accepted as reference rates for accounting and reporting. However, for official tax purposes, confirm the specific rate source required by your tax advisor or the German Finanzamt.',
      },
    ],
    ctaHeading: 'Track your relocation budget in euros',
    ctaBody: 'Create a free account to build a full Frankfurt cost-of-living budget with rent, insurance, transport, and savings targets — all in euros.',
    relatedDirectory: { label: 'Find a financial advisor', path: '/directory/banking-financial-advisors-frankfurt' },
    relatedBlog: [
      { label: 'Open a German bank account in Frankfurt', slug: 'open-german-bank-account-frankfurt-expats' },
      { label: 'Frankfurt apartment search: first month', slug: 'frankfurt-apartment-search-first-month' },
    ],
  },

  {
    slug: 'qr-code-generator',
    toolId: 'qr',
    title: 'Free QR Code Generator | Frankfurt Expat Services',
    heading: 'Free QR Code Generator',
	    tagline: 'Generate a QR code for any URL, contact, or text in seconds with a free account.',
    metaDescription:
      'Free browser-based QR code generator for signed-in users. Create QR codes for URLs, contact cards, and text with no watermarks. Useful for Frankfurt expats sharing contact details and links.',
    icon: '📱',
    questions: [
      {
        heading: 'What can you use a QR code for as a Frankfurt expat?',
        body: 'Frankfurt\'s professional culture makes QR codes a practical tool for networking. Common uses include: sharing your professional contact details without handing over a paper card, linking to your LinkedIn profile at events, sharing your rental listing URL with apartment-hunting services, and linking to shared documents during bureaucratic processes.',
      },
      {
        heading: 'Are QR codes used widely in Germany?',
        body: 'Yes. QR codes are used across restaurants (menus), events (tickets), official documents (travel passes), and professional networking contexts. A QR code linking to your contact card is more reliable than exchanging phone numbers in noisy or rushed environments.',
      },
    ],
    faqs: [
      {
        question: 'Is the QR code generator really free with no watermarks?',
        answer: 'Yes. It is free after creating an account, and the generated QR code image contains no watermarks.',
      },
      {
        question: 'What formats can I download the QR code in?',
        answer: 'The generator produces a PNG image suitable for printing, digital sharing, and presentation use.',
      },
      {
        question: 'Are the QR codes generated here permanent?',
        answer: 'Yes, because the data is encoded directly in the QR code pattern itself — there is no hosted redirect link that could expire. The code will work as long as the destination URL remains live.',
      },
    ],
    ctaHeading: 'More free tools for Frankfurt expats',
	    ctaBody: 'Create a free account to try the German salary calculator, currency converter, QR generator, and checklist tools.',
    relatedDirectory: null,
    relatedBlog: [],
  },

  {
    slug: 'password-generator',
    toolId: 'password',
    title: 'Secure Password Generator | Frankfurt Expat Services',
    heading: 'Secure Password Generator',
    tagline: 'Generate strong, random passwords for your German accounts — Elster, bank, health insurance portal, and more.',
    metaDescription:
      'Free secure password generator. Create strong random passwords for German government portals, banking, and insurance accounts. Runs entirely in your browser — no data sent to servers.',
    icon: '🔐',
    questions: [
      {
        heading: 'Why do Frankfurt expats need strong passwords for German accounts?',
        body: 'Setting up in Germany involves registering with multiple official portals: ELSTER (tax), your Krankenkasse (health insurer) online portal, online banking, the Federal Employment Agency (Bundesagentur für Arbeit), and various city services. Using a unique strong password for each — and storing them in a password manager — significantly reduces your risk if any one portal is compromised.',
      },
      {
        heading: 'What makes a password strong for German government portals?',
        body: 'Most German portals accept passwords of 12–20 characters using a mix of uppercase, lowercase, numbers, and symbols. ELSTER in particular has specific character requirements. The generator here lets you configure length and character types to match any portal\'s rules.',
      },
    ],
    faqs: [
      {
        question: 'Is the password generator secure?',
        answer: 'Yes. All password generation happens in your browser using the Web Crypto API. No passwords are transmitted to our servers, logged, or stored anywhere outside your browser session.',
      },
      {
        question: 'Should I use a password manager with these passwords?',
        answer: 'Strongly recommended. A password manager like Bitwarden, 1Password, or Proton Pass stores your passwords securely and fills them in automatically. This is the most practical way to maintain unique strong passwords across the many German accounts expats need to create.',
      },
    ],
	    ctaHeading: 'All expat tools with a free account',
	    ctaBody: 'The salary calculator, currency converter, QR generator, and password generator are free after signup.',
    relatedDirectory: null,
    relatedBlog: [],
  },
];

export const getToolPageBySlug = (slug) =>
  toolLandingPages.find((t) => t.slug === slug) || null;
