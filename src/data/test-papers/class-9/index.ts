import type { TPClass, TPSubject } from '../types';
import { physics } from './physics';
import { chemistry } from './chemistry';
import { biology } from './biology';
import { mathematics } from './mathematics';
import { computerScience } from './computer-science';
import { english } from './english';
import { urdu } from './urdu';
import { islamiat } from './islamiat';
import { tarjamaTulQuran } from './tarjama-tul-quran';

export const CLASS9_SUBJECTS: TPSubject[] = [
  physics,
  chemistry,
  biology,
  mathematics,
  computerScience,
  english,
  urdu,
  islamiat,
  tarjamaTulQuran
];

export const class9: TPClass = {
  number: 9,
  slug: 'class-9',
  label: 'Class 9',
  ordinal: '9th Class',
  gradeLabel: 'Grade 9',
  level: 'SSC Part I',
  sourceBase: 'https://waqasnawaz.org/tp/9/',
  sourcePage: 'https://waqasnawaz.org/test-papers/9th-class/',
  pdfVersion: '20261218a',
  updated: '2026-12-18',
  updatedLabel: '18 December 2026',
  heroNote:
    'PECTAA test papers for 9th Class, aligned with the Smart Syllabus 2027. Choose your subject to see every chapter-wise test, the two-chapter test, the half-book and full-book papers and the term assessments, each as its own PDF.',
  subjects: CLASS9_SUBJECTS
};
