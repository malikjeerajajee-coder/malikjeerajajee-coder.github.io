import { named, testsFrom, type TPSubject } from '../types';

export const computerScience: TPSubject = {
  slug: 'computer-science',
  name: 'Computer Science',
  itemBankName: 'Computer Science & Entrepreneurship',
  group: 'Science',
  intro:
    '9th Class Computer Science and Entrepreneurship is tested on chapters 1 and 3 to 9; there is no chapter 2 test. PECTAA gives a 30-mark test for each of these chapters, four tests on two or three chapters, a first-half and a second-half paper, a full-book paper and two term assessments of 50 marks, the total of the board paper.',
  totalTests: 17,
  chapterTestCount: 12,
  paperCount: 5,
  pages: 59,
  completePages: 61,
  completeSize: '0.9 MB',
  sections: [
    {
      id: 'chapter',
      title: 'Chapter-wise tests',
      note: 'Computer Science & Entrepreneurship: one test for each chapter (chapters 1 to 9), 30 marks each. Take it the week you finish the chapter.',
      tests: testsFrom([
        [1, 'Chapter 1: Introduction to Computational Systems', 30, '8 MCQs, 7 short, 2 long', 3],
        [3, 'Chapter 3', 30, '8 MCQs, 7 short, 2 long', 3],
        [4, 'Chapter 4: Computational Thinking', 30, '8 MCQs, 7 short, 2 long', 3],
        [5, 'Chapter 5: Web Development with HTML, CSS and JavaScript', 30, '8 MCQs, 7 short, 2 long', 3],
        [6, 'Chapter 6', 30, '8 MCQs, 7 short, 2 long', 3],
        [7, 'Chapter 7', 30, '8 MCQs, 7 short, 2 long', 3],
        [8, 'Chapter 8: Ethical, Social and Legal Concerns in Computer Usage', 30, '6 MCQs, 7 short, 2 long', 3],
        [9, 'Chapter 9', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'two-chapter',
      title: 'Two-chapter tests',
      note: '4 Computer Science & Entrepreneurship tests that join chapters for revision, 30 marks each.',
      tests: testsFrom([
        [10, 'Chapters 1 and 2', 30, '8 MCQs, 7 short, 2 long', 3],
        [11, 'Chapters 3 and 4', 30, '8 MCQs, 7 short, 2 long', 3],
        [12, 'Chapters 5 and 6', 30, '8 MCQs, 7 short, 2 long', 3],
        [13, 'Chapters 7, 8 and 9', 30, '8 MCQs, 7 short, 2 long', 3]
      ])
    },
    {
      id: 'half',
      title: 'Half-book papers',
      note: 'Computer Science & Entrepreneurship papers on one half of the syllabus (First half: Chapters 1 to 5; Second half: Chapters 6 to 9), 50 marks.',
      tests: [
        named('14', 'First half: Chapters 1 to 5', 50, '10 MCQs, 12 short, 2 long', 4, 'test-14.pdf'),
        named('15', 'Second half: Chapters 6 to 9', 50, '10 MCQs, 12 short, 2 long', 4, 'test-15.pdf')
      ]
    },
    {
      id: 'full',
      title: 'Full-book papers',
      note: 'The whole Computer Science & Entrepreneurship syllabus in 1 paper of 50 marks: keep these for the last weeks.',
      tests: [
        named('16', 'Full book', 50, '10 MCQs, 12 short, 2 long', 4, 'test-16.pdf')
      ]
    },
    {
      id: 'term',
      title: 'Term assessments',
      note: 'Computer Science & Entrepreneurship term papers as schools take them during the session: Chapters 1 to 5; Chapters 1 to 8.',
      tests: [
        named('T', 'First-Term Assessment Chapters 1 to 5', 50, undefined, 6, 'term-1.pdf'),
        named('T', 'Second-Term Assessment: Chapters 1 to 8', 50, undefined, 5, 'term-2.pdf')
      ]
    }
  ],
  topics: [
    { title: 'Chapter 1: Introduction to Computational Systems', text: 'Systems and their components, the Von Neumann architecture and how it works, the program counter, system and application software with examples, and the ASCII and Unicode encoding schemes (for example the ASCII code of the letter \'a\' and how many bits ASCII uses).' },
    { title: 'Chapter 3', text: 'Data communication and its components, network devices such as routers and modems, star and other topologies with diagrams, protocols (HTTP, TCP and UDP, DHCP), the layers of the OSI model, firewalls, and uses of networks such as telemedicine.' },
    { title: 'Chapter 4: Computational Thinking', text: 'Computational thinking and its parts (decomposition, pattern recognition, abstraction), algorithms, flowchart symbols, pseudocode, dry-running a flowchart with a trace table and simulation.' },
    { title: 'Chapter 5: Web Development with HTML, CSS and JavaScript', text: 'Web development with HTML: paired tags, the head tag, headings h1 to h6, ordered and unordered lists, tables and header cells, hyperlinks, images and the alt attribute, horizontal lines and comments.' },
    { title: 'Chapter 6', text: 'Data and its types (qualitative and quantitative, nominal), collecting data by survey and from sensors, spreadsheets for organising data, data preprocessing, Python and SQL in data science, and charts for visualising data.' },
    { title: 'Chapter 7', text: 'Artificial intelligence and its sub-fields (machine learning, computer vision), whitebox and blackbox AI, AI in healthcare and self-driving cars, and the Internet of Things: its components, health trackers and uses in transport.' },
    { title: 'Chapter 8: Ethical, Social and Legal Concerns in Computer Usage', text: 'Safe and responsible computer use: emails from unknown senders, harmful links and downloads, two-factor authentication, privacy settings on social media, public Wi-Fi, system requirements before installing software and avoiding internet addiction.' },
    { title: 'Chapter 9', text: 'Entrepreneurship: the qualities of an entrepreneur, finding market needs, the steps of design thinking (empathy, ideation, prototypes), e-commerce platforms, the Sustainable Development Goals, digital entrepreneurship and honest dealing in business.' }
  ],
  comparison: {
    text: 'Each chapter test carries 30 marks (8 MCQs, 7 short, 2 long): a small version of the board paper that fits into one class period or an evening at home. MCQs, short answers and long answers come in the same order as in the 9th Class board exam. The half-book and full-book papers are 50 marks (10 MCQs, 12 short, 2 long). This is the total of the 9th Class Computer Science & Entrepreneurship board paper 2027, which has 10 MCQs and takes 2 hours (objective 15 minutes, subjective 1 hour 45 minutes), so these papers are the closest practice to the real exam.',
    table: [
      { q: 'Q-1', what: '10 MCQs: 1 each from chapters 1, 3, 4, 6, 7 and 9; 2 each from chapters 5 and 8', marks: '1 × 10 = 10' },
      { q: 'Q-2', what: 'Short questions, attempt 4 of 6: chapter 1 (2), chapter 4 (4)', marks: '2 × 4 = 8' },
      { q: 'Q-3', what: 'Short questions, attempt 4 of 6: chapter 3 (1), chapter 5 (2), chapter 7 (3)', marks: '2 × 4 = 8' },
      { q: 'Q-4', what: 'Short questions, attempt 4 of 6: chapter 6 (2), chapter 8 (3), chapter 9 (1)', marks: '2 × 4 = 8' },
      { q: 'Q-5 to Q-7', what: 'Long questions, attempt 2 of 3 (8 marks each): Q-5 chapter 1, Q-6 chapter 3, Q-7 chapter 6 or 9', marks: '8 × 2 = 16' }
    ]
  },
  plan: [
    'Step 1. When your class finishes these chapters, attempt Test 01 and Test 03 with the book closed.',
    'Step 2. When your class finishes these chapters, attempt Test 04 and Test 05 with the book closed.',
    'Step 3. When your class finishes these chapters, attempt Test 06 and Test 07 with the book closed.',
    'Step 4. When your class finishes these chapters, attempt Test 08 and Test 09 with the book closed.',
    'Step 5. Mix the chapters: attempt Test 10, Test 11, Test 12 and Test 13, leaving a day between them.',
    'Step 6. Sit Test 14 (first half) and Test 15 (second half) like the real exam, on a weekend, and correct every mistake the next day.',
    'Step 7. Close to the exam, sit Test 16, First-Term Assessment and Second-Term Assessment in full, then the official 9th Class model paper.'
  ],
  check: 'Take a chapter test in about 40 minutes and a 50-mark paper in 2 hours. Check definitions against the textbook wording, draw flowcharts with the correct symbols, and type any HTML you wrote into a browser on a computer or phone to see whether it works. Mark every wrong answer with a pen of another colour, write the correct answer next to it from the book, and attempt the same test again after a week without looking at your corrections.',
  tips: [
    'Learn the full forms of abbreviations (ASCII, HTTP, DHCP, OSI, IoT, 2FA); they come as MCQs.',
    'Practise flowcharts and HTML pages by hand; the long questions ask you to draw or write them.',
    'Answer \'differentiate\' questions (TCP and UDP, qualitative and quantitative data) in two columns.',
    'Chapter 2 has no PECTAA test. Ask your teacher what to revise from it, and spend the extra time on chapters 3 and 5, which have the most definitions and diagrams.'
  ],
  faqs: [
    { q: 'When should I attempt the half-book and full-book papers?', a: 'After the chapter tests. Keep Test 14, Test 15 and Test 16 for the last weeks and sit each one in the full paper time.' }
  ]
};
