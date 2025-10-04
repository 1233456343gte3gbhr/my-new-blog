// In pages/index.js
import Head from 'next/head';
import Link from 'next/link';
import { client } from '../lib/sanity';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import BlogSection from '../components/BlogSection'; // Import the new component

// This function still fetches posts and projects
export async function getStaticProps() {
  const postsQuery = `*[_type == "post"] | order(publishedAt desc)[0...3] { _id, title, slug, mainImage, publishedAt }`;
  const projectsQuery = `*[_type == "project"] | order(_createdAt desc) { _id, title, mainImage, description, tags, projectLink, sourceCode }`;

  const posts = await client.fetch(postsQuery);
  const projects = await client.fetch(projectsQuery);

  return {
    props: {
      posts,
      projects,
    },
    revalidate: 60,
  };
}

export default function HomePage({ posts, projects }) {
  const siteUrl = "https://mohammed-laamori.vercel.app";
  const socialImage = `${siteUrl}/img/profile.jpg`;

  return (
    <>
      <Head>
        <title>محمد العموري | مطور برمجيات</title>
        <meta name="description" content="موقع السيرة الذاتية لمحمد العموري، مطور برمجيات ومبتكر حلول تقنية." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="google-site-verification" content="yeOEQVwiE37" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="محمد العموري | مطور برمجيات" />
        <meta property="og:description" content="موقع السيرة الذاتية لمحمد العموري، مطور برمجيات ومبتكر حلول تقنية." />
        <meta property="og:image" content={socialImage} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:type" content="website" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="محمد العموري | مطور برمجيات" />
        <meta name="twitter:description" content="موقع السيرة الذاتية لمحمد العموري، مطور برمجيات ومبتكر حلول تقنية." />
        <meta name="twitter:image" content={socialImage} />
      </Head>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects projects={projects} />
        
        <BlogSection posts={posts} title="آخر المنشورات" />
        
        <div className="view-all-container">
            <Link href="/blog" className="btn">
              عرض كل المنشورات
            </Link>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}