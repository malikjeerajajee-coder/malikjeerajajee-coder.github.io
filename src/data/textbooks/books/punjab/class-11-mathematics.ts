import type { TextbookBook } from '../../types';

export const class11Mathematics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-mathematics',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'mathematics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Mathematics — Class 11',
  edition: '2025–26',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Mathematics textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) for FSc Pre-Engineering, ICS, and General Science students across all BISE boards in Punjab.\n\n' +
    'Reorganized under the updated Punjab curriculum into 12 cohesive units, the book bridges algebraic foundations with discrete structures, coordinate geometry, calculus, and trigonometry. Students begin with complex numbers, functions and graphs, theory of quadratic functions, matrices and determinants, and partial fractions.\n\n' +
    'The middle and later chapters develop sequences and series, permutations, combinations, and probability, mathematical induction and the binomial theorem, division of polynomials, trigonometric identities, trigonometric functions and their graphs, and limit and continuity.\n\n' +
    'Each unit aligns with Student Learning Outcomes (SLOs) and builds step-by-step analytical problem-solving skills essential for Punjab board objective MCQs, short proofs, and multi-part long questions.',

  chapters: [
    {
      number: 1,
      title: 'Complex Numbers',
      titleUrdu: undefined,
      description:
        'Introduces the imaginary unit, algebraic operations on complex numbers, conjugates, modulus, Argand diagrams, polar representation, and solving quadratic and polynomial equations with complex roots.',
      learningObjectives: [
        'Perform addition, subtraction, multiplication, and division on complex numbers in standard form',
        'Calculate the conjugate and modulus of a complex number and represent it on an Argand plane',
        'Apply De Moivre’s theorem and complex root concepts to solve algebraic equations'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Functions and Graphs',
      titleUrdu: undefined,
      description:
        'Covers domain, range, types of functions (one-to-one, onto, bijective, inverse, and composite), and graphical behavior of linear, quadratic, rational, exponential, and piecewise functions.',
      learningObjectives: [
        'Determine the domain, codomain, and range of algebraic and piecewise functions',
        'Find composite and inverse functions algebraically and verify symmetry across y = x',
        'Sketch and interpret transformations of standard algebraic and transcendental graphs'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Theory of Quadratic Functions',
      titleUrdu: undefined,
      description:
        'Examines roots and coefficients of quadratic equations, nature of roots via the discriminant, symmetric functions of roots, systems of quadratic equations, and maximum or minimum values of quadratic expressions.',
      learningObjectives: [
        'Analyze the nature of roots of a quadratic equation using the discriminant',
        'Derive relationships between roots and coefficients to evaluate symmetric expressions',
        'Solve reducible equations and simultaneous systems involving quadratic equations'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Matrices and Determinants',
      titleUrdu: undefined,
      description:
        'Develops matrix algebra, types of matrices, determinants of order up to 3x3, properties of determinants, matrix inverses, echelon forms, and solving systems of linear equations using Cramer’s rule and matrix inversion.',
      learningObjectives: [
        'Perform matrix addition, scalar multiplication, matrix multiplication, and transposition',
        'Evaluate determinants using cofactor expansion and row or column properties',
        'Solve systems of linear equations using matrix inversion, Cramer’s rule, and row reduction'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Partial Fractions',
      titleUrdu: undefined,
      description:
        'Explains how proper and improper rational fractions are decomposed into simpler partial fractions across distinct linear, repeated linear, and irreducible quadratic denominator factors.',
      learningObjectives: [
        'Differentiate proper and improper rational expressions and perform polynomial division when required',
        'Resolve rational fractions with non-repeated and repeated linear factors into partial fractions',
        'Decompose rational fractions containing non-repeated and repeated irreducible quadratic factors'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Sequences and Series',
      titleUrdu: undefined,
      description:
        'Covers arithmetic, geometric, and harmonic progressions, nth-term formulas, arithmetic, geometric, and harmonic means, finite and infinite geometric series, and summation of special series.',
      learningObjectives: [
        'Calculate nth terms, means, and partial sums for arithmetic and geometric progressions',
        'Determine the sum to infinity of convergent geometric series and apply it to recurring decimals',
        'Evaluate sums of finite series using standard summation formulas'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Permutations, Combinations and Probability',
      titleUrdu: undefined,
      description:
        'Introduces fundamental counting principles, factorials, linear and circular permutations, combinations, sample spaces, basic probability rules, and conditional probability.',
      learningObjectives: [
        'Apply the fundamental counting principle to solve arrangement and selection problems',
        'Differentiate permutations from combinations and calculate nPr and nCr accurately',
        'Calculate probabilities of mutually exclusive, independent, and conditional events'
      ],
      estimatedHours: undefined
    },
    {
      number: 8,
      title: 'Mathematical Induction and Binomial Theorem',
      titleUrdu: undefined,
      description:
        'Establishes proof by mathematical induction for divisibility and summation identities alongside binomial expansions for positive integral, negative, and fractional indices.',
      learningObjectives: [
        'Prove algebraic summation formulas and divisibility statements using mathematical induction',
        'Expand binomial expressions for positive integer exponents and find general or middle terms',
        'Apply the binomial series for negative and fractional indices within valid convergence intervals'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%208.pdf'
    },
    {
      number: 9,
      title: 'Division of Polynomials',
      titleUrdu: undefined,
      description:
        'Covers polynomial long division, synthetic division, the Remainder Theorem, the Factor Theorem, and factoring higher-degree polynomials to find real and complex zeros.',
      learningObjectives: [
        'Divide polynomials using long division and synthetic division methods',
        'Apply the Remainder Theorem and Factor Theorem to find unknown coefficients and factors',
        'Factorize cubic and higher-degree polynomials completely'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%209.pdf'
    },
    {
      number: 10,
      title: 'Trigonometric Identities',
      titleUrdu: undefined,
      description:
        'Covers radian and degree angle measures, fundamental trigonometric ratios, allied angles, sum and difference formulas, double-angle and half-angle identities, and sum-to-product transformations.',
      learningObjectives: [
        'Convert between degree and radian measures and solve arc-length and sector-area problems',
        'Derive and apply fundamental, allied-angle, and compound-angle trigonometric identities',
        'Prove multi-step trigonometric identities using double-angle, half-angle, and product-to-sum formulas'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%2010.pdf'
    },
    {
      number: 11,
      title: 'Trigonometric Functions and their Graphs',
      titleUrdu: undefined,
      description:
        'Examines domain, range, periodicity, amplitude, and phase shift of the six trigonometric functions, together with sketching their graphs and solving trigonometric equations.',
      learningObjectives: [
        'Determine the period, amplitude, domain, and range of sine, cosine, tangent, and reciprocal functions',
        'Sketch graphs of transformed trigonometric functions over specified intervals',
        'Find principal and general solutions of trigonometric equations'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%2011.pdf'
    },
    {
      number: 12,
      title: 'Limit and Continuity',
      titleUrdu: undefined,
      description:
        'Introduces intuitive and algebraic concepts of limits of functions, limit laws, indeterminate forms, standard trigonometric and exponential limits, and continuity at a point and on an interval.',
      learningObjectives: [
        'Evaluate algebraic limits using factorization, rationalization, and limit laws',
        'Apply standard trigonometric and exponential limit theorems to indeterminate forms',
        'Test whether a function is continuous or discontinuous at a given point'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Mathematics%20Punjab%20Board%20Book%20Chapter%2012.pdf'
    }
  ],

  studyGuidance: [
    'Maintain a dedicated formula notebook for Trigonometric Identities (Chapter 10), Sequences and Series (Chapter 6), and Standard Limits (Chapter 12), reviewing fundamental identities daily so multi-step proofs flow naturally.',
    'Practice showing every intermediate step in Matrices and Determinants (Chapter 4), Partial Fractions (Chapter 5), and Mathematical Induction (Chapter 8), as Punjab board marking schemes award step-by-step method marks.',
    'Solve all textbook exercise examples and review exercises first before attempting past papers, paying close attention to domain restrictions in Functions, Binomial Series, and Trigonometric Equations.',
    'Cross-check chapter weightage against your current Punjab BISE pairing scheme to prioritize high-mark long-question chapters during final exam revision.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Mathematics — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/math-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/12KTRPM54MV7_Nc9ifN_kjPMek6wT1oRX/view',

  faqs: [
    {
      question: 'How many chapters are in the updated Class 11 Punjab Board Mathematics textbook?',
      answer:
        'The updated PECTAA Class 11 Mathematics textbook consists of 12 chapters covering Complex Numbers, Functions and Graphs, Quadratic Functions, Matrices, Partial Fractions, Sequences and Series, Probability, Binomial Theorem, Division of Polynomials, Trigonometry, and Limit and Continuity.'
    },
    {
      question: 'Which student groups study Class 11 Mathematics under Punjab Board?',
      answer:
        'Class 11 Mathematics is studied by Intermediate Part 1 (1st Year) students enrolled in FSc Pre-Engineering, ICS (Intermediate in Computer Science), and General Science across all Punjab BISE boards.'
    },
    {
      question: 'Who publishes the Class 11 Mathematics book for Punjab Board?',
      answer:
        'It is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) for all BISE boards in Punjab.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-chemistry', 'class-11-computer-science', 'class-11-biology'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'All 12 chapters of the updated PECTAA Class 11 Mathematics curriculum verified against official syllabus structure and build validation gates.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Mathematics Textbook Punjab Board — 12 Chapters',
    description:
      'Complete guide to the Class 11 Punjab Board Mathematics textbook by PECTAA, covering all 12 chapters, learning outcomes, study tips, and FAQs for 1st Year students.',
    primaryKeyword: 'class 11 mathematics textbook punjab board',
    secondaryKeywords: [
      '1st year math book punjab board pectaa',
      'fsc part 1 mathematics 12 chapters punjab',
      'ics part 1 math syllabus punjab board',
      'pectaa class 11 mathematics book'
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
