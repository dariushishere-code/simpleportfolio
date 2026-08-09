import Link from 'next/link';
import Terminal from './Terminal';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <Reveal>
          <div className="eyebrow-badge">
            <span className="pulse-dot" aria-hidden="true" />
            Available for work
          </div>

          <h1 className="hero-headline">
            I make interfaces
            <br />
            <em>feel inevitable.</em>
          </h1>

          <p className="hero-sub">
            Alireza Ebrahimi — front-end developer focused on fast, precise interfaces built with React and Next.js.
            Currently open to new roles and freelance work.
          </p>

          <div className="cta-group">
            <Link href="/#work" className="btn btn-primary">
              View my work
            </Link>
            <Link href="/#contact" className="btn btn-secondary">
              Get in touch
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <Terminal />
        </Reveal>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to about section">
        <span />
      </a>
    </section>
  );
}
