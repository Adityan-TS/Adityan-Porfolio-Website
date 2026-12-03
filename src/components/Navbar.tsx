"use client";

import { useEffect, useState } from "react";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#highlights", label: "Highlights" },
];

const spyIds = ["home", ...navItems.map((item) => item.href.replace("#", ""))];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [retracted, setRetracted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "light" ? "light" : "dark";
    setTheme(nextTheme);

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let current = spyIds[0];
        for (let i = spyIds.length - 1; i >= 0; i--) {
          const el = document.getElementById(spyIds[i]);
          if (el && el.getBoundingClientRect().top <= 130) {
            current = spyIds[i];
            break;
          }
        }
        setActive(current);
        setRetracted(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    localStorage.setItem("theme", nextTheme);
  };

  return (
    <header className={`masthead${retracted ? " is-retracted" : ""}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="banner">
        <div className="container">
          <span className="banner-note">Computer Science at UW-Madison, from Abu Dhabi</span>
          <a className="link banner-link" href="https://github.com/Adityan-TS" target="_blank" rel="noopener noreferrer">
            github.com/Adityan-TS
          </a>
        </div>
      </div>
      <nav className="bar" aria-label="Sections">
        <div className="container">
          <a href="#home" className="wordmark" aria-label="Adityan Srinivasan, back to top">
            adityan
          </a>
          <ul className="navlinks">
            {navItems.map((item, i) => {
              const id = item.href.replace("#", "");
              return (
                <li key={item.href}>
                  <a href={item.href} aria-current={active === id ? "true" : undefined}>
                    <span>{i + 1}</span>
                    {item.label.toLowerCase()}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="bar-end">
            <button
              type="button"
              onClick={toggleTheme}
              className="mode"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? "light mode" : "dark mode"}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
