import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { GENERAL_MESSAGE, waLink } from '../lib/site';

// On every page. On a phone it steps away while the demo form is on screen, so it never covers the form.
export default function WhatsAppButton() {
  const { asPath } = useRouter();
  const [away, setAway] = useState(false);

  useEffect(() => {
    setAway(false);
    const form = document.querySelector('.lead-form');
    if (!form) return undefined;
    const watch = new IntersectionObserver(([e]) => setAway(e.isIntersecting));
    watch.observe(form);
    return () => watch.disconnect();
  }, [asPath]);

  return (
    <a className={away ? 'wa-btn away' : 'wa-btn'} href={waLink(GENERAL_MESSAGE)} target="_blank" rel="noreferrer"
      onClick={() => window.gtag?.('event', 'whatsapp_click', { page: asPath.split('?')[0] })}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16v12H10l-6 5z" /></svg>
      WhatsApp us
    </a>
  );
}
