import { createContext, useContext, type ReactNode } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { aboutBlocks, figures, profile, projectSlugs, skillGroups, timeline, type Kind } from "@/data/content";
import inputShot from "@/hybridnet-input.png";
import enhancedShot from "@/hybridnet-enhanced.png";

export type Theme = "light" | "dark";

export type Ctx = {
  run: (line: string) => void;
  clear: () => void;
  history: string[];
  theme: Theme;
  setTheme: (t: Theme) => void;
  matrix: () => void;
  reboot: () => void;
};

export const RunContext = createContext<(line: string) => void>(() => {});

// A command name inside output that runs when clicked, so nobody has to type.
export function Cmd({ c, children }: { c: string; children?: ReactNode }) {
  const run = useContext(RunContext);
  return (
    <button type="button" className="cmd" onClick={() => run(c)}>
      {children ?? c}
    </button>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="link" href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
      {children}
    </a>
  );
}

const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const slugFor = (id: string) => Object.entries(projectSlugs).find(([, v]) => v === id)?.[0] ?? id;

type Command = {
  name: string;
  desc?: string;
  usage?: string;
  args?: string[];
  aliases?: string[];
  run: (args: string[], ctx: Ctx) => ReactNode | null;
};

export function Welcome() {
  return (
    <div className="welcome">
      <p className="dim">Last login: today on ttys001 from {profile.from}</p>
      <p className="out-lead">{profile.line}</p>
      <p>
        Type <Cmd c="help" /> for every command, or start with <Cmd c="projects" />. Tab completes, arrow keys walk your history.
      </p>
    </div>
  );
}

