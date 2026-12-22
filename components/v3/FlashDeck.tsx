"use client";
// A Flash Card you can actually answer. Pick "Felt a spark" and the card flies off with a burst;
// pick "Not my vibe" and it drops away. The deck leans towards the pointer.
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useState } from "react";

const cards = [
  { t: "How did that feel?", s: "After every voice-first call, you each choose. Nobody sees your answer unless you both felt a spark." },
  { t: "No rush.", s: "Take a moment. You can think about the conversation before you decide." },
  { t: "Both felt a spark?", s: "Then it's a match. You see each other's profiles and can chat and call." },
];

export default function FlashDeck() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [burst, setBurst] = useState(0);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 14 });
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 14 });
  const pick = (spark: boolean) => { setDir(spark ? 1 : -1); if (spark) setBurst((b) => b + 1); setI((n) => (n + 1) % cards.length); };
  const c = cards[i];
  return (
    <div className="v3-deck" onPointerMove={(e) => { if (reduce || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <motion.div className="v3-deck-in" style={{ rotateX: rx, rotateY: ry }}>
        <div className="v3-card ghost g2" aria-hidden="true" /><div className="v3-card ghost g1" aria-hidden="true" />
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.div key={i} className="v3-card" custom={dir} aria-live="polite"
            initial={reduce ? { opacity: 0 } : { scale: 0.9, y: 26, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1, x: 0, rotate: 0 }}
            variants={{ out: (d: number) => (reduce ? { opacity: 0 } : d > 0 ? { x: 420, rotate: 22, opacity: 0 } : { y: 260, rotate: -10, opacity: 0 }) }} exit="out"
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
            <img src="/brand/renyou-spark-icon.svg" alt="" width={64} height={64} />
            <h3 className="q">{c.t}</h3>
            <p>{c.s}</p>
            <div className="v3-card-btns">
              <button type="button" className="v3-btn" onClick={() => pick(true)}>Felt a spark</button>
              <button type="button" className="v3-ghost" onClick={() => pick(false)}>Not my vibe</button>
            </div>
          </motion.div>
        </AnimatePresence>
        {burst > 0 && !reduce && <span key={burst} className="v3-burst" aria-hidden="true">{Array.from({ length: 10 }, (_, k) => <i key={k} style={{ ["--a" as string]: `${k * 36}deg` }} />)}</span>}
      </motion.div>
    </div>
  );
}
