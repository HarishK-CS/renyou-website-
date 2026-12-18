"use client";
// Questions that open smoothly, one at a time. The answers are always in the HTML,
// so search engines and AI tools read them without running any script.
import { useId, useState } from "react";

export default function Faq({ items, first = 0 }: { items: { q: string; a: string }[]; first?: number }) {
  const [open, setOpen] = useState(first);
  const id = useId();
  return (
    <div className="acc">
      {items.map((it, i) => (
        <div key={it.q} className={`qa ${open === i ? "open" : ""}`}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`${id}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {it.q}
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </button>
          </h3>
          <div className="panel" id={`${id}-${i}`} role="region">
            <div><p>{it.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
