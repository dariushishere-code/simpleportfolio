import { useEffect, useState } from 'react';

export default function Footer() {
  // Computed on the client so the year stays correct even though this
  // page is statically generated once at build time.
  const [year, setYear] = useState(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer section-border">
      <div className="container footer-row">
        <span>© {year ?? ''} Alireza Ebrahimi. All rights reserved.</span>
        <span className="label-eyebrow">Designed &amp; built with care</span>
      </div>
    </footer>
  );
}
