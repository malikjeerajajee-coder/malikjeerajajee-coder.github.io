
import type { TextbookBook } from '../../types';

export const class9PhysicsExperimentationSkills: TextbookBook = {
  slug: 'class-9-physics-experimentation-skills',
  boardSlug: 'federal',
  gradeNumber: 9,
  subjectSlug: 'physics',

  title: 'Physics Experimental Skills — Class 9',
  edition: 'National Curriculum of Pakistan 2022–23',
  medium: 'english',
  publisher: 'National Book Foundation as Federal Textbook Board',
  publishYear: '2025',

  overview: `The Class 9 Physics Experimental Skills booklet is a practical learning resource for Federal Board SSC-I students. It complements the Model Textbook of Physics Grade 9 and develops students' understanding of experimental methods and scientific investigation.

The booklet is intended to support practical learning through measurement, observation, recording results and interpreting experimental findings. It helps students connect theoretical physics concepts with practical laboratory work.

Students can use this resource alongside their prescribed Physics textbook to develop experimental understanding and prepare for practical assessments. The exact experiment list, edition details and complete contents must be checked against the original booklet.`,

  // TODO: Obtain the original booklet and transcribe
  // its exact experiment/activity titles and sequence.
  chapters: [],

  studyGuidance: [
    'Understand the purpose of each experiment before studying its procedure.',
    'Learn the names and functions of the measuring instruments used in practical physics.',
    'Understand how to record observations with appropriate units.',
    'Practise interpreting experimental results and identifying possible measurement errors.',
  ],

  sources: [
    {
      label: 'FBISE — SSC recommended textbooks and teaching materials',
      url: 'https://fbise.edu.pk/syllabus.php',
      verifiedOn: '2026-12-02'
    }
  ],

  pdfUrl: undefined,

  faqs: [
    {
      question: 'What is the Class 9 Physics Experimental Skills booklet?',
      answer: 'It is a practical learning resource accompanying the Federal Board Grade 9 Physics textbook, designed to support experimental and laboratory skills.'
    },
    {
      question: 'Who publishes the Federal Board Physics Experimental Skills booklet?',
      answer: 'The referenced teaching material identifies the National Book Foundation as Federal Textbook Board, Islamabad, as the publisher.'
    },
    {
      question: 'Is this booklet separate from the Class 9 Physics textbook?',
      answer: 'Yes. It is identified as a separate practical resource to be used alongside the main Physics textbook.'
    }
  ],

  relatedBooks: undefined,
  relatedResources: undefined,

  status: 'draft',
  verificationNotes: 'Verify original booklet cover, edition, whether it is shared across Classes 9 and 10, exact experiments, page count and official PDF URL. Chapters intentionally left empty pending source verification.',

  seo: {
    title: 'Class 9 Physics Experimental Skills Federal Board',
    description: 'Federal Board Class 9 Physics Experimental Skills booklet. Explore practical learning resources, experiments and laboratory preparation.',
    primaryKeyword: 'class 9 physics experimental skills',
    secondaryKeywords: [
      'FBISE physics practical book',
      'grade 9 physics experiments',
      'federal board physics practical',
      'NBF physics experimental booklet'
    ],
    intent: 'informational'
  },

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
