import type { APIRoute } from 'astro';
import {
  NAV_CLASSES,
  NAV_PAIRING_COLUMNS,
  NAV_TEST_SERIES_COLUMNS,
  NAV_PAST_PAPER_REGIONS,
  NAV_TEXTBOOK_BOARDS,
  NAV_TOOLS,
  NAV_QUICK_LINKS
} from '@/data/navigation';

/**
 * One shared navigation payload for the header menus, sidebar tree and search.
 * Generated once at build time, so pages stay small and the browser caches it.
 */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      classes: NAV_CLASSES,
      pairing: NAV_PAIRING_COLUMNS,
      testSeries: NAV_TEST_SERIES_COLUMNS,
      regions: NAV_PAST_PAPER_REGIONS,
      textbookBoards: NAV_TEXTBOOK_BOARDS,
      tools: NAV_TOOLS,
      quickLinks: NAV_QUICK_LINKS
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );
