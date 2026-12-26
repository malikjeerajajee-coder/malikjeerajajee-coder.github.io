/**
 * Board directory used by the /past-papers/ hub, the regional hub pages and
 * the /boards/ hub pages. Single source of truth for board names and slugs.
 */

export type RegionSlug =
  | 'punjab'
  | 'sindh'
  | 'kpk'
  | 'federal'
  | 'balochistan'
  | 'ajk'
  | 'gilgit-baltistan'
  | 'private';

export interface BoardLink {
  name: string;
  short: string;
  slug: string; // region/board
  logo?: string;
  description?: string;
}

export interface RegionEntry {
  slug: RegionSlug;
  name: string;
  description: string;
  guide?: string;
  boards: BoardLink[];
}

export const REGIONS: RegionEntry[] = [
  {
    slug: 'punjab',
    name: 'Punjab',
    description: 'Browse the nine Boards of Intermediate and Secondary Education serving Punjab.',
    guide:
      "The nine Punjab boards share one curriculum and one pairing scheme. Open the Punjab directory to compare Lahore, Rawalpindi, Multan and other boards, then pick your class and subject.",
    boards: [
      { name: 'Lahore Board', short: 'BISE Lahore', slug: 'punjab/lahore', logo: '/board-logos/punjab-lahore.png' },
      { name: 'Gujranwala Board', short: 'BISE Gujranwala', slug: 'punjab/gujranwala', logo: '/board-logos/punjab-gujranwala.png' },
      { name: 'Rawalpindi Board', short: 'BISE Rawalpindi', slug: 'punjab/rawalpindi', logo: '/board-logos/punjab-rawalpindi.png' },
      { name: 'Faisalabad Board', short: 'BISE Faisalabad', slug: 'punjab/faisalabad', logo: '/board-logos/punjab-faisalabad.png' },
      { name: 'Multan Board', short: 'BISE Multan', slug: 'punjab/multan', logo: '/board-logos/punjab-multan.png' },
      { name: 'Sargodha Board', short: 'BISE Sargodha', slug: 'punjab/sargodha', logo: '/board-logos/punjab-sargodha.png' },
      { name: 'Bahawalpur Board', short: 'BISE Bahawalpur', slug: 'punjab/bahawalpur', logo: '/board-logos/punjab-bahawalpur.png' },
      { name: 'Dera Ghazi Khan Board', short: 'BISE D.G. Khan', slug: 'punjab/dg-khan', logo: '/board-logos/punjab-dg-khan.png' },
      { name: 'Sahiwal Board', short: 'BISE Sahiwal', slug: 'punjab/sahiwal', logo: '/board-logos/punjab-sahiwal.png' },
    ],
  },
  {
    slug: 'kpk',
    name: 'Khyber Pakhtunkhwa',
    description: 'Find the regional examination boards serving students across Khyber Pakhtunkhwa.',
    guide:
      "Khyber Pakhtunkhwa has eight BISE boards. Each board sets its own date sheet and paper timing, but the textbooks follow the KPK textbook board. Start with your own board directory.",
    boards: [
      { name: 'Peshawar Board', short: 'BISE Peshawar', slug: 'kpk/peshawar', logo: '/board-logos/kpk-peshawar.png' },
      { name: 'Mardan Board', short: 'BISE Mardan', slug: 'kpk/mardan', logo: '/board-logos/kpk-mardan.png' },
      { name: 'Abbottabad Board', short: 'BISE Abbottabad', slug: 'kpk/abbottabad', logo: '/board-logos/kpk-abbottabad.png' },
      { name: 'Swat Board', short: 'BISE Swat', slug: 'kpk/swat', logo: '/board-logos/kpk-swat.png' },
      { name: 'Malakand Board', short: 'BISE Malakand', slug: 'kpk/malakand', logo: '/board-logos/kpk-malakand.png' },
      { name: 'Kohat Board', short: 'BISE Kohat', slug: 'kpk/kohat', logo: '/board-logos/kpk-kohat.png' },
      { name: 'Bannu Board', short: 'BISE Bannu', slug: 'kpk/bannu', logo: '/board-logos/kpk-bannu.png' },
      { name: 'Dera Ismail Khan Board', short: 'BISE D.I. Khan', slug: 'kpk/dera-ismail-khan', logo: '/board-logos/kpk-dera-ismail-khan.png' },
    ],
  },
  {
    slug: 'sindh',
    name: 'Sindh',
    description: 'Select the relevant secondary or intermediate examination authority in Sindh.',
    guide:
      "Sindh students sit Matric exams under BSEK Karachi or a regional board, and Intermediate exams under BIEK Karachi. Choose the board printed on your roll number slip, then open your class.",
    boards: [
      { name: 'Karachi Board – Matric', short: 'BSEK', slug: 'sindh/karachi-matric', logo: '/board-logos/sindh-karachi-matric.png' },
      { name: 'Karachi Board – Intermediate', short: 'BIEK', slug: 'sindh/karachi-intermediate', logo: '/board-logos/sindh-karachi-intermediate.png' },
      { name: 'Hyderabad Board', short: 'BISE Hyderabad', slug: 'sindh/hyderabad', logo: '/board-logos/sindh-hyderabad.png' },
      { name: 'Sukkur Board', short: 'BISE Sukkur', slug: 'sindh/sukkur', logo: '/board-logos/sindh-sukkur.png' },
      { name: 'Larkana Board', short: 'BISE Larkana', slug: 'sindh/larkana', logo: '/board-logos/sindh-larkana.png' },
      { name: 'Mirpurkhas Board', short: 'BISE Mirpurkhas', slug: 'sindh/mirpurkhas', logo: '/board-logos/sindh-mirpurkhas.png' },
      { name: 'Shaheed Benazirabad Board', short: 'BISE SBA', slug: 'sindh/shaheed-benazirabad', logo: '/board-logos/sindh-shaheed-benazirabad.png' },
    ],
  },
  {
    slug: 'federal',
    name: 'Federal',
    description: 'Examination resources for students registered with the Federal Board.',
    guide:
      "The Federal Board (FBISE) serves Islamabad, cantonment and garrison schools across Pakistan, plus Gilgit-Baltistan and overseas centres. Its papers follow SLOs from the National Curriculum.",
    boards: [
      { name: 'Federal Board Islamabad', short: 'FBISE', slug: 'federal/fbise', logo: '/board-logos/federal-fbise.png' },
    ],
  },
  {
    slug: 'balochistan',
    name: 'Balochistan',
    description: 'Find examination resources for students under the Balochistan Board.',
    guide:
      "BBISE Quetta covers Balochistan with winter and summer zone examinations. Check your zone on the official notice before you plan revision with these papers.",
    boards: [
      { name: 'Quetta Board', short: 'BBISE Quetta', slug: 'balochistan/quetta', logo: '/board-logos/balochistan-quetta.png' },
    ],
  },
  {
    slug: 'ajk',
    name: 'Azad Jammu and Kashmir',
    description: 'Examination resources for students registered with AJK BISE Mirpur.',
    guide:
      "BISE AJK Mirpur serves Azad Jammu and Kashmir and follows the Punjab curriculum. Its past papers work well with the Punjab pairing schemes for the same class and subject.",
    boards: [
      { name: 'AJK Board Mirpur', short: 'AJK BISE', slug: 'ajk/mirpur', logo: '/board-logos/ajk-mirpur.png' },
    ],
  },
  {
    slug: 'gilgit-baltistan',
    name: 'Gilgit-Baltistan',
    description: 'University examination system listed separately from provincial BISE boards.',
    guide:
      "This section lists Karakoram International University external examinations, separate from the provincial BISE boards. Open the KIU page for the classes and subjects it covers.",
    boards: [
      {
        name: 'Karakoram International University',
        short: 'KIU External Examinations',
        slug: 'gilgit-baltistan/kiu',
        logo: '/board-logos/gilgit-baltistan-kiu.png',
        description: 'A university examination system listed separately from provincial BISE boards.',
      },
    ],
  },
  {
    slug: 'private',
    name: 'Separate Examination Boards',
    description: 'Boards that run their own examination programmes outside the regional BISE system.',
    guide:
      "AKU-EB and ZUEB are separate examination boards with their own assessment systems. Their papers differ from the provincial BISE pattern, so read each board page before you practise.",
    boards: [
      {
        name: 'Aga Khan University Examination Board',
        short: 'AKU-EB',
        slug: 'private/aku-eb',
        logo: '/board-logos/private-aku-eb.png',
        description: 'A separate examination board with its own assessment and examination system.',
      },
      {
        name: 'Ziauddin University Examination Board',
        short: 'ZUEB',
        slug: 'private/zueb',
        logo: '/board-logos/private-zueb.png',
        description: 'A separate examination board offering SSC and HSSC programmes.',
      },
    ],
  },
];

