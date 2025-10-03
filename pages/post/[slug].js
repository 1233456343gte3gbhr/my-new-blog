// In pages/post/[slug].js

import { client, urlFor } from '../../lib/sanity'; // نستدعي أدوات الاتصال
import Image from 'next/image';
import { PortableText } from '@portabletext/react'; // سنقوم بتثبيت هذه الأداة
import Head from 'next/head';
import Navbar from '../../components/Navbar'; // نستدعي القائمة
import Footer from '../../components/Footer'; // نستدعي التذييل

// 1. هذه الدالة تخبر Next.js بكل الصفحات التي يجب بناؤها
export async function getStaticPaths() {
  const posts = await client.fetch(`*[_type == "post"]{'slug': slug.current}`);
  
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return { paths, fallback: 'blocking' };
}

// 2. هذه الدالة تجلب بيانات كل صفحة على حدة
export async function getStaticProps({ params }) {
  const post = await client.fetch(`
    *[_type == "post" && slug.current == $slug][0]{
      ...,
      author->
    }
  `, {
    slug: params.slug,
  });

  return { props: { post } };
}

// 3. هذا هو المكون الذي يعرض الصفحة
export default function PostPage({ post }) {
  if (!post) return <div>جاري تحميل المنشور...</div>;

  return (
    <>
      <Head>
        <title>{post.title}</title>
      </Head>
      
      <Navbar />
      
      <main className="container" style={{ paddingTop: '10rem', paddingBottom: '5rem' }}>
        <article>
          <h1>{post.title}</h1>
          <p>بواسطة: {post.author?.name || 'غير معروف'} </p>
          
          {post.mainImage && (
            <div style={{ margin: '2rem 0', position: 'relative', width: '100%', height: '400px' }}>
              <Image 
                src={urlFor(post.mainImage).url()}
                alt={post.title}
                layout="fill"
                objectFit="cover"
              />
            </div>
          )}

          <div className="post-body">
            <PortableText value={post.body} />
          </div>

        </article>
      </main>

      <Footer />
    </>
  );
}