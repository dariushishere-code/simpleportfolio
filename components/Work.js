import Reveal from './Reveal';

/*
  TODO — Project details to fill in yourself:

  1. "Gold Marketplace" below is a placeholder based on what you described
     (a marketplace for buying/selling gold). Swap in the real description,
     tech stack tags, live link, and star count once you have them.

  2. "Cyberpunk Portfolio" links to alirezaebrahimi.tech as requested.
     Double-check the tech stack tags match what that site is actually
     built with, and swap the description for your own words if you want.

  3. The last two cards are empty placeholders — replace with real projects,
     or delete the <article> blocks entirely and adjust the grid classes
     on the remaining cards (see comments in globals.css under "Bento grid").
*/

export default function Work() {
  return (
    <section id="work" className="section section-border">
      <div className="container">
        <Reveal className="section-header">
          <span className="label-eyebrow">Selected work</span>
          <h2 className="section-heading">Projects I&apos;m proud of.</h2>
        </Reveal>

        <div className="bento-grid">
          {/* ---- Featured: Gold Marketplace ---- */}
          <Reveal as="article" className="project-card card-featured" data-spotlight>
            <SpotlightLayer />
            <div className="card-inner">
              <div className="card-top">
                <span className="project-tag">Featured</span>
                <ExternalIcon />
              </div>
              <Sparkline />
              <div>
                <h3 className="card-title">Gold Marketplace</h3>
                <p className="card-desc">
                  {/* TODO: replace with your real project description */}
                  A marketplace platform for buying and selling gold — built with a focus on trust, clear pricing,
                  and a fast checkout flow.
                </p>
                <div className="tech-pills">
                  {/* TODO: confirm these match the real stack */}
                  <span className="tech-pill-sm">Next.js</span>
                  <span className="tech-pill-sm">React</span>
                  <span className="tech-pill-sm">Node.js</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---- Cyberpunk Portfolio (alirezaebrahimi.tech) ---- */}
          <Reveal
            as="a"
            href="https://alirezaebrahimi.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card card-cyber"
            data-spotlight
            delay={60}
          >
            <SpotlightLayer />
            <div className="card-inner">
              <div className="card-top">
                <span className="project-tag">Personal site</span>
                <ExternalIcon />
              </div>
              <div>
                <h3 className="cyber-title">Cyberpunk Portfolio</h3>
                <p className="card-desc">
                  {/* TODO: adjust this description if you'd word it differently */}
                  My personal site at alirezaebrahimi.tech — a neon, cyberpunk-styled portfolio built to stand
                  apart from typical minimal templates.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ---- Placeholder project 3 ---- */}
          <Reveal as="article" className="project-card card-text-wide" data-spotlight style={{ transitionDelay: '60ms' }}>
            <SpotlightLayer />
            <div className="card-inner">
              <div className="card-top">
                <span className="project-tag">Web app</span>
                <ExternalIcon />
              </div>
              <div>
                {/* TODO: replace with a real project */}
                <h3 className="card-title-sm">Project Three</h3>
                <p className="card-desc">One line about what it is and the stack you used.</p>
              </div>
            </div>
          </Reveal>

          {/* ---- Placeholder project 4 ---- */}
          <Reveal as="article" className="project-card card-text-wide" data-spotlight style={{ transitionDelay: '120ms' }}>
            <SpotlightLayer />
            <div className="card-inner">
              <div className="card-top">
                <span className="project-tag">Web app</span>
                <ExternalIcon />
              </div>
              <div>
                {/* TODO: replace with a real project */}
                <h3 className="card-title-sm">Project Four</h3>
                <p className="card-desc">One line about what it is and the stack you used.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SpotlightLayer() {
  // Renders the radial-gradient div that main.js's pointermove
  // listener (attached via the data-spotlight attribute) positions.
  return <div className="spotlight" />;
}

function ExternalIcon() {
  return (
    <svg className="external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
    </svg>
  );
}

function Sparkline() {
  return (
    <svg className="sparkline" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        points="0,45 30,42 60,44 90,30 120,33 150,20 180,24 210,12 240,16 270,6 300,10"
        fill="none"
        stroke="url(#sparkGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="sparkGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5E6AD2" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#8B93E8" stopOpacity="1" />
        </linearGradient>
      </defs>
    </svg>
  );
}
