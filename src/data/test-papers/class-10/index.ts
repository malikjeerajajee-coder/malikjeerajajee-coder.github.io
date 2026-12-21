import type { TPClass, TPSubject } from '../types';
import { physics } from './physics';
import { chemistry } from './chemistry';
import { biology } from './biology';
import { mathematics } from './mathematics';
import { computerScience } from './computer-science';
import { english } from './english';
import { urdu } from './urdu';
import { pakistanStudies } from './pakistan-studies';
import { tarjamaTulQuran } from './tarjama-tul-quran';

export const CLASS10_SUBJECTS: TPSubject[] = [
  physics,
  chemistry,
  biology,
  mathematics,
  computerScience,
  english,
  urdu,
  pakistanStudies,
  tarjamaTulQuran
];

export const class10: TPClass = {
  number: 10,
  slug: 'class-10',
  label: 'Class 10',
  ordinal: '10th Class',
  gradeLabel: 'Grade 10',
  level: 'SSC Part II',
  sourceBase: 'https://waqasnawaz.org/tp/10/',
  sourcePage: 'https://waqasnawaz.org/test-papers/10th-class/',
  pdfVersion: '20261208a',
  updated: '2026-12-21',
  updatedLabel: '21 December 2026',
  heroNote:
    'PECTAA test papers for 10th Class, aligned with the Smart Syllabus 2027. Choose your subject to see every chapter-wise test, the two-chapter test, the half-book and full-book papers and the term assessments, each as its own PDF.',
  subjects: CLASS10_SUBJECTS
};
