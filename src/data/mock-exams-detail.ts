/**
 * Subject-level detail for the PECTAA Class 9 and Class 10 mock exam pages.
 * Chapter and topic names come from the Punjab textbooks and the item bank
 * coverage recorded in mock-exams.ts. Verified on: 20 December 2026.
 */

export interface MockSubjectDetail {
  /** Topics and chapters that the item bank file covers. */
  syllabus: string[];
  /** What the questions in this subject's item bank ask. */
  tested: string[];
  /** Subject-specific preparation advice. */
  revision: string;
  /** Subject-specific warning or exam focus. */
  watch: string;
  /** Subject-specific FAQs. */
  faqs: { q: string; a: string }[];
}

export const MOCK_SUBJECT_DETAILS: Record<string, MockSubjectDetail> = {
  '9-biology': {
    syllabus: [
      'Chapter 1: The Science of Biology',
      'Chapter 2: Biodiversity',
      'Chapter 3: The Cell',
      'Chapter 4: Cell Cycle',
      'Chapter 5: Tissues, Organs and Organ Systems',
      'Chapter 6: Biomolecules',
      'Chapter 7: Enzymes',
      'Chapter 8: Bioenergetics',
      'Chapter 9: Plant Physiology',
      'Chapter 10: Reproduction in Plants'
    ],
    tested: [
      'Definitions and short answers on the cell, tissues, enzymes and biomolecules.',
      'Diagram questions on the cell, the leaf and the parts of a flower.',
      'Long questions that compare photosynthesis and respiration, or explain mitosis and meiosis.',
      'Two-chapter tests that join nearby chapters, such as Cells and Cell Cycle.'
    ],
    revision:
      'Start with the language of biology: cell parts, tissue types and enzyme action. Then practise the diagram chapters (3, 5 and 10) with the book closed. Keep one page of definitions for Chapters 6 to 8, because those words appear again in the full-book paper.',
    watch:
      'Do not mix up the stages of mitosis with the stages of meiosis. Write the stage name and one clear event for each, because examiners give marks for the correct order.',
    faqs: [
      {
        q: 'Which Class 9 Biology chapters are in the PECTAA item bank?',
        a: 'The file covers Chapters 1 to 10 of the Class 9 Biology book, from The Science of Biology to Reproduction in Plants. It has 24 papers across 59 pages.'
      },
      {
        q: 'Are diagrams asked in the Class 9 Biology mock?',
        a: 'The full-book paper in the item bank carries 60 marks, so written answers matter most. Draw and label the cell, the leaf and the flower while you revise, because the same labels help your short answers.'
      }
    ]
  },
  '9-chemistry': {
    syllabus: [
      'Chapter 1: States of Matter and Phase Change',
      'Chapter 2: Atomic Structure',
      'Chapter 3: Chemical Bonding',
      'Chapter 4: Stoichiometry',
      'Chapter 5: Energetics',
      'Chapter 6: Equilibria',
      'Chapter 7: Acid Base Chemistry',
      'Chapter 8: Periodic Table and Periodicity',
      'Chapter 9: Group Properties and Elements',
      'Chapter 10: Environmental Chemistry',
      'Chapter 11: Hydrocarbons'
    ],
    tested: [
      'Balancing equations and simple mole calculations in the stoichiometry tests.',
      'Electron arrangements and bond types in the atomic structure and bonding tests.',
      'Short answers on pH, indicators, equilibrium and energy changes.',
      'Structures and names of the first alkanes, alkenes and alkynes in the hydrocarbons test.'
    ],
    revision:
      'Learn the first 20 elements with their symbols and electron arrangements, then use them in the bonding chapter. Practise mole calculations on paper with units, because the item bank gives numbers that need clear working. End with a table of acids, bases and salts.',
    watch:
      'Show the balanced equation before any mole step. A correct answer without a balanced equation often loses the method marks.',
    faqs: [
      {
        q: 'How many chapters does the Class 9 Chemistry item bank cover?',
        a: 'The file covers Chapters 1 to 11 of the Class 9 Chemistry book, from States of Matter to Hydrocarbons. It has 22 papers across 51 pages.'
      },
      {
        q: 'Is Chapter 12 of Class 9 Chemistry in the mock?',
        a: 'The item bank file reports coverage of Chapters 1 to 11. Chapter 12 (Empirical Data Collection and Analysis) is not listed in the file.'
      }
    ]
  },
  '9-computer-science': {
    syllabus: [
      'Chapter 1: Introduction to Computational Systems',
      'Chapter 3: Introduction to Computer Networks',
      'Chapter 4: Computational Thinking',
      'Chapter 5: Web Development with HTML, CSS and JavaScript',
      'Chapter 6: Data Science and Data Gathering',
      'Chapter 7: Emerging Technologies in Computer Science',
      'Chapter 8: Ethical, Social, and Legal Concerns in Computer Usage',
      'Chapter 9: Entrepreneurship in Digital Age'
    ],
    tested: [
      'Short answers on hardware, software, networks and data types.',
      'Small HTML, CSS and JavaScript tasks in the web development test.',
      'Flowcharts and steps of computational thinking for a daily problem.',
      'Questions on online safety, privacy, copyright and digital business ideas.'
    ],
    revision:
      'Write short code by hand, not only on a computer: one HTML page, one CSS rule and one simple JavaScript loop. For networks, draw a small diagram with devices and cables. For the ethics chapter, keep one example for each rule.',
    watch:
      'Chapter 2 (System Design and Troubleshooting) is not in the item bank. Spend your time on Chapters 1 and 3 to 9 and check the full-book paper marks (50) before you plan your writing speed.',
    faqs: [
      {
        q: 'Which Class 9 Computer Science chapters are in the PECTAA item bank?',
        a: 'The item bank covers Chapters 1 and 3 to 9 of Computer Science & Entrepreneurship. Chapter 2 is left out. The file has 17 papers across 61 pages.'
      },
      {
        q: 'Is coding asked in the Class 9 Computer Science mock?',
        a: 'The item bank file includes web development with HTML, CSS and JavaScript, so short code questions can come. Practise writing small pieces of code on paper as well as on a computer.'
      }
    ]
  },
  '9-english': {
    syllabus: [
      'Units 1 to 4: The Saviour of Mankind, Patriotism, Daffodils, Hazrat Asma (RA)',
      'Unit 6: The Value of Time',
      'Unit 7: If (poem)',
      'Unit 9: The Impact of Globalisation on Culture and Economy',
      'Unit 11: The Dear Departed',
      'Grammar: tenses, active and passive voice, direct and indirect speech',
      'Writing: summary, letter, story and dialogue'
    ],
    tested: [
      'Reading comprehension from the selected prose units.',
      'Short questions on the poems Daffodils and If.',
      'Grammar exercises that change tense, voice and speech in sentences.',
      'Writing tasks such as a letter, a story or a summary of a given passage.'
    ],
    revision:
      'Read one selected unit aloud each day and write three short answers from it. For the poems, learn the theme and two lines of explanation, not only the summary. For grammar, do ten voice and narration sentences every evening.',
    watch:
      'The item bank covers Units 1 to 4, 6, 7, 9 and 11 only. Do not revise the other units for the mock. In writing tasks, keep to the word limit and the format.',
    faqs: [
      {
        q: 'Which Class 9 English units are in the PECTAA item bank?',
        a: 'The file covers Units 1 to 4, 6, 7, 9 and 11, including the poems Daffodils and If and the play The Dear Departed. It has 14 papers across 45 pages.'
      },
      {
        q: 'How are marks set in the Class 9 English full-book paper?',
        a: 'The full-book paper in the item bank carries 75 marks. It mixes reading, grammar and writing tasks, so divide your time across all three parts.'
      }
    ]
  },
  '9-islamiat': {
    syllabus: [
      'Chapter 1: قرآن مجید و حدیثِ نبوی ﷺ — Quran and Hadith',
      'Chapter 2: ایمانیات و عبادات — Beliefs and Worship',
      'Chapter 3: سیرتِ نبوی ﷺ — Life of the Prophet ﷺ',
      'Chapter 4: اخلاق و آداب — Morals and Manners',
      'Chapter 5: حسن معاملات و معاشرت — Dealings and Society',
      'Chapter 6: ہدایت کے سرچشمے اور مشاہیر اسلام — Sources of Guidance and Muslim Figures'
    ],
    tested: [
      'Translation and explanation of selected verses and Hadith.',
      'Short answers on the pillars of Islam and the articles of faith.',
      'Events from the life of the Prophet ﷺ in Madinah and Makkah.',
      'Questions on honesty, rights of neighbours and fair dealing in daily life.'
    ],
    revision:
      'Write the Arabic text, the translation and one line of explanation for each selected verse. For the life of the Prophet ﷺ, make a short timeline of Makkah and Madinah events. Link each moral chapter to one example from daily life.',
    watch:
      'The file covers Chapters 1 to 6. Chapter 7 (اسلامی تعلیمات اور عصر حاضر کے تقاضے) is not listed. In long answers, quote one verse or Hadith and then explain it.',
    faqs: [
      {
        q: 'Which chapters are in the Class 9 Islamiat item bank?',
        a: 'The file covers Chapters 1 to 6 of the Class 9 Islamiat book, from Quran and Hadith to the sources of guidance. It has 13 papers across 38 pages.'
      },
      {
        q: 'How many marks is the Class 9 Islamiat full-book paper?',
        a: 'The full-book paper in the item bank carries 100 marks. Write short, clear answers and keep the translation and explanation separate.'
      }
    ]
  },
  '9-mathematics': {
    syllabus: [
      'Chapter 1: Real Numbers',
      'Chapter 2: Logarithms',
      'Chapter 3: Set and Functions',
      'Chapter 4: Factorization and Algebraic Manipulation',
      'Chapter 5: Linear Equations and Inequalities',
      'Chapter 6: Trigonometry',
      'Chapter 7: Coordinate Geometry',
      'Chapter 9: Similar Figures',
      'Chapter 10: Graphs of Functions',
      'Chapter 11: Loci and Construction',
      'Chapter 12: Information Handling',
      'Chapter 13: Probability'
    ],
    tested: [
      'Worked calculations with real numbers, exponents, logarithms and algebraic fractions.',
      'Solving quadratic and linear equations and drawing their graphs.',
      'Trigonometric ratios and simple coordinate geometry questions.',
      'Data handling with mean, median, mode and a simple probability question.'
    ],
    revision:
      'Write every formula on one sheet and check it each day. Solve at least five questions from each exercise with full steps. For graphs and construction, use a sharp pencil and a ruler, because neat work earns the method marks.',
    watch:
      'Chapter 8 (Logic) is not in the item bank. In long questions, write the formula, then the substitution, then the answer with units. A skipped step can cost marks even when the answer is right.',
    faqs: [
      {
        q: 'Which Class 9 Mathematics chapters are in the item bank?',
        a: 'The file covers Chapters 1 to 7 and 9 to 13. Chapter 8 (Logic) is not listed. It has 21 papers across 57 pages.'
      },
      {
        q: 'How many marks is the Class 9 Mathematics full-book paper?',
        a: 'The full-book paper in the item bank carries 75 marks. It is the longest mock paper, so practise writing steps at a steady pace.'
      }
    ]
  },
  '9-physics': {
    syllabus: [
      'Chapter 1: Physical Quantities and Measurements',
      'Chapter 2: Kinematics',
      'Chapter 3: Dynamics',
      'Chapter 4: Turning Effects of Force',
      'Chapter 5: Work, Energy and Power',
      'Chapter 6: Mechanical Properties of Matter',
      'Chapter 7: Thermal Properties of Matter',
      'Chapter 8: Magnetism',
      'Chapter 9: Nature of Science'
    ],
    tested: [
      'Short answers on units, measurement tools and scalars and vectors.',
      'Numerical problems on motion, force, work, energy and power.',
      'Theory questions on density, pressure, thermal expansion and magnetism.',
      'Definitions, laws and simple experiments from the Nature of Science chapter.'
    ],
    revision:
      'Write the formula list for Chapters 2 to 5 on one page and check the units of every quantity. Do one numerical from each worked example in the textbook. For Chapter 7, draw the expansion diagrams and label them.',
    watch:
      'Always write the unit in the final answer and check that both sides of the equation use the same unit. In numericals, a missing unit loses marks.',
    faqs: [
      {
        q: 'What does the Class 9 Physics item bank contain?',
        a: 'The file covers Chapters 1 to 9 of the Class 9 Physics book, with 19 papers across 46 pages. The full-book paper in the item bank carries 60 marks.'
      },
      {
        q: 'Are numericals asked in the Class 9 Physics mock?',
        a: 'Yes. The chapter and full-book tests include numerical problems on motion, force, energy and thermal physics. Practise the formula steps with units.'
      }
    ]
  },
  '9-tarjuma-tul-quran': {
    syllabus: [
      'Surah Maryam, Taha, Al-Anbiya, Al-Hajj, Al-Muminun and An-Nur',
      'Surah Al-Furqan, Ash-Shuara, An-Naml, Al-Qasas, Al-Ankabut and Ar-Rum',
      'Surah Luqman, As-Sajdah, Al-Ahzab, Saba, Fatir, Yasin, As-Saffat and Sad',
      'Surah Az-Zumar, Ghafir, Fussilat, Ash-Shura, Az-Zukhruf, Ad-Dukhan, Al-Jathiyah and Al-Ahqaf',
      'Translation of the Arabic text into Urdu',
      'Short explanation of the verses',
      'Vocabulary and meanings of key Quranic words'
    ],
    tested: [
      'Translation of chosen verses from Surah Maryam, Taha and Al-Anbiya passages in the Class 9 book.',
      'Meaning of difficult words and short phrases from Makki surahs.',
      'Short answers on the central lesson of each surah from Maryam to Al-Ahqaf.',
      'One longer answer that explains a passage in simple words.',
      'Questions on the story of Maryam and the birth of Isa (AS) from Surah Maryam.',
      'Questions on the story of Musa and Firaun in Surah Taha and the Queen of Sheba in Surah An-Naml.'
    ],
    revision:
      'Read one surah each day with its Urdu translation. Write the meaning of ten difficult words from that surah. At the end of the week, translate one new passage without looking at the book.',
    watch:
      'The item bank covers Surah Maryam to Surah Al-Ahqaf in full. It has 30 tests across 63 pages. Do not skip the short surahs, because the tests move in order and every test is short. Write the Urdu translation in clear sentences and underline the words you had to look up.',
    faqs: [
      {
        q: 'Which surahs are in the Class 9 Tarjama-tul-Quran item bank?',
        a: 'The file covers Surah Maryam to Surah Al-Ahqaf (the full book), split into 30 tests across 63 pages. The full-book paper carries 50 marks.'
      },
      {
        q: 'Does the item bank include answer keys for translation?',
        a: 'No. The item bank has questions without answer keys. Check your translation with your teacher or a printed translation of the Quran.'
      }
    ]
  },
  '9-urdu': {
    syllabus: [
      'Lessons: حمد، نعت، اخلاقِ حسنہ، اپنی مدد آپ، کلیم اور مرزا ظاہر دار بیگ',
      'Lessons: نام دیو مالی، آرام و سکون، کتبہ، ابتدائی حساب',
      'Poems: فقیرانہ آئے صدا کر چلے and other selected verses',
      'Grammar: اسم، فعل، حرف، مترادف، متضاد and correct use of words',
      'Writing: خط، درخواست، کہانی، خلاصہ and مضمون'
    ],
    tested: [
      'Short answers and explanation of lines from the prose lessons.',
      'Summary and central idea of the poems.',
      'Grammar exercises on word types, opposites and sentence correction.',
      'Writing tasks such as a letter, an application and a short essay.',
      'Questions on the lesson کلیم اور مرزا ظاہر دار بیگ ask you to compare the two characters.',
      'Questions on اپنی مدد آپ ask for examples of self-help from daily life.',
      'Questions on نام دیو مالی ask about the value of hard work and honesty.',
      'Words such as ہمت and محنت are tested with their opposites and sentence use.'
    ],
    revision:
      'Write the central idea of each lesson in four lines. For poems, learn the meaning of the difficult words and one short explanation of each verse. Practise one letter and one essay each week under a timer. Make a list of ten opposites and ten synonyms from the book and test yourself every Sunday.',
    watch:
      'The item bank covers lessons, poems and writing in 13 papers across 34 pages. Keep your Urdu handwriting clear and write to the word limit. In the grammar part, read the whole sentence before you pick the correct word. For the essay, write a short outline on the rough page before you start the fair copy.',
    faqs: [
      {
        q: 'What is in the Class 9 Urdu item bank?',
        a: 'The file covers the prose lessons, poems and writing tasks of the Class 9 Urdu book, with 13 papers across 34 pages. The full-book paper carries 75 marks.'
      },
      {
        q: 'Which writing tasks should I practise for the Class 9 Urdu mock?',
        a: 'Practise a letter, an application, a short story and a summary. The item bank tests the writing part along with the lessons.'
      }
    ]
  },
  '10-biology': {
    syllabus: [
      'Human Digestive System',
      'Human Respiratory System',
      'Human Blood Circulatory System',
      'Human Urinary System',
      'Coordination',
      'Reproduction',
      'Inheritance',
      'Biotechnology',
      'Diseases and Immunity',
      'Evolution'
    ],
    tested: [
      'Labelled diagrams of the digestive, respiratory, circulatory and urinary systems.',
      'Short answers on hormones, the nervous system and the kidney.',
      'Genetic crosses and inheritance problems.',
      'Long answers on immunity, vaccines, biotechnology and evolution.'
    ],
    revision:
      'Draw each human system once from memory and label it. For inheritance, practise a simple cross with a Punnett square. For diseases and immunity, make a table of disease, cause and prevention.',
    watch:
      'The file reports coverage of Chapters 14 to 26 in 21 papers across 62 pages. Do not confuse the blood circuit with the breathing process. Name each organ before you explain its job.',
    faqs: [
      {
        q: 'How many papers are in the Class 10 Biology item bank?',
        a: 'The PECTAA file has 21 papers across 62 pages and reports coverage of Chapters 14 to 26. It is aligned with the Smart Syllabus (ALP 2026–27).'
      },
      {
        q: 'Are diagrams important in the Class 10 Biology mock?',
        a: 'Yes. The human systems give easy diagram marks. Practise clean, labelled drawings of the heart, the nephron and the digestive system.'
      }
    ]
  },
  '10-chemistry': {
    syllabus: [
      'States of Matter and Phase Changes',
      'Stoichiometry',
      'Electrochemistry',
      'Reaction Kinetics',
      'Salts',
      'Nitrogen and Sulphur',
      'Water',
      'Organic Chemistry',
      'Hydrocarbons',
      'Monohydroxy Alkanes or Alcohols',
      'Carboxylic Acids',
      'Biochemistry',
      'Polymers'
    ],
    tested: [
      'Balancing equations and mole calculations in the stoichiometry tests.',
      'Short answers on electrolysis, cells, rate of reaction and salts.',
      'Reactions and uses of nitrogen, sulphur and their compounds.',
      'Names, structures and reactions of hydrocarbons, alcohols and acids.'
    ],
    revision:
      'Learn the reactions of each organic group on one chart. For electrochemistry, draw the cell and write the anode and cathode reactions. For water, list the steps of water treatment in order.',
    watch:
      'The file covers Chapters 14 to 26 in 24 papers across 67 pages. In organic chemistry, check the functional group before you name a compound.',
    faqs: [
      {
        q: 'Which chapters does the Class 10 Chemistry item bank cover?',
        a: 'The file reports coverage of Chapters 14 to 26, from States of Matter to Polymers. It has 24 papers across 67 pages and follows the Smart Syllabus (ALP 2026–27).'
      },
      {
        q: 'Is organic chemistry included in the Class 10 Chemistry mock?',
        a: 'Yes. The item bank covers hydrocarbons, alcohols, carboxylic acids, biochemistry and polymers. Learn the functional groups and their reactions.'
      }
    ]
  },
  '10-computer-science': {
    syllabus: [
      'Chapter 1: Operating Systems: Structure and Services',
      'Chapter 2: System Recovery and Advanced Maintenance',
      'Chapter 3: Introduction to Python Programming',
      'Chapter 4: Control Structures in Python',
      'Chapter 5: Data Science',
      'Chapter 6: Introduction to Artificial Intelligence and Machine Learning',
      'Chapter 7: Applications of AI',
      'Chapter 8: Digital Entrepreneurship'
    ],
    tested: [
      'Short answers on operating system functions, files and system recovery.',
      'Small Python programs with input, output and simple calculations.',
      'Tracing loops and if-else control structures.',
      'Questions on AI applications, data science steps and digital business.'
    ],
    revision:
      'Write short Python programs by hand each day: input, output, if-else and a simple loop. For operating systems, list the services and one example of each. For AI, keep one real use for each field such as health and farming.',
    watch:
      'The file covers Chapters 1 to 8 in 17 papers across 54 pages. Indentation matters in Python, so write code with clear spacing even on paper.',
    faqs: [
      {
        q: 'What does the Class 10 Computer Science item bank cover?',
        a: 'The file covers Chapters 1 to 8 of Computer Science & Entrepreneurship, from operating systems to digital entrepreneurship. It has 17 papers across 54 pages.'
      },
      {
        q: 'Are Python programs asked in the Class 10 Computer Science mock?',
        a: 'The file includes Python programming and control structures, so expect simple code questions. Practise writing short programs by hand with correct indentation.'
      }
    ]
  },
  '10-english': {
    syllabus: [
      'Unit 1: My Beloved Pakistan (poem)',
      'Unit 2: Digital Globalisation: Transforming the English Language',
      'Unit 3: The Earth: Act Now for Tomorrow',
      'Unit 5: The Happy Prince',
      'Unit 6: Drug Abuse',
      'Unit 8: Pollution-Free Pakistan with Greenery All Around',
      'Unit 9: The Road Not Taken (poem)',
      'Grammar: tenses, voice, narration, conditional sentences',
      'Writing: letter, report, summary, essay and story'
    ],
    tested: [
      'Reading comprehension of the selected prose units.',
      'Theme and short questions on the poems My Beloved Pakistan, Time and The Road Not Taken.',
      'Grammar tasks on voice, narration and correct verb forms.',
      'Writing tasks such as a letter to the editor, a report and an essay.'
    ],
    revision:
      'Read one unit and write three short answers. For each poem, write the central idea in four lines. Do ten grammar sentences daily and one full letter or report every two days.',
    watch:
      'The item bank covers Units 1, 2, 3, 5, 6, 8 and 9 across 9 papers and 23 pages. Keep your writing within the word limit and clear paragraphs.',
    faqs: [
      {
        q: 'Which units are in the Class 10 English item bank?',
        a: 'The file covers Units 1, 2, 3, 5, 6, 8 and 9, including the poems and prose of those units. It has 9 papers across 23 pages.'
      },
      {
        q: 'How should I prepare for the Class 10 English writing tasks?',
        a: 'Practise one letter to the editor, one report and one short essay each week. Keep a clear opening line and short paragraphs, because the board pattern looks for structure.'
      }
    ]
  },
  '10-mathematics': {
    syllabus: [
      'Chapter 1: Complex Numbers',
      'Chapter 2: Quadratic Equations and Inequalities',
      'Chapter 3: Matrices and Determinants',
      'Chapter 4: Functions and Graphs',
      'Chapter 5: Algebraic Fractions',
      'Chapter 6: Vectors in Plane',
      'Chapter 7: Trigonometry',
      'Chapter 8: Chords and Area of a Circle',
      'Chapter 9: Tangent and Angles of a Circle',
      'Chapter 10: Practical Geometry of Circles',
      'Chapter 11: Information Handling',
      'Chapter 12: Probability'
    ],
    tested: [
      'Operations on complex numbers and solving quadratic equations.',
      'Determinants, matrices and systems of linear equations.',
      'Vector, trigonometric and circle geometry problems with proofs.',
      'Mean, median, mode, standard deviation and simple probability.'
    ],
    revision:
      'Make one page of formulas for algebra, trigonometry and circles. Solve every example once with full steps. For circle geometry, draw the figure before you write the given and the required to prove.',
    watch:
      'The file covers Chapters 1 to 12 in 21 papers across 78 pages. In proofs, write the reason next to each step. In statistics, show the table before the final answer.',
    faqs: [
      {
        q: 'How many papers are in the Class 10 Mathematics item bank?',
        a: 'The file has 21 papers across 78 pages and reports coverage of Chapters 1 to 12. It follows the Smart Syllabus (ALP 2026–27).'
      },
      {
        q: 'Which Class 10 Mathematics topics give the most marks?',
        a: 'Algebra, trigonometry and circle geometry carry long questions. Practise full solutions for these chapters and check each step.'
      }
    ]
  },
  '10-pakistan-studies': {
    syllabus: [
      'Chapter 1: Ideological Basis of Pakistan',
      'Chapter 2: Pakistan Movement',
      'Chapter 3: History of Pakistan and Constitutional Development',
      'Chapter 5: Pakistan and International Affairs',
      'Chapter 6: Resources and Economic Development of Pakistan',
      'Chapter 8: Women Empowerment in Pakistan'
    ],
    tested: [
      'Short answers on the Two Nation Theory, the Pakistan Resolution and key leaders.',
      'Dates and events of the Pakistan Movement.',
      'Constitutional amendments and the main features of the constitutions.',
      'Questions on Pakistan foreign policy, resources and women in society.'
    ],
    revision:
      'Build a timeline of the Pakistan Movement with dates. Make a short table of the constitutions of 1956, 1962 and 1973. For international affairs, list the main organisations and Pakistan’s role in each.',
    watch:
      'The item bank covers Chapters 1, 2, 3, 5, 6 and 8 in 14 papers across 52 pages. Chapters 4 (Geography) and 7 (Population) are not listed. Write dates carefully and give one line of explanation.',
    faqs: [
      {
        q: 'Which chapters are in the Class 10 Pakistan Studies item bank?',
        a: 'The file covers Chapters 1, 2, 3, 5, 6 and 8, from the ideological basis of Pakistan to women empowerment. It has 14 papers across 52 pages.'
      },
      {
        q: 'Is the geography chapter in the Class 10 Pakistan Studies mock?',
        a: 'The item bank file reports coverage of Chapters 1, 2, 3, 5, 6 and 8. Chapter 4 (Geography of Pakistan) is not listed.'
      }
    ]
  },
  '10-physics': {
    syllabus: [
      'Thermal Physics',
      'Transfer of Thermal Energy',
      'Waves',
      'Sound',
      'Light',
      'Electrostatics',
      'Electricity',
      'Electromagnetism',
      'Electromagnetic Induction and Electromagnetic Waves',
      'Electronics',
      'Atomic and Nuclear Physics',
      'Space and Environment'
    ],
    tested: [
      'Numericals on heat, wave speed, Ohm’s law and electrical power.',
      'Ray diagrams for lenses and mirrors.',
      'Short answers on sound, magnetism, induction and logic gates.',
      'Long answers on nuclear radiation, half-life and space science.'
    ],
    revision:
      'Write the formula list for thermal physics, electricity and waves, and check the units. Practise ray diagrams with a ruler. For electronics, learn the truth tables of the basic gates.',
    watch:
      'The file reports coverage of Chapters 10 to 21 in 24 papers across 92 pages. In numericals, change units to SI first, then write the formula and the answer.',
    faqs: [
      {
        q: 'What does the Class 10 Physics item bank contain?',
        a: 'The file covers Chapters 10 to 21, from Thermal Physics to Space and Environment. It has 24 papers across 92 pages and follows the Smart Syllabus (ALP 2026–27).'
      },
      {
        q: 'Are ray diagrams asked in the Class 10 Physics mock?',
        a: 'The light chapter covers lenses and mirrors, so drawing ray diagrams is useful practice. Use a ruler and label the focus, the object and the image.'
      }
    ]
  },
  '10-tarjuma-tul-quran': {
    syllabus: [
      'Surah Al-Anam',
      'Surah Al-Araf',
      'Surah Yunus',
      'Surah Hud',
      'Surah Ar-Rad',
      'Surah Ibrahim',
      'Surah Al-Hijr',
      'Surah An-Nahl',
      'Surah Bani Israil',
      'Surah Al-Kahf and later surahs in the book'
    ],
    tested: [
      'Translation of verses from Surah Al-Anam, Al-Araf, Yunus and Hud.',
      'Meanings of key Quranic words and phrases from the Class 10 surahs.',
      'Short explanation of the main lesson of a passage from Surah Ibrahim or Al-Kahf.',
      'Longer answers that explain a full passage in simple Urdu.',
      'Questions on the stories of Prophets in Surah Al-Anam and Surah Hud.',
      'Questions on patience and gratitude from Surah Ibrahim and Surah An-Nahl.'
    ],
    revision:
      'Take one surah each day: read the Arabic, read the translation and write five word meanings. On the weekend, translate one unseen passage with the book closed. Keep a list of repeated words.',
    watch:
      'The file covers the full book surah by surah in 25 papers across 56 pages. Do not memorise the translation only; the tests ask for the meaning of words too. Make a list of words that repeat in Surah Al-Anam and Surah Al-Araf and revise them each evening.',
    faqs: [
      {
        q: 'How many papers are in the Class 10 Tarjama-tul-Quran item bank?',
        a: 'The file covers the full book surah by surah, with 25 papers across 56 pages. It is aligned with the Smart Syllabus.'
      },
      {
        q: 'How is the Class 10 Tarjama-tul-Quran item bank different from Class 9?',
        a: 'The Class 9 file covers Surah Maryam to Surah Al-Ahqaf. The Class 10 file starts from Surah Al-Anam and covers the surahs of the Class 10 book.'
      }
    ]
  },
  '10-urdu': {
    syllabus: [
      'Lessons: حمد، نعت، اخلاقِ نبوی خاتم النبیین ﷺ، سر سید کا بچپن',
      'Lessons: محسنِ محلہ، کفارہ، دوستی کا پھل، میرا گاؤں، بابل کے کھنڈر',
      'Lessons: اولڈ ایج ہوم، کچھ ذریعہ تعلیم کے باب میں، آدمی نامہ',
      'Poems and ghazals: سویرے جو کل آنکھ میری کھلی، نمودِ سحر and others',
      'Grammar: word types, idioms, opposites, sentence correction',
      'Writing: خط، درخواست، کہانی، خلاصہ، مضمون'
    ],
    tested: [
      'Short answers and explanation of lines from the prose lessons.',
      'Central idea of poems and ghazals.',
      'Grammar tasks with idioms, opposites and correct usage.',
      'Writing tasks such as a letter, application and essay.',
      'Questions on سر سید کا بچپن ask you to list his early habits and their effect.',
      'Questions on بابل کے کھنڈر and اولڈ ایج ہوم ask for the message of the writer in your own words.',
      'Questions on کفارہ and دوستی کا پھل ask you to describe the main event and its moral.',
      'Idioms such as آنکھ کا تارا and دل لگانا are tested in sentence use.',
      'Questions on میرا گاؤں ask you to describe village life, its simple joys and its common problems.',
      'Questions on آدمی نامہ ask you to explain what the poem says about the worth of a person.'
    ],
    revision:
      'Write a four-line summary of each lesson. Learn one idiom for each lesson and use it in a sentence. Practise one letter and one essay each week under a timer, and keep Urdu handwriting clear. For the ghazal سویرے جو کل آنکھ میری کھلی, learn the meanings of the difficult words first and then explain each line. Prepare one short story and one application from the writing section, because both appear in the item bank.',
    watch:
      'The file covers lessons, poems, ghazals and grammar in 11 papers across 30 pages. The full-book paper carries 75 marks. Do not spend too long on one essay, and leave five minutes to check spelling and plurals.',
    faqs: [
      {
        q: 'What does the Class 10 Urdu item bank cover?',
        a: 'The file covers the lessons, poems, ghazals and grammar of the Class 10 Urdu book, with 11 papers across 30 pages.'
      },
      {
        q: 'How many marks is the Class 10 Urdu full-book paper?',
        a: 'The full-book paper in the item bank carries 75 marks. Practise writing long answers in clear paragraphs and within the word limit.'
      }
    ]
  }
};

