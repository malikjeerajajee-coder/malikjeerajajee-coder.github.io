import type { TextbookBook } from '../../types';

export const class11Statistics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-statistics',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'statistics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Statistics — Class 11',
  edition: 'Current Punjab Board Edition',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Statistics textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is issued under PECTAA (formerly PCTB) for ICS, ICom, and FA/general science students taking Statistics across Punjab BISE boards. It builds quantitative literacy across nine chapters covering descriptive statistics, index numbers, probability, random variables, and discrete probability distributions.\n\n' +
    'Early chapters introduce statistical concepts, data presentation through tables, charts, and graphs, measures of central tendency (location), measures of dispersion, and index numbers.\n\n' +
    'Later chapters cover probability laws, discrete and continuous random variables, mathematical expectation and variance properties, and the binomial and hypergeometric probability distributions.\n\n' +
    'Combining formula accuracy, step-by-step numerical practice, and conceptual definitions with your current BISE syllabus and pairing scheme prepares students for objective MCQs, short questions, and long numerical questions.',

  chapters: [
    {
      number: 1,
      title: 'Introduction to Statistics',
      titleUrdu: undefined,
      description:
        'Introduces the meaning, scope, branches, limitations, and key terminology of statistics—including population, sample, parameter, statistic, variable, and types of data.',
      learningObjectives: [
        'Define statistics and explain its scope, uses, and limitations in quantitative analysis',
        'Differentiate population from sample, parameter from statistic, and qualitative from quantitative variables',
        'Identify primary and secondary data sources and basic statistical notations'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Representation of Data',
      titleUrdu: undefined,
      description:
        'Covers classification, frequency distributions, class boundaries and midpoints, cumulative frequencies, statistical charts and diagrams, and frequency graphs.',
      learningObjectives: [
        'Construct grouped and ungrouped frequency distributions from raw data',
        'Represent data clearly using bar charts, pie charts, histograms, frequency polygons, and ogives',
        'Interpret visual distributions and frequency curves accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Measures of Location',
      titleUrdu: undefined,
      description:
        'Examines averages and positional measures—including arithmetic mean, weighted and combined mean, geometric mean, harmonic mean, median, quantiles, and mode—for ungrouped and grouped data.',
      learningObjectives: [
        'Calculate arithmetic, geometric, and harmonic means as well as median, quantiles, and mode',
        'Compute weighted and combined means across multiple datasets',
        'Select appropriate measures of location for symmetric, skewed, or open-ended distributions'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Measures of Dispersion',
      titleUrdu: undefined,
      description:
        'Covers absolute and relative measures of spread—including range, quartile deviation, mean deviation, variance, standard deviation, and coefficient of variation.',
      learningObjectives: [
        'Calculate range, quartile deviation, mean deviation, variance, and standard deviation',
        'Compute coefficients of dispersion and compare consistency across distributions',
        'Explain how dispersion complements central tendency in describing data spread'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Index Numbers',
      titleUrdu: undefined,
      description:
        'Introduces index numbers, base-period selection, unweighted and weighted price index numbers (such as Laspeyres, Paasche, and Fisher indices), quantity indices, and value indices.',
      learningObjectives: [
        'Explain the purpose, construction steps, and base-period considerations of index numbers',
        'Calculate unweighted and weighted price, quantity, and value index numbers',
        'Interpret index values to measure relative price or quantity changes over time'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Probability',
      titleUrdu: undefined,
      description:
        'Covers sample spaces, events, classical and empirical probability definitions, addition and multiplication laws, mutually exclusive and independent events, and conditional probability.',
      learningObjectives: [
        'Identify sample spaces and events for random experiments',
        'Apply addition, multiplication, and conditional probability laws accurately',
        'Differentiate mutually exclusive, complementary, and independent events in probability problems'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Random Variables',
      titleUrdu: undefined,
      description:
        'Introduces discrete and continuous random variables, probability mass and density functions, cumulative distribution functions, mathematical expectation, and variance properties.',
      learningObjectives: [
        'Differentiate discrete and continuous random variables and verify valid probability functions',
        'Calculate expected value and variance of random variables',
        'Apply properties of expectation and variance to linear transformations'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'Probability Distributions',
      titleUrdu: undefined,
      description:
        'Examines probability distributions of random variables, constructing probability tables or functions, and computing their mean and variance.',
      learningObjectives: [
        'Construct and verify probability distributions from defined random variable rules',
        'Calculate mean, variance, and probabilities over specified intervals from a distribution',
        'Connect probability distributions to real-world chance processes'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%208.pdf'
    },
    {
      number: 9,
      title: 'Binomial and Hypergeometric Probability Distribution',
      titleUrdu: undefined,
      description:
        'Covers the binomial probability distribution (independent Bernoulli trials with replacement) and the hypergeometric probability distribution (dependent sampling without replacement), including their means and variances.',
      learningObjectives: [
        'Identify conditions for applying binomial and hypergeometric probability distributions',
        'Calculate probabilities, expected values, and variances for binomial and hypergeometric trials',
        'Differentiate sampling with replacement (binomial) from sampling without replacement (hypergeometric)'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Statistics%20Punjab%20Board%20Book%20Chapter%209.pdf'
    }
  ],

  studyGuidance: [
    'Keep a clean formula sheet organized by chapter—covering grouped vs. ungrouped formulas, index number weights, probability laws, expectation/variance rules, and binomial/hypergeometric parameters—and check conditions before applying each formula.',
    'Practice showing every step in numerical problems (formula, substitution, intermediate table values, and final rounded answer) so method marks are secured in board exams.',
    'Review exact textbook definitions and distinctions—such as parameter vs. statistic, mutually exclusive vs. independent events, and binomial vs. hypergeometric trials—for objective MCQs and short questions.',
    'Verify current syllabus and pairing scheme details with your BISE board before final exam revision.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: '11th Class Statistics Book Punjab Board Syllabus & Chapters',
      url: 'https://www.ilmkidunya.com/11th-class/books/statistics-punjab-board',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Statistics 1st Year Notes & Chapter Overview — Punjab Board',
      url: 'https://freebooks.pk/notes/ics/statistics/statistics-1st-year-notes-overview/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: undefined,

  faqs: [
    {
      question: 'How many chapters are in the Class 11 Punjab Board Statistics textbook?',
      answer:
        'The Class 11 (1st Year) Punjab Board Statistics textbook has 9 chapters covering Introduction to Statistics, Representation of Data, Measures of Location, Measures of Dispersion, Index Numbers, Probability, Random Variables, Probability Distributions, and Binomial and Hypergeometric Probability Distribution.'
    },
    {
      question: 'Which students study Class 11 Statistics under Punjab Board?',
      answer:
        'Class 11 Statistics is studied by Intermediate Part 1 (1st Year) students—especially in ICS and arts/general science combinations—across Punjab BISE boards.'
    },
    {
      question: 'In which medium is the Class 11 Punjab Board Statistics book primarily studied?',
      answer:
        'It is primarily studied in English medium across Punjab intermediate colleges.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-mathematics', 'class-11-computer-science', 'class-11-economics'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'Verified 9-chapter syllabus structure of Class 11 Punjab Board Statistics; exact print edition label and direct official PDF link left unassumed where not confirmed in search results.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Statistics Textbook Punjab Board — 9 Chapters',
    description:
      'Complete guide to the Class 11 Punjab Board Statistics textbook for 1st Year students, covering all 9 chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 statistics textbook punjab board',
    secondaryKeywords: [
      '1st year statistics book punjab board',
      'ics part 1 statistics 9 chapters punjab',
      '11th class stats syllabus pctb pectaa',
      'class 11 statistics punjab board notes'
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
