import { getAllSitemapRoutes } from '../../src/data/mawidaData.ts';
import { getCanonicalUrl } from '../../src/data/seoSchema.ts';

interface NetlifyEvent {
  headers: Record<string, string | undefined>;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveNetlifyOrigin(headers: Record<string, string | undefined>): string {
  const siteUrl = process.env.URL || process.env.APP_URL;
  if (siteUrl && siteUrl !== 'MY_APP_URL') {
    try {
      return new URL(siteUrl).origin;
    } catch {
      // fallback to request host
    }
  }
  const rawHost = headers['x-forwarded-host'] || headers.host || 'localhost';
  const safeHost = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost) ? rawHost : 'localhost';
  const proto = headers['x-forwarded-proto'] === 'http' ? 'http' : 'https';
  return `${proto}://${safeHost}`;
}

export async function handler(event: NetlifyEvent) {
  const origin = resolveNetlifyOrigin(event.headers || {});
  const today = new Date().toISOString().split('T')[0];

  const urlEntries = getAllSitemapRoutes()
    .map((entry) => {
      const loc = escapeXml(getCanonicalUrl(entry.path, origin));
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`;

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
    body: xml,
  };
}
