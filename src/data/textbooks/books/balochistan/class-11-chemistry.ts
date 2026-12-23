import type { TextbookBook } from '../../types';

export const class11ChemistryPunjab: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-chemistry',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'chemistry',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Chemistry — Class 11',
  edition: '2025–27 Revised Edition (PECTAA / PCTB)',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview: [
    'This Grade 11 (Intermediate Part 1) Chemistry textbook is published for students across all Punjab Boards—including Lahore, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Bahawalpur, Sahiwal, and DG Khan—under Punjab curriculum and textbook publishing reforms (PECTAA / PCTB). It establishes foundational principles across physical, inorganic, analytical, and introductory organic chemistry.',
    'Designed for first-year FSc pre-medical, pre-engineering, and ICS learners, the book is structured into sixteen chapters. It progresses from periodic trends, atomic structure, chemical bonding, stoichiometry, and states of matter to energetics, kinetics, equilibrium, acid-base chemistry, electrochemistry, hydrocarbons, main-group elements, atmospheric chemistry, separation techniques, and laboratory safety.',
    'This revised curriculum reorganizes higher secondary chemistry around modern Student Learning Outcomes (SLOs), clearer conceptual models, real-world industrial and environmental links, and quantitative problem-solving rather than purely descriptive recall.',
    'With balanced coverage of numerical methods, molecular geometry, equilibrium and redox principles, and experimental awareness, it serves as the core classroom text and board examination reference for Punjab Board Class 11 students.'
  ].join('\n\n'),

  chapters: [
    {
      number: 1,
      title: 'Periodic Table and Periodic Properties',
      titleUrdu: undefined,
      description:
        'Examines the organization of the modern periodic table, periodic law, and element classification into blocks, periods, and groups. Analyzes periodic trends in atomic and ionic radii, ionization energy, electron affinity, electronegativity, and properties of oxides and chlorides.',
      learningObjectives: [
        'Explain the modern periodic law and relate element placement in blocks and groups to electronic structure.',
        'Analyze periodic trends across periods and down groups for atomic size, ionization energy, electron affinity, and electronegativity.',
        'Compare acid-base and bonding trends across period oxides and chlorides.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Atomic Structure',
      titleUrdu: undefined,
      description:
        'Covers subatomic particles, atomic models and spectra, quantum numbers, and the shapes and orientations of atomic orbitals. Explains rules for filling electrons—including the Aufbau principle, Pauli exclusion principle, and Hund’s rule—alongside semiconductor concepts.',
      learningObjectives: [
        'Describe fundamental subatomic particles, atomic spectra, and limitations of early atomic models.',
        'Use quantum numbers to specify orbital shells, subshells, shapes, and orientations.',
        'Write electronic configurations for atoms and ions and explain basic semiconductor behavior.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'Chemical Bonding',
      titleUrdu: undefined,
      description:
        'Investigates ionic, covalent, and coordinate covalent bonding, electronegativity differences, dipole moments, and intermolecular forces. Covers Valence Bond Theory (VBT), orbital hybridization, VSEPR molecular geometry, and Molecular Orbital Theory (MOT).',
      learningObjectives: [
        'Differentiate ionic, covalent, and dative bonding and interpret bond polarity, dipole moments, and intermolecular forces.',
        'Predict molecular shapes using VSEPR theory and explain orbital overlap and hybridization under VBT.',
        'Apply Molecular Orbital Theory to evaluate bond order and magnetic behavior of simple diatomic species.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Stoichiometry',
      titleUrdu: undefined,
      description:
        'Builds quantitative chemical calculation skills involving the mole concept, Avogadro’s number, molar volume, gas densities, and mass-mole-particle conversions. Covers limiting and excess reactants, theoretical versus actual yield, percentage yield, and practical dosage calculations.',
      learningObjectives: [
        'Convert between mass, moles, number of particles, and gas volumes using Avogadro’s number and molar volume.',
        'Identify limiting reactants from balanced chemical equations and calculate theoretical and percentage yields.',
        'Apply stoichiometric ratios to quantitative laboratory and applied dosage problems.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'States and Phases of Matter',
      titleUrdu: undefined,
      description:
        'Explores gaseous behavior through gas laws and kinetic molecular theory, liquid properties including viscosity, surface tension, vapor pressure, and hydrogen bonding in water, and solid-state structures. Contrasts crystalline and amorphous solids, crystal lattices, and liquid crystals.',
      learningObjectives: [
        'Explain gas laws and departures from ideal behavior using kinetic molecular theory.',
        'Relate liquid properties—such as vapor pressure, viscosity, and surface tension—to intermolecular forces and hydrogen bonding.',
        'Distinguish crystalline and amorphous solids and describe crystal lattice units and liquid crystals.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'Chemical Energetics',
      titleUrdu: undefined,
      description:
        'Focuses on heat and energy changes in chemical reactions, including enthalpy changes, calorimetry, Hess’s law of heat summation, and bond dissociation energies. Introduces the Born-Haber cycle for lattice energy, entropy, and Gibbs free energy spontaneity criteria.',
      learningObjectives: [
        'Define system, surroundings, enthalpy changes, and calorimetry relationships for exothermic and endothermic processes.',
        'Calculate reaction enthalpies using Hess’s law, bond energies, and the Born-Haber cycle.',
        'Evaluate spontaneity and thermodynamic feasibility using entropy and Gibbs free energy changes.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'Reaction Kinetics',
      titleUrdu: undefined,
      description:
        'Examines how fast chemical reactions occur, rate definitions, concentration monitoring techniques, collision theory, and activation energy. Covers rate laws, reaction order, half-life determination, temperature effects, catalysis, and multi-step reaction mechanisms.',
      learningObjectives: [
        'Define reaction rates and explain how concentration, temperature, surface area, and catalysts alter reaction speed.',
        'Determine rate laws, order of reaction, and half-life relationships from experimental data.',
        'Interpret activation energy barriers, potential energy profiles, and elementary steps in reaction mechanisms.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'Chemical Equilibrium',
      titleUrdu: undefined,
      description:
        'Explains reversible reactions, dynamic chemical equilibrium, and equilibrium constant expressions including Kc and Kp. Applies Le Chatelier’s principle to shifts caused by concentration, pressure, and temperature changes in laboratory and industrial processes.',
      learningObjectives: [
        'Distinguish reversible and irreversible processes and define dynamic equilibrium in chemical systems.',
        'Write equilibrium constant expressions and solve equilibrium concentration or pressure problems.',
        'Predict equilibrium shifts using Le Chatelier’s principle and evaluate industrial synthesis conditions.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%208.pdf'
    },
    {
      number: 9,
      title: 'Acid-Base Chemistry',
      titleUrdu: undefined,
      description:
        'Covers Arrhenius, Bronsted-Lowry, and Lewis acid-base concepts, conjugate pairs, water autoionization, and the pH/pOH scale. Examines weak acid/base ionization, common ion effect, buffer solutions, salt hydrolysis, and solubility product principles.',
      learningObjectives: [
        'Compare Bronsted-Lowry and Lewis acid-base theories and identify conjugate acid-base pairs.',
        'Calculate pH, pOH, and degree of ionization for strong and weak electrolytes.',
        'Explain buffer action, common ion effect, salt hydrolysis, and solubility product equilibrium.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%209.pdf'
    },
    {
      number: 10,
      title: 'Electrochemistry',
      titleUrdu: undefined,
      description:
        'Introduces oxidation states, redox balancing, Faraday’s laws of electrolysis, and electrochemical cell construction. Covers galvanic cells, standard electrode potentials, the standard hydrogen electrode, the Nernst equation, and photovoltaic energy conversion.',
      learningObjectives: [
        'Assign oxidation numbers and balance redox equations in acidic and basic media.',
        'Perform quantitative electrolysis calculations and distinguish electrolytic and galvanic cells.',
        'Calculate cell potentials using standard reduction potentials and the Nernst equation.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2010.pdf'
    },
    {
      number: 11,
      title: 'Hydrocarbons',
      titleUrdu: undefined,
      description:
        'Presents saturated and unsaturated hydrocarbons—alkanes, alkenes, and alkynes—alongside structural and geometric isomerism. Covers nomenclature, preparation methods, characteristic reactions, addition mechanisms, and industrial uses of hydrocarbons.',
      learningObjectives: [
        'Classify hydrocarbons and name alkanes, alkenes, and alkynes systematically.',
        'Describe preparation routes and key chemical reactions of alkanes, alkenes, and alkynes.',
        'Explain isomerism and addition patterns in unsaturated hydrocarbons.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2011.pdf'
    },
    {
      number: 12,
      title: 'Nitrogen and Sulfur',
      titleUrdu: undefined,
      description:
        'Explores the chemistry, allotropy, and industrial compounds of nitrogen and sulfur. Covers ammonia, oxides of nitrogen, nitric acid, sulfuric acid manufacture, and environmental and agricultural roles of nitrogen and sulfur compounds.',
      learningObjectives: [
        'Describe physical and chemical properties of nitrogen, sulfur, and their allotropic forms.',
        'Outline industrial preparation and key reactions of ammonia, nitric acid, and sulfuric acid.',
        'Evaluate environmental and practical applications of nitrogen and sulfur compounds.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2012.pdf'
    },
    {
      number: 13,
      title: 'Halogens',
      titleUrdu: undefined,
      description:
        'Surveys Group 17 halogen elements, physical state and reactivity gradations, hydrogen halides, and oxyacids/halides. Highlights industrial extraction, bleaching and disinfecting actions, and characteristic halide reactions.',
      learningObjectives: [
        'Compare trends in physical properties, oxidizing power, and reactivity across the halogens.',
        'Describe preparation, properties, and uses of hydrogen halides and common halogen compounds.',
        'Identify halide tests and redox behavior among halogen species.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2013.pdf'
    },
    {
      number: 14,
      title: 'Atmosphere',
      titleUrdu: undefined,
      description:
        'Examines atmospheric layers, major gaseous constituents, air pollutants, photochemical and industrial smog, ozone layer chemistry, and greenhouse warming. Connects chemical reactions in the atmosphere to human health and climate mitigation.',
      learningObjectives: [
        'Identify layers of the atmosphere and primary sources and effects of major air pollutants.',
        'Explain ozone formation and stratospheric ozone depletion alongside smog and greenhouse effects.',
        'Evaluate practical approaches to reducing atmospheric emissions and air pollution.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2014.pdf'
    },
    {
      number: 15,
      title: 'Basic Separation Techniques',
      titleUrdu: undefined,
      description:
        'Introduces core laboratory separation and purification methods for mixtures, including filtration, crystallization, distillation, solvent extraction, and chromatography. Explains physical principles guiding technique selection and purity verification.',
      learningObjectives: [
        'Select appropriate separation techniques such as crystallization, distillation, or extraction based on mixture properties.',
        'Explain the underlying principles of solvent extraction and chromatographic separation.',
        'Assess factors affecting crystal purity, yield, and separation efficiency.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2015.pdf'
    },
    {
      number: 16,
      title: 'Lab Safety and Practical Skills',
      titleUrdu: undefined,
      description:
        'Covers chemical hazard awareness, personal protective equipment, safe handling and disposal of reagents, and foundational quantitative and qualitative lab skills. Reinforces precision in measurement, titration, and observation recording.',
      learningObjectives: [
        'Follow laboratory safety rules, hazard symbols, and proper handling and disposal procedures.',
        'Use volumetric and analytical apparatus accurately to minimize experimental error.',
        'Record observations systematically and interpret basic laboratory measurements.'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20Chemistry%20Punjab%20Board%20Book%20Chapter%2016.pdf'
    }
  ],

  studyGuidance: [
    'Practice stoichiometric, equilibrium, pH, enthalpy, and Nernst equation numericals daily, tracking units and significant figures at every step.',
    'Master bonding and structure theories—VSEPR shapes, orbital hybridization, MOT diagrams, and isomerism—by sketching geometries rather than relying on memorized lists.',
    'Build concise reaction and trend sheets for periodic properties, nitrogen/sulfur/halogen compounds, and hydrocarbon reactions to connect equations with underlying mechanisms.',
    'Solve all end-of-chapter MCQs, short conceptual questions, and numerical exercises directly from the Punjab Board textbook before moving to past papers.'
  ],

  sources: [
    {
      label: '11th Class Chemistry Book Punjab Board (Ilmkidunya)',
      url: 'https://www.ilmkidunya.com/11th-class/books/chemistry-punjab-board',
      verifiedOn: '2026-12-02'
    },
    {
      label: 'Class 11 Chemistry Notes Punjab Board (StudyPlusPlus)',
      url: 'https://studyplusplus.com/punjab-board/11/chemistry',
      verifiedOn: '2026-12-02'
    }
  ],

  pdfUrl: 'https://btbb.com.pk/read-book.php?id=459',

  faqs: [
    {
      question: 'How many chapters are in the Punjab Board Class 11 Chemistry textbook?',
      answer:
        'The Punjab Board Class 11 Chemistry textbook contains 16 chapters covering physical, inorganic, organic, atmospheric, and practical laboratory chemistry.'
    },
    {
      question: 'Which boards use this Class 11 Chemistry textbook in Punjab?',
      answer:
        'It is used across all BISE boards in Punjab—including Lahore, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Bahawalpur, Sahiwal, and DG Khan—under the Punjab curriculum and textbook framework (PECTAA / PCTB).'
    },
    {
      question: 'Which chapters in Class 11 Chemistry require the heaviest numerical practice?',
      answer:
        'Stoichiometry, Chemical Energetics, Reaction Kinetics, Chemical Equilibrium, Acid-Base Chemistry, and Electrochemistry are numerically intensive and central to first-year board exams.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: undefined,
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'All 16 chapters, metadata, SEO fields, and validation requirements verified for the Punjab Board Class 11 Chemistry textbook.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Chemistry Textbook Punjab Board (PECTAA)',
    description:
      'Explore the Punjab Board Class 11 Chemistry textbook with all 16 chapters, learning outcomes, study guidance, and FAQs for FSc Part 1 exam prep.',
    primaryKeyword: 'class 11 chemistry textbook punjab board',
    secondaryKeywords: [
      '1st year chemistry punjab board chapters',
      'pectaa class 11 chemistry syllabus',
      'fsc part 1 chemistry book punjab',
      'punjab board 11th chemistry guide'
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
  publishedDate: '2026-12-02',
  updatedDate: '2026-12-02'
};
