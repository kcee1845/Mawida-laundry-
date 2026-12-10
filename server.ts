import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';
import {
  BUSINESS,
  getAllSitemapRoutes,
  resolveAnyRoute,
  type ResolvedRoute,
} from './src/data/mawidaData.ts';
import {
  buildStructuredDataGraph,
  getCanonicalUrl,
  getSocialImageUrl,
} from './src/data/seoSchema.ts';

const GENERAL_EMAIL = process.env.GENERAL_EMAIL || BUSINESS.emails.general;
const QUOTATIONS_EMAIL = process.env.QUOTATIONS_EMAIL || BUSINESS.emails.quotations;

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

const ALLOWED_SERVICES = new Set([
  'Dry Cleaning',
  'Wash & Iron',
  'Wash & Fold',
  'Tailoring & Alterations',
  'Clothing Dyeing',
  'Sneaker Cleaning',
  'Carpet Cleaning',
  'Shoe Stretching',
  'Commercial Laundry',
]);

const ALLOWED_INDUSTRIES = new Set([
  'Film & Media Production',
  'Hotels & Hospitality',
  'Restaurants',
  'Hospitals & Healthcare',
  'Other Businesses',
]);

const ALLOWED_FREQUENCIES = new Set([
  'Daily',
  'Weekly',
  'Fortnightly',
  'Monthly',
  'Once-off',
  'Custom arrangement',
]);

