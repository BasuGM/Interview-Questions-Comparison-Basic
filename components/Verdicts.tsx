"use client";

import { useState } from "react";
import { verdicts } from "@/lib/data";

export function Verdicts() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="verdict-list">
      {verdicts.map((verdict, index) => {
        const expanded = open === index;
        return (
          <article key={verdict.title} className={expanded ? "verdict is-open" : "verdict"}>
            <button
              type="button"
              className="verdict-toggle"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="verdict-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="verdict-title">{verdict.title}</span>
              <span className="verdict-mark" aria-hidden="true">
                {expanded ? "–" : "+"}
              </span>
            </button>
            <div className="verdict-panel" hidden={!expanded}>
              <p>{verdict.body}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
