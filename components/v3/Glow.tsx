"use client";
// A soft light that follows the pointer on desktop. It moves only when the pointer does.
import { useEffect, useRef } from "react";

export default function Glow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, x = 0, y = 0;
    const onMove = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.transform = `translate3d(${x}px,${y}px,0)`; el.style.opacity = "1"; }); };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return <div className="v3-glow" ref={ref} aria-hidden="true" />;
}
