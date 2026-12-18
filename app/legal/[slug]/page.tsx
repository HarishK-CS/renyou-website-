import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import { policies } from "@/content/site";

type Doc = { title?: string; version?: string; effective_date?: string; effectiveDate?: string; body?: string };

export const dynamicParams = false;
export function generateStaticParams() { return policies.map((p) => ({ slug: p.slug })); }

// Reads the policy from the app's public endpoint when RENYOU_API_URL is set at build time.
// Without it (or if the server can't be reached) the page shows its title and a holding line.
async function load(slug: string): Promise<Doc | null> {
  const base = process.env.RENYOU_API_URL;
  if (!base) return null;
  try {
    const r = await fetch(`${base.replace(/\/$/, "")}/api/policies/${slug}`, { next: { revalidate: 3600 } });
    return r.ok ? ((await r.json()) as Doc) : null;
  } catch { return null; }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = policies.find((x) => x.slug === slug);
  return { title: p?.title ?? "Policy", alternates: { canonical: `/legal/${slug}` } };
}

// The body is line based: "# " is a heading, "• " is a bullet, a blank line ends a paragraph.
// It is rendered as text only, never as HTML.
function Body({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => { if (bullets.length) { out.push(<ul key={out.length}>{bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>); bullets = []; } };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith("• ")) { bullets.push(line.slice(2)); continue; }
    flush();
    if (!line) continue;
    out.push(line.startsWith("# ") ? <h2 className="q" key={out.length}>{line.slice(2)}</h2> : <p key={out.length}>{line}</p>);
  }
  flush();
  return <>{out}</>;
}

export default async function Policy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = policies.find((x) => x.slug === slug);
  if (!p) notFound();
  const doc = await load(slug);
  const body = doc?.body?.trim() ?? "";
  const ready = body && !body.startsWith("[PLACEHOLDER");
  const date = doc?.effective_date ?? doc?.effectiveDate;
  return (
    <div className="page wrap">
      <PageHead eyebrow="Legal" title={doc?.title || p.title} />
      <div className="prose">
        {ready ? (
          <>
            {(doc?.version || date) && <p className="updated">Version {doc?.version}{date ? `, effective ${date}` : ""}</p>}
            <Body text={body} />
          </>
        ) : <p className="lead">This document will be available soon.</p>}
        <Link className="link" href="/legal" style={{ alignSelf: "flex-start" }}>All policies</Link>
      </div>
    </div>
  );
}
