// In components/BlogSection.js
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { urlFor } from '../lib/sanity';

export default function BlogSection({ posts, title }) {
  return (
    <section id="blog" className="section">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        {posts?.length > 0 ? (
          <div className="blog-grid">
            {posts.map((post) => (
              <Link key={post._id} href={`/post/${post.slug.current}`} className="post-card">
                <div className="post-image-container">
                  {post.mainImage && (
                    <Image 
                      src={urlFor(post.mainImage).width(500).height(300).url()}
                      alt={post.title}
                      width={500}
                      height={300}
                      style={{ objectFit: 'cover' }}
                    />
                  )}
                </div>
                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p>{format(new Date(post.publishedAt), 'd MMMM, yyyy')}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p style={{textAlign: 'center'}}>لا توجد منشورات لعرضها بعد.</p>
        )}
      </div>
    </section>
  );
}