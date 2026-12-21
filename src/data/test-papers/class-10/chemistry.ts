import { named, testsFrom, type TPSubject } from '../types';

export const chemistry: TPSubject = {
  slug: 'chemistry',
  name: 'Chemistry',
  group: 'Science',
  intro:
    '10th Class Chemistry runs from chapter 14 to chapter 26. The PECTAA test series gives a 30-mark test for each of the 13 chapters, six two-chapter tests, a first-half and a second-half paper, a full-book paper and two term assessments of 60 marks, which is the total of the board paper.',
  totalTests: 24,
  chapterTestCount: 19,
  paperCount: 5,
  pages: 65,
  completePages: 67,
  completeSize: '0.8 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Chemistry: one test for each chapter (chapters 14 to 26), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 14: States of Matter and Phase Changes', 30, '8 MCQs, 7 short, 2 long', 2],
        [2, 'Chapter 15: Stoichiometry', 30, '8 MCQs, 7 short, 2 long', 2],
        [3, 'Chapter 16: Electrochemistry', 30, '8 MCQs, 7 short, 2 long', 2],
        [4, 'Chapter 17: Reaction Kinetics', 30, '8 MCQs, 7 short, 2 long', 3],
        [5, 'Chapter 18: Salts', 30, '8 MCQs, 7 short, 2 long', 2],
        [6, 'Chapter 19: Nitrogen and Sulphur', 30, '8 MCQs, 7 short, 2 long', 2],
        [7, 'Chapter 20: Water', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapter 21: Organic Chemistry', 30, '8 MCQs, 7 short, 2 long', 2],
        [9, 'Chapter 22: Hydrocarbons', 30, '8 MCQs, 7 short, 2 long', 2],
        [10, 'Chapter 23: Monohydroxy Alkanes and Alcohols', 30, '8 MCQs, 7 short, 2 long', 2],
        [11, 'Chapter 24: Carboxylic Acid', 30, '8 MCQs, 7 short, 2 long', 2],
        [12, 'Chapter 25: Biochemistry', 30, '8 MCQs, 7 short, 2 long', 2],
        [13, 'Chapter 26: Polymers', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '6 Chemistry tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [14, 'Chapters 14 and 15', 30, '8 MCQs, 7 short, 2 long', 2],
        [15, 'Chapters 16 and 17', 30, '8 MCQs, 7 short, 2 long', 3],
        [16, 'Chapters 18 and 19', 30, '8 MCQs, 7 short, 2 long', 2],
        [17, 'Chapters 20 and 21', 30, '8 MCQs, 7 short, 2 long', 2],
        [18, 'Chapters 22 and 23', 30, '8 MCQs, 7 short, 2 long', 2],
        [19, 'Chapters 24, 25 and 26', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Chemistry papers on one half of the syllabus (Chapters 14 to 19; Chapters 20 to 26), 60 marks.',
      tests: [
        named('H', 'First Half-Book Paper: Chapters 14 to 19', 60, '12 MCQs, 15 short, 2 long', 5, 'half-1.pdf'),
        named('H', 'Second Half-Book Paper: Chapters 20 to 26', 60, '12 MCQs, 15 short, 2 long', 5, 'half-2.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Chemistry syllabus in 1 paper of 60 marks: keep this for the last weeks.',
      tests: [
        named('F', 'Full-Book Paper: Chapters 14 to 26', 60, '12 MCQs, 15 short, 2 long', 5, 'full-1.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Chemistry term papers as schools take them during the session: Chapters 14 to 19; Chapters 20 to 26.',
      tests: [
        named('T', 'First-Term Assessment: Chapters 14 to 19', 60, '12 MCQs, 15 short, 2 long', 5, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 20 to 26', 60, '12 MCQs, 15 short, 2 long', 5, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 14: States of Matter and Phase Changes', text: "States of matter, evaporation and boiling, sublimation, condensation and Boyle's law with a numerical." },
    { title: 'Chapter 15: Stoichiometry', text: 'The mole, molar mass and volume at RTP, molar concentration, percentage composition and empirical and molecular formulas.' },
    { title: 'Chapter 16: Electrochemistry', text: 'Oxidation numbers, galvanic cells and the salt bridge, and hydrogen fuel cells.' },
    { title: 'Chapter 17: Reaction Kinetics', text: 'Rate of reaction from data, successful collisions and activation energy.' },
    { title: 'Chapter 18: Salts', text: 'Making salts from acids and bases, balanced equations of neutralisation and the uses of salts.' },
    { title: 'Chapter 19: Nitrogen and Sulphur', text: 'The Haber process for ammonia, acidic, basic, amphoteric and neutral oxides.' },
    { title: 'Chapter 20: Water', text: 'Distillation of water, dissolved oxygen, water pollutants and their sources.' },
    { title: 'Chapter 21: Organic Chemistry', text: 'Catenation, open-chain compounds, condensed structural formulas and common names of organic compounds.' },
    { title: 'Chapter 22: Hydrocarbons', text: 'Saturated and unsaturated hydrocarbons, alkenes and alkynes, hydrohalogenation and the combustion of acetylene.' },
    { title: 'Chapter 23: Monohydroxy Alkanes and Alcohols', text: 'Preparation of ethanol by fermentation and by hydration of ethene, and the properties of alcohols.' },
    { title: 'Chapter 24: Carboxylic Acid', text: 'Methanoic and ethanoic acid, their formulas and systematic names, and their reactions with bases and carbonates.' },
    { title: 'Chapter 25: Biochemistry', text: 'Carbohydrates, proteins, lipids and nucleic acids and what each does in the body.' },
    { title: 'Chapter 26: Polymers', text: 'Monomers and polymers, repeating units, addition and condensation polymerisation and polyethene.' }
  ],
  comparison: {
    text: 'A chapter test is 30 marks (8 MCQs, 7 short, 2 long) and takes one sitting after school. The half-book, full-book and term papers are 60 marks (12 MCQs, 15 short, 2 long). This is the total of the 10th Class Chemistry board paper 2027, which has 12 MCQs and takes 2 hours, so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '12 MCQs: 1 from each chapter (14 to 26) except chapter 25', marks: '1 × 12 = 12' },
      { q: 'Q-2', what: 'Short questions, attempt 5 of 8: chapter 14 (2), 15 (1), 16 (1), 17 (2), 18 (2)', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Short questions, attempt 5 of 8: 2 each from chapters 19, 20, 21 and 22', marks: '2 × 5 = 10' },
      { q: 'Q-4', what: 'Short questions, attempt 5 of 8: 2 each from chapters 23, 24, 25 and 26', marks: '2 × 5 = 10' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (part a 5 + part b 4 marks): Q-5 chapters 14 and 15, Q-6 chapters 20 and 22, Q-7 chapters 23 and 25', marks: '9 × 2 = 18' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01, Test 02, Test 03 and Test 04.',
    'Week 2. Learn the topics and take Test 05, Test 06, Test 07 and Test 08.',
    'Week 3. Learn the topics and take Test 09, Test 10, Test 11 and Test 12.',
    'Week 4. Learn the topics and take Test 13.',
    'Week 5. Revise in pairs: take Test 14, Test 15, Test 16, Test 17, Test 18 and Test 19, one every day or two.',
    'Week 6. Take First Half-Book Paper and Second Half-Book Paper in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 7. In the last weeks, take Full-Book Paper, First-Term Assessment and Second-Term Assessment as full exams, then the official model paper.'
  ],
  check: 'Give yourself about 40 minutes for a chapter test and 2 hours for a 60-mark paper, with the book closed. Check balanced equations, formulas and units from the textbook. A numerical needs the formula, the working and the unit in the answer. Keep every question you got wrong in one notebook with the correct answer, read it before the next paper, and take the same test again a week later.'
};
