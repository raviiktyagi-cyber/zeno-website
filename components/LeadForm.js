import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { captureUTM, getStoredUTM } from '../lib/tracking';
import { checkLead } from '../lib/leadRules';
import { leadMessage, waLink } from '../lib/site';

const empty = { name: '', phone: '', company: '', city: '', team_size: '', main_work: '', website: '' };

const WORK = ['Projects', 'Service and AMC', 'Both'];

// full: also asks city and team size (both optional).
export default function LeadForm({ source, full = false }) {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | failed
  const refCode = useRef('');
  const leadId = useRef('');

  useEffect(() => {
    try {
      captureUTM();
      const ref = new URLSearchParams(window.location.search).get('ref');
      if (ref) localStorage.setItem('zeno_ref', ref);
      refCode.current = ref || localStorage.getItem('zeno_ref') || '';
    } catch (e) { /* private browsing: the form still works */ }
  }, []);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;
    const check = checkLead(form);
    if (!check.ok) {
      setErrors(check.errors);
      document.getElementById(`${source}-${Object.keys(check.errors)[0]}`)?.focus();
      return;
    }
    setState('sending');
    if (!leadId.current) {
      leadId.current = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 25000);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: stop.signal,
        body: JSON.stringify({
          ...getStoredUTM(), ...form, id: leadId.current, source,
          ref_code: refCode.current, page_url: window.location.origin + window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try { sessionStorage.setItem('zeno_wa', leadMessage(check.lead)); } catch (err) { /* button still works */ }
      window.gtag?.('event', 'generate_lead', { form: source });
      router.push('/thank-you');
    } catch (err) {
      setState('failed');
    } finally { clearTimeout(timer); }
  };

  const field = (k, label, props) => (
    <div className="field">
      <label htmlFor={`${source}-${k}`}>{label}</label>
      <input id={`${source}-${k}`} name={k} value={form[k]} onChange={set(k)}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `${source}-${k}-err` : undefined} {...props} />
      {errors[k] && <p className="field-err" id={`${source}-${k}-err`}>{errors[k]}</p>}
    </div>
  );

  return (
    <form className="lead-form" aria-label="Book a free demo" onSubmit={submit} noValidate>
      {field('name', 'Your name', { autoComplete: 'name' })}
      {field('phone', 'WhatsApp number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
      {field('company', 'Company name', { autoComplete: 'organization' })}
      {full && <div className="field-pair">
        {field('city', 'City (optional)', { autoComplete: 'address-level2' })}
        <div className="field">
          <label htmlFor={`${source}-team_size`}>Team size (optional)</label>
          <select id={`${source}-team_size`} value={form.team_size} onChange={set('team_size')} name="team_size">
            <option value="">Choose</option>
            <option>1 to 5</option>
            <option>6 to 15</option>
            <option>16 to 30</option>
            <option>More than 30</option>
          </select>
        </div>
      </div>}
      <fieldset>
        <legend>Your main work</legend>
        <div className="radios">
          {WORK.map((w) => <label key={w}><input type="radio" name="main_work" value={w} checked={form.main_work === w} onChange={set('main_work')} />{w}</label>)}
        </div>
      </fieldset>
      <div className="trap" aria-hidden="true">
        <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
      </div>
      <button className="btn btn-main" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending your request' : 'Book my free demo'}
      </button>
      <div role="alert">
        {state === 'failed' && (
          <p className="form-fail">
            Your request did not reach us. Try again, or{' '}
            <a href={waLink(leadMessage(checkLead(form).lead))}>send it on WhatsApp</a>.
          </p>
        )}
      </div>
      <p className="form-note">
        We call you within 24 hours. Your number is used only for this. <a href="/privacy">Privacy</a>
      </p>
    </form>
  );
}
