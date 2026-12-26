// Shared rules for old taleemmarkaz.com URLs that should return 410 Gone.
// Used by the Cloudflare Pages Function (functions/[[path]].js) and by the
// guard/test scripts in scripts/.

// Region folder names that are current (live) past-paper hubs.
const CURRENT_REGIONS = new Set([
  'ajk',
  'balochistan',
  'federal',
  'gilgit-baltistan',
  'kpk',
  'private',
  'punjab',
  'sindh',
]);

// Old URL prefixes (singular/old shapes) that no longer exist on the site.
const OLD_EXACT = new Set([
  '/board',
  '/class',
  '/results',
  '/gazettes',
  '/textbook',
]);

const OLD_PREFIXES = [
  '/board/',
  '/class/',
  '/results/',
  '/gazettes/',
  '/textbook/',
];

// Returns true when the pathname should respond with 410 Gone.
export function isGone(pathname) {
  let p = pathname || '/';
  if (!p.startsWith('/')) p = '/' + p;

  // Old flat past-paper URLs, e.g. /past-papers/islamiat-9-federal-2026
  // Current past-paper URLs are /past-papers/<region>/... so a single segment
  // that is not a known region folder is an old flat slug.
  const flat = p.match(/^\/past-papers\/([^/]+)\/?$/);
  if (flat && !CURRENT_REGIONS.has(flat[1])) {
    return true;
  }

  // Exact old hubs without a trailing slash.
  const noSlash = p.replace(/\/+$/, '') || '/';
  if (OLD_EXACT.has(noSlash)) {
    return true;
  }

  // Old prefixed shapes.
  for (const prefix of OLD_PREFIXES) {
    if (p.startsWith(prefix)) {
      return true;
    }
  }

  return false;
}

export const GONE_PREFIXES = OLD_PREFIXES;
export const GONE_EXACT = [...OLD_EXACT];