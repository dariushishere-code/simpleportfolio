import { useEffect, useRef, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

// A vertical rail of dots on the right edge that tracks which section
// of the home page is in view, and lets you jump to any section.
// Hidden on small screens and for prefers-reduced-motion users who'd
// rather not have scroll-spy behavior running.
export default function ScrollRail() {
  const [active, setActive] = useState('top');
  const observerRef = useRef(null);

  useEffect(() => {
    const sectionEls = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!sectionEls.length) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    sectionEls.forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <nav className="scroll-rail" aria-label="Page sections">
      {SECTIONS.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className={`rail-dot ${active === section.id ? 'is-active' : ''}`}
          aria-label={`Go to ${section.label} section`}
          aria-current={active === section.id ? 'true' : undefined}
        >
          <span className="rail-label" aria-hidden="true">
            {section.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
