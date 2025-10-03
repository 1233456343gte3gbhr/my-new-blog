import Image from 'next/image';

export default function Projects() {
    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">أبرز المشاريع</h2>
                <div className="projects-grid">
                   <div className="project-card">
                        <Image src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1080&auto=format&fit=crop" alt="صورة مشروع" width={500} height={300} style={{ objectFit: 'cover' }} />
                        <div className="project-info">
                            <h3>تطبيق لمساعدة المكفوفين</h3>
                            <p>تطبيق موبايل يساعد المستخدمين المكفوفين على التعرّف على العالم من حولهم باستخدام الذكاء الاصطناعي.</p>
                            <div className="tags">
                                <span>Flutter</span>
                                <span>Firebase</span>
                                <span>Vision API</span>
                            </div>
                        </div>
                    </div>
                    <div className="project-card">
                        <Image src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1080&auto=format&fit=crop" alt="صورة مشروع" width={500} height={300} style={{ objectFit: 'cover' }} />
                        <div className="project-info">
                            <h3>موقع إلكتروني احترافي</h3>
                            <p>موقع تعريفي جذاب وسريع لشركة ناشئة، مع لوحة تحكم بسيطة لتحديث المحتوى.</p>
                            <div className="tags">
                                <span>HTML</span>
                                <span>CSS</span>
                                <span>JavaScript</span>
                                <span>Firebase</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}