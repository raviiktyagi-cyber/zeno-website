import Head from 'next/head';
import Layout from '../components/Layout';
import LeadForm from '../components/LeadForm';
import BoqStage from '../components/BoqStage';
import PipeTrace from '../components/PipeTrace';
import Video from '../components/Video';
import { CostScreen, TechPhone } from '../components/Screens';
import { solutions, solutionLinks } from '../lib/solutions';
import { VIDEOS } from '../lib/site';

const visuals = { cost: CostScreen, stock: PipeTrace, phone: TechPhone };

export default function Solution({ slug }) {
  const s = solutions[slug];
  const V = visuals[s.visual];
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <Layout path={`/${slug}`} title={s.title} description={s.description}>
      <Head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} /></Head>
      <section className={V ? 'hero hero-side' : 'hero'}>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>{s.h1}</h1>
            <p>{s.intro}</p>
            <div className="acts"><a className="btn btn-main" href="#demo">Book a free demo</a></div>
          </div>
          {V ? <div className="hero-visual"><V />{s.visual !== 'stock' && <p className="cap">Example screen.</p>}</div> : <BoqStage />}
        </div>
      </section>
      <section className="wrap sec">
        <h2>What changes in your daily work</h2>
        <dl className="answers">{s.points.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        {s.visual === 'boq' && <Video id={VIDEOS.boq} title="BOQ to project in 45 seconds" />}
        {s.visual === 'phone' && <Video id={VIDEOS.technician} title="A technician’s day in ZENO" />}
      </section>
      <section className="wrap sec faq">
        <h2>Common questions</h2>
        <div>{s.faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section id="demo" className="demo">
        <div className="wrap demo-in">
          <div>
            <h2>See it with your own work</h2>
            <p>A 15-minute call. We show this part of ZENO first, then anything else you ask for, and tell you the price.</p>
            <p>Also see: {solutionLinks.filter(([h]) => h !== `/${slug}`).map(([h, n], i) => <span key={h}>{i > 0 && ', '}<a href={h}>{n}</a></span>)}</p>
          </div>
          <LeadForm source={slug} full />
        </div>
      </section>
    </Layout>
  );
}
export const getStaticPaths = () => ({ paths: Object.keys(solutions).map((slug) => ({ params: { slug } })), fallback: false });
export const getStaticProps = ({ params }) => ({ props: { slug: params.slug } });
