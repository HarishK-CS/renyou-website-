"use client";
// The header. At the top of a page it sits flat; once you scroll it lifts into a floating glass bar.
// It slips away while you read down and comes back as soon as you scroll up. A soft pill slides
// under the link you point at, and a thin line along the bar fills as you read down the page.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_DEFAULT, type NavPrefs, onNavPrefs, readNavPrefs } from "./navPrefs";

const links = [
  { href: "/#how", label: "How it works", key: "how" },
  { href: "/safety", label: "Safety", key: "/safety" },
  { href: "/plans", label: "Plans", key: "/plans" },
  { href: "/help", label: "Help", key: "/help" },
];

export default function Header({ ctaLabel, ctaHref }: { ctaLabel: string; ctaHref: string }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [inHow, setInHow] = useState(false);
  const [prefs, setPrefs] = useState<NavPrefs>(NAV_DEFAULT);
  useEffect(() => { setPrefs(readNavPrefs()); return onNavPrefs(setPrefs); }, []);
  const bar = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = window.scrollY, raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY, dy = y - last;
      setScrolled(y > 24);
      // Hide only once well into the page, and only on a clear move down.
      if (y < 320 || dy < -4) setHide(false);
      else if (dy > 6) setHide(true);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    setDark(document.documentElement.dataset.theme === "dark");
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [path]);

  useEffect(() => setOpen(false), [path]);

  // On the landing page, "How it works" lights up while that section is on screen.
  useEffect(() => {
    setInHow(false);
    const sec = path === "/" ? document.getElementById("how") : null;
    if (!sec) return;
    const io = new IntersectionObserver((es) => setInHow(es[0].isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    io.observe(sec);
    return () => io.disconnect();
  }, [path]);

  const active = path === "/" ? (inHow ? "how" : "") : path;

  // Move the pill under a link (or back to the active one, or away).
  const moveTo = (el: HTMLElement | null) => {
    const n = nav.current;
    if (!n) return;
    if (!el) { n.style.setProperty("--o", "0"); return; }
    n.style.setProperty("--x", el.offsetLeft + "px");
    n.style.setProperty("--w", el.offsetWidth + "px");
    n.style.setProperty("--o", "1");
  };
  const rest = () => moveTo(nav.current?.querySelector<HTMLElement>("a.on") ?? null);
  useEffect(() => { const t = setTimeout(rest, 600); rest(); return () => clearTimeout(t); }, [active, scrolled, prefs.style]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setDark(!dark);
  };

  // Over the pink hero the header is see-through with white text.
  const over = path === "/" && !scrolled && !open;
  const cls = ["hdr", `nav-${prefs.style}`, over ? "over" : "", scrolled || open ? "float" : "", hide && !open && prefs.autoHide ? "hide" : "", prefs.progress ? "" : "no-prog"].filter(Boolean).join(" ");

  return (
    <header className={cls} ref={bar}>
      <div className="hdr-in">
        <Link href="/" className="brand q" aria-label="renyou, home">reny<b>o</b>u</Link>
        <nav className="nav" aria-label="Main" ref={nav} onMouseLeave={rest}>
          <span className="pill-ind" aria-hidden="true" />
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={active === l.key ? "on" : undefined} aria-current={path === l.key ? "page" : undefined}
              onMouseEnter={(e) => moveTo(e.currentTarget)} onFocus={(e) => moveTo(e.currentTarget)} onBlur={rest}>{l.label}</Link>
          ))}
        </nav>
        <div className="hdr-right">
          <button type="button" className="iconbtn" onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
            {dark ? (
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
            )}
          </button>
          <Link className="btn sm" href={ctaHref}>{ctaLabel}</Link>
          <button type="button" className="iconbtn menubtn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
        <span className="prog" aria-hidden="true" />
      </div>
      <div id="mnav" className={`mnav ${open ? "open" : ""}`}>
        <div>
          {links.map((l, i) => <Link key={l.href} href={l.href} className={active === l.key ? "on" : undefined} tabIndex={open ? 0 : -1} style={{ ["--i" as string]: i }}>{l.label}</Link>)}
          <Link className="btn" href={ctaHref} tabIndex={open ? 0 : -1} style={{ ["--i" as string]: links.length }}>{ctaLabel}</Link>
        </div>
      </div>
    </header>
  );
}
