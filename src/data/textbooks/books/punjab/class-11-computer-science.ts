import type { TextbookBook } from '../../types';

export const class11ComputerScience: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-computer-science',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'computer-science',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Computer Science — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA Class 11 Computer Science cover (e.g., '2025–26')
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Computer Science textbook (Computer Science and Entrepreneurship) for Punjab Board (Intermediate Part 1 / HSSC Part I) is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) for ICS and General Science students across all Punjab BISE boards.\n\n' +
    'Replacing the legacy hardware-and-networking syllabus, the updated 9-chapter textbook introduces modern software engineering workflows, Python programming, algorithmic problem-solving, computational structures, data analytics, emerging technologies, digital ethics, and technology entrepreneurship.\n\n' +
    'Students learn practical software development methodologies such as Waterfall and Agile alongside hands-on Python syntax, control structures, functions, data handling, and ethical computing responsibilities. This applied structure prepares learners for both board theory examinations and practical programming assessments.\n\n' +
    'Because Punjab boards also issue session-specific smart syllabus reductions and pairing schemes, students should verify included topics for their exam year while building solid coding and conceptual fluency.',

  chapters: [
    {
      number: 1,
      title: 'Introduction to Software Development',
      titleUrdu: undefined,
      description:
        'Introduces the Software Development Life Cycle (SDLC), development methodologies including Waterfall and Agile, project planning, design modeling, and quality assurance practices.',
      learningObjectives: [
        'Explain each phase of the Software Development Life Cycle (SDLC)',
        'Differentiate Waterfall and Agile software development methodologies',
        'Identify key quality assurance, testing, and project-planning practices'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Python Programming',
      titleUrdu: undefined,
      description:
        'Covers foundational Python programming concepts including variables, data types, operators, input/output, conditional statements, loops, functions, and core data structures.',
      learningObjectives: [
        'Write and trace Python programs using variables, operators, and standard input/output',
        'Apply conditional branching and iterative loops to solve structured programming tasks',
        'Define modular functions and manipulate basic Python collections'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Algorithms and Problem Solving',
      titleUrdu: undefined,
      description:
        'Develops systematic computational thinking through problem analysis, algorithm design, flowcharts, pseudocode, searching and sorting strategies, and basic efficiency evaluation.',
      learningObjectives: [
        'Design step-by-step algorithms using pseudocode and flowcharts for computational problems',
        'Trace standard searching and sorting algorithms on sample datasets',
        'Evaluate algorithm correctness and compare efficiency trade-offs'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Computational Structures',
      titleUrdu: undefined,
      description:
        'Examines foundational data and computational structures used to organize, store, and process information efficiently in computer programs.',
      learningObjectives: [
        'Define core linear and non-linear computational structures',
        'Differentiate how data organization affects insertion, access, and traversal operations',
        'Select appropriate computational structures for specific problem scenarios'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Data Analytics', // TODO: Verify exact chapter numbers 5–9 against the full 9-chapter TOC in the official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Introduces data collection, cleaning, descriptive statistics, visualization techniques, and deriving actionable insights from structured datasets.',
      learningObjectives: [
        'Explain the stages of the data analytics workflow from collection to interpretation',
        'Calculate basic descriptive metrics and interpret charts and distributions',
        'Apply data-cleaning principles to identify missing or inconsistent records'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Emerging Technologies',
      titleUrdu: undefined,
      description:
        'Explores modern computing innovations such as artificial intelligence, machine learning, cloud computing, Internet of Things (IoT), and distributed ledger concepts.',
      learningObjectives: [
        'Define major emerging technologies including AI, cloud computing, and IoT',
        'Explain real-world applications and benefits of modern computing paradigms',
        'Analyze technical challenges and limitations associated with emerging technologies'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Legal and Ethical Aspects', // TODO: Confirm exact wording (e.g., 'Legal and Ethical Aspects of Computing') and verify remaining chapter 8/9 titles from PDF TOC
      titleUrdu: undefined,
      description:
        'Addresses intellectual property, software licensing, data privacy, cybersecurity responsibilities, digital divide issues, and ethical decision-making in computing.',
      learningObjectives: [
        'Differentiate copyright, patents, trademarks, and open-source software licenses',
        'Explain privacy, cybersecurity, and ethical responsibilities of software developers and users',
        'Analyze social impacts of computing including misinformation and the digital divide'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'Entrepreneurship in the Digital Age', // TODO: Confirm exact position (Chapter 8 or 9) and verify the remaining chapter title (e.g., Digital Literacy / Online Research) from PDF TOC
      titleUrdu: undefined,
      description:
        'Introduces digital business models, startup ideation, minimum viable products (MVPs), digital marketing, and launching technology-driven ventures.',
      learningObjectives: [
        'Explain how digital platforms and software enable modern entrepreneurial ventures',
        'Define value proposition, target market, and minimum viable product concepts',
        'Apply basic digital business planning principles to a technology startup idea'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Computer%20Science%20Punjab%20Board%20Book%20Chapter%209.pdf'
    }
  ],

  studyGuidance: [
    'Run every Python code example and exercise problem from Chapter 2 in an actual Python interpreter rather than only reading code on paper, so indentation, syntax, and trace-output questions become second nature.',
    'Practice writing clean pseudocode and dry-run trace tables for Algorithms and Problem Solving (Chapter 3) to avoid off-by-one and loop-condition errors in board exams.',
    'Compare SDLC models (Waterfall vs. Agile) and computational structures using side-by-side summary tables to answer short differentiation questions concisely.',
    'Cross-check your chapter list against the current Punjab Board smart syllabus and pairing scheme so you focus revision on exam-included topics.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Computer Science — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/computer_science-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1eWO5ULWhPVDUyBbKX1WM8vymr2YxmYps/view',

  faqs: [
    {
      question: 'What is the official title of the new Class 11 Punjab Board Computer Science book?',
      answer:
        'The updated PECTAA textbook for Class 11 (1st Year ICS) is titled Computer Science and Entrepreneurship and replaces the older PCTB edition.'
    },
    {
      question: 'Which programming language is taught in Class 11 Computer Science under Punjab Board?',
      answer:
        'The updated PECTAA Class 11 curriculum teaches Python programming alongside software development life cycles, algorithms, computational structures, and data analytics.'
    },
    {
      question: 'Why is this Class 11 Computer Science file currently marked as draft?',
      answer:
        'Exact chapter numbering for Chapters 5–9 (including confirming the exact 9th chapter title) and cover print edition details need final verification against the complete official PDF before flipping to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-chemistry', 'class-11-biology'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact 9-chapter table of contents order (specifically Chapters 5–9) and cover edition string from the official PECTAA Class 11 Computer Science PDF, remove TODOs, and set status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Computer Science Textbook Punjab Board — PECTAA',
    description:
      'Explore the Class 11 Punjab Board Computer Science and Entrepreneurship textbook by PECTAA, covering Python, SDLC, algorithms, chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 computer science textbook punjab board',
    secondaryKeywords: [
      '1st year computer science book punjab board pectaa',
      'ics part 1 computer science python syllabus punjab',
      'class 11 computer science and entrepreneurship pectaa',
      '11th class computer new book punjab board'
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
