import Layout from '../components/Layout';
import { COMPANY, EMAIL, waLink } from '../lib/site';

export default function Privacy() {
  return (
    <Layout path="/privacy" title="Privacy | ZENO" description="What this website collects when you ask for a ZENO demo, and how it is used.">
      <article className="wrap legal">
        <h1>Privacy</h1>
        <p>This page covers the website zenotech.app, run by {COMPANY}, New Delhi. Last updated 26 December 2026.</p>
        <h2>What we collect</h2>
        <p>When you ask for a demo: your name, phone number, company name and, if you give them, your main work, city and team size. We also note which page or advertisement brought you here. If website analytics is switched on, Google Analytics uses cookies to count visits.</p>
        <h2>Why we collect it</h2>
        <p>To call or message you about the demo you asked for, and to understand which pages are useful. We do not sell your details.</p>
        <h2>Where it is kept</h2>
        <p>Your request is stored with Google Firebase and sent to us through an email service. The website is hosted on Vercel. If you continue on WhatsApp, WhatsApp’s own privacy policy applies there.</p>
        <h2>Seeing, correcting or deleting your details</h2>
        <p>Message us on <a href={waLink('Hi, I have a request about my details on the ZENO website.')}>WhatsApp at +91 98919 06621</a> or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, and we will show, correct or delete what we hold about you.</p>
      </article>
    </Layout>
  );
}
