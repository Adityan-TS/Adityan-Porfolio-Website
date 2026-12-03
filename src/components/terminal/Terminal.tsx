"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github, Linkedin, Moon, Sun, SquareTerminal } from "lucide-react";
import { Cmd, RunContext, Welcome, complete, find, suggest, type Ctx, type Theme } from "./commands";
import { Boot } from "./Boot";
import { Matrix } from "./Matrix";
import { profile } from "@/data/content";

type Entry = { id: number; cmd: string | null; out: ReactNode };

const TOUR = ["whoami", "projects", "about", "skills", "highlights", "contact"];
const CHIPS = ["projects", "about", "skills", "highlights", "contact", "help"];
const LABELS: Record<string, string> = {
  whoami: "Who this is",
  projects: "Selected work",
  open: "Project",
  about: "About",
  skills: "Skills",
  highlights: "Highlights",
  contact: "Contact",
  help: "Commands",
  stats: "Numbers",
  neofetch: "System",
};

function Prompt() {
  return (
    <span className="ps1" aria-hidden="true">
      <span className="ps1-user">guest@adityan </span>
      <span className="ps1-dir">~ </span>
      <span className="ps1-arrow">&gt; </span>
    </span>
  );
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, cmd: null, out: <Welcome /> }]);
  const [booting, setBooting] = useState(false);
  const [entering, setEntering] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState<number | null>(null);
  const [theme, setThemeState] = useState<Theme>("dark");
  const [matrix, setMatrix] = useState(false);
  const [section, setSection] = useState("whoami");
  const [failed, setFailed] = useState(false);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLElement>(null);
  const scrollTo = useRef<number | null>(null);

  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = () => window.matchMedia("(pointer: fine)").matches;

  // Boot once per browser session, never under reduced motion.
  useLayoutEffect(() => {
    setThemeState(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    let seen = true;
    try {
      seen = sessionStorage.getItem("booted") === "1";
      sessionStorage.setItem("booted", "1");
    } catch {}
    if (!seen && !reduce()) setBooting(true);
  }, []);

  const endBoot = useCallback(() => {
    setBooting(false);
    setEntering(true);
    setTimeout(() => setEntering(false), 800);
  }, []);

  useEffect(() => {
    if (!booting && fine()) inputRef.current?.focus({ preventScroll: true });
  }, [booting]);

  useEffect(() => {
    const id = scrollTo.current;
    if (id === null) return;
    scrollTo.current = null;
    const el = document.getElementById(`entry-${id}`);
    const screen = screenRef.current;
    if (!el || !screen) return;
    // Keep up to three folded commands in view above the new output, never half a line.
    let anchor: HTMLElement = el;
    for (let k = 0; k < 3; k++) {
      const prev = anchor.previousElementSibling as HTMLElement | null;
      if (!prev || !prev.classList.contains("is-folded")) break;
      anchor = prev;
    }
    screen.scrollTo({ top: anchor === el ? Math.max(0, el.offsetTop - 16) : Math.max(0, anchor.offsetTop - 8) });
  }, [entries]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.dataset.theme = t;
    document.documentElement.style.colorScheme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {}
  }, []);

  const push = (e: Omit<Entry, "id">) => {
    const id = nextId.current++;
    scrollTo.current = id;
    setEntries((en) => [...en, { id, ...e }]);
  };

  const run = useCallback(
    (raw: string) => {
      const line = raw.trim();
      setInput("");
      setHIndex(null);
      if (line) setHistory((h) => [...h, line]);
      let cleared = false;
      let rebooted = false;
      const ctx: Ctx = {
        run: () => {},
        clear: () => {
          cleared = true;
        },
        history: line ? [...history, line] : history,
        theme,
        setTheme,
        matrix: () => {
          if (!reduce()) setMatrix(true);
        },
        reboot: () => {
          rebooted = true;
        },
      };
      let out: ReactNode = null;
      let error = false;
      if (line) {
        const [name, ...args] = line.split(/\s+/);
        const whole = find(line);
        const cmd = whole ?? find(name);
        if (cmd) {
          out = cmd.run(whole ? [] : args, ctx);
          setSection(cmd.name);
        } else {
          error = true;
          const guess = suggest(name);
          out = (
            <p>
              <span className="err">zsh: command not found: {name}</span>
              {guess ? (
                <>
                  {" "}Did you mean <Cmd c={guess} />?
                </>
              ) : null}{" "}
              Try <Cmd c="help" />.
            </p>
          );
        }
      }
      setFailed(error);
      if (rebooted) {
        setEntries([{ id: nextId.current++, cmd: null, out: <Welcome /> }]);
        setSection("whoami");
        if (reduce()) return;
        setBooting(true);
        return;
      }
      if (cleared) {
        setEntries([]);
        return;
      }
      push({ cmd: line, out });
      if (fine()) inputRef.current?.focus({ preventScroll: true });
    },
    [history, theme, setTheme]
  );

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(input);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const { value, options } = complete(input);
      if (options.length > 1 && value.trim() === input.trim()) push({ cmd: input, out: <p className="dim">{options.join("   ")}</p> });
      setInput(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const i = hIndex === null ? history.length - 1 : Math.max(0, hIndex - 1);
      setHIndex(i);
      setInput(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIndex === null) return;
      const i = hIndex + 1;
      if (i >= history.length) {
        setHIndex(null);
        setInput("");
      } else {
        setHIndex(i);
        setInput(history[i]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    } else if (e.key === "c" && e.ctrlKey && !window.getSelection()?.toString()) {
      e.preventDefault();
      push({ cmd: `${input}^C`, out: null });
      setInput("");
    } else if (e.key === "Escape") {
      setInput("");
    }
  };

  const onScreenClick = (e: React.MouseEvent) => {
    const t = e.target as HTMLElement;
    if (t.closest("a, button, input, pre, img") || window.getSelection()?.toString()) return;
    if (fine()) inputRef.current?.focus({ preventScroll: true });
  };

  const endMatrix = useCallback(() => setMatrix(false), []);
  const onTour = TOUR.indexOf(section);
  const step = (d: number) => run(TOUR[(Math.max(0, onTour) + d + TOUR.length) % TOUR.length]);
  const next = theme === "dark" ? "light" : "dark";

  return (
    <RunContext.Provider value={run}>
      {booting ? <Boot onDone={endBoot} /> : null}

      <div className={`desk${entering ? " is-entering" : ""}`} inert={booting || undefined}>
        <div className="window">
          <div className="window-tabs">
            <div className="tab">
              <button type="button" className="tab-btn" onClick={() => step(-1)} aria-label="Previous section">
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button type="button" className="tab-btn" onClick={() => step(1)} aria-label="Next section">
                <ChevronRight size={16} aria-hidden="true" />
              </button>
              <span className="tab-count">
                {onTour >= 0 ? onTour + 1 : "-"} of {TOUR.length}
              </span>
            </div>
            <p className="status-pill">
              <span>adityan.sh</span>
              <span className="dim">2026.12</span>
            </p>
          </div>

          <div className="window-body">
            <div className="window-top">
              <p className={`badge${failed ? " is-err" : ""}`} role="status">
                {failed ? "Command not found" : LABELS[section] ?? section}
              </p>
              <div className="icon-btns">
                <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={16} aria-hidden="true" />
                </a>
                <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={16} aria-hidden="true" />
                </a>
                <button type="button" className="icon-btn" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`}>
                  {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <h1 className="window-title">{profile.name}</h1>
            <p className="window-sub">
              CS at UW-Madison, from {profile.from}. Every button below is a command.
            </p>

            <nav className="chips" aria-label="Commands">
              {CHIPS.map((c) => (
                <button key={c} type="button" aria-pressed={section === c} onClick={() => run(c)}>
                  {c}
                </button>
              ))}
            </nav>

            <div className="panel">
              <div className="panel-head">
                <SquareTerminal size={16} aria-hidden="true" />
                <span>~/adityan</span>
                <span className="dim">zsh</span>
                <a className="panel-link" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Open GitHub">
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
              <main id="main" className="screen" ref={screenRef} onClick={onScreenClick}>
                <div role="log" aria-live="polite" aria-label="Terminal output">
                  {entries.map((e, i) => {
                    const latest = i === entries.length - 1;
                    if (!latest && e.cmd === null) return null;
                    if (!latest) {
                      // Older commands fold to one line; click one to run it again.
                      return (
                        <div key={e.id} id={`entry-${e.id}`} className="entry is-folded">
                          <button type="button" className="fold" onClick={() => e.cmd && run(e.cmd.replace(/^C$/, ""))} disabled={!e.cmd || e.cmd.endsWith("^C")}>
                            <Prompt />
                            <span className="fold-cmd">{e.cmd || " "}</span>
                            <span className="fold-hint">run again</span>
                          </button>
                        </div>
                      );
                    }
                    return (
                      <div key={e.id} id={`entry-${e.id}`} className={`entry is-latest${e.cmd !== null ? " has-cmd" : ""}`}>
                        {e.cmd !== null ? (
                          <p className="echo">
                            <Prompt />
                            <span>{e.cmd}</span>
                          </p>
                        ) : null}
                        {e.out ? <div className="out">{e.out}</div> : null}
                      </div>
                    );
                  })}
                </div>
                <form
                  className="promptline"
                  onSubmit={(e) => {
                    e.preventDefault();
                    run(input);
                  }}
                >
                  <label htmlFor="cmd">
                    <Prompt />
                    <span className="visually-hidden">Command</span>
                  </label>
                  <input
                    id="cmd"
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKey}
                    placeholder="type help"
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    aria-describedby="cmd-hint"
                  />
                  <span id="cmd-hint" className="visually-hidden">
                    Type help and press Enter. Tab completes, arrow keys recall history.
                  </span>
                </form>
              </main>
            </div>
          </div>
        </div>

        <button type="button" className="help-pill" onClick={() => run("help")}>
          <span className="help-pill-mark" aria-hidden="true">?</span>
          <span>{history.length === 1 ? "1 command run" : `${history.length} commands run`}</span>
        </button>
      </div>
      {matrix ? <Matrix onDone={endMatrix} /> : null}
    </RunContext.Provider>
  );
}
