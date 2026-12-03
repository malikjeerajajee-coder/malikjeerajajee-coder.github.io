// src/data/textbooks.ts

export type BoardSlug = 'punjab' | 'federal' | 'sindh' | 'kpk' | 'balochistan' | 'ajk';
export type GradeSlug = 'class-9' | 'class-10' | 'class-11' | 'class-12';
export type SubjectCategory = 'compulsory' | 'elective';

export interface TextbookBoardInfo {
  slug: BoardSlug;
  name: string;
  shortName: string;
  authorityName: string;
  authorityAcronym: string;
  highlightBadge: string;
  headquarters: string;
  officialUrl: string;
  ebooksPortalUrl: string;
  curriculumNote: string;
  freshUpdates2026: string[];
  aboutParagraphs: string[];
  description: string;
  regions: string;
  examSystemNote: string;
  pastPapersPath: string;
}

export interface TextbookGradeInfo {
  slug: GradeSlug;
  number: number;
  badge: string;
  title: string;
  alternate: string;
  level: string;
  examName: string;
  streamsSummary: string;
}

export interface Textbook {
  id: string;
  title: string;
  subject: string;
  subjectSlug: string;
  grade: string;
  gradeSlug: GradeSlug;
  board: BoardSlug;
  category: SubjectCategory;
  stream: string;
  medium: string;
  author: string;
  edition: string;
  marksSummary: string;
  duration: string;
  officialUrl: string;
  pdfUrl?: string;
  chapters?: string[];
  coreTopics: string[];
  pairingSchemePath?: string;
}

