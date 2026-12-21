/**
 * PECTAA / SED Punjab mock exam data (Mock Examination Plan 2026–27).
 *
 * Every value here comes from a published notice or a document shared by PECTAA.
 * Nothing is estimated. Where a value is not published, it is left out or marked
 * "not announced yet".
 *
 * Verified on: 20 December 2026.
 */

export type MockClass = 9 | 10;

export type RoundStatus =
  | 'in-progress'
  | 'scheduled'
  | 'not-announced'
  | 'not-applicable';

export interface MockRound {
  id: string;
  name: string;
  window: string;
  classes: MockClass[];
  status: RoundStatus;
  statusLabel: string;
  detail: string;
}

export interface JanPaper {
  iso: string;
  dateLabel: string;
  time: string;
  paperName: string;
}

export interface ItemBank {
  /** Papers (or tests) counted in the PECTAA PDF, as reported. */
  count: string;
  pages: number;
  coverage: string;
  label: string;
  /** Marks printed on the full-book paper, as reported (Class 9 only). */
  longPaperMarks?: number;
}

export interface MockSubject {
  slug: string;
  name: string;
  /** Name printed on the PECTAA item bank file, when it differs. */
  itemBankName?: string;
  classNumber: MockClass;
  pairingUrl: string;
  textbookUrl: string | null;
  jan: JanPaper | null;
  /** Phase-I December 2026 paper (Class 10 only). Time not in the notice. */
  phaseOneDate?: string;
  itemBank: ItemBank;
}

export const MOCK_UPDATED = '2026-12-20';
export const MOCK_UPDATED_LABEL = '20 December 2026';

export const PUNJAB_BOARDS = [
  'BISE Lahore',
  'BISE Gujranwala',
  'BISE Rawalpindi',
  'BISE Faisalabad',
  'BISE Multan',
  'BISE Sargodha',
  'BISE Bahawalpur',
  'BISE D.G. Khan',
  'BISE Sahiwal'
];

export const MOCK_ROUNDS: MockRound[] = [
  {
    id: 'phase-1',
    name: 'Phase-I mock',
    window: '14–23 December 2026',
    classes: [10],
    status: 'in-progress',
    statusLabel: 'In progress',
    detail:
      'Class 10 only. BISE Lahore issued the date sheet on 4 December 2026. The result is due on 31 December 2026.'
  },
  {
    id: 'january',
    name: 'January mock',
    window: '20 January – 1 February 2027',
    classes: [9, 10],
    status: 'scheduled',
    statusLabel: 'Date sheet issued',
    detail:
      'Date sheet issued by BISE Lahore (letter No. 187-CE/P dated 16 December 2026). One date sheet applies to all nine Punjab boards. Every paper starts at 10:00 AM.'
  },
  {
    id: 'february',
    name: 'February mock',
    window: 'February 2027',
    classes: [9, 10],
    status: 'not-announced',
    statusLabel: 'Not announced yet',
    detail:
      'SED Punjab announced this round for Classes 9 and 10. The date sheet is not issued yet.'
  },
  {
    id: 'march',
    name: 'March mock',
    window: 'March 2027',
    classes: [9],
    status: 'not-announced',
    statusLabel: 'Not announced yet',
    detail:
      'SED Punjab announced this round for Class 9 only. The date sheet is not issued yet.'
  }
];

export const MOCK_SOURCES = [
  {
    label: 'PECTAA – Punjab Education, Curriculum, Training and Assessment Authority',
    url: 'https://pectaa.edu.pk/',
    verifiedOn: MOCK_UPDATED
  },
  {
    label: 'SED Punjab – School Education Department notifications',
    url: 'https://schools.punjab.gov.pk/node/232',
    verifiedOn: MOCK_UPDATED
  },
  {
    label: 'BISE Lahore – Board of Intermediate and Secondary Education, Lahore',
    url: 'https://www.biselahore.com/',
    verifiedOn: MOCK_UPDATED
  },
  {
    label: 'Hira Science Academy – PECTAA Class 9 and 10 item bank report',
    url: 'https://hiraacademy.com.pk/mock-papers/10th-class/',
    verifiedOn: MOCK_UPDATED
  }
];

