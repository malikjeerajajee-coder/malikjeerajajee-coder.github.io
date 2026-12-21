import { named, testsFrom, type TPSubject } from '../types';

export const islamiat: TPSubject = {
  slug: 'islamiat',
  name: 'Islamiat',
  itemBankName: 'Islamiat (Compulsory)',
  group: 'Compulsory',
  intro:
    'Islamiat (Compulsory) for 9th Class has six chapters in the Smart Syllabus 2027. PECTAA gives a 30-mark test for each chapter, a mixed test on chapters 1 to 6, three two-chapter tests, and a first-half, a second-half and a full-book paper of 100 marks, which also include the selected ahadith. The questions are in Urdu.',
  totalTests: 13,
  chapterTestCount: 10,
  paperCount: 3,
  pages: 45,
  completePages: 38,
  completeSize: '0.5 MB',
  pairingUrl: '/pairing-schemes/class-9-islamic-studies/',
  textbookUrl: '/textbooks/punjab/class-9-islamic-studies/',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Islamiat: one test for each chapter (chapters 1 to 6), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1', 30, '8 MCQs, 7 short, 2 long', 2],
        [2, 'Chapter 2', 30, undefined, 3],
        [3, 'Chapter 3', 30, undefined, 3],
        [4, 'Chapter 4', 30, undefined, 3],
        [5, 'Chapter 5', 30, undefined, 3],
        [6, 'Chapter 6', 30, undefined, 3]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '4 Islamiat tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [7, 'Chapters 1 to 6 (mixed)', 30, '8 MCQs, 7 short, 2 long', 2],
        [8, 'Chapters 1 and 2', 30, undefined, 2],
        [9, 'Chapters 3 and 4', 30, undefined, 3],
        [10, 'Chapters 5 and 6', 30, undefined, 3]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Islamiat papers on one half of the syllabus (First half: Chapters 1 to 4; Second half: Chapters 5 and 6), 100 marks.',
      tests: [
        named('11', 'First half: Chapters 1 to 4', 100, undefined, 6, 'test-11.pdf'),
        named('12', 'Second half: Chapters 5 and 6', 100, undefined, 6, 'test-12.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Islamiat syllabus in 1 paper of 100 marks: keep these for the last weeks.',
      tests: [
        named('13', 'Full book', 100, undefined, 6, 'test-13.pdf')
      ]
    }
  ],
  practice: [
    'MCQs. Eight one-mark questions in a chapter test and twenty in a 100-mark paper, on beliefs, the life of the Holy Prophet (PBUH), morals and the personalities of the syllabus.',
    'Short answers. Two-mark answers, for example on belief in angels and the Hereafter, envy, gratitude and honesty, the rights of neighbours, interest and loans, and the battles of Hunain and Tabuk.',
    'Long answers. Detailed answers and notes on a topic or a personality, such as Hazrat Anas bin Malik and Hazrat Amr bin Al-Aas (R.A) and the saints and scholars of the syllabus.',
    'Ahadith. Translation and explanation of the selected ahadith in the half-book and full-book papers.'
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks (8 MCQs, 7 short, 2 long): a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 100 marks. This is the total of the 9th Class Islamiat board paper 2027, which has 20 MCQs and takes 3 hours, so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '20 MCQs from the whole textbook', marks: '20' },
      { q: 'Q-2 to Q-4', what: 'Short questions from the textbook exercises', marks: '40' },
      { q: 'Q-5 onwards', what: 'Translation of Ahadith (10), short notes on personalities (10), detailed questions (20)', marks: '40' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these chapters, attempt Test 01 and Test 02 with the book closed.',
    'Step 2. When your class finishes these chapters, attempt Test 03 and Test 04 with the book closed.',
    'Step 3. When your class finishes these chapters, attempt Test 05 and Test 06 with the book closed.',
    'Step 4. Mix the chapters: attempt Test 07, Test 08, Test 09 and Test 10, leaving a day between them.',
    'Step 5. Sit Test 11 (first half) and Test 12 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 6. Close to the exam, sit Test 13 in full, then the official 9th Class model paper.'
  ],
  check: 'Take a 30-mark test in about 45 minutes and a 100-mark paper in 3 hours. Check names, places and the words of each hadith against the textbook, and give every long answer an introduction, points and a conclusion. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn each selected hadith with its translation; the papers ask for both.',
    'Revise the chapter tests in pairs before the two-chapter tests (1 and 2, 3 and 4, 5 and 6), and take Test 07, the mixed test on all six chapters, as a check before the half-book papers.',
    'The 100-mark papers are long: practise writing a full paper in 3 hours at least twice, so that you do not leave the last long question for want of time.',
    'For a personality, remember three things: who the person was, the main services and the lesson for us.',
    'Write the honorific (PBUH, R.A) every time you write a name; examiners notice it.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the chapter tests. Keep Test 11, Test 12 and Test 13 for the last weeks and sit each one in the full paper time.' }
  ]
};
