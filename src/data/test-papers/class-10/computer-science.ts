import { named, testsFrom, type TPSubject } from '../types';

export const computerScience: TPSubject = {
  slug: 'computer-science',
  name: 'Computer Science',
  itemBankName: 'Computer Science & Entrepreneurship',
  group: 'Science',
  intro:
    '10th Class Computer Science and Entrepreneurship has chapters on operating systems, programming, data science, artificial intelligence and digital entrepreneurship. PECTAA gives a 30-mark test for chapters 1 and 3 to 8, four two-chapter tests, a first-half and a second-half paper, a full-book test, a full-book paper and two term assessments of 50 marks, the total of the board paper.',
  totalTests: 17,
  chapterTestCount: 11,
  paperCount: 6,
  pages: 60,
  completePages: 64,
  completeSize: '0.7 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Computer Science & Entrepreneurship: one test for each chapter (chapters 1 and 3 to 8), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: Operating Systems: Structure and Services', 30, '8 MCQs, 7 short, 2 long', 3],
        [3, 'Chapter 3: Python Programming Basics', 30, '8 MCQs, 7 short, 2 long', 3],
        [4, 'Chapter 4: Decisions, Loops and Lists in Python', 30, '8 MCQs, 7 short, 2 long', 3],
        [5, 'Chapter 5: Data Science', 30, '8 MCQs, 7 short, 2 long', 3],
        [6, 'Chapter 6: Introduction to Machine Learning', 30, '8 MCQs, 7 short, 2 long', 3],
        [7, 'Chapter 7: Artificial Intelligence in Daily Life', 30, '8 MCQs, 7 short, 2 long', 3],
        [8, 'Chapter 8: Digital Entrepreneurship', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '4 Computer Science & Entrepreneurship tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [9, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 3],
        [10, 'Chapters 3 and 4', 30, '8 MCQs, 7 short, 2 long', 3],
        [11, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 3],
        [12, 'Chapters 7 and 8', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Computer Science & Entrepreneurship papers on one half of the syllabus (First half: Chapters 1 to 4; Second half: Chapters 5 to 8), 50 marks.',
      tests: [
        named('13', 'First half: Chapters 1 to 4', 50, '10 MCQs, 12 short, 2 long', 5, 'test-13.pdf'),
        named('14', 'Second half: Chapters 5 to 8', 50, '10 MCQs, 12 short, 2 long', 5, 'test-14.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Computer Science & Entrepreneurship syllabus in 2 papers of 50 marks: keep these for the last weeks.',
      tests: [
        named('15', 'Full book', 50, '10 MCQs, 12 short, 2 long', 4, 'test-15.pdf'),
        named('F', 'Full-Book Paper: Full book', 50, undefined, 5, 'full-paper.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Computer Science & Entrepreneurship term papers as schools take them during the session: Chapters 1 to 3; Chapters 1 to 4.',
      tests: [
        named('T', 'First-Term Assessment: Chapters 1, 2 and 3', 50, undefined, 5, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 1, 2, 3 and 4', 50, undefined, 5, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Operating Systems: Structure and Services', text: 'What an operating system is, the user, shell and kernel, threads, virtual memory, folders and user accounts.' },
    { title: 'Chapter 3: Python Programming Basics', text: 'Installing Python, variables and their naming rules, input of integers and floats, arithmetic and logical operators and expressions.' },
    { title: 'Chapter 4: Decisions, Loops and Lists in Python', text: 'if-else and while in Python, lists and their operations, libraries and debugging.' },
    { title: 'Chapter 5: Data Science', text: 'The data science life cycle: understanding the problem, collecting, organising and analysing data, bias in data and SQL commands.' },
    { title: 'Chapter 6: Introduction to Machine Learning', text: 'Artificial intelligence and machine learning, supervised and unsupervised learning, the confusion matrix, smart assistants and recommendation systems.' },
    { title: 'Chapter 7: Artificial Intelligence in Daily Life', text: 'Uses of AI in daily life, robotics, privacy and data security, and ethics and fairness in AI.' },
    { title: 'Chapter 8: Digital Entrepreneurship', text: 'Marketing with KPIs and data, marketing automation, SWOT analysis, copyright, patents and trademarks.' }
  ],
  comparison: {
    text: 'A chapter test is 30 marks (8 MCQs, 7 short, 2 long) and takes one sitting after school. The half-book and full-book papers are 50 marks (10 MCQs, 12 short, 2 long). This is the total of the 10th Class Computer Science & Entrepreneurship board paper 2027, which has 10 MCQs and takes 2 hours, so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '10 MCQs: 1 each from chapters 1, 4, 6 and 8; 2 each from chapters 3, 5 and 7', marks: '1 × 10 = 10' },
      { q: 'Q-2', what: 'Short questions, attempt 4 of 6: chapter 1 (2), chapter 3 (4)', marks: '2 × 4 = 8' },
      { q: 'Q-3', what: 'Short questions, attempt 4 of 6: chapter 4 (2), chapter 5 (4)', marks: '2 × 4 = 8' },
      { q: 'Q-4', what: 'Short questions, attempt 4 of 6: 2 each from chapters 6, 7 and 8', marks: '2 × 4 = 8' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (8 marks each): Q-5 chapter 1, Q-6 chapter 4, Q-7 chapter 6 or 8', marks: '8 × 2 = 16' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01 and Test 03.',
    'Week 2. Learn the topics and take Test 04 and Test 05.',
    'Week 3. Learn the topics and take Test 06 and Test 07.',
    'Week 4. Learn the topics and take Test 08.',
    'Week 5. Revise in pairs: take Test 09, Test 10, Test 11 and Test 12, one every day or two.',
    'Week 6. Take Test 13 (first half) and Test 14 (second half) in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 7. In the last weeks, take Test 15, Full-Book Paper, First-Term Assessment and Second-Term Assessment as full exams, then the official model paper.'
  ],
  check: 'Give yourself about 40 minutes for a chapter test and 2 hours for a 50-mark paper, with the book closed. Check code questions by writing the output by hand, and write definitions with the exact term. Keep every question you got wrong in one notebook with the correct answer, read it before the next paper, and take the same test again a week later.'
};
