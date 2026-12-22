import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { config } from "@/content/site";

export const metadata: Metadata = { title: "Plans", description: "Renyou is free to use. Free members get 5 minutes of voice-first calls every day and 30 minutes with each match. Renyou Plus gives 15 and 60.", alternates: { canonical: "/plans" } };

export default function Plans() {
  const { free, plus, topUps } = config.plans;
  return (
    <div className="page wrap">
      <PageHead eyebrow="Plans" title="Start free. Talk longer with Plus." lead={`Free members get ${free.blindMinutes} minutes of voice-first calls every day and ${free.matchMinutes} minutes with each match. Renyou Plus gives you ${plus.blindMinutes} minutes a day and ${plus.matchMinutes} minutes with each match.`} updated={config.lastUpdated} />
      <table className="table rv">
        <thead><tr><th scope="col">What you get</th><th scope="col">Free</th><th scope="col">Renyou Plus</th></tr></thead>
        <tbody>
          <tr><th scope="row">Voice-first calls every day</th><td>{free.blindMinutes} min</td><td>{plus.blindMinutes} min</td></tr>
          <tr><th scope="row">Time with each match</th><td>{free.matchMinutes} min</td><td>{plus.matchMinutes} min</td></tr>
          <tr><th scope="row">Price</th><td>₹0</td><td>₹{plus.price} / {plus.period}, or ₹{plus.offers[0].price} for {plus.offers[0].months} months</td></tr>
        </tbody>
      </table>
      <p className="fine" style={{ margin: "12px 0 48px", fontSize: 14 }}>Introductory prices. They may change later. Prices include GST.</p>
      <div className="prose rv">
        <h2 className="q">Top-ups</h2>
        <p>Need a little longer? Top-ups add extra minutes to your calls.</p>
        <ul>{topUps.map((m) => <li key={m}>{m} minutes, use within [N] days</li>)}</ul>
        <h2 className="q">Buying and refunds</h2>
        <p>You buy Renyou Plus and top-ups in the app. Refunds follow our <Link className="link" href="/legal/subscription-cancellation-and-refund">Subscription, Cancellation and Refund</Link> policy.</p>
      </div>
    </div>
  );
}
