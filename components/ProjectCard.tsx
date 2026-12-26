import Image from "next/image";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="project-preview">
        <Image src={project.preview.src} alt={project.preview.alt} width={840} height={480}
            sizes="(max-width: 740px) 90vw, 420px" />
      </div>
      <div className="project-copy">
        <p className="label">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.shortDesc}</p><p>{project.contribution}</p>
        <div className="links">
          {project.liveUrl && <a href={project.liveUrl}>Live demo ↗</a>}
          {project.githubUrl && <a href={project.githubUrl}>Source ↗</a>}
        </div>
        <details><summary>Project details</summary>
          <ul>{project.longDesc.map(line => <li key={line}>{line}</li>)}</ul>
          <p className="skill-line">{project.tags.join(" · ")}</p>
        </details>
      </div>
    </article>
  );
}
