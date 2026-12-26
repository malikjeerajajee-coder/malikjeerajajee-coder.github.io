import type { TextbookBook } from '../../types';

export const class12Mathematics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-12-mathematics',
  boardSlug: 'punjab',
  gradeNumber: 12,
  subjectSlug: 'mathematics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Mathematics — Class 12',
  edition: '2026–27',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 12 Mathematics textbook for Punjab Board (Intermediate Part 2 / HSSC Part II) is published by PECTAA (formerly PCTB) for FSc Pre-Engineering, ICS, and General Science students across all BISE boards in Punjab. Aligned with the updated curriculum for the 2026–27 session, it organizes calculus, differential equations, analytical geometry, conic sections, kinematics, numerical methods, inverse and general trigonometric equations, and vector-valued functions into eleven units.\n\n' +
    'Early and middle units cover graphical representation of functions, further differentiation, integration, differential equations, analytical geometry, conic sections, kinematics, and numerical methods. Later units cover inverse trigonometric functions and their graphs, solution of trigonometric equations, and vector-valued functions and their differentiations.\n\n' +
    'Consistent step-by-step problem solving, theorem and formula mastery, and alignment with your current PECTAA smart syllabus notification and BISE pairing scheme support strong performance in board exams as well as ECAT and university entry tests.',

  chapters: [
    {
      number: 1,
      title: 'Graphical Representation of Functions',
      titleUrdu: undefined,
      description:
        'Covers plotting and analyzing graphs of algebraic, exponential, logarithmic, and hyperbolic functions—including domain, range, monotonicity, asymptotes, and real-life applications.',
      learningObjectives: [
        'Analyze properties, domain, range, and behavior of functions from their graphs',
        'Identify key features such as monotonicity, intercepts, and asymptotes',
        'Solve equations and inequalities involving exponential and logarithmic functions'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'Further Differentiation',
      titleUrdu: undefined,
      description:
        'Extends differentiation techniques and applications—including higher-order derivatives, implicit and parametric differentiation, trigonometric/inverse/exponential/logarithmic derivatives, and analytical applications.',
      learningObjectives: [
        'Differentiate composite, implicit, parametric, and transcendental functions accurately',
        'Compute higher-order derivatives and apply differentiation rules systematically',
        'Use derivatives to analyze rate of change and function behavior'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'Integration',
      titleUrdu: undefined,
      description:
        'Covers antiderivatives and indefinite/definite integration methods—including substitution, integration by parts, partial fractions, trigonometric integrals, and properties of definite integrals.',
      learningObjectives: [
        'Evaluate indefinite and definite integrals using substitution, parts, and partial fractions',
        'Apply trigonometric identities and standard integral forms to simplify expressions',
        'Use properties of definite integrals to solve integration problems accurately'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Differential Equations',
      titleUrdu: undefined,
      description:
        'Introduces ordinary differential equations—order and degree, separable and first-order equations, general and particular solutions, and real-life modeling applications.',
      learningObjectives: [
        'Identify order, degree, and type of a differential equation and verify solutions',
        'Solve separable and first-order differential equations to find general and particular solutions',
        'Interpret how differential equations model rates of change in applied problems'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Analytical Geometry',
      titleUrdu: undefined,
      description:
        'Covers coordinate geometry in the plane—distance, section formulas, slopes, equations of straight lines, angles between lines, concurrency, and area/geometric relations.',
      learningObjectives: [
        'Derive and apply formulas for distance, division of segments, slope, and line equations',
        'Calculate angles between lines and conditions for parallel or perpendicular lines',
        'Solve geometric locus and coordinate problems systematically'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'Conic Section',
      titleUrdu: undefined,
      description:
        'Examines circles, parabolas, ellipses, and hyperbolas—standard and general equations, vertices, foci, directrices, eccentricity, and tangents and normals.',
      learningObjectives: [
        'Identify conic sections from standard and general second-degree equations',
        'Determine key geometric elements such as center, foci, vertices, axes, and eccentricity',
        'Find equations of tangents, normals, and conic curves meeting given conditions'
      ],
      estimatedHours: undefined
    },
    {
      number: 7,
      title: 'Kinematics',
      titleUrdu: undefined,
      description:
        'Applies calculus and motion concepts to rectilinear and planar motion—displacement, velocity, acceleration, and kinematic relationships.',
      learningObjectives: [
        'Relate position, velocity, and acceleration using derivatives and integrals',
        'Analyze motion under varying and constant acceleration conditions',
        'Solve kinematics problems involving trajectory and rate-of-change relationships'
      ],
      estimatedHours: undefined
    },
    {
      number: 8,
      title: 'Numerical Method',
      titleUrdu: undefined,
      description:
        'Introduces numerical approximation techniques for solving equations and mathematical problems iteratively when closed-form solutions are impractical.',
      learningObjectives: [
        'Explain the purpose and iterative nature of numerical approximation methods',
        'Apply numerical root-finding or approximation steps systematically to given accuracy',
        'Evaluate convergence and limitations of numerical methods'
      ],
      estimatedHours: undefined
    },
    {
      number: 9,
      title: 'Inverse Trigonometric Functions and Their Graphs',
      titleUrdu: undefined,
      description:
        'Covers inverse trigonometric functions, principal value branches, domains and ranges, graphical behavior, identities, and calculus or algebraic properties.',
      learningObjectives: [
        'State principal value domains and ranges for inverse trigonometric functions',
        'Interpret and sketch graphs of inverse trigonometric functions accurately',
        'Simplify expressions and prove identities involving inverse trigonometric functions'
      ],
      estimatedHours: undefined
    },
    {
      number: 10,
      title: 'Solution of Trigonometric Equations',
      titleUrdu: undefined,
      description:
        'Focuses on finding general and principal solutions of trigonometric equations using trigonometric identities, periodicity, and algebraic factorization.',
      learningObjectives: [
        'Solve basic and multi-angle trigonometric equations within specified intervals',
        'Write general solutions using periodicity of trigonometric functions',
        'Combine algebraic and trigonometric identities to solve equations accurately'
      ],
      estimatedHours: undefined
    },
    {
      number: 11,
      title: 'Vector Valued Functions and Their Differentiations',
      titleUrdu: undefined,
      description:
        'Introduces vector-valued functions of a single parameter, curves in space/plane, limits and continuity, and differentiation of vector functions.',
      learningObjectives: [
        'Represent curves and motion using vector-valued functions',
        'Differentiate vector-valued functions component-wise and apply differentiation rules',
        'Interpret tangent and rate-of-change vectors for vector-valued functions'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Keep a formula and identity sheet for differentiation rules, integration techniques, conic section elements, and trigonometric identities, and review it before every practice session.',
    'Write out every algebraic, calculus, and geometric step cleanly rather than skipping intermediate steps, which reduces sign and chain-rule errors.',
    'Practice past papers and exercise questions under timed conditions to build speed for board exams and ECAT/entry tests.',
    'Check your current PECTAA smart syllabus notification and Punjab BISE pairing scheme before final exam revision to verify included topics and exercise items.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'PECTAA 2nd Year Mathematics New Text Book 2026-27 - Taleem360',
      url: 'https://www.taleem360.com/pectaa-2nd-year-mathematics-new-text-book-pdf',
      verifiedOn: '2026-11-29'
    },
    {
      label: '2nd Year (12th Class) Mathematics Smart Syllabus 2027 PECTAA - PaperBanao',
      url: 'https://www.paperbanao.app/smart-syllabus/12th-class/mathematics',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1eXZ_nDz7qMOKQZuRYBLxnx91O9Q0F9mW/view',

  faqs: [
    {
      question: 'How many units are in the updated 2026–27 Class 12 Punjab Board Mathematics textbook?',
      answer:
        'The updated 2026–27 PECTAA Class 12 Mathematics textbook has 11 units covering graphical representation of functions, further differentiation, integration, differential equations, analytical geometry, conic sections, kinematics, numerical methods, inverse trigonometric functions and their graphs, solution of trigonometric equations, and vector-valued functions and their differentiations.'
    },
    {
      question: 'Which students study Class 12 Mathematics under Punjab Board?',
      answer:
        'Class 12 Mathematics is studied by Intermediate Part 2 (2nd Year) FSc Pre-Engineering, ICS, and General Science students across all BISE boards in Punjab.'
    },
    {
      question: 'Who publishes the updated Class 12 Mathematics textbook for Punjab Board?',
      answer:
        'The updated Class 12 Mathematics textbook for Punjab Board is published under PECTAA (formerly PCTB).'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-12-physics', 'class-12-computer-science', 'class-11-mathematics'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'Verified 11-unit structure of updated 2026–27 PECTAA Class 12 Mathematics textbook against syllabus and textbook listings; direct official PDF URL left unassumed where not confirmed in search results.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 12 Math Book PDF – Punjab Board PECTAA 2026–27',
    description:
      'Class 12 Math book PDF for Punjab Board (PECTAA). See the 11 units, what the book covers, and study tips for the 2026–27 session.',
    primaryKeyword: '12 math book pdf punjab board',
    secondaryKeywords: [
      '12 math book pdf punjab text board pakistan',
      '2nd year math book punjab board pectaa',
      '12th class mathematics syllabus 2026 2027 punjab',
      'fsc part 2 math 11 units punjab',
      'pectaa class 12 mathematics book'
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
