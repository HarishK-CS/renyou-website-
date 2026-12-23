import Shell, { subMeta } from "@/components/v4/Shell";
import { config, help } from "@/content/site";

export const metadata = subMeta("Help", "Answers about Renyou: what it is, voice-first calls, matching, Renyou Hour, plans, cities, verification, reporting, refunds and deleting your account.", "/help");

// Plain question-and-answer text: each question is a heading and each answer starts with a direct reply.
export default function V4Help() {
  const ld = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: help.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Shell eyebrow="Help" title="Good questions," accent="straight answers." lead={`Can't find what you need? Write to ${config.supportEmail}.`} updated={config.lastUpdated}>
      <div className="xpg-body">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <div className="wrap xpg-narrow">
          {help.map((g) => (
            <section key={g.group} className="xgroup">
              <h2 className="rin">{g.group}</h2>
              {g.items.map((it) => (
                <div key={it.q} className="xcard rin">
                  <h3>{it.q}</h3>
                  <p>{it.a}</p>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </Shell>
  );
}