function Help() {
  const shown = commands.filter((c) => c.desc);
  return (
    <table className="help">
      <caption className="muted">Commands. Click one or type it.</caption>
      <tbody>
        {shown.map((c) => (
          <tr key={c.name}>
            <th scope="row">
              <Cmd c={c.name} />
              {c.usage ? <span className="muted"> {c.usage}</span> : null}
            </th>
            <td>{c.desc}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Projects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <div>
      <p className="muted">total {featured.length}. Run open with a name to see one.</p>
      <ol className="ls">
        {featured.map((p, i) => (
          <li key={p.id}>
            <span className="muted">{String(i + 1).padStart(2, "0")}</span>
            <Cmd c={`open ${slugFor(p.id)}`}>{slugFor(p.id)}/</Cmd>
            <span>{p.title}</span>
            <span className="muted">{p.typeLabel ?? "Mobile App"}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OpenProject({ slug }: { slug: string }) {
  const id = projectSlugs[slug];
  const p = projects.find((x) => x.id === id);
  if (!p) {
    return (
      <p>
        open: no such project: {slug}. Try <Cmd c="projects" />.
      </p>
    );
  }
  const shot = p.screenshots?.[0];
  const isHybrid = slug === "hybridnet";
  return (
    <article className="project">
      <h2>{p.title}</h2>
      <p className="muted">{p.typeLabel ?? "Mobile App"}</p>
      <p className="out-body">{p.description}</p>
      <ul className="tags" aria-label="Stack">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {isHybrid ? (
        <figure className="diff">
          <div className="diff-head">
            <span>--- a/robot_input.png</span>
            <span>+++ b/enhanced.png</span>
          </div>
          <div className="diff-shots">
            <div className="shot">
              <Image src={inputShot} alt="A dark, low-light street photo of a parked car, as the robot camera sees it" fill sizes="(min-width: 60rem) 34vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="shot">
              <Image src={enhancedShot} alt="The same photo after HybridEnhancementNet, the car and street clearly visible" fill sizes="(min-width: 60rem) 34vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
          <ol className="diff-lines" aria-label="What HybridEnhancementNet changes">
            <li className="del"><span className="mark" aria-hidden="true">-</span><span>robotic vision lost in low light</span></li>
            <li className="add"><span className="mark" aria-hidden="true">+</span><span>Zero-DCE and CIDNet, combined in one network</span></li>
            <li className="add"><span className="mark" aria-hidden="true">+</span><span>PSNR 27.46 dB and SSIM 0.956 on the LOL dataset</span></li>
          </ol>
        </figure>
      ) : shot ? (
        <figure className="shot-frame">
          <div className={`shot ${p.deviceType === "mobile" ? "shot--tall" : ""}`}>
            <Image src={shot} alt={`${p.title} screenshot`} fill sizes="(min-width: 60rem) 40vw, 90vw" style={{ objectFit: "contain" }} />
          </div>
        </figure>
      ) : null}
      {p.github ? (
        <p>
          <span className="muted">repo </span>
          <Ext href={p.github}>{short(p.github)}</Ext>
        </p>
      ) : null}
    </article>
  );
}

function About() {
  return (
    <div className="about">
      {aboutBlocks.map((b) => (
        <section key={b.title}>
          <h2 className="md-h">{b.title}</h2>
          <p className="out-body">{b.body}</p>
          {b.tags ? (
            <ul className="tags" aria-label="Current tools">
              {b.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <pre className="ascii" aria-label="Route from Abu Dhabi to Madison">{`+---------------+             +---------------+
|  Abu Dhabi    |  -------->  |  Madison      |
|  Mayoor       |   robotics  |  UW-Madison   |
|  2022 to 2026 |   math club |  2026 to 2030 |
+---------------+             +---------------+`}</pre>
    </div>
  );
}

function Stats() {
  return (
    <ul className="figures">
      {figures.map((f) => (
        <li key={f.value}>
          <span className="figure">{f.value}</span>
          <small># {f.note}</small>
        </li>
      ))}
    </ul>
  );
}

function Skills() {
  return (
    <dl className="ref">
      {skillGroups.map((g) => (
        <div key={g.command}>
          <dt>
            {g.command} <span className="args">{g.args.join(", ")}</span>
          </dt>
          <dd>{g.summary}</dd>
        </div>
      ))}
    </dl>
  );
}

const kinds: Record<string, Kind> = { education: "education", experience: "experience", research: "research", programs: "research" };

function Highlights({ filter }: { filter?: Kind }) {
  const rows = filter ? timeline.filter((t) => t.kind === filter) : timeline;
  return (
    <div>
      <p className="muted">
        {rows.length} entries, newest first. Filter: <Cmd c="highlights education">education</Cmd>{" "}
        <Cmd c="highlights experience">experience</Cmd> <Cmd c="highlights research">research</Cmd>
      </p>
      <ol className="log">
        {rows.map((t) => (
          <li key={t.key}>
            <div>
              <time className="muted">{t.date}</time>
              <span className="kind">{t.kind === "research" ? "program" : t.kind}</span>
            </div>
            <div>
              <h3>{t.title}</h3>
              <p className="muted">{t.subtitle}</p>
            </div>
            <p className="out-body">{t.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Contact() {
  const rows = [
    { k: "github", v: short(profile.github), href: profile.github },
    { k: "linkedin", v: short(profile.linkedin), href: profile.linkedin },
    { k: "email", v: profile.email, href: `mailto:${profile.email}` },
  ];
  return (
    <dl className="contacts">
      {rows.map((r) => (
        <div key={r.k}>
          <dt className="muted">{r.k}</dt>
          <dd>
            <Ext href={r.href}>{r.v}</Ext>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Neofetch() {
  const art = String.raw`    _       _______  _____
   / \     |__   __|/ ____|
  / _ \       | |  | (___
 / ___ \      | |   \___ \
/_/   \_\     | |   ____) |
              |_|  |_____/`;
  const info: [string, string][] = [
    ["user", "adityan@portfolio"],
    ["os", "UW-Madison CS, 2026 to 2030"],
    ["host", "Abu Dhabi, now Madison"],
    ["shell", "python, flutter, java"],
    ["packages", "4 projects, 9 log entries"],
    ["users", "700+"],
    ["interns led", "25+"],
    ["hobbies", "chess, robotics"],
  ];
  return (
    <div className="neofetch">
      <pre className="ascii accent" aria-hidden="true">{art}</pre>
      <dl>
        {info.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Chess() {
  return (
    <div>
      <pre className="ascii" aria-label="A chess board after 1. e4 e5 2. Nf3 Nc6 3. Bb5, the Ruy Lopez">{`  +-----------------+
8 | r . b q k b n r |
7 | p p p p . p p p |
6 | . . n . . . . . |
5 | . B . . p . . . |
4 | . . . . P . . . |
3 | . . . . . N . . |
2 | P P P P . P P P |
1 | R N B Q K . . R |
  +-----------------+
    a b c d e f g h`}</pre>
      <p className="muted">1. e4 e5 2. Nf3 Nc6 3. Bb5. The Ruy Lopez. Adityan has competed nationally in chess; your move is better spent on <Cmd c="contact" />.</p>
    </div>
  );
}

const files: Record<string, string> = {
  "about.md": "about",
  "skills.txt": "skills",
  "highlights.log": "highlights",
  "contact": "contact",
  "projects": "projects",
  "projects/": "projects",
  "stats": "stats",
};

export const commands: Command[] = [
  { name: "help", desc: "list every command", aliases: ["?", "man"], run: () => <Help /> },
  { name: "whoami", desc: "who this is", run: () => <Welcome /> },
  { name: "about", desc: "education, focus, what drives me", run: () => <About /> },
  { name: "projects", desc: "the four repos", aliases: ["ls projects", "work"], run: () => <Projects /> },
  {
    name: "open",
    desc: "open one project",
    usage: "<name>",
    args: Object.keys(projectSlugs),
    run: (args) =>
      args[0] ? (
        <OpenProject slug={args[0].replace(/\/$/, "").toLowerCase()} />
      ) : (
        <p>
          usage: open &lt;name&gt;. Names: {Object.keys(projectSlugs).map((s) => <Cmd key={s} c={`open ${s}`}>{s} </Cmd>)}
        </p>
      ),
  },
  { name: "stats", desc: "the numbers", run: () => <Stats /> },
  { name: "skills", desc: "what I reach for", run: () => <Skills /> },
  {
    name: "highlights",
    desc: "education, experience, research",
    usage: "[education|experience|research]",
    args: ["education", "experience", "research"],
    aliases: ["experience", "education", "research"],
    run: (args) => <Highlights filter={args[0] ? kinds[args[0].toLowerCase()] : undefined} />,
  },
  { name: "contact", desc: "github, linkedin, email", run: () => <Contact /> },
  {
    name: "github",
    desc: "open my GitHub",
    run: () => {
      window.open(profile.github, "_blank", "noopener");
      return <p>opening <Ext href={profile.github}>{short(profile.github)}</Ext></p>;
    },
  },
  {
    name: "linkedin",
    run: () => {
      window.open(profile.linkedin, "_blank", "noopener");
      return <p>opening <Ext href={profile.linkedin}>{short(profile.linkedin)}</Ext></p>;
    },
  },
  {
    name: "email",
    run: () => {
      window.location.href = `mailto:${profile.email}`;
      return <p>opening mail to <Ext href={`mailto:${profile.email}`}>{profile.email}</Ext></p>;
    },
  },
  {
    name: "theme",
    desc: "switch light and dark",
    usage: "[light|dark]",
    args: ["light", "dark"],
    run: (args, ctx) => {
      const next: Theme = args[0] === "light" || args[0] === "dark" ? args[0] : ctx.theme === "dark" ? "light" : "dark";
      ctx.setTheme(next);
      return <p className="muted">theme set to {next}</p>;
    },
  },
  { name: "clear", desc: "clear the screen", run: (_a, ctx) => { ctx.clear(); return null; } },
  { name: "reboot", desc: "replay the boot", run: (_a, ctx) => { ctx.reboot(); return null; } },
  {
    name: "history",
    run: (_a, ctx) => (
      <ol className="history">
        {ctx.history.map((h, i) => (
          <li key={i}>
            <span className="muted">{String(i + 1).padStart(3, " ")}</span> <Cmd c={h}>{h}</Cmd>
          </li>
        ))}
      </ol>
    ),
  },
  {
    name: "ls",
    run: () => (
      <p className="ls-files">
        <Cmd c="about">about.md</Cmd> <Cmd c="projects">projects/</Cmd> <Cmd c="skills">skills.txt</Cmd>{" "}
        <Cmd c="highlights">highlights.log</Cmd> <Cmd c="stats">stats</Cmd> <Cmd c="contact">contact</Cmd>
      </p>
    ),
  },
  {
    name: "cat",
    args: Object.keys(files),
    run: (args, ctx) => {
      const target = files[args[0] ?? ""];
      if (!target) return <p>cat: {args[0] ?? ""}: No such file. Try <Cmd c="ls" />.</p>;
      return find(target)?.run([], ctx) ?? null;
    },
  },
  {
    name: "cd",
    args: ["projects", "~", ".."],
    run: (args, ctx) => (args[0] && args[0].startsWith("proj") ? find("projects")?.run([], ctx) ?? null : <p className="muted">you are already home.</p>),
  },
  { name: "pwd", run: () => <p>/home/guest/adityan</p> },
  { name: "date", run: () => <p>{new Date().toString()}</p> },
  { name: "echo", run: (args) => <p>{args.join(" ")}</p> },
  { name: "neofetch", run: () => <Neofetch /> },
  { name: "chess", run: () => <Chess /> },
  {
    name: "matrix",
    run: (_a, ctx) => {
      ctx.matrix();
      return <p className="muted">wake up, guest. (any key stops it)</p>;
    },
  },
  {
    name: "sudo",
    run: (args) =>
      args.join(" ").includes("sandwich") ? (
        <p>okay.</p>
      ) : (
        <p>guest is not in the sudoers file. This incident will be reported to Adityan.</p>
      ),
  },
  { name: "rm", run: () => <p>nice try.</p> },
  { name: "exit", aliases: ["logout", "quit"], run: () => <p>there is no exit, only <Cmd c="contact" />.</p> },
  { name: "vim", aliases: ["nano", "emacs", "code"], run: () => <p>this terminal is read only. To edit things with Adityan, try <Cmd c="contact" />.</p> },
  { name: "hello", aliases: ["hi", "hey"], run: () => <p>hi. Try <Cmd c="whoami" /> or <Cmd c="projects" />.</p> },
  { name: "coffee", run: () => <p>brewing. While you wait: <Cmd c="open focusforge" />.</p> },
  { name: "make", run: (args) => <p>{args.join(" ").includes("sandwich") ? "what? make it yourself." : "make: nothing to be done."}</p> },
];

export function find(name: string) {
  const n = name.toLowerCase();
  return commands.find((c) => c.name === n || c.aliases?.includes(n));
}

export function complete(input: string): { value: string; options: string[] } {
  const parts = input.replace(/^\s+/, "").split(/\s+/);
  if (parts.length <= 1) {
    const p = (parts[0] ?? "").toLowerCase();
    const options = commands.map((c) => c.name).filter((n) => n.startsWith(p));
    return { value: options.length === 1 ? `${options[0]} ` : commonPrefix(options) || input, options };
  }
  const cmd = find(parts[0]);
  const last = parts[parts.length - 1].toLowerCase();
  const options = (cmd?.args ?? []).filter((a) => a.startsWith(last));
  const head = parts.slice(0, -1).join(" ");
  const value = options.length === 1 ? `${head} ${options[0]}` : options.length ? `${head} ${commonPrefix(options)}` : input;
  return { value, options };
}

function commonPrefix(list: string[]) {
  if (!list.length) return "";
  let p = list[0];
  for (const s of list) while (!s.startsWith(p)) p = p.slice(0, -1);
  return p;
}

export function suggest(name: string) {
  const n = name.toLowerCase();
  return commands.map((c) => c.name).find((c) => c.startsWith(n.slice(0, 2)));
}
