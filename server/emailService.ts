import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { BUSINESS } from '../src/data/mawidaData.ts';

export const ALLOWED_SERVICES = new Set([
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

export const ALLOWED_INDUSTRIES = new Set([
  'Film & Media Production',
  'Hotels & Hospitality',
  'Restaurants',
  'Hospitals & Healthcare',
  'Other Businesses',
]);

export const ALLOWED_FREQUENCIES = new Set([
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

export interface SubmissionResult {
  status: number;
  headers?: Record<string, string>;
  body: Record<string, unknown>;
  record?: StoredEnquiry;
}

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromName: string;
  generalEmail: string;
  quotationsEmail: string;
}

export function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

export function cleanMultilineText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0<>"]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeEmailAddress(email: string): string {
  return email.replace(/[\r\n\0\s<>]/g, '').trim();
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15 && /^[+\d\s()-]+$/.test(phone);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function parseSmtpPort(rawPort: string | undefined): number {
  const parsed = Number.parseInt(String(rawPort ?? '587').trim(), 10);
  if (Number.isInteger(parsed) && parsed > 0 && parsed <= 65535) {
    return parsed;
  }
  return 587;
}

export function parseSmtpSecure(rawSecure: string | undefined, port: number): boolean {
  const normalized = String(rawSecure ?? '').trim().toLowerCase();
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
    return true;
  }
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false;
  }
  return port === 465;
}

export function resolveDestinationEmail(inquiryType: 'quote' | 'inquiry'): string {
  const envGeneral = sanitizeEmailAddress(process.env.GENERAL_EMAIL || '');
  const envQuotations = sanitizeEmailAddress(process.env.QUOTATIONS_EMAIL || '');

  const generalEmail = isValidEmail(envGeneral) ? envGeneral : BUSINESS.emails.general;
  const quotationsEmail = isValidEmail(envQuotations) ? envQuotations : BUSINESS.emails.quotations;

  return inquiryType === 'inquiry' ? generalEmail : quotationsEmail;
}

export function getSmtpConfig(): SmtpConfig | null {
  const host = cleanText(process.env.SMTP_HOST, 200);
  const port = parseSmtpPort(process.env.SMTP_PORT);
  const secure = parseSmtpSecure(process.env.SMTP_SECURE, port);
  const user = sanitizeEmailAddress(process.env.SMTP_USER || '');
  const pass = typeof process.env.SMTP_PASS === 'string' ? process.env.SMTP_PASS : '';

  if (!host || !user || !pass) {
    return null;
  }

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromName: sanitizeHeaderValue(BUSINESS.name),
    generalEmail: resolveDestinationEmail('inquiry'),
    quotationsEmail: resolveDestinationEmail('quote'),
  };
}

