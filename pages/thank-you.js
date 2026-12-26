import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { waLink } from '../lib/site';

const fallback = 'Hi, I just asked for a ZENO demo on your website.';

export default function ThankYou() {
  const [msg, setMsg] = useState(fallback);

  useEffect(() => {
    let t;
    try {
      const saved = sessionStorage.getItem('zeno_wa');
      if (saved) {
        setMsg(saved);
        t = setTimeout(() => {
          sessionStorage.removeItem('zeno_wa'); // open WhatsApp by itself only once
          window.location.href = waLink(saved);
        }, 1500);
      }
    } catch (e) { /* the button below still works */ }
    return () => clearTimeout(t);
  }, []);

  return (
    <Layout path="/thank-you" noindex bar={false} title="Request received | ZENO">
      <section className="wrap note-page">
        <h1>We have your request</h1>
        <p>We will call you within 24 hours. WhatsApp is opening with a message ready. Press send there to fix a time sooner.</p>
        <a className="btn btn-main" href={waLink(msg)}>Open WhatsApp</a>
      </section>
    </Layout>
  );
}