export const slugify = (value: string): string =>
  String(value)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const TEXTBOOK_BOARDS: TextbookBoardInfo[] = [
  {
    slug: 'punjab',
    name: 'Punjab Board Textbooks',
    shortName: 'Punjab Board',
    authorityName: 'Punjab Education, Curriculum, Training & Assessment Authority (formerly PCTB)',
    authorityAcronym: 'PECTAA / PCTB',
    highlightBadge: 'PECTAA 2026–27 Updated',
    headquarters: 'Wahdat Road, Lahore',
    officialUrl: 'https://pectaa.edu.pk/',
    ebooksPortalUrl: 'https://pectaa.edu.pk/books-and-publications/',
    curriculumNote:
      'Punjab textbooks originally published under PCTB are now issued under PECTAA alongside Smart Syllabus (ALP) notifications, Matric-Tech books, and Practical Notebooks (PNB).',
    freshUpdates2026: [
      'Grade 10 Science & CS textbooks updated for Academic Session 2026–27 (Physics 10, Chemistry 10, Biology 10, Computer Science 10).',
      'Grade 11 (2025–26) and Grade 12 (Aug–Oct 2026) revised editions published for English, Urdu, Islamiyat, Physics, Chemistry, Biology, Mathematics, and Computer.',
      'PECTAA issued official Grade 9–12 Smart Syllabus (ALP) & Pairing Schemes for BISE Annual Examinations 2027.'
    ],
    aboutParagraphs: [
      'Punjab textbooks for Classes 9, 10, 11, and 12 are prescribed across all nine Boards of Intermediate and Secondary Education (Lahore, Gujranwala, Rawalpindi, Faisalabad, Multan, Sargodha, Bahawalpur, D.G. Khan, and Sahiwal).',
      'Under PECTAA (pectaa.edu.pk), official digital books include core Matric/Inter subjects, English Grammar & Composition (9–10), Urdu Qawaid-o-Insha (9–10), Practical Notebooks (PNB), and Matric-Tech streams.'
    ],
    description:
      'Official Punjab Board textbooks (PECTAA / PCTB) for Class 9, 10, 1st Year, and 2nd Year with 2026–27 editions, chapter lists, and official e-book links.',
    regions: 'All 9 Punjab BISE Boards',
    examSystemNote:
      'Matric (SSC) follows the 1,200-mark combined scheme (with Tarjuma-tul-Quran) and Objective/Subjective splits aligned with PECTAA ALP & 2027 pairing schemes.',
    pastPapersPath: '/past-papers/punjab/'
  },
  {
    slug: 'federal',
    name: 'Federal Board (FBISE) Textbooks',
    shortName: 'Federal Board (FBISE)',
    authorityName: 'National Book Foundation (Federal Textbook Board)',
    authorityAcronym: 'NBF / FBISE',
    highlightBadge: 'NCP SLO Aligned',
    headquarters: 'Sector G-8/4, Islamabad',
    officialUrl: 'https://nbf.org.pk/',
    ebooksPortalUrl: 'https://nbf.org.pk/',
    curriculumNote:
      'National Book Foundation (NBF) prepares Federal Textbooks aligned with the National Curriculum of Pakistan (NCP 2022–23) and FBISE SLO-based assessments.',
    freshUpdates2026: [
      'NBF released updated 2026–27 textbook catalog (Prep to Grade 12), including 2026 editions of Functional English 9th, Functional Math 9th, and General Science 10 (Urdu).',
      'FBISE exams test Student Learning Outcomes (SLOs) across Knowledge, Understanding, and Application—not rote textbook memorisation.',
      'Science & Computer practicals follow FBISE’s written Practical-Based Assessment (PBA) and digital E-Sheet marking with a 40% subject passing mark.'
    ],
    aboutParagraphs: [
      'The National Book Foundation (NBF) serves as the Federal Textbook Board in Islamabad, supplying model textbooks for federal institutions, cantonment/garrison schools, Gilgit-Baltistan affiliates, and overseas Pakistani schools under FBISE.',
      'Because FBISE blueprints assess conceptual SLOs across any NCP-approved textbook, pairing NBF books with FBISE Model Question Papers and PBA guides is essential.'
    ],
    description:
      'Federal Board (FBISE) & National Book Foundation (NBF) textbooks for Class 9, 10, 1st Year, and 2nd Year aligned with NCP 2022–23 SLOs.',
    regions: 'Islamabad, Cantts, GB & Overseas',
    examSystemNote:
      'FBISE enforces a 40% minimum subject pass mark, structured E-Sheets for e-Marking, and written Practical-Based Assessments (PBA).',
    pastPapersPath: '/past-papers/federal/fbise/'
  },
  {
    slug: 'sindh',
    name: 'Sindh Board Textbooks',
    shortName: 'Sindh Board',
    authorityName: 'Sindh Textbook Board, Jamshoro',
    authorityAcronym: 'STBB',
    highlightBadge: 'STBB eBooks 2026–27',
    headquarters: 'Jamshoro, Sindh',
    officialUrl: 'https://stbb.edu.pk/',
    ebooksPortalUrl: 'https://portal.stbb.edu.pk/ebooks',
    curriculumNote:
      'STBB Jamshoro publishes free digital textbooks in English, Urdu, and Sindhi mediums across Classes IX, X, XI, and XII for all seven Sindh examination boards.',
    freshUpdates2026: [
      'STBB eBooks Portal (portal.stbb.edu.pk/ebooks) hosts 23 Class IX books, 16 Class X books, and updated Class XI–XII titles.',
      'Updated 2026–27 Computer Science XI, 2026 Salees Urdu XI, 2026 Asaan Sindhi IX–X, and 2025–26 Physics XI editions are live on STBB’s portal.',
      'Used uniformly by BSEK & BIEK Karachi alongside Hyderabad, Sukkur, Larkana, Mirpurkhas, and Shaheed Benazirabad boards.'
    ],
    aboutParagraphs: [
      'The Sindh Textbook Board (STBB), Jamshoro, develops and prints textbooks in English, Urdu, and Sindhi mediums for every provincial Matric and Intermediate board across Sindh.',
      'Students can browse digital PDFs directly via STBB’s official eBooks repository, grouped cleanly by Class IX, X, XI, and XII and filtered by medium.'
    ],
    description:
      'Sindh Textbook Board (STBB) Jamshoro textbooks for Class 9, 10, 1st Year, and 2nd Year across Karachi (BSEK/BIEK) and all Sindh BISEs.',
    regions: 'Karachi & All 7 Sindh Boards',
    examSystemNote:
      'Sindh boards follow Section A (MCQs—40% in BSEK), Section B (Short), and Section C (Descriptive) formats directly from STBB textbooks.',
    pastPapersPath: '/past-papers/sindh/hyderabad/'
  },
  {
    slug: 'kpk',
    name: 'KPK Board Textbooks',
    shortName: 'KPK Board',
    authorityName: 'Khyber Pakhtunkhwa Textbook Board, Peshawar',
    authorityAcronym: 'KPTBB',
    highlightBadge: 'KPTBB SLO Aligned',
    headquarters: 'Phase-V, Hayatabad, Peshawar',
    officialUrl: 'https://www.kptbb.gov.pk/',
    ebooksPortalUrl: 'https://www.kptbb.gov.pk/',
    curriculumNote:
      'KPTBB Peshawar supplies textbooks across all 37 districts of Khyber Pakhtunkhwa for SLO-aligned Matric and Intermediate exams.',
    freshUpdates2026: [
      'All eight KPK BISE boards (Peshawar, Mardan, Abbottabad, Swat, Malakand, Kohat, Bannu, and D.I. Khan) assess directly from KPTBB textbooks.',
      'Matric (SSC) follows the 1,200-mark combined scheme including Mutalia-e-Quran and a 40% minimum subject pass requirement.',
      'Boards including BISE Peshawar and BISE Bannu have expanded On-Screen Marking (OSM) and SLO-based sample papers.'
    ],
    aboutParagraphs: [
      'Established in 1971 as the provincial successor to the West Pakistan Textbook Board, KPTBB Peshawar manages curriculum textbooks from KG to Grade 12 across Khyber Pakhtunkhwa.',
      'Whether appearing in Annual-I or Annual-II sessions, KPK students should pair KPTBB textbooks with SLO sample papers for Section B conceptual short questions.'
    ],
    description:
      'Khyber Pakhtunkhwa Textbook Board (KPTBB) textbooks for Class 9, 10, 1st Year, and 2nd Year across all eight KPK BISE boards.',
    regions: 'All 8 KPK BISE Boards',
    examSystemNote:
      'KPK exams combine Section A (MCQs), Section B (SLO short questions), and Section C (long/numerical questions) with a 40% subject passing standard.',
    pastPapersPath: '/past-papers/kpk/peshawar/'
  },
  {
    slug: 'balochistan',
    name: 'Balochistan Board Textbooks',
    shortName: 'Balochistan Board',
    authorityName: 'Balochistan Textbook Board, Quetta',
    authorityAcronym: 'BTBB',
    highlightBadge: 'BTBB 2026 Editions',
    headquarters: 'Sariab Road, Quetta',
    officialUrl: 'https://btbb.com.pk/',
    ebooksPortalUrl: 'https://btbb.com.pk/',
    curriculumNote:
      'BTBB Quetta publishes official Matric and Intermediate textbooks used across Cold (Winter) Zone and Hot (Summer) Zone exams under BBISE Quetta.',
    freshUpdates2026: [
      'Updated 2026 Grade 9 textbooks rolled out for Mathematics, Computer Science, Chemistry, Biology, English, and Islamiat.',
      'Covers both Cold (Winter) Zone districts (Quetta, Ziarat, Kalat, Zhob) and Hot (Summer) Zone districts (Turbat, Gwadar, Hub, Sibi, Naseerabad).',
      'Students in Quetta Cantt or garrison schools affiliated with FBISE should check whether they use BTBB or NBF editions.'
    ],
    aboutParagraphs: [
      'The Balochistan Textbook Board (BTBB), Quetta, produces provincial textbooks across all eight administrative divisions of Balochistan for Matric (SSC) and Intermediate (HSSC).',
      'BBISE Quetta derives Section A MCQs, Section B short questions, Section C descriptive answers, and Science practicals directly from BTBB books.'
    ],
    description:
      'Balochistan Textbook Board (BTBB) Quetta textbooks for Class 9, 10, 1st Year, and 2nd Year under BBISE Quetta.',
    regions: 'All 8 Balochistan Divisions',
    examSystemNote:
      'BBISE Quetta conducts separate Winter Zone and Summer Zone examination schedules aligned directly with BTBB Quetta books.',
    pastPapersPath: '/past-papers/balochistan/quetta/'
  },
  {
    slug: 'ajk',
    name: 'AJK Board Textbooks',
    shortName: 'AJK Board',
    authorityName: 'Azad Jammu & Kashmir Textbook Board, Muzaffarabad',
    authorityAcronym: 'AJKTB',
    highlightBadge: 'BISE AJK Aligned',
    headquarters: 'Muzaffarabad, AJK',
    officialUrl: 'https://ajkbise.net/',
    ebooksPortalUrl: 'https://ajkbise.net/',
    curriculumNote:
      'Prescribed across all ten districts of Azad Jammu & Kashmir under BISE AJK (Mirpur) for 1st Annual and 2nd Annual examinations.',
    freshUpdates2026: [
      'Updated SNC/NCP-aligned Class 9 Mathematics and Science Group books are used across Mirpur, Poonch, and Muzaffarabad divisions.',
      'SSC follows the 1,200-mark combined scheme including Translation of the Holy Quran alongside compulsory and elective subjects.',
      'Cadet colleges and APS campuses in AJK affiliated with FBISE should verify NBF vs. AJKTB requirements on their roll number slip.'
    ],
    aboutParagraphs: [
      'The Azad Jammu & Kashmir Textbook Board (Muzaffarabad) develops and approves secondary and higher secondary textbooks for institutions affiliated with BISE AJK (Mirpur).',
      'All ten districts—Mirpur, Bhimber, Kotli, Poonch, Bagh, Haveli, Sudhnoti, Muzaffarabad, Jhelum Valley, and Neelum—follow these prescribed syllabi.'
    ],
    description:
      'Prescribed Matric and Intermediate textbooks for BISE AJK (Mirpur) students across all 10 districts of Azad Kashmir.',
    regions: 'All 10 AJK Districts',
    examSystemNote:
      'BISE AJK holds 1st Annual and 2nd Annual exams across all 10 AJK districts using the 1,200-mark SSC scheme.',
    pastPapersPath: '/past-papers/ajk/mirpur/'
  }
];

