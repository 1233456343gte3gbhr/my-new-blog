// In pages/post/[slug].js
import { client, urlFor } from '../../lib/sanity';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { format } from 'date-fns';

export async function getStaticPaths() {
  const posts = await client.fetch(`*[_type == "post"]{'slug': slug.current}`);
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const post = await client.fetch(`
    *[_type == "post" && slug.current == $slug][0]{
      ...,
      author->,
      "categories": categories[]->title
    }
  `, {
    slug: params.slug,
  });
  return { props: { post }, revalidate: 60 };
}

export default function PostPage({ post }) {
  if (!post) return <div>Loading...</div>;

  return (
    <>
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={`اقرأ المقالة الكاملة بعنوان: ${post.title}`} />
      </Head>
      
      <Navbar />
      
      <main>
        <article className="post-container">
          {/* Post Header */}
          <header className="post-header">
            <div className="container">
              <div className="post-categories">
                {post.categories?.map((category) => (
                  <span key={category} className="post-category-badge">{category}</span>
                ))}
              </div>
              <h1 className="post-title">{post.title}</h1>
              <div className="post-meta">
                <p>بواسطة: {post.author?.name || 'غير معروف'}</p>
                <span>&bull;</span>
                <p>{format(new Date(post.publishedAt), 'd MMMM, yyyy')}</p>
              </div>
            </div>
          </header>

          {/* Main Image */}
          {post.mainImage && (
            <div className="post-main-image-wrapper">
              <Image 
                src={urlFor(post.mainImage).width(1200).height(600).url()}
                alt={post.title}
                width={1200}
                height={600}
                priority={true} // Makes the main image load faster
                style={{ objectFit: 'cover' }}
              />
            </div>
          )}

          {/* Post Body */}
          <div className="post-body-container container">
            <div className="post-body">
              <PortableText value={post.body} />
            </div>
          </div>

        </article>
      </main>

      <Footer />
    </>
  );
}