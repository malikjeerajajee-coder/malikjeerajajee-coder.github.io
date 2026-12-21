import { named, testsFrom, type TPSubject } from '../types';

export const english: TPSubject = {
  slug: 'english',
  name: 'English',
  group: 'Compulsory',
  intro:
    '10th Class English is tested on units 1, 2, 3, 5, 6, 8 and 9 (units 4, 7 and 10 are excluded by the Smart Syllabus). The PECTAA series has six unit tests of 40 marks and three papers of 75 marks: the first half, the second half and the full book, each following the 2027 pairing scheme (19 marks objective and 56 marks subjective).',
  totalTests: 9,
  chapterTestCount: 6,
  paperCount: 3,
  pages: 22,
  completePages: 23,
  completeSize: '0.4 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: '6 English tests of 40 marks, each on two or three units, for practice during the term.',
      tests: testsFrom([
        [1, 'Units 1 and 2 (poem)', 40, undefined, 2],
        [4, 'Unit 2 (poem) and Unit 5', 40, undefined, 2],
        [5, 'Units 6 and 9 (poem)', 40, undefined, 2],
        [7, 'Units 1 and 3', 40, undefined, 2],
        [8, 'Units 1, 2 and 3', 40, undefined, 2],
        [10, 'Units 6, 8 and 9', 40, undefined, 2]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'English papers on one half of the syllabus (First half: Units 1 to 5, Unit 4 excluded; Second half: Units 6 to 10, Units 7 and 10 excluded), 75 marks.',
      tests: [
        named('11', 'First half: Units 1 to 5 (Unit 4 excluded)', 75, undefined, 3, 'test-11.pdf'),
        named('12', 'Second half: Units 6 to 10 (Units 7 and 10 excluded)', 75, undefined, 3, 'test-12.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole English syllabus in 1 paper of 75 marks: keep this for the last weeks.',
      tests: [
        named('13', 'Full book (Units 4, 7 and 10 excluded)', 75, undefined, 4, 'test-13.pdf')
      ]
    }
  ],
  practice: [
    'Objective part. Correct forms of verbs, correct spellings, meanings of underlined words and grammar, in the same four groups as the board paper.',
    'Short answers. Questions from the lessons: for example the reforms of Hazrat Muhammad (peace be upon him) for women, orphans and slaves, the story of the Happy Prince, drug abuse and rehabilitation, English on digital platforms, and pollution and the environment.',
    'Narration. Changing sentences into indirect speech: statements, questions and commands.',
    'Pairs of words. Using pairs such as advice and advise, berth and birth, role and roll in sentences.',
    'Writing. Translation, summary of a poem or a stanza with reference to the context, and essay or paragraph writing in the half-book and full-book papers.'
  ],
  comparison: {
    text: 'A chapter test is 40 marks. It is short enough to take in one sitting after school, and it uses the same kinds of questions as the board paper, only fewer of them. The half-book and full-book papers are 75 marks. This is the total of the 10th Class English board paper 2027, which has 19 MCQs and takes 2 hours 30 minutes (objective 20 minutes, subjective 2 hours 10 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '19 MCQs from units 1, 2, 3, 5, 6, 8 and 9 of English-10 and English Grammar and Composition 9-10: correct forms of verbs (5), correct spellings (4), meanings of underlined words (5), grammar (5)', marks: '1 × 19 = 19' },
      { q: 'Q-2', what: 'Short answers, attempt 5 of 8: units 1, 2, 3, 5 + Review-I (4); units 6, 8, 9 + Review-II (4)', marks: '2 × 5 = 10' },
      { q: 'Q-3', what: 'Translate 1 of 2 paragraphs into Urdu or re-write it in simple English', marks: '8 × 1 = 8' },
      { q: 'Q-4', what: 'Summary of a poem OR explain a stanza with reference to the context (unit 7, Time, not included)', marks: '5' },
      { q: 'Q-5', what: 'Essay of 150-200 words on 1 of 3 topics OR paragraph of 100-150 words', marks: '15 × 1 = 15' },
      { q: 'Q-6', what: 'Change 5 of 8 sentences into indirect form', marks: '1 × 5 = 5' },
      { q: 'Q-7', what: 'Use 5 of 8 pairs of words in sentences', marks: '1 × 5 = 5' },
      { q: 'Q-8', what: 'Translate a paragraph from Urdu into English OR (English-medium candidates) write a paragraph of 10 sentences', marks: '8' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01 and Test 04.',
    'Week 2. Learn the topics and take Test 05 and Test 07.',
    'Week 3. Learn the topics and take Test 08 and Test 10.',
    'Week 4. Take Test 11 (first half) and Test 12 (second half) in the real paper time, one on each weekend, and redo every question you lost marks in.',
    'Week 5. In the last weeks, take Test 13 as a full exam, then the official model paper.'
  ],
  check: 'Give a 40-mark test about 1 hour 15 minutes and a 75-mark paper 2 hours 30 minutes. Check verb forms and spellings from the textbook and grammar book, count the words of your essay or paragraph, and read your translation aloud to see whether it is correct and natural English. Keep every question you got wrong in one notebook with the correct answer, read it before the next half-book or full-book paper, and take the same test again a week later.',
  tips: [
    "Learn the 'pairs of words' list of the pairing scheme with one sentence for each word.",
    'Practise narration daily: five sentences of each kind (statement, question, command).',
    'Write one essay or paragraph a week and time it: the paper gives about 25 minutes for it.'
  ]
};