export const TEXTBOOK_GRADES: TextbookGradeInfo[] = [
  {
    slug: 'class-9',
    number: 9,
    badge: '09',
    title: 'Class 9',
    alternate: '9th Class',
    level: 'SSC Part I',
    examName: 'Matric Part 1',
    streamsSummary: 'Science Group (Biology or Computer) & General Group'
  },
  {
    slug: 'class-10',
    number: 10,
    badge: '10',
    title: 'Class 10',
    alternate: '10th Class',
    level: 'SSC Part II',
    examName: 'Matric Part 2',
    streamsSummary: 'Science Group, General Group & Practicals'
  },
  {
    slug: 'class-11',
    number: 11,
    badge: '11',
    title: '1st Year',
    alternate: 'Class 11 (XI)',
    level: 'HSSC Part I',
    examName: 'Intermediate Part 1',
    streamsSummary: 'FSc Pre-Med, Pre-Eng, ICS, ICom & FA'
  },
  {
    slug: 'class-12',
    number: 12,
    badge: '12',
    title: '2nd Year',
    alternate: 'Class 12 (XII)',
    level: 'HSSC Part II',
    examName: 'Intermediate Part 2',
    streamsSummary: 'FSc Pre-Med, Pre-Eng, ICS, ICom & FA'
  }
];

