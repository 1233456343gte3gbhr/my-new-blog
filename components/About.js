import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">ملخص احترافي</h2>
        <div className="about-content">
          <Image 
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1080&auto=format&fit=crop" 
            alt="صورة رمزية للبرمجة" 
            width={500} 
            height={300} 
            style={{ objectFit: 'cover', borderRadius: '10px' }} 
          />
          <p>
            أمتلك عقلية متعددة التخصصات تجمع بين تطوير التطبيقات، تصميم المواقع، والأمن السيبراني. انطلاقاً من فضول شخصي، بنيت خبرة عملية في تحويل الأفكار إلى مشاريع حقيقية، مع تركيز خاص على تطوير تقنيات مساعدة تخدم المجتمع. أؤمن بأن البرمجة هي الأداة الأقوى لحل المشكلات، وأسعى لتسخير مهاراتي في بناء حلول إنسانية ومبتكرة.
          </p>
        </div>
      </div>
    </section>
  );
}