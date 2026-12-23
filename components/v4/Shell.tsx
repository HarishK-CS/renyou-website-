// The frame every V4 sub-page sits in: V4's header, a dark page heading, the page itself, and a
// closing invitation. The site footer follows it, from the root layout.
import type { Metadata } from "next";
import Link from "next/link";
import V4Fx from "./V4Fx";
import { jakarta } from "./font";
import "@/app/v4.css";

const LOGO = "/brand/renyou-logo.png";
const links = [
  { href: "/safety", label: "Safety" },
  { href: "/plans", label: "Plans" },
  { href: "/help", label: "Help" },
];

// Title, description and address for a sub-page.
export function subMeta(title: string, description: string, canonical: string): Metadata {
  return { title: { absolute: `${title} · Renyou` }, description, alternates: { canonical }, icons: { icon: "/favicon.svg" } };
}

type Props = { eyebrow: string; title: string; accent?: string; lead?: string; updated?: string; children: React.ReactNode };

export default function Shell({ eyebrow, title, accent, lead, updated, children }: Props) {
  return (
    <div className={`v4 xsub ${jakarta.variable}`}>
      <V4Fx />
      <div className="xprogress" id="xprogress" />

      <header className="xnav" id="xnav">
        <Link className="xwm" href="/"><img src={LOGO} alt="renyou, home" width={766} height={205} /></Link>
        <div className="xnav-right">
          {links.map((l) => <Link key={l.href} href={l.href} className="xnav-link">{l.label}</Link>)}
          <Link href="/#join" className="xnav-cta">Beta access</Link>
        </div>
      </header>

      <section className="xpg-head" id="top">
        <div className="wrap">
          <span className="xh-eyebrow"><span className="dot" /> {eyebrow}</span>
          <h1>{title}{accent && <> <span className="t2">{accent}</span></>}</h1>
          {lead && <p className="lead">{lead}</p>}
          {updated && <p className="upd">Last updated {updated}</p>}
        </div>
      </section>

      {children}

      <section className="xpg-cta">
        <div className="wrap">
          <h2>Meet on <span className="t2">voice.</span></h2>
          <p>Join the beta and be first in line when Renyou launches.</p>
          <Link href="/#join" className="xbtn btn-primary">Get early access</Link>
        </div>
      </section>
    </div>
  );
}
