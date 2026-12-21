import { named, testsFrom, type TPSubject } from '../types';

export const tarjamaTulQuran: TPSubject = {
  slug: 'tarjama-tul-quran',
  name: 'Tarjama-tul-Quran',
  group: 'Compulsory',
  intro:
    'Tarjama-tul-Quran for 9th Class covers eighteen surahs, from Surah Maryam to Surah Al-Ahqaf. The PECTAA series gives a 30-mark test for each surah (tests 1 to 18), nine tests on two surahs together (tests 19 to 27), and a first-half, a second-half and a full-book paper of 50 marks. The questions are in Urdu.',
  totalTests: 30,
  chapterTestCount: 27,
  paperCount: 3,
  pages: 61,
  completePages: 63,
  completeSize: '0.6 MB',
  pairingUrl: '/pairing-schemes/',
  textbookUrl: '/textbooks/punjab/class-9-tarjama-tul-quran/',
  mockUrl: '/test-papers/pectaa/class-9/tarjuma-tul-quran/',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Tarjama-tul-Quran: one test for each surah (surahs 1 to 18), 30 marks each. Take it the week you finish the surah.',
      tests: testsFrom([
        [1, 'Surah Maryam', 30, undefined, 2],
        [2, 'Surah Ta Ha', 30, undefined, 2],
        [3, 'Surah Al-Anbiya', 30, undefined, 2],
        [4, 'Surah Al-Hajj', 30, undefined, 2],
        [5, 'Surah Al-Furqan', 30, undefined, 2],
        [6, 'Surah Ash-Shu\'ara', 30, undefined, 2],
        [7, 'Surah An-Naml', 30, undefined, 2],
        [8, 'Surah Al-Qasas', 30, undefined, 2],
        [9, 'Surah Al-Ankabut', 30, undefined, 2],
        [10, 'Surah Ar-Rum', 30, undefined, 2],
        [11, 'Surah Luqman', 30, undefined, 2],
        [12, 'Surah As-Sajdah', 30, undefined, 2],
        [13, 'Surah Saba', 30, undefined, 2],
        [14, 'Surah Fatir', 30, undefined, 2],
        [15, 'Surah Ya Sin', 30, undefined, 2],
        [16, 'Surah As-Saffat', 30, undefined, 2],
        [17, 'Surah Sad', 30, undefined, 2],
        [18, 'Surah Al-Ahqaf', 30, undefined, 2]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '9 Tarjama-tul-Quran tests that join surahs for revision, 30 marks each.',
      tests: testsFrom([
        [19, 'Surah Maryam and Surah Ta Ha', 30, undefined, 2],
        [20, 'Surah Al-Anbiya and Surah Al-Hajj', 30, undefined, 2],
        [21, 'Surah Al-Furqan and Surah Ash-Shu\'ara', 30, undefined, 2],
        [22, 'Surah An-Naml and Surah Al-Qasas', 30, undefined, 2],
        [23, 'Surah Al-Ankabut and Surah Ar-Rum', 30, undefined, 2],
        [24, 'Surah Luqman and Surah As-Sajdah', 30, undefined, 2],
        [25, 'Surah Saba and Surah Fatir', 30, undefined, 2],
        [26, 'Surah Ya Sin and Surah As-Saffat', 30, undefined, 2],
        [27, 'Surah Sad and Surah Al-Ahqaf', 30, undefined, 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Tarjama-tul-Quran papers on one half of the syllabus (First half: Surah Maryam to Surah Al-Ankabut; Second half: Surah Ar-Rum to Surah Al-Ahqaf), 50 marks.',
      tests: [
        named('28', 'First half: Surah Maryam to Surah Al-Ankabut', 50, undefined, 3, 'test-28.pdf'),
        named('29', 'Second half: Surah Ar-Rum to Surah Al-Ahqaf', 50, undefined, 2, 'test-29.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Tarjama-tul-Quran syllabus in 1 paper of 50 marks: keep these for the last weeks.',
      tests: [
        named('30', 'Full book', 50, undefined, 2, 'test-30.pdf')
      ]
    }
  ],
  practice: [
    'MCQs. Questions on the subjects and events of each surah and the prophets it mentions.',
    'Short questions. Two-mark answers on the summary, the name and the teachings of the surah.',
    'Word meanings. Meanings of Quranic words from the selected ayaat.',
    'Translation. Translation of ayaat of the selected portions (for example Surah Maryam and Surah Ta Ha) into Urdu.',
    'Detailed note. A note on one surah or one of its themes, in the two-surah tests and the papers.'
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks: a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 50 marks.'
  },
  plan: [
    'Step 1. When your class finishes these surahs, attempt Test 01, Test 02, Test 03, Test 04 and Test 05 with the book closed.',
    'Step 2. When your class finishes these surahs, attempt Test 06, Test 07, Test 08, Test 09 and Test 10 with the book closed.',
    'Step 3. When your class finishes these surahs, attempt Test 11, Test 12, Test 13, Test 14 and Test 15 with the book closed.',
    'Step 4. When your class finishes these surahs, attempt Test 16, Test 17 and Test 18 with the book closed.',
    'Step 5. Mix the surahs: attempt Test 19, Test 20, Test 21, Test 22, Test 23, Test 24, Test 25, Test 26 and Test 27, leaving a day between them.',
    'Step 6. Sit Test 28 (first half) and Test 29 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 7. Close to the exam, sit Test 30 in full, then the official 9th Class model paper.'
  ],
  check: 'Take a 30-mark test in about 40 minutes and a 50-mark paper in 2 hours. Check word meanings and translation against the textbook, word by word, and correct the spelling of Urdu words. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Revise the word meanings of each surah before its test; they come as one-mark questions.',
    'Learn the translation of the selected ayaat with the textbook\'s wording.',
    'Take the two-surah tests after the single tests to see whether you still remember the first surah.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the surah tests. Keep Test 28, Test 29 and Test 30 for the last weeks and sit each one in the full paper time.' }
  ]
};
