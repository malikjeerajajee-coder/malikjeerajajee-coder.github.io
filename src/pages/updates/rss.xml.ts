import type { APIRoute } from 'astro';
import { SORTED_UPDATES, CATEGORY_LABELS } from '@/data/updates';

const siteUrl = 'https://taleemmarkaz.com';

const escapeXml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] as string)
  );

export const GET: APIRoute = () => {
  const latestDate = SORTED_UPDATES[0]?.date ?? '2026-12-18';
  const latestDateISO = new Date(latestDate).toUTCString();

  const items = SORTED_UPDATES.map((u) => {
    const link = u.link ? `${siteUrl}${u.link}` : `${siteUrl}/updates/#${u.slug}`;
    const pubDate = new Date(u.date).toUTCString();
    const category = CATEGORY_LABELS[u.category];
    return `    <item>
      <title>${escapeXml(u.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${siteUrl}/updates/#${u.slug}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(category)}</category>
      <description>${escapeXml(u.description)}</description>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>TaleemMarkaz Updates & Exam News</title>
    <link>${siteUrl}/updates/</link>
    <description>Every new past paper, textbook, notes page, feature, and Pakistani board exam notification.</description>
    <language>en-pk</language>
    <lastBuildDate>${latestDateISO}</lastBuildDate>
    <atom:link href="${siteUrl}/updates/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};