import { named, testsFrom, type TPSubject } from '../types';

const surahs = [
  'Surah Al-An\'am',
  'Surah Al-A\'raf',
  'Surah Yunus',
  'Surah Hud',
  'Surah Ar-Ra\'d',
  'Surah Ibrahim',
  'Surah Al-Hijr',
  'Surah An-Nahl',
  'Surah Bani Isra\'il',
  'Surah Al-Kahf',
  'Surah Al-Mu\'minun',
  'Surah Az-Zumar',
  'Surah Al-Mu\'min (Ghafir)',
  'Surah Ha Mim As-Sajdah (Fussilat)',
  'Surah Ash-Shura'
];

const pairs = [
  'Surah Al-An\'am and Surah Al-A\'raf',
  'Surah Yunus and Surah Hud',
  'Surah Ar-Ra\'d and Surah Ibrahim',
  'Surah Al-Hijr and Surah An-Nahl',
  'Surah Bani Isra\'il and Surah Al-Kahf',
  'Surah Al-Mu\'minun and Surah Az-Zumar',
  'Surah Al-Mu\'min (Ghafir) and Surah Ha Mim As-Sajdah (Fussilat)'
];

export const tarjamaTulQuran: TPSubject = {
  slug: 'tarjama-tul-quran',
  name: 'Tarjama-tul-Quran',
  itemBankName: 'Tarjama-tul-Quran-ul-Majeed',
  group: 'Compulsory',
  intro:
    'Tarjama-tul-Quran for 10th Class covers fifteen surahs, from Surah Al-An\'am to Surah Ash-Shura. The PECTAA series gives a 30-mark test for each surah (tests 1 to 15), seven tests on two surahs together (tests 16 to 22), a first-half and a second-half paper and a full-book paper of 50 marks. The questions are in Urdu.',
  totalTests: 25,
  chapterTestCount: 22,
  paperCount: 3,
  pages: 53,
  completePages: 56,
  completeSize: '0.8 MB',
  pairingUrl: '/pairing-schemes/',
  mockUrl: '/test-papers/pectaa/class-10/tarjuma-tul-quran/',
  sections: [
    {
      id: 'chapter',
      title: 'Surah-wise tests',
      note: 'Tarjama-tul-Quran: one test for each surah (15 surahs), 30 marks each. Take it the week you finish the surah.',
      tests: testsFrom(
        surahs.map((title, i) => [i + 1, title, 30, undefined, 2] as [number, string, number, undefined, number])
      )
    },
    {
      id: 'two-chapter',
      title: 'Two-surah tests',
      note: '7 Tarjama-tul-Quran tests that join two surahs for revision, 30 marks each.',
      tests: testsFrom(
        pairs.map((title, i) => [i + 16, title, 30, undefined, 2] as [number, string, number, undefined, number])
      )
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Tarjama-tul-Quran papers on one half of the syllabus (First half: Surah Al-An\'am to Surah An-Nahl; Second half: Surah Bani Isra\'il to Surah Ash-Shura), 50 marks.',
      tests: [
        named('23', 'First half: Surah Al-An\'am to Surah An-Nahl', 50, undefined, 3, 'test-23.pdf'),
        named('24', 'Second half: Surah Bani Isra\'il to Surah Ash-Shura', 50, undefined, 3, 'test-24.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Tarjama-tul-Quran syllabus in 1 paper of 50 marks: keep this for the last weeks.',
      tests: [
        named('25', 'Full book', 50, undefined, 3, 'test-25.pdf')
      ]
    }
  ],
  practice: [
    'MCQs. Questions on the subject of each surah, the number of its ayat and the events and prophets it mentions.',
    'Short questions. Two-mark answers on the teachings of the surah.',
    'Word meanings. Meanings of Quranic words, one mark each.',
    'Translation. Translation of ayat into Urdu, in the half-book and full-book papers as the longer questions.'
  ],
  comparison: {
    text: 'A surah test is 30 marks and the half-book and full-book papers are 50 marks. This is the total of the 10th Class Tarjama-tul-Quran board paper 2027, so these papers are the closest practice to the real exam. For the official question breakdown, open the pairing scheme or check the PECTAA model paper.'
  },
  plan: [
    'Week 1. Learn the topics and take Test 01, Test 02 and Test 03.',
    'Week 2. Learn the topics and take Test 04, Test 05 and Test 06.',
    'Week 3. Learn the topics and take Test 07, Test 08 and Test 09.',
    'Week 4. Learn the topics and take Test 10, Test 11 and Test 12.',
    'Week 5. Learn the topics and take Test 13, Test 14 and Test 15.',
    'Week 6. Revise in pairs: take Test 16, Test 17, Test 18, Test 19, Test 20, Test 21 and Test 22, one every day or two.',
    'Week 7. In the last weeks, take Test 23, Test 24 and Test 25 as full exams, then the official model paper.'
  ],
  check: 'Take a 30-mark surah test in about 45 minutes and a 50-mark paper in 2 hours. Check the Urdu translation of each ayah against the textbook, and revise the word meanings of every surah before the paper. Keep every question you got wrong in one notebook with the correct answer, read it before the next paper, and take the same test again a week later.'
};
