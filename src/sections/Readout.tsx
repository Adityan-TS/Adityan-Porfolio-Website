const figures = [
  { value: "700+", note: "# users of the productivity apps and browser tools" },
  { value: "25+", note: "# interns led at Zeriux Labs" },
  { value: "Top 12", note: "# of 4,800+ teams, Create Apps Championship (best youth category)" },
  { value: "96%", note: "# NeuroMedic accuracy on CT and MRI scans" },
];

export function Readout() {
  return (
    <section className="section section--s" aria-label="Snapshot in numbers">
      <div className="container">
        <div className="readout">
          <p className="readout-cmd">
            <span className="prompt">~ $ </span>wc --impact ~/adityan
          </p>
          <ul className="figures">
            {figures.map((f) => (
              <li key={f.value}>
                <span className="figure">{f.value}</span>
                <small>{f.note}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
