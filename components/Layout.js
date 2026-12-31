import Head from 'next/head';
import { solutionLinks } from '../lib/solutions';
import { COMPANY, EMAIL, GENERAL_MESSAGE, SITE_URL, TRUST, waLink } from '../lib/site';

export function Logo() {
  return <a href="/" className="logo"><span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#06201f" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M4 5h12L4 15h12" /></svg></span>ZENO</a>;
}

export default function Layout({ title, description, path, noindex, children }) {
  return (
    <div className="site">
      <Head>
        <title>{title}</title>
        <meta name="theme-color" content="#06302d" />
        {description && <meta name="description" content={description} />}
        {noindex
          ? <meta name="robots" content="noindex" />
          : <link rel="canonical" href={SITE_URL + path} />}
        <meta property="og:title" content={title} />
        {description && <meta property="og:description" content={description} />}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL + path} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap top-in">
          <Logo />
          <nav aria-label="Main">
            {solutionLinks.map(([h, n]) => <a key={h} href={h}>{n}</a>)}
            <a href="/#team">Training</a>
            <a href="/blog">Blog</a>
          </nav>
          <a className="btn btn-main btn-small" href="/book-demo">Book free demo</a>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <Logo />
            <p>Software for HVAC contractors in India.<br />A product of {COMPANY}, New Delhi.<br />{TRUST.join(', ')}</p>
          </div>
          <nav aria-label="Footer">
            {solutionLinks.map(([h, n]) => <a key={h} href={h}>{n}</a>)}
            <a href="/blog">Blog</a>
            <a href="/book-demo">Book free demo</a>
            <a href={waLink(GENERAL_MESSAGE)}>WhatsApp +91 98919 06621</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
          </nav>
          <p className="copy">© 2026 {COMPANY}</p>
        </div>
      </footer>
    </div>
  );
}
