import type { TextbookBook } from '../../types';

export const class11Physics: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-physics',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'physics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Physics — Class 11',
  edition: '2025–26',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Physics textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published under PECTAA (formerly PCTB) for FSc Pre-Engineering, Pre-Medical, and ICS students across all BISE boards in Punjab. It organizes classical mechanics, waves, optics, electromagnetism, and modern physics into 12 structured chapters.\n\n' +
    'Early and middle chapters build quantitative foundations across measurements, vectors and kinematics, rotational motion, work and energy, solids and fluid dynamics, heat and thermodynamics, and waves and vibrations.\n\n' +
    'Later chapters extend into physical optics and gravitational waves, electrostatics and current electricity, electromagnetism, special relativity, and nuclear and particle physics.\n\n' +
    'Combining textbook derivations, conceptual reasoning questions, and numerical practice with your current BISE syllabus and smart syllabus notifications prepares students for objective MCQs, short questions, constructed response questions (CRQs), and numerical problems.',

  chapters: [
    {
      number: 1,
      title: 'Measurements',
      titleUrdu: undefined,
      description:
        'Covers physical quantities, SI base and derived units, prefixes, significant figures, precision and accuracy, uncertainty estimation, and dimensional analysis.',
      learningObjectives: [
        'Differentiate base and derived SI units and express quantities using scientific notation and prefixes',
        'Calculate uncertainties, significant figures, precision, and accuracy in measurements',
        'Check homogeneity and derive physical relationships using dimensional analysis'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Force and Motion',
      titleUrdu: undefined,
      description:
        'Examines scalars and vectors, rectangular components, vector products, equations of motion, projectile motion, impulse, momentum conservation, collisions, and rocket propulsion.',
      learningObjectives: [
        'Resolve vectors into components and apply dot and cross products in physics problems',
        'Analyze linear and projectile motion using kinematic equations',
        'Apply impulse and conservation of momentum to collision and propulsion scenarios'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Circular and Rotational Motion',
      titleUrdu: undefined,
      description:
        'Covers angular kinematics, centripetal force and its applications, satellite orbital speed, weightlessness, artificial gravity, moment of inertia, and angular momentum.',
      learningObjectives: [
        'Relate linear and angular quantities in circular and rotational motion',
        'Calculate centripetal force, orbital velocity, and rotational dynamics parameters',
        'Apply conservation of angular momentum to rotating systems'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Work, Energy and Power',
      titleUrdu: undefined,
      description:
        'Explores work by constant and variable forces, conservative fields, kinetic and potential energy, power, escape velocity, and the work-energy theorem.',
      learningObjectives: [
        'Calculate work done by constant and variable forces and distinguish conservative from non-conservative forces',
        'Apply the work-energy theorem and conservation of mechanical energy to solve problems',
        'Determine power and escape velocity in gravitational contexts'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Solids and Fluid Dynamics',
      titleUrdu: undefined,
      description:
        'Covers mechanical properties of solids—stress, strain, and Young’s modulus—alongside fluid mechanics including Archimedes’ principle, continuity, Bernoulli’s equation, Stokes’ law, and terminal velocity.',
      learningObjectives: [
        'Calculate stress, strain, and elastic moduli for deformed solids',
        'Apply Archimedes’ principle and the equation of continuity to fluid systems',
        'Use Bernoulli’s equation, Stokes’ law, and terminal velocity concepts to explain fluid flow'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Heat and Thermodynamics',
      titleUrdu: undefined,
      description:
        'Examines kinetic theory of gases, gas laws, internal energy, first law of thermodynamics, isothermal and adiabatic processes, heat engines, Carnot cycle, refrigerators, and entropy.',
      learningObjectives: [
        'Relate kinetic theory and gas laws to temperature and internal energy',
        'Apply the first law of thermodynamics to isothermal and adiabatic processes',
        'Analyze heat engines, the Carnot cycle, refrigerators, and entropy changes'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Waves and Vibrations',
      titleUrdu: undefined,
      description:
        'Covers transverse and longitudinal waves, superposition, interference, stationary waves in strings and air columns, diffraction, beats, sound intensity, and the Doppler effect.',
      learningObjectives: [
        'Differentiate transverse and longitudinal waves and apply the superposition principle',
        'Analyze stationary waves, beats, and resonance in strings and air columns',
        'Calculate frequency shifts and intensity relationships in wave and Doppler problems'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'Physical Optics and Gravitational Waves',
      titleUrdu: undefined,
      description:
        'Introduces polarization of light, Brewster’s law, Malus’s law, optical activity, and modern concepts of gravitational waves, space-time distortions, and laser interferometry.',
      learningObjectives: [
        'Explain polarization mechanisms and apply Brewster’s and Malus’s laws',
        'Describe optical activity and how polarized light interacts with media',
        'Explain the physical nature of gravitational waves and how interferometers detect them'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%208.pdf'
    },
    {
      number: 9,
      title: 'Electrostatics and Current Electricity',
      titleUrdu: undefined,
      description:
        'Covers Coulomb’s law, electric field, Gauss’s law, potential gradient, Ohm’s law, resistivity, Kirchhoff’s rules, Wheatstone bridge, potentiometer, and thermistors or LDRs.',
      learningObjectives: [
        'Calculate electrostatic forces, electric fields, and potentials using Coulomb’s and Gauss’s laws',
        'Apply Ohm’s law, resistivity relations, and Kirchhoff’s rules to DC circuits',
        'Explain measurement principles of Wheatstone bridges, potentiometers, and sensors'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%209.pdf'
    },
    {
      number: 10,
      title: 'Electromagnetism',
      titleUrdu: undefined,
      description:
        'Examines magnetic force on conductors and moving charges, magnetic flux density, velocity selectors, Faraday’s and Lenz’s laws of induction, ferrofluids, and seismometers.',
      learningObjectives: [
        'Determine magnetic forces on moving charges and current-carrying conductors',
        'Apply Faraday’s law and Lenz’s law to electromagnetic induction problems',
        'Explain operating principles of electromagnetic devices such as velocity selectors and seismometers'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%2010.pdf'
    },
    {
      number: 11,
      title: 'Special Theory of Relativity',
      titleUrdu: undefined,
      description:
        'Covers inertial reference frames, postulates of special relativity, relativity of simultaneity, time dilation, length contraction, relativistic mass, mass-energy equivalence, and spacetime.',
      learningObjectives: [
        'State the postulates of special relativity and explain inertial reference frames',
        'Calculate time dilation, length contraction, and relativistic energy effects',
        'Interpret mass-energy equivalence and four-dimensional spacetime concepts'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%2011.pdf'
    },
    {
      number: 12,
      title: 'Nuclear and Particle Physics',
      titleUrdu: undefined,
      description:
        'Explores nuclear structure, fundamental forces, pair production and annihilation, radioactivity, hadrons, leptons, quarks, the Higgs boson, conservation laws, plasma, and the Standard Model.',
      learningObjectives: [
        'Describe nuclear composition, fundamental interactions, and radioactive decay modes',
        'Differentiate elementary particles including quarks, leptons, and hadrons within the Standard Model',
        'Apply conservation laws to nuclear and particle reactions'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Physics%20Punjab%20Board%20Book%20Chapter%2012.pdf'
    }
  ],

  studyGuidance: [
    'Keep a structured formula sheet for each chapter noting SI units, sign conventions, and exact conditions required before plugging numbers into equations.',
    'Practice writing clear step-by-step solutions for numericals and short/constructed-response questions, stating given data, formula, substitution, and final unit clearly.',
    'Review definitions, graphs, and conceptual distinctions (such as conservative vs. non-conservative forces, or Faraday’s vs. Lenz’s law) to score high on MCQs and short answers.',
    'Check your current PECTAA/BISE syllabus and smart syllabus notifications so you focus on active topics, examples, and exercise items for your exam session.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Physics Class 11 Smart Syllabus 2027 Punjab Board (PECTAA)',
      url: 'https://freebooks.pk/smart-syllabus/physics-class-11-smart-syllabus-2027/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Class 11 Physics Notes & Chapter Breakdown — Punjab Board',
      url: 'https://studyplusplus.com/punjab-board/11/physics',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for Physics — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/physics-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1l4lEddAJvJ_KjPOaU3hAeBmdZkG6RGiW/view',

  faqs: [
    {
      question: 'How many chapters are in the Class 11 Punjab Board Physics textbook?',
      answer:
        'The Class 11 (1st Year) Punjab Board Physics curriculum under PECTAA has 12 chapters covering measurements, mechanics, thermodynamics, waves, optics and gravitational waves, electromagnetism, relativity, and nuclear and particle physics.'
    },
    {
      question: 'Which students study Class 11 Physics under Punjab Board?',
      answer:
        'Class 11 Physics is studied by Intermediate Part 1 (1st Year) students in FSc Pre-Engineering, FSc Pre-Medical, and ICS across Punjab BISE boards.'
    },
    {
      question: 'Who publishes the Class 11 Physics book for Punjab Board?',
      answer:
        'The Class 11 Physics textbook for Punjab boards is issued under PECTAA (formerly PCTB).'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-mathematics', 'class-11-chemistry', 'class-11-computer-science'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'Verified 12-chapter PECTAA Class 11 Physics syllabus structure and topics; exact print edition numbering and direct official PDF link left unassumed where not confirmed in search results.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Physics Textbook Punjab Board — 12 Chapters',
    description:
      'Complete guide to the Class 11 Punjab Board Physics textbook by PECTAA, covering all 12 chapters, learning outcomes, study tips, and FAQs.',
    primaryKeyword: 'class 11 physics textbook punjab board',
    secondaryKeywords: [
      '1st year physics book punjab board pectaa',
      'fsc part 1 physics 12 chapters punjab',
      '11th class physics syllabus punjab board',
      'pectaa class 11 physics book'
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
