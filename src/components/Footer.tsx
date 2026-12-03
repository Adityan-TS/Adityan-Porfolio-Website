import { siteConfig, socials } from "@/data/config";

const sections = [
  { href: "#home", label: "top" },
  { href: "#projects", label: "projects" },
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#highlights", label: "highlights" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const activeSocials = socials.filter((social) => social.url !== "#");

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-mast" aria-hidden="true">
          adityan
        </p>
        <div className="footer-row">
          <span>
            © {year} {siteConfig.name}
          </span>
          <ul className="footer-links" aria-label="Sections">
            {sections.map((s) => (
              <li key={s.href}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
          <ul className="footer-links" aria-label="Elsewhere">
            {activeSocials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <social.icon size={16} aria-hidden="true" />
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
