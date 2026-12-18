"use client";
// V2's navigation: a thin glass bar that stays out of the way of the picture.
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import Magnetic from "@/components/fx/Magnetic";

const links = [["#story", "Why voice"], ["#hour", "Renyou Hour"], ["#safety", "Safety"], ["#plans", "Plans"]];

export default function V2Nav({ ctaLabel }: { ctaLabel: string }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 400 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
    setSolid(y > 40);
  });
  return (
    <motion.header className={`v2-nav ${solid ? "solid" : ""}`} animate={{ y: hidden ? "-110%" : "0%" }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
      <Link href="/v2" className="q v2-logo" aria-label="renyou, home">reny<b>o</b>u</Link>
      <nav aria-label="Main">{links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
      <Magnetic href="#join" className="v2-btn sm" strength={0.2}>{ctaLabel}</Magnetic>
    </motion.header>
  );
}
