"use client";
// Four steps. The phone stays pinned while its screen changes to the step you're reading:
// searching, the call, the Flash Card, the match.
import { useEffect, useRef, useState } from "react";

type Step = { key: string; title: string; text: string };

export default function HowItWorks({ steps }: { steps: readonly Step[] }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [secs, setSecs] = useState(47);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i));
    }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSecs((s) => (s >= 299 ? 0 : s + 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const tilt = [{ py: "-14deg", px: "6deg" }, { py: "10deg", px: "4deg" }, { py: "-8deg", px: "-3deg" }, { py: "12deg", px: "6deg" }][on];
  const mm = String(Math.floor(secs / 60)), ss = String(secs % 60).padStart(2, "0");

  return (
    <div className="how">
      <ol className="how-steps">
        {steps.map((s, i) => (
          <li key={s.key} data-i={i} ref={(el) => { refs.current[i] = el; }} className={`step ${on === i ? "on" : ""}`}>
            <span className="num q" aria-hidden="true">{i + 1}</span>
            <h3 className="q">{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="how-pin" aria-hidden="true">
        <div className="phone3d" style={{ ["--py" as string]: tilt.py, ["--px" as string]: tilt.px }}>
          <div className="screen">
            <div className={`scr ${on === 0 ? "on" : ""}`}>
              <div className="radar"><i /><i /><i /><img src="/brand/renyou-logo-mark-white.svg" alt="" width={72} height={72} /></div>
              <p className="t q">Finding someone to say hello to</p>
              <p className="s">Renyou Hour is live</p>
            </div>
            <div className={`scr ${on === 1 ? "on" : ""}`}>
              <p className="s">Voice-first call</p>
              <div className="eq"><i /><i /><i /><i /><i /><i /><i /></div>
              <p className="timer q">{mm}:{ss}</p>
              <p className="s">No names. No photos. Just talk.</p>
            </div>
            <div className={`scr ${on === 2 ? "on" : ""}`}>
              <p className="t q">How did that feel?</p>
              <div className="flash">
                <img src="/brand/renyou-spark-icon.svg" alt="" width={54} height={54} />
                <b className="q">Felt a spark</b>
                <small>Swipe right</small>
              </div>
              <p className="s">or “Not my vibe”. No rush.</p>
            </div>
            <div className={`scr ${on === 3 ? "on" : ""}`}>
              <div className="pair"><span className="q">A</span><span className="q">R</span></div>
              <p className="t q">It's a match</p>
              <span className="bubble">That was fun. Same time tomorrow?</span>
              <span className="bubble me">I'd like that.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
