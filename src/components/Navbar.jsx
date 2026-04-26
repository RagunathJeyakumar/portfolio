import { useState, useEffect } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = ['projects', 'about', 'skills', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-nav">
      <div className="navbar__inner">
        <a href="#" className="navbar__logo">
          <span className="navbar__logo-mark">⬡</span>
          <span className="navbar__logo-text">RAGUNATH</span>
        </a>
        <div className="navbar__links">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`navbar__link ${activeSection === link.href.slice(1) ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="navbar__cta">
          <span>Let's Talk</span>
          <span className="material-icons navbar__cta-icon">arrow_forward</span>
        </a>
      </div>
    </nav>
  );
}
