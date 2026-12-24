/**
 * Subject reviewers for TaleemMarkaz.
 * Every name, role and qualification comes from the authors page
 * (/authors/). Keep this list in sync with that page.
 */

export type ReviewerTheme = 'blue' | 'teal' | 'emerald' | 'orange' | 'purple' | 'pink' | 'cyan';

export interface Reviewer {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  university: string;
  initials: string;
  theme: ReviewerTheme;
  profileUrl: string;
  reviews: string;
}

export const REVIEWERS = {
  malik: {
    id: 'malik-muhammad-ahsan-jahangir',
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author & Science Reviewer',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    university: 'PMAS-Arid Agriculture University',
    initials: 'MA',
    theme: 'blue',
    profileUrl: '/authors/malik-muhammad-ahsan-jahangir/',
    reviews: 'Biology, Physics and General Science'
  },
  sobiya: {
    id: 'sobiya-kanwal',
    name: 'Ms. Sobiya Kanwal',
    role: 'Chemistry Specialist',
    qualifications: 'MPhil in Chemistry',
    university: 'Quaid-i-Azam University, Islamabad',
    initials: 'SK',
    theme: 'emerald',
    profileUrl: '/authors/#sobiya-kanwal',
    reviews: 'Chemistry'
  },
  naeem: {
    id: 'naeem-khan',
    name: 'Sir Naeem Khan',
    role: 'Mathematics Specialist',
    qualifications: 'BS in Mathematics',
    university: 'COMSATS University Islamabad',
    initials: 'NK',
    theme: 'orange',
    profileUrl: '/authors/#naeem-khan',
    reviews: 'Mathematics, General Mathematics, Statistics and Business Mathematics'
  },
  ikhlaq: {
    id: 'ikhlaq-qureshi',
    name: 'Sir Ikhlaq Qureshi',
    role: 'English Language Specialist',
    qualifications: 'BS in English Literature',
    university: 'University of the Punjab, Lahore',
    initials: 'IQ',
    theme: 'purple',
    profileUrl: '/authors/#ikhlaq-qureshi',
    reviews: 'English language and literature'
  },
  ayesha: {
    id: 'ayesha-rehman',
    name: 'Ms. Ayesha Rehman',
    role: 'Urdu Language Specialist',
    qualifications: 'BS in Urdu Language',
    university: 'Quaid-i-Azam University, Islamabad',
    initials: 'AR',
    theme: 'pink',
    profileUrl: '/authors/#ayesha-rehman',
    reviews: 'Urdu language and literature'
  },
  naima: {
    id: 'naima-batool',
    name: 'Ms. Naima Batool',
    role: 'Pakistan Studies Specialist',
    qualifications: 'MPhil in History',
    university: 'University of Agriculture, Faisalabad',
    initials: 'NB',
    theme: 'cyan',
    profileUrl: '/authors/#naima-batool',
    reviews: 'Pakistan Studies, History and Civics'
  },
  asrar: {
    id: 'asrar-khan-janjua',
    name: 'Dr. Asrar Khan Janjua',
    role: 'Islamic Studies Specialist',
    qualifications: 'PhD Scholar in Islamic Studies',
    university: 'Quaid-i-Azam University, Islamabad',
    initials: 'AJ',
    theme: 'teal',
    profileUrl: '/authors/#asrar-khan-janjua',
    reviews: 'Islamic Studies, Islamiat and Tarjama-tul-Quran'
  },
  team: {
    id: 'academic-team',
    name: 'TaleemMarkaz Academic Team',
    role: 'Academic Research & Review',
    qualifications: 'Checked against official board sources',
    university: '',
    initials: 'TM',
    theme: 'blue',
    profileUrl: '/authors/',
    reviews: 'Optional subjects without a named specialist'
  }
} as const satisfies Record<string, Reviewer>;

export type ReviewerId = keyof typeof REVIEWERS;

const SUBJECT_TO_REVIEWER: Record<string, ReviewerId> = {
  // English
  english: 'ikhlaq',
  // Urdu
  urdu: 'ayesha',
  'gulzar-e-urdu': 'ayesha',
  // Chemistry
  chemistry: 'sobiya',
  // Science (Lead Academic Author)
  biology: 'malik',
  physics: 'malik',
  'general-science': 'malik',
  generalscience: 'malik',
  science: 'malik',
  // Mathematics
  mathematics: 'naeem',
  math: 'naeem',
  maths: 'naeem',
  'general-mathematics': 'naeem',
  'general-maths': 'naeem',
  generalmath: 'naeem',
  generalmaths: 'naeem',
  statistics: 'naeem',
  'business-statistics': 'naeem',
  'business-maths': 'naeem',
  'business-mathematics': 'naeem',
  // Pakistan Studies and History
  'pakistan-studies': 'naima',
  pakistanstudies: 'naima',
  history: 'naima',
  'history-of-pakistan': 'naima',
  civics: 'naima',
  // Islamic Studies
  'islamic-studies': 'asrar',
  islamiat: 'asrar',
  islamiyat: 'asrar',
  'islamiyat-compulsory': 'asrar',
  'islamiat-lazmi': 'asrar',
  'islamiat-ikhtiari': 'asrar',
  'islamic-education': 'asrar',
  'islamic-history': 'asrar',
  islamichistory: 'asrar',
  'history-of-islam': 'asrar',
  'tarjama-tul-quran': 'asrar',
  'tarjuma-tul-quran': 'asrar',
  'religious-studies': 'asrar'
};

function normalizeSubject(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Return the subject specialist for a subject slug or name.
 * Unknown subjects fall back to the academic team, not to a wrong specialist.
 * A page with no subject (a general hub or guide) uses the Lead Academic Author.
 */
export function getReviewer(subject?: string | null): Reviewer {
  if (!subject) return REVIEWERS.malik;
  const key = normalizeSubject(subject);
  const match = SUBJECT_TO_REVIEWER[key];
  if (match) return REVIEWERS[match];

  // Loose fallback for names such as "Class 9 English".
  if (key.includes('english')) return REVIEWERS.ikhlaq;
  if (key.includes('urdu')) return REVIEWERS.ayesha;
  if (key.includes('chemistry')) return REVIEWERS.sobiya;
  if (key.includes('biology') || key.includes('physics')) return REVIEWERS.malik;
  if (key.includes('math') || key.includes('statistic')) return REVIEWERS.naeem;
  if (key.includes('pakistan')) return REVIEWERS.naima;
  if (key.includes('islam') || key.includes('quran')) return REVIEWERS.asrar;

  return REVIEWERS.team;
}

/** Schema.org Person node for a reviewer. */
export function reviewerSchema(subject?: string | null) {
  const reviewer = getReviewer(subject);
  return {
    '@type': 'Person',
    '@id': `https://taleemmarkaz.com/authors/#${reviewer.id}`,
    name: reviewer.name,
    jobTitle: reviewer.role,
    url: `https://taleemmarkaz.com${reviewer.profileUrl}`
  };
}
