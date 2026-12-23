import type { APIRoute } from 'astro';
import { MEGA_MENU } from '@/data/navigation';

/**
 * Compact class -> board -> subject -> resource data for the Browse menu.
 * The menu loads this file only when the user opens it, so pages stay small.
 */
const CLASS_NUMBERS = [9, 10, 11, 12] as const;

const FLOW = CLASS_NUMBERS.map((number) => {
  const classSlug = `class-${number}`;
  const boards = MEGA_MENU.map((board) => {
    const cls = board.classes.find((item) => item.slug === classSlug);
    return {
      title: board.title,
      slug: board.slug,
      href: board.href,
      regionName: board.regionName,
      subjects: cls?.subjects ?? []
    };
  });
  return { title: `Class ${number}`, slug: classSlug, boards };
});

export const GET: APIRoute = () =>
  new Response(JSON.stringify(FLOW), {
    headers: { 'Content-Type': 'application/json' }
  });
