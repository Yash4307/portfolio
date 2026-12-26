"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Preview = {
  id: string;
  title: string;
  href: string;
  preview: { src: string; alt: string };
};

export default function FeaturedProjects({ pages }: { pages: Preview[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const current = pages[index];

  function turnPage(next: number) {
    const element = viewport.current;
    if (!element) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ top: next * element.clientHeight, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <section className="featured" aria-label="Featured projects">
      <div className="notebook-toolbar">
        <p className="label">Featured projects</p>
        <div className="page-controls">
          <span className="label" aria-live="polite">{index + 1} / {pages.length}</span>
          <button type="button" aria-label="Previous project" aria-controls="featured-pages"
            disabled={index === 0} onClick={() => turnPage(index - 1)}>↑</button>
          <button type="button" aria-label="Next project" aria-controls="featured-pages"
            disabled={index === pages.length - 1} onClick={() => turnPage(index + 1)}>↓</button>
        </div>
      </div>
      <div className="notebook-frame"><div className="notebook-pages" id="featured-pages" ref={viewport}
        onScroll={event => {
          const { scrollTop, clientHeight } = event.currentTarget;
          setIndex(Math.max(0, Math.min(pages.length - 1, Math.round(scrollTop / clientHeight))));
        }}>
        {pages.map((page, i) => (
          <a className="notebook-page" key={page.id} href={page.href} aria-label={`Open ${page.title}`}>
            <Image src={page.preview.src} alt={page.preview.alt} width={1040} height={616}
              sizes="(max-width: 740px) 90vw, 480px" priority={i === 0} />
          </a>
        ))}
      </div>
      </div>
      <a className="featured-title" href={current.href}><h2>{current.title}</h2><span aria-hidden="true">↗</span></a>
    </section>
  );
}
