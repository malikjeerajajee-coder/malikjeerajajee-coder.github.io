import { named, testsFrom, type TPSubject } from '../types';

export const physics: TPSubject = {
  slug: 'physics',
  name: 'Physics',
  group: 'Science',
  intro:
    '9th Class Physics in the Smart Syllabus 2027 has nine chapters, from physical quantities and measurement to the nature of science. The PECTAA test papers give a 30-mark test for each chapter, four tests that join two or three chapters, a first-half and a second-half paper, a full-book test and a full-book paper, and two term assessments. The half-book, full-book and term papers are 60 marks, the total of the board paper.',
  totalTests: 19,
  chapterTestCount: 13,
  paperCount: 6,
  pages: 44,
  completePages: 46,
  completeSize: '0.9 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Physics: one test for each chapter (chapters 1 to 9), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: Physical Quantities and Measurements', 30, '8 MCQs, 7 short, 2 long', 2],
        [2, 'Chapter 2: Kinematics', 30, '8 MCQs, 7 short, 2 long', 2],
        [3, 'Chapter 3: Dynamics', 30, '8 MCQs, 7 short, 2 long', 2],
        [4, 'Chapter 4: Turning Effects of Force', 30, '8 MCQs, 7 short, 2 long', 2],
        [5, 'Chapter 5: Work, Energy and Power', 30, '8 MCQs, 7 short, 2 long', 2],
        [6, 'Chapter 6: Mechanical Properties of Matter', 30, '8 MCQs, 7 short, 2 long', 2],
        [7, 'Chapter 7: Thermal Properties of Matter', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapter 8: Magnetism', 30, '8 MCQs, 7 short, 2 long', 2],
        [9, 'Chapter 9: Nature of Science', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '4 Physics tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [10, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 2],
        [11, 'Chapters 3 and 4', 30, '8 MCQs, 7 short, 2 long', 2],
        [12, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 2],
        [13, 'Chapters 7, 8 and 9', 30, '8 MCQs, 7 short, 2 long', 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Physics papers on one half of the syllabus (First half: Chapters 1 to 5; Second half: Chapters 5 to 9), 60 marks.',
      tests: [
        named('14', 'First half: Chapters 1 to 5', 60, '12 MCQs, 15 short, 2 long', 3, 'test-14.pdf'),
        named('15', 'Second half: Chapters 5 to 9', 60, '12 MCQs, 15 short, 2 long', 3, 'test-15.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Physics syllabus in 2 papers of 60 marks: keep these for the last weeks.',
      tests: [
        named('16', 'Full book: Chapters 1 to 9', 60, '12 MCQs, 15 short, 2 long', 3, 'test-16.pdf'),
        named('F', 'Full-Book Paper: Full book: Chapters 1 to 9', 60, undefined, 3, 'full-paper.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Physics term papers as schools take them during the session: Chapters 1 to 5; Chapters 1 to 7.',
      tests: [
        named('T', 'First-Term Assessment (SBA Test 1): Chapters 1 to 5', 60, undefined, 3, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 1 to 7', 60, undefined, 3, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Physical Quantities and Measurements', text: 'SI base and derived units, prefixes, scientific notation, significant figures, and how the vernier callipers and the micrometer screw gauge are used and read.' },
    { title: 'Chapter 2: Kinematics', text: 'Scalars and vectors, speed and velocity, displacement, speed-time graphs (the area under the graph is the distance), free fall with g = 10 m/s2 and numericals on uniform acceleration.' },
    { title: 'Chapter 3: Dynamics', text: 'Inertia, momentum and its SI unit, Newton\'s three laws of motion, friction, impulse and the conservation of momentum in collisions.' },
    { title: 'Chapter 4: Turning Effects of Force', text: 'Like and unlike parallel forces, components of a force, the moment of a force and the principle of moments, couples, the two conditions of equilibrium and centripetal force.' },
    { title: 'Chapter 5: Work, Energy and Power', text: 'Work, kinetic and gravitational potential energy (Ep = mgh), the conservation of energy, power and its unit, and the efficiency of machines.' },
    { title: 'Chapter 6: Mechanical Properties of Matter', text: 'Hooke\'s law and the elastic limit, density, pressure in liquids (P = rho g h), atmospheric pressure, Pascal\'s law and the hydraulic press.' },
    { title: 'Chapter 7: Thermal Properties of Matter', text: 'Heat, temperature and internal energy, thermal equilibrium, thermometric properties and conversions between the Celsius, Fahrenheit and Kelvin scales.' },
    { title: 'Chapter 8: Magnetism', text: 'Magnetic field lines of a bar magnet, magnetic and non-magnetic materials, induced magnetism, soft iron in electromagnets and the electromagnetic circuit breaker.' },
    { title: 'Chapter 9: Nature of Science', text: 'The branches of physics, the steps of the scientific method, hypothesis, theory and law, and why results must be reproducible.' }
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks (8 MCQs, 7 short, 2 long): a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 60 marks (12 MCQs, 15 short, 2 long). This is the total of the 9th Class Physics board paper 2027, which has 12 MCQs and takes 2 hours (objective 15 minutes, subjective 1 hour 45 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '12 MCQs from the whole textbook: 2 each from chapters 3, 4 and 6; 1 each from chapters 1, 2, 5, 7, 8 and 9', marks: '1 × 12 = 12' },
      { q: 'Q-2', what: 'Short questions, attempt 5 of 8: 3 each from chapters 1 and 3, 2 from chapter 2', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Short questions, attempt 5 of 8: 3 each from chapters 4 and 5, 2 from chapter 6', marks: '2 × 5 = 10' },
      { q: 'Q-4', what: 'Short questions, attempt 5 of 8: 3 each from chapters 7 and 8, 2 from chapter 9', marks: '2 × 5 = 10' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (9 marks each, part a 4 + part b 5): Q-5 from chapters 1-3, Q-6 from chapters 4-6, Q-7 from chapters 7-9', marks: '9 × 2 = 18' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these chapters, attempt Test 01, Test 02 and Test 03 with the book closed.',
    'Step 2. When your class finishes these chapters, attempt Test 04, Test 05 and Test 06 with the book closed.',
    'Step 3. When your class finishes these chapters, attempt Test 07, Test 08 and Test 09 with the book closed.',
    'Step 4. Mix the chapters: attempt Test 10, Test 11, Test 12 and Test 13, leaving a day between them.',
    'Step 5. Sit Test 14 (first half) and Test 15 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 6. Close to the exam, sit Test 16, Full-Book Paper, First-Term Assessment (SBA Test 1) and Second-Term Assessment in full, then the official 9th Class model paper.'
  ],
  check: 'Give yourself about 40 minutes for a chapter test and 2 hours for a 60-mark paper, with the book closed. Then check from the textbook: a definition needs the correct term and its SI unit, a law needs its statement, and a numerical needs the formula, the working and the unit in the answer. Redraw any diagram (screw gauge, hydraulic press, field lines) that was not labelled. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn every quantity with its SI unit and symbol; many MCQs and short questions only ask for these.',
    'Practise conversions (km/h to m/s, Celsius to Kelvin and Fahrenheit) and scientific notation until they are quick.',
    'In a numerical, write the formula, put in the values with units and give the answer with its unit: marks are given for each step.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the chapter tests. Keep Test 14, Test 15, Test 16 and Full-Book Paper for the last weeks and sit each one in the full paper time.' }
  ]
};
