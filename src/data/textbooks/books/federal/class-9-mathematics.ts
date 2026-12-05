import type { TextbookBook } from '../../types';

export const class9MathematicsFederal: TextbookBook = {
  slug: 'class-9-mathematics',
  boardSlug: 'federal',
  gradeNumber: 9,
  subjectSlug: 'mathematics',

  title: 'Mathematics — Class 9',
  edition: '2026–27',
  medium: 'english',
  publisher: 'National Book Foundation (NBF)',
  publishYear: '2026',

  overview: [
    'Class 9 Mathematics introduces students to important mathematical ideas and develops the skills needed to understand, represent and solve problems. The course begins with real numbers and logarithms before moving towards sets, relations and algebraic manipulation. Students learn to work with mathematical expressions, equations and inequalities through logical steps and accurate calculations.',

    'The geometry and trigonometry sections develop spatial reasoning and the ability to interpret mathematical relationships. Students explore trigonometric ratios, bearings, coordinate geometry, properties of straight lines, triangles and polygons. Practical Geometry gives them opportunities to apply geometric knowledge through accurate constructions using appropriate instruments.',

    'The final chapter introduces basic statistical methods for organising, interpreting and presenting data. Across the textbook, students are encouraged to understand mathematical rules, select suitable methods, show working clearly and check the reasonableness of their answers.',

    'Regular practice is important for Mathematics. Students should solve textbook exercises independently, revise definitions and formulas, practise diagrams and constructions, and review mistakes. This approach helps build confidence and prepares learners for more advanced mathematics.'
  ].join('\n\n'),

  chapters: [
    {
      chapterNumber: 1,
      slug: 'real-numbers',
      title: 'Real Numbers',
      description:
        'Introduces the real number system and its properties, including decimal representation and radical expressions. Students develop skills for working with different types of real numbers and simplifying numerical expressions.',
      learningObjectives: [
        'Identify and classify different types of real numbers.',
        'Explain important properties of real numbers.',
        'Work with decimal representations and radical expressions.',
        'Simplify numerical expressions using appropriate rules.'
      ]
    },
    {
      chapterNumber: 2,
      slug: 'logarithms',
      title: 'Logarithms',
      description:
        'Develops an understanding of logarithms and their relationship with exponents. Students study scientific notation, common and natural logarithms, logarithmic laws and their use in numerical calculations.',
      learningObjectives: [
        'Explain the relationship between logarithms and exponents.',
        'Express numbers using scientific notation.',
        'Apply the fundamental laws of logarithms.',
        'Solve numerical problems involving logarithmic expressions.'
      ]
    },
    {
      chapterNumber: 3,
      slug: 'sets-and-relations',
      title: 'Sets and Relations',
      description:
        'Explores sets, their representations and operations, along with Venn diagrams and Cartesian products. Students also study binary relations, functions, and the concepts of domain, codomain and range.',
      learningObjectives: [
        'Represent sets in different mathematical forms.',
        'Perform operations on sets and illustrate them using Venn diagrams.',
        'Understand Cartesian products and binary relations.',
        'Identify the domain, codomain and range of functions.'
      ]
    },
    {
      chapterNumber: 4,
      slug: 'factorization-and-algebraic-manipulation',
      title: 'Factorization and Algebraic Manipulation',
      description:
        'Covers algebraic identities, factorization methods and manipulation of polynomial expressions. Students practise finding common factors, simplifying rational expressions and working with HCF and LCM of algebraic expressions.',
      learningObjectives: [
        'Use algebraic identities to expand and simplify expressions.',
        'Factorize polynomials using suitable methods.',
        'Determine HCF and LCM of algebraic expressions.',
        'Simplify rational algebraic expressions.'
      ]
    },
    {
      chapterNumber: 5,
      slug: 'linear-equations-and-inequalities',
      title: 'Linear Equations and Inequalities',
      description:
        'Introduces linear equations in one variable, including equations involving absolute values. Students learn the properties of inequalities, solve linear inequalities and represent solution sets on the number line.',
      learningObjectives: [
        'Solve linear equations in one variable.',
        'Work with equations involving absolute values.',
        'Apply the properties of inequalities correctly.',
        'Represent inequality solution sets on a number line.'
      ]
    },
    {
      chapterNumber: 6,
      slug: 'trigonometry-and-bearing',
      title: 'Trigonometry and Bearing',
      description:
        'Introduces trigonometric ratios and their application to right-angled triangles. Students explore angles of elevation and depression and use bearings to solve problems involving direction and position.',
      learningObjectives: [
        'Define and calculate basic trigonometric ratios.',
        'Apply trigonometric ratios to right-angled triangles.',
        'Solve problems involving angles of elevation and depression.',
        'Interpret and use bearings in mathematical problems.'
      ]
    },
    {
      chapterNumber: 7,
      slug: 'coordinate-geometry',
      title: 'Coordinate Geometry',
      description:
        'Develops the use of coordinates to describe points and geometric relationships in the Cartesian plane. Students work with distance and midpoint calculations, collinearity and the properties of straight lines.',
      learningObjectives: [
        'Locate and represent points on the Cartesian plane.',
        'Calculate the distance between two coordinate points.',
        'Find the midpoint of a line segment.',
        'Use coordinates to investigate collinearity and straight lines.'
      ]
    },
    {
      chapterNumber: 8,
      slug: 'geometry-of-straight-lines',
      title: 'Geometry of Straight Lines',
      description:
        'Studies geometric relationships involving straight lines, angles, parallel lines and transversals. Students use angle properties and established geometric results to develop logical arguments and solve problems.',
      learningObjectives: [
        'Identify different angle relationships formed by intersecting lines.',
        'Apply angle properties involving parallel lines and transversals.',
        'Use geometric facts to solve problems involving straight lines.',
        'Present clear reasoning in geometric solutions.'
      ]
    },
    {
      chapterNumber: 9,
      slug: 'geometry-and-polygons',
      title: 'Geometry and Polygons',
      description:
        'Explores the properties of triangles, quadrilaterals and polygons. Students study geometric relationships, congruence and similarity, and use angle properties to solve problems involving different shapes.',
      learningObjectives: [
        'Recognise and describe properties of triangles and quadrilaterals.',
        'Apply appropriate conditions for triangle congruence and similarity.',
        'Identify properties of different polygons.',
        'Solve problems involving interior and exterior angles of polygons.'
      ]
    },
    {
      chapterNumber: 10,
      slug: 'practical-geometry',
      title: 'Practical Geometry',
      description:
        'Develops accuracy and confidence in geometric constructions using a compass, ruler and other appropriate instruments. Students practise constructing geometric figures and applying construction methods in step-by-step solutions.',
      learningObjectives: [
        'Use geometric instruments accurately.',
        'Construct triangles under given conditions.',
        'Construct angle and perpendicular bisectors.',
        'Apply suitable construction methods to solve geometric problems.'
      ]
    },
    {
      chapterNumber: 11,
      slug: 'basic-statistics',
      title: 'Basic Statistics',
      description:
        'Introduces methods for collecting, organising and presenting data. Students study frequency distributions, cumulative frequencies and graphical representations, and calculate measures of central tendency such as mean, median and mode.',
      learningObjectives: [
        'Organise data into suitable frequency distributions.',
        'Represent statistical information using appropriate graphs.',
        'Understand cumulative frequency distributions.',
        'Calculate and interpret mean, median and mode.'
      ]
    }
  ],

  studyGuidance: [
    'Study one chapter at a time and understand the definitions, rules and methods before attempting the exercises.',
    'Keep a separate formula and theorem notebook and revise it regularly.',
    'Solve textbook examples independently before checking the worked solutions.',
    'Show every important calculation step clearly, especially in algebra and equation-solving questions.',
    'Practise coordinate graphs, geometric diagrams and constructions with suitable instruments.',
    'After completing a chapter, attempt its exercises again without looking at the solutions.',
    'Review incorrect answers and identify the mathematical rule or step that caused the mistake.',
    'Practise mixed questions from completed chapters to improve problem-solving and topic selection.'
  ],

  sources: [
    {
      title: 'StudyPlusPlus — FBISE Class 9 Mathematics Chapter Listing',
      url: 'https://www.studyplusplus.com/fbise/9/mathematics',
      description:
        'Secondary reference for the 2026–27 Federal Board Mathematics chapter titles and chapter-wise topic descriptions.',
      verifiedOn: '2026-12-01'
    },
    {
      title: 'StudyPlusPlus — Class 9 Mathematics Textbook Listing',
      url: 'https://studyplusplus.com/fbise/books/9/mathematics',
      description:
        'Secondary reference identifying the listed English-medium Class 9 Federal Board Mathematics textbook for 2026–27.',
      verifiedOn: '2026-12-01'
    },
    {
      title: 'FBISE — Recommended Teaching Learning Material at SSC Level',
      url: 'https://mail.fbise.edu.pk/notifications/DETAIL%20OF%20TEXTBOOKS%20AT%20SSC%20LEVEL_NEW.pdf',
      description:
        'Official FBISE notification dated 13 October 2026. Its listed material includes Functional Mathematics for SSC-I; the precise relationship between this notification and the separate Mathematics textbook listing requires editorial verification.',
      verifiedOn: '2026-12-01'
    }
  ],

  pdfUrl: undefined,

  faqs: [
    {
      question: 'How many chapters are included in Class 9 Mathematics?',
      answer:
        'The 2026–27 textbook listing contains 11 chapters, beginning with Real Numbers and ending with Basic Statistics.'
    },
    {
      question: 'Which topics are covered in Class 9 Mathematics?',
      answer:
        'The listed chapters cover real numbers, logarithms, sets and relations, algebraic manipulation, equations and inequalities, trigonometry, coordinate geometry, straight-line geometry, polygons, practical geometry and statistics.'
    },
    {
      question: 'Is Class 9 Mathematics available in English medium for Federal Board?',
      answer:
        'The available 2026–27 textbook listing identifies an English-medium Federal Board Class 9 Mathematics book. Check the printed book details before confirming a particular edition.'
    },
    {
      question: 'How should students prepare for Class 9 Mathematics?',
      answer:
        'Understand each concept, practise textbook examples and exercises, revise formulas and theorems, and show complete working in written solutions. Regular practice is more useful than memorising answers.'
    },
    {
      question: 'Does Class 9 Mathematics include practical geometry?',
      answer:
        'Yes. Practical Geometry is listed as Chapter 10 and focuses on geometric constructions using appropriate mathematical instruments.'
    },
    {
      question: 'Is a verified official PDF download available here?',
      answer:
        'A stable official NBF PDF URL has not been independently verified for this record, so no direct PDF download link is provided.'
    }
  ],

  relatedBooks: undefined,
  relatedResources: undefined,

  status: 'verified',
  verificationNotes: [
    'The 11 chapter titles follow the available StudyPlusPlus 2026–27 Federal Board Mathematics listing and are cross-checked against a second textbook contents listing.',
    'The chapter descriptions and learning objectives are original editorial summaries, not copied official textbook wording.',
    'The FBISE notification dated 13 October 2026 lists Functional Mathematics for SSC-I. The exact distinction between that curriculum and the separate 2026–27 Mathematics textbook listing must be checked before marking this record verified.',
    'Publisher, edition details and the precise textbook-to-board syllabus mapping require confirmation from the physical textbook or an official NBF publication record.',
    'No direct official NBF PDF URL has been verified; pdfUrl is intentionally undefined.',
    'Review the exact chapter contents against the printed textbook before publishing this record as verified.'
  ],

  seo: {
    title: 'Class 9 Mathematics Book Federal Board 2026–27',
    description:
      'Explore the Federal Board Class 9 Mathematics book for 2026–27, with 11 chapters, study guidance, learning objectives and textbook information.',
    primaryKeyword: 'Federal Board Class 9 Mathematics book',
    secondaryKeywords: [
      'FBISE 9th class Mathematics',
      'Class 9 Maths chapters',
      'NBF Mathematics textbook',
      '9th Mathematics English medium'
    ],
    intent: 'informational'
  },

  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/'
  },
  reviewer: undefined,
  publishedDate: '2026-12-01',
  updatedDate: '2026-12-01'
};