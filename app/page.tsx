import Link from "next/link";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import TechStack from "@/components/TechStack";
import { internship, personal } from "@/lib/personal";

export default function Home() {
  return <>
    <Hero />
    <section id="projects" className="section shell">
      <h2>Selected work</h2>
      {projects.map(project => <ProjectCard key={project.id} project={project} />)}
    </section>
    <section className="section shell profile-strip">
      <h2>About me</h2>
      <div>
        <p>{personal.bio}</p>
        <div className="links"><Link href="/about">Skills &amp; background →</Link><a href={personal.resume}>Résumé ↗</a></div>
      </div>
    </section>
    <section id="experience" className="section shell profile-strip">
      <h2>Experience</h2>
      <article className="experience-entry">
        <p className="label">{internship.dates} · {internship.location}</p>
        <h3>{internship.role}</h3><p>{internship.company}</p>
        <ul>{internship.highlights.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="skill-line">{internship.stack.join(" · ")}</p>
        <div className="links">
          <a href={internship.demo}>LMS demo ↗</a>
          <a href={internship.github}>LMS source on GitHub ↗</a>
        </div>
      </article>
    </section>
    <TechStack />
  </>;
}
