import { named, testsFrom, type TPSubject } from '../types';

export const mathematics: TPSubject = {
  slug: 'mathematics',
  name: 'Mathematics',
  group: 'Science',
  intro:
    '10th Class Mathematics has twelve chapters. The PECTAA test series gives a test for every chapter, six two-chapter tests, a first-half paper (chapters 1 to 6), a second-half paper (chapters 7 to 12) and a full-book paper. The half-book and full-book papers are 75 marks, the same as the board paper.',
  totalTests: 21,
  chapterTestCount: 18,
  paperCount: 3,
  pages: 75,
  completePages: 78,
  completeSize: '0.8 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Mathematics: one test for each chapter (chapters 1 to 12), 5 or 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: Complex Numbers', 30, '6 MCQs, 8 short, 2 long', 3],
        [2, 'Chapter 2: Quadratic Equations and Inequalities', 30, '6 MCQs, 8 short, 2 long', 3],
        [3, 'Chapter 3: Matrices and Determinants', 30, undefined, 3],
        [4, 'Chapter 4: Functions and Graphs', 30, '6 MCQs, 8 short, 2 long', 3],
        [5, 'Chapter 5: Algebraic Fractions', 30, undefined, 3],
        [6, 'Chapter 6: Vectors in Plane', 30, undefined, 3],
        [7, 'Chapter 7: Trigonometry', 30, '6 MCQs, 8 short, 2 long', 3],
        [8, 'Chapter 8: Chords and Arcs of a Circle', 30, '6 MCQs, 8 short, 2 long', 4],
        [9, 'Chapter 9: Tangent and Angles of a Circle', 30, '6 MCQs, 8 short, 2 long', 3],
        [10, 'Chapter 10: Practical Geometry of Circles', 30, '6 MCQs, 8 short, 2 long', 3],
        [11, 'Chapter 11: Information Handling', 5, '5 MCQs', 1],
        [12, 'Chapter 12: Probability', 30, '6 MCQs, 8 short, 2 long', 3]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '6 Mathematics tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [13, 'Chapters 1 and 2', 30, '6 MCQs, 8 short, 2 long', 3],
        [14, 'Chapters 3 and 4', 30, '6 MCQs, 8 short, 2 long', 3],
        [15, 'Chapters 5 and 6', 30, '6 MCQs, 8 short, 2 long', 3],
        [16, 'Chapters 7 and 8', 30, '6 MCQs, 8 short, 2 long', 3],
        [17, 'Chapters 9 and 10', 30, '6 MCQs, 8 short, 2 long', 3],
        [18, 'Chapters 11 and 12', 30, '6 MCQs, 8 short, 2 long', 3]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Mathematics papers on one half of the syllabus (First half: Chapters 1 to 6; Second half: Chapters 7 to 12), 75 marks.',
      tests: [
        named('19', 'First half: Chapters 1 to 6', 75, '15 MCQs, 18 short, 3 long', 8, 'test-19.pdf'),
        named('20', 'Second half: Chapters 7 to 12', 75, '15 MCQs, 18 short, 3 long', 7, 'test-20.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Mathematics syllabus in 1 paper of 75 marks: keep this for the last weeks.',
      tests: [
        named('21', 'Full book: Chapters 1 to 12', 75, '15 MCQs, 18 short, 3 long', 7, 'test-21.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Complex Numbers', text: 'Writing numbers in the form a + bi, powers of i, the conjugate, modulus and multiplicative inverse.' },
    { title: 'Chapter 2: Quadratic Equations and Inequalities', text: 'Solving quadratic equations by factorisation and by completing the square, forming equations from roots.' },
    { title: 'Chapter 3: Matrices and Determinants', text: 'Order and types of matrices, transpose, addition and the additive inverse.' },
    { title: 'Chapter 4: Functions and Graphs', text: 'Composite and inverse functions, domain and range, and graphs of absolute-value functions.' },
    { title: 'Chapter 5: Algebraic Fractions', text: 'Reducing algebraic fractions to lowest form, simplifying sums and differences, and fourth-degree equations.' },
    { title: 'Chapter 6: Vectors in Plane', text: 'Points in the plane, vectors in the form xi + yj, unit vectors, magnitude and parallel vectors.' },
    { title: 'Chapter 7: Trigonometry', text: 'Signs and exact values of trigonometric ratios, allied angles, solving triangles and the area of a triangle.' },
    { title: 'Chapter 8: Chords and Arcs of a Circle', text: 'Chords and their distance from the centre, segments and theorems on equal chords.' },
    { title: 'Chapter 9: Tangent and Angles of a Circle', text: 'Arc length, area of a sector, radians and degrees, and tangents from an outside point.' },
    { title: 'Chapter 10: Practical Geometry of Circles', text: 'Constructing a circle, finding the centre of an arc and drawing tangents.' },
    { title: 'Chapter 11: Information Handling', text: 'Quartiles, range and measures of dispersion (this test has five MCQs only).' },
    { title: 'Chapter 12: Probability', text: 'Sample spaces with tree and possibility diagrams and probabilities with coins and dice.' }
  ],
  comparison: {
    text: 'A chapter test is 30 marks (6 MCQs, 8 short, 2 long) and takes about 40 minutes. The half-book and full-book papers are 75 marks (15 MCQs, 18 short, 3 long). This is the total of the 10th Class Mathematics board paper 2027, which has 15 MCQs and takes 2 hours 30 minutes, so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '15 MCQs: 1 each from chapters 1, 2, 3, 4, 5, 6, 7, 8 and 10; 2 each from chapters 9, 11 and 12', marks: '1 × 15 = 15' },
      { q: 'Q-2', what: 'Short questions, attempt 6 of 9: chapter 1 (2), chapter 2 (3), chapter 3 (2), chapter 4 (2)', marks: '2 × 6 = 12' },
      { q: 'Q-3', what: 'Short questions, attempt 6 of 9: chapter 5 (2), chapter 6 (3), chapter 7 (2), chapter 8 (2)', marks: '2 × 6 = 12' },
      { q: 'Q-4', what: 'Short questions, attempt 6 of 9: chapter 9 (2), chapter 10 (2), chapter 11 (3), chapter 12 (2)', marks: '2 × 6 = 12' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (parts a and b, 4 marks each): Q-5 chapters 1 and 2, Q-6 chapters 3 and 4, Q-7 chapters 5 and 7', marks: '8 × 2 = 16' },
      { q: 'Q-8 / Q-9', what: 'Long questions, attempt 1 of 2 (parts a and b, 4 marks each): Q-8 chapter 6 and chapter 8 or 11, Q-9 chapter 10 and chapter 9 or 12', marks: '8 × 1 = 8' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01, Test 02 and Test 03.',
    'Week 2. Learn the topics and take Test 04, Test 05 and Test 06.',
    'Week 3. Learn the topics and take Test 07, Test 08 and Test 09.',
    'Week 4. Learn the topics and take Test 10, Test 11 and Test 12.',
    'Week 5. Revise in pairs: take Test 13, Test 14, Test 15, Test 16, Test 17 and Test 18, one every day or two.',
    'Week 6. Take Test 19 (first half) and Test 20 (second half) in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 7. In the last weeks, take Test 21 as a full exam, then the official model paper.'
  ],
  check: 'Give a chapter test about 40 minutes and a 75-mark paper 2 hours 30 minutes. Check every question line by line against the textbook method, not only the final answer: in the board paper most marks of a long question are for the steps. Solve again any question where you used a different method and got a different answer.'
};
