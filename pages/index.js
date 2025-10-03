// In pages/index.js
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { client, urlFor } from '../lib/sanity';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

// This function runs at build time to fetch data from Sanity
export async function getStaticProps() {
  // We fetch the last 3 published posts
  const posts = await client.fetch(`
    *[_type == "post"] | order(publishedAt desc)[0...3] {
      _id,
      title,
      slug,
      mainImage,
      publishedAt
    }
  `);

  return {
    props: {
      posts,
    },
    revalidate: 60, // Re-generate the page every 60 seconds if new data comes in
  };
}


export default function HomePage({ posts }) {
  return (
    <>
      <Head>
        <title>محمد العموري | مطور برمجيات</title>
        <meta name="description" content="موقع السيرة الذاتية لمحمد العموري، مطور برمجيات ومبتكر حلول تقنية." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        />
      </Head>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />

        {/* ============== NEW BLOG SECTION ============== */}
        <section id="blog" className="section">
          <div className="container">
            <h2 className="section-title">آخر المنشورات</h2>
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
              <p style={{textAlign: 'center'}}>لا توجد منشورات لعرضها بعد. قم بإضافة أول منشور لك في لوحة التحكم!</p>
            )}
          </div>
        </section>
        {/* ============================================== */}
        
        <Contact />
      </main>
      <Footer />
    </>
  );
}