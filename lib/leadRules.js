// Used by both the form and the server, so they always agree.
export function cleanPhone(input) {
  const raw = String(input || '').trim();
  if (/[^\d\s()+.-]/.test(raw)) return null;
  let d = raw.replace(/\D/g, '');
  if (raw.startsWith('+') && !d.startsWith('91')) {
    return d.length >= 8 && d.length <= 15 ? `+${d}` : null;
  }
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null;
}

const text = (v, max) =>
  (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);

export function checkLead(input) {
  const b = input && typeof input === 'object' ? input : {};
  const lead = {
    name: text(b.name, 80),
    company: text(b.company, 120),
    phone: cleanPhone(b.phone),
    city: text(b.city, 60),
    team_size: text(b.team_size, 20),
    ref_code: text(b.ref_code, 60),
    source: text(b.source, 40),
    page_url: text(b.page_url, 300),
  };
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'landing_page', 'referrer']
    .forEach((k) => { lead[k] = text(b[k], 200); });
  const errors = {};
  if (!lead.name) errors.name = 'Enter your name.';
  if (!lead.phone) errors.phone = 'Enter a 10-digit mobile number.';
  if (!lead.company) errors.company = 'Enter your company name.';
  if (!lead.city) errors.city = 'Enter your city.';
  if (!lead.team_size) errors.team_size = 'Choose your team size.';
  return { lead, errors, ok: Object.keys(errors).length === 0 };
}
