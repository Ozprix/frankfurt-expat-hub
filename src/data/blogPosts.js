import { q1HousingGuides } from './q1HousingGuides.js';

export const blogPosts = [
  ...q1HousingGuides,
  {
    slug: 'household-contents-insurance-hausrat-germany-expats',
    title: 'Home contents insurance in Germany (Hausrat): renter’s guide',
    description:
      'Renting in Germany? Learn what Hausratversicherung covers, which losses need extra cover, how to estimate your belongings and compare policy costs.',
    category: 'Insurance',
    date: '2026-11-04',
    updatedAt: '2026-12-30',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1759109220887-6768eda42293?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Living room with sofas, a wood stove and warm lighting',
    sections: [
      {
        heading: 'What is Hausratversicherung and what does it cover?',
        body: 'Hausratversicherung protects the movable belongings in your home, such as furniture, clothes and electronics, against the risks named in your policy. Standard cover typically includes fire, damage from escaping tap water (for example a burst pipe), burglary, robbery, storm and hail. It is not building insurance: the building itself is generally the owner’s responsibility.',
      },
      {
        heading: 'What household insurance does not cover',
        body: 'Hausrat is not the same as Haftpflicht (personal liability), which covers eligible claims when you cause damage to someone else. If your laptop is simply lost or stolen without a burglary or other covered event, do not assume Hausrat will pay. Flooding, heavy rain and sewer backflow commonly require additional natural-hazards cover (Elementarschäden); check the exact policy terms.',
      },
      {
        heading: 'Estimate the replacement value, not just the rent',
        body: 'Walk through each room and estimate the cost of replacing your belongings with equivalent new items. Insurers often use €650 per square metre as a starting point, not a legal minimum: 60 m² × €650 = €39,000 of insured value, not an annual premium. If belongings are worth considerably more than the insured sum, § 75 VVG allows proportional reductions. Ask whether your tariff waives this reduction (Unterversicherungsverzicht) and what conditions apply.',
      },
      {
        heading: 'Compare quotes using the same assumptions',
        body: 'Enter the same postal code, living area, replacement value, excess (Selbstbeteiligung) and desired extras in each quote. The premium depends on those details and the building, so one price does not apply to all Frankfurt flats. Check limits for jewellery, cash, bicycles and belongings away from home, what counts as a locked cellar, and whether simple bicycle theft outside the home requires extra cover. Also read the cancellation and subletting terms.',
      },
      {
        heading: 'Is it compulsory for tenants?',
        body: 'No general legal requirement makes household contents insurance compulsory. Consider the value of the belongings you would have to replace after a covered loss. In a furnished flat or shared apartment, clarify in writing which belongings your landlord’s policy covers, who is insured under your own policy and whether all residents are included. When you move, notify your insurer and confirm when cover at the new address starts.',
      },
      {
        heading: 'If something happens',
        body: 'Make sure you are safe, limit further damage if possible and notify your insurer promptly; report a burglary to the police. Keep photographs, receipts and an inventory of damaged or missing belongings. Ask the insurer what it needs before disposing of damaged items, unless immediate disposal is needed for safety.',
      },
    ],
    links: [
      { label: 'Consumer advice on Hausrat insurance (German)', href: 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/hausratversicherung-auf-den-wert-der-einrichtung-kommts-an-13889' },
      { label: 'Insurance Contract Act: underinsurance (§ 75 VVG)', href: 'https://www.gesetze-im-internet.de/vvg_2008/__75.html' },
      { label: 'Insurance Contract Act: reducing damage (§ 82 VVG)', href: 'https://www.gesetze-im-internet.de/vvg_2008/__82.html' },
      { label: 'Free Frankfurt First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Haftpflicht insurance explained', href: '/blog/haftpflicht-insurance-germany' },
      { label: 'Legal expenses insurance (Rechtsschutz)', href: '/blog/legal-expenses-insurance-rechtsschutz-germany-expats' },
      { label: 'Moving to Frankfurt checklist', href: '/blog/moving-to-frankfurt-checklist-first-month' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'legal-expenses-insurance-rechtsschutz-germany-expats',
    title: 'Legal expenses insurance (Rechtsschutz) in Germany: modules, waiting periods and what is not covered',
    description:
      'What legal expenses insurance pays for, the four main modules, the typical three-month waiting period, what it does not cover, and when it is worth it.',
    category: 'Insurance',
    date: '2026-11-04',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1774898988393-5c752e4d55e9?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Statue of justice with a gavel and an open book',
    sections: [
      {
        heading: 'What it pays for',
        body: 'Legal expenses insurance (Rechtsschutzversicherung) pays your lawyer, court and expert costs in a covered dispute. It does not pay damages, fines or penalties. For a traffic fine, for example, it covers your defence, not the fine itself. It is not compulsory, so the question is whether the disputes you are likely to face justify the premium.',
      },
      {
        heading: 'The four main modules',
        body: 'Contracts are built from modules: Privat, Beruf (work), Wohnen (housing) and Verkehr (traffic). The private module alone does not cover disputes about your job, your rental or traffic. These are separate modules. Match them to your life: employees usually need the job module, tenants the housing module, and drivers the traffic module.',
      },
      {
        heading: 'Waiting periods',
        body: 'For most areas there is a waiting period, usually three months and in some tariffs six. The cause of the dispute must arise after the contract starts and after the waiting period. In many tariffs there is no waiting period for traffic damage claims and for defence in criminal or administrative-offence cases. Check each module. You cannot insure a dispute that has already started.',
      },
      {
        heading: 'What it does not cover',
        body: 'Standard terms exclude many areas, including disputes about building a house, capital investments, defending against damage claims and disputes with your own insurer. Divorce and inheritance disputes are generally limited to a first consultation. Ask whether disputes with immigration authorities are covered, because that is a question many newcomers have.',
      },
      {
        heading: 'Cost and excess',
        body: 'Premiums depend on the modules you choose, your age, your family situation and the excess, so compare offers that use the same modules and the same excess. A higher excess lowers the premium but means you pay more yourself in a dispute. Also check how the policy handles a refusal of cover: a Stichentscheid clause lets a lawyer assess whether your case has a chance, and one consumer guide recommends it over an arbitration-style expert opinion (Schiedsgutachten).',
      },
      {
        heading: 'Alternatives',
        body: 'Without insurance you can pay a lawyer yourself, and a first consultation for consumers is capped at about €226 without an agreement. If your income is low, state-funded advice (Beratungshilfe) or legal aid (Prozesskostenhilfe) may be available. Under the industry\'s model terms (ARB 2021), both you and the insurer can cancel early if two insured cases occur within twelve months, so read the termination clause in your own contract.',
      },
    ],
    links: [
      { label: 'Rental deposit (Mietkaution) explained', href: '/blog/rental-deposit-mietkaution-germany-expats' },
      { label: 'German work contract checklist', href: '/blog/work-contract-checklist-germany' },
      { label: 'Household contents insurance', href: '/blog/household-contents-insurance-hausrat-germany-expats' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'dental-cover-germany-zahnersatz-subsidy-2027',
    title: 'Dental cover in Germany: what public insurance pays for crowns and dentures, and the 2027 cut',
    description:
      'How the public subsidy for dentures, crowns and bridges works, how the bonus booklet raises it, what changes on 1 January 2027, and when supplementary dental insurance helps.',
    category: 'Insurance',
    date: '2026-11-04',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Dentist using a mirror and a probe on a patient\'s teeth',
    sections: [
      {
        heading: 'What public insurance covers',
        body: 'Public health insurance covers check-ups and basic dental care. For crowns, bridges and dentures (Zahnersatz) it does not pay the actual bill. It pays a fixed subsidy (Festzuschuss) towards the standard treatment (Regelversorgung). If you choose a higher-quality solution, you pay the difference yourself.',
      },
      {
        heading: 'The subsidy in 2026',
        body: 'In 2026 the subsidy is 60% of the standard treatment cost. It rises to 70% if your bonus booklet (Bonusheft) shows regular check-ups for five years and to 75% after ten years. In hardship cases the subsidy covers the whole standard treatment. The booklet needs a gap-free record of dental check-ups for the relevant years.',
      },
      {
        heading: 'What changes on 1 January 2027',
        body: 'From 1 January 2027 the subsidy falls. Without a bonus booklet it becomes 50% instead of 60%. With five years\' stamps it becomes 60% instead of 70%, and with ten years\' stamps 65% instead of 75%. The hardship rules remain. According to Finanztip, a treatment plan approved before the change keeps the old subsidy even if the work is done in 2027, so ask your insurer if you are planning treatment.',
      },
      {
        heading: 'Keep your bonus booklet up to date',
        body: 'Regular dental check-ups raise your subsidy, so make and record your appointments. If you recently moved to Germany, ask your insurer whether check-ups abroad count towards the booklet.',
      },
      {
        heading: 'Supplementary dental insurance',
        body: 'A supplementary policy (Zahnzusatzversicherung) is a private add-on that pays part of the cost above the public subsidy. Compare the share it reimburses, the annual limits, waiting periods in the early years, and whether it excludes treatment that is already planned. It makes most sense for people who want more than the standard treatment, and you usually need it before problems start.',
      },
      {
        heading: 'Ways to save',
        body: 'Ask your dentist to explain the standard option and the alternatives in the treatment plan (Heil- und Kostenplan) and compare quotes. A university dental clinic can also be cheaper, though sessions often take longer.',
      },
    ],
    links: [
      { label: 'Public vs private health insurance in Germany', href: '/blog/public-vs-private-health-insurance-germany' },
      { label: 'How to use your health insurance card', href: '/blog/how-to-use-health-insurance-card-germany' },
      { label: 'Ask the healthcare forum', href: '/forum/healthcare' },
    ],
  },
  {
    slug: 'pension-gap-germany-how-much-will-you-need',
    title: 'The pension gap in Germany: how to estimate what you will be missing',
    description:
      'What the German pension level really means, why expats often face a bigger gap, and four steps to estimate what you will need in retirement.',
    category: 'Insurance',
    date: '2026-11-04',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1640609432611-f4e2ae26898c?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Hourglass with blue sand standing in the sand',
    sections: [
      {
        heading: 'What the pension gap is',
        body: 'The pension gap (Rentenlücke) is the difference between the income you want in retirement and what the state pension and your other sources will provide. It is a planning figure, not a fixed number, and it is different for everyone.',
      },
      {
        heading: 'What the 48% pension level means',
        body: 'You will often read that the pension level (Rentenniveau) is 48%. The Deutsche Rentenversicherung explains that this is a model figure: it compares the pension of someone who worked 45 years at average earnings with the average income, after social contributions and before tax. It does not mean you will receive 48% of your own last salary. The 2025 pension package guarantees the 48% floor until 2031 and requires the federal government to report in 2029 on how to strengthen the pension system beyond 2031, so plan with some uncertainty for the later years.',
      },
      {
        heading: 'Why expats often face a bigger gap',
        body: 'The standard pension assumes 45 years of contributions. If you spend only part of your working life in Germany, your German pension will be lower. Contributions are also only paid up to an income ceiling, which is €101,400 a year in 2026, so higher earners replace a smaller share of their salary. A minimum of five years of contributions is needed for a pension, which is why a refund can be an option if you leave early.',
      },
      {
        heading: 'Four steps to estimate your gap',
        body: 'First, get your pension statement (Renteninformation) from the Deutsche Rentenversicherung to see your expected state pension. Second, decide how much monthly income you want in retirement. Third, add other sources, such as a company pension, pensions from other countries and savings. Fourth, subtract: the difference is your gap. Repeat the exercise if your plans change.',
      },
      {
        heading: 'Ways to close it',
        body: 'The usual building blocks are a company pension, the new Altersvorsorgedepot or an existing Riester or Rürup contract, your own savings, and private pension insurance. How long you plan to stay in Germany decides which of them make sense. This article is general information, not personal advice, and a short conversation with an advisor can help you compare options.',
      },
    ],
    links: [
      { label: 'Is the German state pension enough?', href: '/blog/german-state-pension-enough-private-rente' },
      { label: 'Company pension (Betriebsrente)', href: '/blog/company-pension-betriebsrente-germany-expats' },
      { label: 'Altersvorsorgedepot from 2027', href: '/blog/altersvorsorgedepot-2027-private-pension-reform-germany' },
      { label: 'Getting pension contributions back when you leave', href: '/blog/german-pension-refund-leaving-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'term-life-insurance-risikolebensversicherung-germany-expats',
    title: 'Life insurance in Germany for expats: term life cover, costs and how to get a quote',
    description:
      'How life insurance works in Germany: term life (Risikolebensversicherung) vs savings policies, who needs it, how much cover to buy, what drives the price, and how to compare quotes and buy as an expat.',
    category: 'Insurance',
    date: '2026-11-04',
    updatedAt: '2026-11-24',
    readingTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1770191351727-e9954b63d910?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Red umbrella held up against a rainy city view',
    sections: [
      {
        heading: 'Types of life insurance in Germany',
        body: 'German insurers sell three main kinds of life insurance. Term life insurance (Risikolebensversicherung) is pure protection: it pays only if you die during the term. Endowment life insurance (Kapitallebensversicherung) and unit-linked policies (fondsgebundene Lebensversicherung) combine protection with saving or investing, so premiums are much higher and costs eat into returns. Consumer advocates such as the Verbraucherzentralen generally recommend keeping the two apart: buy cheap term cover for protection and save or invest separately. The rest of this guide is about term life insurance.',
      },
      {
        heading: 'What it pays',
        body: 'Term life insurance (Risikolebensversicherung) pays the full sum insured in one payment to your named beneficiaries if you die during the term. It has no savings component, which is why it is usually cheap compared with other life insurance. The money is not tied to a purpose, so your family decides how to use it.',
      },
      {
        heading: 'Who needs it',
        body: 'It makes sense when someone depends on your income, such as a partner or children, or when you have a loan or mortgage that your family would otherwise have to repay. If nobody depends on your income, you may not need it.',
      },
      {
        heading: 'Choosing the sum',
        body: 'The sum is set according to your income and wealth situation, and you should include outstanding loans. One way to think about it is how many years of your income your family would need to cover living costs, education and debts, minus the assets they would already have. Ask for a calculation in writing instead of a rough guess.',
      },
      {
        heading: 'Constant or falling sum',
        body: 'A constant sum suits family protection because the need stays about the same. A falling sum suits protection for a loan, because the remaining debt shrinks and the insurance shrinks with it.',
      },
      {
        heading: 'How long it should run',
        body: 'If the policy secures a loan, choose a term until the loan is repaid. If it protects children, choose at least until they are adults, ideally until your youngest child can support themselves.',
      },
      {
        heading: 'Costs and health questions',
        body: 'The premium depends on the sum, the term and the purpose, and typically also on your age, health and whether you smoke. You answer health questions when you apply, and you must answer them truthfully, because wrong answers can put a later payout at risk.',
      },
      {
        heading: 'What it costs',
        body: 'Term life is the cheapest kind of life insurance. For a young, healthy non-smoker, a six-figure sum over 20 years can cost only a few hundred euros a year, and sometimes less. Smokers often pay roughly double, and premiums rise steeply with age at entry, a long term or a high sum. Insurers usually count you as a non-smoker only if you have not smoked for at least a year, so check their definition. Prices for the same cover vary a lot between insurers, which is why comparing several quotes matters more than for most other insurance.',
      },
      {
        heading: 'How to get a quote and buy',
        body: 'Decide the sum, the term and whether the sum should stay constant or fall before you ask for quotes, so you compare like with like. You can get quotes from comparison portals, directly from insurers or through an independent broker (Versicherungsmakler), who compares many insurers and is paid by commission. Prepare your date of birth, job, smoking status, height and weight, and your medical history for the last few years. Read the health questions yourself before signing, even if a broker fills in the form. After you sign you can withdraw from a life insurance contract within 30 days without giving a reason.',
      },
      {
        heading: 'Can expats buy life insurance in Germany?',
        body: 'Yes. Most German insurers require you to live in Germany and be registered at a German address (Anmeldung). Some ask about your residence permit or how long you plan to stay. Contracts and health questionnaires are usually only in German, so work with an English-speaking broker or get a translation of the key terms before signing. If you already have a policy from your home country, check whether it stays valid while you live in Germany and how a payout would be taxed.',
      },
      {
        heading: 'Tax on the payout',
        body: 'The payout is free of income tax, but it can be subject to German inheritance tax. Spouses and registered partners have a large allowance (€500,000), children €400,000, but unmarried partners only €20,000. Unmarried couples often avoid the problem with cross-insurance (Überkreuzversicherung): each partner takes out the policy on the other\'s life and pays the premiums, so the payout goes to the policyholder and is not inherited.',
      },
      {
        heading: 'Better than loan protection',
        body: 'Consumer advocates warn that payment protection insurance (Restschuldversicherung) is expensive and pays out little. A separate term life policy is usually the better way to secure a loan. For many working people, disability insurance covers the more likely risk, so consider it first.',
      },
      {
        heading: 'Expat points',
        body: 'Ask what happens to your cover if you move abroad, and make sure your beneficiaries are named correctly and that you understand the contract language. Get key terms confirmed in writing in English.',
      },
      {
        heading: 'Is life insurance mandatory in Germany?',
        body: 'No. Life insurance is voluntary in Germany. Some banks ask for it, or for loan protection insurance, when you take out a mortgage, but you can usually offer your own term life policy instead of the bank\'s product.',
      },
    ],
    links: [
      { label: 'Public vs private health insurance', href: '/blog/public-vs-private-health-insurance-germany' },
      { label: 'Disability insurance (Berufsunfähigkeit)', href: '/blog/berufsunfaehigkeitsversicherung-disability-insurance-expats' },
      { label: 'Haftpflicht insurance explained', href: '/blog/haftpflicht-insurance-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'altersvorsorgedepot-2027-private-pension-reform-germany',
    title: 'Altersvorsorgedepot 2027: Germany’s pension reform explained',
    description:
      'Germany’s enacted 2027 private pension reform: eligibility, government allowances, investment risk, payout rules and what existing Riester savers need to check.',
    category: 'Insurance',
    date: '2026-10-29',
    updatedAt: '2026-12-30',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Plant growing out of a glass of coins',
    sections: [
      {
        heading: 'What is changing from 2027?',
        body: 'The Altersvorsorgereformgesetz was published on 29 May 2026 (BGBl. 2026 I No. 156). The main changes to subsidised private retirement savings take effect on 1 January 2027, with further statutory changes in 2028. The Altersvorsorgedepot is a certified retirement contract, not an ordinary unrestricted brokerage account. Check actual provider availability and certification; the law does not mean every standard or public product must be available on day one.',
      },
      {
        heading: 'Products, guarantees and investment risk',
        body: 'The new system allows investment-based depots without a minimum capital guarantee, alongside products with guarantees of 80% or 100% of contributions and allowances at the start of payouts. The standard depot is a simplified investment product with default settings. A depot can lose value; the state allowance does not guarantee a positive return. Ask for the provider’s product information, including investment choices, effective costs, risks and fees.',
      },
      {
        heading: 'How the new subsidy works',
        body: 'For eligible directly entitled savers, the annual basic allowance under the new regime is 50% of contributions up to €360 and 25% of contributions above that up to €1,800. The maximum ordinary basic allowance is €540 annually. A minimum own contribution of €120 a year applies, with up to €300 child allowance per eligible child linked to contributions and Kindergeld. Indirectly eligible spouses and young savers have specific rules. For illustration, a qualifying direct saver contributing €360 receives €180 basic allowance before any child or other allowances. This is a statutory allowance illustration, not an investment return or personal recommendation.',
      },
      {
        heading: 'Who can qualify?',
        body: 'The new regime expands eligibility beyond the old Riester rules, including qualifying self-employed people with relevant taxable business or professional income who file a tax return, as well as qualifying members of professional pension schemes. Employees paying compulsory statutory pension contributions and other eligible groups remain covered. Eligibility can depend on age, tax residence, marital status and other criteria; check the Deutsche Rentenversicherung guidance for your circumstances.',
      },
      {
        heading: 'How payouts work',
        body: 'The new contracts generally start retirement payments between ages 65 and 70, with an exception where a qualifying statutory retirement benefit starts earlier. There are options for lifelong payments or a payout plan running at least to age 85; the latter can run out. Early withdrawals can trigger repayment of past allowances and tax relief. Check the payout, inheritance and relocation terms before deciding.',
      },
      {
        heading: 'If you already have a Riester contract',
        body: 'The law protects existing certified contracts signed before 1 January 2027 under the old subsidy rules unless you change regimes. An election to use the new subsidy is irreversible and applies across existing contracts; taking out a new certified contract from 2027 can also bring all such contracts under the new rules, with related rules for indirectly eligible spouses. Ask the provider for a written comparison of guarantees, costs, exit and transfer consequences, and get independent advice before switching.',
      },
    ],
    links: [
      { label: 'Official published reform law, BGBl. 2026 I No. 156', href: 'https://recht.bund.de/bgbl/1/2026/156/VO.html' },
      { label: 'Deutsche Rentenversicherung: pension reform and existing Riester contracts', href: 'https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Moeglichkeiten-der-Altersvorsorge/Altervorsorgereformgesetz' },
      { label: 'Federal Ministry of Finance: reform FAQ', href: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html' },
      { label: 'Riester vs Rürup vs private pension', href: '/blog/riester-ruerup-private-pension-germany-expats' },
      { label: 'Is the German state pension enough?', href: '/blog/german-state-pension-enough-private-rente' },
      { label: 'Getting pension contributions back when you leave', href: '/blog/german-pension-refund-leaving-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'company-pension-betriebsrente-germany-expats',
    title: 'Company pension (Betriebsrente) in Germany: your rights and what to ask HR',
    description:
      'How a German company pension works for employees: the legal right to salary conversion, the 15% employer top-up, tax and social-security limits, vesting, and what to ask HR.',
    category: 'Insurance',
    date: '2026-10-29',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Colleagues working together on laptops around a table',
    sections: [
      {
        heading: 'What a Betriebsrente is',
        body: 'A company pension (betriebliche Altersversorgung, bAV) is a retirement plan that runs through your employer. The most common form is salary conversion (Entgeltumwandlung): a part of your gross salary goes into the pension before income tax and social contributions are calculated.',
      },
      {
        heading: 'Your legal right',
        body: 'Under the Company Pension Act (BetrAVG) employees can ask their employer to convert up to 4% of the contribution ceiling of the statutory pension insurance into a company pension. In 2026 that ceiling is €101,400 a year, so 4% is about €4,056 a year. If your employer works with a Pensionsfonds, a Pensionskasse or a similar pension institution, the plan runs there. Otherwise you can ask the employer to set up a Direktversicherung for you.',
      },
      {
        heading: 'The 15% employer top-up',
        body: 'If your employer saves social-security contributions because of the conversion, it must add 15% of the converted amount to your pension on top. The extra contribution goes into the same pension institution or insurance as your own. Ask HR to confirm in writing that the top-up is paid.',
      },
      {
        heading: 'Tax and social-security limits',
        body: 'Contributions are free of income tax up to 8% of the contribution ceiling. They are free of social-security contributions up to 4% of it. Because you pay less in social contributions, your statutory pension claim can grow a little more slowly, so ask HR or an advisor how large the effect is for you. In retirement, health insurance contributions can apply to the payout, with an allowance.',
      },
      {
        heading: 'Vesting and job changes',
        body: 'Contributions that come from your own salary conversion are yours immediately. Contributions the employer pays on its own account generally vest after three years and from age 21. If you change employer, the law gives you a right to have the value transferred to the new employer, under conditions. If you leave Germany, ask the provider in writing what your options are.',
      },
      {
        heading: 'Questions for HR',
        body: 'Which provider and tariff does the company use, and what are the costs? Is the 15% top-up paid? Does the employer pay anything more? What happens to the contract if I leave? Can I stop or change the amount? Ask for the answers in writing before you sign.',
      },
    ],
    links: [
      { label: 'Is the German state pension enough?', href: '/blog/german-state-pension-enough-private-rente' },
      { label: 'Riester vs Rürup vs private pension', href: '/blog/riester-ruerup-private-pension-germany-expats' },
      { label: 'German work contract checklist', href: '/blog/work-contract-checklist-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'rental-deposit-mietkaution-germany-expats',
    title: 'Rental deposit (Mietkaution) in Germany: how much, how to pay and how to get it back',
    description:
      'The legal limit on a German rental deposit, paying in instalments, how the landlord must hold it, deposit insurance, and how long you wait for it back.',
    category: 'Housing',
    date: '2026-10-29',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1746682975155-ae1cce0853a3?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Hand holding keys near an open apartment door',
    sections: [
      {
        heading: 'How much can the landlord ask for',
        body: 'The deposit may not exceed three months\' net cold rent (Nettokaltmiete), which is the rent without utility and heating advance payments. If your landlord asks for more, point to section 551 of the Civil Code, and you can claim back anything above the limit.',
      },
      {
        heading: 'Paying in instalments',
        body: 'You may pay a cash deposit in three equal monthly instalments. The first is due at the start of the tenancy and the others come with the next rent payments. This is useful when you also have moving and set-up costs in your first months.',
      },
      {
        heading: 'How the landlord has to hold it',
        body: 'The landlord must keep the deposit separate from their own assets and invest it at the usual savings interest rate. The interest belongs to you. Common arrangements are a deposit account, a pledged savings account in your name, or a bank guarantee.',
      },
      {
        heading: 'Deposit insurance',
        body: 'If you do not want to tie up cash, a rental deposit guarantee (Mietkautionsversicherung) is an alternative. You pay an annual fee instead. A savings bank cites a cost of roughly €45 to €75 a year for each €1,000 of security. Check that your landlord accepts this form before you sign.',
      },
      {
        heading: 'Getting it back',
        body: 'There is no fixed legal deadline for the repayment. Courts typically accept a review period of three to six months after you move out, and sometimes longer in special cases. The landlord may keep only as much as justified claims require, such as unpaid rent or damage, and may keep a reasonable amount while the utility bill is outstanding. That bill must reach you within twelve months of the end of the billing period. A claim for repayment expires after three years, so do not wait too long.',
      },
      {
        heading: 'Protect yourself',
        body: 'Take dated photos and a signed handover protocol when you move in and out, keep the deposit receipt, and note the account where the deposit is held. Ask the landlord for the interest statement when the deposit is repaid.',
      },
    ],
    links: [
      { label: 'Warm rent vs cold rent in Germany', href: '/blog/warm-rent-cold-rent-germany' },
      { label: 'Frankfurt renter packet checklist', href: '/blog/frankfurt-renter-packet-checklist-newcomers' },
      { label: 'How to avoid rental scams in Frankfurt', href: '/blog/avoiding-rental-scams-frankfurt' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'internet-mobile-contracts-germany-newcomers',
    title: 'Internet and mobile contracts in Germany: terms, cancelling and your rights',
    description:
      'How long German internet and mobile contracts run, how to cancel after the first term, what happens when you move, and what you can do if your internet is slower than promised.',
    category: 'Bureaucracy',
    date: '2026-10-29',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1733810763720-4c83af0668ea?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'White wifi router with four antennas in colourful light',
    sections: [
      {
        heading: 'How long contracts run',
        body: 'The initial term of an internet, phone or mobile contract may not be longer than 24 months. Compare the monthly price with the total cost over the full term, including set-up fees and any hardware you are paying for.',
      },
      {
        heading: 'After the first term',
        body: 'Once the initial term is over, a contract that renews automatically can be cancelled at any time with one month\'s notice. If you missed the cancellation date and the contract renewed, you are not stuck for another year.',
      },
      {
        heading: 'If you move',
        body: 'If your provider cannot supply the agreed service at your new address, you have a statutory special right to terminate, with one month\'s notice. This only applies when the provider cannot deliver there. Otherwise tell the provider early and ask whether the contract can continue at the new address and when the line there will be active.',
      },
      {
        heading: 'If the internet is slower than promised',
        body: 'Since 1 December 2021 you can claim a price reduction or terminate your contract without notice if your fixed-line speed is persistently or frequently well below the speed in the contract. The Federal Network Agency (Bundesnetzagentur) publishes the rules on how to prove it. It does not enforce money claims itself, but its arbitration board can propose a settlement if you could not resolve the matter with the provider.',
      },
      {
        heading: 'Before you sign',
        body: 'Check the contract term, the notice period, whether the price rises after an introductory period, and the minimum and normal speeds. Keep your confirmation e-mail and a copy of the terms. If you are only here for a short time, choose a flexible or prepaid mobile plan so you are not committed for two years.',
      },
    ],
    links: [
      { label: 'Register household electricity', href: '/blog/register-electricity-moving-in-frankfurt' },
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'Frankfurt apartment search: your first month', href: '/blog/frankfurt-apartment-search-first-month' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'moving-to-frankfurt-checklist-first-month',
    title: 'Moving to Frankfurt: a checklist for before you arrive and your first month',
    description:
      'A step-by-step checklist for newcomers: the right to stay, housing, Anmeldung, bank, health insurance and the other tasks that matter in your first weeks, with links to detailed guides.',
    category: 'Bureaucracy',
    date: '2026-10-29',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1758523670991-ee93bc48d81d?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Couple carrying a moving box and a plant into a new home',
    sections: [
      {
        heading: 'Before you leave',
        body: 'Confirm your right to live and work in Germany. EU citizens can move freely. Others need a visa or residence permit, for example an EU Blue Card or an Opportunity Card. Arrange where you will stay on arrival, because you need an address you can register, and keep your documents ready: passport, birth and marriage certificates, degree certificates and your employment contract.',
      },
      {
        heading: 'Housing and the address you can register',
        body: 'Temporary housing only works if the provider gives you a landlord confirmation (Wohnungsgeberbestätigung) and allows registration. When you search for a flat, prepare a renter packet, know the difference between cold and warm rent, learn how the deposit works, and be alert to rental scams.',
      },
      {
        heading: 'Week one',
        body: 'Book your registration appointment (Anmeldung) at the Bürgeramt and register your address. Your tax ID is posted to you afterwards. If you need a new current account, compare bank fees and identification requirements. Make sure your health insurance is in place before your first payroll.',
      },
      {
        heading: 'Weeks two to four',
        body: 'Register your flat for the Rundfunkbeitrag soon after you move in, set up internet and mobile contracts, and buy a Deutschlandticket if you commute. Get liability insurance (Haftpflicht) and understand your SCHUFA situation before you apply for contracts that check it. Ask HR about a company pension.',
      },
      {
        heading: 'If you have children or a car',
        body: 'Apply for Kindergeld as soon as you are registered and start searching for a Kita place early. If your driving licence is from outside the EU, it is valid for six months after you establish residence, so plan the exchange early.',
      },
      {
        heading: 'Within the first months',
        body: 'Keep a folder with your registration certificate, tax ID, health insurance proof and contracts. Note when your residence permit expires and plan the renewal before the deadline. In the following year, remember your tax return and its deadline.',
      },
    ],
    links: [
      { label: 'Arrange electricity for your new flat', href: '/blog/register-electricity-moving-in-frankfurt' },
      { label: 'Anmeldung in Frankfurt checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'First 30 days checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Temporary housing in Frankfurt', href: '/blog/temporary-housing-frankfurt-new-arrivals' },
      { label: 'Open a German bank account', href: '/blog/open-german-bank-account-frankfurt-expats' },
      { label: 'Kindergeld for expats', href: '/blog/kindergeld-child-benefit-germany-expats' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'kindergeld-child-benefit-germany-expats',
    title: 'Kindergeld for expats: how much child benefit you get and how to apply',
    description:
      'How German child benefit works for newcomers: the 2026 amount, who is eligible, how residence permits affect it, and how to apply with the Familienkasse.',
    category: 'Bureaucracy',
    date: '2026-10-29',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1747207322679-1fb5089678b2?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'A parent and child holding hands while walking',
    sections: [
      {
        heading: 'What Kindergeld is',
        body: 'Kindergeld is the monthly child benefit paid by the Familienkasse of the Federal Employment Agency. Since January 2026 it is €259 per child per month, up from €255 in 2025. It is paid for each eligible child, and the amount per child does not depend on your income.',
      },
      {
        heading: 'Who is eligible',
        body: 'Parents and guardians of children up to age 18 can claim it, and in some situations the entitlement continues beyond 18, for example while a child is in education. The child generally needs to live with you in Germany or in another EU or EEA country, and the Familienkasse checks regularly that the conditions still apply.',
      },
      {
        heading: 'What your residence status means',
        body: 'For citizens of EU and EEA countries who live in Germany the rules are usually straightforward. For citizens of other countries the Federal Employment Agency says that a residence permit can establish an entitlement, but not every type of permit does. Check the information sheet (Merkblatt Kindergeld) for your permit type or ask the Familienkasse before you assume either way.',
      },
      {
        heading: 'How to apply',
        body: 'You apply online with the Familienkasse. Have ready your tax identification number and your child\'s, your child\'s birth certificate, and your registration (Anmeldung) details. Only one person is paid per child, so decide which parent applies. Payment can usually only be backdated by about six months, so apply as soon as you are registered.',
      },
      {
        heading: 'After you apply',
        body: 'The Familienkasse sends a notice with the amount and payment date and may ask for updates or proof later, for example school or training certificates for older children. Report changes such as a move, a new address or a child leaving education, so payments are not stopped or reclaimed.',
      },
    ],
    links: [
      { label: 'Anmeldung in Frankfurt checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'Kita in Frankfurt: finding a childcare place', href: '/blog/kita-frankfurt-childcare-guide-expats' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'exchange-foreign-driving-licence-germany',
    title: 'Exchanging your foreign driving licence in Germany: deadlines and exams',
    description:
      'How long your foreign licence stays valid in Germany, who has to exchange it, when you need to sit exams, and what happens if you miss the deadline.',
    category: 'Bureaucracy',
    date: '2026-10-29',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1524114051012-0a2aa8dae4e1?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Hands on a wooden steering wheel inside a car',
    sections: [
      {
        heading: 'EU and EEA licences',
        body: 'If your licence was issued in an EU or EEA country it generally stays valid in Germany until it expires, even after you move here. It must be a national licence, because an international driving permit alone is not enough. When it expires you renew it through the German authority.',
      },
      {
        heading: 'Licences from other countries',
        body: 'If your licence is from a country outside the EU and EEA, it is valid for six months after you establish your ordinary residence in Germany. After that you need a German licence. The authority can extend the six months once, by up to six months, if you can show that your total stay in Germany will not exceed twelve months.',
      },
      {
        heading: 'Translations in the first six months',
        body: 'During the first six months you must carry a translation of your national licence unless you hold an international driving permit or your licence meets the standard set out in the 1968 Road Traffic Convention. Germany waives the translation for licences from a short list of countries, including Switzerland, New Zealand, Hong Kong, Monaco, Andorra, San Marino and Senegal.',
      },
      {
        heading: 'Do you have to take exams?',
        body: 'In most cases an exchange means sitting the theory and the practical test, without compulsory driving lessons. You are exempt if your issuing country is on the German list of countries whose standards are accepted, which is usually based on an agreement. Licences from the United Kingdom can currently be exchanged without exams, although the authority may ask for an eye test. A licence from outside the EU that you already exchanged in another EU country is accepted in Germany.',
      },
      {
        heading: 'Why the deadline matters',
        body: 'Driving with a licence that is no longer valid in Germany is treated as driving without a licence, which is a criminal offence. Check your country\'s status with the driving licence authority (Fahrerlaubnisbehörde) as soon as you register, and book your exchange well before the six months end.',
      },
    ],
    links: [
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'Anmeldung in Frankfurt checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'deutschlandticket-guide-newcomers-frankfurt',
    title: 'Deutschlandticket in Frankfurt: price, how to buy it and who gets a discount',
    description:
      'What the Deutschlandticket costs in 2026 and from January 2027, how to buy it from RMV, how cancelling works, and the job ticket and student options.',
    category: 'Bureaucracy',
    date: '2026-10-29',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1622988785840-181310c97aaa?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Red regional train at a station platform',
    sections: [
      {
        heading: 'What it covers',
        body: 'The Deutschlandticket is a monthly subscription for local and regional public transport across Germany. It works on buses, trams, metros, S-Bahn and regional trains operated by participating companies, which covers most of what you need around Frankfurt and the RMV area. It does not cover long-distance trains.',
      },
      {
        heading: 'What it costs',
        body: 'The price is €63 a month in 2026. The RMV has announced that it rises to €66.80 a month from January 2027, which is about €2.23 a day. The ticket is personal and cannot be passed on, and in the RMV area you cannot take other adults with you on it.',
      },
      {
        heading: 'How to buy and cancel',
        body: 'You can buy it in the RMV TicketShop or the RMVgo app, or order it at an RMV sales point. The ticket starts on the first of a month and renews automatically until you cancel. You can cancel monthly: cancel by the 10th of a month to end it at the end of that month. The phone ticket in the RMVgo app has no order deadline and can start in the current month. For a chip card ticket, order online by the 20th of the month before it starts, or in person by the 10th.',
      },
      {
        heading: 'Job ticket',
        body: 'If your employer offers the Deutschlandticket as a job ticket, the RMV job ticket scheme requires an employer subsidy of at least 25% of the price, so ask HR before you buy a standard ticket.',
      },
      {
        heading: 'Students and reduced price',
        body: 'Students can get the Deutschlandsemesterticket, which costs 60% of the regular price and is offered through your university. People with the Hessenpass mobil entitlement card can buy a reduced-price ticket from the RMV. Check the RMV website for the current price and eligibility rules.',
      },
    ],
    links: [
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'First 30 days in Frankfurt checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'german-tax-return-expats-elster-how-to',
    title: 'How to file a German tax return as an expat: ELSTER, deadlines and who can help',
    description:
      'How filing works step by step: when your return is due, how to register with ELSTER, why you should start early, and when to use an advisor.',
    category: 'Tax',
    date: '2026-10-29',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1746792613213-c154e2891449?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Laptop, coffee cup and glasses on a wooden desk',
    sections: [
      {
        heading: 'Do you have to file?',
        body: 'Many employees on a normal payroll are not required to file, but filing voluntarily can get you a refund. Some situations make filing compulsory, such as certain tax-class combinations for couples, income from more than one source, or freelance income. If you are unsure, ask the tax office or an advisor. Our tax class and freelancer guides explain the common cases.',
      },
      {
        heading: 'Deadlines',
        body: 'For tax year 2025 the deadline for filing on your own was 31 July 2026, which has passed. If a tax advisor or an income tax assistance association (Lohnsteuerhilfeverein) files for you, the deadline is 1 March 2027. For tax year 2026 the deadline is 2 August 2027 if you file yourself and the end of February 2028 with an advisor. Voluntary returns can generally be filed for up to four years, so a 2025 return can still be filed until the end of 2029.',
      },
      {
        heading: 'Register with ELSTER early',
        body: 'ELSTER is the tax office\'s online portal. You register once, and the process includes an activation code that is posted to you. Expect it to take about five to ten days to arrive, so register well before a deadline. Your certificate, whether stored as a file or on a security stick, is valid for three years from issue. The portal is mainly in German, so ask a German-speaking friend or an advisor to help if you are not confident.',
      },
      {
        heading: 'The simplified route',
        body: 'ELSTER offers a simplified form called einfachELSTERplus. It suits people who live in Germany, file on their own, have a valid ELSTER certificate and employment income, and do not need to enter details about children. For tax year 2025 it also supports information on pensions and retirement income.',
      },
      {
        heading: 'When to use an advisor',
        body: 'An advisor is worth it if you have income abroad, a freelance business, property, children to claim, or a year in which you moved in or out of Germany. A Steuerberater or Lohnsteuerhilfeverein also gives you the longer deadline. Check which of our directory\'s English-speaking advisors serve Frankfurt.',
      },
    ],
    links: [
      { label: 'Tax return deadlines in Germany', href: '/blog/german-tax-return-deadlines' },
      { label: 'German tax class basics', href: '/blog/german-tax-class-frankfurt-expats' },
      { label: 'Freelancer tax basics', href: '/blog/freelancer-tax-basics-frankfurt' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'renew-residence-permit-germany-frankfurt-guide',
    title: 'Renewing your residence permit in Frankfurt: when to apply and what protects you',
    description:
      'When to apply for an extension, how the Fiktionswirkung keeps your permit valid while you wait, what the Fiktionsbescheinigung allows, and what happens if you apply late.',
    category: 'Visa',
    date: '2026-10-29',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1787062421104-ef07371ef394?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Open diary with year calendar and grid notepads',
    sections: [
      {
        heading: 'Apply before the permit expires',
        body: 'The most important rule is to apply for the extension before your current permit runs out. If you do, your existing permit is treated as continuing until the immigration authority decides on your application. This is called Fiktionswirkung and it comes from section 81 of the Residence Act. It applies automatically and includes any permission to work that your old permit had.',
      },
      {
        heading: 'How early is early enough?',
        body: 'Processing times in Frankfurt vary, so apply as soon as the authority allows. Advisors commonly suggest starting eight to ten weeks before expiry. Check the City of Frankfurt\'s immigration pages for how to book an appointment or submit your application, and see our appointment guide for what to bring.',
      },
      {
        heading: 'The Fiktionsbescheinigung',
        body: 'While your application is processed, the authority can issue a Fiktionsbescheinigung, a certificate that confirms your right to stay. Together with your expired card it proves your status. It is usually valid for two to six months and can be extended if processing continues. It is not a passport, so you still need your national passport.',
      },
      {
        heading: 'Travelling and working while you wait',
        body: 'You may leave and re-enter Germany with the certificate and your passport, but check the entry rules of your destination before you travel. Your employer can keep you employed as long as you can prove the continued validity, so give them the expiry date of your certificate. If you cannot get an appointment to extend the certificate in time, the Hessian interior ministry says it is enough to have booked one before the deadline and to keep the proof.',
      },
      {
        heading: 'If you apply late',
        body: 'If you miss the date, you lose the automatic continuation of your old permit. Your stay is no longer protected in the same way and your right to work can be affected, so act immediately and speak to the authority or a lawyer. Always apply before the end date.',
      },
    ],
    links: [
      { label: 'Preparing for your Ausländerbehörde appointment', href: '/blog/residence-permit-appointment-frankfurt' },
      { label: 'EU Blue Card Frankfurt guide', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'Permanent residence in Germany', href: '/blog/permanent-residence-germany-basics' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'germany-opportunity-card-chancenkarte-guide',
    title: 'Germany Opportunity Card (Chancenkarte): who qualifies and how the points work',
    description:
      'How the Opportunity Card lets non-EU citizens look for work in Germany for up to a year: basic requirements, the six-point system, proof of funds, and what you may do while you search.',
    category: 'Visa',
    date: '2026-10-01',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1503221043305-f7498f8b7888?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'World map, compass and camera on a wooden table',
    sections: [
      {
        heading: 'What the Opportunity Card is',
        body: 'The Opportunity Card (Chancenkarte) lets qualified people from outside the EU enter Germany to look for a job without a concrete job offer. It is issued for up to one year. EU citizens do not need it because they can already live and work in Germany freely.',
      },
      {
        heading: 'Two ways to qualify',
        body: 'If your vocational qualification or degree is already recognised in Germany, you apply as a skilled worker and do not need a minimum number of points. Everyone else applies through the points system and needs at least six points. In both cases you must also meet the basic requirements and show that you can support yourself.',
      },
      {
        heading: 'Basic requirements (no points awarded)',
        body: 'For the points route you need a degree or at least two years of vocational training that is recognised by the state where you obtained it, plus German at level A1 or English at level B2. These requirements do not earn points themselves. You must fulfil them before you can start collecting points.',
      },
      {
        heading: 'How the points are awarded',
        body: 'Points come from several areas. German language skills earn one point at A2, two at B1 and three at B2 or higher, with one extra point for English at C1. A partially recognised foreign qualification earns four points. Two years of professional experience and being 35 or younger earn two points each, and being 40 or younger earns one. A previous stay in Germany of at least six months within five years, a qualification in a shortage occupation, and applying together with your partner earn one point each. The government\'s online self-check on Make it in Germany shows your current score.',
      },
      {
        heading: 'Proving you can support yourself',
        body: 'You must show that you can cover your living costs for the whole stay without public funds. The usual benchmark is at least €1,091 per month, which is why a blocked account of about €13,092 for a year is a common proof. A part-time job contract for up to 20 hours per week signed before you apply can also serve as proof. If you cannot prove funds for the full 12 months, the card may be issued for a shorter period.',
      },
      {
        heading: 'What you can do with the card',
        body: 'During your search you may work part-time for up to 20 hours per week, and you may do trial jobs of up to two weeks. You apply through the German mission in your country of residence, and the official online portal is the Consular Services Portal of the Federal Foreign Office. Rules and amounts can change, so confirm the current requirements on Make it in Germany or with the embassy before you apply.',
      },
    ],
    links: [
      { label: 'EU Blue Card Frankfurt guide', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'Permanent residence in Germany', href: '/blog/permanent-residence-germany-basics' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'german-citizenship-requirements-expats',
    title: 'German citizenship: the five-year rule, dual nationality and what you need',
    description:
      'What the 2024 reform changed, why the three-year fast track is gone, and the main requirements for naturalisation: residence, German level, livelihood, and the citizenship test.',
    category: 'Visa',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1744534637344-d6dc1c79fab0?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Hand holding a German passport in an airport',
    sections: [
      {
        heading: 'Where the rules stand',
        body: 'The 2024 reform shortened the standard residence period for naturalisation from eight years to five and allowed dual citizenship. A faster three-year route for exceptionally well-integrated applicants was introduced at the same time. The government has since abolished that route, so five years of lawful, habitual residence is now the minimum for everyone. Check the current text with your local naturalisation office, because this area has changed several times.',
      },
      {
        heading: 'The main requirements',
        body: 'After five years of lawful residence you have a right to naturalisation if you meet the other conditions. You must be able to prove your identity and nationality, support yourself and your dependants without social benefits, and have sufficient German (generally level B1). You must also pass the naturalisation test, which covers the legal and social system and living conditions in Germany, and declare your commitment to the free democratic order.',
      },
      {
        heading: 'Dual citizenship',
        body: 'Since the 2024 reform you generally no longer have to give up your previous citizenship. Your home country may still have its own rules, so check whether it allows you to keep your nationality or restricts holding a second one.',
      },
      {
        heading: 'Residence status matters',
        body: 'Your years of residence must be lawful and habitual. Time on a Blue Card or work permit counts, but you should keep an unbroken record of your residence titles and registration. Long stays abroad and gaps in your permits can complicate the count.',
      },
      {
        heading: 'Preparing early',
        body: 'Start gathering documents well before year five: passport, birth certificate, residence permits, proof of income, language certificate and the test confirmation. Naturalisation applications are handled by the local authority, and processing times vary by city, so ask about current waiting times in Frankfurt before you plan travel or job changes around your date.',
      },
    ],
    links: [
      { label: 'Permanent residence in Germany', href: '/blog/permanent-residence-germany-basics' },
      { label: 'EU Blue Card Frankfurt guide', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'schufa-explained-newcomers-germany',
    title: 'SCHUFA explained for newcomers: what it is and how to get your report',
    description:
      'What SCHUFA is, why landlords and phone providers ask for it, why newcomers usually start with no record, and how to tell the free data copy from the paid report.',
    category: 'Banking',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1707157284454-553ef0a4ed0d?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Desk with a phone calculator, notebook and financial charts',
    sections: [
      {
        heading: 'What SCHUFA is',
        body: 'SCHUFA is Germany\'s best-known credit bureau. It collects information on bank accounts, loans, contracts and payment behaviour, and companies use it to judge whether you pay your bills on time. Landlords, mobile and internet providers, online shops and banks regularly check it before they sign a contract with you.',
      },
      {
        heading: 'Why newcomers start with an empty file',
        body: 'If you have never lived in Germany you usually have no SCHUFA record, which is not the same as a bad record. It can still make some providers hesitant, especially landlords in a competitive market like Frankfurt. A positive history builds up over time through a German bank account and contracts that you pay on schedule.',
      },
      {
        heading: 'The free data copy',
        body: 'You have a legal right to a free copy of the data SCHUFA holds about you under Article 15 of the GDPR. SCHUFA sends this Datenkopie by post. It is useful if you want to see what is stored or correct a mistake.',
      },
      {
        heading: 'The paid report for landlords',
        body: 'SCHUFA also sells a BonitätsAuskunft, also marketed as the BonitätsCheck, for €29.95. SCHUFA itself advises against giving the free data copy to a landlord, because it contains sensitive details such as your bank accounts and credit contracts. For rental applications the paid report is the one designed to be shown.',
      },
      {
        heading: 'Avoid paying twice',
        body: 'Some third-party websites charge about €29.95 for the free data copy and present it as a service. Order directly from SCHUFA\'s own sites so you do not pay for something that is free by law. Also check how current a report must be: landlords often want one issued within the last few weeks.',
      },
    ],
    links: [
      { label: 'Frankfurt renter packet checklist', href: '/blog/frankfurt-renter-packet-checklist-newcomers' },
      { label: 'How to open a German bank account', href: '/blog/open-german-bank-account-frankfurt-expats' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'rundfunkbeitrag-german-broadcasting-fee-expats',
    title: 'Rundfunkbeitrag explained: the German TV and radio fee for new residents',
    description:
      'What the Rundfunkbeitrag is, why you pay it even without a TV, how much it costs per flat, how flatshares split it, and how exemptions work.',
    category: 'Bureaucracy',
    date: '2026-10-01',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1697465379722-98040bb9c509?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Shelves of vintage televisions and radios',
    sections: [
      {
        heading: 'What it is',
        body: 'The Rundfunkbeitrag is a household fee that funds Germany\'s public broadcasters. It is charged per flat, not per person and not per device. You owe it whether or not you own a TV, radio or computer, and it is collected by the Beitragsservice.',
      },
      {
        heading: 'How much it costs',
        body: 'At the time of writing the fee is €18.36 per month for each flat. You can pay monthly or in advance: €110.16 for six months or €220.32 for a full year. The amount is set by law and has changed in the past, so check the Beitragsservice website for the current figure.',
      },
      {
        heading: 'Who has to register',
        body: 'Only one adult per flat needs to be registered and pay. In a flatshare, the whole flat pays one fee, and the residents decide who is registered and how to split it. Students and people working from home are not automatically exempt: a self-employed person who works at home still registers the private flat.',
      },
      {
        heading: 'How to register',
        body: 'You register your flat with the Beitragsservice through their online form. You will receive a nine-digit Beitragsnummer, which you need for any later change or request. Do it soon after you move in and do not ignore letters from the Beitragsservice, because unanswered reminders can turn into formal demands.',
      },
      {
        heading: 'Exemptions and reductions',
        body: 'An exemption or reduction is not granted automatically. You have to apply with proof, for example if you receive certain social benefits, and people with the disability mark "RF" can apply for a reduced fee. Secondary flats can be exempted under certain conditions. Use the forms on the Beitragsservice website.',
      },
    ],
    links: [
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'Anmeldung in Frankfurt checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'kita-frankfurt-childcare-guide-expats',
    title: 'Kita in Frankfurt: how to find and apply for a childcare place',
    description:
      'How childcare works in Frankfurt for newcomers: the city portal, the Infobörse, when fees apply, what Hessen pays for, and what to prepare.',
    category: 'Bureaucracy',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1578349035260-9f3d4042f1f7?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Toy cars on a play mat with children in the background',
    sections: [
      {
        heading: 'The basics',
        body: 'A Kita (Kindertagesstätte) is Germany\'s daycare and kindergarten system for young children. German law gives children a legal entitlement to a childcare place from their first birthday, but that does not guarantee a spot in the facility you want, and demand in Frankfurt is high. Frankfurt has many providers, including the city\'s own Kita Frankfurt with roughly 150 facilities, as well as church, charitable and private operators.',
      },
      {
        heading: 'Where to search and apply',
        body: 'The City of Frankfurt runs an online childcare portal, KinderNet Frankfurt (kindernetfrankfurt.de), where you can search for places and register your child. For personal advice there is the Infobörse Kindertagesbetreuung at the Stadtschulamt, reachable by phone, email or in person. Check the City of Frankfurt website for the current address and contact details.',
      },
      {
        heading: 'Start early',
        body: 'Parents often register their child long before they need the place, and you can register with several facilities at once. If you are moving to Frankfurt, begin the search as soon as you know your address, because waiting lists are common and places are often awarded months in advance.',
      },
      {
        heading: 'What it costs',
        body: 'In Hessen, attendance at a kindergarten is free for six hours per day from the child\'s third birthday until school entry. Fees for younger children, longer hours, meals and extras depend on the provider and the city\'s fee schedule, so ask each facility for its current rates.',
      },
      {
        heading: 'What to prepare',
        body: 'Typically you will need your child\'s identity documents, your registration certificate (Anmeldung) and proof of your work hours if you are applying for priority. Facilities in Germany also require proof of measles vaccination under national law. Ask each Kita which documents it wants before your visit.',
      },
      {
        heading: 'Language and settling in',
        body: 'Many Kitas teach in German, and some offer bilingual or international programmes. Visit a few facilities, ask about the settling-in period (Eingewöhnung), and ask how they work with parents who are still learning German.',
      },
    ],
    links: [
      { label: 'Anmeldung in Frankfurt checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'Public vs private health insurance', href: '/blog/public-vs-private-health-insurance-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'riester-ruerup-private-pension-germany-expats',
    title: 'Riester vs Rürup vs private pension in Germany for expats',
    description:
      'Compare Germany’s pension options, including the 2027 Riester reform, Rürup, workplace pensions and private savings. Know the costs and relocation rules.',
    category: 'Insurance',
    date: '2026-10-01',
    updatedAt: '2026-12-30',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1768839721719-c5ed97c1fd58?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Coins dropping into a white piggy bank',
    sections: [
      {
        heading: 'Compare the main pension routes',
        body: 'For many people the statutory pension covers only part of retirement expenses. Germany offers tax-supported retirement products such as Riester, the Rürup (Basisrente) and workplace pensions (bAV), as well as unsubsidised private savings. Their tax treatment, eligibility, guarantees, costs and access to money differ. Compare the options against your actual projected retirement income rather than a headline allowance.',
      },
      {
        heading: 'Riester: existing contracts and the 2027 change',
        body: 'Under the old Riester rules, eligible direct savers can receive €175 a year plus €300 for each eligible child born from 2008 (or €185 for those born earlier), subject to contribution requirements. The usual minimum for full allowance is 4% of prior pensionable income including allowances, capped at €2,100, with allowances deducted and a minimum own contribution of €60. The reform is enacted, with the new subsidy regime and Altersvorsorgedepot starting from January 2027; existing contracts are generally protected. Switching subsidy regimes is irreversible and can affect all contracts, so check the dedicated reform guide before signing.',
      },
      {
        heading: 'Rürup (Basisrente): tax treatment and access',
        body: 'Eligible Basisrente contributions may be tax deductible within statutory limits, including other relevant pension contributions. The contract is designed to provide a lifelong retirement income, not freely withdrawable savings; access, transfer and inheritance are restricted. Some contracts offer qualifying survivor benefits. If you expect to move abroad, ask about tax treatment in both countries before committing.',
      },
      {
        heading: 'Company pension (bAV)',
        body: 'Many employers offer a bAV where part of your gross salary goes into a pension plan before tax and social contributions. In many cases your employer must add a contribution when you save social security costs through the conversion. Ask HR what is on offer, because this is often the simplest first step. Check what happens to the plan if you change employers or leave Germany.',
      },
      {
        heading: 'Private pension plans without subsidies',
        body: 'Fund-based or classic private pension insurance (private Rentenversicherung) is flexible and available to almost everyone, but without subsidies the main benefit is discipline and optional guarantees. Costs and guarantees differ greatly between products, so compare total costs, not just the headline return.',
      },
      {
        heading: 'Questions to ask before deciding',
        body: 'Check your eligibility, projected statutory pension and employer benefits first. Compare each product’s costs, guarantees, contribution flexibility, accessibility and payout terms, including any effects of relocating outside Germany. Ask an independent qualified adviser to explain your options. A tax deduction or allowance is not by itself proof that a product is suitable.',
      },
    ],
    links: [
      { label: 'Deutsche Rentenversicherung: Riester allowance rules', href: 'https://riester.deutsche-rentenversicherung.de/DE/Lohnt-sich-Riester/Staatliche-Foerderung-fuer-Sie/staatliche-foerderung-fuer-sie.html' },
      { label: '2027 pension reform and the Altersvorsorgedepot', href: '/blog/altersvorsorgedepot-2027-private-pension-reform-germany' },
      { label: 'Official law: basis pension tax treatment (§ 10 EStG)', href: 'https://www.gesetze-im-internet.de/estg/__10.html' },
      { label: 'Is the German state pension enough?', href: '/blog/german-state-pension-enough-private-rente' },
      { label: 'Getting pension contributions back when you leave', href: '/blog/german-pension-refund-leaving-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'german-state-pension-enough-private-rente',
    title: 'Is the German state pension enough? Planning a private Rente as an expat',
    description:
      'How the German state pension works, how much it may replace, and how expats can plan the gap with a private pension.',
    category: 'Insurance',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1576477987917-9d056d379228?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Two people watching the sunset over the sea',
    sections: [
      {
        heading: 'How the state pension works',
        body: 'If you work as an employee in Germany you and your employer each pay about 9.3% of your gross salary (18.6% in total) into the Deutsche Rentenversicherung, up to a yearly income ceiling. In return you collect pension points that turn into a monthly pension at retirement age. The standard retirement age is rising step by step from 65 to 67 by 2031. Contributions are only due up to an income ceiling, which is €8,450 per month in 2026.',
      },
      {
        heading: 'The five-year rule',
        body: 'You generally need at least five years of contributions to qualify for an old-age pension. Expats who stay only a few years may not reach this threshold on German contributions alone, although time in other EU countries can sometimes be added up, and some countries have social security agreements with Germany. This is also why leaving-Germany refunds exist (see our guide on pension refunds).',
      },
      {
        heading: 'What the state pension replaces',
        body: 'The state pension replaces only a portion of your final net income, and that share depends on your earnings history and years of contributions. High earners above the contribution ceiling will notice the gap most. Check your own numbers: once you have contributed for a while, the Rentenversicherung sends you an annual statement (Renteninformation) with a projection.',
      },
      {
        heading: 'Planning the gap',
        body: 'Typical building blocks are a company pension, a subsidised plan if you qualify (Riester or Rürup), ETF savings or a private pension insurance. Which mix fits depends on your income, family situation, and how long you plan to stay in Germany. If you expect to leave in under five to ten years, flexible and portable savings often matter more than locked-in German products.',
      },
      {
        heading: 'Talk it through before you buy',
        body: 'Pension products are long-term contracts with costs that are easy to overlook. Compare several offers, read the cost breakdown, and ask what happens if you move abroad. If you want to discuss your situation, send us a short message and we can set up an intro call.',
      },
    ],
    links: [
      { label: 'Riester vs Rürup vs private pension', href: '/blog/riester-ruerup-private-pension-germany-expats' },
      { label: 'Permanent residence and pension contributions', href: '/blog/permanent-residence-germany-basics' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'berufsunfaehigkeitsversicherung-disability-insurance-expats',
    title: 'Berufsunfähigkeitsversicherung: occupational disability insurance for expats',
    description:
      'What Berufsunfähigkeitsversicherung (BU) covers, why the state safety net is thin, and what expats should check before choosing a policy.',
    category: 'Insurance',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Doctor in a white coat holding a stethoscope',
    sections: [
      {
        heading: 'What BU insurance is',
        body: 'A Berufsunfähigkeitsversicherung pays you a monthly pension if illness or injury prevents you from working in your profession to a significant degree (usually at least 50%). It is one of the most recommended insurances in Germany for people who live from their income, because losing the ability to work is a bigger financial risk than most people expect.',
      },
      {
        heading: 'Why the state safety net is thin',
        body: 'The state offers a reduced-earning-capacity pension (Erwerbsminderungsrente), but it looks at whether you can work in any job, not whether you can continue your own profession. You get the full amount only if you can work less than three hours a day, and half the amount if you can work between three and six hours. The amount is often far below your previous income. A BU policy closes that gap.',
      },
      {
        heading: 'What affects price and eligibility',
        body: 'Premiums depend on your age, profession, health, and the monthly benefit you choose. You will answer detailed health questions, and pre-existing conditions can lead to exclusions or higher premiums. Because of this, the younger and healthier you are when you apply, the easier and cheaper it is. Answer truthfully: incorrect answers can put future claims at risk.',
      },
      {
        heading: 'Clauses worth checking',
        body: 'Look at the definition of occupational disability, the rule on being referred to another job, the right to increase cover later without new health checks (Nachversicherungsgarantie), the waiting period, and how the payout is adjusted over time. Contract wording matters more than the headline price.',
      },
      {
        heading: 'Expat-specific points',
        body: 'Ask what happens to your cover if you move abroad, change profession, or become self-employed. Make sure you understand the contract language and get key terms confirmed in writing in English. If you want help comparing options, send us a message and we can set up an intro call.',
      },
    ],
    links: [
      { label: 'Haftpflicht insurance explained', href: '/blog/haftpflicht-insurance-germany' },
      { label: 'Public vs private health insurance', href: '/blog/public-vs-private-health-insurance-germany' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'german-pension-refund-leaving-germany',
    title: 'Getting your German pension contributions back when you leave',
    description:
      'Can you get your German pension contributions refunded after leaving Germany? Who is eligible, how long you must wait, and what you give up.',
    category: 'Tax',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1602515088583-56fe06f8238b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Passenger plane on the airfield at sunset',
    sections: [
      {
        heading: 'The short version',
        body: 'People who leave Germany can sometimes apply to the Deutsche Rentenversicherung for a refund (Beitragserstattung) of pension contributions. Three conditions decide it: you must have paid in for fewer than five years, you must have left compulsory insurance at least 24 months ago, and you must not live in an EU country. Check your own case with the pension insurer before you assume anything.',
      },
      {
        heading: 'Who may be eligible',
        body: 'Refunds are meant for people who are no longer obliged to pay into the German system and who live outside Germany. If you live in an EU country, no refund is possible because your contribution periods count towards a pension there. Some countries also have social security agreements with Germany that change the position, so confirm the rules for your nationality and destination.',
      },
      {
        heading: 'Waiting period and what you receive',
        body: 'At least 24 calendar months must pass after you leave compulsory insurance before you can apply. Only your own share is refunded, which is half of the total contributions, and without interest. All pension claims from the refunded period are lost for good, so think carefully if you might return to Germany later.',
      },
      {
        heading: 'Refund or keep the claim?',
        body: 'Once you have paid in for five years (60 months) you qualify for a pension from the standard retirement age and a refund is no longer possible. The Deutsche Rentenversicherung gives the example of someone who worked eight years in Germany: no refund, but a German pension later. If you are close to five years, ask whether paying voluntary contributions to reach the minimum is worth it. Request your contribution statement first and compare both options.',
      },
      {
        heading: 'How to apply',
        body: 'You apply with the Deutsche Rentenversicherung, using their refund form and proof of identity and departure from Germany. Keep copies of your tax ID, your insurance number, and your deregistration (Abmeldung). Processing can take several months.',
      },
    ],
    links: [
      { label: 'Is the German state pension enough?', href: '/blog/german-state-pension-enough-private-rente' },
      { label: 'Tax return deadlines in Germany', href: '/blog/german-tax-return-deadlines' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'n26-vs-wise-vs-german-bank-newcomers',
    title: 'N26 vs Wise vs a traditional German bank: what newcomers should choose',
    description:
      'How N26, Wise and traditional German banks differ for newcomers: German IBAN, setup speed, branches, and what employers and landlords expect.',
    category: 'Banking',
    date: '2026-10-01',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Hands holding a phone showing a currency transfer app',
    sections: [
      {
        heading: 'What you actually need in Germany',
        body: 'You need a reachable account for euro payments and a suitable payment card. If you already have a payment account in another EU Member State that supports SEPA euro transfers or direct debits, you generally do not need a German IBAN for those payments. Refusal based only on the country of that account can be IBAN discrimination.',
      },
      {
        heading: 'N26',
        body: 'N26 is a mobile-first bank with a German licence, English-language app, and a German IBAN. You can apply online, but eligibility, identification and the time needed to open an account depend on your circumstances. It has no branches, so complex issues are handled by chat and phone. Fees and features depend on the plan, so check the current price list.',
      },
      {
        heading: 'Wise',
        body: 'Wise offers international transfers and multi-currency balances. Compare the total conversion cost, account features, protections and supported countries with other providers. A reachable EU IBAN can be used for SEPA euro payments; check the account details actually issued to you.',
      },
      {
        heading: 'Traditional banks',
        body: 'Sparkasse, Commerzbank, Deutsche Bank, DKB and ING offer branches or full service, overdraft facilities, and wider product choices such as mortgages. Opening can take longer and may require proof of address (Anmeldung). They are a good long-term base once you are settled.',
      },
      {
        heading: 'A sensible setup',
        body: 'If your existing account meets your needs, you may not need to open a new one. Compare account fees, cash access, support, identification requirements and transfer costs before deciding. A branch bank may suit you if you prefer in-person help; a mobile account may suit you if you prefer online service.',
      },
    ],
    links: [
      { label: 'European Commission: IBAN discrimination', href: 'https://finance.ec.europa.eu/consumer-finance-and-payments/payment-services/payment-services/iban-discrimination_en' },
      { label: 'How to open a German bank account', href: '/blog/open-german-bank-account-frankfurt-expats' },
      { label: 'Open the First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Ask the community forum', href: '/forum' },
    ],
  },
  {
    slug: 'content-creator-taxes-germany-expats',
    title: 'Content creator taxes in Germany: what expats need to track',
    description:
      'How gifted PR products, brand deals, and platform income are treated for German tax, and what records creators should keep before seeing a Steuerberater.',
    category: 'Tax',
    date: '2026-09-09',
    readingTime: '6 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Creator filming content with a phone and ring light',
    sections: [
      {
        heading: 'Why creators get caught out',
        body:
          'If you make content in Germany, the tax office can treat more than your cash payouts as income. Brand deals, affiliate revenue, and platform payments are the obvious part. The part that surprises people is that gifted products and PR samples received in exchange for content can also count, often at their market value. This article explains what to record. It does not calculate tax, decide how anything is treated, or replace advice from a qualified Steuerberater.',
      },
      {
        heading: 'The four things to track all year',
        body:
          'Keep a running record of: cash income (brand deals, platform payouts, affiliate); samples and benefits (gifted products, free trips, comped services) with an estimated value and who sent them; business expenses (equipment, software, a home-office share, travel to shoots); and evidence (invoices, contracts, screenshots of collaboration terms). Logging these as they happen is far easier than reconstructing a whole year the week before a deadline.',
      },
      {
        heading: 'Gifted products and PR samples',
        body:
          'A common question is whether a free product is really taxable. Often it is, when it was given in exchange for promotion or content. Some brands settle the tax at source under a flat-rate scheme and will tell you if they did. Either way, note what you received, from whom, roughly what it was worth, and whether any content was expected in return. That record is what your advisor needs to decide the treatment.',
      },
      {
        heading: 'Get organized before you pay for advice',
        body:
          'A Steuerberater charges for their time, so handing over a clean, categorized pack of income, samples, and expenses means less back-and-forth and usually a lower bill. Our free Creator Records tool lets you log all four categories in plain English and export a preparation pack, and the Creator Taxes page can match you with an English-speaking advisor who works with creators.',
      },
    ],
    links: [
      { label: 'Organize your creator records (free)', href: '/creator-taxes' },
      { label: 'Open the Creator Records tool', href: '/creator-records' },
      { label: 'Find English-speaking tax advisors', href: '/directory/tax-advisors-frankfurt' },
    ],
  },
  {
    slug: 'anmeldung-temporary-housing-frankfurt',
    title: 'Can I do Anmeldung from temporary housing in Frankfurt?',
    description:
      'How to check whether a furnished apartment, serviced flat, sublet, or temporary stay can be used for Anmeldung in Frankfurt.',
    category: 'Bureaucracy',
    date: '2026-04-16',
    updatedAt: '2026-12-24',
    readingTime: '5 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Furnished apartment living room',
    sections: [
      {
        heading: 'The short answer',
        body:
          'A furnished or temporary let can be your registered address if you actually move in as a resident and registration applies to your stay. For a residential move the usual deadline is two weeks after moving in. Short stays and commercial accommodation can have different rules. Ask the Frankfurt Bürgeramt about your situation rather than treating a booking receipt or hotel check-in form as Anmeldung.',
      },
      {
        heading: 'How long can you stay without registering?',
        body: 'Two exceptions in the Federal Registration Act (§ 27) matter most. If you are already registered at another address in Germany, you do not have to register a second home you use for up to six months. If you normally live abroad and are not registered in Germany, the limit is three months. If you stay longer, you have to register within two weeks after that. If you are moving to Frankfurt to live here, do not rely on these exceptions: you will usually need the registration for your tax ID and residence permit anyway.',
      },
      {
        heading: 'Ask before you book',
        body:
          'Before paying a deposit or booking fee, ask in writing: "Can you provide the landlord confirmation for Anmeldung in Frankfurt for this exact address?" A clear yes is useful. A vague answer such as "many guests register" is not enough. Keep the written confirmation with your booking documents.',
      },
      {
        heading: 'A message to send before booking',
        body: 'English: Can you issue a Wohnungsgeberbestätigung for this exact Frankfurt address after I move in? German: Können Sie mir nach dem Einzug eine Wohnungsgeberbestätigung für diese genaue Adresse in Frankfurt ausstellen? Get the reply in writing and check the City’s registration guidance if the arrangement is unclear.',
      },
      {
        heading: 'Sublets need extra care',
        body:
          'Ask who will issue the Wohnungsgeberbestätigung. In a genuine sublet this can be the main tenant as the housing provider; if the provider is not the owner, the form must also identify the owner. Check the names of everyone moving in, the full address and the actual move-in date. Ask how to label the mailbox so official letters reach you.',
      },
      {
        heading: 'If the provider will not give you the confirmation',
        body:
          'Before booking, ask the Bürgeramt what applies if the provider says it cannot issue the form. If you have already moved in and the provider refuses or cannot give you the confirmation in time, notify the registration office promptly. Do not pay for a stand-alone registration address you will not live at.',
      },
    ],
    links: [
      { label: 'Open the First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Prepare your rental application', href: '/blog/frankfurt-renter-packet-checklist-newcomers' },
      { label: 'Federal registration rules: confirmation from the housing provider (§ 19 BMG)', href: 'https://www.gesetze-im-internet.de/bmg/__19.html' },
      { label: 'Federal registration rules: temporary-stay exceptions (§ 27 BMG)', href: 'https://www.gesetze-im-internet.de/bmg/__27.html' },
      { label: 'Federal registration rules: commercial accommodation (§ 29 BMG)', href: 'https://www.gesetze-im-internet.de/bmg/__29.html' },
      { label: 'City of Frankfurt: confirmation from the landlord', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/confirmation-from-the-landlord' },
    ],
  },
  {
    slug: 'frankfurt-renter-packet-checklist-newcomers',
    title: 'Frankfurt Rental Application Checklist for Newcomers',
    description:
      'What to send at each stage of a Frankfurt apartment application, what to keep private, and a German viewing request you can copy.',
    category: 'Housing',
    date: '2026-04-16',
    updatedAt: '2026-12-14',
    readingTime: '5 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Rental application documents on a desk',
    sections: [
      {
        heading: '1. First contact: ask for a viewing',
        body:
          'Give your name, how to reach you and when you can view the flat. You can mention your preferred move-in date and household size to help the landlord check the fit. Do not attach your passport, bank statements, salary slips or a full credit report to a first message.',
      },
      {
        heading: 'Copy this German viewing request',
        body: `Guten Tag,

ich interessiere mich für die Wohnung in [Straße oder Stadtteil] und würde sie gern besichtigen. Ein Einzug wäre für mich ab dem [Datum] möglich. Ich ziehe mit [Anzahl] Person(en) ein. Haben Sie in den nächsten Tagen einen Besichtigungstermin frei?

Vielen Dank und freundliche Grüße
[Name]`,
      },
      {
        heading: '2. At the viewing: check the cost and the paperwork',
        body:
          'Ask what the Warmmiete includes, especially heating, electricity and any extra fees. Ask when you can move in and who will issue the Wohnungsgeberbestätigung. After the viewing, if you want to apply, ask what information the landlord needs and where you can share it securely.',
      },
      {
        heading: '3. When you are selected: share only what is needed',
        body:
          'Prepare income evidence in advance but do not send it with every application. Once the landlord has chosen you and needs to verify affordability, ask which proof they will accept. Redact unrelated transactions and other details they do not need. If you do not have a German SCHUFA record yet, ask whether an employer confirmation showing start date and salary would work. The landlord may not accept the substitute.',
      },
      {
        heading: 'Before you transfer money',
        body:
          'Verify the provider’s identity and authority to rent the flat. Read the contract, check the deposit and payment dates, and make sure the payment details match the verified landlord or agent. Treat requests to pay for a viewing or send money before you can verify the flat as warning signs.',
      },
    ],
    links: [
      { label: 'Use the Frankfurt housing guide', href: '/apartments' },
      { label: 'Check whether you can register from temporary housing', href: '/blog/anmeldung-temporary-housing-frankfurt' },
      { label: 'Open the First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'German data protection authorities: what landlords can ask at each stage', href: 'https://www.datenschutzkonferenz-online.de/media/oh/OH_Einholung_von_Selbstauskuenften_Mietinteressenten_V2.pdf' },
    ],
  },
  {
    slug: 'tax-id-did-not-arrive-after-anmeldung',
    title: 'Tax ID (Steuer-ID) did not arrive after Anmeldung? What to do next',
    description:
      'Troubleshooting a German tax ID letter that never arrived after registering in Frankfurt: mailbox and address checks, requesting it again from the BZSt, how long it takes, and how to handle payroll in the meantime.',
    category: 'Tax',
    date: '2026-04-16',
    updatedAt: '2026-12-24',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Tax letter and paperwork',
    sections: [
      {
        heading: 'How long to wait',
        body: 'The tax ID letter normally arrives two to four weeks after your Anmeldung. Around the turn of the year and in busy periods it can take longer. After about four weeks, check the points below. The Federal Central Tax Office (BZSt) asks you to request the number again if no letter has arrived within three months of your first registration in Germany.',
      },
      {
        heading: 'Check your mailbox label',
        body: 'The letter is sent by post to your registered address, and post carriers in Germany only deliver if the name on the letter matches a name on the mailbox. This is the most common problem in sublets, shared flats, serviced apartments and c/o addresses. Put your full name, spelled exactly as on your registration certificate, on the mailbox and doorbell. If you live c/o someone, make sure the c/o line was included in your registration.',
      },
      {
        heading: 'Check the registered address',
        body: 'Compare your registration certificate (Meldebescheinigung) with your actual address: street, house number, apartment or floor details, postal code and the spelling of your name. If something is wrong, ask the Bürgeramt to correct the registration first, otherwise a new letter will go to the same wrong address.',
      },
      {
        heading: 'Request the tax ID again',
        body: 'If three months have passed, use the online form on the website of the Federal Central Tax Office (Bundeszentralamt für Steuern, BZSt) to request your tax ID. You enter your name, date of birth and registered address. The number is sent again by post to your registered address, usually within a few weeks. The BZSt does not give it out by phone or email. If you have lived in Germany before, your tax ID is still the same: look for it on an old tax assessment or annual wage tax certificate (Lohnsteuerbescheinigung) first.',
      },
      {
        heading: 'If you have moved since registering',
        body: 'If you moved and registered your new address, the letter may have gone to the old one. Ask the people at your old address or your previous landlord to forward post, and set up a forwarding order (Nachsendeauftrag) with Deutsche Post for future letters. Then request the tax ID again so it goes to your current registered address.',
      },
      {
        heading: 'Payroll while you wait',
        body: 'Tell HR that you registered and are waiting for the letter, and give them the date of your Anmeldung. Without the tax ID, your employer may have to withhold tax in class VI, which means much lower net pay. Once you give them the number, the payroll is corrected, and any tax withheld too much during the year is either corrected by your employer or refunded through your tax return.',
      },
      {
        heading: 'When to ask for help',
        body: 'If two requests have failed, ask the BZSt or your local tax office what is holding it up. A tax advisor can also help if your payroll has been running in the wrong tax class for several months.',
      },
    ],
    links: [
      { label: 'BZSt: request your tax ID again (in German)', href: 'https://online.portal.bzst.de/SharedDocs/Leistungsbeschreibung/DE/erneute_mitteilung_der_ID-Nr.html' },
      { label: 'What the tax ID is and when it arrives', href: '/blog/tax-id-after-anmeldung-germany' },
      { label: 'German tax classes explained', href: '/blog/german-tax-class-frankfurt-expats' },
      { label: 'Read the Anmeldung checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'Ask the tax forum', href: '/forum/tax' },
      { label: 'Find tax consultants', href: '/directory/tax-advisors-frankfurt' },
    ],
  },
  {
    slug: 'open-german-bank-account-frankfurt-expats',
    title: 'How to open a German bank account as a foreigner',
    description:
      'Documents you need, opening an account before Anmeldung, online or branch banks, and your legal right to a basic account if a bank says no.',
    category: 'Banking',
    date: '2026-04-17',
    updatedAt: '2026-12-24',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Bank card and financial paperwork on a desk',
    sections: [
      {
        heading: 'Do you need a German account?',
        body: 'A current account (Girokonto) makes daily life easier. Your salary, rent, health insurance and phone contract usually run through it, mostly by direct debit. An account from another EU country can work too: under EU payment rules, a payer or payee generally may not refuse a reachable account solely because its IBAN is from another EU Member State. In practice some still do, and a German IBAN avoids the argument.',
      },
      {
        heading: 'Can you open one before Anmeldung?',
        body: 'Sometimes. Many traditional banks want to see your registration certificate (Meldebescheinigung). Some online banks accept a passport and a German address where you can receive post. Check two things first: whether the bank accepts your nationality\'s passport for online identification, and whether your name is on the letterbox, because cards and PINs often arrive by post.',
      },
      {
        heading: 'Documents to have ready',
        body: 'Most banks ask for:\n\n- Your passport or EU identity card\n- Your residence permit or visa, if you need one\n- Your registration certificate, if you already have it\n- Your tax ID, or a promise to send it later\n- Your tax numbers from other countries where you are taxed\n- An employment contract or payslip, especially if you want an overdraft or credit card',
      },
      {
        heading: 'Online bank or branch?',
        body: 'Online banks are quick to open and often free, with an app in English. They suit you if you mainly need a card and transfers. A savings bank (Sparkasse), cooperative bank (Volksbank) or large commercial bank costs more, but gives you a branch, easier cash deposits and someone to talk to about a mortgage. Many newcomers start online and add a second account later.',
      },
      {
        heading: 'Fees and cards to compare',
        body: 'Look beyond the monthly fee. Check whether it is only waived above a certain monthly income, what cash withdrawals cost, and which card you get. Some shops and offices still take only cash or the German Girocard, so a Visa or Mastercard debit card alone can be a problem. Also check the interest rate for overdrafts, which is often high.',
      },
      {
        heading: 'Your right to a basic account',
        body: 'Everyone who is legally in the EU has the right to a basic account (Basiskonto) in Germany. That includes people without a fixed address and asylum seekers. The bank must offer it within ten business days of your complete application. It does not depend on your credit history. You can pay in and withdraw cash, make transfers and pay by card, but you do not normally get an overdraft.',
      },
      {
        heading: 'If a bank refuses you',
        body: 'Banks can reject a normal account without giving much of a reason, for example because you have no credit history in Germany. In that case, apply in writing for a basic account, using the official form that every bank has to provide. A bank can only refuse that for reasons set out in law, such as when you already have a usable account in Germany. If it still refuses, you can complain to the financial regulator BaFin free of charge.',
      },
      {
        heading: 'Is your money safe?',
        body: 'By law, deposits at banks in Germany are protected up to €100,000 per person and bank if the bank fails. Banks based in other EU countries have the same level of protection through their home country. Some payment apps are not banks and protect your money in a different way, so check before you keep large sums there.',
      },
      {
        heading: 'After you open the account',
        body: 'Give your new IBAN to your employer, landlord and health insurer. Never share a PIN or TAN, even with someone who says they work for your bank. When you leave Germany, keep the account open until your deposit, final salary and tax refund have arrived.',
      },
    ],
    links: [
      { label: 'N26 vs Wise vs a traditional German bank', href: '/blog/n26-vs-wise-vs-german-bank-newcomers' },
      { label: 'SCHUFA explained for newcomers', href: '/blog/schufa-explained-newcomers-germany' },
      { label: 'First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Banking and financial support in Frankfurt', href: '/directory/banking-financial-advisors-frankfurt' },
      { label: 'Ask the banking forum', href: '/forum/banking' },
    ],
  },
  {
    slug: 'blue-card-appointment-document-checklist-frankfurt',
    title: 'EU Blue Card appointment in Frankfurt: document checklist and what to expect',
    description:
      'Documents to bring to your EU Blue Card or skilled worker appointment at the Frankfurt immigration office: passport, contract, degree recognition, health insurance, registration, plus timing, fees and collecting your residence card.',
    category: 'Visa',
    date: '2026-04-16',
    updatedAt: '2026-12-30',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Passport and travel documents',
    sections: [
      {
        heading: 'Before you book',
        body: 'If you entered Germany with a national visa for work, you have to apply for your residence permit (such as the EU Blue Card) at the Frankfurt immigration office (Ausländerbehörde) before the visa expires. Submit the application through the official channel before your current title expires; booking an appointment is not a substitute. Keep the confirmation of submission. Register your address first, as the immigration office normally needs your registration certificate.',
      },
      {
        heading: 'Core documents',
        body: 'Most appointments require: a valid passport, a recent biometric photo (now usually taken digitally, so check your appointment letter), the completed application form, your registration certificate (Meldebescheinigung), your signed employment contract, a job description or employer declaration (Erklärung zum Beschäftigungsverhältnis) if requested, proof of health insurance, and your current visa. Bring originals and one set of copies.',
      },
      {
        heading: 'Scans for the online application',
        body: 'Frankfurt takes the application online, and you can only send it once every requested document is uploaded. Prepare clear scans first. Besides the documents above, the city\'s list includes the employer certificate (Arbeitgeberbescheinigung), your lease and a bank statement showing your current rent. Apply before your permitted stay expires through the route relevant to your nationality and status.',
      },
      {
        heading: 'Degree and recognition',
        body: 'An EU Blue Card generally requires a recognised or comparable academic degree or a qualifying equivalent tertiary qualification. Certain IT professionals may qualify through relevant professional experience without a degree. Check the federal requirements for your route. Many people show this with an anabin database printout showing the university and degree as comparable, or with a statement of comparability (Zeugnisbewertung) from the Central Office for Foreign Education (ZAB). For regulated professions, such as doctors or engineers in some cases, you may also need a licence or recognition. Getting this sorted is the most common cause of delays.',
      },
      {
        heading: 'Salary and job details',
        body: 'The Blue Card has a minimum gross salary, with a lower threshold for shortage occupations and recent graduates. The thresholds change every January, so check the current figures before your appointment. Your contract, job title, salary, start date and employer details should be consistent across all documents. If anything changed after you got your visa, bring the updated contract and a short explanation.',
      },
      {
        heading: 'Family members',
        body: 'If your spouse and children apply at the same time, bring their passports, photos, registration, marriage and birth certificates (with translations or apostilles if requested) and proof of health insurance for each person. Spouses of Blue Card holders do not need to prove German language skills and may work.',
      },
      {
        heading: 'At the appointment',
        body: 'The officer checks your documents, takes your fingerprints and may ask questions about your job. If everything is in order, you get a confirmation and the electronic residence card (eAT) is ordered. If you applied in time, the existing residence title and its employment conditions may continue under section 81 of the Residence Act while a decision is pending. A Fiktionsbescheinigung documents your interim status; do not assume it authorises a new job. Confirm your employment permission with the authority.',
      },
      {
        heading: 'Fees and collecting the card',
        body: 'You pay a fee of around €100 for the residence permit, by card in most cases. The card is produced by the federal printing office and is usually ready after a few weeks. You receive a letter with a PIN for the card\'s online functions, and then collect the card in person.',
      },
      {
        heading: 'Verify current requirements',
        body: 'Requirements and thresholds change, and the Frankfurt immigration office publishes its own checklists. Check them before your appointment, and speak to an immigration lawyer if your case is unusual, such as a change of employer, a gap in employment, or a degree that is hard to classify.',
      },
    ],
    links: [
      { label: 'Federal EU Blue Card requirements', href: 'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card' },
      { label: 'Frankfurt: submit an application', href: 'https://frankfurt.de/auslaenderangelegenheiten/ich-moechte-einen-antrag-stellen' },

      { label: 'EU Blue Card in Frankfurt: full guide', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'Residence permit appointments in Frankfurt', href: '/blog/residence-permit-appointment-frankfurt' },
      { label: 'Permanent residence after a Blue Card', href: '/blog/permanent-residence-germany-basics' },
      { label: 'Ask the visa forum', href: '/forum/visa' },
      { label: 'Browse legal and visa help', href: '/directory/immigration-lawyers-frankfurt' },
      { label: 'Open the First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
    ],
  },
  {
    slug: 'anmeldung-frankfurt-checklist',
    title: 'Anmeldung Frankfurt: address registration checklist',
    description:
      'New to Frankfurt? Check the two-week deadline, required original documents, landlord confirmation, online options and free Bürgeramt registration.',
    category: 'Bureaucracy',
    date: '2026-04-15',
    updatedAt: '2026-12-30',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Frankfurt skyline at dusk',
    sections: [
      {
        heading: 'Do I need Anmeldung, and when?',
        body: 'If you move into a home in Germany and are required to register, the usual deadline is two weeks after moving in (§ 17 BMG). There are limited exceptions for temporary stays (§ 27 BMG), so ask the Citizens’ Office if your accommodation is unclear. Registration helps with tax and other administrative steps; it does not by itself give you a residence permit or work authorisation.',
      },
      {
        heading: 'Step 1: ask for your Wohnungsgeberbestätigung',
        body: 'Get the housing provider’s confirmation of your actual move-in date, address and the people moving in. A valid sublet can be confirmed by the main tenant if they are the housing provider; the owner must also be named if different from the issuer. A rental contract alone is not enough. If the confirmation is late or refused, notify the Bürgeramt promptly rather than waiting beyond the deadline.',
      },
      {
        heading: 'Step 2: prepare the registration form',
        body: 'Use the city’s official registration form. Enter names as on your passport, the move-in date and address. If you have previously lived in Germany and are moving from abroad, give the city your last registered German address as well as the country you moved from. Give accurate information about religious affiliation; the form is not a way to opt out of an existing church-tax obligation.',
      },
      {
        heading: 'Step 3: bring original documents',
        body: 'Bring original ID or passport for each person being registered, the original housing provider confirmation, the completed form where required and your electronic residence title if available. Depending on your household, the office may request marriage or birth certificates, including a birth certificate for a child who has no ID yet. Frankfurt generally requires translations of foreign documents by a translator authorised for German courts and authorities. Check the official document list for your situation; phone photos alone are not a substitute for originals.',
      },
      {
        heading: 'Step 4: choose an appointment or walk-in',
        body: 'Use Frankfurt’s official appointment service. The main Citizens’ Offices normally accept walk-ins on Mondays and Wednesdays, but smaller branches need an appointment. Any Frankfurt location can handle your Anmeldung. Check current hours, including public-holiday changes. If you cannot get a slot within two weeks, keep evidence of your attempts and contact the office about how to register in time.',
      },
      {
        heading: 'Can I register online or use a representative?',
        body: 'Use the official online residence registration service to check if you qualify for the digital process. It covers certain main or sole residence moves and has identity requirements; not every person arriving from abroad can use it. The city also provides for representation with a written authorisation and the required original documents. Check the exact requirements before sending someone on your behalf.',
      },
      {
        heading: 'Step 5: check the address details',
        body: 'Your name, street, house number, postal code and move-in date must match on the form and the landlord confirmation. Small differences, such as a missing apartment number or a different spelling of your name, can slow down the appointment or cause letters to go astray later.',
      },
      {
        heading: 'Step 6: at the appointment',
        body: 'The appointment usually takes only a few minutes. The clerk checks your documents, enters your details and prints your registration certificate (Meldebescheinigung). Anmeldung is free. Check the certificate for spelling mistakes before you leave.',
      },
      {
        heading: 'After registration: check the next steps',
        body: 'Keep the official registration confirmation (Meldebestätigung) and make a secure copy. If this is your first registration in Germany, a tax identification number is normally assigned and sent by post; if you already have one, it remains the same. You can show the confirmation when an organisation needs evidence of your address. Bank account requirements vary. If you need a residence permit, follow the immigration office’s official application process before your current title expires; an appointment booking alone is not an application.',
      },
    ],
    links: [
      { label: 'Official Frankfurt registration service and forms (German)', href: 'https://frankfurt.de/leistungen/Umzug-8958631/Abmeldungen-Ummeldungen-Anmeldungen-8958634/Anmeldung-einer-Wohnung' },
      { label: 'Federal Registration Act: two-week deadline (§ 17 BMG)', href: 'https://www.gesetze-im-internet.de/bmg/__17.html' },
      { label: 'Federal Registration Act: temporary-stay exceptions (§ 27 BMG)', href: 'https://www.gesetze-im-internet.de/bmg/__27.html' },
      { label: 'Online residence registration: check eligibility', href: 'https://wohnsitzanmeldung.gov.de/' },
      { label: 'Bank account options in Germany', href: '/blog/open-german-bank-account-frankfurt-expats' },
      { label: 'Landlord confirmation explained', href: '/blog/wohnungsgeberbestaetigung-explained' },
      { label: 'Booking a Bürgeramt appointment', href: '/blog/buergeramt-appointment-frankfurt' },
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'Frankfurt First 30 Days Checklist', href: '/frankfurt-first-30-days-checklist' },
      { label: 'Temporary housing and Anmeldung', href: '/blog/anmeldung-temporary-housing-frankfurt' },
      { label: 'City of Frankfurt: registration of residence', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/registration-of-residence' },
      { label: 'City of Frankfurt: confirmation from the landlord', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/confirmation-from-the-landlord' },
      { label: 'City of Frankfurt: appointments', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/appointment-service' },
    ],
  },
  {
    slug: 'frankfurt-apartment-search-first-month',
    title: 'Finding an apartment in Frankfurt: a step-by-step plan for your first month',
    description:
      'How to find a rental apartment in Frankfurt as a newcomer: where to search, what to prepare, how viewings work, rent and deposit rules, agent fees, and what to check in the lease before you sign.',
    category: 'Housing',
    date: '2026-04-15',
    updatedAt: '2026-12-30',
    readingTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Apartment building facade',
    sections: [
      {
        heading: 'Expect a competitive market',
        body: 'Frankfurt\'s rental market is tight, especially for well-located one and two-room flats. Good flats often get dozens of applications within a day. Plan for the search to take several weeks to a few months, and arrange temporary housing so you are not forced to accept the first flat you see.',
      },
      {
        heading: 'Where to search',
        body: 'Most flats are listed on ImmoScout24 and Immowelt, with more on Kleinanzeigen and local housing company websites. Furnished and short-term flats appear on specialist portals and on WG-Gesucht, which also lists rooms in shared flats. Set up instant alerts with your budget and districts, and reply quickly: being among the first applicants matters.',
      },
      {
        heading: 'Know the rent terms',
        body: 'Listings show cold rent (Kaltmiete), which is the rent without running costs, and warm rent (Warmmiete), which adds advance payments for heating and building costs (Nebenkosten). Electricity is usually extra. Compare flats by warm rent plus electricity. Frankfurt is covered by the rent brake (Mietpreisbremse), which limits rent in new contracts to roughly 10% above the local comparison rent, with exceptions such as new builds and extensively modernised flats.',
      },
      {
        heading: 'Prepare your renter packet',
        body: 'Prepare your documents privately, but share only what is needed at each stage. For a viewing, provide contact and identification details; showing ID if necessary is different from sending a copy. For an application for a specific flat, provide only relevant information. After the landlord selects you, share necessary proof of income or creditworthiness through a verified channel and redact unrelated details. Do not send a bundle of sensitive documents to unknown listings.',
      },
      {
        heading: 'Viewings',
        body: 'Treat a viewing like a short interview. Arrive on time and ask about the warm rent, deposit, move-in date, minimum term, heating type and what stays in the flat, such as the kitchen. Many flats come without a fitted kitchen, and the previous tenant may offer to sell theirs. If you decide to apply, send only the information appropriate to that stage.',
      },
      {
        heading: 'Deposit and agent fees',
        body: 'The deposit (Kaution) can be at most three months\' cold rent. You can pay it in three monthly instalments, the first at the start of the tenancy. The landlord must keep it separate from their own money. If the landlord hired the agent, the landlord pays the agent fee, not you. Never pay a deposit or reservation fee before you have seen the flat and signed a lease.',
      },
      {
        heading: 'Read the lease before signing',
        body: 'Check the rent, the Nebenkosten advance, the deposit, the start date, the notice period (usually three months for tenants), any minimum term or waiver of notice, stepped rent (Staffelmiete) or index-linked rent (Indexmiete), rules on decorating when you move out, and what furniture or appliances are included. Ask for an English translation or help if your German is limited.',
      },
      {
        heading: 'Move-in and registration',
        body: 'At handover, record the state of the flat in a handover protocol with photos, and note meter readings. Then ask the landlord for the landlord confirmation (Wohnungsgeberbestätigung) and register your new address within two weeks.',
      },
    ],
    links: [
      { label: 'What to check when you receive the keys', href: '/blog/apartment-handover-checklist-germany-frankfurt' },
      { label: 'German data protection authorities: rental application guidance', href: 'https://www.datenschutzkonferenz-online.de/media/oh/OH_Einholung_von_Selbstauskuenften_Mietinteressenten_V2.pdf' },

      { label: 'Renter packet checklist', href: '/blog/frankfurt-renter-packet-checklist-newcomers' },
      { label: 'Apartment viewing checklist', href: '/blog/frankfurt-apartment-viewing-checklist' },
      { label: 'Warm rent vs cold rent', href: '/blog/warm-rent-cold-rent-germany' },
      { label: 'Avoiding rental scams', href: '/blog/avoiding-rental-scams-frankfurt' },
      { label: 'Temporary housing in Frankfurt', href: '/blog/temporary-housing-frankfurt-new-arrivals' },
    ],
  },
  {
    slug: 'german-tax-class-frankfurt-expats',
    title: 'German tax classes (Steuerklassen) explained for expats: I to VI and how to change yours',
    description:
      'What the six German tax classes mean, which one you get as a single, married or second-job employee, how the III/V and factor options work for couples, and how to change your tax class in Frankfurt.',
    category: 'Tax',
    date: '2026-04-15',
    updatedAt: '2026-12-18',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Calculator and financial paperwork',
    sections: [
      {
        heading: 'What a tax class does',
        body: 'Your tax class (Steuerklasse) tells your employer how much wage tax (Lohnsteuer) to withhold from your salary each month. It is only a withholding setting: your real tax bill is worked out over the whole year, and if too much or too little was withheld, the annual tax return evens it out. Your employer gets your tax class automatically from the tax office\'s ELStAM database once you give HR your tax ID and date of birth.',
      },
      {
        heading: 'The six tax classes at a glance',
        body: 'Class I is for single, divorced or separated people. Class II is for single parents who live alone with at least one child they receive child benefit for, and gives an extra allowance. Classes III, IV and V are for married couples and registered partners who both live in Germany (or in some EU cases, see below). Class VI applies to a second or further job, where withholding is highest because no allowances are given.',
      },
      {
        heading: 'Married couples: IV/IV, III/V or the factor method',
        body: 'After you marry and both partners are registered in Germany, you are both put in class IV automatically. IV/IV suits couples with similar salaries. III/V suits couples with very different salaries: the higher earner takes III and pays less tax each month, the lower earner takes V and pays more. The factor method (IV with factor) spreads withholding closer to the real annual tax and avoids big back payments. If you choose III/V or the factor method, you must file a tax return every year. The government has decided to replace the III/V combination with the factor method from 2030.',
      },
      {
        heading: 'If your spouse lives abroad',
        body: 'If your spouse does not live in Germany, you are normally taxed in class I. If your spouse lives in another EU or EEA country and almost all of your joint income is taxed in Germany, you may be able to apply for joint treatment and class III. Ask the tax office or an advisor if this applies to you, because it can make a big difference to your monthly pay.',
      },
      {
        heading: 'Second jobs and side income',
        body: 'A second employment contract is taxed in class VI, which takes a large share of that salary. Part of it usually comes back with your tax return. Minijobs up to the minijob earnings limit are normally taxed at a flat rate paid by the employer and do not need class VI. Freelance side income is not taxed through payroll at all: you declare it in your tax return and may have to make advance payments.',
      },
      {
        heading: 'How to change your tax class',
        body: 'Married couples can apply to change their tax class combination with the form for a change of tax class (Antrag auf Steuerklassenwechsel bei Ehegatten), online through ELSTER or on paper at the Frankfurt tax office. Since 2020 you can change more than once a year. The change applies from the month after the application. Changes such as marriage, divorce or a child are often passed on to the tax office through your registration at the Bürgeramt, but check your payslip to make sure the new class has been applied.',
      },
      {
        heading: 'Other details on your payslip',
        body: 'Besides the tax class, ELStAM also holds your church tax status and child allowances. If you registered a religion at your Anmeldung you pay church tax, which is 9% of your wage tax in Hesse. Check the first payslips carefully: a wrong tax class or missing tax ID is easy to fix early and annoying to correct later.',
      },
      {
        heading: 'When to get professional advice',
        body: 'Get help from a tax advisor (Steuerberater) or an income tax help association (Lohnsteuerhilfeverein) if you have income from abroad, stock compensation, a spouse abroad, rental income, self-employment, or you moved to Germany part-way through the year. These situations often mean a mandatory tax return and choices that change how much tax you pay.',
      },
    ],
    links: [
      { label: 'Tax return with ELSTER', href: '/blog/german-tax-return-expats-elster-how-to' },
      { label: 'Tax return deadlines', href: '/blog/german-tax-return-deadlines' },
      { label: 'Church tax in Germany', href: '/blog/church-tax-germany-expats' },
      { label: 'Tax ID after Anmeldung', href: '/blog/tax-id-after-anmeldung-germany' },
    ],
  },

  /* ── CLUSTER 1: Anmeldung & Registration ──────────────────────────────── */
  {
    slug: 'wohnungsgeberbestaetigung-explained',
    title: 'Wohnungsgeberbestätigung: Frankfurt landlord form for Anmeldung',
    description:
      'Download the official Frankfurt landlord confirmation form. Find out who can sign, which details are required and what to do if the document is delayed.',
    category: 'Bureaucracy',
    date: '2026-04-10',
    updatedAt: '2026-12-30',
    readingTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Apartment building front door',
    sections: [
      {
        heading: 'What is the Wohnungsgeberbestätigung?',
        body: 'This is the housing provider’s confirmation that you actually moved into a home. When you are required to register, § 19 BMG requires the housing provider (Wohnungsgeber) or authorised representative to confirm your move within the two-week registration period. Frankfurt requires evidence of the move; your signed rental contract alone is not sufficient. The city provides a form below.',
      },
      {
        heading: 'Download the form and check these details',
        body: 'Use the City of Frankfurt PDF linked below. The required details are the name and address of the housing provider, the owner’s name if different, the property address, the actual move-in date and names of everyone required to register. The housing provider or authorised person signs the written confirmation; an owner moving into their own home can declare this themselves. The law also provides for electronic confirmations where supported by the authority.',
      },
      {
        heading: 'If you sublet',
        body: 'In a genuine sublet, the main tenant can be your housing provider (Wohnungsgeber) and sign the form. If the person signing does not own the flat, the form also has to name the owner. Agree on who will sign before you move in.',
      },
      {
        heading: 'Before and after moving in',
        body: 'Ask before signing a lease whether the provider will issue the confirmation after you move in. On move-in, request the signed document. Check every person’s name as on their ID, the full address, the date and the issuer. At an in-person appointment, bring the original. Never pay for a fictitious registration address: offering one without an actual or intended move is prohibited.',
      },
      {
        heading: 'If the form is late or refused',
        body: 'If the form has been refused or does not arrive in time, § 19(2) BMG requires you to notify the registration office promptly. Keep copies of your written requests and ask the Bürgeramt which steps to take. Do not invent a signature or substitute a rental agreement; the office can explain the procedure.',
      },
      {
        heading: 'Temporary or serviced housing',
        body: 'Short stays and commercial accommodation such as hotels can follow different registration rules, so do not assume the provider will issue the form. Before you book, ask in writing whether you will get a Wohnungsgeberbestätigung for that exact address after you move in.',
      },
      {
        heading: 'A short German request to your housing provider',
        body: 'You can write: Könnten Sie mir bitte nach dem Einzug die Wohnungsgeberbestätigung für die Anmeldung ausstellen? (Could you please issue the housing provider confirmation after I move in?) Include your actual move-in date and the names of the people moving in when requesting the form. Do not send sensitive identity documents to an unverified recipient.',
      },
    ],
    links: [
      { label: 'Official City of Frankfurt Wohnungsgeberbestätigung (PDF)', href: 'https://frankfurt.de/-/media/frankfurtde/service-und-rathaus/verwaltung/aemter-und-institutionen/buergeramt-statistik-wahlen/buergeraemter/pdf/meldewesen/wohnungsgeberbestaetigung.pdf' },
      { label: 'City of Frankfurt: housing provider confirmation', href: 'https://frankfurt.de/leistungen/Wohnen-und-Verbrauchen-8958652/Sonstiges-8958667/Wohnungsgeberbestaetigung' },
      { label: 'Federal Registration Act: provider confirmation (§ 19 BMG)', href: 'https://www.gesetze-im-internet.de/bmg/__19.html' },
      { label: 'Anmeldung checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'Registering from temporary housing', href: '/blog/anmeldung-temporary-housing-frankfurt' },
      { label: 'Bürgeramt appointments in Frankfurt', href: '/blog/buergeramt-appointment-frankfurt' },
      { label: 'City of Frankfurt: confirmation from the landlord', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/confirmation-from-the-landlord' },
    ],
  },
  {
    slug: 'buergeramt-appointment-frankfurt',
    title: 'Bürgeramt Frankfurt appointments: booking and walk-in days',
    description:
      'Book a Frankfurt Bürgeramt appointment on the official city portal. Find out when slots open, when walk-ins are available and what to bring for Anmeldung.',
    category: 'Bureaucracy',
    date: '2026-04-08',
    updatedAt: '2026-12-30',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Office reception desk',
    sections: [
      {
        heading: 'What the Bürgeramt does',
        body: 'The Bürgeramt is the city\'s citizens\' office. Newcomers mostly go there to register their address (Anmeldung), but it also handles re-registration after a move, deregistration when you leave, ID documents for German citizens, certificates of good conduct and registration certificates. Frankfurt has several Bürgerämter across the city.',
      },
      {
        heading: 'Book through the official appointment service',
        body: 'Open Frankfurt’s official appointment service linked below, choose the correct service (such as Anmeldung), indicate how many people need it and select a location and time. All services needed for each attending person must be booked in advance, according to the city. Keep the confirmation email and use its cancellation link if you cannot attend. You can also check whether your service is available online.',
      },
      {
        heading: 'Going without an appointment',
        body: 'The main Bürgerämter take walk-ins on Mondays and Wednesdays. On Tuesdays, Thursdays and Fridays you need an appointment, and the small branch offices in Fechenheim, Kalbach, Harheim and Nieder-Erlenbach only see people with one. Walk-in days are busiest just after opening, waits can be very long, and the office may stop giving out tickets early. Check the opening hours on frankfurt.de on the day, especially around public holidays.',
      },
      {
        heading: 'When do new appointments become available?',
        body: 'The city’s German-language appointment page says regular appointments open at 6:00 on working days for the corresponding day two weeks later. Extra appointments for urgent matters on the same day are released at 6:00, and the city also lists an additional Monday release around 8:00; check the current city page for the precise booking window. If none are available, submit your preferred appointment through the city booking system for an automatic email suggestion, or check another location. These are normal release times, not a guarantee of an appointment.',
      },
      {
        heading: 'Bring the originals for registration',
        body: 'For in-person Anmeldung, bring your original passport or national ID, original housing provider confirmation (Wohnungsgeberbestätigung), your electronic residence title if available and any other required forms or family documents. Check Frankfurt’s official document list for your household. Foreign certificates generally need an authorised translation. If you need help with German, the city recommends bringing someone who can interpret.',
      },
      {
        heading: 'If the two-week deadline is approaching',
        body: 'The usual deadline is two weeks from moving into a home where registration is required. If no appointment is available, check the main Citizens’ Offices for walk-in days or ask the office for the correct next step. Save your appointment confirmation or screenshots of attempts. An appointment booking does not itself register your address, and evidence of attempts does not automatically remove the legal deadline.',
      },
      {
        heading: 'If you urgently need a proof of address',
        body: 'Ask the person or organisation requesting the registration confirmation whether they will accept alternative evidence temporarily. An appointment confirmation is not registration. Do not rely on an address-registration appointment to preserve your right to stay or work; if you need to apply for a residence title, use the immigration office’s official channel before your existing title expires.',
      },
      {
        heading: 'At the counter',
        body: 'Arrive a few minutes early with all documents. The Anmeldung itself usually takes about ten minutes and is free of charge. You get your registration certificate straight away. Check the spelling of your name and address before you leave.',
      },
    ],
    links: [
      { label: 'Official Frankfurt appointment service and booking link (German)', href: 'https://frankfurt.de/service-und-rathaus/verwaltung/aemter-und-institutionen/buergeramt-statistik-und-wahlen/buergeraemter/terminservice' },
      { label: 'City of Frankfurt: registration documents', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/registration-of-residence' },
      { label: 'City of Frankfurt: Citizens\' Offices and opening hours', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/citizens-offices' },
      { label: 'Anmeldung checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'Landlord confirmation explained', href: '/blog/wohnungsgeberbestaetigung-explained' },
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
    ],
  },
  {
    slug: 'after-anmeldung-what-happens',
    title: 'What happens after Anmeldung? Your next steps in Frankfurt',
    description:
      'What to do after registering your address in Frankfurt: your registration certificate, the tax ID letter, the broadcasting fee letter, bank account, health insurance, employer paperwork, child benefit and your driving licence.',
    category: 'Bureaucracy',
    date: '2026-04-06',
    updatedAt: '2026-12-18',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Checklist and pen on a desk',
    sections: [
      {
        heading: 'Your registration certificate (Meldebescheinigung)',
        body: 'At the end of your Bürgeramt appointment you receive a registration certificate (Meldebescheinigung). It is your proof of address in Germany. Keep the original safe and scan it: banks, your employer, your health insurer, mobile and internet providers, and the immigration office may all ask for a copy.',
      },
      {
        heading: 'Your tax ID arrives by post',
        body: 'Within about two to four weeks the Federal Central Tax Office sends your 11-digit tax ID (Steuer-ID) to your registered address. Give it to your employer straight away so payroll uses your correct tax class. If it has not arrived after four weeks, request it again online.',
      },
      {
        heading: 'The broadcasting fee letter',
        body: 'A few weeks after registering, most households receive a letter about the broadcasting fee (Rundfunkbeitrag), which is charged per household, not per person. If someone in your flat already pays, you can register as a member of that household instead of paying twice. Do not ignore the letter: unpaid fees are collected with reminders and extra charges.',
      },
      {
        heading: 'Open a bank account',
        body: 'If you need a new account, check the bank’s identification and address requirements; registration does not guarantee account approval. An existing reachable EU account can generally be used for SEPA euro transfers and direct debits.',
      },
      {
        heading: 'Health insurance and your employer',
        body: 'Make sure your health insurer has your registered address and that your employer has your tax ID, social security number (sent by the pension insurance after you start work), health insurance details and bank account. Missing details are the most common reason for a delayed or wrong first salary.',
      },
      {
        heading: 'Family: child benefit',
        body: 'If you have children, you can apply for child benefit (Kindergeld) at the Family Benefits Office once you are registered and have tax IDs for yourself and your children. It is paid monthly per child and can be paid back for up to six months, so apply soon.',
      },
      {
        heading: 'Your driving licence',
        body: 'If you have a driving licence from outside the EU or EEA, it is usually valid in Germany for six months after you take up residence. After that you need a German licence. Depending on the country, you can exchange it or must take tests, so start the process early. Licences from EU and EEA countries remain valid.',
      },
      {
        heading: 'Residence permit and other appointments',
        body: 'If you need a residence permit, your registration certificate is one of the documents the immigration office asks for. Book that appointment as soon as you can, because waiting times in Frankfurt can be long. Your registration also lets you get a library card, a parking permit for residents and local services.',
      },
      {
        heading: 'When you move again',
        body: 'If you move within Germany, you must register your new address within two weeks. If you leave Germany, deregister (Abmeldung) at the Bürgeramt so that tax, broadcasting fee and other letters stop.',
      },
    ],
    links: [
      { label: 'Tax ID after Anmeldung', href: '/blog/tax-id-after-anmeldung-germany' },
      { label: 'Broadcasting fee (Rundfunkbeitrag)', href: '/blog/rundfunkbeitrag-german-broadcasting-fee-expats' },
      { label: 'Open a German bank account', href: '/blog/open-german-bank-account-frankfurt-expats' },
      { label: 'Kindergeld for expats', href: '/blog/kindergeld-child-benefit-germany-expats' },
      { label: 'Exchange your driving licence', href: '/blog/exchange-foreign-driving-licence-germany' },
    ],
  },
  {
    slug: 'tax-id-after-anmeldung-germany',
    title: 'German tax ID (Steuer-ID) after Anmeldung: when it arrives and what it is for',
    description:
      'How the German tax identification number works, when the letter arrives after you register in Frankfurt, why your employer needs it, where to find it later, and how it differs from the tax number (Steuernummer).',
    category: 'Bureaucracy',
    date: '2026-04-04',
    updatedAt: '2026-12-18',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Tax document and calculator',
    sections: [
      {
        heading: 'What the tax ID is',
        body: 'The tax identification number (Steuer-Identifikationsnummer, often called Steuer-ID or IdNr) is an 11-digit number that the Federal Central Tax Office (Bundeszentralamt für Steuern, BZSt) gives to everyone registered in Germany. It stays the same for life, even if you move, marry or leave Germany and come back. It is personal: married couples and children each have their own.',
      },
      {
        heading: 'How you get it',
        body: 'You do not apply for it. When you register your address (Anmeldung) at a Frankfurt Bürgeramt for the first time, the registration office sends your details to the BZSt, which creates your tax ID and sends it to your registered address by post. It usually arrives within two to four weeks. For security reasons it is only sent by letter, not by email or phone.',
      },
      {
        heading: 'Why you need it quickly',
        body: 'Your employer needs your tax ID and date of birth to fetch your tax class and other payroll data from the tax office\'s ELStAM database. Without it, your employer may have to withhold tax at the highest rate (class VI) for a while. You also need it for your tax return, for child benefit (Kindergeld), for opening some bank and investment accounts, and for any contact with the tax office.',
      },
      {
        heading: 'If it has not arrived after four weeks',
        body: 'Check that your name is on your mailbox and that the address on your registration certificate is correct, then request the number again with the BZSt online form. It is sent again by post to your registered address. Our separate troubleshooting guide covers the common reasons and what to tell your employer in the meantime.',
      },
      {
        heading: 'Where to find it later',
        body: 'If you lose the letter, your tax ID is printed on your payslips, on your annual wage tax certificate (Lohnsteuerbescheinigung) and on any tax assessment. Keep a copy of the original letter with your important documents.',
      },
      {
        heading: 'Tax ID vs tax number (Steuernummer)',
        body: 'The tax ID is permanent and issued once by the federal office. The tax number (Steuernummer) is issued by your local tax office (Finanzamt) when you first file a tax return or register as self-employed, and it can change if you move to an area served by a different tax office. Freelancers need the tax number on their invoices; employees often only get one with their first tax assessment.',
      },
      {
        heading: 'Tax ID vs other German numbers',
        body: 'Do not confuse the tax ID with your social security number (Sozialversicherungsnummer), which comes from the pension insurance once you start work, or your health insurance number on your health card. Your employer needs all three, so keep them together.',
      },
    ],
    links: [
      { label: 'Tax ID did not arrive? Troubleshooting', href: '/blog/tax-id-did-not-arrive-after-anmeldung' },
      { label: 'What happens after Anmeldung', href: '/blog/after-anmeldung-what-happens' },
      { label: 'German tax classes explained', href: '/blog/german-tax-class-frankfurt-expats' },
    ],
  },

  /* ── CLUSTER 2: Housing ───────────────────────────────────────────────── */
  {
    slug: 'frankfurt-apartment-viewing-checklist',
    title: 'Frankfurt apartment viewing checklist: what to check and ask',
    description:
      'Fifteen things to verify at every Frankfurt apartment viewing — from heating costs to basement rights — before you commit.',
    category: 'Housing',
    date: '2026-04-12',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Bright apartment interior',
    sections: [
      {
        heading: 'Documents to request at the viewing',
        body: 'Ask to see the Energieausweis (energy certificate) — it is legally required. Request the last three months of utility bills if the landlord claims warm rent is low. Ask for a copy of the Hausordnung (house rules) and the most recent annual Nebenkostenabrechnung (service charge settlement).',
      },
      {
        heading: 'Physical checks at the property',
        body: 'Check for signs of mould (Schimmel) around windows, in bathrooms, and on exterior walls. Run all taps to check water pressure. Check that windows open and seal properly. Test that all heating radiators work, especially in winter viewings. Note which way windows face — south-facing apartments get significantly more light in Frankfurt.',
      },
      {
        heading: 'Questions to ask the landlord or agent',
        body: 'Who manages maintenance requests? What is the notice period (typically three months in Germany)? What renovation obligations does the tenant have at end of tenancy? Are pets allowed? Is there basement or Keller storage? Is a parking space included or available at extra cost? What does the deposit cover?',
      },
      {
        heading: 'Red flags to watch for',
        body: 'Be cautious if the landlord pressures you to sign at the viewing. Check that the rental price matches current Frankfurt market rates — significantly below-market rents sometimes indicate hidden issues. Confirm the landlord\'s identity and ownership before any money changes hands.',
      },
    ],
  },
  {
    slug: 'warm-rent-cold-rent-germany',
    title: 'Warm rent vs cold rent (Warmmiete vs Kaltmiete) in Germany explained',
    description:
      'The difference between Kaltmiete and Warmmiete in Germany, what running costs (Nebenkosten) landlords can charge, how the annual service charge statement works, your rights to check it, and how to compare Frankfurt listings.',
    category: 'Housing',
    date: '2026-04-10',
    updatedAt: '2026-12-18',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Residential apartment building',
    sections: [
      {
        heading: 'Cold rent and warm rent',
        body: 'Cold rent (Kaltmiete or Nettokaltmiete) is the rent for the flat itself. Warm rent (Warmmiete) is cold rent plus monthly advance payments for running costs (Nebenkosten or Betriebskosten), usually including heating and hot water. Warm rent is what you transfer to the landlord each month, so always budget and compare flats by warm rent.',
      },
      {
        heading: 'What landlords can charge as running costs',
        body: 'Landlords can only pass on running costs that are listed in the lease and allowed by law. These include property tax, water and sewage, heating and hot water, lift, street cleaning and waste collection, building cleaning, garden care, shared lighting, chimney sweeping, building insurance and a caretaker. Repairs, maintenance and management costs cannot be passed on as running costs. Since July 2024, landlords can no longer charge cable TV fees through the running costs.',
      },
      {
        heading: 'What is not included',
        body: 'Electricity for your flat is almost never included: you choose a supplier and pay them directly. Internet, phone and the broadcasting fee (Rundfunkbeitrag) are also separate. In older buildings with gas heating in each flat, heating may be billed by the gas supplier rather than the landlord, which makes the warm rent in the listing look lower than it is.',
      },
      {
        heading: 'The annual service charge statement',
        body: 'Your monthly running cost payments are advances. Once a year the landlord sends a service charge statement (Nebenkostenabrechnung or Betriebskostenabrechnung) with the actual costs. If you paid too little, you pay the difference; if you paid too much, you get money back. The landlord must send it within 12 months of the end of the billing period, otherwise they usually cannot demand back payments. Heating and hot water must be billed largely by actual consumption.',
      },
      {
        heading: 'Checking the statement',
        body: 'You have the right to see the original bills and receipts behind the statement. Compare it with the previous year, check that the costs and the share allocated to your flat make sense, and that only allowed costs are included. You can object within 12 months of receiving it. Tenants\' associations (Mieterverein) in Frankfurt check statements for members, and errors are common.',
      },
      {
        heading: 'How much to expect',
        body: 'Running costs depend on the building, heating type and energy prices. As a rough guide, they often add around €2.50 to €3.50 per square metre per month on top of cold rent, so a 60 m² flat might have €150 to €210 in monthly advances. If the advances in a listing look very low, ask for the latest service charge statement, because a large back payment may follow.',
      },
      {
        heading: 'Comparing Frankfurt listings',
        body: 'Portals usually show cold rent and the running cost advance separately, and sometimes the warm rent as well. For a fair comparison, add cold rent, running costs including heating, and an estimate for electricity. Furnished and short-term flats often charge an all-inclusive rent (Pauschalmiete), which is simpler but usually more expensive, and there is no annual statement.',
      },
      {
        heading: 'Deposit and rent increases',
        body: 'The deposit is based on cold rent: at most three months\' cold rent. Rent increases also refer to cold rent, while the landlord can adjust the running cost advances after a statement shows they no longer match the actual costs.',
      },
    ],
    links: [
      { label: 'Apartment handover: printable bilingual record', href: '/blog/apartment-handover-checklist-germany-frankfurt' },
      { label: 'Check Frankfurt’s official rent index', href: '/blog/frankfurt-mietspiegel-rent-index-english' },
      { label: 'Finding an apartment in Frankfurt', href: '/blog/frankfurt-apartment-search-first-month' },
      { label: 'Apartment viewing checklist', href: '/blog/frankfurt-apartment-viewing-checklist' },
      { label: 'Broadcasting fee (Rundfunkbeitrag)', href: '/blog/rundfunkbeitrag-german-broadcasting-fee-expats' },
      { label: 'Internet and mobile contracts', href: '/blog/internet-mobile-contracts-germany-newcomers' },
    ],
  },
  {
    slug: 'temporary-housing-frankfurt-new-arrivals',
    title: 'Temporary housing in Frankfurt: serviced apartments, furnished flats and rooms for new arrivals',
    description:
      'Temporary housing options in Frankfurt for newcomers: serviced apartments, furnished flats, rooms in shared flats and employer housing, typical stay lengths, what to check, and whether you can register your address there.',
    category: 'Housing',
    date: '2026-04-08',
    updatedAt: '2026-12-18',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Furnished apartment living room',
    sections: [
      {
        heading: 'Why start with temporary housing',
        body: 'Most newcomers to Frankfurt rent somewhere temporary first. It gives you an address to register, time to learn the districts and the chance to attend viewings in person, which is often required for long-term flats. Plan for at least one to three months, because the long-term search often takes that long.',
      },
      {
        heading: 'Serviced apartments',
        body: 'Serviced apartments offer furnished flats with kitchen, wifi and cleaning, booked by the week or month. There is good supply in the city centre, Westend, Sachsenhausen and around the trade fair (Messe). They are convenient but the most expensive option. Monthly rates are usually much lower than nightly rates, so ask for a long-stay price.',
      },
      {
        heading: 'Furnished flats for one to twelve months',
        body: 'Furnished apartment agencies and portals offer flats for a few months up to a year, often used by people on project assignments. They cost more than an unfurnished long-term flat but less than a serviced apartment. Check the notice period and what is included: utilities, internet, broadcasting fee and final cleaning.',
      },
      {
        heading: 'Rooms in shared flats',
        body: 'A room in a shared flat (WG) is the cheapest temporary option and a quick way to meet people. WG-Gesucht lists many short-term rooms and sublets. Make sure the person offering the room is allowed to sublet it, and agree the terms in writing.',
      },
      {
        heading: 'Employer and relocation support',
        body: 'Many Frankfurt employers, especially in banking and consulting, pay for temporary housing for the first weeks or have agreements with serviced apartment providers. Ask HR before you book anything yourself.',
      },
      {
        heading: 'Can you register your address there?',
        body: 'To register (Anmeldung) you need a landlord confirmation (Wohnungsgeberbestätigung) for the place you live. Most serviced apartment and furnished flat providers issue one, but hotels and some short-term rentals do not. Since your tax ID, bank account and residence permit depend on registration, confirm before booking that you will get this document.',
      },
      {
        heading: 'What to check before booking',
        body: 'Check the total monthly cost including fees and deposit, the minimum and maximum stay, the notice period, whether you can extend, transport links to your workplace, and whether your name can be put on the mailbox so letters such as your tax ID reach you. Pay only through the platform or to a verified company account.',
      },
    ],
    links: [
      { label: 'Anmeldung in temporary housing', href: '/blog/anmeldung-temporary-housing-frankfurt' },
      { label: 'Finding an apartment in Frankfurt', href: '/blog/frankfurt-apartment-search-first-month' },
      { label: 'Avoiding rental scams', href: '/blog/avoiding-rental-scams-frankfurt' },
      { label: 'Landlord confirmation explained', href: '/blog/wohnungsgeberbestaetigung-explained' },
    ],
  },
  {
    slug: 'avoiding-rental-scams-frankfurt',
    title: 'Rental scams in Frankfurt: warning signs and how to protect yourself',
    description:
      'How to spot and avoid apartment rental scams in Frankfurt: the landlord-abroad trick, fake agents, deposit and key scams, the legal rules on deposits that protect you, and what to do if you were targeted.',
    category: 'Housing',
    date: '2026-04-06',
    updatedAt: '2026-12-18',
    readingTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Warning sign on a door',
    sections: [
      {
        heading: 'Why newcomers are targeted',
        body: 'Scammers know that people moving to Frankfurt are under time pressure, cannot easily view flats in person, and do not know the usual rules. They advertise attractive flats at low prices on the same portals real landlords use and ask for money before you have seen the flat or signed a lease.',
      },
      {
        heading: 'The most common scam patterns',
        body: 'The classic version: the rent is well below the local level, the landlord says they are abroad, and they offer to send the keys by courier or through a "booking service" after you transfer the deposit. Other versions are fake agents who ask for a viewing or reservation fee, sublets offered by someone who has no right to sublet, and copied listings that use photos from real flats. Once the money is sent, the contact disappears.',
      },
      {
        heading: 'Red flags',
        body: 'Be suspicious if the rent is far below comparable flats, the landlord cannot show the flat in person, you are asked to pay before a viewing or before signing, payment is requested by money transfer service, crypto or to a foreign account, the contact moves quickly from the platform to WhatsApp or email, the story involves a sick relative or a job abroad, or you are pushed to decide immediately.',
      },
      {
        heading: 'Rules that protect you',
        body: 'In Germany a deposit (Kaution) can be at most three months\' cold rent and you are allowed to pay it in three monthly instalments, with the first due at the start of the tenancy. There is no legal reason to pay anything before you have a signed lease. If the landlord hired an agent, the landlord pays the agent fee. Anyone asking for a "reservation fee" or a "key deposit" up front is a warning sign.',
      },
      {
        heading: 'Safety checks before you pay',
        body: 'View the flat in person, or ask a trusted friend to go for you, and meet the landlord or agent there. Ask for ID and compare the name with the lease and the bank account. Do a reverse image search of the listing photos and check the address on a map. Pay only by bank transfer to a German account in the landlord\'s name after signing, and keep all messages and documents.',
      },
      {
        heading: 'Using the platforms safely',
        body: 'Stay on established portals such as ImmoScout24, Immowelt and Kleinanzeigen, and keep the conversation on the platform\'s messaging system for as long as possible. Be extra careful with listings on social media groups. Most portals have a reporting button for suspicious listings.',
      },
      {
        heading: 'If you were targeted',
        body: 'Stop all contact and do not send more money, even if you are promised a refund. Report the listing to the platform and file a police report, either online through the Hessen police online station or at a police station in Frankfurt. If you paid by bank transfer, contact your bank immediately: sometimes a transfer can still be recalled.',
      },
    ],
    links: [
      { label: 'Finding an apartment in Frankfurt', href: '/blog/frankfurt-apartment-search-first-month' },
      { label: 'Apartment viewing checklist', href: '/blog/frankfurt-apartment-viewing-checklist' },
      { label: 'Renter packet checklist', href: '/blog/frankfurt-renter-packet-checklist-newcomers' },
    ],
  },

  /* ── CLUSTER 3: Tax & Salary ──────────────────────────────────────────── */
  {
    slug: 'freelancer-tax-basics-frankfurt',
    title: 'Freelancer taxes in Germany: registration, VAT and prepayments for Frankfurt expats',
    description:
      'How taxes work for freelancers and self-employed expats in Frankfurt: Freiberufler vs trade business, registering with the tax office, VAT and the small business rule, income tax prepayments, trade tax, bookkeeping and insurance.',
    category: 'Tax',
    date: '2026-04-14',
    updatedAt: '2026-12-18',
    readingTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Person working on laptop with coffee',
    sections: [
      {
        heading: 'Freelancer or trade business?',
        body: 'Germany separates liberal professions (Freiberufler) from commercial businesses (Gewerbe). Freiberufler include doctors, lawyers, tax advisors, architects, journalists, translators, teachers, artists and many engineers and IT consultants whose work is close to engineering. Most other self-employed work, such as trading goods, agencies or many marketing services, is a trade business. The difference matters: trade businesses must register at the trade office (Gewerbeamt) and can owe trade tax, Freiberufler do not. The tax office decides based on what you actually do.',
      },
      {
        heading: 'Check your residence permit first',
        body: 'If you are not an EU or EEA citizen, your residence permit must allow self-employment. A permit for employment does not automatically allow freelance work on the side. Ask the immigration office before you start, because working without permission can put your permit at risk.',
      },
      {
        heading: 'Registering with the tax office',
        body: 'Within a month of starting, register with your Frankfurt tax office (Finanzamt) by submitting the tax registration questionnaire (Fragebogen zur steuerlichen Erfassung) online through ELSTER. You estimate your income for the first two years, choose how you handle VAT, and receive a tax number (Steuernummer) for your invoices. If you work with clients in other EU countries, also apply for a VAT ID number (USt-IdNr).',
      },
      {
        heading: 'VAT and the small business rule',
        body: 'By default you charge 19% VAT (7% for some services) on your invoices, pay it to the tax office through regular VAT returns and can deduct VAT you paid on business costs. Since 2025, the small business rule (Kleinunternehmerregelung) lets you skip VAT if your turnover was no more than €25,000 in the previous year and stays at or below €100,000 in the current year. It makes invoicing simpler but you cannot reclaim VAT on purchases, and some business clients prefer suppliers who charge VAT.',
      },
      {
        heading: 'Income tax prepayments',
        body: 'Freelancers have no wage tax withheld, so the tax office sets quarterly income tax prepayments (Vorauszahlungen), due on 10 March, 10 June, 10 September and 10 December, based on your estimate or your last tax assessment. Put aside a share of every payment you receive, often 25 to 35% depending on your income, so the prepayments and any back payment after your tax return do not catch you out. If your income changes a lot, you can ask the tax office to adjust the prepayments.',
      },
      {
        heading: 'Trade tax',
        body: 'Trade businesses owe trade tax (Gewerbesteuer) on profit above an allowance of €24,500 per year for sole traders. The rate depends on the city, and Frankfurt\'s is among the higher ones in Germany. Sole traders can offset most of it against their income tax. Freiberufler do not pay trade tax.',
      },
      {
        heading: 'Bookkeeping and the annual return',
        body: 'Most freelancers can use a simple cash-basis profit calculation (Einnahmenüberschussrechnung, EÜR): income minus business expenses, filed with the form Anlage EÜR as part of your annual tax return, which is mandatory for the self-employed. Keep every invoice and receipt, number your invoices consecutively, and keep records for up to ten years. Deductible costs include equipment, software, a home office allowance, travel, training and professional insurance.',
      },
      {
        heading: 'Health insurance and pension',
        body: 'You must have health insurance as a freelancer. You can choose voluntary public insurance, where contributions depend on your income, or private insurance. Most freelancers are not required to pay into the state pension, but some groups are, such as teachers and certain care professions. Artists and publicists may be able to join the artists\' social insurance (Künstlersozialkasse), which pays part of their contributions.',
      },
      {
        heading: 'When to get a tax advisor',
        body: 'A tax advisor (Steuerberater) is worth it in the first year, when you choose your VAT status and set up your bookkeeping, and whenever you work with foreign clients, have both employment and freelance income, or are unsure whether you count as a Freiberufler. Advisor fees are a deductible business expense.',
      },
    ],
    links: [
      { label: 'Tax return deadlines', href: '/blog/german-tax-return-deadlines' },
      { label: 'Tax return with ELSTER', href: '/blog/german-tax-return-expats-elster-how-to' },
      { label: 'Content creator taxes', href: '/blog/content-creator-taxes-germany-expats' },
      { label: 'Public vs private health insurance', href: '/blog/public-vs-private-health-insurance-germany' },
    ],
  },
  {
    slug: 'german-tax-return-deadlines',
    title: 'German tax return deadlines 2026: when expats must file and what happens if you are late',
    description:
      'Tax return (Steuererklärung) deadlines in Germany for the 2025 tax year, the later deadline with a tax advisor, who has to file, late-filing penalties, and how far back you can claim a refund voluntarily.',
    category: 'Tax',
    date: '2026-04-12',
    updatedAt: '2026-12-18',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Calendar with deadline marked',
    sections: [
      {
        heading: 'Deadline if you file yourself',
        body: 'If you have to file a tax return and do it yourself, the deadline is 31 July of the following year. For the 2025 tax year that means 31 July 2026. If the date falls on a weekend or public holiday, it moves to the next working day. Most people file online through ELSTER, the tax office\'s free portal.',
      },
      {
        heading: 'Deadline with a tax advisor',
        body: 'If a tax advisor (Steuerberater) or an income tax help association (Lohnsteuerhilfeverein) prepares your return, you get much longer: until the end of February of the second year after the tax year. For 2025 that is 28 February 2027. The tax office can ask for a return earlier in individual cases, for example if you were late before.',
      },
      {
        heading: 'Who has to file',
        body: 'Filing is mandatory if, for example, you are self-employed or freelance, you had more than one employer at the same time (tax class VI), you are married and use tax classes III/V or the factor method, you received more than €410 in wage replacement benefits such as parental allowance, unemployment benefit or short-time work pay, or you had more than €410 of income that was not taxed through payroll, such as rental or foreign income. If the tax office sends you a request to file, you must file too.',
      },
      {
        heading: 'Filing voluntarily for a refund',
        body: 'If none of the mandatory reasons apply, filing is voluntary. It is often worth it: many employees get money back. You can file a voluntary return up to four years later, so returns for 2022 can still be filed until the end of 2026. Common deductions are commuting costs, the home office allowance, work equipment, training courses, job application costs, moving costs for a job-related move, and tax advisor fees.',
      },
      {
        heading: 'Moving to Germany during the year',
        body: 'In the year you arrive, you are only taxed in Germany for part of the year, but your foreign income can still affect your German tax rate (the progression clause). That is a common reason why a tax return is mandatory in your first year, and also a common reason for a refund, because too much tax was withheld during the months you worked in Germany. The same applies in the year you leave.',
      },
      {
        heading: 'What happens if you are late',
        body: 'If you are required to file and miss the deadline, the tax office can charge a late-filing surcharge (Verspätungszuschlag). For returns filed more than 14 months after the end of the tax year (or 19 months with an advisor) it is charged automatically: 0.25% of the assessed tax per month of delay, at least €25 per month. If you owe tax, interest can be added as well. If you expect to be late, ask the tax office for an extension before the deadline and give a reason.',
      },
      {
        heading: 'After you file',
        body: 'The tax office sends a tax assessment (Steuerbescheid), usually after a few weeks to a few months. Check it against your return. If something is wrong, you have one month from receipt to file an objection (Einspruch), which you can do through ELSTER. Refunds are paid to the bank account you gave in your return.',
      },
    ],
    links: [
      { label: 'Tax return with ELSTER: step by step', href: '/blog/german-tax-return-expats-elster-how-to' },
      { label: 'German tax classes explained', href: '/blog/german-tax-class-frankfurt-expats' },
      { label: 'Freelancer tax basics', href: '/blog/freelancer-tax-basics-frankfurt' },
    ],
  },
  {
    slug: 'church-tax-germany-expats',
    title: 'Church tax in Germany: who pays, how much and how to leave',
    description:
      'Who pays church tax in Germany, the 9% rate in Hesse, why your Anmeldung answer matters, and how to leave the church at a Frankfurt Bürgeramt.',
    category: 'Tax',
    date: '2026-04-10',
    updatedAt: '2026-12-24',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Frankfurt cathedral exterior',
    sections: [
      {
        heading: 'What church tax is',
        body: 'Church tax (Kirchensteuer) is a tax that some religious communities charge their members and the state collects for them. If you are employed, it comes off your salary automatically and appears on your payslip as KiSt or Kirchensteuer. If you are not a member, you do not pay it.',
      },
      {
        heading: 'How much it costs',
        body: 'In Hesse, including Frankfurt, church tax is 9% of your income tax. In Bavaria and Baden-Württemberg it is 8%. It is a share of your tax, not of your salary: if you pay €600 of income tax a month, church tax is about €54. If you have children, the calculation takes child allowances into account, which can lower it.',
      },
      {
        heading: 'Who has to pay',
        body: 'You pay if you belong to a community that collects the tax and you live in Germany. These are mainly the Catholic Church, the regional Protestant churches and some smaller communities, including some Jewish ones. Muslims, Hindus, Buddhists and Orthodox Christians usually do not pay, because most of their communities do not collect it.',
      },
      {
        heading: 'Your answer at Anmeldung matters',
        body: 'The registration form at the Bürgeramt asks for your religion. Your answer goes to the tax office, and your employer uses that information to deduct the tax. Answer truthfully, and read the form before you sign it. If the wrong religion was recorded, ask the Bürgeramt to correct it.',
      },
      {
        heading: 'Baptised abroad but not practising?',
        body: 'Membership does not depend on going to church. If you were baptised Catholic or Protestant in another country and never formally left, the church in Germany may still count you as a member. Writing "none" on the form does not end a membership. The church can check, and tax may be claimed for past years. If you are unsure about your status, get advice before you answer.',
      },
      {
        heading: 'How to leave the church in Frankfurt',
        body: 'In Frankfurt you declare that you are leaving (Kirchenaustritt) at a Bürgeramt, not at the registry office. You must have your main home in Frankfurt, go in person and bring your ID. The fee is €30. You can also do it in writing, but then your signature has to be certified by a notary or a local court. The city warns against websites that offer to do it for you, because they can add cost and delay.',
      },
      {
        heading: 'When the deductions stop',
        body: 'In Frankfurt, leaving in person takes effect at the end of the day you sign. Your employer is informed electronically through the tax system, so it can take a payslip or two to show. Keep the certificate you receive for good, because you may have to prove years later that you left. If too much was deducted, you can get it back through your tax return.',
      },
      {
        heading: 'Married couples with different religions',
        body: 'If only one of you is a church member, the church may charge a special contribution (besonderes Kirchgeld) when you file taxes together and the member earns little or nothing. It is based on your joint income and appears on your tax assessment, which often comes as a surprise. A tax adviser or income tax association can tell you whether it affects you.',
      },
      {
        heading: 'Before you decide',
        body: 'Church tax you pay counts as a special expense in your tax return, so it lowers your income tax a little. Leaving also has consequences beyond money: you may lose the right to a church wedding or to become a godparent, and some church-run employers expect membership. It is a personal decision, not only a financial one.',
      },
    ],
    links: [
      { label: 'Anmeldung in Frankfurt: checklist', href: '/blog/anmeldung-frankfurt-checklist' },
      { label: 'German tax classes explained', href: '/blog/german-tax-class-frankfurt-expats' },
      { label: 'How to file a German tax return', href: '/blog/german-tax-return-expats-elster-how-to' },
      { label: 'City of Frankfurt: leaving a church', href: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/deregistration-from-a-church' },
    ],
  },

  /* ── CLUSTER 4: Insurance & Healthcare ───────────────────────────────── */
  {
    slug: 'public-vs-private-health-insurance-germany',
    title: 'Private health insurance in Germany vs public: a 2026 guide for expats',
    description:
      'Who can get private health insurance (PKV) in Germany, what it costs compared with public cover (GKV), the 2026 income threshold, family cover, deductibles, pre-existing conditions and how hard it is to switch back.',
    category: 'Healthcare',
    date: '2026-04-15',
    updatedAt: '2026-12-24',
    readingTime: '10 min read',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Doctor consultation',
    sections: [
      {
        heading: 'The two systems',
        body: 'Germany has two parallel health insurance systems. Statutory health insurance (GKV, gesetzliche Krankenversicherung) covers around 74 million people through funds such as TK, AOK, Barmer and DAK. Private health insurance (PKV, private Krankenversicherung) is open to employees whose salary is above the Versicherungspflichtgrenze, to the self-employed and to civil servants. In 2026 that threshold is €77,400 a year (€6,450 a month), up from €73,800 in 2025.',
      },
      {
        heading: 'Who has to be in the public system',
        body: 'Employees earning more than €603 a month but less than the threshold are compulsorily insured in the GKV. If you earn above the threshold you can choose. A special rule helps newcomers: if you take your first job in Germany with a salary above the threshold, you are exempt from compulsory public insurance from the start. That gives you the choice between private cover and voluntary public cover from day one, and the choice is hard to undo, so take it slowly.',
      },
      {
        heading: 'GKV: what it costs',
        body: 'The general contribution rate is fixed by law at 14.6% of gross salary, shared between you and your employer. On top of that each fund charges its own Zusatzbeitrag, which is also shared. Comparison sites put the average across funds at around 3.4% in 2026, which brings the typical total to roughly 18%, but the rate differs by fund and has been rising, so check the current figure for the fund you pick. Contributions are only charged on income up to €69,750 a year (€5,812.50 a month), and benefits are standardised, so all funds cover the same core services.',
      },
      {
        heading: 'Family cover',
        body: 'Spouses and children may qualify for free statutory family cover (Familienversicherung) if they meet the eligibility rules. In 2026, the general limit for regular total income is €565 per month, or €603 per month for a family member with a Minijob. Ask your statutory insurer to confirm eligibility, especially if one parent has private cover. Private insurance works differently: each family member needs their own policy and their own premium, so a family changes the maths a lot.',
      },
      {
        heading: 'PKV: the private option',
        body: 'Private premiums depend on your age and health at entry, not on your income. Benefits can be better, with faster appointments and more choice, but premiums tend to rise with age and there is no free family cover. Returning to the public system is only possible in limited cases: if you are under 55 and your salary drops below the threshold, for example because you move to part-time or become unemployed. From age 55 a return is practically ruled out, so model the long-term cost before you commit.',
      },
      {
        heading: 'Who can get private health insurance in Germany',
        body: 'Three main groups can choose private health insurance: employees whose salary is above the Versicherungspflichtgrenze (€77,400 in 2026), self-employed people and freelancers at any income, and civil servants (Beamte), whose employer covers part of their costs through Beihilfe. Students can opt out of public insurance at the start of their studies, but that decision binds them for the whole degree. Everyone else on a normal salary stays in the public system.',
      },
      {
        heading: 'What private health insurance costs',
        body: 'There is no income-based rate in the PKV. Each insurer prices you individually by your age at entry, your health and the plan you pick: single or shared rooms in hospital, dental cover, and how high your deductible (Selbstbeteiligung) is. Part of each premium goes into ageing reserves (Altersrückstellungen) meant to dampen increases later in life, which is one reason young entrants are quoted low premiums. As an employee your employer pays half of the premium, capped at the maximum it would pay towards public insurance. Self-employed people pay the full premium themselves. Many plans refund some premiums (Beitragsrückerstattung) in years you make no claims.',
      },
      {
        heading: 'Pre-existing conditions and health questions',
        body: 'Private insurers ask detailed health questions, usually covering the last few years of treatment. Depending on your answers they can accept you normally, add a risk surcharge, exclude a condition, or refuse you. Answer completely and truthfully: wrong or missing answers can let the insurer cancel the contract or refuse to pay later. Public insurance never asks about your health and cannot refuse you if you qualify.',
      },
      {
        heading: 'Paying the doctor and getting reimbursed',
        body: 'With public insurance you show your card and the practice bills the fund. With private insurance you usually get an invoice yourself, pay it, and claim the money back from your insurer. Hospitals and expensive treatment are often billed directly. Doctors may charge private patients a higher rate under the official fee scale (GOÄ), which is one reason private patients can get appointments faster.',
      },
      {
        heading: 'If premiums become too high',
        body: 'Premiums often rise noticeably as you get older and medical costs grow. You have a legal right to switch to another plan with the same insurer (Tarifwechsel) and keep your ageing reserves, which can lower the premium. Every private insurer must also offer a basic plan (Basistarif) with public-level benefits, and a capped premium, for people who can no longer afford their plan. Switching to a different private insurer usually means losing most of your ageing reserves, so it is rarely worth it after the first few years.',
      },
      {
        heading: 'Before your first payroll',
        body: 'Your employer needs to know your insurer when you start, so decide before your first payroll run. If you join a public fund, it confirms your membership (Mitgliedsbescheinigung), and your employer may ask you for a copy. If you are unsure, do not commit to a long-term private policy on the strength of the first quoted premium. Ask for a comparison that reflects your family plans, how long you expect to stay in Germany, and the long-term cost.',
      },
      {
        heading: 'What changes on 1 January 2027',
        body: 'The Bundesrat approved two different limits for 2027. The general employee compulsory-insurance threshold (Versicherungspflichtgrenze) rises from €77,400 to €84,150 per year. The statutory health and long-term care contribution ceiling (Beitragsbemessungsgrenze) rises from €69,750 to €76,500 per year. The first helps determine whether an employee can choose private cover; the second caps the earnings on which statutory contributions are calculated. Ask your insurer or payroll team which rules apply to you before switching.',
      },
      {
        heading: 'What to consider as a Frankfurt expat',
        body: 'Ask yourself how long you plan to stay, whether you have dependants without their own income, where your salary sits against the threshold, and your health history. Most expats on mid-range salaries, or planning a family, find the public system simpler and cheaper overall. An independent broker can model both options for your situation.',
      },
    ],
    links: [
      { label: 'Federal Government: 2027 social insurance thresholds', href: 'https://www.bundesregierung.de/breg-de/suche/beitragsbemessungsgrenzen-2027-2454638' },
      { label: 'Federal Health Ministry: 2026 family insurance income limits', href: 'https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung' },
      { label: 'How to use your health insurance card', href: '/blog/how-to-use-health-insurance-card-germany' },
      { label: 'Life insurance in Germany', href: '/blog/term-life-insurance-risikolebensversicherung-germany-expats' },
      { label: 'Ask the healthcare forum', href: '/forum/healthcare' },
      { label: 'Open the First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
    ],
  },
  {
    slug: 'haftpflicht-insurance-germany',
    title: 'Personal liability insurance in Germany (Haftpflicht) explained',
    description:
      'What Privathaftpflicht covers, what it costs, how much cover to choose, and how rental damage, lost keys, children and claims are handled.',
    category: 'Insurance',
    date: '2026-04-13',
    updatedAt: '2026-12-24',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Handshake agreement',
    sections: [
      {
        heading: 'What personal liability insurance is',
        body: 'Private liability insurance (Privathaftpflichtversicherung) pays when you accidentally injure someone or damage their property. Under German law you have to pay for damage you cause through carelessness, and there is no upper limit. A spilled drink on a laptop is a small claim. A cycling accident that leaves someone unable to work can run into millions.',
      },
      {
        heading: 'Do you need it?',
        body: 'It is not required by law, but the German consumer advice centres (Verbraucherzentrale) say everyone should have it. Some landlords also ask about it when you apply for a flat. Of all the optional insurance in Germany, this is usually the one to sort out first, because it is cheap and covers a risk that could ruin you financially.',
      },
      {
        heading: 'What it costs and how much cover to choose',
        body: 'The consumer advice centres put a good, low-cost policy at roughly €50 to €80 a year. They recommend cover of at least €10 million for injury, property damage and financial loss, and say €50 million is better because it costs only a few euros more. Paying once a year is usually cheaper than paying monthly. An excess (Selbstbeteiligung) often saves too little to be worth it.',
      },
      {
        heading: 'What a good policy includes',
        body: 'Policies differ, so check the terms for these points:\n\n- Damage to your rented home (Mietsachschäden), with at least €500,000 of cover\n- Lost keys, both for your home and for work\n- Cover worldwide for stays of up to a year\n- Cover for when someone injures you or damages your property and cannot pay (Forderungsausfalldeckung)\n- Damage to things you have borrowed or rented, which is often an optional extra',
      },
      {
        heading: 'Singles, couples and children',
        body: 'A single policy covers only you. A family policy covers a spouse or a partner you live with, and usually your children until they finish their first training or degree. If you are not married, ask for your partner to be named in the policy. Children under seven are not legally liable for damage they cause, so look for a policy that covers it anyway if you want to avoid arguments with neighbours.',
      },
      {
        heading: 'What it does not cover',
        body: 'Damage you cause on purpose is excluded. Your own belongings are not covered either: that is what contents insurance (Hausratversicherung) is for. Cars need their own liability insurance, which is compulsory. Dog and horse owners need a separate policy, and freelancers may need professional liability insurance for their work.',
      },
      {
        heading: 'What to do when something happens',
        body: 'Tell your insurer straight away, take photos and keep the damaged item if you can. Do not admit fault in writing or pay anything before the insurer agrees, because this can put your cover at risk. The insurer checks whether the claim is justified. If it is not, the insurer rejects it for you and covers the cost of doing so. For used items it normally pays the current value, not the price of a new one.',
      },
      {
        heading: 'Taking out and cancelling a policy',
        body: 'You can usually sign up online in a few minutes. Before you rely on it, check the start date, who is covered and whether the documents are available in English. Contracts normally renew for another year unless you cancel in time, often three months before the end of the term. You can also cancel after a claim or a price increase.',
      },
    ],
    links: [
      { label: 'Finding an apartment in Frankfurt', href: '/blog/frankfurt-apartment-search-first-month' },
      { label: 'Occupational disability insurance for expats', href: '/blog/berufsunfaehigkeitsversicherung-disability-insurance-expats' },
      { label: 'Life insurance in Germany for expats', href: '/blog/term-life-insurance-risikolebensversicherung-germany-expats' },
      { label: 'Verbraucherzentrale: private liability insurance (German)', href: 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/private-haftpflichtversicherung-ein-absolutes-muss-fuer-alle-13891' },
    ],
  },
  {
    slug: 'mental-health-support-expats-frankfurt',
    title: 'Mental health support for expats in Frankfurt: therapy in English, costs and getting help fast',
    description:
      'How expats in Frankfurt can find mental health support: emergency and crisis numbers, how psychotherapy works on public and private insurance, finding an English-speaking therapist, costs, and online options.',
    category: 'Healthcare',
    date: '2026-04-11',
    updatedAt: '2026-12-18',
    readingTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Person sitting in a calming therapy room',
    sections: [
      {
        heading: 'If you need help now',
        body: 'In an emergency, or if you are thinking about harming yourself, call 112 or go to the nearest hospital emergency department. The Telefonseelsorge crisis line is free, anonymous and available around the clock on 0800 111 0 111 or 0800 111 0 222, mainly in German, with chat and email options online. For urgent but non-life-threatening help outside practice hours, call the medical on-call service on 116117.',
      },
      {
        heading: 'Why moving abroad can be hard',
        body: 'Moving to a new country means losing everyday support, dealing with a new language and bureaucracy, and often working long hours in a new job. Loneliness, anxiety, low mood and burnout are common among expats, and many wait too long to look for help because they do not know how the German system works. Getting support early is normal and usually shortens the problem.',
      },
      {
        heading: 'Psychotherapy on public health insurance',
        body: 'With public insurance (GKV) you can go directly to a licensed psychotherapist (psychologischer Psychotherapeut) or a psychiatrist without a referral. You start with a first consultation (psychotherapeutische Sprechstunde), then a few trial sessions, and then the therapist applies to your insurer for longer therapy. Waiting lists for covered therapy are often long. The appointment service of the doctors\' association (116117 or online) can arrange a first consultation within a few weeks.',
      },
      {
        heading: 'If no covered therapist has a place',
        body: 'If you cannot find a therapist with a public insurance licence within a reasonable time, you can ask your insurer to cover therapy with a private therapist (Kostenerstattungsverfahren). You usually need a confirmation from a first consultation that therapy is necessary and a record of the therapists you contacted who had no place. Ask your insurer for its process before you start, because approval is not automatic.',
      },
      {
        heading: 'Private insurance and self-pay',
        body: 'Private insurance plans cover psychotherapy to very different degrees: some cover a set number of sessions, some need approval first, and some exclude it. Check your policy before booking. If you pay yourself, sessions with a licensed therapist usually cost around €100 to €150, and coaches or counsellors without a therapy licence may charge less but cannot treat mental illness.',
      },
      {
        heading: 'Finding an English-speaking therapist',
        body: 'Frankfurt has many therapists who work in English and other languages. Directories such as the one run by the doctors\' association (Arztsuche) and Psychology Today let you filter by language. Your GP, your company\'s employee assistance programme, international community groups and university counselling services are also good sources of recommendations. In the first session, check the therapist\'s qualification and whether your insurance covers them.',
      },
      {
        heading: 'Online options',
        body: 'Online therapy can bridge the waiting time. Some German digital health apps (DiGA) for depression, anxiety or sleep problems can be prescribed by a doctor or therapist and are then paid for by public insurance. International platforms offer video therapy in English but are usually self-pay. If you keep a therapist from your home country, check that they are allowed to treat clients who live in Germany.',
      },
      {
        heading: 'Support at work',
        body: 'If you are signed off sick by a doctor, your employer pays your full salary for up to six weeks and your employer is not told the diagnosis. Many Frankfurt employers also offer a free, confidential employee assistance programme with counselling sessions. Ask HR or check your intranet.',
      },
    ],
    links: [
      { label: 'Using your health insurance card', href: '/blog/how-to-use-health-insurance-card-germany' },
      { label: 'Public vs private health insurance', href: '/blog/public-vs-private-health-insurance-germany' },
    ],
  },
  {
    slug: 'how-to-use-health-insurance-card-germany',
    title: 'How to use your health insurance card in Germany',
    description:
      'What your electronic health card does, how the electronic patient file (ePA) works since 2025, how to find a doctor, and who to call out of hours in Frankfurt.',
    category: 'Healthcare',
    date: '2026-04-09',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Healthcare card and stethoscope',
    sections: [
      {
        heading: 'What the card contains',
        body: 'Your electronic health card (eGK, elektronische Gesundheitskarte) carries your name, date of birth, insurance number and insurer details. You hand it over at the reception of every practice that accepts public insurance, and it proves your cover for the visit. Your fund sends it to you after you join, so make sure the address on file is correct.',
      },
      {
        heading: 'The electronic patient file (ePA)',
        body: 'Since January 2025 the public funds have set up an electronic patient file (ePA) for every insured person who did not object. Since 1 October 2025 practices, hospitals and pharmacies are required to use it, and it holds items such as your medication list, findings and doctor letters. You can see it in your fund\'s app, and you can object to it at any time through your insurer, which deletes the file. Doctors must also tell you what they store.',
      },
      {
        heading: 'Finding a doctor who accepts it',
        body: 'Not every practice treats every insured person in the same way, so use the doctor finder of the Kassenärztliche Vereinigung Hessen (kvhessen.de) or your fund\'s online portal to find practices near you. Many Frankfurt practices list English-speaking staff on their websites.',
      },
      {
        heading: 'What the card does not cover',
        body: 'Dental work beyond basic care, glasses, most cosmetic procedures and some alternative therapies are not fully covered by the public system, so you pay part or all of the cost. Supplemental dental or vision insurance can fill these gaps.',
      },
      {
        heading: 'If you need urgent care',
        body: 'For emergencies call 112 for an ambulance or the fire service, and 110 for the police. For urgent but non-emergency problems outside normal clinic hours, call 116117, the national out-of-hours medical service that can direct you to the nearest on-duty doctor or clinic in Frankfurt.',
      },
    ],
    links: [
      { label: 'Public vs private health insurance in Germany', href: '/blog/public-vs-private-health-insurance-germany' },
      { label: 'Ask the healthcare forum', href: '/forum/healthcare' },
      { label: 'Open the First 30 Days checklist', href: '/frankfurt-first-30-days-checklist' },
    ],
  },

  /* ── CLUSTER 5: Visa & Work ───────────────────────────────────────────── */
  {
    slug: 'eu-blue-card-frankfurt-guide',
    title: 'EU Blue Card Germany: salary 2026/2027, rules and how to apply',
    description:
      'EU Blue Card salary thresholds for 2026 and 2027, degree rules, IT jobs without a degree, changing employer, family, and applying in Frankfurt.',
    category: 'Visa',
    date: '2026-04-16',
    updatedAt: '2026-12-24',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Professional at work in an office',
    sections: [
      {
        heading: 'What the EU Blue Card is',
        body: 'The EU Blue Card (Blaue Karte EU) is a residence permit for people from outside the EU who have a degree, or a comparable qualification, and a matching job in Germany. Its legal basis is section 18g of the Residence Act. Compared with an ordinary work permit, it offers a faster route to permanent residence and easier rules for bringing your family.',
      },
      {
        heading: 'Salary thresholds for 2026 and 2027',
        body: 'In 2026 you need a gross salary of at least €50,700 a year. A lower threshold of €45,934.20 applies to shortage occupations, recent graduates and some IT specialists. The law sets these at 50% and 45.3% of the yearly ceiling for pension contributions, so they change every January. The ceiling planned for 2027 is €106,200, which gives €53,100 and €48,108.60. We had not seen the official 2027 notice when we updated this guide, so check the federal Blue Card page before you apply.',
      },
      {
        heading: 'Who can use the lower threshold',
        body: 'The lower figure applies if you work in a listed shortage occupation, such as science, engineering, IT, architecture, medicine, nursing or teaching. It also applies in any profession if you finished your degree no more than three years before you apply. In these cases the Federal Employment Agency has to approve the job. The immigration office or embassy normally arranges this as part of your application.',
      },
      {
        heading: 'Degree requirements',
        body: 'You need a German degree, or a foreign degree that is recognised or comparable to a German one. A higher vocational qualification that took at least three years and is at degree level can also count. The job has to suit your qualification and last at least six months. In regulated professions, such as medicine, you also need the licence to practise or proof that it will be granted.',
      },
      {
        heading: 'IT specialists without a degree',
        body: 'You can get a Blue Card for an IT job without a degree if you have at least three years of relevant experience at degree level, gained within the last seven years. You must also earn at least the lower salary threshold. Collect detailed reference letters that describe your tasks, because they are your main evidence.',
      },
      {
        heading: 'How to apply',
        body: 'If you live abroad and need a visa, you apply at the German embassy or consulate first. After you arrive, register your address and apply for the card in Frankfurt before the visa expires. If you already live in Germany on another permit, you apply directly to the Frankfurt Immigration Office. The office takes applications online, and you upload scans of your documents. By law, a new card costs €100.',
      },
      {
        heading: 'How long it lasts and changing jobs',
        body: 'The card is issued for the length of your contract plus a few months, up to a maximum of four years. You can change employer without waiting for permission, but in the first 12 months you must tell the immigration office. It can pause the change for 30 days and refuse it if the new job does not meet the rules. Check that your new salary is above the threshold before you resign.',
      },
      {
        heading: 'Family and permanent residence',
        body: 'Your spouse can join you without proving German skills first and is allowed to work. You can apply for a settlement permit after 27 months of qualifying work and pension contributions with A1 German, or after 21 months with B1. Other conditions also apply. Citizenship is a separate process with its own rules.',
      },
    ],
    links: [
      { label: 'Blue Card appointment: document checklist', href: '/blog/blue-card-appointment-document-checklist-frankfurt' },
      { label: 'Permanent residence in Germany', href: '/blog/permanent-residence-germany-basics' },
      { label: 'Family reunification in Germany', href: '/blog/family-reunification-germany-basics' },
      { label: 'Federal guidance: EU Blue Card and current salary thresholds', href: 'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card' },
      { label: 'Residence Act, section 18g (German)', href: 'https://www.gesetze-im-internet.de/aufenthg_2004/__18g.html' },
    ],
  },
  {
    slug: 'residence-permit-appointment-frankfurt',
    title: 'Frankfurt Ausländerbehörde: apply online and get an appointment',
    description:
      'How to apply to the Frankfurt Immigration Office, get an appointment, which documents and photos you need, fees, and what to do if your visa expires.',
    category: 'Visa',
    date: '2026-04-14',
    updatedAt: '2026-12-24',
    readingTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Government office waiting area',
    sections: [
      {
        heading: 'What the Frankfurt Immigration Office does',
        body: 'The Frankfurt Immigration Office (FIO) is the city\'s Ausländerbehörde. It handles residence permits, extensions, settlement permits, formal obligation letters for visitors and certificates that bridge the gap while you wait. It is a different office from the Bürgeramt, where you register your address.',
      },
      {
        heading: 'Apply first, then get an appointment',
        body: 'In Frankfurt you normally submit your application before you get an appointment. The office offers more than 100 online applications and services, which you can also use on your phone. You can book an appointment once you have applied, or the case worker gives you one. Procedures can differ by permit type, so check the office\'s website for yours.',
      },
      {
        heading: 'Submitting the online application',
        body: 'Scan your documents before you start, because the form can only be sent when it is complete. You can save it and come back later. Keep the automatic confirmation of receipt: it shows the date you applied, which matters if your permit is about to expire. Enquiries are generally handled in the order they arrive, and the office says that sending several does not speed things up.',
      },
      {
        heading: 'Documents you usually need',
        body: 'The exact list depends on your permit, but most applications ask for:\n\n- A valid passport and your current visa or permit\n- Your registration certificate (Meldebescheinigung)\n- Proof of income, such as an employment contract and recent payslips\n- For work permits, a form completed by your employer (Erklärung zum Beschäftigungsverhältnis)\n- Proof of health insurance\n- Certificates for your purpose of stay, such as a degree, university enrolment or marriage certificate',
      },
      {
        heading: 'Photos are now digital',
        body: 'Since 2025, photos for residence cards generally have to be digital. A certified photo studio or a participating drugstore sends the picture to the authorities securely and gives you a code to show. The Frankfurt office also has photo terminals. Check your appointment letter to see which option applies to you before you pay for photos.',
      },
      {
        heading: 'Translations and foreign certificates',
        body: 'The office may ask for a German translation by a sworn translator. Certificates from some countries also need an apostille or legalisation, which you usually have to get in the country that issued them. This can take weeks, so ask early which of your documents are affected.',
      },
      {
        heading: 'If your visa or permit expires while you wait',
        body: 'Apply before the expiry date. If you apply in time to extend or change a residence permit or national visa, the law treats it as continuing until the office decides. You are entitled to a certificate confirming this (Fiktionsbescheinigung). This does not work the same way for a short-stay Schengen visa. Before you travel abroad with a certificate, check that it allows you to return.',
      },
      {
        heading: 'Fees',
        body: 'By law, a first residence permit or Blue Card costs €100. An extension of more than three months costs €93, and changing the purpose of your stay costs €98. Settlement permits cost more, and some groups pay less or nothing.',
      },
      {
        heading: 'On the day',
        body: 'Bring the originals of everything you uploaded, plus copies. Arrive a little early and have your appointment confirmation ready. Staff check your documents and take your fingerprints for the card, which is then produced and collected later. Do not count on staff speaking English. If you are not confident in German, bring someone who can interpret.',
      },
    ],
    links: [
      { label: 'Blue Card appointment: document checklist', href: '/blog/blue-card-appointment-document-checklist-frankfurt' },
      { label: 'Renewing your residence permit in Frankfurt', href: '/blog/renew-residence-permit-germany-frankfurt-guide' },
      { label: 'Permanent residence in Germany', href: '/blog/permanent-residence-germany-basics' },
      { label: 'Frankfurt Immigration Office (official site)', href: 'https://frankfurt.de/auslaenderangelegenheiten' },
    ],
  },
  {
    slug: 'family-reunification-germany-basics',
    title: 'Family reunification in Germany: bringing your spouse and children to Frankfurt',
    description:
      'How family reunification works in Germany: who can bring a spouse and children, income and housing rules, the A1 German requirement and its exceptions, the visa process, documents and whether your family can work.',
    category: 'Visa',
    date: '2026-04-12',
    updatedAt: '2026-12-18',
    readingTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191011?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Family in airport arrivals',
    sections: [
      {
        heading: 'Who can bring family to Germany',
        body: 'If you live in Germany with a residence permit, an EU Blue Card or permanent residence, you can usually bring your spouse or registered partner and your unmarried minor children. Your permit type matters: holders of a Blue Card, a skilled worker permit or permanent residence get the easiest conditions. EU citizens follow separate, simpler freedom-of-movement rules.',
      },
      {
        heading: 'Income requirements',
        body: 'You generally have to show that you can support your family without social benefits. The immigration office looks at your net income, your rent and the size of your family. A permanent employment contract and recent payslips are the usual proof. For Blue Card holders and skilled workers, a salary that meets their own permit\'s requirements is often enough, but it is still checked.',
      },
      {
        heading: 'Housing',
        body: 'Your home normally has to be adequate for the number of people living in it. Since March 2024, families of skilled workers and Blue Card holders no longer have to prove sufficient living space, which has made it much easier to bring family before finding a large flat. Other permit holders should check the current rule with the immigration office.',
      },
      {
        heading: 'German language for spouses',
        body: 'Spouses usually need to show basic German at level A1 before the visa is issued. There are important exceptions: spouses of Blue Card holders, skilled workers, researchers and permanent residents in some cases do not need it, nor do spouses who are citizens of countries such as Australia, Canada, Israel, Japan, New Zealand, South Korea, the United Kingdom and the United States. Spouses must also be at least 18.',
      },
      {
        heading: 'Children',
        body: 'Children under 16 can usually join their parents without extra conditions. Children aged 16 or 17 who come on their own, rather than together with their parents, may need to show German at level C1 or that they can integrate well, unless their parent holds a Blue Card or similar permit. Bring the consent of the other parent if they are not coming too.',
      },
      {
        heading: 'How to apply',
        body: 'Your family applies for a family reunification visa at the German embassy or consulate in their country of residence. The Frankfurt immigration office usually has to agree, which adds time. If you came as a skilled worker through the accelerated skilled worker procedure, your family can be included in it. Processing takes from a few weeks to several months depending on the embassy, so book the visa appointment early.',
      },
      {
        heading: 'Documents to prepare',
        body: 'Typical documents are passports, biometric photos, the visa application form, your marriage certificate and children\'s birth certificates, often with an apostille or legalisation and a certified translation, proof of your residence permit, employment contract and payslips, your rental contract and registration certificate, proof of health insurance for the family, and the A1 certificate if required. Embassies publish their own checklists.',
      },
      {
        heading: 'After arrival',
        body: 'Once your family arrives, register them at the Bürgeramt within two weeks, then apply for their residence permits at the Frankfurt immigration office before the visa expires. Spouses who come through family reunification may work in any job. Children can start school, and you can apply for child benefit (Kindergeld).',
      },
    ],
    links: [
      { label: 'EU Blue Card in Frankfurt', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'Residence permit appointments', href: '/blog/residence-permit-appointment-frankfurt' },
      { label: 'Kindergeld for expats', href: '/blog/kindergeld-child-benefit-germany-expats' },
      { label: 'Anmeldung checklist', href: '/blog/anmeldung-frankfurt-checklist' },
    ],
  },
  {
    slug: 'work-contract-checklist-germany',
    title: 'German employment contract checklist: what expats should check before signing',
    description:
      'What to check in a German employment contract before you sign: salary and bonus, probation, notice periods, working hours and overtime, holidays, sick pay, fixed terms, non-compete clauses and visa-related details.',
    category: 'Visa',
    date: '2026-04-10',
    updatedAt: '2026-12-18',
    readingTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Person reviewing a contract',
    sections: [
      {
        heading: 'Salary and pay details',
        body: 'German contracts state gross pay, usually as an annual salary paid in twelve monthly instalments, sometimes with a 13th month salary or holiday pay. Check whether a bonus is guaranteed or discretionary, how it is calculated, and whether you lose it if you leave during the year. Your net pay will be much lower than gross because of tax and social security, so use a salary calculator before you accept.',
      },
      {
        heading: 'Probation period (Probezeit)',
        body: 'A probation period can last up to six months. During probation either side can end the contract with two weeks\' notice. Germany\'s general protection against unfair dismissal only starts after six months in a company with more than ten employees, so the first six months are less secure in any case.',
      },
      {
        heading: 'Notice periods',
        body: 'After probation, the legal minimum notice is four weeks to the 15th or the end of a month. For the employer, notice gets longer the longer you have worked there, up to seven months after 20 years. Many contracts set longer notice for both sides, such as three months to the end of a quarter. Check what applies to you, because a long notice period can delay a move to a new job.',
      },
      {
        heading: 'Working hours and overtime',
        body: 'Full-time contracts usually say 38 to 40 hours a week. By law, working time is limited to eight hours per working day, which can be extended to ten if it averages out over time, with at least 11 hours of rest between working days. Check how overtime is handled: some contracts say it is included in your salary, which courts only accept within reasonable limits, others pay it or give time off. Employers must record working time.',
      },
      {
        heading: 'Holidays',
        body: 'The legal minimum is 20 working days of paid holiday per year on a five-day week. Most professional jobs in Frankfurt offer 25 to 30 days. Public holidays, about ten per year in Hesse, come on top. Check whether unused holiday can be carried over, and until when.',
      },
      {
        heading: 'Sick pay',
        body: 'If you are ill, your employer pays your full salary for up to six weeks per illness. After that, public health insurance pays sickness benefit. You usually need a doctor\'s sick note from the fourth day of illness, but your contract can ask for it from the first day. Doctors send it electronically to your insurer, and your employer retrieves it.',
      },
      {
        heading: 'Fixed-term contracts',
        body: 'A fixed-term contract (befristeter Vertrag) ends automatically on the end date. Without a specific reason it can last at most two years in total, including up to three extensions. If you need a residence permit, check that the contract runs long enough for the permit you want, and note that a fixed term can affect a later application for permanent residence.',
      },
      {
        heading: 'Non-compete and other clauses',
        body: 'A post-employment non-compete clause is only binding if the employer pays you at least half of your last pay for the restricted period, which can last at most two years. Also look for clauses on side jobs (usually allowed if they do not harm your employer, but you may have to report them), confidentiality, repayment of training or relocation costs if you leave early, and a cut-off period for claims (Ausschlussfrist), which can mean you lose unpaid wages if you do not claim them quickly.',
      },
      {
        heading: 'Visa and relocation details',
        body: 'If your residence permit depends on the job, the job title, salary and start date in the contract must match what the immigration office approved. Ask for relocation support, temporary housing and help with appointments in writing, and check whether you have to pay it back if you leave within a certain time.',
      },
    ],
    links: [
      { label: 'EU Blue Card in Frankfurt', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'German tax classes explained', href: '/blog/german-tax-class-frankfurt-expats' },
      { label: 'Company pension (Betriebsrente)', href: '/blog/company-pension-betriebsrente-germany-expats' },
    ],
  },
  {
    slug: 'permanent-residence-germany-basics',
    title: 'Permanent residence in Germany: requirements, fast tracks and how to apply',
    description:
      'How to get permanent residence in Germany (Niederlassungserlaubnis): the standard five-year route, faster routes for skilled workers, Blue Card holders and spouses, EU long-term residence, documents, fees and applying in Frankfurt.',
    category: 'Visa',
    date: '2026-04-08',
    updatedAt: '2026-12-30',
    readingTime: '9 min read',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Aeroplane wing above the clouds at sunset',
    sections: [
      {
        heading: 'What permanent residence gives you',
        body: 'Germany has two permanent residence permits: the settlement permit (Niederlassungserlaubnis) and the EU long-term residence permit (Erlaubnis zum Daueraufenthalt-EU). Both are unlimited in time, let you work in any job or be self-employed, and are no longer tied to a specific employer or purpose. You no longer need to renew your permit every few years, only the card itself when it expires. Permanent residence is not citizenship: you keep your nationality, cannot vote in federal elections, and can lose the permit if you live abroad for too long.',
      },
      {
        heading: 'Standard requirements: the five-year route',
        body: 'Under the general rule you can apply after holding a residence permit for five years. You also need 60 months of contributions to the German statutory pension insurance (or comparable payments), a secure income that covers your living costs without social benefits, adequate housing for you and your family, German at level B1, basic knowledge of the German legal and social system (usually shown with the Leben in Deutschland test or an integration course), and no relevant criminal record. Time spent studying in Germany generally counts at half its length towards the five years.',
      },
      {
        heading: 'Faster route for skilled workers',
        body: 'Skilled workers with a recognised qualification who hold a work-related residence permit can apply after three years. They need 36 months of pension contributions, German at B1 and the other general requirements. The period can be shorter for people who completed a degree or vocational training in Germany, so check the rule for your situation.',
      },
      {
        heading: 'Fast track for EU Blue Card holders',
        body: 'EU Blue Card holders can get a settlement permit after 27 months of qualifying employment and pension contributions with German at level A1, or after 21 months with German at B1. You need to have held the Blue Card job for that period and meet the remaining general requirements, such as a secure income and basic knowledge of the legal and social system.',
      },
      {
        heading: 'Other shorter routes',
        body: 'Spouses of German citizens can usually apply after three years if the marriage continues and they speak German at B1. Self-employed people can apply after three years if their business is successful and their living costs are secured. Highly qualified specialists can in some cases get permanent residence straight away. Each route has its own conditions, so confirm which one you fall under before you collect documents.',
      },
      {
        heading: 'EU long-term residence permit',
        body: 'The EU long-term residence permit (Erlaubnis zum Daueraufenthalt-EU) also requires five years of residence, a secure income, health insurance, German at B1 and basic knowledge of the legal and social system. It can make moving to another participating EU country easier, but you still need to meet that country’s requirements. The rules on losing status through absence vary by the exact permit, destination and personal circumstances, including special rules for former Blue Card holders. Check the title printed on your card and consult the immigration office before a longer trip or move abroad.',
      },
      {
        heading: 'Documents to prepare',
        body: 'Typical documents are your passport and current residence permit, a biometric photo, your pension insurance record (Versicherungsverlauf, free from the Deutsche Rentenversicherung), your employment contract and recent payslips or, if self-employed, tax assessments and accounts, your rental contract and registration certificate (Meldebescheinigung), proof of health insurance, your German language certificate and your Leben in Deutschland or integration course certificate. The immigration office can ask for more, so check its checklist before your appointment.',
      },
      {
        heading: 'Applying in Frankfurt',
        body: 'In Frankfurt you apply at the immigration office (Ausländerbehörde), using its official application channel. Apply in good time before your current title expires. An appointment request alone is not an application. Depending on your residence status, a timely application may continue your existing residence and work conditions while the authority decides. Confirm your conditions before starting a new job. The fee is roughly €110 to €125, depending on the permit type.',
      },
      {
        heading: 'Common reasons for delays or refusals',
        body: 'Gaps in pension contributions, for example after freelance periods without statutory insurance, are the most common problem, so check your pension record early and fill gaps if possible. Other frequent issues are a language certificate below the required level, income that only just covers living costs for a family, a temporary job contract, or missing documents. Requesting your pension record a year before you plan to apply leaves time to fix errors.',
      },
      {
        heading: 'Permanent residence or citizenship?',
        body: 'Since June 2024 you can usually apply for German citizenship after five years of residence, and Germany now allows dual citizenship. Many expats therefore compare both options. Permanent residence is often quicker and keeps things simple if your home country does not allow dual citizenship, while citizenship gives you an EU passport, the right to vote and no risk of losing your status by living abroad.',
      },
      {
        heading: 'Is permanent residence in Germany worth it?',
        body: 'For most people planning to stay long term, yes. You stop renewing permits, you can change jobs or become self-employed freely, and banks and landlords often treat you as a lower risk. Rules and amounts change regularly, so confirm the current requirements with the immigration office or on Make it in Germany, or ask an immigration lawyer to review your case before you apply.',
      },
    ],
    links: [
      { label: 'Frankfurt: submit an application', href: 'https://frankfurt.de/auslaenderangelegenheiten/ich-moechte-einen-antrag-stellen' },
      { label: 'Residence Act: expiry of residence titles', href: 'https://www.gesetze-im-internet.de/aufenthg_2004/__51.html' },

      { label: 'EU Blue Card in Frankfurt', href: '/blog/eu-blue-card-frankfurt-guide' },
      { label: 'German citizenship requirements', href: '/blog/german-citizenship-requirements-expats' },
      { label: 'Renewing your residence permit', href: '/blog/renew-residence-permit-germany-frankfurt-guide' },
      { label: 'Federal guidance: settlement permits by residence category', href: 'https://www.make-it-in-germany.com/en/arriving-living/long-term/settlement-permit' },
      { label: 'Residence Act: skilled-worker and EU Blue Card routes', href: 'https://www.gesetze-im-internet.de/aufenthg_2004/__18c.html' },
    ],
  },
];

export const getBlogPostBySlug = (slug) => blogPosts.find((post) => post.slug === slug);