/** All board paths, e.g. 'punjab/lahore'. */
export const BOARD_SLUGS = new Set(REGIONS.flatMap((r) => r.boards.map((b) => b.slug)));

export const BOARD_BY_SLUG = new Map(
  REGIONS.flatMap((r) => r.boards.map((b) => [b.slug, { ...b, region: r.slug, regionName: r.name }] as const))
);

/** Legacy URL slugs that were renamed. */
export const BOARD_ALIASES: Record<string, string> = {
  'sindh/bsek': 'sindh/karachi-matric',
  'sindh/biek': 'sindh/karachi-intermediate',
  'kpk/di-khan': 'kpk/dera-ismail-khan',
};

export interface BoardHubEntry {
  slug: string; // used at /boards/<slug>/
  name: string;
  shortName: string;
  region: RegionSlug;
  pastPaperPath: string;
  textbooksPath: string | null;
  officialUrl: string;
  description: string;
  guide?: string;
}

export const BOARD_HUBS: BoardHubEntry[] = [
  {
    slug: 'punjab-board',
    name: 'Punjab Board (All 9 BISEs)',
    shortName: 'Punjab Board',
    region: 'punjab',
    pastPaperPath: '/past-papers/punjab/',
    textbooksPath: '/textbooks/punjab/',
    officialUrl: 'https://hed.punjab.gov.pk/boards',
    description:
      'Resources for all nine Punjab Boards of Intermediate and Secondary Education — Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala, Sargodha, Bahawalpur, D.G. Khan and Sahiwal.',
    guide:
      "The nine Punjab BISE boards share one curriculum and one pairing scheme. Open the Punjab directory to compare Lahore, Rawalpindi, Multan and other boards, then pick your class and subject.",
  },
  {
    slug: 'sindh-board',
    name: 'Sindh Board (STBB)',
    shortName: 'Sindh Board',
    region: 'sindh',
    pastPaperPath: '/past-papers/sindh/',
    textbooksPath: '/textbooks/sindh/',
    officialUrl: 'https://rsusindh.gov.pk/important-links.php',
    description:
      'STBB textbooks and past-paper directories for BSEK Karachi, BIEK Karachi and the regional Sindh boards in Hyderabad, Sukkur, Larkana, Mirpurkhas and Shaheed Benazirabad.',
    guide:
      "Sindh has separate boards for Matric and Intermediate in Karachi, plus regional boards. Check your board name on your roll number slip before you open the past papers.",
  },
  {
    slug: 'fbise',
    name: 'Federal Board (FBISE)',
    shortName: 'Federal Board',
    region: 'federal',
    pastPaperPath: '/past-papers/federal/fbise/',
    textbooksPath: '/textbooks/federal/',
    officialUrl: 'https://fbise.edu.pk/',
    description:
      'NBF textbooks, solved past papers and study guides for FBISE Islamabad, Cantonment and Garrison schools, Gilgit-Baltistan and overseas centres.',
    guide:
      "FBISE follows the National Curriculum of Pakistan and sets SLO-based papers for Islamabad, cantonment schools and overseas centres. Read the FBISE guide before you start.",
  },
  {
    slug: 'kpk-board',
    name: 'KPK Board (All 8 BISEs)',
    shortName: 'KPK Board',
    region: 'kpk',
    pastPaperPath: '/past-papers/kpk/',
    textbooksPath: '/textbooks/kpk/',
    officialUrl: 'https://kpese.gov.pk/',
    description:
      'KPTBB textbooks and past-paper directories for Peshawar, Mardan, Abbottabad, Swat, Malakand, Kohat, Bannu and Dera Ismail Khan boards.',
    guide:
      "Eight KPK boards cover the province from Peshawar to Dera Ismail Khan. Each board publishes its own date sheet and result, so open your own board page first.",
  },
  {
    slug: 'balochistan-board',
    name: 'Balochistan Board (BBISE)',
    shortName: 'Balochistan Board',
    region: 'balochistan',
    pastPaperPath: '/past-papers/balochistan/quetta/',
    textbooksPath: '/textbooks/balochistan/',
    officialUrl: 'https://bbiseqta.edu.pk/',
    description:
      'BTBB textbooks and past papers for BBISE Quetta, covering both winter and summer zone examinations.',
    guide:
      "BBISE Quetta runs both winter and summer zone examinations in Balochistan. Confirm your zone on the board notice, then use the Class 9–12 past papers.",
  },
  {
    slug: 'ajk-board',
    name: 'AJK Board (BISE Mirpur)',
    shortName: 'AJK Board',
    region: 'ajk',
    pastPaperPath: '/past-papers/ajk/mirpur/',
    textbooksPath: null,
    officialUrl: 'https://ajkbise.net/',
    description:
      'Resources for students under BISE AJK Mirpur across all ten districts of Azad Jammu and Kashmir.',
    guide:
      "BISE AJK Mirpur serves students across ten districts of Azad Jammu and Kashmir. The board follows the Punjab curriculum, so pairing schemes also help.",
  },
];
