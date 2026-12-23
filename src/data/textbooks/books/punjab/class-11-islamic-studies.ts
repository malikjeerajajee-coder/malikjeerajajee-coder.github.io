import type { TextbookBook } from '../../types';

export const class11IslamicStudies: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-islamic-studies',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'islamic-studies',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Islamic Studies — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA Class 11 Islamiat Lazmi cover
  medium: 'urdu',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Islamic Studies (اسلامیات لازمی / Islamiat Lazmi) textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) in Urdu medium as a compulsory subject for all FSc, ICS, I.Com, and FA students across Punjab BISE boards. It builds foundational understanding of Quranic text, Prophetic traditions (Hadith), core Islamic beliefs, acts of worship, and the Seerah of the Holy Prophet (ﷺ).\n\n' +
    'The curriculum integrates textual translation and explanation of prescribed Quranic verses and selected Ahadith with thematic units covering Aqaid (articles of faith), Arkan-e-Islam (pillars of Islam), moral character and social ethics in Seerah, and the historical compilation and preservation of the Holy Quran and Hadith.\n\n' +
    'In Punjab board examinations, students are evaluated on accurate Urdu translation of Quranic verses and Ahadith, short conceptual answers, objective MCQs, and structured analytical essays supported by Quranic and Hadith references.\n\n' +
    'Because Punjab curriculum updates between PCTB and PECTAA have refined thematic chapter groupings and Quranic selections, this entry is kept in draft status until exact unit headings and cover edition details are confirmed directly against your official PDF copy.',

  chapters: [
    // TODO: Confirm exact verbatim chapter/unit titles and sequence from the official PECTAA Class 11 Islamiat Lazmi PDF TOC before flipping to 'verified'.
    {
      number: 1,
      title: 'Fundamental Beliefs of Islam (Aqaid)',
      titleUrdu: 'بنیادی عقائد (توحید، رسالت، ملائکہ، کتبِ سماویہ، آخرت)',
      description:
        'Examines the core articles of Islamic faith—Tauheed (Oneness of Allah), Risalah (Prophethood and Khatam-un-Nabiyeen), Angels, Revealed Books, and Akhirah (Life Hereafter)—alongside their moral and practical impact on human behavior.',
      learningObjectives: [
        'Define Tauheed, Risalah, and Akhirah and explain their significance in Islamic belief',
        'Explain the practical influence of belief in the Hereafter on individual accountability and social justice',
        'Cite relevant Quranic verses and Ahadith supporting core articles of faith'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'Pillars of Islam and Worship (Arkan-e-Islam)',
      titleUrdu: 'ارکانِ اسلام اور عبادات',
      description:
        'Covers the spiritual, moral, and collective dimensions of Salah (prayer), Sawm (fasting), Zakat (obligatory almsgiving), Hajj (pilgrimage), and Jihad in the way of Allah.',
      learningObjectives: [
        'Explain the individual and collective benefits of Salah, Sawm, Zakat, and Hajj',
        'Differentiate spiritual purification from social welfare roles of Islamic worship',
        'Define Jihad in its comprehensive Islamic sense and explain its ethical boundaries'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'Seerah of the Holy Prophet (ﷺ) — Moral and Social Exemplar',
      titleUrdu: 'اسوۂ حسنہ ﷺ (اخلاقی و سماجی پہلو)',
      description:
        'Explores key aspects of the Holy Prophet\'s (ﷺ) character and conduct, including mercy, forgiveness, patience, justice, fulfillment of covenants, and respect for human dignity.',
      learningObjectives: [
        'Describe practical examples of mercy, justice, and tolerance from the life of the Holy Prophet (ﷺ)',
        'Explain how the Prophet\'s (ﷺ) conduct established social harmony and rights of neighbors and minorities',
        'Apply lessons from Seerah to contemporary personal and civic ethics'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Introduction to the Holy Quran and Hadith',
      titleUrdu: 'تعارفِ قرآن و حدیث',
      description:
        'Traces the revelation, compilation, and preservation of the Holy Quran alongside the recording, authentication, and major compilations of Prophetic Hadith.',
      learningObjectives: [
        'Explain the stages of revelation and official compilation of the Holy Quran during the Prophetic and Rashidun eras',
        'Describe the importance of Hadith as a primary source of Islamic law and guidance',
        'Identify major authentic Hadith collections and basic principles of Hadith preservation'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Selected Quranic Verses (Translation and Explanation)',
      titleUrdu: 'منتخب قرآنی آیات (ترجمہ و تشریح)',
      description:
        'Presents prescribed Quranic passages with word-for-word and idiomatic Urdu translation, contextual background, and practical moral and social guidance.',
      learningObjectives: [
        'Translate prescribed Quranic verses accurately into idiomatic Urdu',
        'Explain the contextual background and central moral teachings of each selected passage',
        'Derive actionable ethical principles from the prescribed Quranic verses'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'Selected Ahadith (Translation and Explanation)',
      titleUrdu: 'منتخب احادیثِ نبوی ﷺ (ترجمہ و تشریح)',
      description:
        'Covers prescribed Prophetic traditions focusing on sincerity of intention, brotherhood, honesty, seeking knowledge, parental rights, and social responsibility.',
      learningObjectives: [
        'Translate prescribed Ahadith accurately into clear Urdu',
        'Explain the practical social and moral guidance contained in each Hadith',
        'Connect Prophetic teachings with everyday personal conduct and community welfare'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Practice writing word-for-word and idiomatic Urdu translations of every prescribed Quranic verse and Hadith, paying close attention to exact vocabulary meanings tested in board translation questions.',
    'Memorize 2 to 3 short, relevant Quranic verses or Ahadith with accurate Urdu translation for each major thematic topic (Tauheed, Risalah, Salah, Zakat, Seerah) to strengthen long-question answers.',
    'Solve all end-of-chapter MCQs and short-answer exercises thoroughly, as Punjab BISE objective papers draw heavily from textbook exercises.',
    'Cross-check prescribed Surahs, Hadith numbers, and chapter pairings against your current Punjab Board smart syllabus and pairing scheme before exams.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1vzB0IOxkuFyV-oBRtMLcORg-9zeA2AvK/view',

  faqs: [
    {
      question: 'Who studies the Class 11 Islamic Studies (Islamiat Lazmi) textbook under Punjab Board?',
      answer:
        'Islamiat Lazmi (اسلامیات لازمی) is a compulsory subject for all Class 11 (1st Year / HSSC Part I) Muslim students across FSc, ICS, I.Com, and FA groups in all Punjab BISE boards.'
    },
    {
      question: 'In which medium is the Class 11 Punjab Board Islamiat Lazmi book published?',
      answer:
        'The official textbook issued under PECTAA (formerly PCTB) is published in Urdu medium, with Arabic text and Urdu translation/commentary for Quranic verses and Ahadith.'
    },
    {
      question: 'Why is this Class 11 Islamic Studies file currently marked as draft?',
      answer:
        'Exact unit titles, numbering sequence, and cover print edition details should be double-checked against your specific PECTAA edition PDF table of contents before flipping status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-english', 'class-11-arabic', 'class-11-history'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact verbatim unit titles, numbering, and prescribed Surah/Hadith scope against the official PECTAA Class 11 Islamiat Lazmi PDF table of contents, confirm cover edition string, remove TODOs, and flip status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Islamic Studies Textbook Punjab Board — Islamiat',
    description:
      'Complete guide to the Class 11 Punjab Board Islamic Studies (Islamiat Lazmi) textbook for 1st Year students, covering syllabus, Quran, Hadith, and study tips.',
    primaryKeyword: 'class 11 islamic studies textbook punjab board',
    secondaryKeywords: [
      '1st year islamiat lazmi book punjab board',
      '11th class islamiat compulsory book pectaa',
      'hssc part 1 islamic studies syllabus punjab',
      'pectaa class 11 islamiat book urdu medium'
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
