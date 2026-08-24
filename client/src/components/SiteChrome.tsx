/** Signal & Structure design reminder: navigation behaves like a calm technical index, not a generic marketing navbar. */
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { personal, social } from "@/data/portfolio";

type HeaderProps = {
  page?: "home" | "projects" | "detail";
};

export function SiteHeader({ page = "home" }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const linkPrefix = page === "home" ? "" : "/";
  const navItems = [
    { label: "Work", href: page === "home" ? "#work" : "/projects" },
    { label: "Skills", href: `${linkPrefix}#skills` },
    { label: "About", href: `${linkPrefix}#about` },
    { label: "Contact", href: `${linkPrefix}#contact` },
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label="Suman Karki home">
          <BrandMark className="brand__mark" />
          <span className="brand__name">{personal.name.toUpperCase()}</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.label} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={`mailto:${social.email}`}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.label} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href={`mailto:${social.email}`} onClick={() => setOpen(false)}>
            Let’s talk ↗
          </a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <BrandMark className="footer-mark" />
        <div>
          <strong>{personal.name}</strong>
          <span>Full-Stack Developer & AI/ML Enthusiast</span>
        </div>
      </div>
      <p>Build the system. Study the signal.</p>
      <div className="footer-links">
        <a href={social.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={`mailto:${social.email}`}>Email</a>
      </div>
    </footer>
  );
}

function BrandMark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="12" fill="#111113" />
      <path d="M47 14H25c-7 0-11 4-11 10v2c0 6 4 10 11 10h14v6H14v8h25c7 0 11-4 11-10v-2c0-6-4-10-11-10H25v-6h22v-8Z" fill="#F4F4F5" />
      <path d="M42 14h6v14l8-14h7L53 32l10 18h-7l-8-14v14h-6V14Z" fill="#F4F4F5" />
      <path d="M39 28h9v8h-9z" fill="#77777D" />
    </svg>
  );
}
