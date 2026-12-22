import Link from "next/link";
import Shell, { subMeta } from "@/components/v4/Shell";
import { policies } from "@/content/site";

export const metadata = subMeta("Policies", "Renyou's terms, privacy, safety, payment and data policies.", "/legal");

export default function V4Legal() {
  return (
    <Shell eyebrow="Legal" title="Our policies," accent="in one place.">
      <div className="xpg-body">
        <div className="wrap">
          <div className="xcards">
            {policies.map((p) => (
              <Link key={p.slug} href={`/v4/legal/${p.slug}`} className="xcard rin">
                <h2>{p.title}</h2>
                <span className="xread">Read</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