export interface StoredEnquiry {
  id: string;
  mode: 'general' | 'commercial';
  inquiryType: 'quote' | 'inquiry';
  routedTo: string;
  contactName: string;
  companyName?: string;
  phone: string;
  email?: string;
  customerType?: 'Individual' | 'Business';
  industry?: string;
  estimatedVolume?: string;
  preferredTurnaround?: string;
  frequency?: string;
  services: string[];
  notes?: string;
  emailDispatched?: boolean;
  createdAt: string;
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanMultilineText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15 && /^[+\d\s()-]+$/.test(phone);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

function generateReferenceId(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
    now.getUTCDate()
  ).padStart(2, '0')}`;
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `MWD-${datePart}-${randomPart}`;
}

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

async function dispatchEnquiryEmail(record: StoredEnquiry): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const fromAddress = (process.env.SMTP_FROM || user).replace(/[\r\n]/g, '');

  const transporter = nodemailer.createTransport({
    host,
    port: Number.isFinite(port) ? port : 587,
    secure,
    auth: { user, pass },
  });

  const safeSubjectType =
    record.inquiryType === 'inquiry'
      ? 'General Inquiry'
      : record.mode === 'commercial'
        ? 'Commercial Quote Request'
        : 'Laundry Quote Request';

  const safeContact = record.contactName.replace(/[\r\n]/g, ' ');
  const lines = [
    `Reference: ${record.id}`,
    `Category: ${safeSubjectType}`,
    `Routed To: ${record.routedTo}`,
    ...(record.companyName ? [`Company: ${record.companyName}`] : []),
    `Contact: ${record.contactName}`,
    `Telephone: ${record.phone}`,
    ...(record.email ? [`Customer Email: ${record.email}`] : []),
    ...(record.customerType ? [`Customer Type: ${record.customerType}`] : []),
    ...(record.industry ? [`Industry: ${record.industry}`] : []),
    ...(record.frequency ? [`Frequency: ${record.frequency}`] : []),
    ...(record.estimatedVolume ? [`Estimated Volume: ${record.estimatedVolume}`] : []),
    ...(record.preferredTurnaround
      ? [`Preferred Turnaround: ${record.preferredTurnaround}`]
      : []),
    ...(record.services.length > 0 ? [`Services: ${record.services.join(', ')}`] : []),
    ...(record.notes ? [`Notes:\n${record.notes}`] : []),
    `Submitted At: ${record.createdAt}`,
  ];

  await transporter.sendMail({
    from: `"Mawida Website" <${fromAddress}>`,
    to: record.routedTo,
    ...(record.email ? { replyTo: record.email.replace(/[\r\n]/g, '') } : {}),
    subject: `[${record.id}] ${safeSubjectType} — ${safeContact}`,
    text: lines.join('\n'),
  });

  return true;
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

      const body = req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        res.status(400).json({ error: 'Invalid enquiry payload.' });
        return;
      }

      const mode = body.mode === 'commercial' ? 'commercial' : body.mode === 'general' ? 'general' : null;
      if (!mode) {
        res.status(400).json({ error: 'Enquiry mode must be general or commercial.' });
        return;
      }

      const inquiryType: 'quote' | 'inquiry' =
        mode === 'general' && body.inquiryType === 'inquiry' ? 'inquiry' : 'quote';
      const routedTo = inquiryType === 'inquiry' ? GENERAL_EMAIL : QUOTATIONS_EMAIL;

      const contactName = cleanText(body.contactName, 120);
      const companyName = cleanText(body.companyName, 140);
      const phone = cleanText(body.phone, 40);
      const email = cleanText(body.email, 160);
      const notes = cleanMultilineText(body.notes, 1500);

      const fieldErrors: Record<string, string> = {};

      if (mode === 'commercial' && !companyName) {
        fieldErrors.companyName = 'Company name is required.';
      }
      if (!contactName) {
        fieldErrors.contactName =
          mode === 'commercial' ? 'Contact person is required.' : 'Full name is required.';
      }
      if (!phone || !isValidPhone(phone)) {
        fieldErrors.phone = 'Please enter a valid contact telephone number.';
      }
      if (email && !isValidEmail(email)) {
        fieldErrors.email = 'Please enter a valid email address.';
      }

      const rawServices: unknown[] = Array.isArray(body.services) ? body.services : [];
      const services: string[] = Array.from(
        new Set<string>(
          rawServices
            .filter((s: unknown): s is string => typeof s === 'string')
            .map((s) => s.trim())
            .filter((s) => ALLOWED_SERVICES.has(s))
        )
      );

      if (inquiryType === 'quote' && services.length === 0) {
        fieldErrors.services = 'Please select at least one service.';
      }
      if (inquiryType === 'inquiry' && services.length === 0 && !notes) {
        fieldErrors.notes = 'Please enter your inquiry message or select a service.';
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          error: 'Please check the highlighted fields.',
          fieldErrors,
        });
        return;
      }

      const customerType =
        body.customerType === 'Business'
          ? 'Business'
          : body.customerType === 'Individual'
            ? 'Individual'
            : undefined;

      const industryInput = cleanText(body.industry, 80);
      const industry =
        mode === 'commercial' && ALLOWED_INDUSTRIES.has(industryInput)
          ? industryInput
          : undefined;

      const frequencyInput = cleanText(body.frequency, 60);
      const frequency =
        mode === 'commercial' && ALLOWED_FREQUENCIES.has(frequencyInput)
          ? frequencyInput
          : undefined;

      const estimatedVolume =
        mode === 'commercial' ? cleanText(body.estimatedVolume, 160) || undefined : undefined;
      const preferredTurnaround =
        mode === 'commercial'
          ? cleanText(body.preferredTurnaround, 120) || undefined
          : undefined;

      const record: StoredEnquiry = {
        id: generateReferenceId(),
        mode,
        inquiryType,
        routedTo,
        contactName,
        ...(companyName ? { companyName } : {}),
        phone,
        ...(email ? { email } : {}),
        ...(mode === 'general' && customerType ? { customerType } : {}),
        ...(industry ? { industry } : {}),
        ...(estimatedVolume ? { estimatedVolume } : {}),
        ...(preferredTurnaround ? { preferredTurnaround } : {}),
        ...(frequency ? { frequency } : {}),
        services,
        ...(notes ? { notes } : {}),
        createdAt: new Date().toISOString(),
      };

      let emailDispatched = false;
      try {
        emailDispatched = await dispatchEnquiryEmail(record);
      } catch (mailErr) {
        console.error('SMTP delivery error (record still saved):', mailErr);
      }
      if (emailDispatched) {
        record.emailDispatched = true;
      }

      await appendEnquiry(record);

      res.status(201).json({
        ok: true,
        referenceId: record.id,
        createdAt: record.createdAt,
        services: record.services,
        inquiryType: record.inquiryType,
        routedTo: record.routedTo,
        emailDispatched,
      });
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
