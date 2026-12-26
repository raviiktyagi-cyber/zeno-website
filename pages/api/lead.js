import { checkLead } from '../../lib/leadRules';

export const config = { maxDuration: 30, api: { bodyParser: { sizeLimit: '20kb' } } };

const withTimeout = (promise, ms, label) => {
  let t;
  return Promise.race([
    promise,
    new Promise((_, reject) => { t = setTimeout(() => reject(new Error(`${label} timed out`)), ms); }),
  ]).finally(() => clearTimeout(t));
};

async function saveLead(id, lead) {
  // Loaded here, not at the top: if database keys are missing, the email must still go.
  const { adminDb } = await import('../../lib/firebaseAdmin');
  const { FieldValue } = await import('firebase-admin/firestore');
  const ref = adminDb.collection('website_leads').doc(id);
  try {
    await ref.create({ ...lead, status: 'new', created_at: FieldValue.serverTimestamp() });
  } catch (err) {
    if (err.code !== 6) throw err; // 6 = already saved by an earlier try
  }
  return ref;
}

async function emailLead(id, lead, saved) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_ALERT_EMAIL;
  if (!key || !to) throw new Error('RESEND_API_KEY or LEAD_ALERT_EMAIL is not set');
  const text = [
    `Name: ${lead.name}`,
    `Company: ${lead.company}`,
    `Phone: ${lead.phone}`,
    `City: ${lead.city || '-'}`,
    `Team size: ${lead.team_size || '-'}`,
    `Main work: ${lead.main_work || '-'}`,
    '',
    `Open WhatsApp chat: https://wa.me/${lead.phone.slice(1)}`,
    '',
    `Form: ${lead.source || '-'}`,
    `Came from: ${lead.utm_source || lead.referrer || 'direct'}`,
    lead.ref_code ? `Referral: ${lead.ref_code}` : null,
    saved ? 'Saved in the leads page: yes' : 'WARNING: NOT saved in the leads page. Keep this email.',
  ].filter((l) => l !== null).join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `lead-${id}`,
    },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || 'ZENO Leads <onboarding@resend.dev>',
      to: [to],
      subject: `New demo request: ${lead.company} (${lead.name})`,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Email service answered ${res.status}`);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (body.website) return res.status(200).json({ ok: true }); // hidden field: only bots fill it

  const { lead, errors, ok } = checkLead(body);
  if (!ok) return res.status(400).json({ errors });

  const id = /^[a-zA-Z0-9-]{16,64}$/.test(body.id || '') ? body.id : crypto.randomUUID();

  let ref = null;
  try {
    ref = await withTimeout(saveLead(id, lead), 8000, 'Database');
  } catch (err) { console.error('LEAD_SAVE_FAILED', id, err.message); }

  let emailed = false;
  try {
    await emailLead(id, lead, Boolean(ref));
    emailed = true;
  } catch (err) { console.error('LEAD_EMAIL_FAILED', id, err.message); }

  if (ref) {
    try { await withTimeout(ref.update({ alert_email_sent: emailed }), 3000, 'Database'); }
    catch (err) { console.error('LEAD_UPDATE_FAILED', id, err.message); }
  }

  if (!ref && !emailed) return res.status(502).json({ error: 'not_received' });
  return res.status(200).json({ ok: true });
}
