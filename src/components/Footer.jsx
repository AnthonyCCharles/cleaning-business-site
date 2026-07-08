import { BUSINESS, NAV_LINKS } from "../siteData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <a href="#home" className="logo footer-logo">
            <span className="logo-mark">🧽</span>
            {BUSINESS.name}
          </a>
          <p>{BUSINESS.tagline}</p>
        </div>

        <nav className="footer-nav">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contact">
          <a href={BUSINESS.phoneHref}>📞 {BUSINESS.phone}</a>
          <a href={`mailto:${BUSINESS.email}`}>✉️ {BUSINESS.email}</a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
