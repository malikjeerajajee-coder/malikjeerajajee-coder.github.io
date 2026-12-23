
/**
 * TALEEMMARKAZ — Federal Board
 * Class 9 General Science
 *
 * Based on the National Book Foundation Grade 9 textbook.
 * Chapter titles follow the official NBF contents page.
 */

import type { TextbookBook } from '../../types';

export const class9GeneralScienceFederal: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-9-general-science',
  boardSlug: 'federal',
  gradeNumber: 9,
  subjectSlug: 'general-science',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'General Science — Class 9',
  edition: 'First Edition, First Impression January 2025',
  medium: 'english',
  publisher: 'National Book Foundation (NBF)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview: `
The Federal Board Class 9 General Science textbook introduces students to important ideas from biology, chemistry, physics and environmental science. Published by the National Book Foundation as the Federal Textbook Board, it is based on the National Curriculum of Pakistan 2022–23. The book connects scientific concepts with familiar examples, practical activities and everyday observations.

The opening chapters explore the nature of science, cells and tissues, and biodiversity. Students learn about scientific thinking, the relationship between different branches of science, the basic organisation of living things and the importance of biological diversity and its conservation.

The chemistry-related chapters introduce atomic structure, chemical bonding and states of matter. These topics help students understand atoms, elements, compounds and the behaviour of different forms of matter. The chapter on energy resources also connects scientific knowledge with renewable energy, environmental concerns and responsible use of resources.

