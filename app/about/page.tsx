import { certifications, education, hackathons, personal } from "@/lib/personal";
import { focus } from "@/lib/skills";
import TechStack from "@/components/TechStack";

export default function About() {
  return <div className="shell about">
    <header className="about-head"><p className="label">{personal.name} / About</p><h1>About <em>me.</em></h1></header>
    <section className="section"><h2>What I <em>do.</em></h2><div className="focus-grid">{focus.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></section>
    <TechStack detailed />
    <section className="section"><h2>Education</h2>
      {education.map(entry => <article className="record" key={entry.degree}>
        <small>{entry.dates}</small><h3>{entry.degree}</h3><p>{entry.institution} · GPA {entry.gpa}</p>
      </article>)}
    </section>
    <section className="section"><h2>Certifications.</h2>{certifications.map(cert => <a className="record" href={cert.verifyUrl} key={cert.title}><small>{cert.issuer} · {cert.date}</small><h3>{cert.title} ↗</h3><p>{cert.tags.join(" · ")}</p></a>)}</section>
    <section className="section"><h2>Hackathons.</h2>{hackathons.map(entry => <article className="record" key={entry.name}><small>{entry.name} · {entry.date}</small><h3>{entry.project}</h3><p>{entry.description}</p><p>{entry.type} · {entry.result}</p><details><summary>Event details</summary><p>{entry.theme} · {entry.problemStatement}</p><p>{entry.skills.join(" · ")}</p></details>{entry.liveUrl && <a className="quiet" href={entry.liveUrl}>Live demo ↗</a>}</article>)}</section>
  </div>;
}
