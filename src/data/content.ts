// Every fact the terminal prints lives here, so commands stay thin.

export const profile = {
  name: "Adityan Thirumani Srinivasan",
  user: "adityan",
  line: "Turning ideas into AI research, browser tools and apps at UW-Madison.",
  from: "Abu Dhabi",
  now: "Madison, Wisconsin",
  github: "https://github.com/Adityan-TS",
  linkedin: "https://www.linkedin.com/in/adityan-srinivasan/",
  email: "thirumani.adityan@gmail.com",
};

export const figures = [
  { value: "700+", note: "users of the productivity apps and browser tools" },
  { value: "25+", note: "interns led at Zeriux Labs" },
  { value: "Top 12", note: "of 4,800+ teams, Create Apps Championship (best youth category)" },
  { value: "96%", note: "NeuroMedic accuracy on CT and MRI scans" },
];

export const aboutBlocks = [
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

export const skillGroups = [
  { command: "programming", args: ["Python", "Flutter", "Java", "MySQL"], summary: "Building applications across mobile, desktop, and AI workflows." },
  { command: "design", args: ["HTML", "CSS", "Figma", "Adobe Photoshop"], summary: "Turning ideas into polished interfaces and product visuals." },
  { command: "ai-research", args: ["PyTorch", "deep learning & computer vision"], summary: "Combining machine learning, experimentation, and leadership." },
  { command: "product", args: ["product strategy", "productivity and scheduling systems", "end-to-end development & deployment"], summary: "Taking a product from the idea to people using it." },
];

export type Kind = "education" | "experience" | "research";

export const timeline: { key: string; kind: Kind; date: string; title: string; subtitle: string; desc: string }[] = [
  { key: "uw", kind: "education", date: "Fall 2026 to 2030", title: "UW-Madison", subtitle: "BSc in Computer Science", desc: "Currently studying Computer Science while building AI-powered products and applied machine learning systems." },
  { key: "zeriux", kind: "experience", date: "May 2024 to Apr 2026", title: "Zeriux Labs", subtitle: "Co-Founder & CEO", desc: "Leading development of ProAct+, ProSync+ and FocusForge, productivity and AI tools used by 700+ users. Managing product strategy, engineering workflows and a 25+ member intern team from ideation to deployment." },
  { key: "mayoor", kind: "education", date: "Apr 2022 to Feb 2026", title: "Mayoor Private School", subtitle: "High School Diploma (Abu Dhabi)", desc: "Served as Robotics Team Lead and President of the Math Club, leading technical and competitive initiatives." },
  { key: "nyas", kind: "research", date: "Sep 2024 to Nov 2025", title: "New York Academy of Sciences", subtitle: "Team Lead", desc: "Led development of a deepfake detection system using MobileNetV2 and TensorFlow, training on 140K+ images and reaching 95% accuracy with data augmentation and transfer learning." },
  { key: "harvard-venture-tech", kind: "research", date: "Jun 2025 to Aug 2025", title: "Harvard Venture TECH Program", subtitle: "AI Intern", desc: "Built Ventra-AI, a Flask-based ML system for wind turbine power prediction using Random Forest, with a production-ready pipeline and an R² score of 0.9927." },
  { key: "harvard-summer", kind: "education", date: "Jun 2025 to Aug 2025", title: "Harvard Summer School", subtitle: "Kali Linux + Python (Abu Dhabi)", desc: "Completed coursework with high distinction (Ethical Hacking: 97.2%, Python: 98.7%)." },
  { key: "dyne", kind: "experience", date: "Oct 2024 to Mar 2025", title: "Dyne Research", subtitle: "AI Intern (Abu Dhabi)", desc: "Developed NeuroMedic, a deep learning system for brain tumor prediction using CT and MRI scans, with CNN architectures and medical imaging pipelines, reaching 96% accuracy." },
  { key: "ccir", kind: "research", date: "Nov 2024 to Feb 2025", title: "Cambridge Centre for International Research (Future Scholars Program)", subtitle: "AI Researcher", desc: "Developed HybridEnhancementNet for low-light image enhancement by combining Zero-DCE and CIDNet, with state-of-the-art results on the LOL dataset (PSNR 27.46 dB, SSIM 0.956)." },
  { key: "thinking-beyond", kind: "research", date: "Oct 2024 to Dec 2024", title: "ThinkingBeyond (BeyondAI Program)", subtitle: "AI Researcher", desc: "Built a Dynamic Graph Neural Network (DGNN) for satellite collision detection using PyTorch Geometric and SGP4 orbital data, reaching a 1.0 F1-score and 99% accuracy on anomaly prediction." },
];

// Short names a visitor can type after `open`.
export const projectSlugs: Record<string, string> = {
  proact: "proact-plus",
  hybridnet: "prosync-plus",
  focusforge: "focusforge",
  neuromedic: "neuromedic",
};
