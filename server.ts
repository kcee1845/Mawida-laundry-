import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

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

async function appendEnquiry(record: StoredEnquiry): Promise<void> {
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
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    try {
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

      if (services.length === 0) {
        fieldErrors.services = 'Please select at least one service.';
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

      await appendEnquiry(record);

      res.status(201).json({
        ok: true,
        referenceId: record.id,
        createdAt: record.createdAt,
        services: record.services,
      });
    } catch (error) {
      console.error('Failed to save enquiry:', error);
      res.status(500).json({
        error: 'We could not save your enquiry right now. Please call 078 981 0972 directly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mawida Laundry server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
