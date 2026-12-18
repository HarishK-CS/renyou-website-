"use client";
// V3's navigation: a wordmark, one button, and a full-screen menu with big links.
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [["#why", "Why voice"], ["#how", "How it works"], ["#hour", "Renyou Hour"], ["#trust", "Safety"], ["#plans", "Plans"], ["#join", "Join the list"]];

export default function V3Nav({ ctaLabel }: { ctaLabel: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    // The page behind stays still while the menu is open.
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    const html = document.documentElement, prev = html.style.overflow;
    lenis?.stop(); html.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); html.style.overflow = prev; lenis?.start(); };
  }, [open]);
  const d = reduce ? 0 : 1;
  return (
    <>
      <header className={`v3-nav ${open ? "open" : ""}`}>
        <Link href="/v3" className="q v3-logo" aria-label="renyou, home">reny<b>o</b>u</Link>
        <a href="#join" className="v3-btn sm v3-nav-cta">{ctaLabel}</a>
        <button type="button" className="v3-menu" aria-expanded={open} aria-controls="v3-menu" onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "Menu"}</span><i aria-hidden="true" className={open ? "x" : ""} />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="v3-menu" className="v3-over" role="dialog" aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 60px) 40px)" }} animate={{ clipPath: "circle(150% at calc(100% - 60px) 40px)" }} exit={{ clipPath: "circle(0% at calc(100% - 60px) 40px)" }}
            transition={{ duration: 0.7 * d, ease: [0.76, 0, 0.24, 1] }}>
            <nav aria-label="Main">
              {links.map(([h, l], i) => (
                <motion.a key={h} href={h} className="q" onClick={() => setOpen(false)}
                  initial={{ y: 60 * d, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: (0.25 + i * 0.06) * d, duration: 0.6 * d, ease: [0.2, 0.8, 0.2, 1] }}>
                  <small>0{i + 1}</small>{l}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
