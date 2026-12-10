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

export function parseEnquiry(body: unknown):
  | { record: StoredEnquiry }
  | { error: string; fieldErrors?: Record<string, string> } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Invalid enquiry payload.' };
  }

  const fields = body as Record<string, unknown>;
  const { mode } = fields;
  if (mode !== 'general' && mode !== 'commercial') {
    return { error: 'Enquiry mode must be general or commercial.' };
  }

  const inquiryType: 'quote' | 'inquiry' =
    mode === 'general' && fields.inquiryType === 'inquiry' ? 'inquiry' : 'quote';
  const routedTo = inquiryType === 'inquiry'
    ? process.env.GENERAL_EMAIL?.trim() || BUSINESS.emails.general
    : process.env.QUOTATIONS_EMAIL?.trim() || BUSINESS.emails.quotations;

  const contactName = cleanText(fields.contactName, 120);
  const companyName = cleanText(fields.companyName, 140);
  const phone = cleanText(fields.phone, 40);
  const email = cleanText(fields.email, 160);
  const notes = cleanMultilineText(fields.notes, 1500);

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
    requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 15_000,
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

  const result = await transporter.sendMail({
    from: `"Mawida Website" <${fromAddress}>`,
    to: record.routedTo,
    ...(record.email ? { replyTo: record.email.replace(/[\r\n]/g, '') } : {}),
    subject: `[${record.id}] ${safeSubjectType} — ${safeContact}`,
    text: lines.join('\n'),
  });

  return result.accepted.length > 0;
}
