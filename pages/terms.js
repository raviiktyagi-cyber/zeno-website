import Layout from '../components/Layout';
import { COMPANY, waLink } from '../lib/site';

export default function Terms() {
  return (
    <Layout path="/terms" title="Terms | ZENO" description="Terms for using the ZENO website and asking for a demo or trial.">
      <article className="wrap legal">
        <h1>Terms</h1>
        <p>These terms cover the website zenotech.app, run by {COMPANY}, New Delhi. Last updated 24 December 2026.</p>
        <h2>This website</h2>
        <p>The website describes ZENO so that you can decide whether to ask for a demo. Figures shown in pictures and tables are examples. Features may change as the software improves.</p>
        <h2>Demo and trial</h2>
        <p>The demo is free. The trial is free for 14 days and does not need a card. Asking for a demo or using the trial does not oblige you to buy.</p>
        <h2>Paid use</h2>
        <p>Price, payment, support and cancellation are set out in the written quotation we give you. If the quotation and this page differ, the quotation applies.</p>
        <h2>Your data</h2>
        <p>The data your company enters in ZENO belongs to your company. How we use details given on this website is explained on the <a href="/privacy">Privacy</a> page.</p>
        <h2>Law and contact</h2>
        <p>Indian law applies. For any question, message us on <a href={waLink('Hi, I have a question about the ZENO terms.')}>WhatsApp at +91 96545 97330</a>.</p>
      </article>
    </Layout>
  );
}
