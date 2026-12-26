import FeaturedProjects from "@/components/FeaturedProjects";
import { personal } from "@/lib/personal";
import { projects } from "@/lib/projects";

export default function Hero() {
  return (
    <section className="hero shell">
      <div>
        <p className="label">{personal.role} · {personal.location}</p>
        <h1>From database to interface.</h1>
        <p className="intro">{personal.tagline}</p>
        <a className="button" href="#projects">View my work <span aria-hidden="true">↓</span></a>
      </div>
      <FeaturedProjects pages={projects.map(({ id, title, liveUrl, githubUrl, preview }) => ({
        id, title, href: liveUrl ?? githubUrl ?? "#projects", preview,
      }))} />
    </section>
  );
}
