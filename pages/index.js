import Head from 'next/head';
import Layout from '../components/Layout';
import LeadForm from '../components/LeadForm';
import BoqStage from '../components/BoqStage';
import Tour from '../components/Tour';
import Video from '../components/Video';
import { TechPhone } from '../components/Screens';
import { COMPANY, GENERAL_MESSAGE, SITE_URL, TRAINING_URL, VIDEOS, waLink } from '../lib/site';

const leaks = [
  ['Extra material', 'Site asks for 60 m more pipe on a call. You say yes. Nobody checks the BOQ.', 'The request shows what the BOQ allows and what has already gone.'],
  ['Purchase rate', 'The old rate is in someone’s WhatsApp, so you pay what the vendor says.', 'Last one year’s rates for that item, from every vendor, on the order screen.'],
  ['Subcontractor bills', 'The bill comes for 100 points. You are not sure 100 were done.', 'Site engineer enters the work, manager confirms, then the bill is made.'],
  ['Tools', 'The vacuum pump went to a site in June. Now nobody has it.', 'Every tool has a name against it, and every handover is on record.'],
  ['AMC', 'You remember the renewal when the client has already called someone else.', 'Contracts show their dates and visits, with an alert before renewal.'],
];

const training = [['Technician', 2], ['Project engineer', 3], ['Owner', 4], ['Site engineer', 8], ['Owner and manager', 14]];

const modules = [
  ['CRM', 'Enquiries and quotations'], ['Projects', 'BOQ, checklist, daily report, cost'], ['Service', 'Jobs, reports and AMC'],
  ['Material Request', 'Ask, approve, issue'], ['Purchase', 'Orders and rate comparison'], ['Store', 'Goods in and goods out'],
  ['Inventory', 'Stock at store and every site'], ['Issue / Return', 'Sent out, and what came back'], ['Tools & Assets', 'Who has which tool'],
  ['Subcontractors', 'Work checked before billing'], ['Expenses', 'Site spending with approval'], ['Transport', 'Transport entries and cost'],
  ['Accounts', 'Vendor payments, Tally export'], ['Billing', 'Tax invoices and payments'],
];

const ask = [
  ['Will it read my client’s BOQ, or do I fill your template?', 'ZENO reads the client’s own Excel. You check it before it is saved.'],
  ['Who will train my technicians?', 'We have 31 training videos made for each role, and technicians need only 2 of them.'],
  ['How will I know if my team stops using it?', 'The Team Activity page shows you, name by name, and you can remind them on WhatsApp.'],
  ['Can I try it on one project first?', 'Yes. That is how we suggest you start.'],
  ['What will it cost me in total?', 'You hear the full price on the demo call. It depends on your team size and the machines you look after.'],
];

const steps = [
  ['15-minute demo', 'Bring one BOQ. We load it live and tell you the price for your team.'],
  ['One project', 'You choose one running project to begin with.'],
  ['Team set-up', 'We add your people. Each one gets a login and their own training videos. Takes 3 to 5 working days.'],
  ['14 days of real use', 'Free trial on real work. Then you decide.'],
];

