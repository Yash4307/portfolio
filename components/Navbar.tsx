import Link from "next/link";
import { personal } from "@/lib/personal";

export default function Navbar() {
  return (
    <header className="masthead">
      <nav className="shell navigation" aria-label="Main">
        <Link className="signature" href="/">{personal.name}</Link>
        <div className="navlinks">
          <Link href="/#projects">Work</Link>
          <Link href="/about">About</Link>
          <a className="outline-button" href="#contact">Get in touch</a>
        </div>
      </nav>
    </header>
  );
}
