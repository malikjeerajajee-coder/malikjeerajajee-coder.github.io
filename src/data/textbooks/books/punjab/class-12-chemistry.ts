import type { TextbookBook } from '../../types';

export const class12Chemistry: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-12-chemistry',
  boardSlug: 'punjab',
  gradeNumber: 12,
  subjectSlug: 'chemistry',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Chemistry — Class 12',
  edition: '2026–27',
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 12 Chemistry textbook for Punjab Board (Intermediate Part 2 / HSSC Part II) is published by PECTAA (formerly PCTB) for FSc Pre-Medical and Pre-Engineering students across all BISE boards in Punjab. Aligned with the updated curriculum for the 2026–27 session, it organizes inorganic chemistry, organic reaction chemistry, polymers and biochemistry, analytical methods, and applied chemistry into 17 chapters.\n\n' +
    'Early chapters cover Group 2 elements and transition metals before moving into organic chemistry—including basics of organic chemistry, aromatic hydrocarbons, halogenoalkanes, hydroxy compounds, carbonyl compounds and carboxylic acids, organic nitrogen compounds, and organic synthesis.\n\n' +
    'Later chapters examine polymers, biochemistry, chromatography, spectroscopy (including NMR), materials and energy, medicine, agriculture and industry, and water.\n\n' +
    'Combining reaction mechanisms, functional group transformations, analytical interpretation, and end-of-chapter exercises with your current PECTAA syllabus and BISE pairing scheme supports strong performance in board exams as well as MDCAT and ECAT preparation.',

  chapters: [
    {
      number: 1,
      title: 'Group 2 Elements',
      titleUrdu: undefined,
      description:
        'Covers the physical and chemical properties, periodic trends, oxide and hydroxide behavior, thermal stability of carbonates and nitrates, and solubility patterns of alkaline earth metal compounds.',
      learningObjectives: [
        'Explain periodic trends in atomic properties, reactivity, and compound stability across Group 2 elements',
        'Differentiate behavior of beryllium and magnesium compounds from heavier Group 2 elements',
        'Write balanced chemical equations for reactions of Group 2 metals and their salts'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-1.pdf'
    },
    {
      number: 2,
      title: 'Transition Metals',
      titleUrdu: undefined,
      description:
        'Examines d-block transition elements, electronic configurations, variable oxidation states, catalytic activity, complex ion formation, and colored compound chemistry.',
      learningObjectives: [
        'Relate electronic configurations of transition elements to variable oxidation states and magnetism',
        'Explain ligand bonding, coordination geometry, and color in transition metal complexes',
        'Describe catalytic properties and industrial roles of transition metals and their compounds'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-2.pdf'
    },
    {
      number: 3,
      title: 'Basics of Organic Chemistry',
      titleUrdu: undefined,
      description:
        'Introduces carbon bonding, classification and nomenclature of organic compounds, functional groups, structural and stereoisomerism (including chirality, optical activity, and meso compounds), and reaction types.',
      learningObjectives: [
        'Classify organic compounds by functional group and apply IUPAC naming conventions',
        'Differentiate structural isomers, enantiomers, diastereomers, and meso structures',
        'Identify nucleophiles, electrophiles, homolytic/heterolytic cleavage, and fundamental reaction mechanisms'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-3.pdf'
    },
    {
      number: 4,
      title: 'Aromatic Hydrocarbons',
      titleUrdu: undefined,
      description:
        'Covers benzene structure, aromaticity and resonance stability, electrophilic aromatic substitution (nitration, halogenation, sulfonation, Friedel-Crafts reactions), and directing effects of substituents.',
      learningObjectives: [
        'Explain resonance stabilization and why benzene favors substitution over addition',
        'Write mechanisms and products for key electrophilic aromatic substitution reactions',
        'Predict ortho/para versus meta directing effects of substituents on substituted benzenes'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Halogenoalkanes',
      titleUrdu: undefined,
      description:
        'Examines structure, nomenclature, nucleophilic substitution (SN1 and SN2) and elimination (E1 and E2) mechanisms, reactivity trends, and Grignard reagent chemistry in halogenoalkanes.',
      learningObjectives: [
        'Differentiate SN1, SN2, E1, and E2 pathways in terms of kinetics, stereochemistry, and substrate structure',
        'Compare reactivity across primary, secondary, and tertiary halogenoalkanes and leaving groups',
        'Predict products of nucleophilic substitution and elimination reactions accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-5.pdf'
    },
    {
      number: 6,
      title: 'Hydroxy Compounds',
      titleUrdu: undefined,
      description:
        'Covers alcohols and phenols—their structure, hydrogen bonding, acidity comparisons, preparation methods, oxidation, esterification, and aromatic ring reactivity in phenols.',
      learningObjectives: [
        'Compare acidity and reactivity of alcohols, water, and phenols',
        'Differentiate primary, secondary, and tertiary alcohols through oxidation and test reactions',
        'Explain substitution and synthetic routes involving alcohols and phenols'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-6.pdf'
    },
    {
      number: 7,
      title: 'Carbonyl Compounds and Carboxylic Acids',
      titleUrdu: undefined,
      description:
        'Examines aldehydes, ketones, carboxylic acids, and acyl derivatives—covering nucleophilic addition, oxidation/reduction tests, acidity trends, and condensation or ester/amide reactions.',
      learningObjectives: [
        'Differentiate aldehydes and ketones using structure, reactivity, and distinguishing chemical tests',
        'Explain acidity trends in carboxylic acids and substituted derivatives',
        'Predict products and reaction pathways for carbonyl and carboxylic acid transformations'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-7.pdf'
    },
    {
      number: 8,
      title: 'Organic Nitrogen Compounds',
      titleUrdu: undefined,
      description:
        'Covers amines, amides, nitriles, and amino acid/zwitterion features—focusing on basicity trends, nucleophilic behavior, diazotization/nitrous acid tests, and amide bonding.',
      learningObjectives: [
        'Compare basicity across ammonia, aliphatic amines, aromatic amines, and amides',
        'Distinguish primary, secondary, and tertiary amines using standard chemical reactions',
        'Explain key reactions and zwitterionic behavior of organic nitrogen compounds'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-8.pdf'
    },
    {
      number: 9,
      title: 'Organic Synthesis',
      titleUrdu: undefined,
      description:
        'Introduces multi-step synthetic planning, functional group interconversions, retrosynthetic analysis, synthetic equivalents, and target molecule assembly.',
      learningObjectives: [
        'Differentiate forward synthesis from retrosynthetic analysis in planning target molecules',
        'Select appropriate reagents and functional group interconversions for multi-step pathways',
        'Apply synthetic equivalents and reaction logic to construct specified organic compounds'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-9.pdf'
    },
    {
      number: 10,
      title: 'Polymers',
      titleUrdu: undefined,
      description:
        'Covers monomers, addition and condensation polymerization mechanisms, thermoplastic and thermosetting polymers, polymer properties, and environmental considerations.',
      learningObjectives: [
        'Differentiate addition and condensation polymerization and identify repeat units from monomers',
        'Distinguish thermoplastic and thermosetting polymers based on structure and thermal behavior',
        'Relate polymer properties to practical applications and disposal challenges'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-10.pdf'
    },
    {
      number: 11,
      title: 'Biochemistry',
      titleUrdu: undefined,
      description:
        'Examines biomolecules—carbohydrates, lipids, proteins and enzyme structure/inhibition, and nucleic acids (DNA and RNA base pairing and roles in protein synthesis).',
      learningObjectives: [
        'Describe structure and biological roles of carbohydrates, lipids, proteins, and nucleic acids',
        'Explain enzyme specificity, active sites, and competitive versus non-competitive inhibition',
        'Relate nucleotide base pairing and nucleic acid structure to genetic information flow'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-11.pdf'
    },
    {
      number: 12,
      title: 'Chromatography',
      titleUrdu: undefined,
      description:
        'Introduces separation principles of chromatography, stationary and mobile phases, paper and thin-layer chromatography, Rf values, and analytical applications.',
      learningObjectives: [
        'Explain how differential partitioning or adsorption separates mixture components in chromatography',
        'Calculate and interpret retention factor (Rf) values from chromatograms',
        'Identify suitable chromatographic methods for separating chemical mixtures'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-12.pdf'
    },
    {
      number: 13,
      title: 'Spectroscopy-1',
      titleUrdu: undefined,
      description:
        'Covers molecular spectroscopy fundamentals including index of hydrogen deficiency (degree of unsaturation), mass spectrometry isotopic patterns, and infrared (IR) absorption bands.',
      learningObjectives: [
        'Calculate index of hydrogen deficiency from molecular formulas to deduce unsaturation or rings',
        'Interpret characteristic IR absorption peaks to identify functional groups',
        'Recognize key features and isotopic peak patterns in mass spectra'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-13.pdf'
    },
    {
      number: 14,
      title: 'Spectroscopy-2 NMR',
      titleUrdu: undefined,
      description:
        'Explores nuclear magnetic resonance (NMR) spectroscopy—including chemical shift, TMS reference standard, integration, and spin-spin splitting (n+1 rule) for structure elucidation.',
      learningObjectives: [
        'Explain the role of TMS and chemical shift in proton NMR spectra',
        'Apply the n+1 multiplicity rule to predict and interpret splitting patterns',
        'Combine chemical shift, splitting, and integration data to deduce molecular structure'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-14.pdf'
    },
    {
      number: 15,
      title: 'Materials and Energy',
      titleUrdu: undefined,
      description:
        'Examines advanced and structural materials, metallurgy and extraction principles, X-ray crystallography concepts, and energy sources, specific energy, and energy density.',
      learningObjectives: [
        'Explain metallurgical extraction steps and why electrolytic reduction is used for reactive metals',
        'Differentiate energy density and specific energy across fuels and energy systems',
        'Describe how X-ray diffraction and material properties inform engineering applications'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-15.pdf'
    },
    {
      number: 16,
      title: 'Medicine, Agriculture and Industry',
      titleUrdu: undefined,
      description:
        'Covers pharmaceutical concepts (such as therapeutic index and antibiotics), agricultural chemistry and fertilizers, and key industrial chemical processes.',
      learningObjectives: [
        'Explain medicinal concepts such as therapeutic index and antibacterial action',
        'Describe chemical principles behind agricultural inputs and industrial manufacturing processes',
        'Evaluate environmental and safety impacts of industrial and agricultural chemistry'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-16.pdf'
    },
    {
      number: 17,
      title: 'Water',
      titleUrdu: undefined,
      description:
        'Focuses on water chemistry, water hardness and softening methods (including ion exchange), water pollution indicators (BOD and COD), and wastewater treatment.',
      learningObjectives: [
        'Differentiate hard and soft water and explain softening methods including ion exchange',
        'Distinguish Biochemical Oxygen Demand (BOD) and Chemical Oxygen Demand (COD) as pollution metrics',
        'Explain chemical and physical steps involved in water purification and wastewater treatment'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/10/2nd%20Year%20Chemistry%20New%20Syllabus%20Book-pages-17.pdf'
    }
  ],

  studyGuidance: [
    'Organize organic chemistry reactions by functional group and mechanism—grouping reagents, conditions, and distinguishing tests in clean summary sheets rather than relying on isolated memorization.',
    'Practice drawing clear structural formulas, curly-arrow mechanisms, and balanced chemical equations alongside spectral interpretation (IR and NMR).',
    'Solve end-of-chapter exercises and conceptual questions regularly to build speed and accuracy for Punjab board exams and MDCAT/ECAT entry tests.',
    'Cross-check active chapters, omitted items, and pairing scheme weightage against your current PECTAA/BISE syllabus before final exam revision.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: '12th Class Chemistry Book Punjab Board 2026-27 (PECTAA/PCTB)',
      url: 'https://www.ilmkidunya.com/12th-class/books/chemistry-punjab-board',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Chemistry 2nd Year FSC Book Punjab Board (PECTAA NCP 2023)',
      url: 'https://freebooks.pk/college-books/fsc/chemistry-2nd-year-fsc-book-punjab-board/',
      verifiedOn: '2026-11-29'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1yj99ZSjoK_L9dwlsCm6vXyIwd4-1xsA8/view',

  faqs: [
    {
      question: 'How many chapters are in the updated 2026–27 Class 12 Punjab Board Chemistry textbook?',
      answer:
        'The updated 2026–27 PECTAA Class 12 Chemistry textbook consists of 17 chapters covering Group 2 elements, transition metals, organic chemistry and synthesis, polymers, biochemistry, chromatography, spectroscopy (including NMR), materials and energy, medicine/agriculture/industry, and water.'
    },
    {
      question: 'Which students study Class 12 Chemistry under Punjab Board?',
      answer:
        'Class 12 Chemistry is studied by Intermediate Part 2 (2nd Year) FSc Pre-Medical and Pre-Engineering students across all BISE boards in Punjab.'
    },
    {
      question: 'Who publishes the updated Class 12 Chemistry textbook for Punjab Board?',
      answer:
        'The updated Class 12 Chemistry textbook for Punjab Board is published under PECTAA (formerly PCTB).'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-12-biology', 'class-12-physics', 'class-11-chemistry'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'Verified 17-chapter structure of updated 2026–27 PECTAA Class 12 Chemistry textbook against syllabus listings; direct official PDF URL left unassumed where not confirmed in search results.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 12 Chemistry Textbook Punjab Board — 17 Chapters',
    description:
      'Complete guide to the updated 2026–27 Class 12 Punjab Board Chemistry textbook by PECTAA, covering all 17 chapters, study tips, and FAQs.',
    primaryKeyword: 'class 12 chemistry textbook punjab board',
    secondaryKeywords: [
      '2nd year chemistry book punjab board pectaa',
      'fsc part 2 chemistry 17 chapters punjab',
      '12th class chemistry syllabus 2026 2027 punjab',
      'pectaa class 12 chemistry book'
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
