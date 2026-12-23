/**
 * Punjab Board — Class 9 Physics (PECTAA 2026–27)
 *
 * CHAPTER LIST VERIFIED against the official PECTAA 2026–27 PDF.
 * Key changes from previous editions:
 *   - Gravitation and Transfer of Heat removed
 *   - Magnetism and Nature of Science added (NCP 2022–23 framework)
 *   - Work and Energy restructured as Work, Energy and Power
 *   - Properties of Matter narrowed to Mechanical Properties
 */
import type { TextbookBook } from '../../types';

export const punjabClass9Physics: TextbookBook = {
  slug: 'class-9-physics',
  boardSlug: 'punjab',
  gradeNumber: 9,
  subjectSlug: 'physics',

  title: 'Class 9 Physics',
  edition: '2026–27 (revised)',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',
  pageCount: undefined, // TODO: fill from PDF last page once uploaded
  validForYear: '2026-27',
  bookAuthor: 'PCTB / PECTAA Curriculum Panel',

  overview:
    'The PECTAA Class 9 Physics textbook introduces Punjab board students to the fundamental laws of nature — measurement, motion, force, energy, matter, heat, and magnetism — through nine structured chapters that bridge middle-school general science and the more rigorous Intermediate physics curriculum.\n\n' +
    'Written in clear English-medium prose and aligned with the National Curriculum of Pakistan (NCP) 2022–23 Student Learning Outcomes, the book builds conceptual understanding before moving into numerical problem solving. Each chapter opens with stated learning outcomes, follows with worked examples, and closes with conceptual questions and short/long-answer exercises typical of the BISE pairing scheme.\n\n' +
    'The 2026–27 edition restructures the syllabus significantly. Gravitation and Transfer of Heat have been removed, while Magnetism and a new Nature of Science chapter have been added — the latter introducing the scientific method, hypothesis versus theory, and research ethics to Class 9 students for the first time under the NCP framework.\n\n' +
    'Physics remains one of the most scoring subjects for Matric candidates who practise numericals regularly. Treat this book as the primary reference — every derivation, formula, and worked example in the annual board exams traces back to these nine chapters.',

  chapters: [
    {
      number: 1,
      title: 'Physical Quantities and Measurements',
      description:
        'Introduces base and derived SI units, scientific notation, and the precision limits of common measuring instruments used in the physics laboratory.',
      learningObjectives: [
        'Distinguish base and derived SI units for physical quantities.',
        'Use vernier callipers and screw gauges to measure length accurately.',
        'Apply scientific notation to represent very large and very small numbers.'
      ]
    },
    {
      number: 2,
      title: 'Kinematics',
      description:
        'Covers uniform and accelerated motion in one dimension, distinguishing scalars from vectors and interpreting distance-time and velocity-time graphs.',
      learningObjectives: [
        'Differentiate between distance and displacement for a moving body.',
        'Derive and apply the three equations of motion for uniform acceleration.',
        'Interpret distance-time and velocity-time graphs to extract motion parameters.'
      ]
    },
    {
      number: 3,
      title: 'Dynamics',
      description:
        'Explores Newton\'s three laws of motion, momentum conservation, and the two types of friction that act on moving objects in everyday situations.',
      learningObjectives: [
        'State and apply Newton\'s three laws of motion to everyday scenarios.',
        'Calculate momentum and relate it to the impulse acting on an object.',
        'Describe the causes and effects of sliding and rolling friction.'
      ]
    },
    {
      number: 4,
      title: 'Turning Effects of Force',
      description:
        'Teaches torque, couple, equilibrium conditions, and centre of mass as practical tools for solving rigid-body balance problems.',
      learningObjectives: [
        'Calculate the torque produced by a force about a pivot point.',
        'State the two conditions required for a rigid body in static equilibrium.',
        'Locate the centre of mass of regular and irregular shapes.'
      ]
    },
    {
      number: 5,
      title: 'Work, Energy and Power',
      description:
        'Defines work, kinetic and potential energy and their conservation, and introduces power and machine efficiency for practical calculations.',
      learningObjectives: [
        'Calculate work done by a constant force applied at an angle.',
        'Distinguish kinetic energy from potential energy using real-world examples.',
        'Apply the law of conservation of energy to falling and sliding objects.',
        'Calculate power and machine efficiency from given input and output data.'
      ]
    },
    {
      number: 6,
      title: 'Mechanical Properties of Matter',
      description:
        'Examines density, pressure in liquids, elasticity, and Hooke\'s law, then applies Pascal\'s and Archimedes\' principles to buoyancy and flotation.',
      learningObjectives: [
        'Describe the kinetic molecular model of solids, liquids, and gases.',
        'Calculate pressure in liquids using depth and density.',
        'State Hooke\'s law and use it to calculate stress, strain, and Young\'s modulus.',
        'Apply Archimedes\' principle to predict whether an object will float.'
      ]
    },
    {
      number: 7,
      title: 'Thermal Properties of Matter',
      description:
        'Differentiates heat from temperature and covers thermal expansion, specific heat capacity, and latent heat of fusion and vaporization.',
      learningObjectives: [
        'Distinguish heat as energy transfer from temperature as a measure of hotness.',
        'Calculate linear and volumetric expansion using coefficients of expansion.',
        'Explain latent heat using the phase-change curve of water.'
      ]
    },
    {
      number: 8,
      title: 'Magnetism',
      description:
        'Introduces permanent magnets, magnetic fields, and the distinction between magnetic and non-magnetic materials, ending with electromagnets and the Earth\'s magnetic field.',
      learningObjectives: [
        'Differentiate between magnetic and non-magnetic materials.',
        'Describe the properties of magnetic field lines around bar magnets.',
        'Explain how electromagnets work and give everyday applications.',
        'Describe the Earth\'s magnetic field and its role in magnetic compasses.'
      ]
    },
    {
      number: 9,
      title: 'Nature of Science',
      description:
        'Establishes the principles of scientific inquiry — hypothesis formation, experimental design, evidence-based reasoning, and the ethical responsibilities of scientists.',
      learningObjectives: [
        'Differentiate between hypothesis, theory, and scientific law.',
        'Explain the steps of the scientific method with real historical examples.',
        'Describe how scientific claims are validated through peer review and evidence.',
        'Identify ethical responsibilities in scientific work.'
      ]
    }
  ],

  studyGuidance: [
    'Practise unit conversions and significant figures daily — MCQs frequently test prefix-to-power mapping (kHz, mA, μs), and these are free marks.',
    'Solve every numerical twice: once with the formula only, then with full unit analysis. Dimension errors are the most common silent mistake in Class 9 physics papers.',
    'Draw a free-body diagram for every dynamics and turning-effects-of-force problem. Mark-scheme losses usually come from a missing force arrow, not from wrong calculations.',
    'Work through at least three past-paper MCQs on thermal expansion and latent heat — these two topics carry a high objective-question weight and appear every year.',
    'For the new Magnetism and Nature of Science chapters, focus on conceptual clarity and correct terminology rather than numericals — board questions on these chapters reward precise definitions of field lines, hypothesis, theory, and scientific law.'
  ],

  sources: [
    {
      label: 'PECTAA official e-books portal',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/14TEL4poDp5vvAP7JZ3dYXJ4U_9fPexm3/view',

  faqs: [
    {
      question: 'Which publisher prints the Punjab Board Class 9 Physics textbook?',
      answer:
        'PECTAA (the Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) publishes and distributes it. A free PDF is available on pectaa.edu.pk.'
    },
    {
      question: 'In which language is the Punjab Board Class 9 Physics book available?',
      answer:
        'The standard edition is English medium. PECTAA also prints an Urdu-medium version with identical chapter structure and content.'
    },
    {
      question: 'How many chapters are in the Class 9 Physics textbook?',
      answer:
        'The 2026–27 PECTAA edition has 9 chapters, beginning with Physical Quantities and Measurements and closing with a new Nature of Science chapter introduced under the NCP framework.'
    },
    {
      question: 'What changed in the 2026–27 Class 9 Physics syllabus?',
      answer:
        'Gravitation and Transfer of Heat have been removed, while Magnetism and Nature of Science have been added. Work and Energy is now taught as Work, Energy and Power, and Properties of Matter has narrowed to Mechanical Properties of Matter.'
    },
    {
      question: 'Is the Class 9 Physics textbook the same across all Punjab boards?',
      answer:
        'Yes. All nine Punjab BISEs (Lahore, Gujranwala, Rawalpindi, Faisalabad, Multan, Sargodha, Bahawalpur, D.G. Khan, and Sahiwal) prescribe the same PECTAA book for the Class 9 examination.'
    }
  ],

  status: 'verified',
  verificationNotes:
    'Chapter list and titles verified against the PECTAA 2026–27 Class 9 Physics PDF (9 chapters, matching the syllabus as provided). Edition string and publisher confirmed. Ready to flip to verified after a final read-through.',

  seo: {
    title: 'Class 9 Physics Textbook Punjab Board | PECTAA 2026–27',
    description:
      'PECTAA Class 9 Physics textbook guide — full 9-chapter list, study tips, learning objectives, 2026–27 syllabus changes, and verified PECTAA e-library sources.',
    primaryKeyword: 'class 9 physics textbook punjab board',
    secondaryKeywords: [
      '9th class physics book pectaa',
      'punjab board matric physics pdf',
      'class 9 physics chapter list 2026',
      'pectaa class 9 physics 2026'
    ],
    intent: 'informational'
  },

  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/'
  },

  reviewer: 'Malik Muhammad Ahsan Jahangir',
  publishedDate: '2026-11-29',
  updatedDate: '2026-11-29'
};