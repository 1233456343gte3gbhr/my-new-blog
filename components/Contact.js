import Image from 'next/image';

export default function Contact() {
    return (
        <section id="contact" className="section bg-light">
            <div className="container">
                 <h2 className="section-title">تواصل معي</h2>
                 <div className="contact-layout">
                    <div className="contact-details">
                        <p className="contact-subtitle">هل لديك فكرة مشروع أو فرصة عمل؟ يسعدني أن أسمع منك!</p>
                        <div className="contact-email">
                            <strong>البريد الإلكتروني:</strong> <a href="mailto:amsaidplea@gmail.com">amsaidplea@gmail.com</a>
                        </div>
                        <div className="social-links">
                            <a href="https://www.facebook.com/laamori77?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
                            <a href="https://www.instagram.com/laamori77?igsh=MW0zdGJidzE4ZXZ4dQ==" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                            <a href="https://youtube.com/@mohammedlaamori?si=b7KaN6YXwhoBx2kS" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
                            <a href="https://t.me/mohammedlaamori" target="_blank" rel="noopener noreferrer"><i className="fab fa-telegram"></i></a>
                        </div>
                        <div className="additional-experience">
                            <h3>خبراتي الرئيسية</h3>
                            <ul>
                                <li><i className="fas fa-check-circle"></i> تطوير تطبيقات Android وFlutter بشكل احترافي</li>
                                <li><i className="fas fa-check-circle"></i> برمجة مشاريع بايثون متقدمة مع واجهات رسومية</li>
                                <li><i className="fas fa-check-circle"></i> تصميم وبناء مواقع إلكترونية متكاملة وعصرية</li>
                                <li><i className="fas fa-check-circle"></i> إدارة محتوى إلكتروني ونشر احترافي على المنصات</li>
                                <li><i className="fas fa-check-circle"></i> خبرة في أدوات تطوير حديثة وقواعد بيانات ديناميكية</li>
                            </ul>
                        </div>
                    </div>
                    <div className="profile-image-container">
                        <Image src="/img/profile.jpg" alt="صورة محمد العموري" width={250} height={250} style={{ objectFit: 'cover' }}/>
                    </div>
                 </div>
            </div>
        </section>
    );
}