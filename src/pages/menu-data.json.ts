import type { APIRoute } from 'astro';
import { MENU_CLASSES } from '@/data/menu-flow';

/**
 * Compact class -> board -> subject -> resource data for the Browse menu.
 * The page also embeds this data, so the menu does not need this file.
 * It stays here for pages that are already open from an older deploy.
 */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(MENU_CLASSES), {
    headers: { 'Content-Type': 'application/json' }
  });
