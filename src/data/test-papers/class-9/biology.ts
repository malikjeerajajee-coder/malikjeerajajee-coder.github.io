import { named, testsFrom, type TPSubject } from '../types';

export const biology: TPSubject = {
  slug: 'biology',
  name: 'Biology',
  group: 'Science',
  intro:
    '9th Class Biology has ten chapters, from the science of biology to reproduction in plants. PECTAA gives a 30-mark test for each chapter and five two-chapter tests, then three ALP tests (a full-book test and two half-book tests), two more half-book papers, a full-book test, a full-book paper and two term assessments, all of 60 marks.',
  totalTests: 24,
  chapterTestCount: 15,
  paperCount: 9,
  pages: 57,
  completePages: 59,
  completeSize: '1.2 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Biology: one test for each chapter (chapters 1 to 10), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: The Science of Biology', 30, '8 MCQs, 7 short, 2 long', 2],
        [2, 'Chapter 2: Biodiversity', 30, '8 MCQs, 7 short, 2 long', 2],
        [3, 'Chapter 3: The Cell', 30, '8 MCQs, 7 short, 2 long', 2],
        [4, 'Chapter 4: Cell Cycle', 30, '8 MCQs, 7 short, 2 long', 2],
        [5, 'Chapter 5: Tissues, Organs and Organ System', 30, '8 MCQs, 7 short, 2 long', 2],
        [6, 'Chapter 6: Biomolecules', 30, '8 MCQs, 7 short, 2 long', 2],
        [7, 'Chapter 7: Enzymes', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapter 8: Bioenergetics', 30, '8 MCQs, 7 short, 2 long', 2],
        [9, 'Chapter 9: Plant Physiology', 30, '8 MCQs, 7 short, 2 long', 2],
        [10, 'Chapter 10: Reproduction in Plants', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '5 Biology tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [12, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 2],
        [13, 'Chapters 3 and 4', 30, '8 MCQs, 7 short, 2 long', 2],
        [14, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 2],
        [15, 'Chapters 7 and 8', 30, '8 MCQs, 7 short, 2 long', 2],
        [16, 'Chapters 9 and 10', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Biology papers on one half of the syllabus (Chapters 1 to 5; Chapters 6 to 10; First half: Chapters 1 to 6; Second half: Chapters 7 to 10), 60 marks.',
      tests: [
        named('H', 'ALP First Half-Book Test Chapters 1 to 5', 60, '12 MCQs, 15 short, 2 long', 3, 'half-1.pdf'),
        named('H', 'ALP Second Half-Book Test Chapters 6 to 10', 60, '12 MCQs, 15 short, 2 long', 3, 'half-2.pdf'),
        named('17', 'First half: Chapters 1 to 6', 60, '12 MCQs, 15 short, 2 long', 3, 'test-17.pdf'),
        named('18', 'Second half: Chapters 7 to 10', 60, '12 MCQs, 15 short, 2 long', 3, 'test-18.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Biology syllabus in 3 papers of 60 marks: keep these for the last weeks.',
      tests: [
        named('F', 'ALP Full-Book Test Full book: Chapters 1 to 10', 60, '12 MCQs, 15 short, 2 long', 3, 'full-1.pdf'),
        named('19', 'Full book: Chapters 1 to 10', 60, '12 MCQs, 15 short, 2 long', 3, 'test-19.pdf'),
        named('F', 'Full-Book Paper: Full book: Chapters 1 to 10', 60, undefined, 3, 'full-paper.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Biology term papers as schools take them during the session: Chapters 1 to 5; Chapters 1 to 8.',
      tests: [
        named('T', 'First-Term Assessment Chapters 1 to 5', 60, undefined, 3, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 1 to 8', 60, undefined, 3, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: The Science of Biology', text: 'The branches of biology (physiology, anatomy, botany, zoology, palaeontology) and the steps of the biological method: observation, hypothesis, deduction, experiment and reporting.' },
    { title: 'Chapter 2: Biodiversity', text: 'Biodiversity, the taxonomic ranks from domain to species, the three domains and the kingdoms, and the rules of binomial nomenclature.' },
    { title: 'Chapter 3: The Cell', text: 'The cell as the unit of life, the nucleus, mitochondria, chloroplasts, lysosomes, the Golgi apparatus, the endoplasmic reticulum, vacuoles and stem cells.' },
    { title: 'Chapter 4: Cell Cycle', text: 'The cell cycle and interphase, the stages of mitosis, meiosis, crossing over and the importance of mitosis in growth and repair.' },
    { title: 'Chapter 5: Tissues, Organs and Organ System', text: 'Tissues, organs and organ systems in plants and animals, leaf tissues, xylem and phloem, and the stomach as an example of an organ.' },
    { title: 'Chapter 6: Biomolecules', text: 'Carbohydrates, proteins, lipids and nucleic acids, amino acids, triglycerides, nucleotides and the pairing of bases in DNA and RNA.' },
    { title: 'Chapter 7: Enzymes', text: 'Enzymes: their nature, optimum temperature and pH, the lock-and-key and induced-fit models, cofactors and competitive and non-competitive inhibition.' },
    { title: 'Chapter 8: Bioenergetics', text: 'Photosynthesis (light and dark reactions), ATP, aerobic respiration, glycolysis, the electron transport chain and fermentation.' },
    { title: 'Chapter 9: Plant Physiology', text: 'Water and mineral uptake by roots, transpiration and its types, stomata and guard cells, translocation in phloem and excretion in plants.' },
    { title: 'Chapter 10: Reproduction in Plants', text: 'Asexual and sexual reproduction in plants, vegetative propagation, grafting, the parts of a flower, pollen, the embryo sac and alternation of generations.' }
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks (8 MCQs, 7 short, 2 long): a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 60 marks (12 MCQs, 15 short, 2 long). This is the total of the 9th Class Biology board paper 2027, which has 12 MCQs and takes 2 hours (objective 15 minutes, subjective 1 hour 45 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '12 MCQs: 1 each from chapters 1 to 8, 2 each from chapters 9 and 10', marks: '1 × 12 = 12' },
      { q: 'Q-2', what: 'Short questions, attempt 5: chapter 1 (4), chapter 2 (2), chapter 3 (2)', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Short questions, attempt 5: chapters 4, 5, 6 and 10 (2 each)', marks: '2 × 5 = 10' },
      { q: 'Q-4', what: 'Short questions, attempt 5: chapter 7 (2), chapter 8 (3), chapter 9 (3)', marks: '2 × 5 = 10' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (part a 5 + part b 4 marks): Q-5 chapters 2 and 3, Q-6 chapters 6 and 7, Q-7 chapters 9 and 10', marks: '9 × 2 = 18' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these chapters, attempt Test 01, Test 02 and Test 03 with the book closed.',
    'Step 2. When your class finishes these chapters, attempt Test 04, Test 05 and Test 06 with the book closed.',
    'Step 3. When your class finishes these chapters, attempt Test 07, Test 08 and Test 09 with the book closed.',
    'Step 4. When your class finishes these chapters, attempt Test 10 with the book closed.',
    'Step 5. Mix the chapters: attempt Test 12, Test 13, Test 14, Test 15 and Test 16, leaving a day between them.',
    'Step 6. Sit ALP First Half-Book Test, ALP Second Half-Book Test, Test 17 (first half) and Test 18 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 7. Close to the exam, sit ALP Full-Book Test, Test 19, Full-Book Paper, First-Term Assessment and Second-Term Assessment in full, then the official 9th Class model paper.'
  ],
  check: 'Allow about 40 minutes for a chapter test and 2 hours for a 60-mark paper. While checking from the textbook, give marks only for the correct biological term, count the points in each \'differentiate\' answer, and check that every diagram (cell, mitosis, leaf section, flower) has its labels. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn the spellings of biological terms (mitochondria, glycolysis, palaeontology); a wrong spelling can lose the mark.',
    'Answer \'differentiate\' questions in two columns, one point against the other.',
    'Draw the diagrams of the cell, the stages of mitosis and the parts of a flower until you can label them from memory.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the chapter tests. Keep ALP First Half-Book Test, ALP Second Half-Book Test, Test 17, Test 18, ALP Full-Book Test, Test 19 and Full-Book Paper for the last weeks and sit each one in the full paper time.' }
  ]
};
