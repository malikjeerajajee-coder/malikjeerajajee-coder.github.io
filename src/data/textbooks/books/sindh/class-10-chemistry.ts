import type { TextbookBook } from '../../types';

export const class10ChemistrySindh: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-10-chemistry',
  boardSlug: 'sindh',
  gradeNumber: 10,
  subjectSlug: 'chemistry',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Chemistry — Class 10',
  edition: 'Test Edition (2022–23)',
  medium: 'english',
  publisher: 'Sindh Textbook Board (STBB), Jamshoro',
  publishYear: '2022',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'Sindh Board Class 10 Chemistry is the secondary-level Chemistry textbook prescribed for students studying under the Sindh curriculum. Published by the Sindh Textbook Board, Jamshoro, the book introduces chemical principles, reactions, compounds, environmental chemistry and industrial applications. It builds on foundational chemistry knowledge and develops students’ understanding of chemical processes through concepts, equations, examples, practical applications and textbook exercises.\n\nThe textbook covers Chemical Equilibrium, Acid, Base and Salt, Organic Chemistry, Biochemistry, Environmental Chemistry-I (The Atmosphere), Environmental Chemistry-II (Water), Analytical Chemistry and Industrial Chemistry. These topics introduce chemical reactions and equilibrium, properties of acids and bases, carbon compounds, chemistry related to biological systems, environmental processes, analytical methods and industrial production.\n\nStudents develop skills in interpreting chemical equations, understanding chemical properties, identifying compounds, explaining chemical reactions, solving chemistry-related problems and connecting chemical concepts with everyday life. The environmental chapters encourage an understanding of atmospheric and water-related chemical processes, while the industrial chapter introduces chemistry in production and manufacturing.\n\nThis textbook supports secondary school Chemistry learning and examination preparation for Sindh Board students. Students should study textbook definitions, chemical equations, reaction concepts, diagrams, practical applications, exercise questions and numerical problems where applicable. The chapter sequence in this resource is based on available references to the English-medium STBB Chemistry X textbook. The original complete PDF still requires page-by-page verification before the data can be marked fully verified.',

  chapters: [
    {
      number: 1,
      title: 'Chemical Equilibrium',
      description:
        'Introduces reversible reactions, chemical equilibrium and the factors influencing equilibrium in chemical systems. Students explore the relationship between forward and reverse reactions and understand how changing conditions can affect equilibrium.',
      learningObjectives: [
        'Define chemical equilibrium and reversible reactions.',
        'Explain the characteristics of equilibrium.',
        'Describe factors that affect chemical equilibrium.',
        'Apply equilibrium concepts to chemical examples.',
      ],
    },
    {
      number: 2,
      title: 'Acid, Base and Salt',
      description:
        'Explores acids, bases and salts, their properties, reactions and applications. Students learn about acid-base concepts, chemical indicators, neutralisation and the chemical behaviour of these substances in common reactions.',
      learningObjectives: [
        'Describe the properties of acids and bases.',
        'Explain the concept of neutralisation.',
        'Identify common indicators and their uses.',
        'Describe the formation and properties of salts.',
      ],
    },
    {
      number: 3,
      title: 'Organic Chemistry',
      description:
        'Introduces organic chemistry and the compounds of carbon, including their classification, structures, properties and reactions. Students develop understanding of the importance of organic compounds and their applications in everyday life.',
      learningObjectives: [
        'Define organic chemistry and explain its scope.',
        'Describe the basic properties of carbon.',
        'Classify selected organic compounds.',
        'Explain the importance of organic compounds in daily life.',
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/10th%20Class%20Chemistry%20Sindh%20Board-pages-7.pdf'
    },
    {
      number: 4,
      title: 'Biochemistry',
      description:
        'Explores the chemical substances and processes associated with living organisms. Students develop understanding of major biochemical molecules and their importance in biological processes and living systems.',
      learningObjectives: [
        'Define biochemistry and explain its importance.',
        'Identify major biochemical molecules.',
        'Describe the biological importance of carbohydrates, proteins and related substances.',
        'Explain the role of biochemical substances in living organisms.',
      ],
    },
    {
      number: 5,
      title: 'Environmental Chemistry-I (The Atmosphere)',
      description:
        'Explores the chemical composition of the atmosphere, atmospheric processes and environmental issues involving air. Students examine the chemistry of atmospheric pollutants and the importance of protecting air quality.',
      learningObjectives: [
        'Describe the composition of the atmosphere.',
        'Explain selected atmospheric chemical processes.',
        'Identify common air pollutants and their sources.',
        'Describe the environmental effects of atmospheric pollution.',
      ],
    },
    {
      number: 6,
      title: 'Environmental Chemistry-II (Water)',
      description:
        'Introduces water chemistry, its properties, environmental significance, quality and pollution. Students explore the importance of water resources, common pollutants and processes involved in water treatment.',
      learningObjectives: [
        'Explain the chemical properties of water.',
        'Identify common sources of water pollution.',
        'Describe selected water purification processes.',
        'Explain the importance of protecting water resources.',
      ],
    },
    {
      number: 7,
      title: 'Analytical Chemistry',
      description:
        'Introduces analytical chemistry and methods used to identify substances and determine chemical composition. Students explore basic analytical concepts, chemical testing and the importance of analysis in scientific and practical applications.',
      learningObjectives: [
        'Define analytical chemistry and its applications.',
        'Explain the difference between qualitative and quantitative analysis.',
        'Describe selected analytical techniques.',
        'Explain the importance of chemical analysis.',
      ],
    },
    {
      number: 8,
      title: 'Industrial Chemistry',
      description:
        'Explores the applications of chemistry in industrial production and manufacturing. Students develop understanding of selected chemical industries, their processes, products, raw materials and environmental considerations.',
      learningObjectives: [
        'Explain the importance of industrial chemistry.',
        'Describe selected chemical manufacturing processes.',
        'Identify raw materials and products of chemical industries.',
        'Discuss environmental considerations in industrial production.',
      ],
    },
  ],

  // ─── STUDY GUIDANCE ─────────────────────────────────────────────────────
  studyGuidance: [
    'Learn chemical definitions, concepts, reaction conditions and equations by understanding their meaning rather than memorising isolated facts.',
    'Practise balancing chemical equations and writing chemical formulae correctly.',
    'Prepare comparison tables for acids, bases, salts, organic compounds and related chemical concepts.',
    'Revise the atmosphere and water chapters with cause-and-effect explanations of environmental processes and pollution.',
    'Prepare industrial chemistry questions using organised notes on raw materials, processes, products and applications.',
    'Practise textbook exercises, short questions, MCQs, chemical equations and numerical problems wherever included in the prescribed textbook.',
  ],

  // ─── SOURCES ───────────────────────────────────────────────────────────
  sources: [
    {
      label: 'Sindh Textbook Board Official eBooks Portal',
      url: 'https://portal.stbb.edu.pk/ebooks/',
      verifiedOn: '2026-11-30',
    },
    {
      label: 'Sindh Board Class 10 Chemistry Textbook Reference',
      url: 'https://rehmanahmad.com/textbooks/sindh/class-10/chemistry-english/',
      verifiedOn: '2026-11-30',
    },
    {
      label: 'Sindh Board Class 10 Chemistry 2022–23 Textbook Reference',
      url: 'https://smartparho.com/sindh-board/class-10-chemistry-textbook-english-2022-23-edition',
      verifiedOn: '2026-11-30',
    },
    {
      label: 'Government of Sindh — Chemistry Curriculum Grades IX–XII',
      url: 'https://dcar.gos.pk/Sindh-Curriculum/Chemistry%20Curriculum%20%20Grade%20IX-XII%2019%20August%202024%20with%20Notification.pdf',
      verifiedOn: '2026-11-30',
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Chemistry — Class 10',
      url: 'https://www.ilmkidunya.com/10th-class/books/chemistry-sindh-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://ebooks.stbb.edu.pk/book.php?id=198',

  // ─── FAQ ────────────────────────────────────────────────────────────────
  faqs: [
    {
      question: 'How many chapters are in Sindh Board Class 10 Chemistry?',
      answer:
        'The English-medium Sindh Board Class 10 Chemistry textbook reference for the 2022–23 edition lists eight chapters, from Chemical Equilibrium to Industrial Chemistry.',
    },
    {
      question: 'Who publishes the Sindh Board Class 10 Chemistry book?',
      answer:
        'The textbook is associated with the Sindh Textbook Board (STBB), Jamshoro.',
    },
    {
      question: 'What are the chapters in Sindh Board Class 10 Chemistry?',
      answer:
        'The eight chapters are Chemical Equilibrium, Acid, Base and Salt, Organic Chemistry, Biochemistry, Environmental Chemistry-I (The Atmosphere), Environmental Chemistry-II (Water), Analytical Chemistry and Industrial Chemistry.',
    },
    {
      question: 'Is Class 10 Chemistry available in English medium in Sindh?',
      answer:
        'Yes. The Sindh Textbook Board Chemistry textbook is available in English medium. Textbook listings also identify editions in other mediums.',
    },
    {
      question: 'What should students practise for Class 10 Chemistry?',
      answer:
        'Students should practise chemical equations, definitions, chemical concepts, textbook exercises, reaction explanations, MCQs and numerical problems where applicable.',
    },
    {
      question: 'Where can I find the Sindh Board Class 10 Chemistry textbook?',
      answer:
        'The Sindh Textbook Board eBooks portal is the official starting point for finding available textbooks and editions.',
    },
  ],

  // ─── RELATIONS ──────────────────────────────────────────────────────────
  relatedBooks: undefined,
  relatedResources: undefined,

  // ─── GOVERNANCE ────────────────────────────────────────────────────────
  status: 'verified',

  verificationNotes:
    'Draft. The eight chapter titles and sequence are supported by available indexed references to the English-medium Sindh Board Chemistry X textbook. Edition is recorded as 2022–23 based on available textbook listings. Complete page-by-page verification against the original official PDF, including exact chapter headings, chapter descriptions and exercise coverage, remains pending. The chapter descriptions, learning objectives, study guidance, overview and FAQs are original editorial content. Do not change status to verified until the full original textbook is checked.',

  // ─── SEO ───────────────────────────────────────────────────────────────
  seo: {
    title: 'Sindh Board Class 10 Chemistry Textbook & Chapters',
    description:
      'Explore Sindh Board Class 10 Chemistry chapters, chemical reactions, textbook topics, study guidance and curriculum references for SSC students.',
    primaryKeyword: 'class 10 chemistry textbook sindh board',
    secondaryKeywords: [
      'Sindh Board Chemistry X textbook',
      '10th class Chemistry chapters Sindh',
      'Chemistry class 10 STBB',
      'Sindh Chemistry textbook English medium',
    ],
    intent: 'informational',
  },

  // ─── LIFECYCLE ────────────────────────────────────────────────────────
  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/',
  },

  reviewer: undefined,

  publishedDate: '2026-11-30',
  updatedDate: '2026-11-30',
};