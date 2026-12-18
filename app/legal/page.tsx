import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { policies } from "@/content/site";

export const metadata: Metadata = { title: "Policies", description: "Renyou's terms, privacy, safety, payment and data policies.", alternates: { canonical: "/legal" } };

export default function Legal() {
  return (
    <div className="page wrap">
      <PageHead eyebrow="Legal" title="Our policies, in one place." />
      <div className="grid">
        {policies.map((p, i) => (
          <Link key={p.slug} href={`/legal/${p.slug}`} className="card tilt rv" style={{ textDecoration: "none", ["--d" as string]: `${(i % 4) * 0.06}s` }}>
            <h2 style={{ fontSize: 18, fontWeight: 500 }}>{p.title}</h2>
            <span className="eyebrow">Read</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
