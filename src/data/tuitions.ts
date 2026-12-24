/**
 * Tuition programme data: classes 3 to 12 (primary, middle, Matric and Inter).
 *
 * Fee:
 *   Class 3 to 8  – PKR 5,000 per month for a package of any 3 subjects.
 *   Class 9 to 12 – PKR 5,000 per subject per month.
 * Every student gets 3 to 4 classes per week. A batch has 4 to 5 students at most.
 * The hub page and all class pages build from this file.
 */

export const TUITION_PRICE = 5000;
export const TUITION_PRICE_LABEL = 'PKR 5,000';
export const TUITION_PHONE = '+923379244731';
export const TUITION_PHONE_DISPLAY = '0337 9244731';
export const TUITION_WHATSAPP_NUMBER = '923379244731';

export const TUITION_CLASSES_PER_WEEK = '3 to 4 classes per week';
export const TUITION_BATCH_SIZE = '4 to 5 students max';
export const TUITION_FEE_SUMMARY =
  'Class 3 to 8: PKR 5,000 per month for any 3 subjects. Class 9 to 12 (Matric and Inter): PKR 5,000 per subject per month.';

export const tuitionUrl = (slug: string) => `/tuitions/${slug}/`;
export const TUITION_FEES_URL = '/tuitions/fees/';

export const TUITION_STAGE_URLS: Record<TuitionStageSlug, string> = {
  primary: '/tuitions/#primary',
  middle: '/tuitions/#middle',
  matric: '/tuitions/matric/',
  intermediate: '/tuitions/inter/'
};

export const TUITION_INTER_STREAMS = [
  'FSc Pre-Medical',
  'FSc Pre-Engineering',
  'ICS (Computer Science)',
  'ICom (Commerce)',
  'FA (Arts)'
];

export const TUITION_BOARDS: { name: string; boards: string; href: string }[] = [
  {
    name: 'Punjab Board',
    boards: 'Lahore, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Bahawalpur, D.G. Khan and Sahiwal',
    href: '/boards/punjab-board/'
  },
  {
    name: 'Federal Board (FBISE)',
    boards: 'Islamabad and federal schools',
    href: '/boards/fbise/'
  },
  { name: 'Sindh Board', boards: 'Karachi and other Sindh boards', href: '/boards/sindh-board/' },
  {
    name: 'KPK Board',
    boards: 'Peshawar, Mardan, Swat, Abbottabad and other KPK boards',
    href: '/boards/kpk-board/'
  },
  {
    name: 'Balochistan Board',
    boards: 'Quetta and other Balochistan boards',
    href: '/boards/balochistan-board/'
  },
  { name: 'AJK Board', boards: 'Mirpur and other AJK boards', href: '/boards/ajk-board/' }
];

export const TUITION_INCLUDED = [
  '3 to 4 live online classes every week',
  'Small batch of 4 to 5 students at most',
  'Chapter-wise teaching of the prescribed board syllabus',
  'Practice questions, short tests and feedback',
  'Free first demo class before you pay',
  'Free TaleemMarkaz past papers, notes, textbooks and pairing schemes'
];

const TUITION_SUBJECT_SLUGS: Record<string, string> = {
  English: 'english',
  Urdu: 'urdu',
  Islamiat: 'islamic-studies',
  'Islamic Studies': 'islamic-studies',
  'Pakistan Studies': 'pakistan-studies',
  Mathematics: 'mathematics',
  Physics: 'physics',
  Chemistry: 'chemistry',
  Biology: 'biology',
  'Computer Science': 'computer-science'
};

/** Pairing scheme page for a Matric or Inter subject, when the page exists. */
export function tuitionPairingSchemeUrl(cls: TuitionClass, subject: string): string | null {
  if (cls.stage !== 'matric' && cls.stage !== 'intermediate') return null;
  const subjectSlug = TUITION_SUBJECT_SLUGS[subject];
  if (!subjectSlug) return null;
  return `/pairing-schemes/class-${cls.number}-${subjectSlug}/`;
}

export interface TuitionFee {
  price: number;
  priceLabel: string;
  /** Unit text for this class, e.g. 'per month for any 3 subjects'. */
  unit: string;
  /** Short label for cards and chips. */
  short: string;
  /** Full sentence about the fee for this class. */
  summary: string;
}

