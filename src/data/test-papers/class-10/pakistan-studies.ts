import { named, testsFrom, type TPSubject } from '../types';

export const pakistanStudies: TPSubject = {
  slug: 'pakistan-studies',
  name: 'Pakistan Studies',
  group: 'Compulsory',
  intro:
    '10th Class Pakistan Studies is examined on chapters 1, 2, 3, 5, 6 and 8 (chapters 4 and 7 are excluded by the Smart Syllabus). PECTAA gives ten tests of 30 marks (one or two chapters each), a first-half paper, a second-half paper and a full-book paper of 100 marks, and a first-term pre-board paper.',
  totalTests: 14,
  chapterTestCount: 10,
  paperCount: 4,
  pages: 50,
  completePages: 52,
  completeSize: '0.7 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Pakistan Studies: one test for each chapter (chapters 1, 2, 3, 5, 6 and 8), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1', 30, '8 MCQs, 7 short, 2 long', 3],
        [2, 'Chapter 2', 30, '8 MCQs, 7 short, 2 long', 3],
        [3, 'Chapter 3', 30, '8 MCQs, 7 short, 2 long', 2],
        [4, 'Chapter 5', 30, '8 MCQs, 7 short, 2 long', 2],
        [5, 'Chapter 6', 30, '8 MCQs, 7 short, 2 long', 2],
        [6, 'Chapter 8', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '4 Pakistan Studies tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [7, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapter 3', 30, '8 MCQs, 7 short, 2 long', 2],
        [9, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 3],
        [10, 'Chapter 8', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Pakistan Studies papers on one half of the syllabus (First half: Chapters 1 to 3; Second half: Chapters 5, 6 and 8), 100 marks.',
      tests: [
        named('11', 'First half: Chapters 1 to 3', 100, '20 MCQs, 25 short, 3 long', 7, 'test-11.pdf'),
        named('12', 'Second half: Chapters 5, 6 and 8', 100, '20 MCQs, 25 short, 3 long', 7, 'test-12.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Pakistan Studies syllabus in 1 paper of 100 marks: keep this for the last weeks.',
      tests: [
        named('13', 'Full book (Chapters 4 and 7 excluded)', 100, '20 MCQs, 25 short, 3 long', 7, 'test-13.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Pakistan Studies term paper as schools take it during the session: First half, Chapters 1 to 3.',
      tests: [
        named('T', 'First-Term Assessment (Pre-Board): First half, Chapters 1 to 3', 100, undefined, 4, 'term-1.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Ideology of Pakistan', text: 'The Ideology of Pakistan and the Two-Nation Theory, Islamic teachings such as Tawhid and prayer, and the views of Allama Iqbal and Chaudhry Rahmat Ali.' },
    { title: 'Chapter 2: The Freedom Movement', text: 'The War of Independence, the partition of Bengal, the Nehru Report, Deliverance Day, the Cabinet Mission and the division of Punjab and Kashmir.' },
    { title: 'Chapter 3: Pakistan after 1947', text: 'The first years, the Indus Waters Treaty, the Legal Framework Order, governments and elections, floor crossing and law and order.' },
    { title: 'Chapter 5: Pakistan and the World', text: 'The UN and the Security Council, SAARC, relations with China and Afghanistan, the Durand Line and national security.' },
    { title: 'Chapter 6: The Economy', text: 'Agriculture and its problems, crops and seasons, livestock, fishing, tourism, telecommunications and satellites.' },
    { title: 'Chapter 8: Women in Pakistan', text: 'Their rights in Islam, their role in the freedom movement and in national life, and laws for their protection.' }
  ],
  comparison: {
    text: 'A chapter test is 30 marks (8 MCQs, 7 short, 2 long). It is short enough to take in one sitting after school, and it uses the same kinds of questions as the board paper, only fewer of them. The half-book and full-book papers are 100 marks (20 MCQs, 25 short, 3 long). This is the total of the 10th Class Pakistan Studies board paper 2027, which has 20 MCQs and takes 3 hours, so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '20 MCQs from the whole textbook except chapters 4 and 7', marks: '1 × 20 = 20' },
      { q: 'Q-2 / Q-3', what: 'Short answer questions from the textbook exercises (Q-2: attempt 8 of 12 from chapters 2 and 6; Q-3: attempt 8 of 12 from chapters 5 and 8)', marks: '50' },
      { q: 'Long questions', what: 'Detailed answer questions', marks: '30' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01 and Test 02.',
    'Week 2. Learn the topics and take Test 03 and Test 04.',
    'Week 3. Learn the topics and take Test 05 and Test 06.',
    'Week 4. Revise in pairs: take Test 07, Test 08, Test 09 and Test 10, one every day or two.',
    'Week 5. Take Test 11 (first half) and Test 12 (second half) in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 6. In the last weeks, take Test 13 and the First-Term Assessment (Pre-Board) as full exams, then the official model paper.'
  ],
  check: 'Take a 30-mark test in about 45 minutes and a 100-mark paper in 3 hours. Check names, dates and places against the textbook; a long answer should have an introduction, headed points and a conclusion. Underline the key words in your answer the way an examiner would look for them.'
};
