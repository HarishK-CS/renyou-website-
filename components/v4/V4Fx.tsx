"use client";
// Page-level motion for V4, as on renyou.in: the progress line, the hero photo that shrinks into a
// card, and sections that rise in. Scrolling itself is left alone: the page never moves on its own.
import { useEffect } from "react";
import { applyLogoSize, readLogoSize } from "./logoPrefs";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function V4Fx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".v4");
    if (!root) return;
    applyLogoSize(readLogoSize());
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasIO = "IntersectionObserver" in window;
    const nav = root.querySelector<HTMLElement>("#xnav");
    const hero = root.querySelector<HTMLElement>("#top");
    const heroMedia = root.querySelector<HTMLElement>("#xhMedia");
    const progress = root.querySelector<HTMLElement>("#xprogress");
    const observers: IntersectionObserver[] = [];

    const frame = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (docH > 0 ? (window.scrollY / docH) * 100 : 0) + "%";
      if (nav && hero) nav.classList.toggle("solid", window.scrollY > hero.offsetHeight - 90);
      // The hero photo scales into a rounded card as the first screen scrolls away.
      if (heroMedia && hero && !reduce) {
        const hp = clamp(window.scrollY / hero.offsetHeight, 0, 1);
        heroMedia.style.transform = `scale(${(1 - hp * 0.16).toFixed(4)})`;
        heroMedia.style.borderRadius = (hp * 46).toFixed(1) + "px";
      }
    };
    let ticking = false, frameRaf = 0;
    const onScroll = () => { if (!ticking) { frameRaf = requestAnimationFrame(() => { frame(); ticking = false; }); ticking = true; } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", frame);
    frame();

    // Blocks rise in once, as they enter.
    const rins = Array.from(root.querySelectorAll<HTMLElement>(".rin"));
    if (hasIO && !reduce) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
      rins.forEach((el) => io.observe(el));
      observers.push(io);
    } else rins.forEach((el) => el.classList.add("in"));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", frame);
      observers.forEach((o) => o.disconnect());
      cancelAnimationFrame(frameRaf);
    };
  }, []);
  return null;
}
