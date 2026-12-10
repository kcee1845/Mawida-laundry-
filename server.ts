import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  getAllSitemapRoutes,
  resolveAnyRoute,
  type ResolvedRoute,
} from './src/data/mawidaData.ts';
import {
  buildStructuredDataGraph,
  getCanonicalUrl,
  getSocialImageUrl,
} from './src/data/seoSchema.ts';

import {
  dispatchEnquiryEmail,
  enquiryReceipt,
  parseEnquiry,
  type StoredEnquiry,
} from './server/enquiries.ts';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

let writeQueue: Promise<void> = Promise.resolve();

async function appendEnquiry(record: StoredEnquiry): Promise<void> {
  const task = writeQueue.then(async () => {
    if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
      throw new Error('Invalid storage path configuration.');
    }
    await fs.mkdir(DATA_DIR, { recursive: true });

    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code !== 'ENOENT') {
        throw err;
      }
    }

    existing.push(record);
    const tmpFile = path.resolve(
      DATA_DIR,
      `enquiries.${crypto.randomBytes(6).toString('hex')}.tmp`
    );
    if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
      throw new Error('Invalid temporary storage path.');
    }
    await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
    await fs.rename(tmpFile, ENQUIRIES_FILE);
  });

  writeQueue = task.catch(() => undefined);
  return task;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_ENQUIRIES_PER_WINDOW = 10;
const enquiryRateMap = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (enquiryRateMap.get(clientKey) || []).filter((ts) => ts > windowStart);
  if (recent.length >= MAX_ENQUIRIES_PER_WINDOW) {
    enquiryRateMap.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  enquiryRateMap.set(clientKey, recent);

  if (enquiryRateMap.size > 500) {
    for (const [key, timestamps] of enquiryRateMap.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        enquiryRateMap.delete(key);
      } else {
        enquiryRateMap.set(key, active);
      }
    }
  }
  return false;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '32kb' }));
  app.use((err: unknown, _req: Request, res: Response, next: express.NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ error: 'Invalid JSON request payload.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    try {
      const clientKey = req.ip || 'unknown';
      if (isRateLimited(clientKey)) {
        res.status(429).json({
          error:
            'Too many enquiries submitted in a short period. Please wait a few minutes or call 078 981 0972 directly.',
        });
        return;
      }

      const parsed = parseEnquiry(req.body);
      if ('error' in parsed) {
        res.status(400).json(parsed);
        return;
      }

      const { record } = parsed;
      try {
        record.emailDispatched = await dispatchEnquiryEmail(record);
      } catch (mailErr) {
        console.error('SMTP delivery error (record still saved):', mailErr);
      }

      await appendEnquiry(record);
      res.status(201).json(enquiryReceipt(record));
    } catch (error) {
      console.error('Failed to save enquiry:', error);
      res.status(500).json({
        error: 'We could not save your enquiry right now. Please call 078 981 0972 directly.',
      });
    }
  });

  const resolveOrigin = (req: Request): string => {
    const envUrl = process.env.APP_URL;
    if (envUrl && envUrl !== 'MY_APP_URL') {
      try {
        const parsed = new URL(envUrl);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          return parsed.origin;
        }
      } catch {
        // Fallback to validated request host
      }
    }
    const rawHost = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
    const safeHost = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost) ? rawHost : `localhost:${PORT}`;
    const rawProto = req.get('x-forwarded-proto') || req.protocol || 'http';
    const safeProto = rawProto === 'https' ? 'https' : 'http';
    return `${safeProto}://${safeHost}`;
  };

  const escapeHtml = (value: string): string =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const injectRouteSeoHtml = (
    html: string,
    resolved: ResolvedRoute,
    origin: string
  ): string => {
    const meta = resolved.meta;
    const canonicalUrl = getCanonicalUrl(resolved.pathname, origin);
    const socialImageUrl = getSocialImageUrl(origin);
    const jsonLd = JSON.stringify(
      buildStructuredDataGraph(resolved.pathname, origin)
    ).replace(/</g, '\\u003c');

    const replaceMeta = (
      source: string,
      pattern: RegExp,
      replacement: string
    ): string => (pattern.test(source) ? source.replace(pattern, replacement) : source);

    let out = html;
    out = replaceMeta(out, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
    out = replaceMeta(
      out,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`
    );
    out = replaceMeta(
      out,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(meta.ogTitle)}" />`
    );
    out = replaceMeta(
      out,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(meta.ogDescription)}" />`
    );
    out = replaceMeta(
      out,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(socialImageUrl)}" />`
    );
    out = replaceMeta(
      out,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(meta.ogTitle)}" />`
    );
    out = replaceMeta(
      out,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(meta.ogDescription)}" />`
    );
    out = replaceMeta(
      out,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(socialImageUrl)}" />`
    );

    const extraHeadTags = [
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
      `<script id="mawida-jsonld" type="application/ld+json">${jsonLd}</script>`,
    ].join('\n    ');

    return out.replace('</head>', `    ${extraHeadTags}\n  </head>`);
  };

  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    res.type('text/plain; charset=utf-8').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${origin}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    const today = new Date().toISOString().split('T')[0];

    const urlEntries = getAllSitemapRoutes()
      .map((entry) => {
        const loc = escapeHtml(getCanonicalUrl(entry.path, origin));
        return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    const routePaths = getAllSitemapRoutes().map((r) => r.path);
    app.get(routePaths, async (req: Request, res: Response, next: express.NextFunction) => {
      try {
        const templatePath = path.resolve(process.cwd(), 'index.html');
        const rawHtml = await fs.readFile(templatePath, 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const resolved = resolveAnyRoute(req.path);
        const origin = resolveOrigin(req);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(
          injectRouteSeoHtml(transformed, resolved, origin)
        );
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', async (req: Request, res: Response) => {
      const distIndex = await fs.readFile(path.resolve(distDir, 'index.html'), 'utf8');
      const resolved = resolveAnyRoute(req.path);
      const origin = resolveOrigin(req);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(
        injectRouteSeoHtml(distIndex, resolved, origin)
      );
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mawida Laundry server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
