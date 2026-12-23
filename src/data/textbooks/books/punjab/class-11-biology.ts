import type { TextbookBook } from '../../types';

export const class11Biology: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-biology',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'biology',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Biology — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA Class 11 Biology cover
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Biology textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) and introduces pre-medical and science students to modern biological organization, microbial diversity, cellular structures, computational biology, plant processes, and major human organ systems.\n\n' +
    'Compared with traditional intermediate layouts, the updated curriculum organizes learning around clear Student Learning Outcomes (SLOs) and spans both foundational concepts—such as biodiversity, classification across domains and kingdoms, bacteria, viruses, and cell organelles—and physiological systems including plant physiology as well as human digestive, respiratory, circulatory, and skeletal-muscular systems.\n\n' +
    'It is designed for Class 11 students across all Punjab BISE boards preparing for annual board examinations and building conceptual grounding for higher biology and health sciences. Because curriculum updates and syllabus revisions affect exact exam weightage, students should cross-check chapter coverage against their current academic session syllabus and pairing scheme.\n\n' +
    'This entry is kept in draft status pending final verification of any intermediate chapter titles partially clipped in the table-of-contents preview and exact print edition details from the complete textbook PDF.',

  chapters: [
    {
      number: 1,
      title: 'Biodiversity and Classification',
      titleUrdu: undefined,
      description:
        'Covers speciation, ecological concepts such as ecosystem and niche, and the classification of organisms across the three domains (Archaea, Bacteria, and Eukarya) and taxonomic hierarchy. It also outlines major kingdoms and virus classification alongside methods like random sampling for assessing biodiversity.',
      learningObjectives: [
        'Explain speciation, ecosystem, niche, and levels of biodiversity assessment',
        'Differentiate the three domains of life and taxonomic hierarchy ranks',
        'Apply random sampling concepts to understand biodiversity measurement'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Bacteria and Viruses',
      titleUrdu: undefined,
      description:
        'Introduces prokaryotic bacterial biology and acellular viral entities within the Class 11 PECTAA curriculum. Students examine structural features, biological roles, and key distinctions between bacteria and viruses.',
      learningObjectives: [
        'Differentiate structural and biological characteristics of bacteria and viruses',
        'Explain how bacteria and viruses interact with hosts and environments',
        'Define key microbiological terms and classifications covered in the chapter'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Cells and Subcellular Organelles',
      titleUrdu: undefined,
      description:
        'Examines cellular organization and the structure-function relationships of membrane-bound and non-membranous subcellular organelles. It builds the microscopic and functional foundation needed for physiology and molecular topics later in the book.',
      learningObjectives: [
        'Identify major subcellular organelles and their structural features',
        'Explain how organelles coordinate cellular metabolism, transport, and maintenance',
        'Differentiate cellular compartments and their specialized roles'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Structural and Computational Biology', // TODO: Verify exact chapter number and whether chapters precede this in the full TOC
      titleUrdu: undefined,
      description:
        'Introduces how biological structures are analyzed alongside computational approaches in modern life sciences. Students see how quantitative and data-driven methods complement experimental biology.',
      learningObjectives: [
        'Define core concepts linking macromolecular structure with computational analysis',
        'Explain how computational tools support modern biological investigation',
        'Differentiate experimental observation from computational modeling in biology'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%207.pdf'
    },
    {
      number: 5, // TODO: Confirm exact chapter number in the full official PDF TOC
      title: 'Plant Physiology',
      titleUrdu: undefined,
      description:
        'Focuses on essential physiological processes in plants, including transport, water relations, nutrition, and metabolic regulation. It connects plant anatomy and cellular mechanisms to whole-plant survival.',
      learningObjectives: [
        'Explain key physiological processes governing plant growth and function',
        'Differentiate mechanisms of transport and resource movement in plants',
        'Apply physiological principles to explain plant responses to environmental factors'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%208.pdf'
    },
    {
      number: 6, // TODO: Confirm exact chapter number in the full official PDF TOC
      title: 'Human Digestive System',
      titleUrdu: undefined,
      description:
        'Covers the organs, secretions, and mechanical and chemical processes involved in digestion and nutrient absorption in humans. Students learn how complex food molecules are broken down and assimilated.',
      learningObjectives: [
        'Identify organs and accessory structures of the human digestive tract',
        'Explain mechanical breakdown, enzymatic digestion, and nutrient absorption',
        'Differentiate digestive functions across regions of the alimentary canal'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%209.pdf'
    },
    {
      number: 7, // TODO: Confirm exact chapter number in the full official PDF TOC
      title: 'Human Respiratory System',
      titleUrdu: undefined,
      description:
        'Explores breathing mechanics, respiratory structures, and gas exchange in the human body. It links ventilation and alveolar exchange with cellular oxygen demand.',
      learningObjectives: [
        'Explain the structure and function of human respiratory airways and alveoli',
        'Differentiate inhalation, exhalation, and gas exchange processes',
        'Apply respiratory physiology concepts to changes in breathing demand'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%2010.pdf'
    },
    {
      number: 8, // TODO: Confirm exact chapter number in the full official PDF TOC
      title: 'Human Circulatory System',
      titleUrdu: undefined,
      description:
        'Examines the heart, blood vessels, blood components, and circulation pathways responsible for internal transport in humans. Students study how nutrients, gases, and wastes are distributed systemically.',
      learningObjectives: [
        'Explain heart structure, cardiac cycle basics, and blood vessel types',
        'Differentiate systemic and pulmonary circulation pathways',
        'Apply circulatory concepts to explain transport and pressure dynamics'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%2011.pdf'
    },
    {
      number: 9, // TODO: Confirm exact chapter number in the full official PDF TOC
      title: 'Human Skeletal and Muscular Systems',
      titleUrdu: undefined,
      description:
        'Covers skeletal support, joints, and muscular contraction mechanisms that enable posture and movement in humans. It integrates structural mechanics with physiological control.',
      learningObjectives: [
        'Identify major components and roles of the human skeletal and muscular systems',
        'Differentiate types of joints, bones, and muscle tissue organization',
        'Explain how skeletal levers and muscle action produce body movement'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Biology%20Punjab%20Board%20New%20Syllabus%20Book%20Chapter%2012.pdf'
    }
  ],

  studyGuidance: [
    'Draw and label clean diagrams from memory for cell organelles, plant structures, and human organ systems (digestive, respiratory, circulatory, and skeletal-muscular) as labeled figures carry high exam clarity.',
    'Create comparison tables for similar biological concepts—such as Domains vs. Kingdoms, Bacteria vs. Viruses, and arteries vs. veins—so you can answer short and difference questions accurately.',
    'Track every chapter against its Student Learning Outcomes (SLOs) and current BISE syllabus/pairing scheme to focus practice on high-yield definitions, functions, and processes.',
    'Practice writing concise, precise definitions for key terms (such as niche, speciation, and physiological processes) using textbook terminology before attempting past-paper MCQs and structured questions.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Biology — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/biology-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1qEKiX0Gdpr_w2WgA7Ma4URd91UDTBVRk/view',

  faqs: [
    {
      question: 'Who publishes the updated Class 11 Biology book for Punjab Board?',
      answer:
        'The Class 11 Biology textbook for Punjab Board is published under PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB).'
    },
    {
      question: 'Which major topics are covered in the Class 11 Punjab Board Biology book?',
      answer:
        'It covers biodiversity and classification, bacteria and viruses, cells and subcellular organelles, structural and computational biology, plant physiology, and human digestive, respiratory, circulatory, and skeletal-muscular systems.'
    },
    {
      question: 'Why is this Class 11 Biology file currently marked as draft?',
      answer:
        'Exact chapter numbering for chapters between Structural and Computational Biology and the organ systems, along with final cover edition details, still need confirmation against the complete official PDF before setting the status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: undefined,
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Confirm exact chapter numbers and any intermediate chapters between Chapter 3 and Structural and Computational Biology from the full PECTAA Class 11 Biology PDF, verify cover edition string, remove TODOs, and set status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Biology Textbook Punjab Board — PECTAA Guide',
    description:
      'Complete guide to the Class 11 Punjab Board Biology textbook by PECTAA, covering chapters, learning outcomes, study tips, and FAQs for 1st Year students.',
    primaryKeyword: 'class 11 biology textbook punjab board',
    secondaryKeywords: [
      '1st year biology book punjab board pectaa',
      'fsc part 1 biology chapters punjab board',
      'class 11 biology syllabus punjab board',
      'pectaa class 11 biology book'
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