interface SubjectProfile {
  category: SubjectCategory;
  stream: string;
  sscMarks: string;
  hsscMarks: string;
  duration: string;
  coreTopics: string[];
}

const SUBJECT_PROFILES: Record<string, SubjectProfile> = {
  english: {
    category: 'compulsory',
    stream: 'Compulsory (All Groups)',
    sscMarks: '75 Marks (19 MCQs + 56 Subjective)',
    hsscMarks: '100 Marks (20 MCQs + 80 Subjective)',
    duration: '2 hrs 30 min (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'Prose Lessons, Comprehension & Translation',
      'Poetry Summaries & Stanza Reference to Context',
      'Verb Forms, Spellings, Narration & Active/Passive Grammar',
      'Essay, Paragraph, Letter, Story & Dialogue Writing'
    ]
  },
  urdu: {
    category: 'compulsory',
    stream: 'Compulsory (All Groups)',
    sscMarks: '75 Marks (15 MCQs + 60 Subjective)',
    hsscMarks: '100 Marks (20 MCQs + 80 Subjective)',
    duration: '2 hrs 30 min (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'نثر (Prose Explanations & Summaries)',
      'نظم و غزل (Poetry & Ghazal Couplet Explanations)',
      'قواعد و انشا (Grammar, Idioms, Proverbs & Syntax)',
      'مضمون، درخواست، خط اور تفہیمِ عبارت'
    ]
  },
  islamiyat: {
    category: 'compulsory',
    stream: 'Compulsory (Part 1)',
    sscMarks: '50 / 100 Marks (by scheme)',
    hsscMarks: '50 Marks',
    duration: '2 hrs',
    coreTopics: [
      'Selected Quranic Verses & Translation',
      'Selected Ahadith & Practical Teachings',
      'Articles of Faith, Worship & Seerah of the Prophet ﷺ',
      'Social Ethics & Responsibilities'
    ]
  },
  'islamic-education': {
    category: 'compulsory',
    stream: 'Compulsory (Intermediate Part 1)',
    sscMarks: '50 Marks',
    hsscMarks: '50 Marks (10 MCQs + 40 Subjective)',
    duration: '2 hrs',
    coreTopics: [
      'بنیادی عقائد و عبادات (Fundamental Beliefs & Worship)',
      'اسوۂ حسنہ ﷺ (Seerah & Prophetic Leadership)',
      'تعارفِ قرآن و حدیث و منتخب آیات و احادیث'
    ]
  },
  'pakistan-studies': {
    category: 'compulsory',
    stream: 'Compulsory (Part 2)',
    sscMarks: '50 / 100 Marks (by board)',
    hsscMarks: '50 Marks (10 MCQs + 40 Subjective)',
    duration: '2–3 hrs',
    coreTopics: [
      'Ideological Basis & Pakistan Movement (1857–1947)',
      'Constitutional & Political History (1947 to Present)',
      'Geography, Climate, Natural Resources & Economy',
      'Foreign Policy & Pakistan in World Affairs'
    ]
  },
  'tarjuma-tul-quran': {
    category: 'compulsory',
    stream: 'Compulsory (1,200-Mark Scheme)',
    sscMarks: '50 Marks (10 MCQs + 40 Subjective)',
    hsscMarks: '50 Marks (10 MCQs + 40 Subjective)',
    duration: '2 hrs',
    coreTopics: [
      'Selected Makki & Madani Surahs (Central Themes)',
      'Word-by-Word & Idiomatic Quranic Translation',
      'Key Quranic Terms & Practical Guidance'
    ]
  },
  sindhi: {
    category: 'compulsory',
    stream: 'Compulsory (Sindh Matric)',
    sscMarks: '75 Marks (Sindh Board SSC)',
    hsscMarks: '100 Marks (Elective / Salees)',
    duration: '3 hrs',
    coreTopics: [
      'Prose Lessons (نثر) & Summaries (Asaan / Normal Sindhi)',
      'Sindhi Poetry & Stanza Explanations',
      'Grammar, Comprehension, Letters & Essays'
    ]
  },
  mathematics: {
    category: 'elective',
    stream: 'Science / Pre-Engineering / ICS',
    sscMarks: '75 Marks (15 MCQs + 60 Subjective)',
    hsscMarks: '100 Marks (20 MCQs + 80 Subjective)',
    duration: '2 hrs 30 min (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'Numbers, Matrices, Quadratic Equations & Algebraic Fractions',
      'Functions, Graphs, Trigonometry & Vectors',
      'Coordinate Geometry, Circles & Theorems / Calculus',
      'Information Handling, Statistics & Probability'
    ]
  },
  physics: {
    category: 'elective',
    stream: 'Science / Pre-Med / Pre-Eng / ICS',
    sscMarks: '60 Theory + 30 Practical (PBA in FBISE)',
    hsscMarks: '85 Theory + 15 Practical',
    duration: '2 hrs (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'Measurements, Kinematics, Dynamics & Forces',
      'Work, Energy, Thermal Physics & Waves / Optics',
      'Electrostatics, Current Electricity & Electromagnetism',
      'Electronics, Atomic & Nuclear Physics'
    ]
  },
  chemistry: {
    category: 'elective',
    stream: 'Science / Pre-Med / Pre-Eng',
    sscMarks: '60 Theory + 30 Practical (PBA in FBISE)',
    hsscMarks: '85 Theory + 15 Practical',
    duration: '2 hrs (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'Stoichiometry, Atomic Structure & Chemical Bonding',
      'Energetics, Kinetics, Equilibria & Electrochemistry',
      'Acids, Bases, Salts, Periodicity & Environmental Chemistry',
      'Organic Chemistry, Hydrocarbons, Alcohols & Biochemistry'
    ]
  },
  biology: {
    category: 'elective',
    stream: 'Science / Pre-Medical',
    sscMarks: '60 Theory + 30 Practical (PBA in FBISE)',
    hsscMarks: '85 Theory + 15 Practical',
    duration: '2 hrs (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'Cell Biology, Cell Cycle, Biomolecules & Enzymes',
      'Biodiversity, Bioenergetics & Plant Physiology',
      'Human Organ Systems (Digestion, Respiration, Circulation, Excretion)',
      'Inheritance, Biotechnology, Immunity & Evolution'
    ]
  },
  'computer-science': {
    category: 'elective',
    stream: 'Computer Science / ICS',
    sscMarks: '50 Theory + 50 Practical (varies by board)',
    hsscMarks: '75 Theory + 25 Practical',
    duration: '2 hrs (SSC) / 3 hrs (HSSC)',
    coreTopics: [
      'Computer Systems, Operating Systems & Networks',
      'Computational Thinking, Programming (Python / C / HTML)',
      'Data Science, Databases, Machine Learning & Cyber Security',
      'Digital Entrepreneurship & Ethics'
    ]
  },
  'general-science': {
    category: 'elective',
    stream: 'General / Humanities Group (Matric)',
    sscMarks: '75 Marks (15 MCQs + 60 Subjective)',
    hsscMarks: 'Not applicable (Matric)',
    duration: '2 hrs 30 min',
    coreTopics: [
      'Scientific Method, Microorganisms, Health & Nutrition',
      'Energy Sources, Electricity in Daily Life & Electronics',
      'Environment, Water, Space & Technology'
    ]
  },
  'general-mathematics': {
    category: 'elective',
    stream: 'General / Humanities Group (Matric)',
    sscMarks: '75 Marks (15 MCQs + 60 Subjective)',
    hsscMarks: 'Not applicable (Matric)',
    duration: '2 hrs 30 min',
    coreTopics: [
      'Percentage, Ratio, Zakat, Ushr & Inheritance',
      'Business Mathematics, Banking & Taxation',
      'Algebraic Formulas, Linear Graphs & Basic Geometry'
    ]
  },
  'principles-of-accounting': {
    category: 'elective',
    stream: 'Commerce (ICom Part 1 & 2)',
    sscMarks: 'Not applicable (Intermediate)',
    hsscMarks: '100 Marks (20 MCQs + 80 Subjective)',
    duration: '3 hrs',
    coreTopics: [
      'Accounting Equation, Journal, Ledger & Trial Balance',
      'Cash Book, Bank Reconciliation Statement (BRS) & Bills of Exchange',
      'Final Accounts with Adjustments, Depreciation & Partnerships'
    ]
  },
  economics: {
    category: 'elective',
    stream: 'Humanities / ICS / ICom',
    sscMarks: '75 Marks',
    hsscMarks: '100 Marks (20 MCQs + 80 Subjective)',
    duration: '3 hrs',
    coreTopics: [
      'Microeconomics: Utility, Demand, Supply & Elasticity',
      'Production Laws, Cost Curves & Market Equilibrium',
      'Macroeconomics: GDP/GNP, Money, Banking & Pakistan’s Economy'
    ]
  }
};

