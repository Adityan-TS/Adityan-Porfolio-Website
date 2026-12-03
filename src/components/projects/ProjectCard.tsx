import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  active: boolean;
  onActivate: (index: number) => void;
}

// One row of the project index: the whole row links to the repository,
// and hovering or focusing it swaps the preview beside the list.
export function ProjectCard({ project, index, active, onActivate }: ProjectCardProps) {
  const href = project.github || project.demo;
  const kind = project.typeLabel || (project.deviceType === "mobile" ? "Mobile App" : "Desktop App");
  const repo = href ? href.replace(/^https?:\/\//, "") : "";

  return (
    <li>
      <a
        href={href || "#projects"}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        className={`row${active ? " is-active" : ""}`}
        aria-label={href ? `Open ${project.title} on GitHub` : project.title}
        onPointerEnter={() => onActivate(index)}
        onFocus={() => onActivate(index)}
      >
        <span className="row-n">{String(index + 1).padStart(2, "0")}</span>
        <h3>{project.title}</h3>
        <span className="row-kind">{kind}</span>
        <p className="row-desc">{project.description}</p>
        <ul className="row-tags" aria-label="Stack">
          {project.tags.slice(0, 4).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {repo ? <span className="row-repo">{repo}</span> : null}
      </a>
    </li>
  );
}
