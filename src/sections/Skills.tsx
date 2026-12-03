const skillGroups = [
  {
    command: "programming",
    args: ["Python", "Flutter", "Java", "MySQL"],
    summary: "Building applications across mobile, desktop, and AI workflows.",
  },
  {
    command: "design",
    args: ["HTML", "CSS", "Figma", "Adobe Photoshop"],
    summary: "Turning ideas into polished interfaces and product visuals.",
  },
  {
    command: "ai-research",
    args: ["PyTorch", "deep learning & computer vision"],
    summary: "Combining machine learning, experimentation, and leadership.",
  },
  {
    command: "product",
    args: ["product strategy", "productivity and scheduling systems", "end-to-end development & deployment"],
    summary: "Taking a product from the idea to people using it.",
  },
];

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="head">
          <h2>What I reach for.</h2>
          <p className="lead">Core strengths, as a man page would list them.</p>
        </div>
        <dl className="ref">
          {skillGroups.map((g) => (
            <div className="ref-row" key={g.command}>
              <dt>
                {g.command} <span className="args">{g.args.join(", ")}</span>
              </dt>
              <dd>{g.summary}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
