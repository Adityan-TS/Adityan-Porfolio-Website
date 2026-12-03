import { socials } from "@/data/config";

export function Contact() {
  const handles: Record<string, string> = {
    GitHub: "github.com/Adityan-TS",
    LinkedIn: "linkedin.com/in/adityan-srinivasan",
    Email: "thirumani.adityan@gmail.com",
  };

  return (
    <section className="close" aria-labelledby="contact-head">
      <div className="container close-grid">
        <div>
          <h2 id="contact-head">Read the code, then say hi.</h2>
          <p className="lead">Every project above lives on GitHub. Email and LinkedIn reach me directly.</p>
        </div>
        <ul className="contacts">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target={s.url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
                <span>{s.name.toLowerCase()}</span>
                <span>{handles[s.name] ?? s.url}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
