import { named, testsFrom, type TPSubject } from '../types';

export const chemistry: TPSubject = {
  slug: 'chemistry',
  name: 'Chemistry',
  group: 'Science',
  intro:
    '9th Class Chemistry has eleven chapters in the Smart Syllabus 2027. The PECTAA test papers give a 30-mark test for every chapter, six revision tests on two chapters (the last on chapter 11), a first-half and a second-half paper, a full-book paper and two term assessments of 60 marks, the total of the board paper.',
  totalTests: 22,
  chapterTestCount: 17,
  paperCount: 5,
  pages: 49,
  completePages: 51,
  completeSize: '1.0 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Chemistry: one test for each chapter (chapters 1 to 11), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: States of Matter and Phase Change', 30, '8 MCQs, 7 short, 2 long', 2],
        [2, 'Chapter 2: Atomic Structure', 30, '8 MCQs, 7 short, 2 long', 2],
        [3, 'Chapter 3: Chemical Bonding', 30, '8 MCQs, 7 short, 2 long', 2],
        [4, 'Chapter 4: Stoichiometry', 30, '8 MCQs, 7 short, 2 long', 2],
        [5, 'Chapter 5: Energetics', 30, '8 MCQs, 7 short, 2 long', 2],
        [6, 'Chapter 6: Equilibria', 30, '8 MCQs, 7 short, 2 long', 2],
        [7, 'Chapter 7: Acid Base Chemistry', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapter 8: Periodic Table and Periodicity', 30, '8 MCQs, 7 short, 2 long', 2],
        [9, 'Chapter 9: Group Properties and Elements', 30, '8 MCQs, 7 short, 2 long', 2],
        [10, 'Chapter 10: Environmental Chemistry', 30, '8 MCQs, 7 short, 2 long', 2],
        [11, 'Chapter 11: Hydrocarbons', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '6 Chemistry tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [14, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 2],
        [15, 'Chapters 3 and 4', 30, '8 MCQs, 7 short, 2 long', 2],
        [16, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 2],
        [17, 'Chapters 7 and 8', 30, '8 MCQs, 7 short, 2 long', 2],
        [18, 'Chapters 9 and 10', 30, '8 MCQs, 7 short, 2 long', 2],
        [19, 'Chapter 11: Hydrocarbons', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Chemistry papers on one half of the syllabus (First half: Chapters 1 to 6; Second half: Chapters 7 to 11), 60 marks.',
      tests: [
        named('20', 'First half: Chapters 1 to 6', 60, '12 MCQs, 15 short, 2 long', 3, 'test-20.pdf'),
        named('21', 'Second half: Chapters 7 to 11', 60, '12 MCQs, 15 short, 2 long', 3, 'test-21.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Chemistry syllabus in 1 paper of 60 marks: keep these for the last weeks.',
      tests: [
        named('22', 'Full book: Chapters 1 to 11', 60, '12 MCQs, 15 short, 2 long', 3, 'test-22.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Chemistry term papers as schools take them during the session: Chapters 1 to 6; Chapters 1 to 9.',
      tests: [
        named('T', 'First-Term Assessment Chapters 1 to 6', 60, undefined, 3, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 1 to 9', 60, undefined, 3, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: States of Matter and Phase Change', text: 'The branches of chemistry, elements, compounds and mixtures, homogeneous and heterogeneous mixtures, solutions, colloids and suspensions, and saturated solutions.' },
    { title: 'Chapter 2: Atomic Structure', text: 'Protons, neutrons and electrons, atomic and mass number, isotopes and relative atomic mass, Rutherford\'s model and how atoms form ions.' },
    { title: 'Chapter 3: Chemical Bonding', text: 'Why atoms form bonds, ionic, covalent, coordinate covalent and metallic bonds, the duplet and octet rules, polar and non-polar bonds and hydrogen bonding in water.' },
    { title: 'Chapter 4: Stoichiometry', text: 'Chemical formulas, empirical and molecular formulas, the mole and Avogadro\'s number, and balancing chemical equations.' },
    { title: 'Chapter 5: Energetics', text: 'System and surroundings, exothermic and endothermic reactions, enthalpy change, activation energy and reaction energy profiles.' },
    { title: 'Chapter 6: Equilibria', text: 'Reversible and irreversible reactions, dynamic equilibrium in a closed container, and colour changes such as hydrated copper sulphate and N2O4.' },
    { title: 'Chapter 7: Acid Base Chemistry', text: 'Arrhenius and Bronsted-Lowry acids and bases, strong and weak acids, neutralisation and the equation of HCl with NaOH.' },
    { title: 'Chapter 8: Periodic Table and Periodicity', text: 'Groups and periods of the periodic table, the s, p, d and f blocks, and how atomic radius and ionisation energy change across a period and down a group.' },
    { title: 'Chapter 9: Group Properties and Elements', text: 'Alkali metals, halogens, noble gases and transition metals: their reactivity, physical states and typical compounds.' },
    { title: 'Chapter 10: Environmental Chemistry', text: 'The composition of air, air pollutants such as carbon monoxide, sulfur dioxide and nitrogen oxides, smog, ozone and acid rain.' },
    { title: 'Chapter 11: Hydrocarbons', text: 'Hydrocarbons: alkanes, alkenes and alkynes, alkyl groups, IUPAC names, structural formulas, cracking and the uses of hydrocarbons.' }
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks (8 MCQs, 7 short, 2 long): a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 60 marks (12 MCQs, 15 short, 2 long). This is the total of the 9th Class Chemistry board paper 2027, which has 12 MCQs and takes 2 hours (objective 15 minutes, subjective 1 hour 45 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '12 MCQs: 1 each from chapters 1 to 10, 2 from chapter 11', marks: '1 × 12 = 12' },
      { q: 'Q-2', what: 'Short questions, attempt 5 of 8: chapter 1 (1), chapter 2 (2), chapter 3 (2), chapter 4 (3)', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Short questions, attempt 5 of 8: chapter 5 (3), chapter 6 (2), chapter 7 (1), chapter 8 (2)', marks: '2 × 5 = 10' },
      { q: 'Q-4', what: 'Short questions, attempt 5 of 8: chapter 9 (3), chapter 10 (2), chapter 11 (3)', marks: '2 × 5 = 10' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (part a 5 + part b 4 marks): Q-5 chapters 1 and 2, Q-6 chapters 3 and 7, Q-7 chapters 8 and 10', marks: '9 × 2 = 18' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these chapters, attempt Test 01, Test 02 and Test 03 with the book closed.',
    'Step 2. When your class finishes these chapters, attempt Test 04, Test 05 and Test 06 with the book closed.',
    'Step 3. When your class finishes these chapters, attempt Test 07, Test 08 and Test 09 with the book closed.',
    'Step 4. When your class finishes these chapters, attempt Test 10 and Test 11 with the book closed.',
    'Step 5. Mix the chapters: attempt Test 14, Test 15, Test 16, Test 17, Test 18 and Test 19, leaving a day between them.',
    'Step 6. Sit Test 20 (first half) and Test 21 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 7. Close to the exam, sit Test 22, First-Term Assessment and Second-Term Assessment in full, then the official 9th Class model paper.'
  ],
  check: 'Take a chapter test in about 40 minutes and a 60-mark paper in 2 hours. When you check it, look at balanced equations (count the atoms on both sides), units in every calculation, and the exact names and formulas of compounds. A correct idea with a wrong formula loses marks. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn the symbols, valencies and formulas of common compounds first; the formula chapter and the equations in every other chapter depend on them.',
    'Draw electron dot diagrams for ionic and covalent bonds; long questions ask for them.',
    'Make a small table of the trends of the periodic table (atomic radius, ionisation energy, reactivity).'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the chapter tests. Keep Test 20, Test 21 and Test 22 for the last weeks and sit each one in the full paper time.' }
  ]
};
