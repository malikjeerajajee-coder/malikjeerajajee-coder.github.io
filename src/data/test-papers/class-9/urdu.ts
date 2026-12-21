import { named, testsFrom, type TPSubject } from '../types';

export const urdu: TPSubject = {
  slug: 'urdu',
  name: 'Urdu',
  group: 'Compulsory',
  intro:
    'The PECTAA Urdu series for 9th Class has ten tests of 40 marks and three papers of 75 marks. Tests 1 to 7 cover one lesson each (lessons 3, 4, 5, 6, 7, 8 and 10) with a poem or ghazal, a letter and grammar; tests 8 to 10 join two or three lessons for revision. The first-half, second-half and full-book papers follow the board pattern. The questions are in Urdu.',
  totalTests: 13,
  chapterTestCount: 10,
  paperCount: 3,
  pages: 31,
  completePages: 34,
  completeSize: '0.6 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: '10 Urdu tests of 40 marks: one for each lesson of the syllabus (tests 1 to 7) and three that join lessons (tests 8 to 10), each with a poem or ghazal, a letter and grammar.',
      tests: testsFrom([
        [1, 'Lesson 3, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [2, 'Lesson 4, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [3, 'Lesson 5, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [4, 'Lesson 6, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [5, 'Lesson 7, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [6, 'Lesson 8, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [7, 'Lesson 10, a poem or ghazal, a letter and grammar', 40, undefined, 2],
        [8, 'Lessons 3 and 4, poems, a letter and grammar', 40, undefined, 2],
        [9, 'Lessons 5 and 6, poems, a letter and grammar', 40, undefined, 2],
        [10, 'Lessons 7, 8 and 10, poems, a letter and grammar', 40, undefined, 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Urdu papers on one half of the syllabus (First half: the first lessons, poems and ghazal; Second half: the rest of the syllabus), 75 marks.',
      tests: [
        named('11', 'First half: the first lessons, poems and ghazal', 75, undefined, 4, 'test-11.pdf'),
        named('12', 'Second half: the rest of the syllabus', 75, undefined, 4, 'test-12.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Urdu syllabus in 1 paper of 75 marks: keep these for the last weeks.',
      tests: [
        named('13', 'Full book', 75, undefined, 3, 'test-13.pdf')
      ]
    }
  ],
  practice: [
    'MCQs. Questions on the lessons, the poems and the poets, word meanings and grammar.',
    'Explanation of verses. Explaining couplets of the poem or ghazal of the test, with the name of the poet.',
    'Prose passage. Explaining a passage of a lesson, with the title of the lesson, the name of the author and the meanings of the underlined words.',
    'Summary. The summary of a lesson with the name of the author, and the central idea of a poem.',
    'Letter and grammar. A letter from the list of the test, correcting sentences, plural forms, synonyms and idioms.'
  ],
  comparison: {
    text: 'Each chapter test carries 40 marks: a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 75 marks. This is the total of the 9th Class Urdu board paper 2027, which has 15 MCQs and takes 2 hours 30 minutes (objective 20 minutes, subjective 2 hours 10 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '15 MCQs: 10 from the textbook (prose 7, poetry 2, ghazal 1) and 5 from grammar (gender, singular / plural, synonyms, antonyms, idioms)', marks: '1 × 15 = 15' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these lessons, attempt Test 01, Test 02 and Test 03 with the book closed.',
    'Step 2. When your class finishes these lessons, attempt Test 04, Test 05 and Test 06 with the book closed.',
    'Step 3. When your class finishes these lessons, attempt Test 07, Test 08 and Test 09 with the book closed.',
    'Step 4. When your class finishes these lessons, attempt Test 10 with the book closed.',
    'Step 5. Sit Test 11 (first half) and Test 12 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 6. Close to the exam, sit Test 13 in full, then the official 9th Class model paper.'
  ],
  check: 'Give a 40-mark test about 1 hour 15 minutes and a 75-mark paper 2 hours 30 minutes. Check spellings and word meanings against the textbook. In an explanation of verses, check that you wrote the poet\'s name and the meaning of each line. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn the authors and poets of every lesson, poem and ghazal; MCQs and explanations ask for them.',
    'Write the meanings of the difficult words of each lesson in a notebook and revise them before the test.',
    'Practise the letters of the syllabus list in turn, one or two a week.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the lesson tests. Keep Test 11, Test 12 and Test 13 for the last weeks and sit each one in the full paper time.' }
  ]
};
