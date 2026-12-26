import { useState } from 'react';

const lakh = (n) => `₹${n.toFixed(1)} L`;

export function RequestScreen() {
  const [ok, setOk] = useState(false);
  return (
    <div className="scr">
      <div className="scr-top"><strong>Material request</strong><span>Sector 62 office</span></div>
      <div className="req">
        <p><b>Copper pipe, 15.9 mm</b><span>Asked by Arjun, site engineer</span></p>
        <dl className="kv">
          <div><dt>In the BOQ</dt><dd>340 m</dd></div>
          <div><dt>Already sent</dt><dd>310 m</dd></div>
          <div><dt>Asking now</dt><dd>60 m</dd></div>
        </dl>
        <p className="warn">This goes 30 m over the BOQ. Write a reason before approving.</p>
        <p className="reason">Reason: extra run for server room, client approved on WhatsApp</p>
        <button type="button" className="btn btn-main" onClick={() => setOk(!ok)}>{ok ? 'Approved. Owner has been told' : 'Approve with reason'}</button>
      </div>
    </div>
  );
}

export function RateScreen() {
  return (
    <div className="scr">
      <div className="scr-top"><strong>Purchase order</strong><span>Copper pipe, 15.9 mm</span></div>
      <table className="mini">
        <thead><tr><th scope="col">Bought in last 1 year</th><th scope="col">Rate per m</th></tr></thead>
        <tbody>
          <tr className="best"><td>Vendor B, October <b>Lowest</b></td><td>₹598</td></tr>
          <tr><td>Vendor A, today’s quote</td><td>₹612</td></tr>
          <tr><td>Vendor C, June</td><td>₹640</td></tr>
        </tbody>
      </table>
      <dl className="kv">
        <div><dt>Base rate</dt><dd>₹612.00</dd></div>
        <div><dt>Discount 8%</dt><dd>- ₹48.96</dd></div>
        <div><dt>Freight share</dt><dd>+ ₹6.96</dd></div>
        <div><dt>GST 18%</dt><dd>+ ₹102.60</dd></div>
        <div className="total"><dt>Final rate per m</dt><dd>₹672.60</dd></div>
      </dl>
    </div>
  );
}

const costs = [['Equipment', 31.2], ['Material', 18.4], ['Subcontractors', 6.1], ['Expenses', 0.9]];
export function CostScreen() {
  const spent = costs.reduce((s, c) => s + c[1], 0);
  return (
    <div className="scr">
      <div className="scr-top"><strong>Project cost</strong><span>Sector 62 office</span></div>
      <div className="big"><p>Spent so far<b>{lakh(spent)}</b></p><p>Project value<b>{lakh(72)}</b></p></div>
      <ul className="bars">
        {costs.map(([k, v]) => (
          <li key={k}><span>{k}</span><i style={{ width: `${(v / 31.2) * 100}%` }} /><b>{lakh(v)}</b></li>
        ))}
      </ul>
      <p className="scr-note">{lakh(72 - spent)} still left from the project value, before office overheads.</p>
    </div>
  );
}

const people = [
  ['Arjun', 'Site engineer', 'Daily report sent today', 'ok'],
  ['Meena', 'Store', 'Issued copper pipe today', 'ok'],
  ['Farid', 'Technician', 'Last job closed 2 days ago', 'slow'],
  ['Joseph', 'Site engineer', 'No work in ZENO for 5 days', 'late'],
];
export function TeamScreen() {
  const [sent, setSent] = useState(false);
  return (
    <div className="scr">
      <div className="scr-top"><strong>Team activity</strong><span>Last 7 days</span></div>
      <ul className="team">
        {people.map(([n, r, a, s]) => (
          <li key={n}><i className={`dot ${s}`} /><p><b>{n}</b><span>{r}</span></p><em>{a}</em></li>
        ))}
      </ul>
      <button type="button" className="btn btn-main" onClick={() => setSent(true)}>{sent ? 'WhatsApp message ready' : 'Remind Joseph on WhatsApp'}</button>
    </div>
  );
}

const words = {
  en: { lang: 'English', job: 'Today’s job', what: 'Cassette AC not cooling', where: 'City hospital, 2nd floor', a: 'Accept job', b: 'Start job', c: 'Send report', near: 'You are at the site', done: 'Report sent' },
  hi: { lang: 'हिन्दी', job: 'आज का काम', what: 'Cassette AC ठंडा नहीं कर रहा', where: 'City hospital, दूसरी मंज़िल', a: 'काम स्वीकार करें', b: 'काम शुरू करें', c: 'रिपोर्ट भेजें', near: 'आप साइट पर हैं', done: 'रिपोर्ट भेज दी गई' },
};
export function TechPhone() {
  const [l, setL] = useState('hi');
  const [step, setStep] = useState(0);
  const w = words[l];
  return (
    <div className="phone">
      <div className="phone-in" lang={l}>
        <div className="langs" role="group" aria-label="Language">
          {Object.keys(words).map((k) => <button key={k} type="button" lang={k} aria-pressed={l === k} onClick={() => setL(k)}>{words[k].lang}</button>)}
        </div>
        <p className="phone-h">{w.job}</p>
        <div className="job"><b>{w.what}</b><span>{w.where}</span>{step > 0 && step < 3 && <em>{w.near}</em>}{step === 3 && <em>{w.done}</em>}</div>
        <ol className="dots" aria-hidden="true">{[0, 1, 2].map((i) => <li key={i} className={i < step ? 'on' : ''} />)}</ol>
        <button type="button" className="btn btn-main" onClick={() => setStep((step + 1) % 4)}>{[w.a, w.b, w.c, w.job][step]}</button>
      </div>
    </div>
  );
}
