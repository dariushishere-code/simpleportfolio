import Link from 'next/link';
import SEO from '../../components/SEO';
import Layout from '../../components/Layout';
import { getAllPostSlugs, getPostData } from '../../lib/posts';

export async function getStaticPaths() {
  const paths = getAllPostSlugs();
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const post = await getPostData(params.slug);
  return { props: { post } };
}

export default function BlogPost({ post }) {
  const dateStr = post.date
    ? new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '';

  return (
    <>
      <SEO title={`${post.title} — Alireza Ebrahimi`} description={post.excerpt} />
      <Layout>
        <article className="container blog-post-full">
          <Link href="/blog" className="back-link">
            ← Back to blog
          </Link>
          <span className="blog-post-date">{dateStr}</span>
          <h1 className="blog-post-title">{post.title}</h1>
          <div className="blog-post-body" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        </article>
      </Layout>
    </>
  );
}
