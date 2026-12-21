import { named, testsFrom, type TPSubject } from '../types';

export const mathematics: TPSubject = {
  slug: 'mathematics',
  name: 'Mathematics',
  group: 'Science',
  intro:
    '9th Class Mathematics is tested on chapters 1 to 13 except chapter 8, which the Smart Syllabus 2027 leaves out. The PECTAA series gives a 30-mark test for each of the twelve chapters, six tests on two or three chapters, a first-half and a second-half paper and a full-book paper. The half-book and full-book papers are 75 marks, the same as the board paper.',
  totalTests: 21,
  chapterTestCount: 18,
  paperCount: 3,
  pages: 54,
  completePages: 57,
  completeSize: '0.9 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Mathematics: one test for each chapter (chapters 1 to 13), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: Real Numbers', 30, undefined, 3],
        [2, 'Chapter 2: Logarithms', 30, undefined, 2],
        [3, 'Chapter 3: Sets and Functions', 30, undefined, 2],
        [4, 'Chapter 4: Factorization and Algebraic Manipulation', 30, undefined, 2],
        [5, 'Chapter 5: Linear Equations and Inequalities', 30, undefined, 2],
        [6, 'Chapter 6: Trigonometry', 30, undefined, 2],
        [7, 'Chapter 7: Coordinate Geometry', 30, undefined, 2],
        [9, 'Chapter 9: Similar Figures', 30, undefined, 3],
        [10, 'Chapter 10: Graphs of Functions', 30, undefined, 2],
        [11, 'Chapter 11: Loci and Construction', 30, undefined, 3],
        [12, 'Chapter 12: Information Handling', 30, undefined, 2],
        [13, 'Chapter 13: Probability', 30, undefined, 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '6 Mathematics tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [14, 'Chapters 1 and 2', 30, undefined, 2],
        [15, 'Chapters 3 and 4', 30, undefined, 2],
        [16, 'Chapters 5 and 6', 30, undefined, 2],
        [17, 'Chapters 7 and 13', 30, undefined, 2],
        [18, 'Chapters 9 and 10', 30, undefined, 2],
        [19, 'Chapters 11, 12 and 13', 30, undefined, 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Mathematics papers on one half of the syllabus (First half: Chapters 1 to 6; Second half: Chapters 7 to 13 (Chapter 8 excluded)), 75 marks.',
      tests: [
        named('20', 'First half: Chapters 1 to 6', 75, undefined, 5, 'test-20.pdf'),
        named('21', 'Second half: Chapters 7 to 13 (Chapter 8 excluded)', 75, undefined, 5, 'test-21.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Mathematics syllabus in 1 paper of 75 marks: keep these for the last weeks.',
      tests: [
        named('22', 'Full book (Chapter 8 excluded)', 75, undefined, 5, 'test-22.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Real Numbers', text: 'Real numbers, surds and their products, rationalising, and the properties of real numbers.' },
    { title: 'Chapter 2: Logarithms', text: 'Scientific notation and ordinary notation, common logarithms, the laws of logarithms and using log tables.' },
    { title: 'Chapter 3: Sets and Functions', text: 'Sets in set-builder form, the power set, union, intersection and difference of sets, and n(A and B) problems.' },
    { title: 'Chapter 4: Factorization and Algebraic Manipulation', text: 'Factorisation, the HCF and LCM of algebraic expressions, cubes such as x3 - 27 and algebraic manipulation.' },
    { title: 'Chapter 5: Linear Equations and Inequalities', text: 'Linear equations and inequalities in one and two variables, and showing their solutions on a graph.' },
    { title: 'Chapter 6: Trigonometry', text: 'Radians and degrees, trigonometric ratios and identities such as sec2 - tan2 = 1.' },
    { title: 'Chapter 7: Coordinate Geometry', text: 'The distance formula, gradients of parallel and perpendicular lines and the equation of a line in different forms.' },
    { title: 'Chapter 9: Similar Figures', text: 'Similar figures: the ratios of their lengths, areas and volumes.' },
    { title: 'Chapter 10: Graphs of Functions', text: 'Graphs of linear, quadratic, cubic and reciprocal functions, slope and intercepts.' },
    { title: 'Chapter 11: Loci and Construction', text: 'Properties of triangles, medians, centroid and circumcentre, and constructions.' },
    { title: 'Chapter 12: Information Handling', text: 'Frequency tables, histograms and frequency polygons, range, mean, median and mode.' },
    { title: 'Chapter 13: Probability', text: 'Sample space, experimental and theoretical probability, dice, coins and playing cards.' }
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks: a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 75 marks. This is the total of the 9th Class Mathematics board paper 2027, which has 15 MCQs and takes 2 hours 30 minutes (objective 20 minutes, subjective 2 hours 10 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '15 MCQs: 1 each from chapters 1, 2, 5, 7, 9, 10, 11, 12 and 13; 2 each from chapters 3, 4 and 6', marks: '1 × 15 = 15' },
      { q: 'Q-2', what: 'Short questions, attempt 6 of 9: 2 each from chapters 1, 2, 3 and 4, 1 from chapter 5', marks: '2 × 6 = 12' },
      { q: 'Q-3', what: 'Short questions, attempt 6 of 9: 3 each from chapters 6, 7 and 9', marks: '2 × 6 = 12' },
      { q: 'Q-4', what: 'Short questions, attempt 6 of 9: 2 each from chapters 10, 11 and 13, 3 from chapter 12', marks: '2 × 6 = 12' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (parts a and b, 4 marks each): Q-5 chapters 1 and 2, Q-6 chapters 3 and 4, Q-7 chapters 5 and 6', marks: '8 × 2 = 16' },
      { q: 'Q-8 / Q-9', what: 'Long questions, attempt 1 of 2 (parts a and b, 4 marks each): Q-8 chapter 7 or 10 and chapter 9, Q-9 chapter 12 and chapter 11 or 13', marks: '8 × 1 = 8' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these chapters, attempt Test 01, Test 02 and Test 03 with the book closed.',
    'Step 2. When your class finishes these chapters, attempt Test 04, Test 05 and Test 06 with the book closed.',
    'Step 3. When your class finishes these chapters, attempt Test 07, Test 09 and Test 10 with the book closed.',
    'Step 4. When your class finishes these chapters, attempt Test 11, Test 12 and Test 13 with the book closed.',
    'Step 5. Mix the chapters: attempt Test 14, Test 15, Test 16, Test 17, Test 18 and Test 19, leaving a day between them.',
    'Step 6. Sit Test 20 (first half) and Test 21 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 7. Close to the exam, sit Test 22 in full, then the official 9th Class model paper.'
  ],
  check: 'Give a chapter test about 40 minutes and a 75-mark paper 2 hours 30 minutes. Check every question line by line against the textbook method, not only the final answer: in the board paper most marks of a long question are for the steps. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Solve every question on paper; reading a solved example does not prepare you for the paper.',
    'Write each step on a new line: in the board paper marks are given for the method.',
    'Learn the formulas of each chapter (laws of logarithms, distance formula, identities) on one page and revise it before every test.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the chapter tests. Keep Test 20, Test 21 and Test 22 for the last weeks and sit each one in the full paper time.' }
  ]
};