const faqs = [
  ['Does it work on a phone?', 'Yes. It opens in the browser on Android and iPhone and can be added to the home screen. Owners and managers usually prefer a laptop.'],
  ['We already use Tally. Do we have to stop?', 'No. Your accountant keeps using Tally. ZENO exports entries as a Tally XML file, and we check the first import together with your accountant.'],
  ['Do I have to use all 14 modules?', 'No. Start with the ones that solve your biggest problem. The others stay switched off until you want them.'],
  ['Can another company see my data?', 'No. Each company’s data is kept separate, and each login sees only what its role allows. Data is backed up every day.'],
  ['Our rates are fixed after delivery. Is that a problem?', 'No. Receive the material first and fill in the rate when it is agreed or when the bill comes.'],
];

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: COMPANY, brand: 'ZENO', url: SITE_URL },
    { '@type': 'SoftwareApplication', name: 'ZENO', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android, iOS', url: SITE_URL, description: 'HVAC contractor software for India: AI BOQ import, projects, material, purchase, service, AMC and accounts.' },
    { '@type': 'FAQPage', mainEntity: [...ask, ...faqs].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

export default function Home() {
  return (
    <Layout path="/" title="HVAC contractor software in India with AI BOQ import | ZENO"
      description="Upload your client’s BOQ and ZENO turns it into a project. Track material, site stock, project cost, AMC and your team in one HVAC ERP. Book a free 15-minute demo.">
      <Head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} /></Head>

      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>Upload the BOQ. Control the whole HVAC project.</h1>
            <div>
              <p>AI reads your client’s Excel and builds the project. After that, ZENO tracks every metre of pipe, every rupee and every person working on it.</p>
              <div className="acts">
                <a className="btn btn-main" href="/book-demo">Try it with your BOQ, free demo</a>
                <a className="btn btn-ghost" href={waLink(GENERAL_MESSAGE)}>Ask on WhatsApp</a>
              </div>
            </div>
          </div>
          <BoqStage />
        </div>
      </section>

      {VIDEOS.home && <section className="wrap sec"><Video id={VIDEOS.home} title="ZENO in 90 seconds" /></section>}

      <section className="wrap sec" aria-labelledby="l-h">
        <h2 id="l-h">Five places where an HVAC contractor’s profit leaks</h2>
        <table className="leaks">
          <thead><tr><th scope="col">Leak</th><th scope="col">With calls, Excel and WhatsApp</th><th scope="col">With ZENO</th></tr></thead>
          <tbody>{leaks.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td data-h="Today">{a}</td><td data-h="With ZENO">{b}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="tour-sec" aria-labelledby="t-h">
        <div className="wrap">
          <h2 id="t-h">Run one project through ZENO, right here</h2>
          <Tour />
        </div>
      </section>

      <section id="training" className="wrap sec people" aria-labelledby="p-h">
        <TechPhone />
        <div>
          <h2 id="p-h">If your technician can use WhatsApp, he can use this</h2>
          <p>Press the button on this phone. That is the technician’s whole job in ZENO: accept, start, send the report. In Hindi or English.</p>
          <p>Every role has its own short training videos, 31 in all. Nobody has to watch the others.</p>
          <ul className="vids">
            {training.map(([r, n]) => <li key={r}><span>{r}</span><i style={{ width: `${n * 5.5}%` }} /><b>{n} videos</b></li>)}
          </ul>
          <Video id={VIDEOS.technician} title="A technician’s day in ZENO" />
          {TRAINING_URL && <a className="btn btn-line" href={TRAINING_URL}>See the training videos</a>}
        </div>
      </section>

      <section id="modules" className="mods-sec" aria-labelledby="m-h">
        <div className="wrap">
          <h2 id="m-h">14 modules. Start with two or three.</h2>
          <p>From the first enquiry to the last payment, across 59 screens. Each person sees only the few they need.</p>
          <dl className="mods">{modules.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>

      <section className="wrap sec" aria-labelledby="a-h">
        <h2 id="a-h">Ask every software company these five questions</h2>
        <p className="lead">Including us. Here are our answers.</p>
        <dl className="answers">{ask.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      </section>

      <section id="start" className="wrap sec start" aria-labelledby="s-h">
        <h2 id="s-h">From demo to daily use</h2>
        <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section id="faq" className="wrap sec faq" aria-labelledby="f-h">
        <h2 id="f-h">More questions</h2>
        <div>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section id="demo" className="demo" aria-labelledby="d-h">
        <div className="wrap demo-in">
          <div>
            <h2 id="d-h">Bring one BOQ. Leave with a clear answer.</h2>
            <ul className="plain">
              <li>We call you within 24 hours to fix a time</li>
              <li>The demo is 15 minutes, on a call with screen sharing</li>
              <li>We load your BOQ in front of you</li>
              <li>You get the full price for your team</li>
            </ul>
            <p>If ZENO does not fit your work, we will tell you on the same call.</p>
          </div>
          <LeadForm source="home" />
        </div>
      </section>
    </Layout>
  );
}
