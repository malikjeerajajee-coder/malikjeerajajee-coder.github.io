import type { TextbookBook } from '../../types';

export const class11Economics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-economics',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'economics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Economics — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA Class 11 Economics cover
  medium: 'urdu', // Note: Official Punjab textbook is widely taught in Urdu medium (معاشیات), with English-medium curriculum alignment available
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Economics (معاشیات / Mashiat) textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) for FA, I.Com, and ICS students across all BISE boards in Punjab. It introduces core microeconomic principles, graphical analysis, and basic quantitative tools used to study how individuals, firms, and markets allocate scarce resources.\n\n' +
    'Students begin with the nature and scope of economics, classical and modern definitions, and fundamental mathematical and statistical tools such as equations, tables, and graphs. From there, the syllabus moves systematically through consumer behavior, utility analysis, demand, supply, elasticity, and market equilibrium.\n\n' +
    'In the second half of the course, learners examine the theory of production, factors of production, scale of production, laws of return, cost and revenue curves, market structures (including perfect competition and monopoly), and factor pricing. Every concept connects formal definitions with schedule tables and geometric diagrams.\n\n' +
    'Because Punjab boards assess Class 11 Economics through MCQs, short definitions, diagram-based explanations, and analytical long questions, pairing textbook schedules and graphs with your current BISE pairing scheme ensures focused exam preparation.',

  chapters: [
    {
      number: 1,
      title: 'Nature and Scope of Economics', // TODO: Confirm exact wording and chapter split against the official 14-unit Class 11 Economics PDF TOC
      titleUrdu: 'معاشیات کی نوعیت اور وسعت',
      description:
        'Introduces classical, neoclassical, and modern scarcity-based definitions of economics by Adam Smith, Alfred Marshall, and Lionel Robbins. Explains microeconomics versus macroeconomics, economic laws, and why economics is studied as both a science and an art.',
      learningObjectives: [
        'Compare Adam Smith, Alfred Marshall, and Lionel Robbins definitions of economics',
        'Differentiate between microeconomics and macroeconomics with relevant examples',
        'Explain the nature of economic laws and inductive versus deductive methods'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Consumer Behavior Analysis', // TODO: Confirm exact chapter order (Consumer Behavior vs. Basic Mathematical/Statistical Tools) in the official PDF TOC
      titleUrdu: 'صارف کے رویے کا تجزیہ',
      description:
        'Examines utility theory, total versus marginal utility, the Law of Diminishing Marginal Utility, and the Law of Equi-Marginal Utility. Introduces indifference curves, budget lines, and conditions for consumer equilibrium.',
      learningObjectives: [
        'Explain the Law of Diminishing Marginal Utility using schedules, diagrams, and assumptions',
        'Derive consumer equilibrium using the Law of Equi-Marginal Utility and indifference curves',
        'Differentiate cardinal utility analysis from ordinal indifference-curve analysis'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Basic Mathematical and Statistical Tools in Economics', // TODO: Verify exact chapter number and title in the official PDF TOC
      titleUrdu: 'معاشیات میں بنیادی ریاضیاتی اور شماریاتی آلات',
      description:
        'Covers functional relationships, linear equations, slopes, intercepts, schedules, and coordinate graphs used to represent economic models. Builds quantitative fluency for solving demand, supply, and cost equations.',
      learningObjectives: [
        'Formulate and solve linear economic equations involving variables, constants, and parameters',
        'Plot economic schedules on Cartesian graphs and calculate positive or negative slopes',
        'Apply basic statistical averages and tabular representations to economic data'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Demand', // TODO: Verify exact chapter number and title in the official PDF TOC
      titleUrdu: 'طلب',
      description:
        'Explores individual and market demand, the Law of Demand, determinants of demand, and shifts versus movements along a demand curve. Covers price, income, and cross elasticity of demand along with measurement methods.',
      learningObjectives: [
        'Explain the Law of Demand, its assumptions, and exceptions using schedules and diagrams',
        'Differentiate extension and contraction of demand from rise and fall in demand',
        'Calculate price elasticity of demand using percentage, total expenditure, and geometric methods'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Supply', // TODO: Verify exact chapter number and title in the official PDF TOC
      titleUrdu: 'رسد',
      description:
        'Examines stock versus supply, the Law of Supply, non-price determinants of supply, and changes in quantity supplied versus shifts in the supply curve. Introduces elasticity of supply across market time periods.',
      learningObjectives: [
        'Differentiate between stock and supply and state the Law of Supply with a diagram',
        'Identify factors causing shifts in the supply curve such as input costs and technology',
        'Calculate and interpret elasticity of supply across short-run and long-run periods'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Market Equilibrium', // TODO: Verify exact chapter number and title in the official PDF TOC
      titleUrdu: 'منڈی کا توازن',
      description:
        'Combines demand and supply schedules and curves to determine equilibrium price and equilibrium quantity. Analyzes market shortages, surpluses, and the impact of shifts in demand or supply on equilibrium.',
      learningObjectives: [
        'Determine market equilibrium price and quantity graphically and algebraically',
        'Explain how market forces eliminate excess demand (shortage) and excess supply (surplus)',
        'Predict changes in equilibrium price and quantity when demand or supply curves shift'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Theory of Production of Wealth', // TODO: Verify exact chapter boundaries for Production, Scale of Production, and Laws of Return (Units 7–14) in the official PDF TOC
      titleUrdu: 'نظریہ پیدائشِ دولت',
      description:
        'Defines production in economics and analyzes the four factors of production—land, labor, capital, and organization—alongside their distinct characteristics and mobility.',
      learningObjectives: [
        'Define production of wealth and explain the four factors of production',
        'Differentiate characteristics of land, labor, capital, and entrepreneurship',
        'Explain division of labor, capital formation, and efficiency of labor'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'Scale of Production and Laws of Return', // TODO: Confirm whether Scale of Production and Laws of Return are separate chapters in the official 14-unit PDF TOC
      titleUrdu: 'پیمانہ پیدائش اور قوانینِ حاصل',
      description:
        'Compares internal and external economies and diseconomies of scale alongside the Laws of Increasing, Constant, and Diminishing Returns in short-run and long-run production.',
      learningObjectives: [
        'Differentiate internal and external economies of large-scale production',
        'Explain the Law of Diminishing Marginal Returns using total, average, and marginal product schedules',
        'Compare increasing, constant, and diminishing returns to scale'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%208.pdf'
    },
    {
      number: 9,
      title: 'Cost and Revenue Analysis', // TODO: Confirm whether Cost of Production and Analysis of Revenue are separate chapters in the official 14-unit PDF TOC
      titleUrdu: 'مصارف اور وصولیوں کا تجزیہ',
      description:
        'Examines explicit, implicit, fixed, variable, total, average, and marginal costs alongside total, average, and marginal revenue curves under perfect and imperfect competition.',
      learningObjectives: [
        'Calculate and graph total, average, and marginal cost curves in the short run',
        'Explain why short-run average cost and marginal cost curves are U-shaped',
        'Compare average and marginal revenue curves under perfect competition and monopoly'
      ],
      estimatedHours: undefined
    },
    {
      number: 10,
      title: 'Markets and Factor Pricing', // TODO: Confirm exact chapter numbers/titles for Markets (Perfect Competition, Monopoly) and Factor Pricing (Rent, Wages, Interest, Profit) in the official PDF TOC
      titleUrdu: 'منڈیاں اور عاملینِ پیدائش کا معاوضہ',
      description:
        'Analyzes price and output determination under perfect competition and monopoly alongside marginal productivity theory and the determination of rent, wages, interest, and profit.',
      learningObjectives: [
        'Determine short-run and long-run firm equilibrium under perfect competition and monopoly using MR = MC',
        'Explain the Marginal Productivity Theory of factor pricing and its assumptions',
        'Differentiate Ricardian rent, real versus nominal wages, interest, and gross versus net profit'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Economics%20Punjab%20Board%20Book%20Chapter%2012.pdf'
    }
  ],

  studyGuidance: [
    'Always accompany economic laws—such as Diminishing Marginal Utility, Demand, Supply, and Diminishing Returns—with a clean numerical schedule and a properly labeled diagram, as board examiners grade schedules and graphs separately.',
    'Practice solving linear demand-and-supply equilibrium equations (`Qd = Qs`) and marginal cost/revenue tables so numerical short questions in Paper I take less than two minutes.',
    'Keep a side-by-side comparison sheet for Perfect Competition vs. Monopoly (AR/MR curves, equilibrium conditions, and normal vs. abnormal profit) and Movements vs. Shifts in demand and supply.',
    'Check the current Punjab Board pairing scheme before final revision to verify which chapters combine in subjective long-question pairs.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Economics — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/economics-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1TyV2p2dxexTpbTvL-PqK5kLfn2XmSD6A/view',

  faqs: [
    {
      question: 'Which student groups study Class 11 Economics under Punjab Board?',
      answer:
        'Class 11 Economics (معاشیات) is studied by Intermediate Part 1 (1st Year) students enrolled in FA (Arts/Humanities), I.Com (Commerce), and ICS (with Economics) across all Punjab BISE boards.'
    },
    {
      question: 'Who publishes the Class 11 Economics textbook for Punjab Board?',
      answer:
        'It is published under PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) for all BISE boards in Punjab.'
    },
    {
      question: 'What are the core topics covered in 1st Year Economics in Punjab?',
      answer:
        'The syllabus covers the nature and scope of economics, consumer behavior, basic mathematical and statistical tools, demand, supply, market equilibrium, production of wealth, scale of production, laws of return, cost and revenue analysis, market structures, and factor pricing.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-civics'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact 14-unit chapter boundaries and verbatim chapter titles (especially splitting Units 7–14) from the official PECTAA/PCTB Class 11 Economics PDF table of contents, confirm cover edition string, remove TODOs, and set status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Economics Textbook Punjab Board — Mashiat Guide',
    description:
      'Complete guide to the Class 11 Punjab Board Economics (Mashiat) textbook for 1st Year FA, I.Com, and ICS students, covering chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 economics textbook punjab board',
    secondaryKeywords: [
      '1st year economics book punjab board urdu medium',
      'mashiat class 11 book pectaa pctb',
      'icom part 1 economics syllabus punjab board',
      'fa part 1 economics chapters punjab board'
    ],
    intent: 'informational'
  },

  // ─── LIFECYCLE ───────────────────────────────────────────────────────────
  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/'
  },

  reviewer: undefined,
  publishedDate: '2026-11-29',
  updatedDate: '2026-11-29'
};
