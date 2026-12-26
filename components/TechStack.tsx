import Image from "next/image";
import { techStack } from "@/lib/personal";
import { skillCategories } from "@/lib/skills";

export default function TechStack({ detailed = false }: { detailed?: boolean }) {
  return (
    <section id="tech-stack" className="section shell">
      <h2>Tech stack</h2>
      {techStack.map(({ group, tools }) => (
        <div className="stack-row" key={group}>
          <h3>{group}</h3>
          <ul className="chips">
            {tools.map(([name, icon]) => (
              <li key={name}>
                <Image src={icon === "groq" ? "/icons/groq_logo.png" : `/icons/stack/${icon}.svg`}
                  alt="" width={24} height={24} unoptimized />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {detailed && <details><summary>Explore skills by discipline</summary>
        {skillCategories.map(group => <div key={group.label} className="stack-row">
          <h3>{group.label}</h3><p>{group.items.join(" · ")}</p>
        </div>)}
      </details>}
    </section>
  );
}
