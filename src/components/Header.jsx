import { useState } from "react";
import { BUSINESS, NAV_LINKS } from "../siteData";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#home" className="logo">
          <span className="logo-mark">🧽</span>
          {BUSINESS.name}
        </a>

        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href={BUSINESS.phoneHref} className="header-phone">
            📞 {BUSINESS.phone}
          </a>
          <a href="#contact" className="btn btn-accent">
            Free Quote
          </a>
        </div>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
