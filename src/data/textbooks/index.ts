/**
 * Barrel for the textbooks data layer.
 *
 * Bridges legacy shapes in `./boards` (which still use `freshUpdates` and
 * stale type imports from an older types file) with the current contracts
 * in `./types` (which expect `freshUpdates2026`).
 *
 * Re-exports:
 *   - TEXTBOOK_BOARDS  (normalized to the current TextbookBoard shape)
 *   - TEXTBOOK_GRADES  (re-exported as-is)
 *   - textbooks        (derived from the registry — single source of truth)
 *   - getBooksForBoard (helper used by the /textbooks/ hub)
 */
import type { TextbookBoard } from './types';
import {
  TEXTBOOK_BOARDS as RAW_BOARDS,
  TEXTBOOK_GRADES
} from './boards';
import { ALL_BOOKS } from './registry';

type RawBoard = Omit<TextbookBoard, 'freshUpdates2026'> & {
  freshUpdates?: string[];
  freshUpdates2026?: string[];
};

export const TEXTBOOK_BOARDS: TextbookBoard[] = (
  RAW_BOARDS as unknown as RawBoard[]
).map((b) => ({
  ...b,
  freshUpdates2026: b.freshUpdates2026 ?? b.freshUpdates ?? []
}));

export { TEXTBOOK_GRADES };

/**
 * Flat list of books for the /textbooks/ hub page.
 * Derived from the registry so it stays in sync as books are added.
 */
export const textbooks = ALL_BOOKS.map((b) => ({
  boardSlug: b.boardSlug,
  subjectSlug: b.subjectSlug,
  gradeNumber: b.gradeNumber,
  slug: b.slug,
  title: b.title
}));

export function getBooksForBoard(boardSlug: string) {
  if (!Array.isArray(textbooks)) return [];
  return textbooks.filter((b) => b.boardSlug === boardSlug);
}
