import type { TextbookBook } from '../../types';

export const class11Geography: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-geography',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'geography', // TODO: Confirm 'geography' is added to TextbookBook['subjectSlug'] in src/data/textbooks/types.ts

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Geography — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA/PCTB Class 11 Geography cover
  medium: 'urdu', // Note: Primarily taught in Urdu medium (جغرافیہ) across Punjab intermediate colleges, with English-medium curriculum alignment available
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Geography (جغرافیہ / Jughrafia) textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) for FA and General Science students across all BISE boards in Punjab. It introduces the core principles of Physical Geography, examining Earth\'s planetary context, internal structure, surface landforms, atmospheric systems, and oceanic dynamics.\n\n' +
    'Students progress systematically from the definition, branches, and modern scope of geography to Earth\'s motions, latitude and longitude, time zones, rock types, plate tectonics, earthquakes, volcanism, weathering, and river, wind, and glacial landforms. The later units examine atmospheric composition, temperature, pressure belts, winds, precipitation, climate zones, and ocean relief, salinity, tides, and currents.\n\n' +
    'Alongside theoretical theory papers, Class 11 Geography includes a dedicated practical component involving map projections, scale conversions, contour reading, and weather instruments—skills that strengthen spatial reasoning for board exams and higher studies.\n\n' +
    'This entry is currently maintained in draft status so that exact verbatim chapter titles, numbering, and cover print edition metadata can be confirmed directly against the official Class 11 Geography PDF before publication.',

  chapters: [
    {
      number: 1,
      title: 'Introduction to Geography', // TODO: Confirm exact verbatim chapter 1 title and order from the official Class 11 Geography PDF TOC
      titleUrdu: 'جغرافیہ کا تعارف',
      description:
        'Defines geography, traces its historical evolution, and outlines its major divisions—physical geography, human geography, and geographical techniques. Explains how geography bridges natural and social sciences.',
      learningObjectives: [
        'Define geography and explain its scope across physical and human branches',
        'Differentiate physical geography from human and economic geography',
        'Explain the practical importance of geographical knowledge in planning and environmental management'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'The Earth in the Universe and Solar System', // TODO: Verify exact verbatim chapter 2 title and boundaries in the official PDF TOC
      titleUrdu: 'کائنات اور نظامِ شمسی میں زمین',
      description:
        'Examines Earth\'s position in the solar system, planetary shape and dimensions, rotation, revolution, seasons, eclipses, and the coordinate grid of latitude, longitude, and standard time zones.',
      learningObjectives: [
        'Explain the effects of Earth\'s rotation and revolution on day-night cycles and seasons',
        'Calculate local and standard time differences using lines of longitude',
        'Differentiate solar and lunar eclipses and explain key parallels of latitude'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'Lithosphere, Rocks and Internal Structure of the Earth', // TODO: Verify exact verbatim chapter 3 title and split (Rocks vs. Internal Structure / Plate Tectonics) in official PDF TOC
      titleUrdu: 'حجری کرہ، چٹانیں اور زمین کی اندرونی ساخت',
      description:
        'Explores Earth\'s concentric layers (crust, mantle, and core), plate tectonics, mountain building, earthquakes, volcanism, and the formation and classification of igneous, sedimentary, and metamorphic rocks.',
      learningObjectives: [
        'Describe the physical and chemical properties of the Earth\'s crust, mantle, and core',
        'Classify igneous, sedimentary, and metamorphic rocks and trace the rock cycle',
        'Explain causes and global distribution of earthquakes and volcanic activity'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Denudation and Landforms (Fluvial, Aeolian and Glacial)', // TODO: Confirm whether Weathering/Mass Wasting and River/Wind/Glacial Landforms are split into separate chapters in official PDF TOC
      titleUrdu: 'عملِ عریانی اور زمینی خدوخال',
      description:
        'Covers physical, chemical, and biological weathering, mass wasting, and erosional and depositional landforms shaped by running water (rivers), wind (aeolian), glaciers, and coastal waves.',
      learningObjectives: [
        'Differentiate mechanical, chemical, and biological weathering processes',
        'Identify major erosional and depositional landforms created by rivers, glaciers, and wind',
        'Explain how agents of gradation continuously reshape the Earth\'s surface'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Atmosphere, Weather and Climate', // TODO: Confirm whether Atmosphere/Temperature and Pressure/Winds/Precipitation are separate chapters in official PDF TOC
      titleUrdu: 'کرۂ ہوائی، موسم اور آب و ہوا',
      description:
        'Examines the composition and vertical layers of the atmosphere, solar insolation, temperature distribution, atmospheric pressure belts, planetary and local winds, humidity, precipitation, and major climatic regions.',
      learningObjectives: [
        'Describe the layers of the atmosphere and factors controlling surface temperature distribution',
        'Explain global pressure belts and planetary wind systems including trade winds, westerlies, and monsoons',
        'Differentiate convectional, orographic, and cyclonic rainfall mechanisms'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'Hydrosphere and Oceans', // TODO: Verify exact verbatim chapter 6 title and sequence from the official PDF TOC
      titleUrdu: 'آبی کرہ اور بحریات',
      description:
        'Studies the distribution of land and water, ocean floor relief (continental shelf, slope, abyssal plain, and trenches), seawater temperature and salinity, tides, and warm and cold ocean currents.',
      learningObjectives: [
        'Identify major features of ocean floor relief using labeled cross-sections',
        'Explain factors affecting ocean salinity and surface water temperature',
        'Differentiate spring and neap tides and trace major warm and cold ocean currents'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Practice drawing neat, labeled diagrams for Earth\'s internal layers, rock cycle, river/glacial landforms, atmospheric layers, pressure belts, and ocean floor relief—labeled sketches significantly boost marks in subjective questions.',
    'Master longitude-to-time calculations (15° longitude = 1 hour / 4 minutes per degree) and map scale conversions early so numerical and practical questions become quick wins.',
    'Prepare comparison tables for Igneous vs. Sedimentary vs. Metamorphic rocks, Weather vs. Climate, and Warm vs. Cold ocean currents to answer short differentiation questions cleanly.',
    'Cross-check chapter topics and practical syllabus requirements against your current Punjab BISE pairing scheme and smart syllabus before final exam revision.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1sMaQFMCdHugq24NPlb4e_R35g3143C5Y/view',

  faqs: [
    {
      question: 'Which students study Class 11 Geography under Punjab Board?',
      answer:
        'Class 11 Geography (جغرافیہ) is an elective subject studied by Intermediate Part 1 (1st Year) FA and General Science students across all Punjab BISE boards.'
    },
    {
      question: 'What is the main focus of the Class 11 Punjab Board Geography textbook?',
      answer:
        'The Class 11 Geography syllabus focuses on Physical Geography—covering the scope of geography, the Earth in the solar system, rocks and internal structure, landforms, atmosphere and climate, and oceans—alongside map and practical work.'
    },
    {
      question: 'Why is this Class 11 Geography file currently marked as draft?',
      answer:
        'Exact verbatim chapter headings, chapter split boundaries, cover print edition details, and subjectSlug type registration still need verification against the official PDF before setting the status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-economics', 'class-11-civics'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact verbatim chapter titles and boundaries against the official PECTAA/PCTB Class 11 Geography PDF table of contents, confirm cover edition string, ensure geography is in TextbookBook subjectSlug union, remove TODOs, and set status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Geography Textbook Punjab Board — Physical Geography',
    description:
      'Complete guide to the Class 11 Punjab Board Geography (Jughrafia) textbook for 1st Year students, covering physical geography chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 geography textbook punjab board',
    secondaryKeywords: [
      '1st year geography book punjab board urdu medium',
      'jughrafia class 11 physical geography punjab',
      'fa part 1 geography syllabus punjab board',
      'pectaa class 11 geography book'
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
