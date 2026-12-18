"use client";
// Scroll effects shared by the V2 and V3 pages, all driven by GSAP's ScrollTrigger:
//   [data-rise]    fades and rises once as it enters (children with [data-rise-item] stagger)
//   [data-lines]   words go from faint to full as the block crosses the screen
//   [data-par]     drifts at its own speed for depth
//   [data-chars]   letters rise into place once
//   [data-marquee] slides sideways with the scroll
//   [data-hscroll] pins and scrolls its track sideways (desktop only)
// With "reduce motion" on, everything is simply shown.
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollFx({ scope }: { scope: string }) {
  const path = usePathname();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(scope);
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { root.classList.add("fx-off"); return; }
    let stop = () => {}, gone = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
      if (gone) return;
      const gsap = g.gsap, ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      root.classList.add("fx-on");
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          const items = el.querySelectorAll("[data-rise-item]");
          gsap.from(items.length ? items : el, { autoAlpha: 0, y: 48, duration: 1, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 84%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-chars]").forEach((el) => {
          gsap.from(el.querySelectorAll(".sc, .si:not(:has(.sc))"), { yPercent: 115, rotate: 6, duration: 0.9, ease: "power4.out", stagger: 0.022, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
          gsap.fromTo(el.querySelectorAll(".sw"), { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 46%", scrub: 0.5 } });
        });
        gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
          const d = Number(el.dataset.par) || 60;
          gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((el) => {
          const dir = el.dataset.marquee === "r" ? 1 : -1;
          gsap.fromTo(el, { xPercent: dir > 0 ? -22 : 0 }, { xPercent: dir > 0 ? 0 : -22, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
        const mm = gsap.matchMedia();
        mm.add("(min-width: 900px)", () => {
          gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((sec) => {
            const track = sec.querySelector<HTMLElement>("[data-track]");
            if (!track) return;
            const dist = () => track.scrollWidth - window.innerWidth;
            const bar = sec.querySelector<HTMLElement>("[data-bar]");
            const tween = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
              onUpdate: (s) => { if (bar) bar.style.transform = `scaleX(${s.progress.toFixed(4)})`; } } });
            sec.querySelectorAll<HTMLElement>("[data-panel-in]").forEach((p) => {
              gsap.from(p, { autoAlpha: 0, y: 60, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left 82%", once: true } });
            });
          });
        });
      }, root);
      // A pinned section adds scroll length, so put the triggers in page order before measuring;
      // otherwise everything below it would play too early. Measure again once fonts have settled.
      const settle = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); };
      settle();
      const t = setTimeout(settle, 500);
      document.fonts.ready.then(() => { if (!gone) settle(); });
      stop = () => { clearTimeout(t); ctx.revert(); root.classList.remove("fx-on"); };
    });
    return () => { gone = true; stop(); };
  }, [path, scope]);
  return null;
}
