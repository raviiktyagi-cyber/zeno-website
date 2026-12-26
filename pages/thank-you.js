import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { waLink } from '../lib/site';

const fallback = 'Hi, I just asked for a ZENO demo on your website.';

export default function ThankYou() {
  const [msg, setMsg] = useState(fallback);
  const [opening, setOpening] = useState(false); // phones only

  useEffect(() => {
    let t;
    try {
      const saved = sessionStorage.getItem('zeno_wa');
      if (saved) {
        setMsg(saved);
        if (!window.matchMedia('(pointer: coarse)').matches) return undefined;
        setOpening(true);
        t = setTimeout(() => {
          sessionStorage.removeItem('zeno_wa'); // open WhatsApp by itself only once
          window.location.href = waLink(saved);
        }, 1500);
      }
    } catch (e) { /* the button below still works */ }
    return () => clearTimeout(t);
  }, []);

  return (
    <Layout path="/thank-you" noindex title="Request received | ZENO">
      <section className="wrap note-page">
        <h1>We have your request</h1>
        <p>We will call you within 24 hours. {opening ? 'WhatsApp is opening with your message ready. Press send there to fix a time sooner.' : 'To fix a time sooner, send us a WhatsApp message. It is already written for you.'}</p>
        <a className="btn btn-main" href={waLink(msg)}>Fix my demo time on WhatsApp</a>
      </section>
    </Layout>
  );
}
