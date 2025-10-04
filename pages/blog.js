// In pages/blog.js
import Head from 'next/head';
import { client } from '../lib/sanity';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogSection from '../components/BlogSection';

export async function getStaticProps() {
  // Fetch ALL posts, not just 3
  const posts = await client.fetch(`*[_type == "post"] | order(publishedAt desc)`);
  return {
    props: {
      posts,
    },
    revalidate: 60,
  };
}

export default function BlogPage({ posts }) {
  return (
    <>
      <Head>
        <title>المدونة | محمد العموري</title>
      </Head>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <BlogSection posts={posts} title="كل المنشورات" />
      </main>
      <Footer />
    </>
  );
}