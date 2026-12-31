import Layout from '../../components/Layout';
import { livePosts, showDate } from '../../lib/posts';

export default function Blog({ list }) {
  return (
    <Layout path="/blog" title="Blog for HVAC contractors | ZENO" description="Short, practical articles for HVAC contractors in India: project costing, copper and material tracking, site work, service and AMC.">
      <section className="wrap blog">
        <h1>Blog for HVAC contractors</h1>
        <p className="blog-intro">Short, practical articles on project cost, material, site work and service.</p>
        <ul className="blog-list">
          {list.map((p) => (
            <li key={p.slug}>
              <h2><a href={`/blog/${p.slug}`}>{p.title}</a></h2>
              <p>{p.description}</p>
              <time dateTime={p.date}>{showDate(p.date)}</time>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
export const getStaticProps = () => ({ props: { list: livePosts.map(({ slug, date, title, description }) => ({ slug, date, title, description })) } });