The remaining chapters develop understanding of measurement, force, energy and heat. Students encounter fundamental physical concepts and their applications in everyday situations. Together, the ten chapters provide a broad foundation in general science and encourage observation, reasoning, problem-solving and an appreciation of how science relates to daily life.
  `.trim(),

  chapters: [
    {
      number: 1,
      title: 'NATURE OF SCIENCE',
      description:
        'This chapter introduces natural science and the different branches through which the natural world is studied. It explores relationships between scientific disciplines and explains how scientific knowledge develops through collaboration.',
      learningObjectives: [
        'Define natural science',
        'Identify the main branches of science',
        'Explain relationships between different branches of science',
        'Describe why science is a collaborative field'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-1.pdf.pdf'
    },
    {
      number: 2,
      title: 'CELLS AND TISSUES',
      description:
        'This chapter introduces cells as basic units of living organisms and examines their structures and functions. Students explore cell organelles, differences between plant and animal cells, and the organisation of cells into tissues.',
      learningObjectives: [
        'Describe the basic structure of a cell',
        'Explain the functions of major cell organelles',
        'Differentiate between plant and animal cells',
        'Identify basic plant and animal tissues',
        'Explain how models can represent cell structures'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-2.pdf.pdf'
    },
    {
      number: 3,
      title: 'BIODIVERSITY',
      description:
        'This chapter explores the variety of living organisms and the importance of biodiversity. It introduces classification systems and examines how human activities affect biodiversity and why conservation is necessary.',
      learningObjectives: [
        'Define biodiversity',
        'Explain the importance of biodiversity',
        'Discuss human impacts on biodiversity',
        'Describe ways to conserve biodiversity',
        'Explain the purpose of biological classification',
        'Identify the role of classification systems'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-3.pdf.pdf'
    },
    {
      number: 4,
      title: 'STRUCTURE OF ATOM',
      description:
        'This chapter introduces the atom and the arrangement of the first twenty elements in the periodic table. It examines isotopes and the development of atomic models, including Rutherford’s experiment and Bohr’s atomic model.',
      learningObjectives: [
        'Describe the basic structure of an atom',
        'Explain the arrangement of the first twenty elements',
        'Define isotopes',
        'Describe Rutherford’s experiment',
        'Identify limitations of Rutherford’s atomic model',
        'Explain the basic features of Bohr’s atomic model'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-4.pdf.pdf'
    },
    {
      number: 5,
      title: 'CHEMICAL BONDING',
      description:
        'This chapter explains why atoms form chemical bonds and introduces the role of electron shells and valence electrons. Students explore ionic and covalent bonding, their properties, and the distinction between polar and non-polar bonds.',
      learningObjectives: [
        'Explain the role of electron shells in bonding',
        'Identify valence electrons',
        'Define the duplet and octet rules',
        'Explain the formation of ionic bonds',
        'Describe the formation and properties of covalent compounds',
        'Differentiate between polar and non-polar bonds'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-5.pdf.pdf'
    },
    {
      number: 6,
      title: 'ENERGY RESOURCES',
      description:
        'This chapter introduces energy resources and the importance of renewable sources. It also connects energy use with environmental issues, including the greenhouse effect, climate, smog and the development of green skills.',
      learningObjectives: [
        'Identify different energy resources',
        'Explain advantages of renewable energy',
        'Describe the greenhouse effect and its environmental impact',
        'Discuss the effects of smog on human health',
        'Explain the importance of greening education and green skills',
        'Relate green skills to future opportunities'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-6.pdf.pdf'
    },
    {
      number: 7,
      title: 'STATES OF MATTER',
      description:
        'This chapter introduces the different physical states of matter and their characteristic properties. Students develop an understanding of how matter behaves and how changes in physical conditions relate to its state.',
      learningObjectives: [
        'Identify the common states of matter',
        'Describe characteristic properties of different states',
        'Compare solids, liquids and gases',
        'Explain changes between physical states',
        'Relate the behaviour of matter to everyday examples'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-7.pdf.pdf'
    },
    {
      number: 8,
      title: 'MEASUREMENT',
      description:
        'This chapter introduces measurement as an essential part of scientific investigation. Students develop familiarity with physical quantities, units and the importance of obtaining and recording measurements carefully.',
      learningObjectives: [
        'Explain the importance of measurement in science',
        'Identify common physical quantities and their units',
        'Differentiate between standard and non-standard units',
        'Use appropriate units when recording measurements',
        'Explain why accurate measurement matters in scientific work'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-8.pdf.pdf'
    },
    {
      number: 9,
      title: 'FORCE AND ENERGY',
      description:
        'This chapter introduces force and energy as fundamental concepts in physical science. Students explore their relationship with motion and everyday physical phenomena through scientific explanations and examples.',
      learningObjectives: [
        'Define force and energy',
        'Identify common examples of forces',
        'Explain the effects of forces on objects',
        'Describe the role of energy in physical processes',
        'Relate force and energy concepts to everyday situations'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-9.pdf.pdf'
    },
    {
      number: 10,
      title: 'HEAT',
      description:
        'This chapter introduces heat as a form of energy transfer and develops an understanding of thermal effects. Students explore how heat relates to changes in temperature and familiar processes involving heating and cooling.',
      learningObjectives: [
        'Explain the meaning of heat',
        'Differentiate between heat and temperature',
        'Describe common effects of heating',
        'Identify everyday examples of heat transfer',
        'Relate thermal concepts to familiar situations'
      ],
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/9th%20General%20Science%20Federal%20Board-pages-10.pdf.pdf'
    }
  ],

  studyGuidance: [
    'For Nature of Science, prepare a comparison chart of the major branches of science and examples of how they work together.',
    'For Cells and Tissues, practise labelled diagrams of plant and animal cells and learn the functions of their major organelles.',
    'For Biodiversity, organise classification concepts into clear tables and prepare examples of threats to biodiversity and conservation.',
    'For Structure of Atom, practise atomic diagrams and revise the differences between Rutherford’s and Bohr’s models.',
    'For Chemical Bonding, compare ionic and covalent bonding, including electron transfer, electron sharing and compound properties.',
    'For Energy Resources, distinguish renewable and non-renewable sources and connect environmental concepts with real-world examples.',
    'For States of Matter, prepare comparison tables showing the properties of solids, liquids and gases.',
    'For Measurement, revise physical quantities, units and the importance of accurate scientific observations.',
    'For Force and Energy, practise explaining physical situations using the correct scientific terms.',
    'For Heat, revise the distinction between heat and temperature and use everyday examples to understand thermal effects.'
  ],

  sources: [
    {
      label: 'National Book Foundation — Textbook of General Science, Grade 9',
      url: 'https://www.nbf.org.pk/sites/default/files/General%20Science%209.pdf',
      verifiedOn: '2026-12-01'
    },
    {
      label: 'FBISE — General Science Class IX Curriculum 2022–23',
      url: 'https://www.fbise.edu.pk/Syllabus/SSC-I/general_science_9th_22_23.pdf',
      verifiedOn: '2026-12-01'
    },
    {
      label: 'FBISE — Detail of Textbooks at SSC Level',
      url: 'https://www.fbise.edu.pk/notifications/ssc/Detail_Text_Book_SSC_Level_New.pdf',
      verifiedOn: '2026-12-01'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for General Science — Class 9',
      url: 'https://www.ilmkidunya.com/9th-class/books/general_science-federal-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl:
    'https://www.nbf.org.pk/sites/default/files/General%20Science%209.pdf',

  faqs: [
    {
      question: 'How many chapters are in the Federal Board Class 9 General Science book?',
      answer:
        'The National Book Foundation Grade 9 General Science textbook contains ten chapters, beginning with Nature of Science and ending with Heat.'
    },
    {
      question: 'Who publishes the Federal Board Class 9 General Science textbook?',
      answer:
        'The textbook is published by the National Book Foundation (NBF) as the Federal Textbook Board, Islamabad.'
    },
    {
      question: 'Which curriculum does the Class 9 General Science textbook follow?',
      answer:
        'The NBF textbook is based on the National Curriculum of Pakistan (NCP) 2022–23.'
    },
    {
      question: 'What are the main topics in Class 9 General Science?',
      answer:
        'The ten chapters cover the nature of science, cells and tissues, biodiversity, atomic structure, chemical bonding, energy resources, states of matter, measurement, force and energy, and heat.'
    },
    {
      question: 'Does the Class 9 General Science book include biology, chemistry and physics topics?',
      answer:
        'Yes. It introduces concepts from several scientific fields, including cells and biodiversity, atomic structure and chemical bonding, measurement, force, energy and heat.'
    },
    {
      question: 'Is the Federal Board Class 9 General Science PDF available?',
      answer:
        'The National Book Foundation provides an online PDF of its Grade 9 General Science textbook. The PDF link is included on this book record.'
    }
  ],

  // ─── RELATIONS ───────────────────────────────────────────────────────────
  relatedBooks: undefined,

  relatedResources: [
    {
      label: 'FBISE Class 9 General Science Syllabus',
      url: 'https://www.fbise.edu.pk/Syllabus/SSC-I/general_science_9th_22_23.pdf'
    },
    {
      label: 'FBISE SSC-I Syllabus and Model Papers',
      url: 'https://www.fbise.edu.pk/syllabusSSC-I.php'
    }
  ],

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',

  verificationNotes:
    'The official NBF Grade 9 textbook PDF identifies the publisher, first edition and January 2025 first impression. Its contents page lists ten chapters. The official FBISE curriculum document is also included as a reference. Chapter descriptions and learning objectives are original editorial summaries, not copied textbook text. Chapter 9 follows the NBF contents title FORCE AND ENERGY; check the complete chapter text and current 2026–27 FBISE adoption before changing status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 9 General Science Book — Federal Board',
    description:
      'Explore the Federal Board Class 9 General Science book by NBF, with all 10 chapter titles, textbook details, syllabus information and PDF access.',
    primaryKeyword: 'class 9 federal general science book',
    secondaryKeywords: [
      'FBISE grade 9 general science textbook',
      'NBF general science grade 9',
      'Federal Board general science chapters',
      'class 9 general science PDF'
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

  publishedDate: '2026-12-01',
  updatedDate: '2026-12-01'
};
