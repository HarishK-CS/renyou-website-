import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { config, help } from "@/content/site";

export const metadata: Metadata = { title: "Help", description: "Answers about Renyou: what it is, voice-first calls, matching, Renyou Hour, plans, cities, verification, reporting, refunds and deleting your account.", alternates: { canonical: "/help" } };

// Plain question-and-answer text: each question is a heading and each answer starts with a direct reply.
export default function Help() {
  const ld = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: help.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="page wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead eyebrow="Help" title="Good questions, straight answers." lead={`Can't find what you need? Write to ${config.supportEmail}.`} updated={config.lastUpdated} />
      <div className="prose">
        {help.map((g) => (
          <section key={g.group} className="rv" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 className="q">{g.group}</h2>
            {g.items.map((it) => (
              <div key={it.q} className="card plain">
                <h3>{it.q}</h3>
                <p>{it.a}</p>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
