import './footer.css';

const links = [
  { label: 'Home', href: '#' },
  { label: 'Latest Posts', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
];

function SocialIcon({ title, children }) {
  return (
    <a className="footer-social" href="#" aria-label={title} title={title}>
      {children}
    </a>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">Sunrise Blog</div>
          <p className="footer-tagline">
            A warm place for stories, ideas, and thoughtful reads.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <h4 className="footer-heading">Explore</h4>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-newsletter">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="footer-muted">
            Get new posts in your inbox (no spam).
          </p>
          <form
            className="footer-form"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter signup"
          >
            <input
              className="footer-input"
              type="email"
              placeholder="Email address"
              autoComplete="email"
              inputMode="email"
              required
            />
            <button className="footer-btn" type="submit">
              Subscribe
            </button>
          </form>

          <div className="footer-socials" aria-label="Social links">
            <SocialIcon title="Twitter / X">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.2L6.6 22H3.5l7.3-8.4L1 2h6.4l4.3 5.5L18.9 2zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20z" />
              </svg>
            </SocialIcon>
            <SocialIcon title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .6c-6.6 0-12 5.4-12 12 0 5.3 3.4 9.8 8.2 11.4.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2.9-.3 1.9-.4 2.8-.4.9 0 1.9.1 2.8.4 2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2.1v3.1c0 .4.2.7.8.6C20.6 22.4 24 17.9 24 12.6c0-6.6-5.4-12-12-12z" />
              </svg>
            </SocialIcon>
            <SocialIcon title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.4 20.4h-3.6v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.8H8.9V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.2zM4.9 7.4c-1.2 0-2.1-1-2.1-2.1 0-1.2 1-2.1 2.1-2.1 1.2 0 2.1 1 2.1 2.1 0 1.2-1 2.1-2.1 2.1zM6.7 20.4H3.1V9h3.6v11.4z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-inner footer-bottom-inner">
          <p className="footer-copy">© {year} Sunrise Blog. All rights reserved.</p>
          <p className="footer-mini">
            Built with <span aria-hidden="true">♥</span> in the Sunrise palette.
          </p>
        </div>
      </div>
    </footer>
  );
}


