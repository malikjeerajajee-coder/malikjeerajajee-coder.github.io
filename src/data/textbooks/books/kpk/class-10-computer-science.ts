
import type { TextbookBook } from '../../types';

export const class10ComputerScienceKpk: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-10-computer-science',
  boardSlug: 'kpk',
  gradeNumber: 10,
  subjectSlug: 'computer-science',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'Computer Science — Class 10',
  edition: '2023–24',
  medium: 'english',
  publisher: 'Khyber Pakhtunkhwa Textbook Board, Peshawar',
  publishYear: '2021',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview: `The Class 10 Computer Science textbook published by the Khyber Pakhtunkhwa Textbook Board (KPTBB), Peshawar, introduces secondary-school students to programming, computational problem-solving, computer logic and basic web development. It is intended for students studying Computer Science at Matric Part II level in Khyber Pakhtunkhwa.

The textbook contains seven chapters, beginning with Programming Techniques and progressing through Programming in C, Input/Output Handling, Control Structure and Loop Structure. Its final chapters introduce Computer Logic and Gates, followed by the World Wide Web and HTML.

Students develop an understanding of how problems can be analysed and represented through algorithms and flowcharts. They also learn programming fundamentals, including variables, constants, input and output functions, operators, conditional statements and loops. The computer logic chapter introduces digital logic, logic gates and Boolean expressions.

The web development section introduces internet terminology, websites, HTML documents, text formatting, lists, images, backgrounds and hyperlinks. These topics help students understand the basic structure of web pages and how HTML is used to organise information on the World Wide Web.

This textbook guide provides chapter-wise information, original learning objectives, subject-specific study guidance and frequently asked questions. It is designed to help KPK Board Class 10 students understand programming concepts, practise code, revise theoretical topics and prepare for their Computer Science examinations.`,

  // ─── CHAPTERS ────────────────────────────────────────────────────────────
  chapters: [
    {
      number: 1,
      title: 'Programming Techniques',
      titleUrdu: undefined,
      description: 'Introduces systematic problem-solving techniques used in computer programming. Students explore problem analysis, planning solutions, algorithms and flowcharts as methods of representing logical steps before writing a program.',
      learningObjectives: [
        'Explain the importance of analysing a problem before programming.',
        'Identify the input, processing and output requirements of a problem.',
        'Develop step-by-step algorithms for simple problems.',
        'Construct flowcharts using appropriate standard symbols.',
        'Compare alternative solutions to a programming problem.'
      ],
      estimatedHours: undefined
    },
    {
      number: 2,
      title: 'Programming in C',
      titleUrdu: undefined,
      description: 'Introduces the C programming language and the environment used to write and execute programs. Students study program structure, identifiers, keywords, variables, constants, data types and the basic rules for writing C programs.',
      learningObjectives: [
        'Define a computer program and explain the role of programming languages.',
        'Describe the basic components of a C programming environment.',
        'Identify identifiers, keywords, variables and constants.',
        'Explain common data types and rules for naming variables.',
        'Write and interpret simple C program structures.'
      ],
      estimatedHours: undefined
    },
    {
      number: 3,
      title: 'Input/Output Handling',
      titleUrdu: undefined,
      description: 'Explains how C programs receive input and display output. Students learn about input and output functions, format specifiers, escape sequences and operators used in arithmetic and logical expressions.',
      learningObjectives: [
        'Explain the purpose of input and output functions in C.',
        'Differentiate between commonly used input and output functions.',
        'Identify format specifiers and escape sequences.',
        'Apply arithmetic, assignment, relational and logical operators.',
        'Interpret expressions using operator precedence.'
      ],
      estimatedHours: undefined
    },
    {
      number: 4,
      title: 'Control Structure',
      titleUrdu: undefined,
      description: 'Introduces decision-making structures that control the order in which program statements execute. Students explore conditional and selection statements, including if, if-else, switch and nested selection structures.',
      learningObjectives: [
        'Define control structures and explain their importance in programming.',
        'Differentiate between sequential and selection-based execution.',
        'Write simple programs using if and if-else statements.',
        'Explain the purpose and structure of the switch statement.',
        'Develop solutions using nested selection structures.'
      ],
      estimatedHours: undefined
    },
    {
      number: 5,
      title: 'Loop Structure',
      titleUrdu: undefined,
      description: 'Explains repetition in programming through loop structures. Students study for, while and do-while loops, along with break and continue statements, nested loops and the use of repetition in solving computational problems.',
      learningObjectives: [
        'Explain the purpose of repetition in computer programs.',
        'Differentiate between for, while and do-while loops.',
        'Write simple programs using different loop structures.',
        'Explain the functions of break and continue statements.',
        'Construct nested loops for suitable programming problems.'
      ],
      estimatedHours: undefined
    },
    {
      number: 6,
      title: 'Computer Logic and Gates',
      titleUrdu: undefined,
      description: 'Introduces digital logic and the principles behind logic gates used in computer systems. Students study basic and derived gates, Boolean expressions, logic circuits and the simplification of Boolean functions using Karnaugh maps.',
      learningObjectives: [
        'Explain the role of digital logic in computer systems.',
        'Identify basic logic gates and describe their functions.',
        'Construct and interpret truth tables for logic gates.',
        'Represent Boolean expressions using logic circuits.',
        'Simplify suitable Boolean functions using Karnaugh maps.'
      ],
      estimatedHours: undefined
    },
    {
      number: 7,
      title: 'World Wide Web and HTML',
      titleUrdu: undefined,
      description: 'Introduces the World Wide Web, internet-related terminology and different types of websites. Students learn the foundations of HTML, including document structure, text formatting, lists, images, backgrounds and hyperlinks used to create basic web pages.',
      learningObjectives: [
        'Define the World Wide Web and important internet-related terms.',
        'Differentiate between web pages, websites, browsers and web servers.',
        'Explain the basic structure of an HTML document.',
        'Create simple web pages using HTML text formatting and list tags.',
        'Add images, backgrounds and hyperlinks to an HTML page.'
      ],
      estimatedHours: undefined
    }
  ],

  // ─── STUDY GUIDANCE ──────────────────────────────────────────────────────
  studyGuidance: [
    'Practise converting everyday problems into algorithms and flowcharts, paying attention to the correct sequence of steps and decision symbols.',
    'Write small C programs regularly to understand program structure, identifiers, keywords, variables, constants and data types.',
    'Practise input and output functions with suitable format specifiers and escape sequences.',
    'Create a separate revision sheet for arithmetic, assignment, relational, logical and conditional operators.',
    'Trace if, if-else and switch statements manually to understand how a program selects different execution paths.',
    'Practise for, while and do-while loops by tracing variable values through each iteration.',
    'Memorise the symbols and truth tables of logic gates, then practise converting Boolean expressions into logic circuits.',
    'Solve Boolean simplification exercises carefully and practise Karnaugh maps with two and three variables.',
    'Create basic HTML documents and practise headings, paragraphs, text formatting, lists, images and hyperlinks.',
    'Revise chapter exercises, programming examples, definitions and practical work alongside the theoretical material.'
  ],

  // ─── SOURCES ─────────────────────────────────────────────────────────────
  sources: [
    {
      label: 'Khyber Pakhtunkhwa Textbook Board – Official Website',
      url: 'https://tbb.kp.gov.pk/',
      verifiedOn: '2026-12-02'
    },
    {
      label: 'KPK Class 10 Computer Science Textbook – Scanned Textbook and Contents',
      url: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/computer-science-10th-class.pdf.pdf',
      verifiedOn: '2026-12-02'
    },
    {
      label: 'KPK Class 10 Computer Science – English Medium Chapter Listing',
      url: 'https://10th-class.result.pk/kpk/computer-science/video-lectures/',
      verifiedOn: '2026-12-02'
    },
    {
      label: 'National Curriculum for Computer Science Grades IX–X – Curriculum and SLOs',
      url: 'https://webdisk.bisemalakand.edu.pk/downloads/Computer_Science_Curriculum_of_IX-X-XI-XIIalong_with_SLOs_1693417029.pdf',
      verifiedOn: '2026-12-02'
    }
  ],

  pdfUrl: undefined,

  // ─── FAQS ────────────────────────────────────────────────────────────────
  faqs: [
    {
      question: 'Which Computer Science book is prescribed for Class 10 KPK Board?',
      answer: 'The Class 10 Computer Science textbook is published by the Khyber Pakhtunkhwa Textbook Board, Peshawar. The identified English-medium textbook covers programming, C language, input and output handling, control structures, loops, computer logic and HTML.'
    },
    {
      question: 'How many chapters are in the KPK Class 10 Computer Science book?',
      answer: 'The identified KPK Class 10 Computer Science textbook contains seven chapters, from Programming Techniques to World Wide Web and HTML.'
    },
    {
      question: 'Which programming language is taught in KPK Class 10 Computer Science?',
      answer: 'The identified English-medium textbook introduces the C programming language. Students learn its basic structure, variables, constants, data types, input and output functions, operators and control structures.'
    },
    {
      question: 'Does Class 10 Computer Science include programming practical work?',
      answer: 'Yes. The subject includes practical programming concepts such as algorithms, flowcharts, C programs, input and output functions, conditional statements and loops. Students should also follow their school-issued practical notebook and current board instructions.'
    },
    {
      question: 'Which chapter covers loops in KPK Class 10 Computer Science?',
      answer: 'Chapter 5, Loop Structure, covers repetition in programming, including for, while and do-while loops, break and continue statements and nested loops.'
    },
    {
      question: 'Which chapter teaches logic gates and Boolean expressions?',
      answer: 'Chapter 6, Computer Logic and Gates, introduces digital logic, logic gates, truth tables, Boolean expressions, logic circuits and Karnaugh map simplification.'
    },
    {
      question: 'What is taught in Chapter 7 of KPK Class 10 Computer Science?',
      answer: 'Chapter 7 is titled World Wide Web and HTML. It introduces internet terminology, website types, HTML document structure, text formatting, lists, images, backgrounds and hyperlinks.'
    },
    {
      question: 'How should students prepare for the KPK Class 10 Computer Science examination?',
      answer: 'Students should understand programming concepts, practise writing and tracing C programs, revise flowcharts and algorithms, learn logic gate truth tables, practise Boolean expressions and create simple HTML pages. They should also prepare textbook exercises and practical work according to their current examination instructions.'
    },
    {
      question: 'Is the KPK Class 10 Computer Science textbook available in English Medium?',
      answer: 'English-medium chapter listings are available for the KPK Class 10 Computer Science subject. Students should confirm that their downloaded or printed copy matches the medium and edition prescribed by their school.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: undefined,
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',

  verificationNotes: 'The seven chapter titles and sequence were cross-checked against KPK Class 10 English-medium Computer Science chapter listings. The scanned KPTBB textbook identifies the academic year as 2023–24, the curriculum approval date as 30 July 2021 and the National Curriculum 2009. The scanned contents are in Urdu, while English chapter titles were cross-checked against independent English-medium KPK study listings. The four-digit publishYear is set to 2021 based on the printed approval/publication date; it should be checked against a clean official title and copyright page. The current 2026–27 prescribed edition has not been independently confirmed. Chapter descriptions and learning objectives are original editorial summaries and must not be presented as official SLO wording. Keep this record in draft until the current official KPTBB edition and its English-medium contents are confirmed.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 10 Computer Science KPK Board Book & Chapters',
    description: 'Explore the KPK Board Class 10 Computer Science book, all 7 chapters, C programming, algorithms, logic gates, HTML and exam study guidance.',
    primaryKeyword: 'class 10 computer science textbook kpk',
    secondaryKeywords: [
      'KPK 10th class Computer Science English medium',
      'KPTBB computer science book grade 10',
      'Matric Part 2 computer programming chapters',
      'KPK computer science C programming textbook',
      'class 10 HTML and logic gates textbook'
    ],
    intent: 'informational'
  },

  // ─── LIFECYCLE ───────────────────────────────────────────────────────────
  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/'
  },

  reviewer: undefined,

  publishedDate: '2026-12-02',
  updatedDate: '2026-12-02'
};