// Verified chapter sequences from the repo's 2026–27 PECTAA pairing scheme files
const CHAPTERS_BY_KEY: Record<string, string[]> = {
  'punjab:class-9:mathematics': [
    'Real Numbers',
    'Logarithms',
    'Sets and Functions',
    'Factorization and Algebraic Manipulation',
    'Linear Equations and Inequalities',
    'Trigonometry',
    'Coordinate Geometry',
    'Logic',
    'Similar Figures',
    'Graphs of Functions',
    'Loci and Construction',
    'Information Handling',
    'Probability'
  ],
  'punjab:class-9:physics': [
    'Physical Quantities and Measurements',
    'Kinematics',
    'Dynamics',
    'Turning Effects of Force',
    'Work, Energy and Power',
    'Mechanical Properties of Matter',
    'Thermal Properties of Matter',
    'Magnetism',
    'Nature of Science'
  ],
  'punjab:class-9:chemistry': [
    'States of Matter and Phase of Change',
    'Atomic Structure',
    'Chemical Bonding',
    'Stoichiometry',
    'Energetics',
    'Equilibria',
    'Acid Base Chemistry',
    'Periodic Table and Periodicity',
    'Group Properties and Elements',
    'Environmental Chemistry',
    'Hydrocarbons',
    'Empirical Data Collection and Analysis',
    'Laboratory and Practical Skills'
  ],
  'punjab:class-9:biology': [
    'The Science of Biology',
    'Biodiversity',
    'The Cell',
    'Cell Cycle',
    'Tissues, Organs and Organ System',
    'Biomolecules',
    'Enzymes',
    'Bioenergetics',
    'Plant Physiology',
    'Reproduction in Plants',
    'Biostatistics'
  ],
  'punjab:class-9:computer-science': [
    'Introduction to Computational Systems',
    'System Design and Troubleshooting',
    'Introduction to Computer Networks',
    'Computational Thinking',
    'Web Development with HTML, CSS and JavaScript',
    'Data Science and Data Gathering',
    'Emerging Technologies in Computer Science',
    'Ethical, Social and Legal Concerns in Computer Usage',
    'Entrepreneurship in Digital Age'
  ],
  'punjab:class-9:english': [
    'Our Cultural Heritage',
    'Patriotism',
    'Media and Its Impact',
    'Our Heritage',
    'Women Empowerment through Entrepreneurship',
    'Labour and Machinery',
    'Population Growth and Food Security',
    'The Impact of Globalisation on Culture and Economy',
    'Health and Diseases',
    'The Silent Predator and the Majestic Prey',
    'The Dear Departed (Play)'
  ],
  'punjab:class-10:mathematics': [
    'Complex Numbers',
    'Quadratic Equations and Inequalities',
    'Matrices and Determinants',
    'Functions and Graphs',
    'Algebraic Fractions',
    'Vectors in Plane',
    'Trigonometry',
    'Chords and Arcs of a Circle',
    'Tangent and Angles of a Circle',
    'Practical Geometry of Circles',
    'Information Handling',
    'Probability'
  ],
  'punjab:class-10:physics': [
    'Thermal Physics (Ch. 10)',
    'Transfer of Thermal Energy (Ch. 11)',
    'Waves (Ch. 12)',
    'Sound (Ch. 13)',
    'Light (Ch. 14)',
    'Electrostatics (Ch. 15)',
    'Electricity (Ch. 16)',
    'Electromagnetism (Ch. 17)',
    'Electromagnetic Induction and Electromagnetic Waves (Ch. 18)',
    'Electronics (Ch. 19)',
    'Atomic and Nuclear Physics (Ch. 20)',
    'Space and Environment (Ch. 21)'
  ],
  'punjab:class-10:chemistry': [
    'States of Matter and Phase Changes (Ch. 14)',
    'Stoichiometry (Ch. 15)',
    'Electrochemistry (Ch. 16)',
    'Reaction Kinetics (Ch. 17)',
    'Salts (Ch. 18)',
    'Nitrogen and Sulphur (Ch. 19)',
    'Water (Ch. 20)',
    'Organic Chemistry (Ch. 21)',
    'Hydrocarbons (Ch. 22)',
    'Monohydroxy Alkanes or Alcohols (Ch. 23)',
    'Carboxylic Acids (Ch. 24)',
    'Biochemistry (Ch. 25)',
    'Polymers (Ch. 26)'
  ],
  'punjab:class-10:biology': [
    'Human Digestive System',
    'Human Respiratory System',
    'Human Blood Circulatory System',
    'Human Urinary System',
    'Coordination',
    'Reproductive System',
    'Inheritance',
    'Biotechnology',
    'Diseases and Immunity',
    'Evolution'
  ],
  'punjab:class-10:computer-science': [
    'Operating Systems: Structure and Services',
    'System Recovery and Advanced Maintenance',
    'Introduction to Programming (Python)',
    'Problem Solving and Adaptability',
    'Data Science',
    'Introduction to Machine Learning',
    'Introduction to Cyber Security',
    'Digital Entrepreneurship'
  ],
  'punjab:class-10:english': [
    "The Quaid's Vision",
    'First Aid',
    'The Ambulance Driver',
    'The Earth: Act Now for Tomorrow',
    'Try Again',
    'The Dying Sun',
    'Time (Poem)',
    'Using Science',
    'My School',
    'The Three Questions'
  ],
  'punjab:class-10:pakistan-studies': [
    'Ideological Basis of Pakistan',
    'Pakistan Movement and Creation of Pakistan',
    'History of Pakistan (1971 to Present)',
    'Geography of Pakistan',
    'Pakistan and World Affairs',
    'Economic Development',
    'Population, Society and Cultural Diversity',
    'Empowerment of Women'
  ]
};

