// In pages/contact.js
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>تواصل معي | محمد العموري</title>
      </Head>
      
      <Navbar />

      <main>
        <section className="section contact-page-section">
          <div className="container">
            <h1 className="section-title">تواصل معي</h1>
            <p className="contact-page-subtitle">هل لديك سؤال، فكرة مشروع، أو ترغب في العمل معاً؟ املأ النموذج أدناه وسأقوم بالرد عليك في أقرب وقت ممكن.</p>
            
            <form 
              action="https://formsubmit.co/amsaidplea@gmail.com" 
              method="POST" 
              className="contact-form"
            >
              {/* Form Group for Name */}
              <div className="form-group">
                <label htmlFor="name">الاسم:</label>
                <input type="text" id="name" name="name" required />
              </div>
              
              {/* Form Group for Email */}
              <div className="form-group">
                <label htmlFor="email">البريد الإلكتروني:</label>
                <input type="email" id="email" name="email" required />
              </div>

              {/* Form Group for Message */}
              <div className="form-group">
                <label htmlFor="message">الرسالة:</label>
                <textarea id="message" name="message" rows="6" required></textarea>
              </div>

              {/* FormSubmit Settings */}
              {/* This field redirects the user to a 'thank you' page on your site */}
              <input type="hidden" name="_next" value="https://mohammed-laamori.vercel.app/thank-you" />
              {/* This field disables the reCAPTCHA */}
              <input type="hidden" name="_captcha" value="false" />

              <button type="submit" className="btn">إرسال الرسالة</button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}