interface NetlifyEvent {
  headers: Record<string, string | undefined>;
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

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /.netlify/functions/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
  ].join('\n');

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
    body,
  };
}
