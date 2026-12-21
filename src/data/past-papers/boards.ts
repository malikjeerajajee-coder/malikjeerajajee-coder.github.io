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
  description?: string;
}

export interface RegionEntry {
  slug: RegionSlug;
  name: string;
  description: string;
  boards: BoardLink[];
}

export const REGIONS: RegionEntry[] = [
  {
    slug: 'punjab',
    name: 'Punjab',
    description: 'Browse the nine Boards of Intermediate and Secondary Education serving Punjab.',
    boards: [
      { name: 'Lahore Board', short: 'BISE Lahore', slug: 'punjab/lahore' },
      { name: 'Gujranwala Board', short: 'BISE Gujranwala', slug: 'punjab/gujranwala' },
      { name: 'Rawalpindi Board', short: 'BISE Rawalpindi', slug: 'punjab/rawalpindi' },
      { name: 'Faisalabad Board', short: 'BISE Faisalabad', slug: 'punjab/faisalabad' },
      { name: 'Multan Board', short: 'BISE Multan', slug: 'punjab/multan' },
      { name: 'Sargodha Board', short: 'BISE Sargodha', slug: 'punjab/sargodha' },
      { name: 'Bahawalpur Board', short: 'BISE Bahawalpur', slug: 'punjab/bahawalpur' },
      { name: 'Dera Ghazi Khan Board', short: 'BISE D.G. Khan', slug: 'punjab/dg-khan' },
      { name: 'Sahiwal Board', short: 'BISE Sahiwal', slug: 'punjab/sahiwal' },
    ],
  },
  {
    slug: 'kpk',
    name: 'Khyber Pakhtunkhwa',
    description: 'Find the regional examination boards serving students across Khyber Pakhtunkhwa.',
    boards: [
      { name: 'Peshawar Board', short: 'BISE Peshawar', slug: 'kpk/peshawar' },
      { name: 'Mardan Board', short: 'BISE Mardan', slug: 'kpk/mardan' },
      { name: 'Abbottabad Board', short: 'BISE Abbottabad', slug: 'kpk/abbottabad' },
      { name: 'Swat Board', short: 'BISE Swat', slug: 'kpk/swat' },
      { name: 'Malakand Board', short: 'BISE Malakand', slug: 'kpk/malakand' },
      { name: 'Kohat Board', short: 'BISE Kohat', slug: 'kpk/kohat' },
      { name: 'Bannu Board', short: 'BISE Bannu', slug: 'kpk/bannu' },
      { name: 'Dera Ismail Khan Board', short: 'BISE D.I. Khan', slug: 'kpk/dera-ismail-khan' },
    ],
  },
  {
    slug: 'sindh',
    name: 'Sindh',
    description: 'Select the relevant secondary or intermediate examination authority in Sindh.',
    boards: [
      { name: 'Karachi Board – Matric', short: 'BSEK', slug: 'sindh/karachi-matric' },
      { name: 'Karachi Board – Intermediate', short: 'BIEK', slug: 'sindh/karachi-intermediate' },
      { name: 'Hyderabad Board', short: 'BISE Hyderabad', slug: 'sindh/hyderabad' },
      { name: 'Sukkur Board', short: 'BISE Sukkur', slug: 'sindh/sukkur' },
      { name: 'Larkana Board', short: 'BISE Larkana', slug: 'sindh/larkana' },
      { name: 'Mirpurkhas Board', short: 'BISE Mirpurkhas', slug: 'sindh/mirpurkhas' },
      { name: 'Shaheed Benazirabad Board', short: 'BISE SBA', slug: 'sindh/shaheed-benazirabad' },
    ],
  },
  {
    slug: 'federal',
    name: 'Federal',
    description: 'Examination resources for students registered with the Federal Board.',
    boards: [
      { name: 'Federal Board Islamabad', short: 'FBISE', slug: 'federal/fbise' },
    ],
  },
  {
    slug: 'balochistan',
    name: 'Balochistan',
    description: 'Find examination resources for students under the Balochistan Board.',
    boards: [
      { name: 'Quetta Board', short: 'BBISE Quetta', slug: 'balochistan/quetta' },
    ],
  },
  {
    slug: 'ajk',
    name: 'Azad Jammu and Kashmir',
    description: 'Examination resources for students registered with AJK BISE Mirpur.',
    boards: [
      { name: 'AJK Board Mirpur', short: 'AJK BISE', slug: 'ajk/mirpur' },
    ],
  },
  {
    slug: 'gilgit-baltistan',
    name: 'Gilgit-Baltistan',
    description: 'University examination system listed separately from provincial BISE boards.',
    boards: [
      {
        name: 'Karakoram International University',
        short: 'KIU External Examinations',
        slug: 'gilgit-baltistan/kiu',
        description: 'A university examination system listed separately from provincial BISE boards.',
      },
    ],
  },
  {
    slug: 'private',
    name: 'Separate Examination Boards',
    description: 'Boards that run their own examination programmes outside the regional BISE system.',
    boards: [
      {
        name: 'Aga Khan University Examination Board',
        short: 'AKU-EB',
        slug: 'private/aku-eb',
        description: 'A separate examination board with its own assessment and examination system.',
      },
      {
        name: 'Ziauddin University Examination Board',
        short: 'ZUEB',
        slug: 'private/zueb',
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
  },
];