// Verified pairing schemes currently populated on the site
const PUNJAB_PAIRING_SCHEME_PATHS: Record<string, string> = {
  'class-9:biology': '/pairing-schemes/class-9-biology/',
  'class-9:chemistry': '/pairing-schemes/class-9-chemistry/',
  'class-9:computer-science': '/pairing-schemes/class-9-computer-science/',
  'class-9:english': '/pairing-schemes/class-9-english/',
  'class-9:mathematics': '/pairing-schemes/class-9-mathematics/',
  'class-9:physics': '/pairing-schemes/class-9-physics/',
  'class-9:urdu': '/pairing-schemes/class-9-urdu/',
  'class-10:biology': '/pairing-schemes/class-10-biology/',
  'class-10:chemistry': '/pairing-schemes/class-10-chemistry/',
  'class-10:computer-science': '/pairing-schemes/class-10-computer-science/',
  'class-10:english': '/pairing-schemes/class-10-english/',
  'class-10:mathematics': '/pairing-schemes/class-10-mathematics/',
  'class-10:pakistan-studies': '/pairing-schemes/class-10-pakistan-studies/',
  'class-10:physics': '/pairing-schemes/class-10-physics/',
  'class-10:urdu': '/pairing-schemes/class-10-urdu/'
};

// Verified edition badges from 2026 official PECTAA / NBF / STBB / BTBB records
const EDITION_OVERRIDES: Record<string, string> = {
  'punjab:class-9:english': '2025–26 Edition',
  'punjab:class-9:urdu': '2025–26 Edition',
  'punjab:class-9:islamiyat': '2025–26 Edition',
  'punjab:class-9:mathematics': '2025–26 Edition',
  'punjab:class-9:physics': '2025–26 Edition',
  'punjab:class-9:chemistry': '2025–26 Edition',
  'punjab:class-9:biology': '2025–26 Edition',
  'punjab:class-9:computer-science': '2025–26 Edition',
  'punjab:class-10:physics': '2026–27 Edition',
  'punjab:class-10:chemistry': '2026–27 Edition',
  'punjab:class-10:biology': '2026–27 Edition',
  'punjab:class-10:computer-science': '2026–27 Edition',
  'punjab:class-10:pakistan-studies': '2025–26 Edition',
  'punjab:class-11:english': '2025–26 Edition',
  'punjab:class-11:islamic-education': '2025–26 Edition',
  'punjab:class-11:urdu': 'Oct 2026 Edition',
  'punjab:class-11:mathematics': '2025–26 Edition',
  'punjab:class-11:physics': '2025–26 Edition',
  'punjab:class-11:biology': '2025–26 Edition',
  'punjab:class-11:chemistry': '2025–26 Edition',
  'punjab:class-11:computer-science': '2025–26 Edition',
  'punjab:class-12:urdu': 'Oct 2026 Edition',
  'punjab:class-12:biology': 'Aug 2026 Edition',
  'punjab:class-12:mathematics': 'Aug 2026 Edition',
  'punjab:class-12:computer-science': 'Aug 2026 Edition',
  'punjab:class-12:physics': 'Aug 2026 Edition',
  'sindh:class-9:sindhi': '2026 Edition',
  'sindh:class-10:sindhi': '2026 Edition',
  'sindh:class-11:computer-science': '2026–27 Edition',
  'sindh:class-11:physics': '2025–26 Edition',
  'sindh:class-11:mathematics': '2024–25 Edition',
  'sindh:class-11:urdu': '2026 Edition (Salees)',
  'balochistan:class-9:mathematics': '2026 Edition',
  'balochistan:class-9:chemistry': '2026 Edition',
  'balochistan:class-9:biology': '2026 Edition',
  'balochistan:class-9:computer-science': '2026 Edition'
};

