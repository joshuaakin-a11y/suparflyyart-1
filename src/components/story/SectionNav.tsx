"use client";

import { useLenis } from "lenis/react";
import type { MouseEvent } from "react";

const SECTIONS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "portfolio", label: "Portfolio" },
  { id: "collaborate", label: "Collaborate" },
];

/**
 * The anchor row under the title — same look as the /art filter row. With
 * Lenis running it glides to the section (leaving room for the header);
 * otherwise (reduced motion) the browser jumps natively.
 */
export function SectionNav() {
  const lenis = useLenis();

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!lenis || !target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -80 });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav aria-label="On this page" className="border-y border-denim/20">
      <div className="art-container py-6">
        <ul className="art-filters -mx-1 flex gap-x-7 overflow-x-auto px-1 [scrollbar-width:none]">
          {SECTIONS.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                onClick={(e) => go(e, s.id)}
                className="art-filter story-anchor font-ui text-[0.8rem] uppercase tracking-[0.18em] text-denim"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