export function generateReferenceId(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
    now.getUTCDate()
  ).padStart(2, '0')}`;
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `MWD-${datePart}-${randomPart}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function countUrls(text: string): number {
  const matches = text.match(/https?:\/\/|www\./gi);
  return matches ? matches.length : 0;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_ENQUIRIES_PER_WINDOW = 6;
const rateLimitMap = new Map<string, number[]>();

export function checkRateLimit(clientKey: string): { limited: boolean; retryAfterSeconds?: number } {
  const key = clientKey || 'unknown';
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (rateLimitMap.get(key) || []).filter((ts) => ts > windowStart);

  if (recent.length >= MAX_ENQUIRIES_PER_WINDOW) {
    rateLimitMap.set(key, recent);
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(60, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  rateLimitMap.set(key, recent);

  if (rateLimitMap.size > 500) {
    for (const [entryKey, timestamps] of rateLimitMap.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        rateLimitMap.delete(entryKey);
      } else {
        rateLimitMap.set(entryKey, active);
      }
    }
  }

  return { limited: false };
}

export async function dispatchEnquiryEmail(
  record: StoredEnquiry,
  smtp: SmtpConfig
): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    tls: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true,
    },
  });

  const safeSubjectType =
    record.inquiryType === 'inquiry'
      ? 'General Inquiry'
      : record.mode === 'commercial'
        ? 'Commercial Quote Request'
        : 'Laundry Quote Request';

  const safeContact = sanitizeHeaderValue(record.contactName);
  const safeSenderAddress = `"${smtp.fromName}" <${smtp.user}>`;
  const replyToHeader =
    record.email && isValidEmail(record.email)
      ? `"${safeContact}" <${sanitizeEmailAddress(record.email)}>`
      : undefined;

  const detailRows: Array<[string, string]> = [
    ['Reference ID', record.id],
    ['Enquiry Category', safeSubjectType],
    ['Routed Mailbox', record.routedTo],
    ...(record.companyName ? ([['Company Name', record.companyName]] as [string, string][]) : []),
    ['Contact Name', record.contactName],
    ['Telephone', record.phone],
    ...(record.email ? ([['Customer Email', record.email]] as [string, string][]) : []),
    ...(record.customerType
      ? ([['Customer Type', record.customerType]] as [string, string][])
      : []),
    ...(record.industry ? ([['Industry', record.industry]] as [string, string][]) : []),
    ...(record.frequency ? ([['Frequency', record.frequency]] as [string, string][]) : []),
    ...(record.estimatedVolume
      ? ([['Estimated Volume', record.estimatedVolume]] as [string, string][])
      : []),
    ...(record.preferredTurnaround
      ? ([['Preferred Turnaround', record.preferredTurnaround]] as [string, string][])
      : []),
    ...(record.services.length > 0
      ? ([['Selected Services', record.services.join(', ')]] as [string, string][])
      : []),
    ['Submitted At', record.createdAt],
  ];

  const textBody = [
    `${BUSINESS.name} — ${safeSubjectType}`,
    '='.repeat(48),
    ...detailRows.map(([label, val]) => `${label}: ${val}`),
    ...(record.notes ? ['', 'Notes / Message:', record.notes] : []),
  ].join('\n');

  const htmlRows = detailRows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#172d3a;width:180px;vertical-align:top;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${escapeHtml(
          val
        )}</td></tr>`
    )
    .join('');

  const htmlNotes = record.notes
    ? `<div style="margin-top:16px;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;"><div style="font-weight:600;color:#172d3a;margin-bottom:6px;">Notes / Message</div><div style="color:#334155;white-space:pre-wrap;line-height:1.5;">${escapeHtml(
        record.notes
      )}</div></div>`
    : '';

  const htmlBody = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;background:#f4f6f8;margin:0;padding:24px;"><div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #d5dde3;border-radius:10px;overflow:hidden;"><div style="background:#076f85;color:#ffffff;padding:18px 22px;"><div style="font-size:12px;letter-spacing:0.06em;text-transform:uppercase;opacity:0.9;">${escapeHtml(
    BUSINESS.name
  )}</div><h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;">${escapeHtml(
    safeSubjectType
  )} (${escapeHtml(
    record.id
  )})</h1></div><div style="padding:20px 22px;"><table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>${htmlNotes}</div></div></body></html>`;

  await transporter.sendMail({
    from: safeSenderAddress,
    to: record.routedTo,
    ...(replyToHeader ? { replyTo: replyToHeader } : {}),
    subject: `[${record.id}] ${safeSubjectType} — ${safeContact}`,
    text: textBody,
    html: htmlBody,
  });
}

