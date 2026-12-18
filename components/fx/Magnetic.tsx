"use client";
// A button or link that leans a little towards the pointer and springs back.
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Link from "next/link";

export default function Magnetic({ href, children, className, strength = 0.28 }: { href: string; children: React.ReactNode; className?: string; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.span style={{ x: sx, y: sy, display: "inline-block" }} onPointerMove={move} onPointerLeave={leave} whileTap={reduce ? undefined : { scale: 0.96 }}>
      <Link href={href} className={className}>{children}</Link>
    </motion.span>
  );
}
