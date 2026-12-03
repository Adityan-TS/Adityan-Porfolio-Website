"use client";

import { useEffect, useRef } from "react";

const blocks = [
  {
    title: "Education and leadership",
    body: "I am studying Computer Science at the University of Wisconsin-Madison after graduating from Mayoor Private School in Abu Dhabi, where I served as Robotics Team Lead and President of the Math Club. I have competed nationally in both chess and robotics.",
  },
  {
    title: "Current focus",
    body: "I enjoy building products that solve everyday problems. Most of my work today involves productivity software, browser tools and applied AI projects that people can actually use.",
    tags: ["Python", "Flutter", "Java", "MySQL", "AI Research"],
  },
  {
    title: "What drives me",
    body: "I’m driven by the process of turning ideas into working systems, especially in productivity, AI and applied machine learning. Most of my work starts with curiosity and ends with something people can actually use.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll("[data-reveal]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="section section--l">
      <div className="container">
        <div className="head">
          <h2>Abu Dhabi to Madison.</h2>
          <p className="lead">Adityan Thirumani Srinivasan, computer science student at UW-Madison.</p>
        </div>

        <div className="about">
          <div className="session" ref={ref}>
            <div className="session-bar">
              <span>
                <span className="prompt">~ $ </span>cat about.md
              </span>
              <span>3 sections</span>
            </div>
            <div className="session-body">
              {blocks.map((b, i) => (
                <div key={b.title} data-reveal style={{ ["--i" as string]: i }}>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                  {b.tags ? (
                    <ul className="tags" aria-label="Current tools">
                      {b.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <figure className="route">
            <pre aria-label="Route from Abu Dhabi to Madison">{`+---------------+
|  `}<b>Abu Dhabi</b>{`    |
|  Mayoor       |
|  2022 to 2026 |
+-------+-------+
        |
        |  robotics lead
        |  math club
        v
+-------+-------+
|  `}<b>Madison</b>{`      |
|  UW-Madison   |
|  2026 to 2030 |
+---------------+`}</pre>
            <figcaption>Two cities, one build log.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
