"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// The boot is the site starting like a dev server: the command is typed, each
// project compiles with a spinner, and every time shown is measured for real.
const COMMAND = "npx adityan@latest";
const TASKS: [string, string][] = [
  ["neuromedic", "96% accuracy on CT and MRI"],
  ["hybridnet", "PSNR 27.46 dB, SSIM 0.956 on LOL"],
  ["focusforge", "Chrome extension, focus mode on"],
  ["proact+", "Flutter app, Supabase linked"],
  ["uw-madison", "BSc Computer Science, 2026 to 2030"],
  ["network", "700+ users, 25+ interns"],
];
const SPIN = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

type Line = { key: string; node: ReactNode };

export function Boot({ onDone }: { onDone: () => void }) {
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState<Line[]>([]);
  const [task, setTask] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);

  const finish = useRef(() => {});
  finish.current = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useEffect(() => {
    let alive = true;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const add = (key: string, node: ReactNode) => alive && setLines((l) => [...l, { key, node }]);

    (async () => {
      const t0 = performance.now();
      await sleep(350);
      for (let i = 1; i <= COMMAND.length && alive; i++) {
        setTyped(i);
        await sleep(32 + Math.random() * 38);
      }
      await sleep(320);
      add("logo", <><span className="boot-tri">▲</span> <b>adityan.sh</b> <span className="dim">2026.12</span></>);
      await sleep(90);
      add("local", <span className="dim">- Local:      guest@adityan</span>);
      await sleep(70);
      add("net", <span className="dim">- Network:    Madison, WI, from Abu Dhabi</span>);
      await sleep(70);
      add("gap", " ");
      add("start", <><span className="ok">✓</span> Starting...</>);
      await sleep(220);
      for (let i = 0; i < TASKS.length && alive; i++) {
        setTask(i);
        const s = performance.now();
        await sleep(110 + Math.random() * 150);
        const ms = Math.round(performance.now() - s);
        const [name, note] = TASKS[i];
        add(name, (
          <>
            <span className="ok">✓</span> Compiled <b>{name}</b> in {ms}ms <span className="dim">  {note}</span>
          </>
        ));
        setDone(i + 1);
      }
      if (!alive) return;
      setTask(null);
      const total = ((performance.now() - t0) / 1000).toFixed(1);
      await sleep(120);
      add("ready", <><span className="ok">✓</span> <b className="boot-ready">Ready in {total}s</b></>);
      setReady(true);
      await sleep(650);
      if (!alive) return;
      setLeaving(true);
      await sleep(450);
      if (alive) finish.current();
    })();

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (task === null) return;
    const t = setInterval(() => setFrame((f) => (f + 1) % SPIN.length), 80);
    return () => clearInterval(t);
  }, [task]);

  useEffect(() => {
    const skip = () => {
      setLeaving(true);
      setTimeout(() => finish.current(), 220);
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  const progress = ready ? 1 : (done + (task !== null ? 0.5 : 0)) / (TASKS.length + 1) + (typed === COMMAND.length ? 0.06 : 0);

  return (
    <div className={`boot${leaving ? " is-leaving" : ""}${ready ? " is-ready" : ""}`} role="status" aria-label="Loading adityan.sh">
      <div className="boot-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.min(1, progress)})` }} />
      </div>
      <div className="boot-in">
        <p className="boot-cmd">
          <span className="ps1-user">guest@adityan</span> <span className="ps1-dir">~</span> <span className="ps1-arrow">&gt;</span>{" "}
          {COMMAND.slice(0, typed)}
          {lines.length === 0 ? <span className="boot-caret" aria-hidden="true" /> : null}
        </p>
        <ol className="boot-log">
          {lines.map((l) => (
            <li key={l.key}>{l.node}</li>
          ))}
          {task !== null ? (
            <li className="boot-task">
              <span className="boot-spin">{SPIN[frame]}</span> Compiling {TASKS[task][0]} ...
            </li>
          ) : null}
        </ol>
      </div>
      <p className="boot-skip">press any key to skip</p>
    </div>
  );
}
