import type { APIRoute } from 'astro';
import {
  NAV_CLASSES,
  NAV_PAIRING_COLUMNS,
  NAV_TEST_SERIES_COLUMNS,
  NAV_PAST_PAPER_REGIONS,
  NAV_TEXTBOOK_BOARDS,
  NAV_TEXTBOOKS,
  NAV_TOOLS,
  NAV_QUICK_LINKS
} from '@/data/navigation';
import { NAV_PAST_PAPER_TREE, NAV_TOOL_GROUPS } from '@/data/sidebar-tree';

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
      textbooks: NAV_TEXTBOOKS,
      tools: NAV_TOOLS,
      quickLinks: NAV_QUICK_LINKS,
      pastPaperTree: NAV_PAST_PAPER_TREE,
      toolGroups: NAV_TOOL_GROUPS
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );
