import { named, testsFrom, type TPSubject } from '../types';

export const biology: TPSubject = {
  slug: 'biology',
  name: 'Biology',
  group: 'Science',
  intro:
    '10th Class Biology has ten chapters on the human body, inheritance, biotechnology, disease and evolution. The PECTAA test series gives a 30-mark test for every chapter, five two-chapter tests, two half-book papers, two full-book papers and two term assessments of 60 marks.',
  totalTests: 21,
  chapterTestCount: 15,
  paperCount: 6,
  pages: 60,
  completePages: 62,
  completeSize: '0.7 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Biology: one test for each chapter (chapters 1 to 10), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: Human Digestive System', 30, '8 MCQs, 7 short, 2 long', 2],
        [2, 'Chapter 2: Human Respiratory System', 30, '8 MCQs, 7 short, 2 long', 2],
        [3, 'Chapter 3: Human Blood Circulatory System', 30, '8 MCQs, 7 short, 2 long', 2],
        [4, 'Chapter 4: Human Urinary System', 30, '8 MCQs, 7 short, 2 long', 2],
        [5, 'Chapter 5: Coordination', 30, '8 MCQs, 7 short, 2 long', 2],
        [6, 'Chapter 6: Reproductive System', 30, '8 MCQs, 7 short, 2 long', 2],
        [7, 'Chapter 7: Inheritance', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapter 8: Biotechnology', 30, '8 MCQs, 7 short, 2 long', 2],
        [9, 'Chapter 9: Diseases and Immunity', 30, '8 MCQs, 7 short, 2 long', 2],
        [10, 'Chapter 10: Evolution', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '5 Biology tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [11, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 2],
        [12, 'Chapters 3 and 4', 30, '8 MCQs, 7 short, 2 long', 2],
        [13, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 2],
        [14, 'Chapters 7 and 8', 30, '8 MCQs, 7 short, 2 long', 2],
        [15, 'Chapters 9 and 10', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Biology papers on one half of the syllabus (Chapters 1 to 5; Chapters 6 to 10), 60 marks.',
      tests: [
        named('H', 'First Half-Book Paper: Chapters 1 to 5', 60, '12 MCQs, 15 short, 2 long', 5, 'half-1.pdf'),
        named('H', 'Second Half-Book Paper: Chapters 6 to 10', 60, '12 MCQs, 15 short, 2 long', 5, 'half-2.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Biology syllabus in 2 papers of 60 marks: keep these for the last weeks.',
      tests: [
        named('F', 'Full-Book Paper 1: Chapters 1 to 10', 60, '12 MCQs, 15 short, 2 long', 5, 'full-1.pdf'),
        named('F', 'Full-Book Paper 2: Chapters 1 to 10', 60, '12 MCQs, 15 short, 2 long', 5, 'full-2.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Biology term papers as schools take them during the session: Chapters 1 to 5; Chapters 6 to 10.',
      tests: [
        named('T', 'First-Term Assessment: Chapters 1 to 5', 60, '12 MCQs, 15 short, 2 long', 5, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 6 to 10', 60, '12 MCQs, 15 short, 2 long', 5, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Human Digestive System', text: 'Organs of the digestive system, accessory organs, bile and pancreatic juice, villi, peristalsis and the role of teeth and saliva.' },
    { title: 'Chapter 2: Human Respiratory System', text: 'Lobes of the lungs, the epiglottis, breathing in and out, the diaphragm and gas exchange in the alveoli.' },
    { title: 'Chapter 3: Human Blood Circulatory System', text: 'Red cells and platelets, heart valves, vena cavae, capillaries and one-way blood flow.' },
    { title: 'Chapter 4: Human Urinary System', text: "The nephron, glomerulus and Bowman's capsule, the three steps of kidney function, ureter and urethra." },
    { title: 'Chapter 5: Coordination', text: 'Neurons and dendrites, central and peripheral nervous system, cerebrum and cerebellum, and reflex actions.' },
    { title: 'Chapter 6: Reproductive System', text: 'Gametes, fertilisation, the placenta and sexually transmitted diseases.' },
    { title: 'Chapter 7: Inheritance', text: 'Heredity, genotype and phenotype, homozygous and heterozygous, and monohybrid and dihybrid crosses.' },
    { title: 'Chapter 8: Biotechnology', text: 'Fermentation in bread and yoghurt, bioremediation and the microbes used in food and manure.' },
    { title: 'Chapter 9: Diseases and Immunity', text: 'Infectious and non-infectious diseases, active and passive immunity, pyrogens and allergies.' },
    { title: 'Chapter 10: Evolution', text: 'Fossils, mutation and variation, gene flow, vestigial structures and natural and selective breeding.' }
  ],
  comparison: {
    text: 'A chapter test is 30 marks (8 MCQs, 7 short, 2 long). It is short enough to take in one sitting after school, and it uses the same kinds of questions as the board paper, only fewer of them. The half-book and full-book papers are 60 marks (12 MCQs, 15 short, 2 long). This is the total of the 10th Class Biology board paper 2027, which has 12 MCQs and takes 2 hours, so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '12 MCQs: 1 each from chapters 1, 2, 3, 5, 6, 7, 8 and 9; 2 each from chapters 4 and 10', marks: '1 × 12 = 12' },
      { q: 'Q-2', what: 'Short questions, attempt 5 of 8: chapter 1 (2), chapter 2 (4), chapter 5 (2)', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Short questions, attempt 5 of 8: chapter 3 (2), chapter 4 (3), chapter 6 (1), chapter 7 (2)', marks: '2 × 5 = 10' },
      { q: 'Q-4', what: 'Short questions, attempt 5 of 8: chapter 8 (2), chapter 9 (2), chapter 10 (4)', marks: '2 × 5 = 10' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (part a 5 + part b 4 marks): Q-5 chapters 1 and 3, Q-6 chapters 6 and 5, Q-7 chapters 9 and 8', marks: '9 × 2 = 18' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01, Test 02 and Test 03.',
    'Week 2. Learn the topics and take Test 04, Test 05 and Test 06.',
    'Week 3. Learn the topics and take Test 07, Test 08 and Test 09.',
    'Week 4. Learn the topics and take Test 10.',
    'Week 5. Revise in pairs: take Test 11, Test 12, Test 13, Test 14 and Test 15, one every day or two.',
    'Week 6. Take First Half-Book Paper and Second Half-Book Paper in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 7. In the last weeks, take Full-Book Paper 1, Full-Book Paper 2, First-Term Assessment and Second-Term Assessment as full exams, then the official model paper.'
  ],
  check: 'Give yourself about 40 minutes for a chapter test and 2 hours for a 60-mark paper, with the book closed. Check every diagram and label, and write definitions with the exact term. For a long answer, give the labelled diagram where the question asks for it. Keep every question you got wrong in one notebook with the correct answer, read it before the next paper, and take the same test again a week later.'
};
