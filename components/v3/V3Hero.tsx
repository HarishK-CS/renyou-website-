"use client";
// V3's opening. Curtains lift, the headline rises letter by letter, and a liquid shape in the
// brand pinks leans towards the pointer. The number field is right there, so joining takes one step.
import { useEffect, useRef, useState } from "react";
import Split from "@/components/fx/Split";

export function QuickJoin({ id }: { id: string }) {
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  if (done) return <p className="v3-done" role="status"><img src="/brand/renyou-spark-icon.svg" alt="" width={36} height={36} />You're on the list. We'll tell you the moment Renyou opens.</p>;
  return (
    <form className="v3-quick" noValidate aria-label="Join the early-access list" onSubmit={(e) => {
      e.preventDefault();
      if (new FormData(e.currentTarget).get("website")) return;
      if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ""))) { setErr("Enter a 10-digit Indian mobile number."); return; }
      setErr(""); setDone(true);
    }}>
      <label htmlFor={id} className="v3-vh">Mobile number</label>
      <div className="v3-field">
        <b>+91</b>
        <input id={id} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="Your mobile number" maxLength={11} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!err} aria-describedby={`${id}-n`} />
        <button type="submit" className="v3-btn">Join the list</button>
      </div>
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p id={`${id}-n`} className={err ? "v3-err" : "v3-note"} role={err ? "alert" : undefined}>{err || "We'll only use this to tell you when Renyou opens. No spam."}</p>
    </form>
  );
}

export default function V3Hero({ chips }: { chips: string[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.classList.add("ready"); return; }
    let stop = () => {}, gone = false;
    import("gsap").then(({ gsap }) => {
      if (gone) return;
      const ctx = gsap.context(() => {
        // The curtains lift on their own (CSS), so the page still opens if scripts are slow.
        gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.45 })
          .from(".v3-h1 .sc", { yPercent: 120, rotate: 8, duration: 1, stagger: 0.022 })
          .from(".v3-in", { autoAlpha: 0, y: 30, duration: 0.9, stagger: 0.1 }, "-=0.7")
          .add(() => el.classList.add("ready"));
      }, el);
      stop = () => ctx.revert();
    });
    // The liquid shape leans towards the pointer; drawn only when the pointer moves.
    let raf = 0, x = 0, y = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX / window.innerWidth - 0.5; y = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty("--mx", x.toFixed(3)); el.style.setProperty("--my", y.toFixed(3)); });
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    // Pause the liquid when the hero is off screen.
    const io = new IntersectionObserver((es) => el.classList.toggle("off", !es[0].isIntersecting));
    io.observe(el);
    return () => { gone = true; stop(); el.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <section className="v3-hero" ref={root} aria-labelledby="v3-h1">
      <div className="v3-curtain" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="v3-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="18" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" /></filter>
      </svg>
      <div className="v3-liquid-wrap" aria-hidden="true" data-par="-70">
        <div className="v3-liquid">
          <div className="v3-goo"><i /><i /><i /><i /><i /></div>
          <div className="v3-shine" />
          <div className="v3-ring a" /><div className="v3-ring b" />
          <div className="v3-bars"><i /><i /><i /><i /><i /></div>
        </div>
      </div>
      <div className="v3-hero-in">
        <p className="v3-chip v3-in"><span className="v3-live" aria-hidden="true" />Opening in Bengaluru first</p>
        <h1 id="v3-h1" className="v3-h1 q"><Split text="Fall for a voice." chars /><br /><span className="out"><Split text="Then a face." chars /></span></h1>
        <p className="v3-lead v3-in">Renyou is a voice-first dating app for India. You talk first, on a short anonymous call. No names or photos until you both choose.</p>
        <div className="v3-in"><QuickJoin id="v3-phone" /></div>
        <ul className="v3-chips v3-in">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <a href="#why" className="v3-scroll v3-in" aria-label="Scroll to why voice first"><span /></a>
    </section>
  );
}
