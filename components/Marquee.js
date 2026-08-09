const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Responsive Design', 'Git', 'Accessibility'];

// Infinite-scrolling ticker strip. Renders the list twice back-to-back
// so the CSS animation can loop seamlessly at -50%.
export default function Marquee() {
  const items = [...SKILLS, ...SKILLS];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((skill, i) => (
          <span className="marquee-item" key={`${skill}-${i}`}>
            {skill} <span className="sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
