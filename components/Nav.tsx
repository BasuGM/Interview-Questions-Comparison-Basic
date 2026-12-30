"use client";

import { useEffect, useState } from "react";
import { sections } from "@/lib/data";

export function Nav() {
  const [active, setActive] = useState<(typeof sections)[number]["id"]>("overview");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id as (typeof sections)[number]["id"]);
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="wordmark" href="#overview">
          <svg
            className="wordmark-icon"
            viewBox="0 0 32 32"
            width="28"
            height="28"
            aria-hidden="true"
          >
            <rect width="32" height="32" fill="#151515" />
            <rect x="4.5" y="8.5" width="11" height="15" stroke="#e9ebdf" strokeWidth="1" />
            <rect x="16.5" y="8.5" width="11" height="15" stroke="#e9ebdf" strokeWidth="1" />
            <rect x="6.5" y="11" width="5" height="1.5" fill="#e9ebdf" />
            <rect x="6.5" y="14.25" width="5" height="1.5" fill="#e9ebdf" />
            <rect x="6.5" y="17.5" width="5" height="1.5" fill="#e9ebdf" />
            <rect x="18.5" y="11" width="7" height="1.5" fill="#e9ebdf" />
            <rect x="18.5" y="14.25" width="7" height="1.5" fill="#e9ebdf" />
            <rect x="18.5" y="17.5" width="7" height="1.5" fill="#e9ebdf" />
          </svg>
          Interview Evolution
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="section-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Sections"}
        </button>
        <nav id="section-nav" className={open ? "nav-links is-open" : "nav-links"}>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? "nav-link is-active" : "nav-link"}
              onClick={() => setOpen(false)}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
