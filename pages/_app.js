import '@fontsource-variable/noto-sans-devanagari/index.css';
import '../styles/globals.css';
import '../styles/site.css';
import Head from 'next/head';
import Script from "next/script";
import WhatsAppButton from '../components/WhatsAppButton';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GSC = process.env.NEXT_PUBLIC_GSC_VERIFICATION; // Google Search Console code

export default function App({ Component, pageProps, router }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {GSC && <meta name="google-site-verification" content={GSC} />}
      </Head>
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
      <Component {...pageProps} />
      {router.pathname !== '/leads' && <WhatsAppButton />}
    </>
  );
}