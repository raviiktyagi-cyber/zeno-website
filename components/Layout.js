import Head from 'next/head';
import { solutionLinks } from '../lib/solutions';
import { COMPANY, GENERAL_MESSAGE, SITE_URL, waLink } from '../lib/site';

export function Logo() {
  return <a href="/" className="logo"><span aria-hidden="true">Z</span>ZENO</a>;
}

export default function Layout({ title, description, path, noindex, children, bar = true }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0A2E36" />
        {description && <meta name="description" content={description} />}
        {noindex
          ? <meta name="robots" content="noindex" />
          : <link rel="canonical" href={SITE_URL + path} />}
        <meta property="og:title" content={title} />
        {description && <meta property="og:description" content={description} />}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL + path} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap top-in">
          <Logo />
          <nav aria-label="Main">
            {solutionLinks.map(([h, n]) => <a key={h} href={h}>{n}</a>)}
            <a href="/#training">Training</a>
          </nav>
          <a className="btn btn-main btn-small" href="/book-demo">Book free demo</a>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <Logo />
            <p>Software for HVAC contractors in India.<br />A product of {COMPANY}, New Delhi.</p>
          </div>
          <nav aria-label="Footer">
            {solutionLinks.map(([h, n]) => <a key={h} href={h}>{n}</a>)}
            <a href="/book-demo">Book free demo</a>
            <a href={waLink(GENERAL_MESSAGE)}>WhatsApp +91 96545 97330</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
          </nav>
          <p className="copy">© 2026 {COMPANY}</p>
        </div>
      </footer>
      {bar && (
        <div className="mobile-bar">
          <a className="btn btn-main" href="/book-demo">Book free demo</a>
          <a className="btn btn-line" href={waLink(GENERAL_MESSAGE)}>WhatsApp</a>
        </div>
      )}
    </>
  );
}
