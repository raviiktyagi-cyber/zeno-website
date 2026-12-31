import Head from 'next/head';
import { useState, useEffect } from 'react';
import Film from '../components/Film';
import LeadForm from '../components/LeadForm';
import { TechPhone } from '../components/Screens';
import { solutionLinks } from '../lib/solutions';
import { TRUST } from '../lib/site';
import { captureUTM } from '../lib/tracking';

const SITE = 'https://www.zenotech.app';
const TITLE = 'HVAC Contractor Software India: Projects, AMC, Stock, Tally | ZENO';
const DESCRIPTION = 'One software for your whole HVAC company. AI BOQ import, project costing, AMC and service history, stock, tools, OEM returns and Tally export. Book a free demo.';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Alphatronix Private Limited', brand: 'ZENO', url: SITE, email: 'raviiktyagi@alphatronix.in', telephone: '+91-9891906621' },
    { '@type': 'SoftwareApplication', name: 'ZENO', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android, iOS', url: SITE, description: DESCRIPTION, publisher: { '@id': `${SITE}/#org` } },
    ...[
      ['zeno-14-modules', 'ZENO: 14 modules for HVAC contractors', 'One AC job, followed through all 14 ZENO modules, from the first enquiry to accounts.', 'PT1M31S'],
      ['zeno-app-demo', 'ZENO app demo: where did the profit go?', 'One HVAC project in the ZENO app: BOQ, material, daily report, service history and project cost.', 'PT1M26S'],
    ].map(([file, name, description, duration]) => ({ '@type': 'VideoObject', name, description, duration, uploadDate: '2026-12-29T00:00:00+05:30', thumbnailUrl: `${SITE}/videos/${file}-1600.webp`, contentUrl: `${SITE}/videos/${file}.mp4`, publisher: { '@id': `${SITE}/#org` } })),
  ],
};

const TABS = [
  ['profit', 'How much did this project earn?'],
  ['material', 'Where did the material go?'],
  ['machine', 'When was this AC last serviced?'],
  ['tally', 'Is the Tally data ready?'],
];

const TRAIL = [
  ['In the BOQ', '400 m', 'AI reads the client\'s Excel and sets the budget'],
  ['Bought', '520 m', 'Every order and delivery, vendor by vendor'],
  ['Sent to site', '430 m', 'Who received it, where and when'],
  ['Still in your store', '90 m', 'Use it on the next job before you buy more'],
];

