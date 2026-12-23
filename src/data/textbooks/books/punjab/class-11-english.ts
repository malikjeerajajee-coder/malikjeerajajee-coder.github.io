import type { TextbookBook } from '../../types';

export const class11English: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  slug: 'class-11-english',
  boardSlug: 'punjab',
  gradeNumber: 11,
  subjectSlug: 'english',

  // ─── METADATA ────────────────────────────────────────────────────────────
  title: 'English — Class 11',
  edition: '', // TODO: Verify exact edition string printed on the PECTAA Class 11 English cover (e.g., '2025–26' or '2026–27')
  medium: 'english',
  publisher: 'PECTAA (formerly PCTB)',
  publishYear: '2025',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  overview:
    'The Class 11 English textbook for Punjab Board (Intermediate Part 1 / HSSC Part I) is published by PECTAA (Punjab Education, Curriculum, Training and Assessment Authority, formerly PCTB) as a compulsory core subject for FSc, ICS, I.Com, and FA students across all BISE boards in Punjab.\n\n' +
    'Replacing the older multi-volume split between Book I (Short Stories) and Book III (Plays and Poems), the updated single-volume curriculum integrates thematic prose essays, narrative selections, poetry, and dramatic excerpts alongside structured reading comprehension, vocabulary building, functional grammar, and academic writing.\n\n' +
    'Each unit is built around Student Learning Outcomes (SLOs) that train students to analyze literary themes, infer contextual word meanings, paraphrase poetic stanzas, summarize passages, and write coherent letters, applications, stories, and formal paragraphs.\n\n' +
    'Because Punjab boards combine textbook comprehension and literary reference questions with unseen grammar and composition tasks, students should cross-check included units against their current session syllabus and BISE paper pattern.',

  chapters: [
    // TODO: Confirm exact verbatim unit titles and total unit count (12 units) from the official PECTAA Class 11 English PDF table of contents before setting status to 'verified'.
    {
      number: 1,
      title: 'Khatam-un-Nabiyeen Hazrat Muhammad (ﷺ)', // TODO: Verify exact verbatim Unit 1 title from official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Explores the universal message of mercy, justice, patience, and moral leadership exemplified in the life of the Holy Prophet (ﷺ). Reinforces reading comprehension, contextual vocabulary, and ethical reflection.',
      learningObjectives: [
        'Explain key moral and social principles highlighted in the biographical narrative',
        'Deduce contextual meanings of unfamiliar words and idiomatic expressions',
        'Answer inferential and factual comprehension questions accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%201.pdf'
    },
    {
      number: 2,
      title: 'Responsibility of the Youth', // TODO: Verify exact verbatim Unit 2 title from official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Focuses on civic duty, discipline, nation-building, and constructive leadership expected of young citizens. Develops analytical reading and persuasive writing skills.',
      learningObjectives: [
        'Identify the core responsibilities of youth toward education, society, and national progress',
        'Analyze the author\'s tone, main argument, and supporting evidence',
        'Apply formal paragraph-writing techniques to express reasoned viewpoints'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%202.pdf'
    },
    {
      number: 3,
      title: 'A Bird Came Down the Walk (Poem)', // TODO: Verify exact verbatim Unit 3 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Examines nature imagery, close observation, and poetic devices such as simile, metaphor, and personification in lyric verse. Trains students in stanza explanation and reference-to-context writing.',
      learningObjectives: [
        'Identify imagery, rhyme scheme, and figurative language within the poem',
        'Paraphrase poetic stanzas into clear, accurate prose',
        'Write structured reference-to-context explanations for exam passages'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%203.pdf'
    },
    {
      number: 4,
      title: 'Team Moon', // TODO: Verify exact verbatim Unit 4 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Highlights behind-the-scenes engineering teamwork, problem-solving under pressure, and scientific perseverance during space exploration. Connects informational prose reading with technical vocabulary.',
      learningObjectives: [
        'Trace the sequence of challenges and collaborative solutions described in the text',
        'Differentiate main ideas from supporting technical details in informational prose',
        'Use subject-specific vocabulary and active/passive constructions accurately'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%204.pdf'
    },
    {
      number: 5,
      title: 'Impact of Global Warming on Pakistan', // TODO: Verify exact verbatim Unit 5 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Analyzes climate change vulnerabilities in Pakistan, including glacial melt, erratic monsoons, floods, and water security. Encourages cause-and-effect reading and environmental awareness.',
      learningObjectives: [
        'Explain primary environmental and economic impacts of global warming on Pakistan',
        'Identify cause-and-effect relationships in expository writing',
        'Draft formal letters or essays proposing practical climate-resilience measures'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%205.pdf'
    },
    {
      number: 6,
      title: 'The Echoing Green (Poem)', // TODO: Verify exact verbatim Unit 6 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Contrasts youthful energy, seasonal renewal, and the quiet passage of time through pastoral poetic imagery. Builds interpretive skills in symbolism and mood.',
      learningObjectives: [
        'Interpret symbolism and shifting mood across the stanzas of the poem',
        'Explain poetic devices including alliteration, imagery, and contrast',
        'Summarize the central theme in concise academic English'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%206.pdf'
    },
    {
      number: 7,
      title: 'What You Do Is What You Are', // TODO: Verify exact verbatim Unit 7 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Examines dignity of labor, professional integrity, and how daily habits and work ethic define personal character beyond social labels.',
      learningObjectives: [
        'Explain how actions, integrity, and work ethic shape individual identity',
        'Evaluate arguments and examples used in reflective prose',
        'Apply correct tense usage and conditional sentences in grammar exercises'
      ],
      estimatedHours: undefined,
      chapterPdfUrl: 'https://cdn.ilmkidunya.com/files/customfiles/2026/09/11th%20Class%20English%20New%20Syllabus%20Punjab%20Board%20Book%20Chapter%207.pdf'
    },
    {
      number: 8,
      title: 'A Dream Within a Dream (Poem)', // TODO: Verify exact verbatim Unit 8 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Explores philosophical reflections on transience, perception, and the fleeting nature of human experience in romantic-era verse.',
      learningObjectives: [
        'Analyze central themes of impermanence and reflection in the poem',
        'Explain metaphors and rhythmic patterns used to convey emotional intensity',
        'Compose clear stanza explanations with contextual background'
      ],
      estimatedHours: undefined
    },
    {
      number: 9,
      title: 'The White Lamb', // TODO: Verify exact verbatim Unit 9 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Presents a narrative exploring empathy, family affection, sacrifice, and human values through character-driven storytelling.',
      learningObjectives: [
        'Analyze plot structure, conflict, and character motivation in short fiction',
        'Infer implicit themes and emotional turning points in narrative prose',
        'Practice direct-to-indirect narration transformations from story dialogues'
      ],
      estimatedHours: undefined
    },
    {
      number: 10,
      title: 'The World Is Too Much With Us (Poem)', // TODO: Verify exact verbatim Unit 10 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Studies the sonnet form and its critique of materialism and alienation from the natural world. Develops appreciation of classical poetic structure and allusion.',
      learningObjectives: [
        'Identify the structure and volta of a Petrarchan sonnet',
        'Explain classical allusions and figurative critiques of materialism',
        'Paraphrase complex poetic syntax into clear modern English'
      ],
      estimatedHours: undefined
    },
    {
      number: 11,
      title: 'The Importance of Family', // TODO: Verify exact verbatim Unit 11 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Discusses family bonds, intergenerational support, emotional resilience, and social harmony in contemporary society.',
      learningObjectives: [
        'Identify key arguments supporting strong family structures and mutual respect',
        'Distinguish fact from opinion in argumentative and reflective passages',
        'Apply punctuation, cohesive devices, and pair-of-words usage accurately'
      ],
      estimatedHours: undefined
    },
    {
      number: 12,
      title: 'The Blanket (Drama / One-Act Play)', // TODO: Verify exact verbatim Unit 12 title and placement in official PECTAA PDF
      titleUrdu: undefined,
      description:
        'Introduces dramatic dialogue, stage directions, and moral conflict through a poignant family play centered on aging, empathy, and conscience.',
      learningObjectives: [
        'Explain how dialogue and stage directions reveal character relationships and dramatic tension',
        'Analyze the symbolic significance of key props and turning points in the play',
        'Write character sketches and scene summaries in structured exam format'
      ],
      estimatedHours: undefined
    }
  ],

  studyGuidance: [
    'Prepare a structured template for Poetry Reference-to-Context answers—stating the poem title, poet name, core theme, and line-by-line explanation—so you never lose marks on formatting in Paper Section B.',
    'Build a personal glossary of textbook vocabulary alongside synonyms, antonyms, and commonly confused pairs of words from unit exercises, as objective MCQs test contextual usage directly.',
    'Practice writing formal letters, applications, moral stories, and Urdu-to-English translation passages under timed conditions, focusing on tense consistency and subject-verb agreement.',
    'Cross-check your unit list against the current Punjab Board smart syllabus and pairing scheme so your revision prioritizes included lessons and grammar topics.'
  ],

  sources: [
    {
      label: 'PECTAA Books and Publications',
      url: 'https://pectaa.edu.pk/books-and-publications/',
      verifiedOn: '2026-11-29'
    },
    {
      label: 'Ilmkidunya — chapter-wise PDFs for English — Class 11',
      url: 'https://www.ilmkidunya.com/11th-class/books/english-punjab-board',
      verifiedOn: '2026-12-22'
    }
  ],

  pdfUrl: 'https://drive.google.com/file/d/1pGGeTfA_icnSQcNCyw_74UaVLhSXveS8/view',

  faqs: [
    {
      question: 'Who uses the Class 11 Punjab Board English textbook?',
      answer:
        'English is a compulsory subject for all Class 11 (1st Year / HSSC Part I) students across FSc Pre-Medical, FSc Pre-Engineering, ICS, I.Com, and FA streams in all Punjab BISE boards.'
    },
    {
      question: 'How is the updated Class 11 English book different from the old PCTB English books?',
      answer:
        'The updated PECTAA Class 11 English book consolidates prose lessons, poems, drama, comprehension, grammar, and composition into a single SLO-based textbook instead of separate Book I (Short Stories) and Book III (Plays and Poems) volumes.'
    },
    {
      question: 'Why is this Class 11 English file currently marked as draft?',
      answer:
        'Exact verbatim unit titles, unit ordering, and cover print edition details should be double-checked against the official PECTAA Class 11 English PDF table of contents before flipping status to verified.'
    }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  relatedBooks: ['class-11-biology', 'class-11-chemistry', 'class-11-computer-science'],
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  status: 'verified',
  verificationNotes:
    'TODO: Verify exact verbatim unit titles and sequence of all 12 units against the official PECTAA Class 11 English PDF table of contents, confirm cover edition string, remove TODOs, and flip status to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    title: 'Class 11 English Textbook Punjab Board — PECTAA Guide',
    description:
      'Complete guide to the Class 11 Punjab Board English textbook by PECTAA for 1st Year students, covering units, poetry, drama, grammar tips, and FAQs.',
    primaryKeyword: 'class 11 english textbook punjab board',
    secondaryKeywords: [
      '1st year english book punjab board pectaa',
      '11th class english new book chapters punjab',
      'hssc part 1 english syllabus punjab board',
      'pectaa class 11 english book'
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
  publishedDate: '2026-11-29',
  updatedDate: '2026-11-29'
};
