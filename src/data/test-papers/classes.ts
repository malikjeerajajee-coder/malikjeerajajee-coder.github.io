import type { TPClass } from './types';
import { class9 } from './class-9';
import { class10 } from './class-10';

/**
 * Test paper classes, in display order.
 *
 * To add Class 11 or Class 12 later, add the data folder, create the class
 * object there, and add it to this list. The hub, class hub and subject pages
 * build themselves from this list.
 */
export const TEST_PAPER_CLASSES: TPClass[] = [class9, class10];

export const TP_HUB_UPDATED = '2026-12-21';
export const TP_HUB_UPDATED_LABEL = '21 December 2026';

export function getTPClass(slug: string): TPClass | undefined {
  return TEST_PAPER_CLASSES.find((c) => c.slug === slug);
}

export function getTPSubject(cls: TPClass, slug: string): TPClass['subjects'][number] | undefined {
  return cls.subjects.find((s) => s.slug === slug);
}
