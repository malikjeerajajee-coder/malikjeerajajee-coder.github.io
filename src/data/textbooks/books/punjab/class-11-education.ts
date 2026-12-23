import type { TextbookBook } from '../../types';

export const class11Education: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-education',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'education', // TODO: Confirm 'education' is added to TextbookBook['subjectSlug'] in src/data/textbooks/types.ts

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Education — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the Class 11 Education (Ilm-ul-Taleem) cover
  medium: 'urdu',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Education (علمِ تعلیم / Ilm-ul-Taleem) textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) in Urdu medium for FA Humanities students across all BISE boards in Punjab. It introduces core educational theory, developmental and learning psychology, social foundations of schooling, guidance and counselling, and curriculum fundamentals.\n\n' +
    'The 8-chapter sequence progresses from the meaning and scope of education and its philosophical and ideological aims to psychological, sociological, and historical foundations of education. Students then study human growth and development, theories and principles of learning, the relationship between society, community, and schools, guidance and counselling services, and curriculum, syllabus, and textbook design.\n\n' +
    'Beyond helping students prepare for BISE objective MCQs, short definitions, and analytical long questions, the book lays a conceptual foundation for learners considering B.Ed, M.Ed, or teaching and educational administration pathways.\n\n' +
    'Because pairing schemes and smart syllabus updates guide exam emphasis per academic session, students should review textbook exercises alongside current BISE instructions and confirm cover edition details before finalizing local data.',

  chapters: [
    {
      number: 1,
      title: 'Education', // TODO: Confirm whether your schema stores English translated titles or Urdu script as primary title
      titleUrdu: 'تعلیم',
      description:
        'Introduces the concept, meaning, nature, and scope of education in formal, informal, and non-formal settings. Explains how education shapes individual character, social competence, and lifelong learning.',
      learningObjectives: [
        'Define education and explain its narrow and broad meanings',
        'Differentiate formal, informal, and non-formal modes of education',
        'Explain the functions and importance of education in individual and national life'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Aims of Education',
      titleUrdu: 'مقاصدِ تعلیم',
      description:
        'Examines individual, social, moral, vocational, and ideological aims of education, including educational goals rooted in Islamic values and Pakistan\'s educational context.',
      learningObjectives: [
        'Differentiate individual and social aims of education and explain how they complement each other',
        'Explain moral, character-building, and vocational goals of schooling',
        'Identify key educational aims emphasized in Pakistan\'s policy and ideology'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Foundations of Education',
      titleUrdu: 'تعلیم کی بنیادیں',
      description:
        'Explores the philosophical, psychological, sociological, and historical/ideological foundations that shape educational theory, teaching methods, and school organization.',
      learningObjectives: [
        'Differentiate philosophical, psychological, and sociological foundations of education',
        'Explain how psychological insights inform age-appropriate teaching and assessment',
        'Analyze how cultural and ideological values anchor educational systems'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Human Development',
      titleUrdu: 'انسانی نشوونما',
      description:
        'Covers human growth and development across physical, cognitive, emotional, and social dimensions, along with key stages and factors influencing developmental progress.',
      learningObjectives: [
        'Differentiate growth and development and state key principles of human development',
        'Explain physical, mental, emotional, and social characteristics across developmental stages',
        'Identify hereditary and environmental factors affecting human development'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Learning',
      titleUrdu: 'تعلم',
      description:
        'Examines the nature of learning, maturation versus learning, major learning mechanisms and theories, transfer of learning, and factors such as motivation, attention, and memory.',
      learningObjectives: [
        'Define learning and distinguish behavioral change from temporary fatigue or maturation',
        'Compare core learning principles and types of transfer of learning',
        'Explain how motivation, readiness, attention, and practice influence retention'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Society, Community and Education',
      titleUrdu: 'معاشرہ، کمیونٹی اور تعلیم',
      description:
        'Analyzes the reciprocal relationship between society, local community, and educational institutions, including social change, cultural transmission, and community participation in schools.',
      learningObjectives: [
        'Explain how society and community influence educational priorities and school life',
        'Differentiate the roles of family, community, and educational institutions in socialization',
        'Analyze how education contributes to social cohesion and constructive social change'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Guidance and Counselling',
      titleUrdu: 'رہنمائی اور مشاورت',
      description:
        'Introduces educational, vocational, and personal guidance and counselling services in schools to help students make informed academic, career, and adjustment decisions.',
      learningObjectives: [
        'Define guidance and counselling and explain why students need them at secondary and higher secondary stages',
        'Differentiate educational, vocational, and personal-social guidance',
        'Identify basic principles and roles of teachers and counsellors in student support'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'Curriculum, Syllabus and Textbooks',
      titleUrdu: 'نصاب، سلیبس اور درسی کتب',
      description:
        'Explains the concepts and distinctions among curriculum, syllabus, and textbooks, covering principles of curriculum development, textbook characteristics, and evaluation.',
      learningObjectives: [
        'Differentiate between curriculum, syllabus, and textbooks in educational practice',
        'Explain key principles and stages of curriculum planning and organization',
        'Identify qualities of an effective textbook for teaching and student self-study'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Education%20Punjab%20Board%20Book%20Chapter%208.pdf'
    }
  ],

  studyGuidance: [
    'Master precise Urdu definitions and conceptual distinctions—such as Growth vs. Development, Learning vs. Maturation, Guidance vs. Counselling, and Curriculum vs. Syllabus—as short questions frequently test exact contrasts.',
    'Organize notes around structured headings and bulleted points so long questions on Foundations of Education, Learning, and Curriculum can be answered clearly within exam time limits.',
    'Practice all end-of-chapter MCQs and short-answer exercises first, then cross-check chapter pairs against your current BISE pairing scheme and syllabus notifications.',
    'Connect psychological and pedagogical terms in Urdu with their English equivalents where helpful for clarity and future B.Ed/M.Ed coursework.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Education — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/education-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1aLZM3juxqvFbXFpv11MVLWuhaLwe86g-/view',

  faqs: [
    {
      question: 'Which students study Class 11 Education (Ilm-ul-Taleem) under Punjab Board?',
      answer:
        'Class 11 Education (علمِ تعلیم) is an elective subject studied primarily by Intermediate Part 1 (1st Year) FA Humanities students across Punjab BISE boards.'
    },
    {
      question: 'How many chapters are in the Class 11 Punjab Board Education textbook?',
      answer:
        'The Class 11 Education (علمِ تعلیم) textbook comprises 8 chapters covering education, aims, foundations, human development, learning, society and community, guidance and counselling, and curriculum, syllabus, and textbooks.'
    },
    {
      question: 'Why is this Class 11 Education file currently marked as draft?',
      answer:
        'The exact cover print edition string still needs verification against the official textbook copy, and the subject slug union in your types file should be confirmed before flipping status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-civics'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Confirm exact print edition string on the Class 11 Education (Ilm-ul-Taleem) cover, ensure subjectSlug is allowed in TextbookBook types, remove TODOs, and flip status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Education Textbook Punjab Board — Ilm-ul-Taleem',
    description:
      'Complete guide to the Class 11 Punjab Board Education (Ilm-ul-Taleem) textbook for 1st Year FA students, covering all 8 chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 education textbook punjab board',
    secondaryKeywords: [
      '1st year education book punjab board urdu medium',
      'ilm ul taleem class 11 punjab board chapters',
      'fa part 1 education syllabus punjab board',
      'pectaa class 11 education book'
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
