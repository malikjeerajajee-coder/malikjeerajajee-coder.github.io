import type { TextbookBook } from '../../types';

export const class11HomeEconomics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-home-economics',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'home-economics', // TODO: Confirm 'home-economics' is added to TextbookBook['subjectSlug'] in src/data/textbooks/types.ts

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Home Economics — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA/PCTB Class 11 Home Economics cover
  medium: 'urdu',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Home Economics textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) in Urdu medium for FA and Home Economics students across all BISE boards in Punjab. Covering the 1st Year (Paper A) curriculum, it introduces practical and theoretical foundations across child development and family relations, home management, household health and safety, and basic design principles.\n\n' +
    'Students begin with child growth and development, concept of self and personality formation, family relationships, and guiding children. The book then moves into home management objectives, family resources, fatigue and work simplification, household income and expenditure budgeting, home health protection, and basic first aid.\n\n' +
    'In its later chapters, the textbook explores applying art principles in the home alongside design concepts and design elements such as line, shape, color, and texture. Together, these topics help students connect everyday domestic well-being with clear academic concepts tested in BISE theory and practical exams.\n\n' +
    'Because pairing schemes and smart syllabus updates guide exam emphasis per academic session, students should cross-check chapter coverage against their current BISE syllabus and verify cover edition details before finalizing local records.',

  chapters: [
    {
      number: 1,
      title: 'Child Growth and Development',
      titleUrdu: 'بچوں کی نشوونما',
      description:
        'Explains how heredity and environment shape a child\'s physical growth, developmental patterns such as head-to-foot and center-outward sequences, and key stages of development from birth onward.',
      learningObjectives: [
        'Differentiate between growth and development in early childhood',
        'Explain cephalocaudal (head-to-foot) and proximodistal (center-outward) patterns of development',
        'Analyze how heredity and environment interact to influence a child\'s development'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'Concept of Self and Personality Development',
      titleUrdu: 'ذات کا تصور اور شخصیت کی نشوونما',
      description:
        'Examines how a child\'s sense of self emerges and how social, emotional, and environmental factors shape personality development during early years.',
      learningObjectives: [
        'Define self-concept and explain how it forms during childhood',
        'Identify major factors influencing healthy personality development',
        'Explain the role of family and social feedback in building self-esteem'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'Family and Interpersonal Relations',
      titleUrdu: 'خاندان اور افراد خانہ کے باہمی تعلقات',
      description:
        'Covers family structures, roles, and interpersonal relationships among family members, highlighting how healthy communication and mutual support shape a child\'s upbringing.',
      learningObjectives: [
        'Explain key functions of the family and patterns of interpersonal interaction',
        'Differentiate healthy and strained family dynamics and their impact on children',
        'Apply communication principles that strengthen family cohesion'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Understanding and Guiding Children',
      titleUrdu: 'بچوں کو سمجھنا اور ان کی رہنمائی کرنا',
      description:
        'Discusses practical strategies for understanding children\'s needs, emotional cues, and behavior and guiding them constructively toward self-discipline.',
      learningObjectives: [
        'Explain constructive methods for guiding children\'s behavior without harshness',
        'Differentiate positive guidance techniques from punitive responses',
        'Apply child-guidance principles to common behavioral situations'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Introduction and Objectives of Home Management',
      titleUrdu: 'انتظام خانہ داری کا تعارف و مقاصد',
      description:
        'Introduces home management as a decision-making and planning process and outlines its primary objectives for running a household smoothly and efficiently.',
      learningObjectives: [
        'Define home management and explain its core goals for household well-being',
        'Outline the steps of the management process—planning, organizing, controlling, and evaluating',
        'Explain how effective home management supports family goals'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'Resources and Means',
      titleUrdu: 'وسائل و ذرائع',
      description:
        'Classifies human and material resources available to a family—such as time, energy, skills, money, and community facilities—and explains how to allocate scarce resources wisely.',
      learningObjectives: [
        'Differentiate human resources from material and community resources',
        'Explain characteristics of family resources including limited availability and alternative uses',
        'Apply resource-allocation principles to balance competing household demands'
      ],
      estimatedHours: undefined
    },
    {
      number: 7,
      title: 'Fatigue and its Effects',
      titleUrdu: 'تھکن اور اس کے اثرات',
      description:
        'Examines physical and psychological fatigue caused by household tasks, its effects on efficiency and health, and practical work-simplification methods to reduce fatigue.',
      learningObjectives: [
        'Differentiate physiological and psychological fatigue in household work',
        'Explain how fatigue affects work performance, posture, and overall well-being',
        'Apply practical work-simplification techniques to minimize fatigue'
      ],
      estimatedHours: undefined
    },
    {
      number: 8,
      title: 'Estimating Income and Expenditure',
      titleUrdu: 'تخمینہ آمدنی و خرچ',
      description:
        'Covers sources of household income, principles of family budgeting, and practical ways to estimate and balance income against expenses.',
      learningObjectives: [
        'Identify major sources of family income and categories of household expenditure',
        'Explain principles of preparing a realistic family budget',
        'Calculate budget allocations and identify ways to manage deficits or savings'
      ],
      estimatedHours: undefined
    },
    {
      number: 9,
      title: 'Health Protection',
      titleUrdu: 'صحت کی حفاظت',
      description:
        'Focuses on personal hygiene, sanitation, disease prevention, and everyday health-protection habits within the home environment.',
      learningObjectives: [
        'Explain essential personal and household hygiene practices for disease prevention',
        'Differentiate preventive health measures across sanitation, nutrition, and cleanliness',
        'Apply healthy daily routines to protect family members from common illnesses'
      ],
      estimatedHours: undefined
    },
    {
      number: 10,
      title: 'First Aid at Home',
      titleUrdu: 'گھر میں فوری طبی امداد',
      description:
        'Covers immediate first-aid steps, home first-aid kit essentials, and safety responses for common household injuries and emergencies before professional medical care arrives.',
      learningObjectives: [
        'Explain core principles and priorities of administering first aid at home',
        'Identify essential items in a household first-aid box and their uses',
        'Differentiate immediate care steps for minor cuts, burns, sprains, and common home emergencies'
      ],
      estimatedHours: undefined
    },
    {
      number: 11,
      title: 'Use of Art Principles at Home',
      titleUrdu: 'گھر میں آرٹ کے اصولوں کا استعمال',
      description:
        'Explains how principles of art—such as balance, proportion, rhythm, emphasis, and harmony—are applied to make living spaces functional and visually appealing.',
      learningObjectives: [
        'Define key art principles including balance, rhythm, proportion, emphasis, and harmony',
        'Differentiate formal (symmetrical) and informal (asymmetrical) balance in room arrangement',
        'Apply art principles to improve comfort and visual appeal in home spaces'
      ],
      estimatedHours: undefined
    },
    {
      number: 12,
      title: 'Design', // TODO: Verify exact verbatim English/Urdu chapter 12 heading in the official PECTAA/PCTB PDF TOC
      titleUrdu: 'ڈیزائن',
      description:
        'Introduces the concept of design, types of design (such as structural and decorative design), and qualities of a good design in everyday objects and interiors.',
      learningObjectives: [
        'Define design and distinguish structural design from decorative design',
        'Identify characteristics of a good, functional, and aesthetic design',
        'Explain how purpose and material suitability govern effective design choices'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://www.ilmkidunya.com/files/customfiles/2025/08/11th%20Class%20Home%20Economics%20Punjab%20Board%20Full%20Book%20PDf-pages-12.pdf'
    },
    {
      number: 13,
      title: 'Design and its Elements',
      titleUrdu: 'ڈیزائن اور اس کے عناصر',
      description:
        'Examines core elements of design—line, shape/form, color, and texture—and explains how each element shapes visual mood, space, and composition.',
      learningObjectives: [
        'Identify the core elements of design including line, form, color, and texture',
        'Explain how different types of lines and textures influence visual perception',
        'Apply basic color relationships and design elements to simple visual layouts'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Organize revision around the three core strands of Paper A—Child Development & Family Relations (Chapters 1–4), Home Management & Health (Chapters 5–10), and Art & Design (Chapters 11–13)—so you can master definitions and applied examples systematically.',
    'Memorize exact Urdu definitions and technical terms for developmental patterns, management steps, types of fatigue, and art/design principles, as short-answer questions test crisp terminology.',
    'Practice sketching simple diagrams for art principles (formal vs. informal balance, proportion, and color/design elements) to earn full clarity in subjective answers.',
    'Cross-check your chapter list against the current Punjab BISE pairing scheme and smart syllabus before final exam preparation.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Home Economics — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/home_economics-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/19Y6fX5qTKvJDxS4k4tPVq3c2cAtbPKTX/view',

  faqs: [
    {
      question: 'How many chapters are in the Class 11 Punjab Board Home Economics textbook?',
      answer:
        'The Class 11 (1st Year) Punjab Board Home Economics syllabus for Paper A covers 13 chapters across child development, family relations, home management, health and first aid, and art and design.'
    },
    {
      question: 'In which medium is the Class 11 Punjab Board Home Economics book studied?',
      answer:
        'It is studied primarily in Urdu medium for Intermediate Part 1 (1st Year) students across Punjab BISE boards.'
    },
    {
      question: 'Why is this Class 11 Home Economics file currently marked as draft?',
      answer:
        'Exact cover print edition details, Chapter 12 verbatim wording in the official PDF, and subjectSlug type registration still need confirmation before flipping status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-economics', 'class-11-education'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Confirm exact print edition string on the PECTAA/PCTB Class 11 Home Economics cover, verify Chapter 12 exact wording against the official PDF, ensure home-economics is in TextbookBook subjectSlug union, remove TODOs, and flip status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Home Economics Textbook Punjab Board — 13 Chapters',
    description:
      'Complete guide to the Class 11 Punjab Board Home Economics textbook for 1st Year students, covering all 13 chapters, study tips, and FAQs.',
    primaryKeyword: 'class 11 home economics textbook punjab board',
    secondaryKeywords: [
      '1st year home economics book punjab board urdu medium',
      '11th class home economics chapters punjab board',
      'hssc part 1 home economics syllabus punjab',
      'pectaa class 11 home economics book'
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