interface SubjectSeed {
  subject: string;
  medium: string;
}

const MATRIC_PART_1_SEEDS: SubjectSeed[] = [
  { subject: 'English', medium: 'English' },
  { subject: 'Urdu', medium: 'Urdu' },
  { subject: 'Islamiyat', medium: 'Urdu / English' },
  { subject: 'Mathematics', medium: 'English & Urdu' },
  { subject: 'Physics', medium: 'English & Urdu' },
  { subject: 'Chemistry', medium: 'English & Urdu' },
  { subject: 'Biology', medium: 'English & Urdu' },
  { subject: 'Computer Science', medium: 'English & Urdu' },
  { subject: 'General Science', medium: 'English & Urdu' },
  { subject: 'General Mathematics', medium: 'English & Urdu' }
];

const MATRIC_PART_2_SEEDS: SubjectSeed[] = [
  { subject: 'English', medium: 'English' },
  { subject: 'Urdu', medium: 'Urdu' },
  { subject: 'Pakistan Studies', medium: 'English & Urdu' },
  { subject: 'Mathematics', medium: 'English & Urdu' },
  { subject: 'Physics', medium: 'English & Urdu' },
  { subject: 'Chemistry', medium: 'English & Urdu' },
  { subject: 'Biology', medium: 'English & Urdu' },
  { subject: 'Computer Science', medium: 'English & Urdu' },
  { subject: 'General Science', medium: 'English & Urdu' },
  { subject: 'General Mathematics', medium: 'English & Urdu' }
];