export function tuitionFeeForClass(classNumber: number): TuitionFee {
  if (classNumber <= 8) {
    return {
      price: TUITION_PRICE,
      priceLabel: TUITION_PRICE_LABEL,
      unit: 'per month for any 3 subjects',
      short: `${TUITION_PRICE_LABEL} / month · 3 subjects`,
      summary: `${TUITION_PRICE_LABEL} per month for a package of any 3 subjects`
    };
  }
  return {
    price: TUITION_PRICE,
    priceLabel: TUITION_PRICE_LABEL,
    unit: 'per subject per month',
    short: `${TUITION_PRICE_LABEL} / subject / month`,
    summary: `${TUITION_PRICE_LABEL} per subject per month`
  };
}

export function tuitionWhatsAppUrl(message: string): string {
  return `https://wa.me/${TUITION_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type TuitionStageSlug = 'primary' | 'middle' | 'matric' | 'intermediate';

export interface TuitionStage {
  slug: TuitionStageSlug;
  name: string;
  classesLabel: string;
  tagline: string;
  description: string;
  subjects: string[];
}

const PRIMARY_SUBJECTS = ['English', 'Urdu', 'Mathematics', 'Science', 'Islamiat', 'Computer Basics'];
const MIDDLE_SUBJECTS = ['English', 'Urdu', 'Mathematics', 'Science', 'Islamiat', 'Pakistan Studies', 'Computer Science'];
const MATRIC_SUBJECTS = [
  'English',
  'Urdu',
  'Islamiat',
  'Pakistan Studies',
  'Tarjama-tul-Quran',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science'
];
const INTER_SUBJECTS = [
  'English',
  'Urdu',
  'Islamic Studies',
  'Pakistan Studies',
  'Tarjama-tul-Quran',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Economics',
  'Statistics',
  'Principles of Accounting'
];

export const TUITION_STAGES: TuitionStage[] = [
  {
    slug: 'primary',
    name: 'Primary School',
    classesLabel: 'Class 3–5',
    tagline: 'Strong basics in reading, writing and maths.',
    description:
      'Class 3 to 5 tuition builds the base for every later class. We focus on reading fluency, clear handwriting, mental maths and simple Science ideas. Lessons move at your child’s pace with regular practice and parent feedback.',
    subjects: PRIMARY_SUBJECTS
  },
  {
    slug: 'middle',
    name: 'Middle School',
    classesLabel: 'Class 6–8',
    tagline: 'Clear concepts before Matric starts.',
    description:
      'Class 6 to 8 tuition prepares students for Matric. We cover each textbook chapter, build strong Maths and Science concepts, and give regular tests so small gaps are fixed early.',
    subjects: MIDDLE_SUBJECTS
  },
  {
    slug: 'matric',
    name: 'Matric (SSC)',
    classesLabel: 'Class 9–10',
    tagline: 'Board exam preparation with past papers and pairing schemes.',
    description:
      'Class 9 and 10 tuition follows the latest board syllabus. Students learn chapter by chapter, practise board-style questions, review pairing schemes and solve past papers under exam timing.',
    subjects: MATRIC_SUBJECTS
  },
  {
    slug: 'intermediate',
    name: 'Intermediate (HSSC / Inter)',
    classesLabel: 'Class 11–12',
    tagline: 'FSc, ICS, ICom and FA subject support.',
    description:
      'Class 11 and 12 tuition covers the Intermediate syllabus for Pre-Medical, Pre-Engineering, ICS, ICom and FA students. Teachers explain each topic, solve numericals and guide exam preparation step by step.',
    subjects: INTER_SUBJECTS
  }
];

export interface TuitionClass {
  number: number;
  slug: string;
  label: string;
  alternate: string;
  stage: TuitionStageSlug;
  stageName: string;
  level: string;
  subjects: string[];
  focus: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  helpPoints: string[];
}

const CLASS_OVERRIDES: Record<
  number,
  Pick<TuitionClass, 'alternate' | 'stage' | 'level' | 'focus' | 'seoTitle' | 'seoDescription' | 'intro' | 'helpPoints'>
> = {
  3: {
    alternate: 'Grade 3 / Year 3',
    stage: 'primary',
    level: 'Primary School',
    focus: 'Reading, writing and basic maths habits.',
    seoTitle: 'Class 3 Online Tuition in Pakistan – PKR 5,000/Month',
    seoDescription:
      'Class 3 online tuition in Pakistan for English, Urdu, Maths, Science and Islamiat. PKR 5,000 per month for any 3 subjects. 3 to 4 classes a week.',
    intro:
      'Class 3 is the year when reading, writing and basic maths habits become strong. Our Class 3 tuition gives your child patient, step-by-step support in every subject, with short practice tasks that build confidence.',
    helpPoints: [
      'Reading fluency and comprehension practice in English and Urdu',
      'Multiplication, division and simple word problems in Mathematics',
      'Basic Science ideas with everyday examples',
      'Regular practice, small tests and feedback for parents'
    ]
  },
  4: {
    alternate: 'Grade 4 / Year 4',
    stage: 'primary',
    level: 'Primary School',
    focus: 'Grammar, comprehension and problem solving.',
    seoTitle: 'Class 4 Online Tuition in Pakistan – PKR 5,000/Month',
    seoDescription:
      'Class 4 online tuition in Pakistan for English, Urdu, Maths, Science and Islamiat. Step-by-step lessons, PKR 5,000 per month for any 3 subjects.',
    intro:
      'Class 4 tuition helps students move from simple answers to full, clear sentences and longer maths problems. Every lesson revises the last topic, teaches a new skill and checks understanding with practice questions.',
    helpPoints: [
      'English grammar, sentence writing and reading comprehension',
      'Urdu grammar, translation and neat handwriting',
      'Fractions, decimals, area and word problems in Mathematics',
      'Science and Islamiat revision with question-answer practice'
    ]
  },
  5: {
    alternate: 'Grade 5 / Year 5',
    stage: 'primary',
    level: 'Primary School',
    focus: 'Readiness for middle school and Matric.',
    seoTitle: 'Class 5 Online Tuition in Pakistan – PKR 5,000/Month',
    seoDescription:
      'Class 5 online tuition in Pakistan for English, Urdu, Maths, Science and Islamiat. Clear lessons and tests, PKR 5,000 per month for any 3 subjects.',
    intro:
      'Class 5 is the bridge to middle school. Our Class 5 tuition strengthens English, Urdu, Mathematics and Science before the workload of Class 6 starts, with regular revision and simple exam-style practice.',
    helpPoints: [
      'Essay, letter and application writing in English and Urdu',
      'Percentages, averages and multi-step Mathematics problems',
      'Science topics explained with diagrams and examples',
      'Exam-style practice papers and time management tips'
    ]
  },
  6: {
    alternate: 'Grade 6 / Year 6',
    stage: 'middle',
    level: 'Middle School',
    focus: 'Strong concepts in Maths, Science and languages.',
    seoTitle: 'Class 6 Online Tuition in Pakistan – PKR 5,000/Month',
    seoDescription:
      'Class 6 online tuition in Pakistan for English, Urdu, Maths, Science, Islamiat, Pakistan Studies and Computer Science. PKR 5,000 per month for any 3 subjects.',
    intro:
      'Class 6 brings new subjects and a longer syllabus. Our Class 6 tuition helps students organise their study, understand each chapter and answer questions in the correct format from the first term.',
    helpPoints: [
      'Chapter-wise notes and clear explanations for every subject',
      'Mathematics practice with step-by-step solutions',
      'Science concepts linked to daily life and simple experiments',
      'Weekly tests and a simple study timetable'
    ]
  },
  7: {
    alternate: 'Grade 7 / Year 7',
    stage: 'middle',
    level: 'Middle School',
    focus: 'Consistent study habits and chapter tests.',
    seoTitle: 'Class 7 Online Tuition in Pakistan – PKR 5,000/Month',
    seoDescription:
      'Class 7 online tuition in Pakistan for English, Urdu, Maths, Science, Islamiat, Pakistan Studies and Computer Science. PKR 5,000 per month for any 3 subjects.',
    intro:
      'Class 7 tuition keeps students consistent through the middle years. We cover each chapter in detail, fix weak areas from earlier classes and give regular tests so results improve before Class 8.',
    helpPoints: [
      'Grammar, comprehension and creative writing practice',
      'Algebra, geometry and problem-solving in Mathematics',
      'Physics, Chemistry and Biology topics from the Science book',
      'Short tests after each chapter with clear feedback'
    ]
  },
  8: {
    alternate: 'Grade 8 / Year 8',
    stage: 'middle',
    level: 'Middle School',
    focus: 'Complete preparation for Matric in Class 9.',
    seoTitle: 'Class 8 Online Tuition in Pakistan – PKR 5,000/Month',
    seoDescription:
      'Class 8 online tuition in Pakistan for English, Urdu, Maths, Science, Islamiat, Pakistan Studies and Computer Science. PKR 5,000 per month for any 3 subjects.',
    intro:
      'Class 8 is the last year before Matric. Our Class 8 tuition completes the middle-school syllabus and builds the study skills students need for Class 9, including note making, revision and timed practice.',
    helpPoints: [
      'Full syllabus coverage with revision before exams',
      'Maths and Science problem practice at exam level',
      'Board-style question practice for written answers',
      'A clear revision plan for the final term'
    ]
  },
  9: {
    alternate: '9th Class / SSC Part I',
    stage: 'matric',
    level: 'Matriculation (SSC Part I)',
    focus: 'Matric Part I chapters, pairing schemes and past papers.',
    seoTitle: 'Class 9 Online Tuition in Pakistan (Matric Part I) | PKR 5,000',
    seoDescription:
      'Class 9 online tuition in Pakistan for all Matric subjects. Chapter-wise lessons, pairing scheme guidance and past papers. PKR 5,000 per subject per month.',
    intro:
      'Class 9 is the first year of Matric. Our Class 9 tuition covers every subject chapter by chapter, explains the board paper pattern and starts past-paper practice early, so students enter the exam year with confidence.',
    helpPoints: [
      'Complete Class 9 syllabus coverage for all Matric subjects',
      'Board paper pattern and pairing scheme walkthrough',
      'Short questions, long questions and MCQs practice',
      'Monthly tests and past-paper practice with feedback'
    ]
  },
  10: {
    alternate: '10th Class / SSC Part II',
    stage: 'matric',
    level: 'Matriculation (SSC Part II)',
    focus: 'Final Matric board exam training and revision.',
    seoTitle: 'Class 10 Online Tuition in Pakistan (Matric Part II) | PKR 5,000',
    seoDescription:
      'Class 10 online tuition in Pakistan for all Matric subjects. Board exam preparation, pairing schemes and past papers. PKR 5,000 per subject per month.',
    intro:
      'Class 10 is the final Matric year. Our Class 10 tuition focuses on the board exam: completing the syllabus on time, revising high-weight chapters, practising past papers and improving answer presentation and speed.',
    helpPoints: [
      'Full Class 10 syllabus with a term-wise plan',
      'Most repeated questions and important topics from past papers',
      'Timed practice with full book and half book tests',
      'Guidance on answer writing, marks and exam time'
    ]
  },
  11: {
    alternate: '1st Year / HSSC Part I',
    stage: 'intermediate',
    level: 'Intermediate (HSSC Part I)',
    focus: 'Inter Part I concepts for FSc, ICS, ICom and FA.',
    seoTitle: 'Class 11 Online Tuition in Pakistan (1st Year Inter) | PKR 5,000',
    seoDescription:
      'Class 11 online tuition in Pakistan for FSc, ICS, ICom and FA subjects. Concept-based lessons, numericals and past papers. PKR 5,000 per subject per month.',
    intro:
      'Class 11 is the first year of Intermediate. Our Class 11 tuition builds strong subject foundations for FSc, ICS, ICom and FA students, with clear explanations, worked numericals and regular topic tests.',
    helpPoints: [
      'Concept-first lessons for Physics, Chemistry, Biology and Maths',
      'Step-by-step numerical practice and exercise solutions',
      'English, Urdu and Islamic Studies answer writing',
      'Frequent tests and a revision plan for the annual exam'
    ]
  },
  12: {
    alternate: '2nd Year / HSSC Part II',
    stage: 'intermediate',
    level: 'Intermediate (HSSC Part II)',
    focus: 'Inter Part II board exam preparation.',
    seoTitle: 'Class 12 Online Tuition in Pakistan (2nd Year Inter) | PKR 5,000',
    seoDescription:
      'Class 12 online tuition in Pakistan for FSc, ICS, ICom and FA subjects. Complete syllabus revision, past papers and timed tests. PKR 5,000 per subject per month.',
    intro:
      'Class 12 is the final Intermediate year. Our Class 12 tuition completes the syllabus, revises key chapters and gives regular practice with past papers and timed tests so students walk into the board exam ready.',
    helpPoints: [
      'Complete Class 12 syllabus with focused revision',
      'Important questions and repeated MCQs from past papers',
      'Full book and half book tests under exam timing',
      'Answer presentation tips to score higher marks'
    ]
  }
};

export const TUITION_CLASSES: TuitionClass[] = Array.from({ length: 10 }, (_, index) => {
  const number = index + 3;
  const override = CLASS_OVERRIDES[number];
  const stage = TUITION_STAGES.find((s) => s.slug === override.stage)!;
  return {
    number,
    slug: `class-${number}`,
    label: `Class ${number}`,
    stageName: stage.name,
    subjects: stage.subjects,
    ...override
  };
});

export function getTuitionClass(slug: string): TuitionClass | undefined {
  return TUITION_CLASSES.find((c) => c.slug === slug);
}

export function classesForStage(stage: TuitionStageSlug): TuitionClass[] {
  return TUITION_CLASSES.filter((c) => c.stage === stage);
}

export function tuitionClassWhatsAppUrl(cls: TuitionClass): string {
  return tuitionWhatsAppUrl(
    `Assalam-o-Alaikum, I am interested in ${cls.label} tuition. Please share the details.`
  );
}

export const TUITION_FEATURES = [
  {
    title: 'Qualified subject teachers',
    description: 'Each teacher knows the board syllabus and explains topics in simple words.'
  },
  {
    title: 'Live online classes',
    description: 'Attend live online classes on your phone or computer with a fixed weekly timetable.'
  },
  {
    title: '3 to 4 classes every week',
    description: 'Every student gets 3 to 4 classes per week at a fixed, regular time.'
  },
  {
    title: 'Small batch of 4 to 5 students',
    description: 'A batch has 4 to 5 students at most, so every student gets attention.'
  },
  {
    title: 'Chapter-wise plan',
    description: 'Every subject starts with a clear plan, so the whole syllabus is covered before exams.'
  },
  {
    title: 'Past paper practice and tests',
    description: 'Matric and Inter students solve past papers and pairing schemes. Short tests show progress.'
  }
];

export const TUITION_STEPS = [
  {
    title: 'Send a message',
    description: 'Contact us on WhatsApp or call. Tell us the class and the subjects you want.'
  },
  {
    title: 'Book a free demo class',
    description: 'Meet the teacher in a free demo class. See how the lessons feel before you pay.'
  },
  {
    title: 'Choose subjects and timing',
    description: 'Pick one or more subjects and a slot that suits your daily routine.'
  },
  {
    title: 'Start regular classes',
    description:
      'Class 3 to 8: PKR 5,000 per month for any 3 subjects. Class 9 to 12: PKR 5,000 per subject per month. Classes start as soon as you are ready.'
  }
];

export const TUITION_BOARDS_NOTE =
  'We teach the prescribed syllabus for Punjab BISEs (Lahore, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Bahawalpur, D.G. Khan, Sahiwal), Federal Board (FBISE), Sindh, KPK, Balochistan and AJK boards. Tell us your board when you book the demo class.';

export const TUITION_FAQS = [
  {
    q: 'What is the tuition fee?',
    a: 'For Class 3 to Class 8, the fee is PKR 5,000 per month for a package of any 3 subjects of your choice. For Class 9 to Class 12 (Matric and Inter), the fee is PKR 5,000 per subject per month.'
  },
  {
    q: 'How many classes does a student get in a week?',
    a: 'Every student gets 3 to 4 classes per week. The days and times are fixed with the teacher when classes start.'
  },
  {
    q: 'How many students are in one batch?',
    a: 'A batch has 4 to 5 students at most. This small size lets the teacher give attention to every student in the class.'
  },
  {
    q: 'Which classes do you teach?',
    a: 'We teach Class 3 to Class 12. This includes primary classes (3 to 5), middle classes (6 to 8), Matric (Class 9 and 10) and Intermediate (Class 11 and 12) for FSc, ICS, ICom and FA.'
  },
  {
    q: 'Is the tuition online?',
    a: 'Yes. All classes are live online classes. Students can join from any city in Pakistan with a phone or computer and an internet connection. Teachers answer questions in real time.'
  },
  {
    q: 'Which education boards do you cover?',
    a: TUITION_BOARDS_NOTE
  },
  {
    q: 'Is there a free demo class?',
    a: 'Yes. First, book a free demo class on WhatsApp. You can see the teacher’s style and ask questions. Then decide if you want to start regular classes.'
  },
  {
    q: 'How do I book a class?',
    a: `Send a WhatsApp message to ${TUITION_PHONE_DISPLAY} or call the same number. Tell us the class and the subjects you want. We will reply with available times and a free demo class slot.`
  },
  {
    q: 'Can I choose my subjects?',
    a: 'Yes. For Class 3 to Class 8, the PKR 5,000 monthly fee is a package of any 3 subjects of your choice. For Class 9 to Class 12, the fee is per subject per month, so you can take one subject or more.'
  },
  {
    q: 'Do you help with board exam preparation for Matric and Inter?',
    a: 'Yes. Matric and Inter classes cover the full syllabus, important questions, pairing schemes, past papers and timed practice. We also share free notes and past papers on TaleemMarkaz.'
  },
  {
    q: 'Do you offer home tuition?',
    a: 'No. TaleemMarkaz offers live online tuition only. We do not offer home tuition. Students join from any city in Pakistan with a phone or computer and an internet connection.'
  },
  {
    q: 'Which cities can students join from?',
    a: 'Students from Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Mirpur and every other city in Pakistan can join our live online classes.'
  },
  {
    q: 'What is included in the monthly fee?',
    a: 'Every plan includes 3 to 4 live online classes each week, a small batch of 4 to 5 students at most, chapter-wise teaching of the board syllabus, practice questions, short tests and feedback. The first demo class is free.'
  },
  {
    q: 'Can my child take more than 3 subjects in Class 3 to 8?',
    a: 'The PKR 5,000 monthly package covers any 3 subjects of your choice for Class 3 to 8. Tell us on WhatsApp if your child needs more subjects and we will share the options.'
  }
];

/** FAQ items for one class page, built from the shared FAQ list. */
export function classFaqs(cls: TuitionClass): { q: string; a: string }[] {
  const fee = tuitionFeeForClass(cls.number);
  const examTip =
    cls.stage === 'matric'
      ? 'Board exam practice includes pairing schemes, past papers and timed model papers for Matric.'
      : cls.stage === 'intermediate'
        ? 'Board exam preparation includes past papers, important questions and timed tests for Intermediate.'
        : 'The focus is strong basics, regular practice and school test preparation.';
  const feeAnswer =
    cls.number <= 8
      ? `${cls.label} tuition costs PKR 5,000 per month. This monthly fee is a package of any 3 subjects of your choice. Each student gets 3 to 4 classes per week in a small batch of 4 to 5 students.`
      : `${cls.label} tuition costs PKR 5,000 per subject per month. You can take one subject or more. Each student gets 3 to 4 classes per week in a small batch of 4 to 5 students.`;
  const subjectAnswer =
    cls.number <= 8
      ? `${cls.label} tuition covers ${cls.subjects.join(', ')}. Choose any 3 of these subjects for the PKR 5,000 monthly package.`
      : `${cls.label} tuition covers ${cls.subjects.join(', ')}. Tell us the subject list when you book, and we will match a teacher for each subject.`;
  return [
    {
      q: `How much does ${cls.label} tuition cost?`,
      a: feeAnswer
    },
    {
      q: `Which subjects do you teach in ${cls.label}?`,
      a: subjectAnswer
    },
    {
      q: `Is ${cls.label} tuition online?`,
      a: `Yes. ${cls.label} classes are live online classes, so you can join from any city in Pakistan. You can ask questions in real time and get practice work after each class.`
    },
    {
      q: `How do you help with ${cls.label} exams?`,
      a: `${examTip} Short tests after each chapter show what needs revision before the school or board exam.`
    },
    {
      q: `How many classes per week are there in ${cls.label} tuition?`,
      a: `Each student gets 3 to 4 classes per week. A batch has 4 to 5 students at most. The fee is ${fee.summary}.`
    },
    {
      q: `Do you offer home tuition for ${cls.label}?`,
      a: `No. ${cls.label} tuition is online only. All classes are live online classes, so your child can join from any city in Pakistan. We do not offer home tuition.`
    },
    {
      q: `Which boards does ${cls.label} tuition cover?`,
      a: `We teach the prescribed syllabus for Punjab BISEs, Federal Board (FBISE), Sindh, KPK, Balochistan and AJK boards. Tell us your board when you book the demo class.`
    },
    {
      q: `Can we try a free demo class for ${cls.label}?`,
      a: `Yes. Book a free demo class for ${cls.label} on WhatsApp at ${TUITION_PHONE_DISPLAY} or call the same number. Meet the teacher and see how the class works before you pay.`
    },
    ...TUITION_FAQS.filter((faq) =>
      ['Is there a free demo class?', 'How do I book a class?'].includes(faq.q)
    )
  ];
}
