import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  // Header background appears once the page has scrolled a bit.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Move focus into/out of the mobile menu when it opens/closes.
  useEffect(() => {
    if (menuOpen) {
      const firstLink = menuRef.current?.querySelector('a, button');
      firstLink?.focus();
    } else {
      toggleRef.current?.focus();
    }
  }, [menuOpen]);

  // Escape closes the menu; Tab is trapped inside it while open.
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeydown(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (e.key === 'Tab' && menuRef.current) {
        const focusable = Array.from(menuRef.current.querySelectorAll('a, button'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [menuOpen]);

  const links = [
    { href: '/#about', label: 'About' },
    { href: '/#work', label: 'Work' },
    { href: '/blog', label: 'Blog' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <header id="site-header" className={scrolled ? 'scrolled' : ''}>
      <nav className="nav container">
        <Link href="/#top" className="logo">
          Alireza<span className="logo-dot">.</span>
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/#contact" className="btn btn-secondary nav-cta">
          Say hello
        </Link>

        <button
          ref={toggleRef}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </nav>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? '' : 'hidden'}`} ref={menuRef}>
        <div className="mobile-menu-panel">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="mobile-link" onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn btn-primary mobile-cta" onClick={() => setMenuOpen(false)}>
            Say hello
          </Link>
        </div>
      </div>
    </header>
  );
}
