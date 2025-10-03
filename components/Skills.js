export default function Skills() {
    return (
        <section id="skills" className="section bg-light">
            <div className="container">
                <h2 className="section-title">الخبرات التقنية</h2>
                <div className="skills-grid">
                    <div className="skill-card">
                        <i className="fas fa-mobile-alt"></i>
                        <h3>تطوير التطبيقات</h3>
                        <p>إتقان لغات Python, Java, و Flutter لتطوير تطبيقات متعددة المنصات.</p>
                    </div>
                    <div className="skill-card">
                        <i className="fas fa-code"></i>
                        <h3>تطوير الويب</h3>
                        <p>تصميم واجهات عصرية وتكامل احترافي مع خدمات Google Firebase.</p>
                    </div>
                    <div className="skill-card">
                        <i className="fas fa-shield-alt"></i>
                        <h3>الأمن السيبراني</h3>
                        <p>معرفة بآليات الحماية والاختراق الأخلاقي باستخدام أدوات Kali Linux.</p>
                    </div>
                    <div className="skill-card">
                        <i className="fas fa-volume-up"></i>
                        <h3>الهندسة الصوتية</h3>
                        <p>خبرة في تسجيل ومعالجة الصوت بجودة عالية للمشاريع الرقمية.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}