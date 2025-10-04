// In components/Navbar.js
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // This function closes the menu when the user navigates to a new page
  useEffect(() => {
    const handleRouteChange = () => {
      setIsOpen(false);
    };

    router.events.on('routeChangeComplete', handleRouteChange);

    // Cleanup the event listener on component unmount
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <header>
      <nav className="navbar">
        <div className="container">
          {/* Logo links to the homepage */}
          <Link href="/" className="logo">
            محمد العموري
          </Link>

          {/* Mobile menu state is controlled by isOpen */}
          <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
            <li><Link href="/#about" onClick={() => setIsOpen(false)}>عني</Link></li>
            <li><Link href="/#skills" onClick={() => setIsOpen(false)}>الخبرات</Link></li>
            <li><Link href="/#projects" onClick={() => setIsOpen(false)}>المشاريع</Link></li>
            {/* This link now goes to the /contact page */}
            <li><Link href="/contact" onClick={() => setIsOpen(false)}>تواصل</Link></li>
          </ul>

          {/* Hamburger icon that toggles the menu */}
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