export const MOCK_SUBJECTS: MockSubject[] = [
  // ───────────────────────── Class 9 ─────────────────────────
  {
    slug: 'biology',
    name: 'Biology',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-biology/',
    textbookUrl: '/textbooks/punjab/class-9-biology/',
    jan: {
      iso: '2027-01-25',
      dateLabel: 'Monday, 25 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Biology (Science Group)'
    },
    itemBank: {
      count: '24 papers',
      pages: 59,
      coverage: 'Chapters 1–10',
      label: 'Smart Syllabus (ALP 2026–27) Aligned',
      longPaperMarks: 60
    }
  },
  {
    slug: 'chemistry',
    name: 'Chemistry',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-chemistry/',
    textbookUrl: '/textbooks/punjab/class-9-chemistry/',
    jan: {
      iso: '2027-01-22',
      dateLabel: 'Friday, 22 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Chemistry (Science Group)'
    },
    itemBank: {
      count: '22 papers',
      pages: 51,
      coverage: 'Chapters 1–11',
      label: 'Smart Syllabus (ALP 2026–27) Aligned',
      longPaperMarks: 60
    }
  },
  {
    slug: 'computer-science',
    name: 'Computer Science',
    itemBankName: 'Computer Science & Entrepreneurship',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-computer-science/',
    textbookUrl: '/textbooks/punjab/class-9-computer-science/',
    jan: {
      iso: '2027-01-25',
      dateLabel: 'Monday, 25 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Computer Science & Entrepreneurship'
    },
    itemBank: {
      count: '17 papers',
      pages: 61,
      coverage: 'Chapters 1, 3–9',
      label: 'Smart Syllabus (ALP 2026–27) Aligned',
      longPaperMarks: 50
    }
  },
  {
    slug: 'english',
    name: 'English',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-english/',
    textbookUrl: '/textbooks/punjab/class-9-english/',
    jan: {
      iso: '2027-01-27',
      dateLabel: 'Wednesday, 27 January 2027',
      time: '10:00 AM – 12:30 PM',
      paperName: 'English'
    },
    itemBank: {
      count: '14 papers',
      pages: 45,
      coverage: 'Units 1–4, 6, 7, 9 and 11',
      label: 'Smart Syllabus (ALP 2026–27)',
      longPaperMarks: 75
    }
  },
  {
    slug: 'islamiat',
    name: 'Islamiat',
    itemBankName: 'Islamiat (Compulsory)',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-islamic-studies/',
    textbookUrl: '/textbooks/punjab/class-9-islamic-studies/',
    jan: {
      iso: '2027-01-21',
      dateLabel: 'Thursday, 21 January 2027',
      time: '10:00 AM – 1:00 PM',
      paperName: 'Islamiat (Compulsory)'
    },
    itemBank: {
      count: '13 papers',
      pages: 38,
      coverage: 'Chapters 1–6',
      label: 'Smart Syllabus 2026–27',
      longPaperMarks: 100
    }
  },
  {
    slug: 'mathematics',
    name: 'Mathematics',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-mathematics/',
    textbookUrl: '/textbooks/punjab/class-9-mathematics/',
    jan: {
      iso: '2027-01-26',
      dateLabel: 'Tuesday, 26 January 2027',
      time: '10:00 AM – 12:30 PM',
      paperName: 'Mathematics'
    },
    itemBank: {
      count: '21 papers',
      pages: 57,
      coverage: 'Chapters 1–7 and 9–13',
      label: 'Smart Syllabus (ALP 2026–27) Aligned',
      longPaperMarks: 75
    }
  },
  {
    slug: 'physics',
    name: 'Physics',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-physics/',
    textbookUrl: '/textbooks/punjab/class-9-physics/',
    jan: {
      iso: '2027-01-20',
      dateLabel: 'Wednesday, 20 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Physics (Science Group)'
    },
    itemBank: {
      count: '19 papers',
      pages: 46,
      coverage: 'Chapters 1–9',
      label: 'Smart Syllabus (ALP 2026–27) Aligned',
      longPaperMarks: 60
    }
  },
  {
    slug: 'tarjuma-tul-quran',
    name: 'Tarjama-tul-Quran',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/',
    textbookUrl: null,
    jan: {
      iso: '2027-01-28',
      dateLabel: 'Thursday, 28 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Tarjama-tul-Quran-ul-Majeed'
    },
    itemBank: {
      count: '30 tests',
      pages: 63,
      coverage: 'Surah Maryam to Surah Al-Ahqaf (full book)',
      label: 'Full Book',
      longPaperMarks: 50
    }
  },
  {
    slug: 'urdu',
    name: 'Urdu',
    classNumber: 9,
    pairingUrl: '/pairing-schemes/class-9-urdu/',
    textbookUrl: '/textbooks/punjab/class-9-urdu/',
    jan: {
      iso: '2027-01-29',
      dateLabel: 'Friday, 29 January 2027',
      time: '10:00 AM – 12:30 PM',
      paperName: 'Urdu'
    },
    itemBank: {
      count: '13 papers',
      pages: 34,
      coverage: 'Lessons, poems and writing',
      label: 'Smart Syllabus (ALP 2026–27) Aligned',
      longPaperMarks: 75
    }
  },

  // ───────────────────────── Class 10 ─────────────────────────
  {
    slug: 'biology',
    name: 'Biology',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-biology/',
    textbookUrl: '/textbooks/punjab/class-10-biology/',
    phaseOneDate: '21 December 2026',
    jan: {
      iso: '2027-01-25',
      dateLabel: 'Monday, 25 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Biology (Science Group)'
    },
    itemBank: {
      count: '21 papers',
      pages: 62,
      coverage: 'Chapters 1–10',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'chemistry',
    name: 'Chemistry',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-chemistry/',
    textbookUrl: '/textbooks/punjab/class-10-chemistry/',
    phaseOneDate: '18 December 2026',
    jan: {
      iso: '2027-01-22',
      dateLabel: 'Friday, 22 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Chemistry (Science Group)'
    },
    itemBank: {
      count: '24 papers',
      pages: 67,
      coverage: 'Chapters 14–26',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'computer-science',
    name: 'Computer Science',
    itemBankName: 'Computer Science & Entrepreneurship',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-computer-science/',
    textbookUrl: '/textbooks/punjab/class-10-computer-science/',
    phaseOneDate: '21 December 2026',
    jan: {
      iso: '2027-01-25',
      dateLabel: 'Monday, 25 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Computer Science & Entrepreneurship'
    },
    itemBank: {
      count: '17 papers',
      pages: 54,
      coverage: 'Chapters 1–8',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'english',
    name: 'English',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-english/',
    textbookUrl: '/textbooks/punjab/class-10-english/',
    phaseOneDate: '23 December 2026',
    jan: {
      iso: '2027-01-27',
      dateLabel: 'Wednesday, 27 January 2027',
      time: '10:00 AM – 12:30 PM',
      paperName: 'English'
    },
    itemBank: {
      count: '9 papers',
      pages: 23,
      coverage: 'Units 1, 2, 3, 5, 6, 8 and 9',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'mathematics',
    name: 'Mathematics',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-mathematics/',
    textbookUrl: '/textbooks/punjab/class-10-mathematics/',
    phaseOneDate: '14 December 2026',
    jan: {
      iso: '2027-01-26',
      dateLabel: 'Tuesday, 26 January 2027',
      time: '10:00 AM – 12:30 PM',
      paperName: 'Mathematics'
    },
    itemBank: {
      count: '21 papers',
      pages: 78,
      coverage: 'Chapters 1–12',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'pakistan-studies',
    name: 'Pakistan Studies',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-pakistan-studies/',
    textbookUrl: '/textbooks/punjab/class-10-pakistan-studies/',
    phaseOneDate: '15 December 2026',
    jan: {
      iso: '2027-01-21',
      dateLabel: 'Thursday, 21 January 2027',
      time: '10:00 AM – 1:00 PM',
      paperName: 'Pakistan Studies'
    },
    itemBank: {
      count: '14 papers',
      pages: 52,
      coverage: 'Chapters 1, 2, 3, 5, 6 and 8',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'physics',
    name: 'Physics',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-physics/',
    textbookUrl: '/textbooks/punjab/class-10-physics/',
    phaseOneDate: '16 December 2026',
    jan: {
      iso: '2027-01-20',
      dateLabel: 'Wednesday, 20 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Physics (Science Group)'
    },
    itemBank: {
      count: '24 papers',
      pages: 92,
      coverage: 'Chapters 10–21',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  },
  {
    slug: 'tarjuma-tul-quran',
    name: 'Tarjama-tul-Quran',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/',
    textbookUrl: '/textbooks/punjab/class-10-tarjuma-tul-quran/',
    phaseOneDate: '17 December 2026',
    jan: {
      iso: '2027-01-28',
      dateLabel: 'Thursday, 28 January 2027',
      time: '10:00 AM – 12:00 PM',
      paperName: 'Tarjama-tul-Quran-ul-Majeed'
    },
    itemBank: {
      count: '25 papers',
      pages: 56,
      coverage: 'Surah by surah (full book)',
      label: 'Full Book'
    }
  },
  {
    slug: 'urdu',
    name: 'Urdu',
    classNumber: 10,
    pairingUrl: '/pairing-schemes/class-10-urdu/',
    textbookUrl: '/textbooks/punjab/class-10-urdu/',
    phaseOneDate: '22 December 2026',
    jan: {
      iso: '2027-01-29',
      dateLabel: 'Friday, 29 January 2027',
      time: '10:00 AM – 12:30 PM',
      paperName: 'Urdu'
    },
    itemBank: {
      count: '11 papers',
      pages: 30,
      coverage: 'Lessons, poems, ghazals and grammar',
      label: 'Smart Syllabus (ALP 2026–27) Aligned'
    }
  }
];

export function getClassSubjects(classNumber: MockClass): MockSubject[] {
  return MOCK_SUBJECTS.filter((s) => s.classNumber === classNumber);
}

export function getMockSubject(classNumber: MockClass, slug: string): MockSubject | undefined {
  return MOCK_SUBJECTS.find((s) => s.classNumber === classNumber && s.slug === slug);
}

export function subjectUrl(classNumber: MockClass, slug: string): string {
  return `/test-papers/pectaa/class-${classNumber}/${slug}/`;
}

export function classHubUrl(classNumber: MockClass): string {
  return `/test-papers/pectaa/class-${classNumber}/`;
}

/** January 2027 date sheet rows, ordered by date, for the hub page. */
export const JAN_ROWS: {
  iso: string;
  date: string;
  class9: string;
  class10: string;
  time: string;
}[] = [
  { iso: '2027-01-20', date: 'Wed 20 Jan', class9: 'Physics (Science Group)', class10: 'Physics (Science Group)', time: '10:00 AM – 12:00 PM' },
  { iso: '2027-01-21', date: 'Thu 21 Jan', class9: 'Islamiat (Compulsory)', class10: 'Pakistan Studies', time: '10:00 AM – 1:00 PM' },
  { iso: '2027-01-22', date: 'Fri 22 Jan', class9: 'Chemistry (Science Group)', class10: 'Chemistry (Science Group)', time: '10:00 AM – 12:00 PM' },
  { iso: '2027-01-25', date: 'Mon 25 Jan', class9: 'Biology (Science Group) / Computer Science & Entrepreneurship', class10: 'Biology (Science Group) / Computer Science & Entrepreneurship', time: '10:00 AM – 12:00 PM' },
  { iso: '2027-01-26', date: 'Tue 26 Jan', class9: 'Mathematics', class10: 'Mathematics', time: '10:00 AM – 12:30 PM' },
  { iso: '2027-01-27', date: 'Wed 27 Jan', class9: 'English', class10: 'English', time: '10:00 AM – 12:30 PM' },
  { iso: '2027-01-28', date: 'Thu 28 Jan', class9: 'Tarjama-tul-Quran-ul-Majeed', class10: 'Tarjama-tul-Quran-ul-Majeed', time: '10:00 AM – 12:00 PM' },
  { iso: '2027-01-29', date: 'Fri 29 Jan', class9: 'Urdu', class10: 'Urdu', time: '10:00 AM – 12:30 PM' }
];
