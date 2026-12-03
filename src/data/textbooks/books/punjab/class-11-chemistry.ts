import type { TextbookBook } from '../../types';

export const class11Chemistry: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-chemistry',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'chemistry',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Chemistry — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA Class 11 Chemistry cover (e.g., '2025–26' or '2026–27')
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 Chemistry textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) under the updated curriculum. Built for FSc Pre-Medical, FSc Pre-Engineering, and General Science students across all Punjab BISE boards, the book establishes the core principles of physical, inorganic, organic, environmental, and analytical chemistry.\n\n' +
    'Compared with the older 11-chapter PCTB edition, this revised 16-chapter textbook reorganizes foundational topics and introduces dedicated units on periodicity, acid-base chemistry, hydrocarbons, atmospheric chemistry, separation methods, and laboratory safety. Each chapter is structured around explicit Student Learning Outcomes (SLOs) covering knowledge, conceptual understanding, and practical application.\n\n' +
    'Students progress from atomic structure, periodic trends, and chemical bonding into quantitative stoichiometry, states of matter, energetics, kinetics, equilibrium, and electrochemistry, before exploring descriptive inorganic groups, hydrocarbons, environmental chemistry, and laboratory techniques.\n\n' +
    'Because board exams pair conceptual short questions with numerical problem-solving and equation-based reasoning, working systematically through chapter SLOs alongside your current BISE pairing scheme ensures thorough preparation.',

  chapters: [
    {
      number: 1,
      title: 'Periodic Table and Periodic Properties',
      titleUrdu: undefined,
      description:
        'Explains the organization of elements into periods and s, p, d, and f blocks, linking electronic configuration to periodic trends. Covers atomic and ionic radii, ionization energy, electron affinity, electronegativity, and the acid-base behavior of period oxides and hydroxides.',
      learningObjectives: [
        'Deduce electronic configurations and valence shells from an element\'s position in the periodic table',
        'Explain vertical and horizontal trends in atomic radius, ionization energy, electron affinity, and electronegativity',
        'Predict chemical bonding and acid-base reactions of oxides and chlorides with water'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'Atomic Structure',
      titleUrdu: undefined,
      description:
        'Examines subatomic particles, atomic models, quantum numbers, and orbital shapes that govern electron distribution in atoms. Connects atomic spectra and electronic subshells to chemical reactivity and periodic placement.',
      learningObjectives: [
        'Describe fundamental properties of protons, neutrons, and electrons alongside modern atomic models',
        'Apply quantum numbers and Aufbau, Pauli, and Hund rules to write electronic configurations',
        'Explain how atomic emission spectra provide evidence for quantized energy levels'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'Chemical Bonding',
      titleUrdu: undefined,
      description:
        'Covers ionic, covalent, coordinate covalent, and metallic bonding alongside molecular geometry and intermolecular forces. Introduces VSEPR theory, valence bond concepts, hybridization, and bond polarity to explain physical properties of substances.',
      learningObjectives: [
        'Differentiate ionic, covalent, dative, and metallic bonds using electronegativity and electron sharing',
        'Apply VSEPR theory and orbital hybridization to predict molecular shapes and bond angles',
        'Explain how hydrogen bonding and van der Waals forces influence boiling points and solubility'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Stoichiometry',
      titleUrdu: undefined,
      description:
        'Develops quantitative chemical calculations using the mole concept, Avogadro\'s number, molar volume, and balanced chemical equations. Covers empirical and molecular formulas, limiting reactants, and theoretical versus percentage yield.',
      learningObjectives: [
        'Calculate moles, particle counts, mass, and gas volumes in chemical reactions',
        'Determine empirical and molecular formulas from percentage composition and combustion data',
        'Identify limiting reactants and compute percentage yield for multi-step or incomplete reactions'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'States and Phases of Matter',
      titleUrdu: undefined,
      description:
        'Explores kinetic molecular theory across gases, liquids, and solids, including ideal gas laws, non-ideal gas behavior, vapor pressure, and crystal structures. Connects particle interactions to phase transitions and macroscopic properties.',
      learningObjectives: [
        'Apply Boyle\'s, Charles\'s, Avogadro\'s, and ideal gas equations to solve gas-law numericals',
        'Explain deviations of real gases from ideal behavior at high pressure and low temperature',
        'Differentiate crystalline and amorphous solids alongside phase-change phenomena'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'Chemical Energetics',
      titleUrdu: undefined,
      description:
        'Introduces thermochemistry, exothermic and endothermic processes, enthalpy changes, calorimetry, and Hess\'s law. Shows how bond enthalpies and formation enthalpies are used to determine reaction heat.',
      learningObjectives: [
        'Differentiate exothermic and endothermic reactions using enthalpy diagrams and sign conventions',
        'Calculate enthalpy changes of reaction using calorimetry data, Hess\'s law, and bond energies',
        'Define standard enthalpies of formation, combustion, and neutralization'
      ],
      estimatedHours: undefined
    },
    {
      number: 7,
      title: 'Reaction Kinetics',
      titleUrdu: undefined,
      description:
        'Examines rates of chemical reactions, rate laws, order of reaction, activation energy, and collision theory. Explains how concentration, temperature, surface area, and catalysts alter reaction speed.',
      learningObjectives: [
        'Define reaction rate and determine rate equations and reaction orders from experimental data',
        'Explain the effects of temperature and catalysts using collision theory and energy profile diagrams',
        'Differentiate homogeneous and heterogeneous catalysis in laboratory and industrial processes'
      ],
      estimatedHours: undefined
    },
    {
      number: 8,
      title: 'Chemical Equilibrium',
      titleUrdu: undefined,
      description:
        'Covers reversible reactions, dynamic equilibrium, equilibrium constants (Kc and Kp), and Le Chatelier\'s principle. Connects equilibrium shifts to industrial synthesis optimization and solubility equilibria.',
      learningObjectives: [
        'Write equilibrium constant expressions (Kc and Kp) and calculate equilibrium concentrations',
        'Apply Le Chatelier\'s principle to predict shifts caused by concentration, pressure, and temperature changes',
        'Explain industrial applications of equilibrium control such as ammonia and sulfuric acid synthesis'
      ],
      estimatedHours: undefined
    },
    {
      number: 9,
      title: 'Acid-Base Chemistry',
      titleUrdu: undefined,
      description:
        'Compares Arrhenius, Bronsted-Lowry, and Lewis acid-base definitions alongside conjugate pairs, pH calculations, and buffer solutions. Covers strength of acids and bases, salt hydrolysis, and acid-base indicators.',
      learningObjectives: [
        'Classify acids, bases, and conjugate pairs under Bronsted-Lowry and Lewis theories',
        'Calculate pH, pOH, Ka, and Kb values for strong and weak aqueous solutions',
        'Explain how buffer solutions resist pH changes in chemical and biological systems'
      ],
      estimatedHours: undefined
    },
    {
      number: 10,
      title: 'Electrochemistry',
      titleUrdu: undefined,
      description:
        'Explores oxidation-reduction reactions, oxidation numbers, balancing redox equations, galvanic cells, and electrolysis. Introduces standard electrode potentials, the electrochemical series, and practical batteries and corrosion prevention.',
      learningObjectives: [
        'Assign oxidation numbers and balance redox equations in acidic and basic media',
        'Calculate standard cell potentials using the electrochemical series and predict reaction feasibility',
        'Differentiate galvanic and electrolytic cells and explain industrial electrolysis applications'
      ],
      estimatedHours: undefined
    },
    {
      number: 11,
      title: 'Hydrocarbons',
      titleUrdu: undefined,
      description:
        'Introduces organic chemistry through saturated and unsaturated hydrocarbons—alkanes, alkenes, alkynes, and aromatic hydrocarbons. Covers IUPAC nomenclature, isomerism, characteristic reactions, and basic mechanisms.',
      learningObjectives: [
        'Apply IUPAC rules to name and draw structural and geometric isomers of hydrocarbons',
        'Explain free-radical substitution in alkanes and electrophilic addition in alkenes and alkynes',
        'Describe the structure, stability, and characteristic substitution reactions of benzene'
      ],
      estimatedHours: undefined
    },
    {
      number: 12,
      title: 'Nitrogen and Sulfur',
      titleUrdu: undefined,
      description:
        'Examines the chemistry, compounds, and industrial significance of nitrogen and sulfur, including ammonia, nitric acid, nitrogen oxides, sulfur dioxide, and sulfuric acid. Highlights their environmental and agricultural roles.',
      learningObjectives: [
        'Describe preparation, properties, and key reactions of ammonia and nitric acid',
        'Explain the Contact process and oxidizing/dehydrating behavior of sulfuric acid',
        'Analyze environmental impacts of nitrogen and sulfur oxides such as acid rain'
      ],
      estimatedHours: undefined
    },
    {
      number: 13,
      title: 'Halogens',
      titleUrdu: undefined,
      description:
        'Covers Group 17 elements—fluorine, chlorine, bromine, and iodine—focusing on periodic trends in physical state, volatility, oxidizing power, and halide reactions. Includes hydrogen halides and practical uses of halogens.',
      learningObjectives: [
        'Explain trends in color, physical state, bond energy, and oxidizing ability down Group 17',
        'Write equations for displacement reactions and halide ion tests with silver nitrate',
        'Compare thermal stability and acidity of hydrogen halides'
      ],
      estimatedHours: undefined
    },
    {
      number: 14,
      title: 'Atmosphere',
      titleUrdu: undefined,
      description:
        'Studies the composition and layered structure of Earth\'s atmosphere alongside air pollutants, smog, ozone depletion, and greenhouse gases. Connects atmospheric chemical reactions to environmental protection strategies.',
      learningObjectives: [
        'Describe atmospheric layers and the natural chemical balance of atmospheric gases',
        'Explain mechanisms of photochemical smog, acid deposition, and stratospheric ozone depletion',
        'Evaluate chemical strategies for monitoring and reducing air pollution'
      ],
      estimatedHours: undefined
    },
    {
      number: 15,
      title: 'Basic Separation Techniques',
      titleUrdu: undefined,
      description:
        'Introduces analytical purification and separation methods including filtration, crystallization, sublimation, solvent extraction, distillation, and chromatography. Explains how physical property differences enable mixture separation.',
      learningObjectives: [
        'Select appropriate separation techniques based on solubility, volatility, and polarity differences',
        'Explain the principles and steps of crystallization, solvent extraction, and distillation',
        'Calculate Rf values and interpret paper or thin-layer chromatograms'
      ],
      estimatedHours: undefined
    },
    {
      number: 16,
      title: 'Lab Safety and Practical Skills',
      titleUrdu: undefined,
      description:
        'Covers laboratory hazard symbols, chemical handling protocols, personal protective equipment, waste disposal, and accurate measurement techniques. Prepares students for safe execution and error minimization in practical work.',
      learningObjectives: [
        'Identify standard chemical hazard symbols and apply appropriate safety precautions',
        'Demonstrate proper handling of glassware, heating apparatus, and corrosive reagents',
        'Minimize experimental errors and record accurate observations during laboratory procedures'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Master Stoichiometry (Chapter 4), Energetics (Chapter 6), and Equilibrium (Chapter 8) early by practicing step-by-step unit conversions and ICE-table numericals without relying on memorized shortcuts.',
    'Write balanced chemical equations alongside physical state symbols whenever revising Periodic Trends, Nitrogen and Sulfur, Halogens, and Hydrocarbons, as board rubrics award marks specifically for balanced equations.',
    'Keep a dedicated formula and constant sheet for gas laws, enthalpy equations, rate laws, pH/pOH relations, and standard electrode potentials to avoid sign and unit errors in numericals.',
    'Read the Student Learning Outcomes (SLOs) at the start of each PECTAA chapter and verify weightage against your current BISE pairing scheme before final exam revision.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: undefined,

  faqs: [
    {
      question: 'How many chapters are in the new Class 11 Punjab Board Chemistry textbook?',
      answer:
        'The updated PECTAA Class 11 Chemistry textbook contains 16 chapters, expanding on the older 11-chapter PCTB syllabus to include dedicated units on periodicity, acid-base chemistry, hydrocarbons, atmosphere, separation techniques, and lab safety.'
    },
    {
      question: 'Who publishes the Class 11 Chemistry textbook for Punjab Board?',
      answer:
        'It is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) for all BISE boards across Punjab.'
    },
    {
      question: 'Which student groups study the Class 11 Chemistry book in Punjab?',
      answer:
        'It is the core textbook for 1st Year (HSSC Part I) students enrolled in FSc Pre-Medical, FSc Pre-Engineering, and General Science (with Chemistry) across Punjab.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-biology'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'draft',
  verificationNotes:
    'TODO: Confirm exact print edition string on the cover of the PECTAA Class 11 Chemistry textbook, remove the edition TODO, and flip status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 Chemistry Textbook Punjab Board — 16 Chapters',
    description:
      'Explore the Class 11 Punjab Board Chemistry textbook by PECTAA with all 16 chapters, SLO-based objectives, study tips, and FAQs for 1st Year FSc students.',
    primaryKeyword: 'class 11 chemistry textbook punjab board',
    secondaryKeywords: [
      '1st year chemistry book punjab board pectaa',
      'fsc part 1 chemistry 16 chapters punjab',
      'class 11 chemistry new syllabus punjab board',
      'pectaa class 11 chemistry book'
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