export async function processEmailSubmission(params: {
  rawBody: unknown;
  clientIp: string;
  requireSmtp: boolean;
  onBeforePersist?: (record: StoredEnquiry) => Promise<void>;
}): Promise<SubmissionResult> {
  const { rawBody, clientIp, requireSmtp, onBeforePersist } = params;

  const rate = checkRateLimit(clientIp);
  if (rate.limited) {
    return {
      status: 429,
      headers: rate.retryAfterSeconds
        ? { 'Retry-After': String(rate.retryAfterSeconds) }
        : undefined,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        error:
          'Too many requests submitted in a short period. Please wait a few minutes or call 078 981 0972 directly.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      status: 400,
      body: { ok: false, code: 'INVALID_PAYLOAD', error: 'Invalid request payload.' },
    };
  }

  const body = rawBody as Record<string, unknown>;

  // Honeypot & automated timing spam guards
  if (cleanText(body.companyWebsite, 200).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'SPAM_DETECTED',
        error: 'Your submission could not be verified. Please refresh the page and try again.',
      },
    };
  }

  if (typeof body.submittedMs === 'number' && Number.isFinite(body.submittedMs) && body.submittedMs < 800) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'SPAM_DETECTED',
        error: 'Please take a moment to review your details before submitting.',
      },
    };
  }

  const mode =
    body.mode === 'commercial' ? 'commercial' : body.mode === 'general' ? 'general' : null;
  if (!mode) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'INVALID_MODE',
        error: 'Enquiry mode must be general or commercial.',
      },
    };
  }

  const inquiryType: 'quote' | 'inquiry' =
    mode === 'general' && body.inquiryType === 'inquiry' ? 'inquiry' : 'quote';
  const routedTo = resolveDestinationEmail(inquiryType);

  const contactName = cleanText(body.contactName, 120);
  const companyName = cleanText(body.companyName, 140);
  const phone = cleanText(body.phone, 40);
  const email = sanitizeEmailAddress(cleanText(body.email, 160));
  const notes = cleanMultilineText(body.notes, 1500);

  if (countUrls(contactName) > 0 || countUrls(companyName) > 0 || countUrls(notes) > 3) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'SPAM_DETECTED',
        error: 'Links are not permitted in enquiry fields. Please remove URLs and try again.',
      },
    };
  }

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
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check the highlighted fields.',
        fieldErrors,
      },
    };
  }

  const customerType =
    body.customerType === 'Business'
      ? 'Business'
      : body.customerType === 'Individual'
        ? 'Individual'
        : undefined;

  const industryInput = cleanText(body.industry, 80);
  const industry =
    mode === 'commercial' && ALLOWED_INDUSTRIES.has(industryInput) ? industryInput : undefined;

  const frequencyInput = cleanText(body.frequency, 60);
  const frequency =
    mode === 'commercial' && ALLOWED_FREQUENCIES.has(frequencyInput)
      ? frequencyInput
      : undefined;

  const estimatedVolume =
    mode === 'commercial' ? cleanText(body.estimatedVolume, 160) || undefined : undefined;
  const preferredTurnaround =
    mode === 'commercial' ? cleanText(body.preferredTurnaround, 120) || undefined : undefined;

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

  const smtp = getSmtpConfig();
  if (!smtp && requireSmtp) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        error: `Email delivery is not configured yet on the server. Please send directly to ${routedTo} or contact ${BUSINESS.phoneDisplay}.`,
      },
    };
  }

  let emailDispatched = false;
  if (smtp) {
    try {
      await dispatchEnquiryEmail(record, smtp);
      emailDispatched = true;
      record.emailDispatched = true;
    } catch (err) {
      const safeMsg = err instanceof Error ? err.message : 'Unknown SMTP error';
      console.error('Afrihost SMTP delivery failed:', safeMsg);
      return {
        status: 502,
        body: {
          ok: false,
          code: 'SMTP_DELIVERY_FAILED',
          error: `We could not deliver your email to ${routedTo} right now. Please try again shortly or use your email app, WhatsApp, or call ${BUSINESS.phoneDisplay}.`,
        },
      };
    }
  }

  if (onBeforePersist) {
    await onBeforePersist(record);
  }

  return {
    status: 201,
    record,
    body: {
      ok: true,
      referenceId: record.id,
      createdAt: record.createdAt,
      services: record.services,
      inquiryType: record.inquiryType,
      routedTo: record.routedTo,
      emailDispatched,
    },
  };
}
