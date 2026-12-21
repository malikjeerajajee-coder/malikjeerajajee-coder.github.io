import { named, testsFrom, type TPSubject } from '../types';

export const english: TPSubject = {
  slug: 'english',
  name: 'English',
  group: 'Compulsory',
  intro:
    '9th Class English is tested on units 1, 2, 3, 4, 6, 7, 9 and 11 (units 5, 8 and 10 are excluded by the Smart Syllabus). The PECTAA series has one 40-mark test for each of these eight units and six papers of 75 marks in the board pattern: a first-half and a second-half paper, a full-book test, a full-book paper and two term tests (19 marks objective and 56 marks subjective).',
  totalTests: 14,
  chapterTestCount: 8,
  paperCount: 6,
  pages: 40,
  completePages: 45,
  completeSize: '0.2 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: '8 English tests of 40 marks, one for each unit of the syllabus, for practice during the term.',
      tests: testsFrom([
        [1, 'Unit 1: The Saviour of Mankind', 40, undefined, 2],
        [2, 'Unit 2: Patriotism', 40, undefined, 2],
        [3, 'Unit 3: Daffodils (poem)', 40, undefined, 2],
        [4, 'Unit 4: Hazrat Asma (R.A)', 40, undefined, 2],
        [5, 'Unit 6: The Value of Time', 40, undefined, 2],
        [6, 'Unit 7: If (poem)', 40, undefined, 2],
        [7, 'Unit 9: Quality Education: A Key to Success', 40, undefined, 2],
        [8, 'Unit 11: The Dear Departed (play)', 40, undefined, 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'English papers on one half of the syllabus (First half: Units 1 to 4 and 6; Second half: Units 7, 9 and 11), 75 marks.',
      tests: [
        named('09', 'First half: Units 1 to 4 and 6', 75, undefined, 4, 'test-09.pdf'),
        named('10', 'Second half: Units 7, 9 and 11', 75, undefined, 4, 'test-10.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole English syllabus in 2 papers of 75 marks: keep these for the last weeks.',
      tests: [
        named('11', 'Full book (Units 5, 8 and 10 excluded)', 75, undefined, 4, 'test-11.pdf'),
        named('F', 'Full-Book Paper: Full book (Units 5, 8 and 10 excluded)', 75, undefined, 4, 'full-paper.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'English term papers as schools take them during the session: Units 1 to 4 and 6; Full book (Units 5, 8 and 10 excluded).',
      tests: [
        named('T', 'First-Term Test: Units 1 to 4 and 6', 75, undefined, 4, 'term-1.pdf'),
        named('T', 'Second-Term Test: Full book (Units 5, 8 and 10 excluded)', 75, undefined, 4, 'term-2.pdf')
      ]
    }
  ],
  practice: [
    'Objective part. Correct forms of verbs, spellings, meanings and synonyms of underlined words and grammar, in the same four groups as the board paper.',
    'Short answers. Questions on the lessons, for example how the Rasoolullah (PBUH) raised mankind, the Quaid\'s aims for the Muslims, the \'bliss of solitude\' in Daffodils, Hazrat Asma (R.A) during the migration, good use of time and STEM education.',
    'Poems and play. Short questions on \'Daffodils\' and \'If\', and on the play \'The Dear Departed\' in the second-half and full-book papers.',
    'Translation. A paragraph or a stanza into Urdu, and Urdu sentences into English.',
    'Writing. Letters, stories, idioms and phrases, comprehension passages, tenses and active and passive voice, as listed in the syllabus line of each test.'
  ],
  comparison: {
    text: 'Each chapter test carries 40 marks: a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 75 marks. This is the total of the 9th Class English board paper 2027, which has 19 MCQs and takes 2 hours 30 minutes (objective 20 minutes, subjective 2 hours 10 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '19 MCQs from the textbook (except units 5, 8 and 10) and English Grammar and Composition 9-10: correct form of verb (5), correct spellings (4), meanings of underlined words (5), grammar (5)', marks: '1 × 19 = 19' },
      { q: 'Q-2 (A)', what: 'Short questions from the textbook exercises, attempt 3 of 5: units 1, 2, 3, 4, 6 + Review-I (3); units 7, 9 + Review-II (2)', marks: '2 × 3 = 6' },
      { q: 'Q-2 (B)', what: 'Attempt 1 of 2 questions from unit 11, The Dear Departed (play) + Review-II play portion', marks: '4 × 1 = 4' },
      { q: 'Q-3', what: 'Translate 2 paragraphs into Urdu or re-write them in simple English: units 1, 2, 4, 6 (2 paragraphs), unit 9 (1 paragraph)', marks: '4 × 2 = 8' },
      { q: 'Q-4', what: 'Summary of a poem OR explain a stanza with reference to the context', marks: '5' },
      { q: 'Q-5', what: 'Use 5 of 8 words / phrases / idioms in sentences', marks: '1 × 5 = 5' },
      { q: 'Q-6', what: 'Write a letter, a story or a dialogue (English Grammar and Composition 9-10)', marks: '8' },
      { q: 'Q-7', what: 'Read the passage and answer the questions (comprehension)', marks: '2 × 5 = 10' },
      { q: 'Q-8', what: 'Translate 5 sentences into English, OR (English-medium candidates) write a paragraph of 10 sentences', marks: '1 × 5 = 5' },
      { q: 'Q-9', what: 'Change the voice', marks: '1 × 5 = 5' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these units, attempt Test 01 and Test 02 with the book closed.',
    'Step 2. When your class finishes these units, attempt Test 03 and Test 04 with the book closed.',
    'Step 3. When your class finishes these units, attempt Test 05 and Test 06 with the book closed.',
    'Step 4. When your class finishes these units, attempt Test 07 and Test 08 with the book closed.',
    'Step 5. Sit Test 09 (first half) and Test 10 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 6. Close to the exam, sit Test 11, Full-Book Paper, First-Term Test and Second-Term Test in full, then the official 9th Class model paper.'
  ],
  check: 'Give a 40-mark test about 1 hour 15 minutes and a 75-mark paper 2 hours 30 minutes. Check spellings and verb forms with the textbook and a dictionary, count the points in your letter or story, and read your translation aloud to see whether it is correct and natural. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn the idioms and phrases of each test\'s letter group (A-B, C-D and so on) with one sentence each.',
    'Practise the tenses and active and passive voice daily: five sentences of each kind.',
    'Write one letter and one story a week and time them.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the unit tests. Keep Test 09, Test 10, Test 11 and Full-Book Paper for the last weeks and sit each one in the full paper time.' }
  ]
};
