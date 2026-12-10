import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, INDUSTRIES, SERVICES } from '../data/mawidaData';

interface QuoteFormProps {
  mode: 'general' | 'commercial';
  preselectedServiceSlug?: string | null;
}

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), 'Commercial Laundry'];

const FREQUENCIES = [
  'Daily',
  'Weekly',
  'Fortnightly',
  'Monthly',
  'Once-off',
  'Custom arrangement',
] as const;

interface SubmissionSuccess {
  referenceId: string;
  createdAt: string;
  summaryText: string;
  routedTo: string;
  inquiryType: 'quote' | 'inquiry';
}

export function QuoteForm({ mode, preselectedServiceSlug }: QuoteFormProps) {
  const [inquiryType, setInquiryType] = useState<'quote' | 'inquiry'>('quote');
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [customerType, setCustomerType] = useState<'Individual' | 'Business'>('Individual');
  const [industry, setIndustry] = useState<string>(INDUSTRIES[0].name);
  const [estimatedVolume, setEstimatedVolume] = useState('');
  const [preferredTurnaround, setPreferredTurnaround] = useState('');
  const [frequency, setFrequency] = useState<string>('Weekly');
  const [selectedServices, setSelectedServices] = useState<string[]>(
    mode === 'commercial' ? ['Commercial Laundry'] : []
  );
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!preselectedServiceSlug) return;
    const match = SERVICES.find((s) => s.id === preselectedServiceSlug);
    if (match) {
      setSubmitted(null);
      setInquiryType('quote');
      setSelectedServices((prev) =>
        prev.includes(match.name) ? prev : [...prev, match.name]
      );
    }
  }, [preselectedServiceSlug]);

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
    setErrors((prev) => {
      if (!prev.services) return prev;
      const next = { ...prev };
      delete next.services;
      return next;
    });
  };

  const buildSummaryText = (refId?: string): string => {
    const lines: string[] = [];
    if (refId) lines.push(`Reference: ${refId}`);
    if (mode === 'commercial' && companyName.trim()) {
      lines.push(`Company: ${companyName.trim()}`);
    }
    lines.push(`Contact: ${contactName.trim()}`);
    lines.push(`Telephone: ${phone.trim()}`);
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    if (mode === 'general') {
      lines.push(`Customer Type: ${customerType}`);
    } else {
      lines.push(`Industry: ${industry}`);
      lines.push(`Frequency: ${frequency}`);
      if (estimatedVolume.trim()) lines.push(`Estimated Volume: ${estimatedVolume.trim()}`);
      if (preferredTurnaround.trim()) {
        lines.push(`Preferred Turnaround: ${preferredTurnaround.trim()}`);
      }
    }
    lines.push(`Services: ${selectedServices.join(', ')}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const nextErrors: Record<string, string> = {};
    if (mode === 'commercial' && !companyName.trim()) {
      nextErrors.companyName = 'Company name is required.';
    }
    if (!contactName.trim()) {
      nextErrors.contactName =
        mode === 'commercial' ? 'Contact person is required.' : 'Full name is required.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim() || phoneDigits.length < 9 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please enter a valid contact telephone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const effectiveInquiryType: 'quote' | 'inquiry' =
      mode === 'commercial' ? 'quote' : inquiryType;

    if (effectiveInquiryType === 'quote' && selectedServices.length === 0) {
      nextErrors.services = 'Please select at least one service.';
    }
    if (effectiveInquiryType === 'inquiry' && selectedServices.length === 0 && !notes.trim()) {
      nextErrors.notes = 'Please enter your inquiry message or select a service.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const idPrefix = mode === 'commercial' ? 'comm-quote' : 'gen-quote';
      const firstInvalidId = nextErrors.companyName
        ? `${idPrefix}-company`
        : nextErrors.contactName
          ? mode === 'commercial'
            ? `${idPrefix}-contact`
            : `${idPrefix}-name`
          : nextErrors.phone
            ? `${idPrefix}-phone`
            : nextErrors.email
              ? `${idPrefix}-email`
              : nextErrors.services
                ? `${idPrefix}-services-fieldset`
                : `${idPrefix}-notes`;
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          inquiryType: effectiveInquiryType,
          companyName: mode === 'commercial' ? companyName.trim() : undefined,
          contactName: contactName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          customerType: mode === 'general' ? customerType : undefined,
          industry: mode === 'commercial' ? industry : undefined,
          estimatedVolume: mode === 'commercial' ? estimatedVolume.trim() || undefined : undefined,
          preferredTurnaround:
            mode === 'commercial' ? preferredTurnaround.trim() || undefined : undefined,
          frequency: mode === 'commercial' ? frequency : undefined,
          services: selectedServices,
          notes: notes.trim() || undefined,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        if (result?.fieldErrors && typeof result.fieldErrors === 'object') {
          setErrors(result.fieldErrors);
        }
        setServerError(
          result?.error || 'Unable to save your enquiry. Please check your details and try again.'
        );
        return;
      }

      const referenceId = String(result.referenceId);
      const routedTo = String(
        result.routedTo ||
          (effectiveInquiryType === 'inquiry'
            ? BUSINESS.emails.general
            : BUSINESS.emails.quotations)
      );
      setSubmitted({
        referenceId,
        createdAt: String(result.createdAt),
        summaryText: buildSummaryText(referenceId),
        routedTo,
        inquiryType: effectiveInquiryType,
      });
    } catch {
      setServerError(
        `We could not reach the server right now. Please call ${BUSINESS.phoneDisplay} or email ${
          effectiveInquiryType === 'inquiry'
            ? BUSINESS.emails.general
            : BUSINESS.emails.quotations
        }.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submitted || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submitted.summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  if (submitted) {
    const whatsappHref = `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(
      `Hello Mawida Laundry, here is my ${
        submitted.inquiryType === 'inquiry' ? 'general inquiry' : 'quote enquiry'
      }:\n\n${submitted.summaryText}`
    )}`;
    const mailSubject = encodeURIComponent(
      `${
        submitted.inquiryType === 'inquiry' ? 'General Inquiry' : 'Quote Request'
      } — ${submitted.referenceId}`
    );
    const mailBody = encodeURIComponent(submitted.summaryText);
    const mailtoHref = `mailto:${submitted.routedTo}?subject=${mailSubject}&body=${mailBody}`;

    return (
      <div
        className="bg-white rounded-xl border border-[#D5DDE3] p-6 sm:p-8 space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#076F85] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#172D3A]">
              {submitted.inquiryType === 'inquiry' ? 'Inquiry Saved' : 'Quote Request Saved'} —
              Reference {submitted.referenceId}
            </h3>
            <p className="text-sm text-[#4A5B66] mt-1">
              Recorded and routed for{' '}
              <a
                href={`mailto:${submitted.routedTo}`}
                className="font-semibold text-[#076F85] hover:underline"
              >
                {submitted.routedTo}
              </a>
              . You can also send this summary directly via Email, WhatsApp, or call us for urgent
              turnarounds.
            </p>
          </div>
        </div>

        <pre className="bg-[#F4F6F8] border border-[#D5DDE3] rounded-lg p-4 text-sm text-[#172D3A] whitespace-pre-wrap font-sans leading-relaxed">
          {submitted.summaryText}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#055B6D] transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Email {submitted.routedTo}</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#076F85] text-[#076F85] bg-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#F4F6F8] transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#D5DDE3] text-[#172D3A] bg-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#F4F6F8] transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D5DDE3] text-[#172D3A] bg-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#F4F6F8] transition-colors cursor-pointer"
          >
            {copiedSummary ? (
              <>
                <Check className="w-4 h-4 shrink-0 text-[#076F85]" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setNotes('');
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#2476A6] hover:underline cursor-pointer"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  const idPrefix = mode === 'commercial' ? 'comm-quote' : 'gen-quote';
  const activeEmail =
    mode === 'commercial' || inquiryType === 'quote'
      ? BUSINESS.emails.quotations
      : BUSINESS.emails.general;
  const activeEmailHref =
    mode === 'commercial' || inquiryType === 'quote'
      ? BUSINESS.emails.quotationsHref
      : BUSINESS.emails.generalHref;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-xl border border-[#D5DDE3] p-6 sm:p-8 space-y-6"
    >
      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {serverError}
        </div>
      )}

      {mode === 'general' && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#172D3A]">
            What can we help you with?
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label
              className={`flex flex-col justify-center rounded-lg border p-3.5 cursor-pointer transition-colors ${
                inquiryType === 'quote'
                  ? 'border-[#076F85] bg-[#F4F6F8]'
                  : 'border-[#D5DDE3] bg-white hover:bg-[#F4F6F8]'
              }`}
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-[#172D3A]">
                <input
                  type="radio"
                  name="general-inquiry-type"
                  checked={inquiryType === 'quote'}
                  onChange={() => {
                    setInquiryType('quote');
                    clearFieldError('notes');
                  }}
                  className="w-4 h-4 accent-[#076F85]"
                />
                <span>Request a Quote</span>
              </span>
              <span className="mt-1 pl-6 text-xs text-[#4A5B66]">
                Routed to {BUSINESS.emails.quotations}
              </span>
            </label>

            <label
              className={`flex flex-col justify-center rounded-lg border p-3.5 cursor-pointer transition-colors ${
                inquiryType === 'inquiry'
                  ? 'border-[#076F85] bg-[#F4F6F8]'
                  : 'border-[#D5DDE3] bg-white hover:bg-[#F4F6F8]'
              }`}
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-[#172D3A]">
                <input
                  type="radio"
                  name="general-inquiry-type"
                  checked={inquiryType === 'inquiry'}
                  onChange={() => {
                    setInquiryType('inquiry');
                    clearFieldError('services');
                  }}
                  className="w-4 h-4 accent-[#076F85]"
                />
                <span>General Inquiry</span>
              </span>
              <span className="mt-1 pl-6 text-xs text-[#4A5B66]">
                Routed to {BUSINESS.emails.general}
              </span>
            </label>
          </div>
        </fieldset>
      )}

      {mode === 'commercial' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-company`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Company name <span className="text-[#4A5B66] font-normal">(required)</span>
              </label>
              <input
                id={`${idPrefix}-company`}
                type="text"
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                  clearFieldError('companyName');
                }}
                aria-invalid={Boolean(errors.companyName)}
                aria-describedby={errors.companyName ? `${idPrefix}-company-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              {errors.companyName && (
                <p id={`${idPrefix}-company-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.companyName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-contact`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Contact person <span className="text-[#4A5B66] font-normal">(required)</span>
              </label>
              <input
                id={`${idPrefix}-contact`}
                type="text"
                value={contactName}
                onChange={(e) => {
                  setContactName(e.target.value);
                  clearFieldError('contactName');
                }}
                aria-invalid={Boolean(errors.contactName)}
                aria-describedby={errors.contactName ? `${idPrefix}-contact-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              {errors.contactName && (
                <p id={`${idPrefix}-contact-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.contactName}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-phone`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Telephone <span className="text-[#4A5B66] font-normal">(required)</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearFieldError('phone');
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base tabular-nums"
              />
              {errors.phone && (
                <p id={`${idPrefix}-phone-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Email <span className="text-[#4A5B66] font-normal">(optional)</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              {errors.email && (
                <p id={`${idPrefix}-email-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-industry`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Industry
              </label>
              <select
                id={`${idPrefix}-industry`}
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.id} value={ind.name}>
                    {ind.name}
                  </option>
                ))}
                <option value="Other Businesses">Other Businesses</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-frequency`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Service frequency
              </label>
              <select
                id={`${idPrefix}-frequency`}
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              >
                {FREQUENCIES.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-volume`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Estimated volume
              </label>
              <input
                id={`${idPrefix}-volume`}
                type="text"
                value={estimatedVolume}
                onChange={(e) => setEstimatedVolume(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              <p className="mt-1 text-xs text-[#4A5B66]">
                Example: weekly linen bags, uniforms, or production wardrobe.
              </p>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-turnaround`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Preferred turnaround
              </label>
              <input
                id={`${idPrefix}-turnaround`}
                type="text"
                value={preferredTurnaround}
                onChange={(e) => setPreferredTurnaround(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              <p className="mt-1 text-xs text-[#4A5B66]">
                Example: 24 hours, 48 hours, or scheduled weekly collection.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-name`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Full name <span className="text-[#4A5B66] font-normal">(required)</span>
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                value={contactName}
                onChange={(e) => {
                  setContactName(e.target.value);
                  clearFieldError('contactName');
                }}
                aria-invalid={Boolean(errors.contactName)}
                aria-describedby={errors.contactName ? `${idPrefix}-name-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              {errors.contactName && (
                <p id={`${idPrefix}-name-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.contactName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-phone`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Telephone <span className="text-[#4A5B66] font-normal">(required)</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearFieldError('phone');
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base tabular-nums"
              />
              {errors.phone && (
                <p id={`${idPrefix}-phone-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Email <span className="text-[#4A5B66] font-normal">(optional)</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              />
              {errors.email && (
                <p id={`${idPrefix}-email-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-type`}
                className="block text-sm font-semibold text-[#172D3A] mb-1.5"
              >
                Customer type
              </label>
              <select
                id={`${idPrefix}-type`}
                value={customerType}
                onChange={(e) =>
                  setCustomerType(e.target.value === 'Business' ? 'Business' : 'Individual')
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
              >
                <option value="Individual">Individual</option>
                <option value="Business">Business</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <fieldset
        id={`${idPrefix}-services-fieldset`}
        tabIndex={-1}
        aria-invalid={Boolean(errors.services)}
        aria-describedby={errors.services ? `${idPrefix}-services-err` : undefined}
        className="rounded-lg border border-[#D5DDE3] p-4 sm:p-5 focus:outline-none"
      >
        <legend className="px-2 text-sm font-semibold text-[#172D3A]">
          Select Your Required Services
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
          {SERVICE_OPTIONS.map((serviceName) => {
            const checked = selectedServices.includes(serviceName);
            return (
              <label
                key={serviceName}
                className={`flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                  checked
                    ? 'border-[#076F85] bg-[#F4F6F8] font-semibold text-[#172D3A]'
                    : 'border-transparent hover:bg-[#F4F6F8] text-[#172D3A]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleService(serviceName)}
                  className="w-4 h-4 accent-[#076F85]"
                />
                <span>{serviceName}</span>
              </label>
            );
          })}
        </div>
        {errors.services && (
          <p id={`${idPrefix}-services-err`} role="alert" className="mt-2 text-sm font-medium text-red-700">
            {errors.services}
          </p>
        )}
      </fieldset>

      <div>
        <label
          htmlFor={`${idPrefix}-notes`}
          className="block text-sm font-semibold text-[#172D3A] mb-1.5"
        >
          {mode === 'general' && inquiryType === 'inquiry'
            ? 'Your question or inquiry message'
            : 'Additional service information'}
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={4}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            clearFieldError('notes');
          }}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? `${idPrefix}-notes-err` : undefined}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] bg-white text-[#172D3A] text-base"
        />
        {errors.notes && (
          <p id={`${idPrefix}-notes-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
            {errors.notes}
          </p>
        )}
        <p className="mt-1 text-xs text-[#4A5B66]">
          Provide garment types, quantities, preferred drop-off dates, or specific care requirements.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#076F85] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#055B6D] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting
            ? 'Saving...'
            : mode === 'commercial'
              ? 'Request My Commercial Quote'
              : inquiryType === 'inquiry'
                ? 'Send General Inquiry'
                : 'Request My Quote'}
        </button>

        <span className="text-xs text-[#4A5B66]">
          Or email{' '}
          <a href={activeEmailHref} className="font-semibold text-[#076F85] hover:underline">
            {activeEmail}
          </a>{' '}
          or call{' '}
          <a href={BUSINESS.phoneHref} className="font-semibold text-[#076F85] hover:underline tabular-nums">
            {BUSINESS.phoneDisplay}
          </a>
          .
        </span>
      </div>
    </form>
  );
}
