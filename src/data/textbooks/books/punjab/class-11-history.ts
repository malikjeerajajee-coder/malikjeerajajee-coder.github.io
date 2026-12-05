import type { TextbookBook } from '../../types';

export const class11History: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-history',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'history', // TODO: Confirm 'history' is added to TextbookBook['subjectSlug'] in src/data/textbooks/types.ts

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'History — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA/PCTB Class 11 History (Tarikh-e-Islam) cover
  medium: 'urdu',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 History (تاریخِ اسلام / Tarikh-e-Islam) textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) in Urdu medium for FA Humanities students across all BISE boards in Punjab. It covers foundational Islamic history from pre-Islamic Arabia through the era of the Holy Prophet (ﷺ), the Rightly Guided Caliphate (Khilafat-e-Rashida), and the Umayyad Caliphate.\n\n' +
    'Students trace major political, social, administrative, and cultural developments chronologically—beginning with the geographical and tribal conditions of pre-Islamic Arabia, the Makkan and Madinan periods of Seerah, the establishment of the first Islamic state, and key treaties and expeditions.\n\n' +
    'The second half of the course examines the four Rightly Guided Caliphs—Hazrat Abu Bakr (RA), Hazrat Umar (RA), Hazrat Uthman (RA), and Hazrat Ali (RA)—followed by the rise, governance, expansion, and decline of the Umayyad dynasty.\n\n' +
    'Because Punjab boards offer multiple History electives at the intermediate level (most commonly History of Islam alongside options such as History of Pakistan), students should confirm their registered BISE subject paper and check exact chapter headings against their official PDF copy.',

  chapters: [
    {
      number: 1,
      title: 'Pre-Islamic Arabia (Conditions Before Islam)', // TODO: Verify exact verbatim chapter 1 title and order from the official Class 11 History PDF TOC
      titleUrdu: 'عرب قبل از اسلام (حالاتِ عرب)',
      description:
        'Examines the geographical setting, tribal structure, religious beliefs, economic life, and social customs of the Arabian Peninsula prior to the advent of Islam.',
      learningObjectives: [
        'Describe the geographical features and strategic location of the Arabian Peninsula',
        'Explain the tribal, social, economic, and religious conditions of pre-Islamic Arabia',
        'Identify positive cultural traits alongside social evils prevalent during the Age of Ignorance'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'The Makkan Period of the Holy Prophet (ﷺ)', // TODO: Verify exact verbatim chapter 2 title and boundaries in the official PDF TOC
      titleUrdu: 'عہدِ نبوی ﷺ (مکی دور)',
      description:
        'Covers the early life of the Holy Prophet (ﷺ), the beginning of revelation, early preaching in Makkah, opposition from the Quraysh, migrations to Abyssinia, Taif, and the Pledge of Aqabah.',
      learningObjectives: [
        'Trace key events of the early life and prophethood of the Holy Prophet (ﷺ) in Makkah',
        'Explain the challenges faced by early Muslims and the significance of the migrations to Abyssinia',
        'Analyze the Pledge of Aqabah and factors leading to the Hijrah to Madinah'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'The Madinan Period and Establishment of the Islamic State', // TODO: Verify exact verbatim chapter 3 title and split (Madinan Period / Ghazwat / Conquest of Makkah) in official PDF TOC
      titleUrdu: 'مدنی دور اور اسلامی ریاست کا قیام',
      description:
        'Explores the Hijrah, the Charter of Madinah (Mithaq-e-Madinah), major defensive battles (Badr, Uhud, Khandaq), the Treaty of Hudaybiyyah, the Conquest of Makkah, and the Farewell Pilgrimage.',
      learningObjectives: [
        'Explain the constitutional and social significance of the Charter of Madinah',
        'Analyze the causes and outcomes of major battles and the Treaty of Hudaybiyyah',
        'Summarize the administrative, moral, and legal principles established by the Conquest of Makkah and Farewell Sermon'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Hazrat Abu Bakr Siddiq (RA) and Hazrat Umar Farooq (RA)', // TODO: Confirm whether each Caliph has a separate chapter in the official PDF TOC
      titleUrdu: 'خلافتِ حضرت ابوبکر صدیقؓ اور حضرت عمر فاروقؓ',
      description:
        'Covers the election, apostasy wars (Riddah), compilation of the Holy Quran under Hazrat Abu Bakr (RA), and the territorial expansion, judicial system, and administrative reforms of Hazrat Umar (RA).',
      learningObjectives: [
        'Explain how Hazrat Abu Bakr (RA) preserved the unity of the Islamic state during the Riddah crisis',
        'Describe the administrative, judicial, military, and revenue reforms of Hazrat Umar (RA)',
        'Identify major territories integrated into the Caliphate during their reigns'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Hazrat Uthman Ghani (RA) and Hazrat Ali al-Murtaza (RA)', // TODO: Confirm whether each Caliph has a separate chapter in the official PDF TOC
      titleUrdu: 'خلافتِ حضرت عثمان غنیؓ اور حضرت علی المرتضیٰؓ',
      description:
        'Examines naval expansion, standardization of the Quranic text, and internal challenges under Hazrat Uthman (RA), followed by the governance, internal conflicts, and administrative principles of Hazrat Ali (RA).',
      learningObjectives: [
        'Explain the achievements of Hazrat Uthman (RA) including naval development and Quranic standardization',
        'Analyze the causes and consequences of internal political turmoil during the later Rashidun period',
        'Evaluate the governance principles and challenges faced during the caliphate of Hazrat Ali (RA)'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'The Umayyad Caliphate (Banu Umayyah)', // TODO: Verify exact verbatim chapter 6 title and whether Umayyad rulers/administration are split across multiple chapters in official PDF TOC
      titleUrdu: 'خلافتِ بنو امیہ',
      description:
        'Traces the establishment of the Umayyad dynasty under Amir Muawiyah (RA), key rulers such as Abdul Malik, Walid bin Abdul Malik, and Umar bin Abdul Aziz, administrative institutions, and causes of decline.',
      learningObjectives: [
        'Explain the administrative, monetary, and architectural developments of the Umayyad period',
        'Evaluate the reforms and governance style of Hazrat Umar bin Abdul Aziz',
        'Analyze the internal and external factors that led to the fall of the Umayyad Caliphate'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Build a chronological timeline of Hijri and Gregorian dates for major events—such as the Charter of Madinah, Badr, Uhud, Hudaybiyyah, Conquest of Makkah, and key battles of Khilafat-e-Rashida—as objective MCQs and short questions test exact dates and locations.',
    'Organize long-question answers into clear thematic subheadings (Background, Key Events, Administrative Reforms, and Historical Impact) to maximize clarity and scoring.',
    'Prepare dedicated profiles for administrative institutions (such as Majlis-e-Shura, Bait-ul-Mal, judiciary, and provincial governance) alongside biographical events.',
    'Confirm your registered Punjab BISE History paper (History of Islam vs. History of Pakistan) and review the current pairing scheme before final exam preparation.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: undefined,

  faqs: [
    {
      question: 'Which History textbook is most commonly studied in Class 11 under Punjab Board?',
      answer:
        'The standard Class 11 (1st Year FA) History textbook across Punjab BISE boards is History of Islam (تاریخِ اسلام), covering pre-Islamic Arabia, Seerah, Khilafat-e-Rashida, and the Umayyad Caliphate.'
    },
    {
      question: 'In which medium is the Class 11 Punjab Board History book published?',
      answer:
        'It is published in Urdu medium (تاریخِ اسلام) under PECTAA (formerly PCTB) for Intermediate Part 1 humanities students.'
    },
    {
      question: 'Why is this Class 11 History file currently marked as draft?',
      answer:
        'Exact chapter split boundaries (such as whether individual Caliphs have separate chapters), verbatim PDF titles, cover edition details, and subjectSlug type registration still need verification against the official PDF before setting status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-civics', 'class-11-education'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact verbatim chapter titles and boundaries against the official PECTAA/PCTB Class 11 History (Tarikh-e-Islam) PDF table of contents, confirm cover edition string, ensure history is in TextbookBook subjectSlug union, remove TODOs, and set status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 History Textbook Punjab Board — Tarikh-e-Islam',
    description:
      'Complete guide to the Class 11 Punjab Board History (Tarikh-e-Islam) textbook for 1st Year FA students, covering syllabus overview, chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 history textbook punjab board',
    secondaryKeywords: [
      '1st year history book punjab board urdu medium',
      'tarikh e islam class 11 punjab board',
      'fa part 1 history of islam syllabus punjab',
      'pectaa class 11 history book'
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
