import Layout from '../components/Layout';

export default function NotFound() {
  return (
    <Layout path="/" noindex title="Page not found | ZENO">
      <section className="wrap note-page">
        <h1>This page does not exist</h1>
        <p>The link may be old. The home page has everything about ZENO.</p>
        <a className="btn btn-main" href="/">Go to the home page</a>
      </section>
    </Layout>
  );
}
