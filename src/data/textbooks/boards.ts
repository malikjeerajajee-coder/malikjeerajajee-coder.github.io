import type { TextbookBoardInfo, TextbookGradeInfo } from './types';

export const TEXTBOOK_BOARDS: TextbookBoardInfo[] = [
  {
    slug: 'punjab',
    name: 'Punjab Board Textbooks',
    shortName: 'Punjab Board',
    authorityName: 'Punjab Education, Curriculum, Training & Assessment Authority (formerly PCTB)',
    authorityAcronym: 'PECTAA / PCTB',
    highlightBadge: 'PECTAA 2026–28 Curriculum',
    headquarters: 'Wahdat Road, Lahore',
    officialUrl: 'https://pectaa.edu.pk/',
    ebooksPortalUrl: 'https://pectaa.edu.pk/books-and-publications/',
    curriculumNote:
      'Punjab textbooks originally published under PCTB are now managed under PECTAA (Punjab Education, Curriculum, Training and Assessment Authority) alongside Smart Syllabus (ALP) and Pairing Scheme notifications.',
    freshUpdates: [
      'PECTAA published revised Class 9 (2025–26), Class 10 (2026–27), Class 11 (2025–26), and Class 12 (Aug–Oct 2026) textbooks.',
      'Grade 9 and Grade 10 textbooks incorporate updated National Curriculum of Pakistan (NCP) SLOs, including Computer Science & Entrepreneurship.',
      'Smart Syllabus (ALP) and Model Paper notifications (No. 1238 & No. 1257) define the active chapters for BISE Annual Examinations.'
    ],
    aboutParagraphs: [
      'Punjab textbooks for Classes 9, 10, 11, and 12 are prescribed across all nine Boards of Intermediate and Secondary Education (Lahore, Gujranwala, Rawalpindi, Faisalabad, Multan, Sargodha, Bahawalpur, D.G. Khan, and Sahiwal).',
      'Under PECTAA (pectaa.edu.pk), students can access free official digital books, Practical Notebooks (PNB), English Grammar & Composition, Urdu Qawaid-o-Insha, and Matric-Tech streams.'
    ],
    description:
      'Official Punjab Board textbooks (PECTAA / PCTB) for Class 9, 10, 1st Year, and 2nd Year with verified chapter lists, authors, and official e-book portals.',
    regions: 'All 9 Punjab BISE Boards',
    examSystemNote:
      'Matric (SSC) follows the 1,200-mark combined scheme (with Tarjuma-tul-Quran) and Objective/Subjective splits aligned with PECTAA ALP & pairing schemes.',
    pastPapersPath: '/past-papers/punjab/'
  },
  {
    slug: 'federal',
    name: 'Federal Board (FBISE) Textbooks',
    shortName: 'Federal Board (FBISE)',
    authorityName: 'National Book Foundation (Federal Textbook Board)',
    authorityAcronym: 'NBF / FBISE',
    highlightBadge: 'NCP 2022–23 SLO Aligned',
    headquarters: 'Sector G-8/4, Islamabad',
    officialUrl: 'https://nbf.org.pk/',
    ebooksPortalUrl: 'https://nbf.org.pk/',
    curriculumNote:
      'National Book Foundation (NBF) develops Federal Textbooks aligned with the National Curriculum of Pakistan (NCP 2022–23) and FBISE Student Learning Outcomes (SLOs).',
    freshUpdates: [
      'NBF released its updated 2026–27 textbook list (Prep to Grade 12), including revised Functional English 9th, Functional Math 9th, and NCP Science books.',
      'FBISE exams test Student Learning Outcomes (SLOs) across Knowledge, Understanding, and Application cognitive levels.',
      'Science & Computer practicals follow FBISE’s written Practical-Based Assessment (PBA) and digital E-Sheet marking with a 40% subject pass mark.'
    ],
    aboutParagraphs: [
      'The National Book Foundation (NBF) serves as the Federal Textbook Board in Islamabad, supplying model textbooks for Islamabad Capital Territory (ICT), cantonment/garrison schools, Gilgit-Baltistan affiliates, and overseas Pakistani schools under FBISE.',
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
    freshUpdates: [
      'STBB eBooks Portal (portal.stbb.edu.pk/ebooks) hosts Class IX, X, XI, and XII PDFs across English, Urdu, and Sindhi mediums.',
      'Updated 2026–27 Computer Science XI, 2026 Salees Urdu XI, 2026 Asaan Sindhi IX–X, and 2025–26 Physics XI editions are available on STBB.',
      'Used uniformly by BSEK & BIEK Karachi alongside Hyderabad, Sukkur, Larkana, Mirpurkhas, and Shaheed Benazirabad boards.'
    ],
    aboutParagraphs: [
      'The Sindh Textbook Board (STBB), Jamshoro, develops and prints textbooks in English, Urdu, and Sindhi mediums for every provincial Matric and Intermediate board across Sindh.',
      'Students can browse digital PDFs directly via STBB’s official eBooks repository, grouped cleanly by Class IX, X, XI, and XII.'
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
    freshUpdates: [
      'All eight KPK BISE boards (Peshawar, Mardan, Abbottabad, Swat, Malakand, Kohat, Bannu, and D.I. Khan) assess directly from KPTBB textbooks.',
      'Matric (SSC) follows the 1,200-mark combined scheme including Mutalia-e-Quran and a 40% minimum subject pass requirement.',
      'Boards including BISE Peshawar and BISE Bannu use On-Screen Marking (OSM) and SLO-based sample papers.'
    ],
    aboutParagraphs: [
      'Established in 1971, the Khyber Pakhtunkhwa Textbook Board (KPTBB), Peshawar, produces curriculum textbooks from KG to Grade 12 across Khyber Pakhtunkhwa.',
      'KPK students appearing in Annual-I or Annual-II sessions should pair KPTBB textbooks with SLO sample papers for Section B conceptual short questions.'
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
    freshUpdates: [
      'Updated 2026 Grade 9 textbooks rolled out for Mathematics, Computer Science, Chemistry, Biology, English, and Islamiat.',
      'Covers both Cold (Winter) Zone districts (Quetta, Ziarat, Kalat, Zhob) and Hot (Summer) Zone districts (Turbat, Gwadar, Hub, Sibi, Naseerabad).',
      'Students in Quetta Cantt or garrison schools affiliated with FBISE should verify BTBB vs. NBF editions on their roll number slip.'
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
    freshUpdates: [
      'Updated Class 9 Mathematics and Science Group curricula are used across Mirpur, Poonch, and Muzaffarabad divisions.',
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