export default function Home() {
  const [tab, setTab] = useState('profit');
  useEffect(() => { captureUTM(); }, []);

  // The hero button starts the video itself, so one press is enough.
  const watch = (e) => {
    e.preventDefault();
    const film = document.getElementById('film');
    film.scrollIntoView({ block: 'center' });
    film.querySelector('.film-start, .film-end button')?.click();
  };

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="ZENO" />
        <meta property="og:title" content="One software runs your whole HVAC company." />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/`} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </Head>
      <div className="home" style={{ color: "#06282b", fontFamily: "Inter, sans-serif", fontSize: "18px", lineHeight: "1.55", overflow: "hidden" }}>
      <header className="home-top" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "24px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px" }}>
      <a href="#top" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "#ffffff" }}>
      <span style={{ width: "40px", height: "40px", borderRadius: "11px", background: "linear-gradient(135deg, #22d3ee, #14b8a6)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#06201f" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M4 5h12L4 15h12"></path></svg></span>
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "0.02em" }}>ZENO</span>
      </a>
      <nav aria-label="Main" className="home-nav" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 30px", fontSize: "16px", fontWeight: "500" }}>
      <a href="#boq" style={{ textDecoration: "none", padding: "12px 0" }}>AI BOQ</a>
      <a href="#machines" style={{ textDecoration: "none", padding: "12px 0" }}>Service history</a>
      <a href="#modules" style={{ textDecoration: "none", padding: "12px 0" }}>Modules</a>
      <a href="#team" style={{ textDecoration: "none", padding: "12px 0" }}>Training</a>
      <a href="/blog" style={{ textDecoration: "none", padding: "12px 0" }}>Blog</a>
      <a href="#demo" style={{ textDecoration: "none", color: "#06282b", background: "#ffffff", borderRadius: "10px", padding: "13px 20px", fontWeight: "600" }}>Book a demo</a>
      </nav>
      </header>
      <main>
      <div className="hero-dark">
      <section id="top" style={{ maxWidth: "1080px", margin: "0 auto", boxSizing: "border-box", padding: "156px 32px 52px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
      <h1 style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(40px, 5.6vw, 78px)", lineHeight: "1.04", letterSpacing: "-0.04em", textWrap: "balance" }}>One software runs your whole HVAC company.</h1>
      <p style={{ margin: "0", fontSize: "21px", lineHeight: "1.55", color: "#c6dfda", maxWidth: "35em", textWrap: "pretty" }}>Projects, service, stock, expenses and Tally export, all connected. Your team enters the work once, ZENO does the rest, and you get your evenings back.</p>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", paddingTop: "6px" }}>
      <a href="#demo" style={{ textDecoration: "none", background: "#a9572a", color: "#ffffff", fontSize: "18px", fontWeight: "600", padding: "17px 28px", borderRadius: "12px" }}>Book a free demo</a>
      <a href="#film" onClick={watch} style={{ textDecoration: "none", color: "#ffffff", fontSize: "18px", fontWeight: "600", padding: "16px 26px", borderRadius: "12px", border: "1px solid #6f9b95" }}>Watch in 90 seconds</a>
      </div>
      </section>
      </div>
      <section aria-label="ZENO in 90 seconds" className="hero-film">
        <Film id="film" name="zeno-14-modules" title="ZENO and its 14 modules" label="Watch in 90 seconds" captions />
      </section>
      <section aria-label="ZENO screens" className="hero-screens" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "0 32px 120px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", background: "#ffffff", borderRadius: "22px", overflow: "hidden", boxShadow: "0 2px 6px rgba(4,38,36,.08), 0 50px 100px -30px rgba(4,38,36,.45)" }}>
      <div style={{ flex: "1 1 270px", boxSizing: "border-box", background: "linear-gradient(180deg, #0a3f3b, #042624)", color: "#ffffff", padding: "32px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
      <p style={{ margin: "0 0 10px", padding: "0 16px", fontSize: "16px", color: "#b9d6d3" }}>What do you want to know?</p>
      {TABS.map(([id, label]) => (<button key={id} type="button" className="ztab" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>))}
      </div>
      <div style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "34px clamp(22px, 2.6vw, 36px) 36px" }}>
      {tab === 'profit' && (<>
      <p style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "24px", lineHeight: "1.3" }}>Green Valley Hospital, VRV installation</p>
      <p style={{ margin: "4px 0 24px", fontSize: "16px", color: "#446160" }}>Income, spending and margin for one project</p>
      <div style={{ overflowX: "auto" }}><img src="/screens/project-costing.webp" width={1442} height={508} alt="Project costing: income ₹19,45,000, spent ₹14,34,700, margin ₹5,10,300. 65% of the work is done and 38% of the budget is spent" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      </>)}
      {tab === 'material' && (<>
      <p style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "24px", lineHeight: "1.3" }}>Refrigerant piping, BOQ against issue</p>
      <p style={{ margin: "4px 0 24px", fontSize: "16px", color: "#446160" }}>Sizes close to their budget turn yellow, before you overspend</p>
      <div style={{ overflowX: "auto" }}><img src="/screens/material.webp" width={1559} height={553} loading="lazy" alt="Copper pipe sizes with budgeted, issued and remaining metres. Three sizes above 80% are marked Warning" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      </>)}
      {tab === 'machine' && (<>
      <p style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "24px", lineHeight: "1.3" }}>Reception Split AC 1, Green Valley Hospital</p>
      <p style={{ margin: "4px 0 24px", fontSize: "16px", color: "#446160" }}>The machine, and all jobs linked to it</p>
      <div style={{ overflowX: "auto", marginBottom: "20px" }}><img src="/screens/machine.webp" width={1438} height={127} loading="lazy" alt="Machine details: split AC, Daikin, model FTKF50TV, serial DK2024GV0101" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      <div style={{ overflowX: "auto" }}><img src="/screens/service-history.webp" width={1438} height={520} loading="lazy" alt="Two closed jobs by Ramesh on 27 December 2026: an AMC visit with the indoor fan motor marked defective, and a complaint job where the motor was replaced" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      </>)}
      {tab === 'tally' && (<>
      <p style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "24px", lineHeight: "1.3" }}>Tally export</p>
      <p style={{ margin: "4px 0 24px", fontSize: "16px", color: "#446160" }}>Pick the vouchers and dates, download, import in Tally</p>
      <img src="/screens/tally-export.webp" width={1156} height={464} loading="lazy" alt="Tally export choices: all vouchers, sales, payments and receipts, purchase" style={{ display: "block", width: "100%", maxWidth: "720px", height: "auto" }} />
      </>)}
      </div>
      </div>
      <p style={{ margin: "18px 0 0", fontSize: "15px", color: "#446160" }}>Real ZENO screens with demo company data.</p>
      </section>
      <section id="connected" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "0 32px 128px" }}>
      <div className="copper">
        <div className="copper-text">
          <h2>The BOQ said 400 metres of copper. You bought 520. Where did it go?</h2>
          <p>The BOQ is in Excel, the order is on WhatsApp and the stock is in a register. So nobody sees the gap until the project is over. In ZENO, one entry moves everything, and you can follow every metre.</p>
          <ol>
            {TRAIL.map(([name, qty, note], i) => (
              <li key={name} className={i === TRAIL.length - 1 ? 'found' : undefined}>
                <strong>{name}</strong><b>{qty}</b><span>{note}</span>
              </li>
            ))}
          </ol>
          <small>Example quantities.</small>
        </div>
        <img src="/photos/vrf-outdoor.webp" width="986" height="878" loading="lazy" alt="Outdoor units and refrigerant piping on a rooftop" />
      </div>
      </section>
      <section id="boq" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "0 32px 128px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 60px", marginBottom: "44px" }}>
      <h2 style={{ flex: "1 1 520px", margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(32px, 3.9vw, 54px)", lineHeight: "1.1", letterSpacing: "-0.035em", textWrap: "balance" }}>Upload the BOQ. AI turns it into stages.</h2>
      <p style={{ flex: "1 1 380px", margin: "0", fontSize: "19px", color: "#34504f" }}>Every client sends a different Excel. ZENO reads most layouts from the first sheet, sorts the items by stage and sets a budget for each one. You check it and say OK.</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", justifyContent: "center", gap: "0" }}>
      <div style={{ flex: "1 1 400px", minWidth: "0", boxSizing: "border-box", background: "#cbdfdb", borderRadius: "22px", padding: "32px 30px" }}>
      <p style={{ margin: "0 0 18px", fontWeight: "600", fontSize: "18px" }}>Client BOQ, as it came</p>
      <ul style={{ margin: "0", padding: "0", listStyle: "none", fontSize: "16px", color: "#1b3a39" }}>
      <li style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderTop: "1px solid #9dbab6" }}><span>Copper Refrigerant Pipe 1/4 inch</span><span style={{ whiteSpace: "nowrap" }}>420 Rmt</span></li>
      <li style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderTop: "1px solid #9dbab6" }}><span>Power Cable 4Cx6 sq.mm</span><span style={{ whiteSpace: "nowrap" }}>140 Rmt</span></li>
      <li style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderTop: "1px solid #9dbab6" }}><span>UPVC Drain Pipe 32 mm</span><span style={{ whiteSpace: "nowrap" }}>310 Rmt</span></li>
      <li style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderTop: "1px solid #9dbab6" }}><span>Readymade Outdoor Stand</span><span style={{ whiteSpace: "nowrap" }}>72 Nos</span></li>
      <li style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderTop: "1px solid #9dbab6" }}><span>Refnet Joint / Y-Branch Kit</span><span style={{ whiteSpace: "nowrap" }}>38 Set</span></li>
      <li style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderTop: "1px solid #9dbab6" }}><span>Control Cable 2Cx1.5 sq.mm</span><span style={{ whiteSpace: "nowrap" }}>650 Rmt</span></li>
      </ul>
      </div>
      <div aria-hidden="true" style={{ flex: "0 0 96px", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 0" }}><span style={{ width: "64px", height: "64px", borderRadius: "32px", background: "#0b625c", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6"></path></svg></span></div>
      <div style={{ flex: "1 1 460px", minWidth: "0", boxSizing: "border-box", boxShadow: "0 24px 60px -30px rgba(4,38,36,.35)", background: "#ffffff", borderRadius: "22px", padding: "32px 30px" }}>
      <p style={{ margin: "0 0 18px", fontWeight: "600", fontSize: "18px" }}>The same BOQ in ZENO</p>
      <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>
      <li style={{ display: "flex", alignItems: "center", gap: "16px", padding: "15px 0", borderTop: "1px solid #d3e2df" }}><span style={{ flex: "0 0 34px", height: "34px", borderRadius: "17px", background: "#0b625c", color: "#ffffff", fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span><span style={{ flex: "1", minWidth: "0" }}><strong style={{ fontWeight: "600" }}>Refrigerant piping</strong><br /><span style={{ fontSize: "16px", color: "#446160" }}>Copper pipe, insulation, refnet joints</span></span><span style={{ fontWeight: "600", whiteSpace: "nowrap" }}>₹19,32,900</span></li>
      <li style={{ display: "flex", alignItems: "center", gap: "16px", padding: "15px 0", borderTop: "1px solid #d3e2df" }}><span style={{ flex: "0 0 34px", height: "34px", borderRadius: "17px", background: "#0b625c", color: "#ffffff", fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span><span style={{ flex: "1", minWidth: "0" }}><strong style={{ fontWeight: "600" }}>Drain piping</strong><br /><span style={{ fontSize: "16px", color: "#446160" }}>UPVC and PVC drain pipe</span></span><span style={{ fontWeight: "600", whiteSpace: "nowrap" }}>₹2,21,300</span></li>
      <li style={{ display: "flex", alignItems: "center", gap: "16px", padding: "15px 0", borderTop: "1px solid #d3e2df" }}><span style={{ flex: "0 0 34px", height: "34px", borderRadius: "17px", background: "#0b625c", color: "#ffffff", fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span><span style={{ flex: "1", minWidth: "0" }}><strong style={{ fontWeight: "600" }}>Electrical</strong><br /><span style={{ fontSize: "16px", color: "#446160" }}>Power cable, control cable, cable tray</span></span><span style={{ fontWeight: "600", whiteSpace: "nowrap" }}>₹3,40,000</span></li>
      <li style={{ display: "flex", alignItems: "center", gap: "16px", padding: "15px 0", borderTop: "1px solid #d3e2df" }}><span style={{ flex: "0 0 34px", height: "34px", borderRadius: "17px", background: "#0b625c", color: "#ffffff", fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span><span style={{ flex: "1", minWidth: "0" }}><strong style={{ fontWeight: "600" }}>Civil and stands</strong><br /><span style={{ fontSize: "16px", color: "#446160" }}>Outdoor unit stands</span></span><span style={{ fontWeight: "600", whiteSpace: "nowrap" }}>₹64,800</span></li>
      </ol>
      </div>
      </div>
      </section>
      <section id="machines" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "0 32px 128px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px" }}>
      <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(32px, 3.9vw, 54px)", lineHeight: "1.1", letterSpacing: "-0.035em", textWrap: "balance" }}>Every machine remembers its own service.</h2>
      <p style={{ margin: "0", fontSize: "19px", color: "#34504f" }}>The client says "this AC was repaired last month". Open the machine and see who went, when, what was done and which part failed.</p>
      <p style={{ margin: "0", fontSize: "19px", color: "#34504f" }}>Split, cassette, VRF, chiller, AHU and ducted units, for every client and every site.</p>
      </div>
      <div style={{ flex: "1 1 600px", minWidth: "0", boxSizing: "border-box", boxShadow: "0 24px 60px -30px rgba(4,38,36,.35)", background: "#ffffff", borderRadius: "22px", padding: "32px" }}>
      <p style={{ margin: "0", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.3" }}>Reception Split AC 1</p>
      <p style={{ margin: "4px 0 20px", fontSize: "16px", color: "#446160" }}>Green Valley Hospital, Main Block</p>
      <div style={{ overflowX: "auto", marginBottom: "20px" }}><img src="/screens/machine.webp" width={1438} height={127} loading="lazy" alt="Machine details: split AC, Daikin, model FTKF50TV, serial DK2024GV0101" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      <p style={{ margin: "0 0 12px", fontSize: "16px", fontWeight: "600" }}>Service history: motor marked faulty, then replaced</p>
      <div style={{ overflowX: "auto" }}><img src="/screens/service-history.webp" width={1438} height={520} loading="lazy" alt="Two closed jobs by Ramesh on 27 December 2026: an AMC visit with the indoor fan motor marked defective, and a complaint job where the motor was replaced" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      </div>
      </section>
      <section id="details" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "0 32px 128px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 64px", marginBottom: "48px" }}>
      <div style={{ flex: "1 1 520px", minWidth: "0" }}>
      <h2 style={{ margin: "0 0 18px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(32px, 3.9vw, 54px)", lineHeight: "1.1", letterSpacing: "-0.035em", textWrap: "balance" }}>We work only for HVAC companies. So we know where the small losses hide.</h2>
      <p style={{ margin: "0", fontSize: "20px", color: "#34504f", maxWidth: "36em" }}>An old drawing at site. A gauge nobody returned. A faulty PCB lying in the store. ZENO keeps a record of each one.</p>
      </div>
      <div style={{ flex: "1 1 420px", minWidth: "0" }}><img className="site-photo" src="/photos/gauge-check.webp" width="900" height="414" loading="lazy" alt="Technician checking refrigerant pressure with a manifold gauge" /></div>
      </div>
      <div style={{ boxShadow: "0 24px 60px -30px rgba(4,38,36,.35)", background: "#ffffff", borderRadius: "22px", padding: "40px clamp(24px, 3vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 52px", marginBottom: "20px" }}>
      <div style={{ flex: "1 1 320px", minWidth: "0" }}>
      <h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "28px", lineHeight: "1.2", letterSpacing: "-0.02em", textWrap: "balance" }}>What happened at site today?</h3>
      <p style={{ margin: "0", color: "#34504f" }}>The site engineer fills one short report: work done, how many people came, what is stuck and the plan for tomorrow. One button shares it on WhatsApp.</p>
      </div>
      <div style={{ flex: "1 1 600px", minWidth: "0", boxSizing: "border-box", border: "1px solid #cddedb", borderRadius: "14px", padding: "18px 8px 14px" }}>
      <p style={{ margin: "0 0 6px", padding: "0 10px", fontWeight: "600" }}>Green Valley Hospital, 5 December 2026</p>
      <picture><source media="(max-width: 700px)" srcSet="/screens/daily-report-phone.webp" width={1160} height={486} /><img src="/screens/daily-report.webp" width={1440} height={316} loading="lazy" alt="Daily site report: refrigerant piping, 40 metres of copper line laid on the 2nd floor, 4 people at site, 3rd floor drawing pending from the client, drain piping planned for tomorrow" style={{ display: "block", width: "100%", height: "auto" }} /></picture>
      </div>
      </div>
      <div style={{ boxShadow: "0 24px 60px -30px rgba(4,38,36,.35)", background: "#ffffff", borderRadius: "22px", padding: "40px clamp(24px, 3vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 52px", marginBottom: "20px" }}>
      <div style={{ flex: "1 1 320px", minWidth: "0" }}>
      <h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "28px", lineHeight: "1.2", letterSpacing: "-0.02em", textWrap: "balance" }}>Build from the right drawing</h3>
      <p style={{ margin: "0", color: "#34504f" }}>The approved revision is marked For Construction. The old one is marked Superseded. You can see who uploaded it, who approved it and when.</p>
      </div>
      <div style={{ flex: "1 1 600px", minWidth: "0", overflowX: "auto", border: "1px solid #cddedb", borderRadius: "14px" }}><img src="/screens/drawing.webp" width={1541} height={493} loading="lazy" alt="Drawing HVAC-01, VRV indoor unit layout: revision R1 marked For Construction, revision R0 marked Superseded" style={{ display: "block", width: "100%", minWidth: "600px", height: "auto" }} /></div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      <div style={{ flex: "1.35 1 520px", minWidth: "0", boxSizing: "border-box", boxShadow: "0 24px 60px -30px rgba(4,38,36,.35)", background: "#ffffff", borderRadius: "22px", padding: "40px clamp(24px, 3vw, 40px)" }}>
      <h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "28px", lineHeight: "1.2", letterSpacing: "-0.02em" }}>Who has the pressure gauge?</h3>
      <p style={{ margin: "0 0 26px", color: "#34504f", maxWidth: "34em" }}>Every tool has a name against it: the store, a technician or a site. When it moves, the record moves with it.</p>
      <div style={{ maxWidth: "640px" }}>
      <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "31.7% 19.7% 19.6% 29%", fontSize: "15px", fontWeight: "600", color: "#34504f", paddingBottom: "10px", borderBottom: "1px solid #cddedb" }}><span>Move</span><span>From</span><span>To</span><span>Now with</span></div>
      <img src="/screens/tool-record.webp" width={745} height={536} loading="lazy" alt="Pressure gauge record: main store to technician, technician to site, site back to main store, then to a technician again" style={{ display: "block", width: "100%", height: "auto" }} />
      </div>
      </div>
      <div style={{ flex: "1 1 380px", minWidth: "0", boxSizing: "border-box", background: "#cbdfdb", borderRadius: "22px", padding: "40px clamp(24px, 3vw, 36px)" }}>
      <h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "28px", lineHeight: "1.2", letterSpacing: "-0.02em", textWrap: "balance" }}>Faulty part? Follow it back to the OEM</h3>
      <p style={{ margin: "0 0 24px", color: "#1b3a39" }}>The technician marks a PCB or motor as defective. ZENO tracks it until you get a new part or the credit.</p>
      <ol style={{ margin: "0", padding: "0", listStyle: "none" }}><li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", borderTop: "1px solid #9dbab6" }}><span aria-hidden="true" style={{ flex: "0 0 14px", height: "14px", borderRadius: "7px", background: "#0b625c" }}></span><span style={{  }}>Pending in your store</span></li><li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", borderTop: "1px solid #9dbab6" }}><span aria-hidden="true" style={{ flex: "0 0 14px", height: "14px", borderRadius: "7px", background: "#0b625c" }}></span><span style={{  }}>Dispatched to the OEM</span></li><li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", borderTop: "1px solid #9dbab6" }}><span aria-hidden="true" style={{ flex: "0 0 14px", height: "14px", borderRadius: "7px", background: "#0b625c" }}></span><span style={{  }}>Received by the OEM</span></li><li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", borderTop: "1px solid #9dbab6" }}><span aria-hidden="true" style={{ flex: "0 0 14px", height: "14px", borderRadius: "7px", background: "#15803d" }}></span><span style={{ fontWeight: "600" }}>Replaced or credited</span></li></ol>
      </div>
      </div>
      </section>
      <section id="modules" className="deep" style={{ color: "#ffffff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px 32px 100px" }}>
      <h2 style={{ margin: "0 0 52px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(32px, 3.9vw, 54px)", lineHeight: "1.1", letterSpacing: "-0.035em", maxWidth: "16em", textWrap: "balance" }}>One login. ZENO switches modules on or off for you.</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "44px 40px" }}>
      <div><h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.3" }}>Win and run projects</h3><ul style={{ margin: "0", padding: "0", listStyle: "none", color: "#bcd8d3", lineHeight: "2" }}><li>CRM</li><li>Projects and AI BOQ</li><li>Subcontractors</li></ul></div>
      <div><h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.3" }}>Control material</h3><ul style={{ margin: "0", padding: "0", listStyle: "none", color: "#bcd8d3", lineHeight: "2" }}><li>Material request</li><li>Purchase</li><li>Store</li><li>Inventory</li><li>Issue and return</li></ul></div>
      <div><h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.3" }}>Serve your clients</h3><ul style={{ margin: "0", padding: "0", listStyle: "none", color: "#bcd8d3", lineHeight: "2" }}><li>Service and AMC</li><li>Tools and assets</li><li>Transport</li></ul></div>
      <div><h3 style={{ margin: "0 0 14px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.3" }}>Know your money</h3><ul style={{ margin: "0", padding: "0", listStyle: "none", color: "#bcd8d3", lineHeight: "2" }}><li>Expenses</li><li>Billing</li><li>Accounts and Tally export</li></ul></div>
      </div>
      <div className="own-way">
        <h3>Need something your own way?</h3>
        <div>
          <p>No two HVAC companies work exactly the same. You may want ZENO linked to your Zoho Mail, a report in your own format, or one extra approval step. Tell us what you need. Before you pay, we tell you if it can be done, how long it takes and what it costs.</p>
          <a href="https://wa.me/919891906621?text=Hi%2C%20I%20want%20to%20ask%20if%20ZENO%20can%20do%20this%20for%20my%20HVAC%20company%3A%20">Ask us on WhatsApp</a>
        </div>
      </div>
      </div>
      </section>
      <section id="team" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "112px 32px 0", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "48px 72px" }}>
      <div style={{ flex: "1 1 520px", minWidth: "0", paddingBottom: "96px" }}>
      <h2 style={{ margin: "0 0 22px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(32px, 3.9vw, 54px)", lineHeight: "1.1", letterSpacing: "-0.035em", textWrap: "balance" }}>"Will my team really use it?"</h2>
      <p style={{ margin: "0 0 32px", fontSize: "19px", color: "#34504f", maxWidth: "34em" }}>Every owner asks this first. So each person gets his own screen with only his own work, and short videos that teach just that.</p>
      <p className="lang-line"><strong>Technicians can work in <span lang="hi">हिन्दी</span> or English.</strong> Try it on the sample phone screen.</p>
      <dl style={{ margin: "0", maxWidth: "600px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", padding: "15px 0", borderTop: "1px solid #a6c2be" }}><dt><strong style={{ fontWeight: "600" }}>Owner and manager</strong><br /><span style={{ fontSize: "16px", color: "#34504f" }}>Approvals, project cost and team activity</span></dt><dd style={{ margin: "0", whiteSpace: "nowrap", fontSize: "16px" }}>18 videos</dd></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", padding: "15px 0", borderTop: "1px solid #a6c2be" }}><dt><strong style={{ fontWeight: "600" }}>Project engineer</strong><br /><span style={{ fontSize: "16px", color: "#34504f" }}>BOQ, checklist and project progress</span></dt><dd style={{ margin: "0", whiteSpace: "nowrap", fontSize: "16px" }}>3 videos</dd></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", padding: "15px 0", borderTop: "1px solid #a6c2be" }}><dt><strong style={{ fontWeight: "600" }}>Site engineer</strong><br /><span style={{ fontSize: "16px", color: "#34504f" }}>Material requests and daily reports</span></dt><dd style={{ margin: "0", whiteSpace: "nowrap", fontSize: "16px" }}>8 videos</dd></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", padding: "15px 0", borderTop: "1px solid #a6c2be" }}><dt><strong style={{ fontWeight: "600" }}>Technician</strong><br /><span style={{ fontSize: "16px", color: "#34504f" }}>His own jobs, machines and tools</span></dt><dd style={{ margin: "0", whiteSpace: "nowrap", fontSize: "16px" }}>2 videos</dd></div></dl>
      </div>
      <div className="site team-phone"><TechPhone /><p>Example of a technician's screen.</p></div>
      </section>
      <section id="working" className="working">
        <div className="working-head">
          <h2>See ZENO working</h2>
          <p>One hospital project in the app: BOQ, copper, daily report, service history and the final margin.</p>
        </div>
        <Film name="zeno-app-demo" title="ZENO app demo" label="Watch the app" spot="right" />
        <p className="film-note">App screens with demo company data. The Excel animation and the technician's phone are examples.</p>
      </section>
      <section id="demo" className="deep" style={{ color: "#ffffff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "104px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "52px 80px" }}>
      <div style={{ flex: "1 1 460px", minWidth: "0" }}>
      <h2 style={{ margin: "0 0 22px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4.6vw, 64px)", lineHeight: "1.06", letterSpacing: "-0.035em", textWrap: "balance" }}>Take your Sunday back.</h2>
      <p style={{ margin: "0", fontSize: "20px", color: "#cfe3e0", maxWidth: "30em" }}>Bring one of your own BOQs to the demo. We will put it into ZENO in front of you, and you decide if it fits your company.</p>
      <p style={{ margin: "28px 0 0", fontSize: "18px", color: "#cfe3e0" }}>Don't like forms? <a href="https://wa.me/919891906621?text=Hi%2C%20I%20want%20a%20ZENO%20demo%20for%20my%20HVAC%20company." style={{ color: "#f3bd97", fontWeight: "600", display: "inline-block", padding: "10px 0" }}>WhatsApp us on +91 98919 06621</a></p>
      </div>
      <LeadForm source="home" />
      </div>
      </section>
      </main>
      <footer style={{ background: "#042624", color: "#cfe3e0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "34px 32px 104px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "14px 40px", fontSize: "16px", borderTop: "1px solid #2b5551" }}>
      <nav aria-label="Footer" style={{ flex: "1 1 100%", display: "flex", flexWrap: "wrap", gap: "4px 28px", paddingBottom: "10px" }}>
        {[...solutionLinks, ['/blog', 'Blog'], ['/book-demo', 'Book a free demo'], ['/privacy', 'Privacy'], ['/terms', 'Terms']].map(([h, n]) => <a key={h} href={h} style={{ color: "#ffffff", padding: "10px 0" }}>{n}</a>)}
      </nav>
      <span>ZENO is a product of Alphatronix Private Limited, New Delhi. {TRUST.join(', ')}</span>
      <span style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px" }}><a href="https://wa.me/919891906621" style={{ color: "#ffffff", padding: "10px 0" }}>WhatsApp +91 98919 06621</a><a href="mailto:raviiktyagi@alphatronix.in" style={{ color: "#ffffff", padding: "10px 0" }}>raviiktyagi@alphatronix.in</a></span>
      </div>
      </footer>
      </div>
    </>
  );
}
