import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { BUSINESS } from '../src/data/mawidaData.ts';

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

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0<>"]/g, ' ').replace(/\s+/g, ' ').trim();
}

function sanitizeEmailAddress(email: string): string {
  return email.replace(/[\r\n\0\s<>]/g, '').trim();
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

function countUrls(text: string): number {
  const matches = text.match(/https?:\/\/|www\./gi);
  return matches ? matches.length : 0;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseSmtpPort(rawPort: string | undefined): number {
  const parsed = Number.parseInt(String(rawPort ?? '587').trim(), 10);
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : 587;
}

function parseSmtpSecure(rawSecure: string | undefined, port: number): boolean {
  const normalized = String(rawSecure ?? '').trim().toLowerCase();
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
    return true;
  }
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false;
  }
  return port === 465;
}

function resolveDestinationEmail(inquiryType: 'quote' | 'inquiry'): string {
  const envGeneral = sanitizeEmailAddress(process.env.GENERAL_EMAIL || '');
  const envQuotations = sanitizeEmailAddress(process.env.QUOTATIONS_EMAIL || '');

  const generalEmail = isValidEmail(envGeneral) ? envGeneral : BUSINESS.emails.general;
  const quotationsEmail = isValidEmail(envQuotations) ? envQuotations : BUSINESS.emails.quotations;

  return inquiryType === 'inquiry' ? generalEmail : quotationsEmail;
}

function generateReferenceId(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
    now.getUTCDate()
  ).padStart(2, '0')}`;
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `MWD-${datePart}-${randomPart}`;
}

export function parseEnquiry(body: unknown):
  | { record: StoredEnquiry }
  | { error: string; fieldErrors?: Record<string, string> } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Invalid enquiry payload.' };
  }

  const fields = body as Record<string, unknown>;

  if (cleanText(fields.companyWebsite, 200).length > 0) {
    return {
      error: 'Your submission could not be verified. Please refresh the page and try again.',
    };
  }

  if (
    typeof fields.submittedMs === 'number' &&
    Number.isFinite(fields.submittedMs) &&
    fields.submittedMs < 800
  ) {
    return {
      error: 'Please take a moment to review your details before submitting.',
    };
  }

  const { mode } = fields;
  if (mode !== 'general' && mode !== 'commercial') {
    return { error: 'Enquiry mode must be general or commercial.' };
  }

  const inquiryType: 'quote' | 'inquiry' =
    mode === 'general' && fields.inquiryType === 'inquiry' ? 'inquiry' : 'quote';
  const routedTo = resolveDestinationEmail(inquiryType);

  const contactName = cleanText(fields.contactName, 120);
  const companyName = cleanText(fields.companyName, 140);
  const phone = cleanText(fields.phone, 40);
  const email = sanitizeEmailAddress(cleanText(fields.email, 160));
  const notes = cleanMultilineText(fields.notes, 1500);

  if (countUrls(contactName) > 0 || countUrls(companyName) > 0 || countUrls(notes) > 3) {
    return {
      error: 'Links are not permitted in enquiry fields. Please remove URLs and try again.',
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

  const rawServices: unknown[] = Array.isArray(fields.services) ? fields.services : [];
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
    return { error: 'Please check the highlighted fields.', fieldErrors };
  }

  const customerType =
    fields.customerType === 'Business'
      ? 'Business'
      : fields.customerType === 'Individual'
        ? 'Individual'
        : undefined;

  const industryInput = cleanText(fields.industry, 80);
  const industry =
    mode === 'commercial' && ALLOWED_INDUSTRIES.has(industryInput)
      ? industryInput
      : undefined;

  const frequencyInput = cleanText(fields.frequency, 60);
  const frequency =
    mode === 'commercial' && ALLOWED_FREQUENCIES.has(frequencyInput)
      ? frequencyInput
      : undefined;

  const estimatedVolume =
    mode === 'commercial' ? cleanText(fields.estimatedVolume, 160) || undefined : undefined;
  const preferredTurnaround =
    mode === 'commercial'
      ? cleanText(fields.preferredTurnaround, 120) || undefined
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

  return { record };
}

export function enquiryReceipt(record: StoredEnquiry) {
  return {
    ok: true,
    referenceId: record.id,
    createdAt: record.createdAt,
    services: record.services,
    inquiryType: record.inquiryType,
    routedTo: record.routedTo,
    emailDispatched: record.emailDispatched === true,
  };
}

export async function dispatchEnquiryEmail(record: StoredEnquiry): Promise<boolean> {
  const host = cleanText(process.env.SMTP_HOST, 200);
  const user = sanitizeEmailAddress(process.env.SMTP_USER || '');
  const pass = typeof process.env.SMTP_PASS === 'string' ? process.env.SMTP_PASS : '';
  if (!host || !user || !pass) {
    return false;
  }

  const port = parseSmtpPort(process.env.SMTP_PORT);
  const secure = parseSmtpSecure(process.env.SMTP_SECURE, port);
  const configuredFrom = sanitizeEmailAddress(process.env.SMTP_FROM || '');
  const fromAddress = isValidEmail(configuredFrom) ? configuredFrom : user;
  const fromName = sanitizeHeaderValue(BUSINESS.name);

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 15_000,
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
  const replyToAddress =
    record.email && isValidEmail(record.email)
      ? `"${safeContact}" <${sanitizeEmailAddress(record.email)}>`
      : undefined;

  const detailRows: Array<[string, string]> = [
    ['Reference', record.id],
    ['Category', safeSubjectType],
    ['Routed To', record.routedTo],
    ...(record.companyName ? ([['Company', record.companyName]] as [string, string][]) : []),
    ['Contact', record.contactName],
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
      ? ([['Services', record.services.join(', ')]] as [string, string][])
      : []),
    ['Submitted At', record.createdAt],
  ];

  const textBody = [
    ...detailRows.map(([label, val]) => `${label}: ${val}`),
    ...(record.notes ? [`Notes:\n${record.notes}`] : []),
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

  const result = await transporter.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    to: record.routedTo,
    ...(replyToAddress ? { replyTo: replyToAddress } : {}),
    subject: `[${record.id}] ${safeSubjectType} — ${safeContact}`,
    text: textBody,
    html: htmlBody,
  });

  return result.accepted.length > 0;
}
