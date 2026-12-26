import Link from "next/link";
import PlanGrid from "@/components/v4/PlanGrid";
import Shell, { subMeta } from "@/components/v4/Shell";
import { config } from "@/content/site";

export const metadata = subMeta("Plans", "Renyou is free to use. Free members get 5 minutes of voice-first calls every day and 30 minutes with each match. Renyou Plus gives 15 and 60.", "/plans");

export default function V4Plans() {
  const { free, plus, topUps } = config.plans;
  return (
    <Shell eyebrow="Plans" title="Start free." accent="Talk longer with Plus." lead={`Free members get ${free.blindMinutes} minutes of voice-first calls every day and ${free.matchMinutes} minutes with each match. Renyou™ Plus gives you ${plus.blindMinutes} minutes a day and ${plus.matchMinutes} minutes with each match.`} updated={config.lastUpdated}>
      <section className="xplans">
        <div className="wrap"><PlanGrid /></div>
      </section>
      <div className="xpg-body">
        <div className="wrap xpg-narrow">
          <div className="xtable-wrap rin">
            <table className="xtable">
              <thead><tr><th scope="col">What you get</th><th scope="col">Free</th><th scope="col">Renyou™ Plus</th></tr></thead>
              <tbody>
                <tr><th scope="row">Voice-first calls every day</th><td>{free.blindMinutes} min</td><td>{plus.blindMinutes} min</td></tr>
                <tr><th scope="row">Time with each match</th><td>{free.matchMinutes} min</td><td>{plus.matchMinutes} min</td></tr>
                <tr><th scope="row">Price</th><td>₹0</td><td>{[...plus.offers].reverse().map((o) => `₹${o.price} for ${o.months > 1 ? `${o.months} months` : o.name.toLowerCase()}${o.soon ? " (coming soon)" : ""}`).join(", ")}</td></tr>
              </tbody>
            </table>
          </div>
          <div className="xprose rin">
            <h2>Top-ups</h2>
            <p>Need a little longer? Top-ups add extra minutes to your calls, in packs of {topUps.slice(0, -1).join(", ")} or {topUps[topUps.length - 1]} minutes.</p>
            <h2>Buying and refunds</h2>
            <p>You buy Renyou™ Plus and top-ups in the app. Refunds follow our <Link href="/legal/subscription-cancellation-and-refund">Subscription, Cancellation and Refund</Link> policy.</p>
          </div>
        </div>
      </div>
    </Shell>
  );
}
