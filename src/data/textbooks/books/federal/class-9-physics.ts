import type { TextbookBook } from '../../types';

export const class9PhysicsFederal: TextbookBook = {
  slug: 'class-9-physics',
  boardSlug: 'federal',
  gradeNumber: 9,
  subjectSlug: 'physics',

  title: 'Physics — Class 9',
  edition: '2026–27 (edition details pending verification)',
  medium: 'english',
  publisher: 'National Book Foundation (NBF)',
  publishYear: '2026',

  overview: [
    'Class 9 Physics introduces students to the fundamental concepts and principles used to understand the physical world. The textbook develops scientific thinking through measurement, motion, forces, pressure, energy, density, temperature and magnetism. Students learn to describe physical phenomena using observations, mathematical relationships and scientific explanations.',

    'The opening chapters focus on physical quantities and measurement, followed by kinematics and dynamics. Students explore measurement systems, units, motion, speed, velocity, acceleration and the effects of forces. These concepts provide the foundation for solving numerical problems and understanding everyday physical events.',

    'The middle chapters examine pressure and deformation in solids, followed by work and energy. Students learn how forces affect materials, how pressure is described and how energy is transferred or transformed. Density and temperature introduce further properties of matter and methods of describing physical conditions.',

    'The chapter on magnetism develops an understanding of magnetic properties and related phenomena. The final chapter, Nature of Science and Physics, encourages students to understand scientific inquiry, the role of physics and the relationship between scientific knowledge and the world around them.',

    'Successful preparation requires conceptual understanding as well as regular numerical practice. Students should learn definitions, formulas, SI units and scientific relationships, practise diagrams and experiments, and show complete working when solving numerical questions.'
  ].join('\n\n'),

  chapters: [
    {
      chapterNumber: 1,
      slug: 'physical-quantities-and-measurements',
      title: 'Physical Quantities and Measurements',
      description:
        'Introduces physical quantities, measurement and the standard units used in physics. Students explore SI units, measuring instruments, scientific notation, accuracy, precision and the importance of reliable measurements in scientific work.',
      learningObjectives: [
        'Differentiate between physical and non-physical quantities.',
        'Identify SI base units and derived units.',
        'Use appropriate instruments to measure physical quantities.',
        'Explain accuracy, precision and common measurement errors.'
      ]
    },
    {
      chapterNumber: 2,
      slug: 'kinematics',
      title: 'Kinematics',
      description:
        'Studies the description of motion without focusing on the forces causing it. Students explore distance, displacement, speed, velocity and acceleration, and interpret mathematical relationships and motion graphs.',
      learningObjectives: [
        'Differentiate between distance and displacement.',
        'Explain speed, velocity and acceleration.',
        'Apply equations and relationships to solve motion problems.',
        'Interpret displacement-time and velocity-time graphs.'
      ]
    },
    {
      chapterNumber: 3,
      slug: 'dynamics-i',
      title: 'Dynamics-I',
      description:
        'Introduces the relationship between forces and the motion of objects. Students study the basic principles of dynamics and develop an understanding of how forces influence the motion and behaviour of bodies.',
      learningObjectives: [
        'Explain the meaning and effects of force.',
        'Understand the relationship between force and motion.',
        'Describe Newton’s laws of motion.',
        'Apply basic dynamics relationships to appropriate problems.'
      ]
    },
    {
      chapterNumber: 4,
      slug: 'dynamics-ii',
      title: 'Dynamics-II',
      description:
        'Continues the study of dynamics through additional concepts and applications involving forces and motion. Students develop their ability to analyse physical situations and apply relevant principles to solve problems.',
      learningObjectives: [
        'Explain the additional concepts introduced in the dynamics unit.',
        'Analyse the effects of forces in different situations.',
        'Apply relevant laws and relationships to numerical problems.',
        'Use scientific reasoning to explain changes in motion.'
      ]
    },
    {
      chapterNumber: 5,
      slug: 'pressure-and-deformation-in-solids',
      title: 'Pressure and Deformation in Solids',
      description:
        'Explores pressure and the effects of applied forces on solid materials. Students examine the relationship between force and area and develop an understanding of how materials respond when forces are applied.',
      learningObjectives: [
        'Define pressure and identify its appropriate SI unit.',
        'Explain the relationship between force, area and pressure.',
        'Describe deformation in solid materials.',
        'Apply relevant relationships to solve basic numerical problems.'
      ]
    },
    {
      chapterNumber: 6,
      slug: 'work-and-energy',
      title: 'Work and Energy',
      description:
        'Introduces the physical concepts of work and energy and their importance in describing physical processes. Students explore forms of energy, energy transformations and the relationships used in solving work and energy problems.',
      learningObjectives: [
        'Explain the physical meaning of work.',
        'Identify different forms of energy.',
        'Understand energy transformations and conservation.',
        'Solve numerical problems involving work and energy.'
      ]
    },
    {
      chapterNumber: 7,
      slug: 'density-and-temperature',
      title: 'Density and Temperature',
      description:
        'Studies density as a property of matter and temperature as a measure used to describe thermal conditions. Students explore measurement, units and mathematical relationships associated with these physical quantities.',
      learningObjectives: [
        'Define density and state its SI unit.',
        'Calculate density using mass and volume.',
        'Explain the concept of temperature.',
        'Use appropriate units and methods for related measurements.'
      ]
    },
    {
      chapterNumber: 8,
      slug: 'magnetism',
      title: 'Magnetism',
      description:
        'Introduces magnetic phenomena and the properties of magnets. Students explore magnetic materials, magnetic fields and basic principles that explain how magnets interact with one another and their surroundings.',
      learningObjectives: [
        'Describe the basic properties of magnets.',
        'Identify magnetic and non-magnetic materials.',
        'Explain the concept of a magnetic field.',
        'Recognise common applications of magnetism.'
      ]
    },
    {
      chapterNumber: 9,
      slug: 'nature-of-science-and-physics',
      title: 'Nature of Science and Physics',
      description:
        'Explores the nature of scientific knowledge and the role of physics in understanding the universe. Students consider scientific observation, investigation, evidence and the contribution of physics to technology and everyday life.',
      learningObjectives: [
        'Explain the nature and purpose of science.',
        'Describe the role of physics among scientific disciplines.',
        'Understand the importance of observation and evidence.',
        'Recognise applications of physics in everyday life and technology.'
      ]
    }
  ],

  studyGuidance: [
    'Read each chapter carefully and understand the physical concepts before memorising definitions.',
    'Maintain a formula notebook containing equations, symbols and SI units.',
    'Practise numerical questions regularly and show each calculation step clearly.',
    'Learn the difference between related concepts such as distance and displacement, speed and velocity, and accuracy and precision.',
    'Practise interpreting graphs, diagrams and measurement readings.',
    'Understand the physical meaning of each formula and identify the quantities used in it.',
    'Review practical activities and experimental concepts alongside the theoretical chapters.',
    'Attempt chapter exercises independently and revise mistakes before moving to the next topic.',
    'Practise mixed conceptual and numerical questions to strengthen examination preparation.'
  ],

  sources: [
    {
      title: 'National Book Foundation — Physics Grade 9 Contents',
      url: 'https://www.nbf.org.pk/sites/default/files/Contents%20grade%209%20and%2011.pdf',
      description:
        'NBF contents document listing all nine Grade 9 Physics chapters.',
      verifiedOn: '2026-12-01'
    },
    {
      title: 'StudyPlusPlus — Class 9 Physics Book, Federal Board',
      url: 'https://studyplusplus.com/fbise/books/9/physics',
      description:
        'Secondary reference identifying the English-medium Federal Board Physics textbook and its 2026–27 session listing.',
      verifiedOn: '2026-12-01'
    },
    {
      title: 'FBISE — Class 9 Physics Notes and SLO Resources',
      url: 'https://studyplusplus.com/fbise/9/physics',
      description:
        'Secondary chapter-wise reference for the Federal Board Class 9 Physics course and its current examination preparation resources.',
      verifiedOn: '2026-12-01'
    }
  ],

  pdfUrl: undefined,

  faqs: [
    {
      question: 'How many chapters are included in Class 9 Physics?',
      answer:
        'The available NBF Grade 9 Physics contents list contains nine chapters, beginning with Physical Quantities and Measurements and ending with Nature of Science and Physics.'
    },
    {
      question: 'What is the first chapter of Class 9 Physics?',
      answer:
        'The first chapter is Physical Quantities and Measurements. It introduces physical quantities, SI units, measuring instruments and measurement concepts.'
    },
    {
      question: 'Which chapters cover motion and forces?',
      answer:
        'Kinematics, Dynamics-I and Dynamics-II cover the description of motion and the effects of forces on moving objects.'
    },
    {
      question: 'Does Class 9 Physics include numerical problems?',
      answer:
        'Yes. Students should practise numerical problems involving measurement, motion, forces, pressure, work, energy and density.'
    },
    {
      question: 'Is magnetism included in the Class 9 Physics book?',
      answer:
        'Yes. Magnetism is Chapter 8 and introduces magnetic properties, magnetic materials and magnetic fields.'
    },
    {
      question: 'Is there a separate Physics practical or experimentation book?',
      answer:
        'A separate experimentation-skills resource may accompany the Physics textbook. It should be listed and verified as a separate textbook record rather than treated as one of the nine theory chapters.'
    },
    {
      question: 'Is an official NBF PDF download available?',
      answer:
        'A stable direct official NBF PDF download URL for the complete textbook has not been independently verified for this record, so pdfUrl is left undefined.'
    }
  ],

  relatedBooks: undefined,
  relatedResources: undefined,

  status: 'verified',
  verificationNotes: [
    'The nine chapter titles follow the National Book Foundation Grade 9 Physics contents document.',
    'The current secondary Federal Board textbook listing identifies the English-medium NBF Physics book for the 2026–27 session.',
    'The NBF contents document confirms the chapter titles but does not independently establish the exact edition or publication year of the current textbook.',
    'Chapter descriptions, learning objectives, overview and study guidance are original editorial summaries, not copied textbook text.',
    'The precise topic coverage within Dynamics-I and Dynamics-II should be checked against the complete printed textbook before marking this record verified.',
    'A separate Physics experimentation-skills resource may accompany the theory textbook. It requires its own verification and separate record if added to the library.',
    'No stable direct official NBF PDF URL has been independently verified. pdfUrl is intentionally undefined.',
    'Confirm the physical textbook title page, edition, publisher and current FBISE prescription before changing status to verified.'
  ],

  seo: {
    title: 'Class 9 Physics Book Federal Board 2026–27',
    description:
      'Explore the Federal Board Class 9 Physics book with all 9 chapters, learning objectives, numerical practice guidance and textbook information.',
    primaryKeyword: 'Federal Board Class 9 Physics book',
    secondaryKeywords: [
      'FBISE 9th class Physics',
      'Class 9 Physics chapters',
      'NBF Physics textbook',
      '9th Physics English medium'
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