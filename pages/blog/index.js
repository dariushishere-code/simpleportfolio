import Link from 'next/link';
import SEO from '../../components/SEO';
import Layout from '../../components/Layout';
import { getSortedPostsData } from '../../lib/posts';

export async function getStaticProps() {
  const posts = getSortedPostsData();
  return { props: { posts } };
}

export default function BlogIndex({ posts }) {
  return (
    <>
      <SEO title="Blog — Alireza Ebrahimi" description="Notes on front-end development, projects, and everything in between." />
      <Layout>
        <section className="container blog-header">
          <span className="label-eyebrow">Blog</span>
          <h1 className="section-heading">Notes from the journey.</h1>
          <p className="body-text" style={{ maxWidth: '38rem' }}>
            Thoughts on front-end development, side projects, and life along the way.
          </p>
        </section>

        <section className="container" style={{ paddingBottom: '6rem' }}>
          <div className="blog-list">
            {posts.length === 0 && <p className="blog-empty">No posts yet — check back soon.</p>}

            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-post-card">
                <span className="blog-post-date">
                  {post.date
                    ? new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                    : ''}
                </span>
                <h2 className="blog-post-title">{post.title}</h2>
                <p className="blog-post-excerpt">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </Layout>
    </>
  );
}
