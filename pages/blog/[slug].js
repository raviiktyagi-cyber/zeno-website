import Head from 'next/head';
import Layout from '../../components/Layout';
import { livePosts, showDate } from '../../lib/posts';
import { SITE_URL } from '../../lib/site';

const Block = ({ b: [type, v, link] }) => {
  if (type === 'h2') return <h2>{v}</h2>;
  if (type === 'ul') return <ul>{v.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (type === 'ol') return <ol>{v.map((x) => <li key={x}>{x}</li>)}</ol>;
  return <p>{v}{link && <> <a href={link[1]}>{link[0]}</a></>}</p>;
};

export default function Post({ post }) {
  const org = { '@type': 'Organization', name: 'ZENO', url: SITE_URL };
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, author: org, publisher: org, mainEntityOfPage: `${SITE_URL}/blog/${post.slug}` };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <Layout path={`/blog/${post.slug}`} title={`${post.title} | ZENO`} description={post.description}>
      <Head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, faq]).replace(/</g, '\\u003c') }} /></Head>
      <article className="wrap post">
        <a href="/blog">All articles</a>
        <h1>{post.title}</h1>
        <time dateTime={post.date}>{showDate(post.date)}</time>
        {post.body.map((b, i) => <Block key={i} b={b} />)}
        <h2>Common questions</h2>
        {post.faqs.map(([q, a]) => <section key={q}><h3>{q}</h3><p>{a}</p></section>)}
        <aside className="post-cta">
          <p>See it with one of your own projects. 15 minutes, free.</p>
          <a className="btn btn-main" href="/book-demo">Book a free demo</a>
        </aside>
      </article>
    </Layout>
  );
}
export const getStaticPaths = () => ({ paths: livePosts.map(({ slug }) => ({ params: { slug } })), fallback: false });
export const getStaticProps = ({ params }) => ({ props: { post: livePosts.find((p) => p.slug === params.slug) } });
