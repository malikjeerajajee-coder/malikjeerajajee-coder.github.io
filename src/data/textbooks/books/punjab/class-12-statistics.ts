import type { TextbookBook } from '../../types';

export const class12Statistics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-12-statistics',
  boardSlug: 'punjab',
  gradeNumber: 12,
  subjectSlug: 'statistics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Statistics — Class 12',
  edition: '2026–27',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 12 Statistics textbook for Punjab Board (Intermediate Part 2 / HSSC Part II) is issued under PECTAA (formerly PCTB) for ICS, General Science, and intermediate students across all BISE boards in Punjab. Building on first-year descriptive statistics, probability, and probability distributions, it covers continuous distributions, sampling, statistical inference, regression and correlation, association, time series analysis, and computer orientation.\n\n' +
    'Early and middle chapters focus on the normal distribution, sampling techniques, estimation, hypothesis testing, and simple linear regression. Later chapters cover association of attributes, time series analysis, and orientation of computers.\n\n' +
    'Combining accurate formulas, statistical table lookup, step-by-step numericals, and conceptual definitions with your current BISE syllabus and pairing scheme prepares students for objective MCQs, short questions, long numericals, and practical work.',

  chapters: [
    {
      number: 1,
      title: 'Normal Distribution',
      titleUrdu: undefined,
      description:
        'Covers continuous probability distributions, the normal probability density function, properties of the normal curve, standard normal Z-scores, and area/probability calculations.',
      learningObjectives: [
        'State properties of the normal distribution and standard normal curve',
        'Transform normal random variables to standard normal Z-values and find probabilities or percentiles',
        'Solve inverse normal problems for unknown parameters or cut-off values'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-1.pdf'
    },
    {
      number: 2,
      title: 'Sampling Techniques',
      titleUrdu: undefined,
      description:
        'Explores population versus sample concepts, probability and non-probability sampling methods, sampling error versus non-sampling error, and sampling distributions.',
      learningObjectives: [
        'Differentiate parameters from statistics and probability sampling from non-probability sampling',
        'Explain sampling error, bias, and standard error of sample statistics',
        'Construct and interpret sampling distributions for small and large samples'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-2.pdf'
    },
    {
      number: 3,
      title: 'Estimation',
      titleUrdu: undefined,
      description:
        'Covers point and interval estimation, properties of good estimators such as unbiasedness and efficiency, and confidence intervals for population parameters.',
      learningObjectives: [
        'Distinguish point estimates from confidence intervals and estimators from estimates',
        'Explain unbiasedness and efficiency of estimators',
        'Construct confidence intervals for population means, differences of means, and proportions'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-3.pdf'
    },
    {
      number: 4,
      title: 'Hypothesis Testing',
      titleUrdu: undefined,
      description:
        'Introduces statistical hypothesis formulation, null and alternative hypotheses, Type I and Type II errors, significance level, test statistics, and critical regions.',
      learningObjectives: [
        'Formulate null and alternative hypotheses and distinguish Type I and Type II errors',
        'Select appropriate test statistics and determine rejection/acceptance regions',
        'Test hypotheses about population means, proportions, and related parameters and state conclusions'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-4.pdf'
    },
    {
      number: 5,
      title: 'Simple Linear Regression',
      titleUrdu: undefined,
      description:
        'Covers linear relationships between two variables, least-squares estimation of regression lines, correlation coefficients, and interpretation of fitted models.',
      learningObjectives: [
        'Fit simple linear regression equations using the method of least squares',
        'Compute and interpret correlation coefficients and regression parameters',
        'Distinguish statistical association/correlation from causation accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-5.pdf'
    },
    {
      number: 6,
      title: 'Association',
      titleUrdu: undefined,
      description:
        'Examines relationships between qualitative attributes in contingency tables, independence versus association, Yule’s coefficient of association, and chi-square tests.',
      learningObjectives: [
        'Determine independence, positive association, or negative association between attributes',
        'Calculate measures of association such as Yule’s coefficient and rank correlation where applicable',
        'Apply chi-square procedures to contingency tables and interpret degrees of freedom'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-6.pdf'
    },
    {
      number: 7,
      title: 'Analysis of Time Series',
      titleUrdu: undefined,
      description:
        'Covers time series data, secular trend, seasonal, cyclical, and irregular components, moving averages, and trend fitting using least squares.',
      learningObjectives: [
        'Identify and explain the components of a time series and additive/multiplicative models',
        'Estimate secular trend using moving averages and the least-squares method',
        'Interpret trend values and time series variations accurately in exam problems'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-7.pdf'
    },
    {
      number: 8,
      title: 'Orientation of Computers',
      titleUrdu: undefined,
      description:
        'Provides an introductory overview of computer components, types, number systems, data processing basics, and computing concepts relevant to statistical work.',
      learningObjectives: [
        'Describe fundamental computer components, types, and data processing concepts',
        'Explain number systems and basic computing terminology covered in the chapter',
        'Answer short and objective questions on computer orientation accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2016-G12-STAT-EM-pages-8.pdf'
    }
  ],

  studyGuidance: [
    'Maintain a clean formula, notation, and statistical-table lookup sheet covering Z, t, and chi-square distributions so you read table values quickly and accurately during exams.',
    'Write every numerical solution systematically—stating given data, formula, substitution, intermediate steps, and final units or statistical conclusion—to avoid lost marks.',
    'Practice conceptual definitions and differences (such as estimator vs. estimate, Type I vs. Type II error, and correlation vs. causation) for objective MCQs and short answers.',
    'Check your current PECTAA smart syllabus notification and Punjab BISE pairing scheme before final exam revision to verify prescribed topics, numericals, and practicals.'
  ],

  sources: [
    {
      label: '2nd Year Statistics Punjab Textbook PDF - Taleem360',
      url: 'https://www.taleem360.com/2nd-year-statistics-punjab-textbook-pdf',
      verifiedOn: '2026-11-29'
    },
    {
      label: '12th Class Statistics Textbook 2026, Punjab Board - Ilmkidunya',
      url: 'https://www.ilmkidunya.com/12th-class/books/statistics-punjab-board',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Statistics Class 12 PDF Download – ICS 2nd Year Punjab Board - Freebooks.pk',
      url: 'https://freebooks.pk/college-books/ics/statistics-class-12-pdf-download-ics-2nd-year-punjab-board-pctb/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1OfKr3W7ysNLubV4pJT3Rcbzu566mRd_w/view',

  faqs: [
    {
      question: 'How many main chapters are in the Class 12 Punjab Board Statistics textbook?',
      answer:
        'Class 12 Punjab Board Statistics listings cover 8 core chapters: Normal Distribution, Sampling Techniques, Estimation, Hypothesis Testing, Simple Linear Regression, Association, Analysis of Time Series, and Orientation of Computers.'
    },
    {
      question: 'Which students study Class 12 Statistics under Punjab Board?',
      answer:
        'Class 12 Statistics is studied by Intermediate Part 2 (2nd Year) ICS, General Science, and intermediate students across Punjab BISE boards.'
    },
    {
      question: 'Who issues the Class 12 Statistics textbook for Punjab Board?',
      answer:
        'The Class 12 Statistics textbook for Punjab Board is issued under PECTAA (formerly PCTB).'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-statistics', 'class-12-mathematics', 'class-12-computer-science'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'Verified 8-chapter 2nd-year Punjab Board Statistics sequence against textbook and syllabus listings; direct official PDF URL left unassumed where not confirmed in search results.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 12 Statistics Textbook Punjab Board — 8 Chapters',
    description:
      'Complete guide to the 2026–27 Class 12 Punjab Board Statistics textbook for 2nd Year ICS and science students, covering all 8 chapters, study tips, and FAQs.',
    primaryKeyword: 'class 12 statistics textbook punjab board',
    secondaryKeywords: [
      '2nd year statistics book punjab board pectaa',
      '12th class statistics chapters punjab board',
      'ics part 2 statistics book 2026 2027',
      'statistics class 12 syllabus punjab'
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
