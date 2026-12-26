"use client";
// Balloons that float up the screen once, the first time the plans come into view after a scroll.
// They are decoration only: they can't be clicked, are hidden from screen readers, and don't
// appear for people who have asked their device for less motion.
import { useEffect, useRef, useState } from "react";

const COLOURS = ["#ff5e80", "#2dd4bf", "#f7a3b5", "#ffd27a", "#7c8cff"];
// left %, size px, delay s, time s, sideways drift px
const SET = [[4, 58, 0, 6.2, 30], [13, 44, .5, 7, -24], [22, 66, 1.1, 6.6, 18], [31, 40, .2, 7.4, -30], [40, 54, 1.5, 6.4, 26], [49, 46, .8, 7.2, -18],
  [58, 62, .3, 6.8, 22], [67, 42, 1.3, 7.6, -26], [76, 56, .6, 6.5, 30], [85, 48, 1.7, 7.1, -20], [93, 60, .9, 6.9, 16]];

export default function Balloons() {
  const mark = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"wait" | "fly" | "done">("wait");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const plans = mark.current?.closest(".xplans")?.getBoundingClientRect();
      if (!plans || plans.top > innerHeight * 0.6 || plans.bottom < innerHeight * 0.3) return;
      removeEventListener("scroll", onScroll);
      setState("fly");
      setTimeout(() => setState("done"), 10_000); // after the last balloon has left the screen
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  if (state === "done") return null;
  return (
    <span ref={mark} className="xballoons" aria-hidden="true">
      {state === "fly" && SET.map(([left, size, delay, time, drift], i) => (
        <i key={i} style={{ left: `${left}%`, width: size, height: size * 1.22, color: COLOURS[i % COLOURS.length], animationDelay: `${delay}s`, animationDuration: `${time}s`, ["--drift" as string]: `${drift}px` }} />
      ))}
    </span>
  );
}