export function getMockSubjectDetail(classNumber: number, slug: string): MockSubjectDetail | undefined {
  return MOCK_SUBJECT_DETAILS[`${classNumber}-${slug}`];
}

/** Five practice questions per subject, written for the PECTAA mock pages. */
export const MOCK_PRACTICE: Record<string, string[]> = {
  "9-biology": [
    "Define biodiversity and state two examples of conservation in Pakistan.",
    "Draw a labelled diagram of a plant cell and name three organelles.",
    "Explain the difference between mitosis and meiosis in four points.",
    "Describe the lock-and-key model of enzyme action.",
    "Write the balanced word equation for photosynthesis."
  ],
  "9-chemistry": [
    "Write the electron arrangement of magnesium and chlorine.",
    "Balance the equation for the reaction of zinc with hydrochloric acid.",
    "Define pH and give one example of a strong acid and a weak acid.",
    "Explain why noble gases are unreactive.",
    "Draw the structure of ethene and name its functional group."
  ],
  "9-computer-science": [
    "List four parts of a computer system and state one job of each.",
    "Write the HTML tags for a heading and a paragraph.",
    "Draw a flowchart to find the larger of two numbers.",
    "Explain three rules of safe internet use.",
    "Define data science and state one source of data."
  ],
  "9-english": [
    "What lesson does the poem Daffodils teach about nature?",
    "Write five lines about the theme of Patriotism from Unit 2.",
    "Change the voice: The teacher checked the papers.",
    "Write a short letter to your friend about your school library.",
    "Explain the meaning of the poem If in your own words."
  ],
  "9-islamiat": [
    "Translate and explain Surah Al-Fatiha verse 5.",
    "List the five pillars of Islam and one duty of each.",
    "Describe two events from the life of the Prophet ﷺ in Madinah.",
    "Explain three rights of a neighbour in Islam.",
    "Write the meaning of one Hadith about truthfulness."
  ],
  "9-mathematics": [
    "Express 0.125 as a rational number and simplify.",
    "Solve log base 2 of 8 plus log base 2 of 4.",
    "Solve x squared minus 5x plus 6 equals zero.",
    "Find sin of 30 degrees using the ratio of a right triangle.",
    "Find the mean of the numbers 4, 6, 8, 10 and 12."
  ],
  "9-physics": [
    "Convert 72 km/h into metres per second.",
    "State Newton first law of motion with one daily example.",
    "Calculate the work done when a force of 20 N moves a box 5 m.",
    "Define density and write its SI unit.",
    "Explain why the lid of a metal jar opens after warming."
  ],
  "9-tarjuma-tul-quran": [
    "Translate the first five verses of Surah Maryam into Urdu.",
    "Write the meaning of three difficult words from Surah Taha.",
    "State the main lesson of Surah Al-Kahf in four lines.",
    "Explain one verse of Surah Al-Ankabut in simple Urdu.",
    "Write the central message of Surah Al-Ahqaf."
  ],
  "9-urdu": [
    "حمد اور نعت کے مضامین میں کیا فرق ہے؟",
    "کلیم اور مرزا ظاہر دار بیگ کہانی کا مرکزی خیال لکھیں۔",
    "اپنی مدد آپ کے سبق سے کوئی دو سبق لکھیں۔",
    "خط کی تعریف اور اس کے حصے لکھیں۔",
    "فقیرانہ آئے صدا کر چلے کی تشریح کریں۔"
  ],
  "10-biology": [
    "Label the parts of the human digestive system.",
    "Explain the process of gaseous exchange in the lungs.",
    "Compare the closed and open circulatory systems.",
    "Draw a nephron and name the main parts.",
    "Use a Punnett square to show ABO blood group inheritance."
  ],
  "10-chemistry": [
    "Balance the equation for the combustion of methane.",
    "Describe the electrolysis of sodium chloride solution.",
    "Explain how temperature changes the rate of a reaction.",
    "Give the preparation and one use of sulphuric acid.",
    "Write the structure and name of the first three alcohols."
  ],
  "10-computer-science": [
    "List four services of an operating system.",
    "Write a Python program to add two numbers entered by the user.",
    "Explain the difference between a list and a tuple in Python.",
    "State two steps of data science and one tool for each step.",
    "Give two examples of AI use in health care or farming."
  ],
  "10-english": [
    "What does the poem My Beloved Pakistan say about the country?",
    "Write a dialogue between two friends about drug abuse.",
    "Change the voice: They have repaired the road.",
    "Write a letter to the editor about pollution in your city.",
    "Explain the message of the poem The Road Not Taken."
  ],
  "10-mathematics": [
    "Simplify (3 + 2i) + (4 minus 5i).",
    "Solve the quadratic equation x squared minus 4x minus 5 equals zero.",
    "Find the determinant of a 2 by 2 matrix.",
    "Prove that the angle in a semicircle is a right angle.",
    "Find the standard deviation of 2, 4, 6, 8 and 10."
  ],
  "10-pakistan-studies": [
    "Explain the Two Nation Theory in four points.",
    "Write three causes of the Pakistan Movement.",
    "List the main features of the Constitution of 1973.",
    "Describe two aims of Pakistan foreign policy.",
    "Explain the role of women in the economy of Pakistan."
  ],
  "10-physics": [
    "Define specific heat and write its SI unit.",
    "Explain how a sound wave travels and what frequency means.",
    "Draw a ray diagram for a convex lens when the object is beyond 2F.",
    "State Ohm law and solve for current when V = 12 V and R = 4 ohm.",
    "Draw the truth table of an AND gate with two inputs."
  ],
  "10-tarjuma-tul-quran": [
    "Translate five verses of Surah Al-Anam into Urdu.",
    "Write the meaning of three words from Surah Al-Araf.",
    "State the main lesson of Surah Yunus in four lines.",
    "Explain one verse from Surah Al-Kahf in simple Urdu.",
    "Write the central message of Surah Ash-Shura."
  ],
  "10-urdu": [
    "سر سید کا بچپن سبق سے دو اہم باتیں لکھیں۔",
    "محسنِ محلہ کہانی کا مرکزی خیال تحریر کریں۔",
    "سویرے جو کل آنکھ میری کھلی کی تشریح کریں۔",
    "درخواست کی تعریف اور حصے لکھیں۔",
    "مضمون لکھیں: میرا گاؤں۔"
  ]
};
