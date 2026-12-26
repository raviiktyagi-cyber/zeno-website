import Layout from '../components/Layout';
import LeadForm from '../components/LeadForm';

export default function BookDemo() {
  return (
    <Layout path="/book-demo" bar={false} title="Book a free demo | ZENO for HVAC contractors"
      description="See ZENO in a 15-minute call: material, project cost and team work for HVAC contractors. We call you within 24 hours.">
      <section className="demo demo-page">
        <div className="wrap demo-in">
          <div>
            <h1>Book your free demo</h1>
            <p>In a 15-minute call we show you:</p>
            <ul className="plain">
              <li>where your material is, site by site</li>
              <li>how a project’s cost adds up</li>
              <li>what your technicians and engineers will see</li>
              <li>the price for your team</li>
            </ul>
            <p>Keep one BOQ in Excel ready. We load it in front of you.</p>
          </div>
          <LeadForm source="book-demo" />
        </div>
      </section>
    </Layout>
  );
}