const INTER_PART_1_SEEDS: SubjectSeed[] = [
  { subject: 'English', medium: 'English' },
  { subject: 'Urdu', medium: 'Urdu' },
  { subject: 'Islamic Education', medium: 'Urdu / English' },
  { subject: 'Mathematics', medium: 'English' },
  { subject: 'Physics', medium: 'English' },
  { subject: 'Chemistry', medium: 'English' },
  { subject: 'Biology', medium: 'English' },
  { subject: 'Computer Science', medium: 'English' },
  { subject: 'Principles of Accounting', medium: 'English' },
  { subject: 'Economics', medium: 'English & Urdu' }
];

const INTER_PART_2_SEEDS: SubjectSeed[] = [
  { subject: 'English', medium: 'English' },
  { subject: 'Urdu', medium: 'Urdu' },
  { subject: 'Pakistan Studies', medium: 'English & Urdu' },
  { subject: 'Mathematics', medium: 'English' },
  { subject: 'Physics', medium: 'English' },
  { subject: 'Chemistry', medium: 'English' },
  { subject: 'Biology', medium: 'English' },
  { subject: 'Computer Science', medium: 'English' },
  { subject: 'Principles of Accounting', medium: 'English' },
  { subject: 'Economics', medium: 'English & Urdu' }
];

function getSubjectsForBoardAndGrade(board: BoardSlug, gradeSlug: GradeSlug): SubjectSeed[] {
  const map: Record<GradeSlug, SubjectSeed[]> = {
    'class-9': [...MATRIC_PART_1_SEEDS],
    'class-10': [...MATRIC_PART_2_SEEDS],
    'class-11': [...INTER_PART_1_SEEDS],
    'class-12': [...INTER_PART_2_SEEDS]
  };

  const list = map[gradeSlug];

  if (board === 'punjab' || board === 'federal' || board === 'kpk' || board === 'ajk') {
    list.splice(3, 0, { subject: 'Tarjuma-tul-Quran', medium: 'Arabic / Urdu' });
  }

  if (board === 'sindh' && (gradeSlug === 'class-9' || gradeSlug === 'class-10')) {
    list.splice(2, 0, { subject: 'Sindhi', medium: 'Sindhi / Urdu' });
  }

  return list;
}

export const textbooks: Textbook[] = TEXTBOOK_BOARDS.flatMap((boardInfo) =>
  TEXTBOOK_GRADES.flatMap((gradeInfo) => {
    const seeds = getSubjectsForBoardAndGrade(boardInfo.slug, gradeInfo.slug);
    const isMatric = gradeInfo.slug === 'class-9' || gradeInfo.slug === 'class-10';

    return seeds.map((seed) => {
      const subjectSlug = slugify(seed.subject);
      const profile = SUBJECT_PROFILES[subjectSlug];
      const key = `${boardInfo.slug}:${gradeInfo.slug}:${subjectSlug}`;
      const pairingKey = `${gradeInfo.slug}:${subjectSlug}`;
      const displaySubject =
        boardInfo.slug === 'punjab' && isMatric && subjectSlug === 'computer-science'
          ? 'Computer Science & Entrepreneurship'
          : seed.subject;

      return {
        id: `${boardInfo.slug}-${gradeInfo.slug}-${subjectSlug}`,
        title: `${boardInfo.authorityAcronym} ${displaySubject} (${gradeInfo.title})`,
        subject: displaySubject,
        subjectSlug,
        grade: gradeInfo.title,
        gradeSlug: gradeInfo.slug,
        board: boardInfo.slug,
        category: profile.category,
        stream: profile.stream,
        medium: seed.medium,
        author: boardInfo.authorityName,
        edition: EDITION_OVERRIDES[key] ?? '2026–27 Session',
        marksSummary: isMatric ? profile.sscMarks : profile.hsscMarks,
        duration: profile.duration,
        officialUrl: boardInfo.ebooksPortalUrl,
        chapters: CHAPTERS_BY_KEY[key],
        coreTopics: profile.coreTopics,
        pairingSchemePath:
          boardInfo.slug === 'punjab' ? PUNJAB_PAIRING_SCHEME_PATHS[pairingKey] : undefined
      };
    });
  })
);

export const getBoardInfo = (boardSlug?: string): TextbookBoardInfo | undefined =>
  TEXTBOOK_BOARDS.find((b) => b.slug === boardSlug);

export const getGradeInfo = (gradeSlug?: string): TextbookGradeInfo | undefined =>
  TEXTBOOK_GRADES.find((g) => g.slug === gradeSlug);

export const getAllBoards = (): BoardSlug[] => TEXTBOOK_BOARDS.map((b) => b.slug);

export const getGradesForBoard = (board: string): GradeSlug[] => {
  const present = new Set(textbooks.filter((t) => t.board === board).map((t) => t.gradeSlug));
  return TEXTBOOK_GRADES.map((g) => g.slug).filter((slug) => present.has(slug));
};

export const getBooksForBoard = (board: string): Textbook[] =>
  textbooks.filter((t) => t.board === board);

export const getSubjectsForGrade = (board: string, gradeSlug: string): Textbook[] =>
  textbooks.filter((t) => t.board === board && (t.gradeSlug === gradeSlug || t.grade === gradeSlug));