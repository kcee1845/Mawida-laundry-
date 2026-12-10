import { getStore } from '@netlify/blobs';
import { dispatchEnquiryEmail, enquiryReceipt, parseEnquiry } from '../../server/enquiries.ts';

const MAX_BODY_BYTES = 32 * 1024;

export const config = {
  path: '/api/enquiries',
  rateLimit: {
    windowLimit: 10,
    windowSize: 180,
    aggregateBy: ['ip', 'domain'],
  },
};

export default async function enquiries(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, {
      status: 405,
      headers: { Allow: 'POST' },
    });
  }

  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return Response.json({ error: 'Enquiry payload is too large.' }, { status: 413 });
  }

  let body: unknown;
  try {
    const raw = await request.arrayBuffer();
    if (raw.byteLength > MAX_BODY_BYTES) {
      return Response.json({ error: 'Enquiry payload is too large.' }, { status: 413 });
    }
    body = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    return Response.json({ error: 'Invalid JSON request payload.' }, { status: 400 });
  }

  const parsed = parseEnquiry(body);
  if ('error' in parsed) {
    return Response.json(parsed, { status: 400 });
  }

  const { record } = parsed;
  try {
    const store = getStore('enquiries');
    const result = await store.setJSON(record.id, record, { onlyIfNew: true });
    if (!result.modified) throw new Error('Enquiry reference already exists.');
  } catch {
    console.error('Could not save enquiry', record.id);
    return Response.json({
      error: 'We could not save your enquiry right now. Please call 078 981 0972 directly.',
    }, { status: 503 });
  }

  try {
    record.emailDispatched = await dispatchEnquiryEmail(record);
  } catch (error) {
    console.error('Could not email enquiry', record.id, (error as { code?: string } | null)?.code);
  }

  if (!record.emailDispatched) {
    return Response.json({
      error: `We saved enquiry ${record.id}, but could not email it. Please call 078 981 0972 and quote this reference.`,
      referenceId: record.id,
    }, { status: 502 });
  }

  try {
    await getStore('enquiries').setJSON(record.id, record);
  } catch {
    console.error('Could not update enquiry delivery status', record.id);
  }

  return Response.json(enquiryReceipt(record), { status: 201 });
}
