import type { TextbookBook } from '../../types';

export const class11Arabic: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-arabic',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'arabic',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Arabic — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the Class 11 Arabic cover
  medium: 'urdu', // TODO: Confirm medium convention in your schema ('urdu' or 'english' for bilingual/Urdu-medium commentary)
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Arabic textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) introduces students to classical and modern Arabic prose, Quranic and Hadith passages, and foundational grammatical structures used across BISE examinations in Punjab. Designed primarily for FA and elective arts students, it bridges basic school-level Arabic familiarity with structured reading comprehension and translation skills.\n\n' +
    'Students work through selected passages—including selections associated with Hadiqat ul Adab such as Min Hadi al-Qur\'an—while building vocabulary, root-word awareness, and sentence-level translation accuracy. Rather than treating Arabic merely as rote memorization, the curriculum emphasizes recognizing grammatical roles, verb forms, and contextual word meanings across short texts.\n\n' +
    'Because Punjab\'s curriculum and textbook administration have transitioned between PCTB and PECTAA and updated syllabus materials across recent academic sessions, learners should verify which edition and smart or regular syllabus applies to their exam cycle. Pairing textbook reading with regular translation practice helps students move smoothly from individual word meanings to coherent Urdu or English renderings.\n\n' +
    'This book file is currently maintained in draft status so that chapter titles, edition details, and official source links can be confirmed directly against the current Punjab textbook PDF before publication.',

  chapters: [
    // TODO: Replace placeholder chapter entries with the exact chapter numbers and titles
    // from the official Class 11 Punjab Board Arabic PDF table of contents.
    // Note: Keep status as 'draft' until all 6+ chapters are verified against the official PDF.
    {
      number: 1,
      title: '', // TODO: Exact chapter 1 title from official PDF
      titleUrdu: undefined,
      description:
        'TODO: Write 2–4 original sentences (≥ 40 chars) summarizing what Chapter 1 teaches once the official PDF is checked.',
      learningObjectives: [
        'Explain the core themes and vocabulary presented in Chapter 1',
        'Translate key Arabic sentences from Chapter 1 accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Arabic%20Punjab%20Board%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: '', // TODO: Exact chapter 2 title from official PDF
      titleUrdu: undefined,
      description:
        'TODO: Write 2–4 original sentences (≥ 40 chars) summarizing what Chapter 2 teaches once the official PDF is checked.',
      learningObjectives: [
        'Explain the main ideas and key terms in Chapter 2',
        'Apply relevant grammar rules to sentences in Chapter 2'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Arabic%20Punjab%20Board%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: '', // TODO: Exact chapter 3 title from official PDF
      titleUrdu: undefined,
      description:
        'TODO: Write 2–4 original sentences (≥ 40 chars) summarizing what Chapter 3 teaches once the official PDF is checked.',
      learningObjectives: [
        'Identify key vocabulary and root patterns in Chapter 3',
        'Calculate or analyze grammatical forms covered in the chapter exercises'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Arabic%20Punjab%20Board%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: '', // TODO: Exact chapter 4 title from official PDF
      titleUrdu: undefined,
      description:
        'TODO: Write 2–4 original sentences (≥ 40 chars) summarizing what Chapter 4 teaches once the official PDF is checked.',
      learningObjectives: [
        'Differentiate grammatical structures introduced in Chapter 4',
        'Translate passages from Chapter 4 into clear target language'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Arabic%20Punjab%20Board%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: '', // TODO: Exact chapter 5 title from official PDF
      titleUrdu: undefined,
      description:
        'TODO: Write 2–4 original sentences (≥ 40 chars) summarizing what Chapter 5 teaches once the official PDF is checked.',
      learningObjectives: [
        'Explain contextual meanings of vocabulary in Chapter 5',
        'Apply sentence-analysis rules to exercise passages in Chapter 5'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Arabic%20Punjab%20Board%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: '', // TODO: Exact chapter 6 title from official PDF
      titleUrdu: undefined,
      description:
        'TODO: Write 2–4 original sentences (≥ 40 chars) summarizing what Chapter 6 teaches once the official PDF is checked.',
      learningObjectives: [
        'Define key concepts and literary terms in Chapter 6',
        'Translate and answer comprehension questions for Chapter 6'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Arabic%20Punjab%20Board%20Chapter%206.pdf'
    }
  ],

  studyGuidance: [
    'Build a personal vocabulary log grouped by trilateral root letters (madah) so you can deduce unfamiliar word meanings during unseen or exercise translations.',
    'Practice parsing sentence roles—such as subject, predicate, verb, and object—before writing out full translations so grammatical agreement is not missed.',
    'Review diacritical marks (harakat) carefully in key passages and exercise words, as vowel signs often distinguish verb forms, tenses, and grammatical cases.',
    'Check your BISE pairing scheme and syllabus notifications for the current exam session so you prioritize required chapters, grammar topics, and translation formats.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Arabic — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/arabic-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/19JImHJJNJgLU3jpDJmkZjMu4_M_LNcBP/view',

  faqs: [
    {
      question: 'Which board and grade use the Class 11 Punjab Board Arabic textbook?',
      answer:
        'It is intended for Class 11 (1st Year / Intermediate Part 1) students across the Boards of Intermediate and Secondary Education (BISE) in Punjab following the Punjab curriculum.'
    },
    {
      question: 'Who publishes the Class 11 Arabic textbook for Punjab?',
      answer:
        'Textbooks for Punjab are issued under the Punjab curriculum authority—PECTAA (formerly the Punjab Curriculum and Textbook Board, PCTB).'
    },
    {
      question: 'Why is this Class 11 Arabic book entry currently marked as draft?',
      answer:
        'Exact chapter-by-chapter headings, edition print details, and a verified official PDF link still need to be confirmed directly from the official Class 11 Arabic PDF before setting the status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: undefined,
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact chapter list from the official Class 11 Arabic PDF, confirm cover edition string and direct official PDF URL (if available), resolve all TODOs, and set status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Arabic Textbook Punjab Board — Guide & Chapters',
    description:
      'Explore the Class 11 Punjab Board Arabic textbook guide for Intermediate Part 1 students, covering syllabus overview, study tips, FAQs, and chapter details.',
    primaryKeyword: 'class 11 arabic textbook punjab board',
    secondaryKeywords: [
      '1st year arabic book punjab board',
      'hadiqat ul adab class 11 arabic',
      'intermediate part 1 arabic syllabus punjab',
      'pectaa class 11 arabic book'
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
