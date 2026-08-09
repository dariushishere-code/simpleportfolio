import Reveal from './Reveal';

const STACK = ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'];

export default function About() {
  return (
    <section id="about" className="section section-border">
      <div className="container about-grid">
        <Reveal>
          <span className="label-eyebrow">About</span>
          <h2 className="section-heading">
            Building the parts
            <br />
            people actually touch.
          </h2>
          <p className="body-text">
            I&apos;m Alireza — a front-end developer working mainly in HTML, CSS, JavaScript, React and Next.js. I
            care about interfaces that feel instant and code that&apos;s easy for the next person — often future me
            — to pick up.
          </p>
          {/* TODO: replace this paragraph with your real story — background,
              what got you into front-end development, what you're focused on now */}
          <p className="body-text">
            I&apos;m always working on something new and writing about the process on the blog — the wins, the
            bugs, and everything in between.
          </p>
        </Reveal>

        <Reveal delay={80} className="about-side">
          <div className="about-photo">
            {/* TODO: swap for a different photo any time — just replace
                /public/images/alireza-photo.jpg and keep the same filename,
                or update the src below if you rename the file */}
            <img src="/images/alireza-photo.jpg" alt="Portrait of Alireza Ebrahimi" width={900} height={1234} loading="lazy" />
          </div>
          <div className="tech-pills tech-pills-about">
            {STACK.map((tech) => (
              <span className="tech-pill" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
