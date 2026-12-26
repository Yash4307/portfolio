import { personal } from "@/lib/personal";

export default function Footer() {
  return <footer>
    <section id="contact" className="contact">
      <div className="shell contact-inner">
        <div><p className="label">Contact</p><h2>Let’s work together.</h2>
          {personal.openToWork && <p>I’m open to software development opportunities.</p>}
        </div>
        <a className="button" href={`mailto:${personal.email}`}>Email me <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <div className="shell footer-row">
      <small>© {new Date().getFullYear()} {personal.name}</small>
      <div className="links">
        <a href={personal.github}>GitHub ↗</a><a href={personal.linkedin}>LinkedIn ↗</a>
        <a href={personal.x}>X ↗</a><a href={personal.awsBuilder}>AWS Builder Center ↗</a>
      </div>
    </div>
  </footer>;
}
