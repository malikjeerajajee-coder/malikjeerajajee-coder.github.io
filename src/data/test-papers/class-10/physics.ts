import { named, testsFrom, type TPSubject } from '../types';

export const physics: TPSubject = {
  slug: 'physics',
  name: 'Physics',
  group: 'Science',
  intro:
    'Physics is the subject where definitions, laws, numericals and diagrams all count. The PECTAA test series for 10th Class Physics has a separate test for every chapter from 10 to 21, then six two-chapter tests, a first-half and a second-half paper, two full-book papers and two term assessments. Every chapter test is 30 marks; the half-book and full-book papers are 60 marks, the same as the board paper.',
  totalTests: 24,
  chapterTestCount: 18,
  paperCount: 6,
  pages: 87,
  completePages: 92,
  completeSize: '0.7 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Physics: one test for each chapter (chapters 10 to 21), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 10: Thermal Physics', 30, '8 MCQs, 7 short, 2 long', 3],
        [2, 'Chapter 11: Transfer of Thermal Energy', 30, '8 MCQs, 7 short, 2 long', 3],
        [3, 'Chapter 12: Waves', 30, '8 MCQs, 7 short, 2 long', 3],
        [4, 'Chapter 13: Sound', 30, '8 MCQs, 7 short, 2 long', 3],
        [5, 'Chapter 14: Light', 30, '8 MCQs, 7 short, 2 long', 3],
        [6, 'Chapter 15: Electrostatics', 30, '8 MCQs, 7 short, 2 long', 3],
        [7, 'Chapter 16: Electricity', 30, '8 MCQs, 7 short, 2 long', 3],
        [8, 'Chapter 17: Electromagnetism', 30, '8 MCQs, 7 short, 2 long', 3],
        [9, 'Chapter 18: Electromagnetic Induction and Electromagnetic Waves', 30, '8 MCQs, 7 short, 2 long', 3],
        [10, 'Chapter 19: Electronics', 30, '8 MCQs, 7 short, 2 long', 3],
        [11, 'Chapter 20: Atomic and Nuclear Physics', 30, '8 MCQs, 7 short, 2 long', 3],
        [12, 'Chapter 21: Space and Environment', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '6 Physics tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [13, 'Chapters 10 and 11', 30, '8 MCQs, 7 short, 2 long', 3],
        [14, 'Chapters 12 and 13', 30, '8 MCQs, 7 short, 2 long', 3],
        [15, 'Chapters 14 and 15', 30, '8 MCQs, 7 short, 2 long', 3],
        [16, 'Chapters 16 and 17', 30, '8 MCQs, 7 short, 2 long', 3],
        [17, 'Chapters 18 and 19', 30, '8 MCQs, 7 short, 2 long', 3],
        [18, 'Chapters 20 and 21', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Physics papers on one half of the syllabus (First half: Chapters 10 to 15; Second half: Chapters 16 to 21), 60 marks.',
      tests: [
        named('19', 'First half: Chapters 10 to 15', 60, '12 MCQs, 15 short, 2 long', 6, 'test-19.pdf'),
        named('20', 'Second half: Chapters 16 to 21', 60, '12 MCQs, 15 short, 2 long', 6, 'test-20.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Physics syllabus in 2 papers of 60 marks: keep these for the last weeks.',
      tests: [
        named('21', 'Full book: Chapters 10 to 21', 60, '12 MCQs, 15 short, 2 long', 6, 'test-21.pdf'),
        named('F', 'Full-Book Paper: Full book (Chapters 10 to 21)', 60, undefined, 5, 'full-paper.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Physics term papers as schools take them during the session: Chapters 10 to 13; Chapters 10 to 16.',
      tests: [
        named('T', 'First-Term Assessment (SBA Test 1): Chapters 10 to 13', 60, undefined, 5, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 10 to 16', 60, undefined, 5, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 10: Thermal Physics', text: "Thermal expansion and contraction (why gaps are left in bridges), boiling and melting, and the specific latent heat of fusion with its SI unit." },
    { title: 'Chapter 11: Transfer of Thermal Energy', text: "Conduction, convection and radiation: why metals conduct heat quickly, why pan handles are poor conductors, sea and land breezes and the hot water system." },
    { title: 'Chapter 12: Waves', text: "Mechanical waves, transverse and longitudinal waves, amplitude, wavelength and the energy a wave carries." },
    { title: 'Chapter 13: Sound', text: "Sound as a mechanical wave, its speed in different media, ultrasound in medicine, pitch and the audible frequency range." },
    { title: 'Chapter 14: Light', text: "Laws of reflection, images in plane, concave and convex mirrors, sign conventions, refraction and the focal length of lenses." },
    { title: 'Chapter 15: Electrostatics', text: "Coulomb's law, charging by friction, electric field strength and the properties of electric field lines." },
    { title: 'Chapter 16: Electricity', text: "Current, potential difference and e.m.f., Ohm's law, open and closed circuits, ammeters and energy and power in circuits." },
    { title: 'Chapter 17: Electromagnetism', text: "Magnetic field of a current, the right-hand grip rule and the force on a current-carrying wire in a magnetic field." },
    { title: 'Chapter 18: Electromagnetic Induction and Electromagnetic Waves', text: "Electromagnetic induction, Lenz's law, transformers (step-up and step-down) and the photoelectric effect." },
    { title: 'Chapter 19: Electronics', text: 'Diodes, LEDs, logic gates and truth tables.' },
    { title: 'Chapter 20: Atomic and Nuclear Physics', text: 'Alpha, beta and gamma radiation, nuclear reactions, fission and fusion, and carbon-14.' },
    { title: 'Chapter 21: Space and Environment', text: 'Background radiation and its sources, greenhouse gases and global warming, and the structure of the Earth.' }
  ],
  comparison: {
    text: 'A chapter test is 30 marks (8 MCQs, 7 short, 2 long). It is short enough to take in one sitting after school, and it uses the same kinds of questions as the board paper, only fewer of them. The half-book and full-book papers are 60 marks (12 MCQs, 15 short, 2 long). This is the total of the 10th Class Physics board paper 2027, which has 12 MCQs and takes 2 hours (objective 15 minutes, subjective 1 hour 45 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '12 MCQs: 1 from each chapter (10 to 21)', marks: '1 × 12 = 12' },
      { q: 'Q-2', what: 'Short questions, attempt 5 of 8: 2 each from chapters 10, 11, 12 and 13', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Short questions, attempt 5 of 8: 2 each from chapters 14, 15, 16 and 17', marks: '2 × 5 = 10' },
      { q: 'Q-4', what: 'Short questions, attempt 5 of 8: 2 each from chapters 18, 19, 20 and 21', marks: '2 × 5 = 10' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (part a 4 + part b 5 marks): Q-5 chapters 10-13, Q-6 chapters 14-17, Q-7 chapters 18-21', marks: '9 × 2 = 18' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01, Test 02 and Test 03.',
    'Week 2. Learn the topics and take Test 04, Test 05 and Test 06.',
    'Week 3. Learn the topics and take Test 07, Test 08 and Test 09.',
    'Week 4. Learn the topics and take Test 10, Test 11 and Test 12.',
    'Week 5. Revise in pairs: take Test 13, Test 14, Test 15, Test 16, Test 17 and Test 18, one every day or two.',
    'Week 6. Take Test 19 (first half) and Test 20 (second half) in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 7. In the last weeks, take Test 21, Full-Book Paper, First-Term Assessment (SBA Test 1) and Second-Term Assessment as full exams, then the official model paper.'
  ],
  check: 'Give yourself about 40 minutes for a chapter test and 2 hours for a 60-mark paper, with the book closed. Then check from the textbook: a definition gets full marks only with the correct term, a law needs its statement and formula, and a numerical needs the formula, the working and the unit in the answer. Redraw any diagram that was not labelled. Keep every question you got wrong in one notebook with the correct answer, read it before the next half-book or full-book paper, and take the same test again a week later.',
  tips: [
    'Learn every definition with its SI unit; many short questions only ask for a definition and a unit.',
    'Write the formula, put in the values with units, then give the answer with its unit: marks are given for each step of a numerical.',
    'Practise the diagrams that the long questions use (ray diagrams, circuits, transformer, field lines).'
  ]
};
