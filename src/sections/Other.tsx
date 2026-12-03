"use client";

import { useState } from "react";

type Kind = "education" | "experience" | "research";

type TimelineItem = {
  key: string;
  kind: Kind;
  date: string;
  title: string;
  subtitle: string;
  desc: string;
};

const items: TimelineItem[] = [
  {
    key: "uw",
    kind: "education",
    date: "Fall 2026 to 2030",
    title: "UW-Madison",
    subtitle: "BSc in Computer Science",
    desc: "Currently studying Computer Science while building AI-powered products and applied machine learning systems.",
  },
  {
    key: "zeriux",
    kind: "experience",
    date: "May 2024 to Apr 2026",
    title: "Zeriux Labs",
    subtitle: "Co-Founder & CEO",
    desc: "Leading development of ProAct+, ProSync+ and FocusForge, productivity and AI tools used by 700+ users. Managing product strategy, engineering workflows and a 25+ member intern team from ideation to deployment.",
  },
  {
    key: "mayoor",
    kind: "education",
    date: "Apr 2022 to Feb 2026",
    title: "Mayoor Private School",
    subtitle: "High School Diploma (Abu Dhabi)",
    desc: "Served as Robotics Team Lead and President of the Math Club, leading technical and competitive initiatives.",
  },
  {
    key: "nyas",
    kind: "research",
    date: "Sep 2024 to Nov 2025",
    title: "New York Academy of Sciences",
    subtitle: "Team Lead",
    desc: "Led development of a deepfake detection system using MobileNetV2 and TensorFlow, training on 140K+ images and reaching 95% accuracy with data augmentation and transfer learning.",
  },
  {
    key: "harvard-venture-tech",
    kind: "research",
    date: "Jun 2025 to Aug 2025",
    title: "Harvard Venture TECH Program",
    subtitle: "AI Intern",
    desc: "Built Ventra-AI, a Flask-based ML system for wind turbine power prediction using Random Forest, with a production-ready pipeline and an R² score of 0.9927.",
  },
  {
    key: "harvard-summer",
    kind: "education",
    date: "Jun 2025 to Aug 2025",
    title: "Harvard Summer School",
    subtitle: "Kali Linux + Python (Abu Dhabi)",
    desc: "Completed coursework with high distinction (Ethical Hacking: 97.2%, Python: 98.7%).",
  },
  {
    key: "dyne",
    kind: "experience",
    date: "Oct 2024 to Mar 2025",
    title: "Dyne Research",
    subtitle: "AI Intern (Abu Dhabi)",
    desc: "Developed NeuroMedic, a deep learning system for brain tumor prediction using CT and MRI scans, with CNN architectures and medical imaging pipelines, reaching 96% accuracy.",
  },
  {
    key: "ccir",
    kind: "research",
    date: "Nov 2024 to Feb 2025",
    title: "Cambridge Centre for International Research (Future Scholars Program)",
    subtitle: "AI Researcher",
    desc: "Developed HybridEnhancementNet for low-light image enhancement by combining Zero-DCE and CIDNet, with state-of-the-art results on the LOL dataset (PSNR 27.46 dB, SSIM 0.956).",
  },
  {
    key: "thinking-beyond",
    kind: "research",
    date: "Oct 2024 to Dec 2024",
    title: "ThinkingBeyond (BeyondAI Program)",
    subtitle: "AI Researcher",
    desc: "Built a Dynamic Graph Neural Network (DGNN) for satellite collision detection using PyTorch Geometric and SGP4 orbital data, reaching a 1.0 F1-score and 99% accuracy on anomaly prediction.",
  },
];

const filters: { value: "all" | Kind; label: string }[] = [
  { value: "all", label: "all" },
  { value: "education", label: "education" },
  { value: "experience", label: "experience" },
  { value: "research", label: "programs & research" },
];

export function Other() {
  const [filter, setFilter] = useState<"all" | Kind>("all");
  const shown = filter === "all" ? items : items.filter((i) => i.kind === filter);

  return (
    <section id="highlights" className="section section--l">
      <div className="container">
        <div className="head">
          <h2>Where I’ve studied and shipped.</h2>
          <p className="lead">My academic path, experience, research and programs, newest first.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter the log">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ol className="log">
          {shown.map((item) => (
            <li key={item.key}>
              <div>
                <time>{item.date}</time>
                <span className="kind">{item.kind === "research" ? "program" : item.kind}</span>
              </div>
              <div>
                <h3>{item.title}</h3>
                <p className="role">{item.subtitle}</p>
              </div>
              <p className="desc">{item.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
