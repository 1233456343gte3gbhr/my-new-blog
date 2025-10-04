// In pages/thank-you.js
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ThankYouPage() {
  return (
    <>
      <Head>
        <title>شكراً لك! | محمد العموري</title>
      </Head>
      <Navbar />
      <main>
        <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', textAlign: 'center' }}>
          <div className="container">
            <h1 className="section-title">شكراً لتواصلك معي!</h1>
            <p className="contact-page-subtitle">لقد استلمت رسالتك بنجاح وسأقوم بالرد عليها في أقرب فرصة.</p>
            <Link href="/" className="btn">
              العودة إلى الصفحة الرئيسية
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}