"use client";
// Smooth scrolling (Lenis) kept in step with GSAP's ScrollTrigger. Off when "reduce motion" is on.
import { useEffect } from "react";

export default function Smooth() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let gone = false;
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([L, g, st]) => {
      if (gone) return;
      const gsap = g.gsap, ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const html = document.documentElement, prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      const lenis = new L.default({ duration: 1.1, smoothWheel: true, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => { gsap.ticker.remove(tick); lenis.destroy(); delete (window as unknown as { __lenis?: unknown }).__lenis; html.style.scrollBehavior = prev; };
    });
    return () => { gone = true; stop(); };
  }, []);
  return null;
}
