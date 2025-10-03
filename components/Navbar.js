import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setIsOpen(false);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header>
      <nav className="navbar">
        <div className="container">
          <Link href="#hero" className="logo">محمد العموري</Link>
          <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
            <li><Link href="#about" onClick={() => setIsOpen(false)}>عني</Link></li>
            <li><Link href="#skills" onClick={() => setIsOpen(false)}>الخبرات</Link></li>
            <li><Link href="#projects" onClick={() => setIsOpen(false)}>المشاريع</Link></li>
            <li><Link href="#contact" onClick={() => setIsOpen(false)}>تواصل</Link></li>
          </ul>
          <div className={isOpen ? "hamburger active" : "hamburger"} onClick={() => setIsOpen(!isOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>
    </header>
  );
}