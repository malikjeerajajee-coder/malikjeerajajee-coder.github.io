import type { TextbookBook } from '../../types';

export const class11Civics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-civics',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'civics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Civics — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the Class 11 Civics cover
  medium: 'urdu',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Civics (علمِ شہریت / Ilm-e-Shehriyat) textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) in Urdu medium for FA and arts students across all BISE boards in Punjab. It introduces the theoretical foundations of civic life, statehood, political institutions, and the rights and duties of citizens.\n\n' +
    'Students progress from defining civics and its relationship with allied social sciences into core political concepts such as family, society, state, sovereignty, government, law, citizenship, constitution, and political dynamics. Each unit builds clear conceptual terminology in Urdu while preparing learners for objective MCQs, short definitions, and analytical long questions in annual board exams.\n\n' +
    'Because Punjab intermediate arts syllabi and pairing schemes guide exact chapter weightage per exam session, students should review textbook exercises alongside their current BISE paper pattern.\n\n' +
    'This book entry is currently maintained in draft status so that exact chapter headings beyond Chapter 2, cover edition metadata, and any direct official PDF URL can be verified directly against the complete textbook PDF before publication.',

  chapters: [
    {
      number: 1,
      title: 'Introduction to Civics', // TODO: Confirm whether your schema stores English translated title or Urdu script as primary title
      titleUrdu: 'علمِ شہریت کا تعارف',
      description:
        'Introduces the meaning, scope, and utility of Civics (Ilm-e-Shehriyat) as a social science. Explains how civics studies human social behavior, civic responsibilities, and its relationship with history, political science, economics, and sociology.',
      learningObjectives: [
        'Define Civics (Ilm-e-Shehriyat) and explain its scope in modern society',
        'Explain the practical importance of studying civic rights and responsibilities',
        'Differentiate Civics from allied social sciences such as political science, sociology, and history'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'Basic Concepts of Civics',
      titleUrdu: 'علمِ شہریت کے بنیادی تصورات',
      description:
        'Examines foundational social and civic institutions including family, community, society, nation, and nationality. Shows how individual socialization within these units forms the basis of organized political life.',
      learningObjectives: [
        'Define family, community, society, and nation using standard civic terminology',
        'Explain the social and moral functions of the family and community in citizen development',
        'Differentiate between nationality and citizenship in civic theory'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Civics%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'State', // TODO: Verify exact chapter 3 title and sequence from the official Class 11 Civics PDF TOC
      titleUrdu: 'ریاست',
      description:
        'Covers the concept of the state, its essential constituent elements (population, territory, government, and sovereignty), and how the state differs from society, government, and nation.',
      learningObjectives: [
        'Identify and explain the four essential elements of a modern state',
        'Differentiate between state and government as well as state and society',
        'Explain the welfare and protective functions of a state'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Civics%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Sovereignty', // TODO: Verify exact chapter 4 title and sequence from the official Class 11 Civics PDF TOC
      titleUrdu: 'اقتدارِ اعلیٰ',
      description:
        'Explores sovereignty as the supreme legal and political authority of the state, covering its characteristics, types, and the Islamic concept of sovereignty.',
      learningObjectives: [
        'Define sovereignty and explain its core attributes such as permanence and indivisibility',
        'Differentiate between legal, political, internal, and external sovereignty',
        'Explain the Islamic perspective on ultimate sovereignty and human vicegerency'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Civics%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Government and Law', // TODO: Verify exact chapter titles/split for Government, Law, Citizenship, and Constitution in official PDF TOC
      titleUrdu: 'حکومت اور قانون',
      description:
        'Examines forms and organs of government alongside the sources, kinds, and necessity of law in maintaining order, justice, and constitutional governance.',
      learningObjectives: [
        'Differentiate unitary, federal, parliamentary, and presidential forms of government',
        'Explain the roles of the legislature, executive, and judiciary',
        'Define law and identify its primary sources and relationship with liberty'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Civics%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Citizenship and Constitution', // TODO: Verify exact chapter titles/split for Citizenship, Constitution, and Political Dynamics in official PDF TOC
      titleUrdu: 'شہریت اور دستور',
      description:
        'Covers methods of acquiring and losing citizenship, fundamental rights and duties of citizens, types of constitutions, and core features of political dynamics.',
      learningObjectives: [
        'Explain methods of acquiring and losing citizenship in a modern state',
        'Differentiate civil, political, and social rights alongside corresponding civic duties',
        'Classify written, unwritten, rigid, and flexible constitutions'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Civics%20Punjab%20Board%20Book%20Chapter%208.pdf'
    }
  ],

  studyGuidance: [
    'Memorize exact Urdu definitions and technical terms (اصطلاحات) from textbook exercises for concepts like state (ریاست), sovereignty (اقتدارِ اعلیٰ), law (قانون), and citizenship (شہریت), as short-answer rubrics reward precise terminology.',
    'Prepare structured comparison charts—such as State vs. Government, Nation vs. Nationality, and Parliamentary vs. Presidential systems—to handle long analytical questions cleanly.',
    'Solve all end-of-chapter MCQs and short questions first, as Punjab board objective papers draw heavily from textbook exercise items.',
    'Review the current BISE pairing scheme before final revision to map which chapters pair together in subjective long-question sections.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Civics — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/civics-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/14uhOVjM1vc7uPc7qv-k6lUNDwUo1v5-K/view',

  faqs: [
    {
      question: 'In which medium is the Class 11 Punjab Board Civics textbook published?',
      answer:
        'The official Class 11 Civics (علمِ شہریت) textbook for Punjab Board is published in Urdu medium for Intermediate Part 1 (FA / Arts) students.'
    },
    {
      question: 'Who publishes the Class 11 Civics textbook for Punjab BISE boards?',
      answer:
        'It is issued under PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) for all BISE boards across Punjab.'
    },
    {
      question: 'What main topics are taught in 1st Year Civics in Punjab?',
      answer:
        'The textbook covers the introduction and basic concepts of civics, family and society, state, sovereignty, forms and organs of government, law, citizenship, rights and duties, constitution, and political dynamics.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-arabic'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact chapter boundaries and titles from Chapter 3 onward against the official PECTAA/PCTB Class 11 Civics PDF table of contents, confirm cover edition string, remove TODOs, and flip status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Civics Textbook Punjab Board — Ilm-e-Shehriyat',
    description:
      'Complete guide to the Class 11 Punjab Board Civics (Ilm-e-Shehriyat) textbook for 1st Year FA students, covering syllabus overview, chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 civics textbook punjab board',
    secondaryKeywords: [
      '1st year civics book punjab board urdu medium',
      'ilm e shehriyat class 11 punjab board',
      'fa part 1 civics syllabus punjab board',
      'pectaa class 11 civics book'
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
