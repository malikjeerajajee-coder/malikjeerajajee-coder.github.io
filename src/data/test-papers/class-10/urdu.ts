import { named, testsFrom, type TPSubject } from '../types';

export const urdu: TPSubject = {
  slug: 'urdu',
  name: 'Urdu',
  group: 'Compulsory',
  intro:
    'The PECTAA Urdu series for 10th Class has eight tests of 40 marks and three full-book papers of 75 marks. Each 40-mark test covers a lesson, a poem, a ghazal and grammar. Tests 7 and 8 join two lessons for revision. The full-book papers follow the 2027 pattern: 15 marks objective and 60 marks subjective. The questions are in Urdu.',
  totalTests: 11,
  chapterTestCount: 8,
  paperCount: 3,
  pages: 28,
  completePages: 30,
  completeSize: '0.8 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: '8 Urdu tests of 40 marks, each on a lesson, a poem or ghazal and grammar, for practice during the term.',
      tests: testsFrom([
        [1, 'Lesson 1, Poem 1, Ghazal 1 and grammar', 40, undefined, 2],
        [2, 'Lesson 2, Poem 2, Ghazal 2 and grammar', 40, undefined, 2],
        [3, 'Lesson 4, Poem 3, Ghazal 3 and grammar', 40, undefined, 2],
        [4, 'Lesson 5, Poem 5, Ghazal 1 and grammar', 40, undefined, 2],
        [5, 'Lesson 6, Poem 4, Ghazal 2 and grammar', 40, undefined, 2],
        [6, 'Lesson 7, Poem 1, Ghazal 3 and grammar', 40, undefined, 2],
        [7, 'Lessons 1 and 2, Poems 1 and 2 and grammar', 40, undefined, 2],
        [8, 'Lessons 5 and 6, Poem 4, Ghazal 2 and grammar', 40, undefined, 2]
      ])
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Urdu syllabus in 3 papers of 75 marks: keep these for the last weeks.',
      tests: [
        named('09', 'Full book (Paper 1)', 75, undefined, 4, 'test-09.pdf'),
        named('10', 'Full book (Paper 2)', 75, undefined, 4, 'test-10.pdf'),
        named('11', 'Full book (Paper 3)', 75, undefined, 4, 'test-11.pdf')
      ]
    }
  ],
  practice: [
    'MCQs. Questions on the lessons, the poems and the poets, word meanings, figures of speech and grammar: six in a 40-mark test and fifteen in a full-book paper.',
    'Explanation of verses. Explaining couplets from the poem and the ghazal of the test, with the name of the poet.',
    'Prose passage. Explaining a passage from a lesson, with the title of the lesson, the name of the author and the meanings of the underlined words.',
    'Short answers. Two-mark answers on the lessons and the poems.',
    "Summary and essay. The summary of a lesson with the author's name, and an essay on one of the given topics.",
    'Comprehension. Reading an unseen passage and answering five questions on it, including a title for the passage and the meanings of words used in it.',
    'Grammar. Grammar is part of every 40-mark test and of the objective part of the full-book papers: for example correct spelling and diacritics, simile and its parts, transitive verbs and conjunctions.'
  ],
  comparison: {
    text: 'A chapter test is 40 marks. It is short enough to take in one sitting after school, and it uses the same kinds of questions as the board paper, only fewer of them. The full-book papers are 75 marks. This is the total of the 10th Class Urdu board paper 2027, which has 15 MCQs and takes 2 hours 30 minutes (objective 20 minutes, subjective 2 hours 10 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '15 MCQs: 10 from the textbook (prose 7, poetry 2, ghazal 1) and 5 from grammar (words with two meanings / similar words, pronunciation, simile / metaphor, parts of speech)', marks: '1 × 15 = 15' }
    ]
  },
  plan: [
    'Week 1. Learn the topics and take Test 01 and Test 02.',
    'Week 2. Learn the topics and take Test 03 and Test 04.',
    'Week 3. Learn the topics and take Test 05 and Test 06.',
    'Week 4. Learn the topics and take Test 07 and Test 08.',
    'Week 5. In the last weeks, take Test 09, Test 10 and Test 11 as full exams, then the official model paper.'
  ],
  check: 'Give a 40-mark test about 1 hour 15 minutes and a 75-mark paper 2 hours 30 minutes. Check spellings and word meanings against the textbook. In an explanation of verses, check that you wrote the name of the poet and the meaning of each line. Read your essay once more for spelling and for points that repeat.',
  tips: [
    'Learn the poets and authors of every poem, ghazal and lesson; MCQs and explanations ask for them.',
    'Write the meanings of the difficult words of each lesson in a notebook and revise them before the test.',
    'Practise one essay and one comprehension passage a week, and time them.',
    'Take each lesson test the week your class finishes that lesson, and keep the three full-book papers for the last weeks before the board exam, one paper a week, in 2 hours 30 minutes each.'
  ]
};
