// The three plan cards (Free, 1 month, 3 months), used on the V4 home page and on V4's plans page.
import Link from "next/link";
import { config } from "@/content/site";

export default function PlanGrid() {
  const { free, plus } = config.plans;
  // What Renyou Plus adds, worded as in the app.
  const plusPerks = [
    `${plus.blindMinutes} minutes of voice-first calls every day (instead of ${free.blindMinutes})`,
    `${plus.matchMinutes} minutes with each match (instead of ${free.matchMinutes})`,
    "Your daily time starts fresh the moment you buy",
    "Time already spent with each match is kept — the higher limit applies at once",
    "Top-ups still work on top of Renyou Plus",
  ];
  const spark = <svg className="spark" viewBox="0 0 100 100" aria-hidden="true"><path d="M46 10Q50 46 86 50Q50 54 46 90Q42 54 6 50Q42 46 46 10Z" /><path d="M82 8Q83 18 93 19Q83 20 82 30Q81 20 71 19Q81 18 82 8Z" /></svg>;
  return (
    <>
      <div className="xplan-grid">
        <article className="xplan free rin">
          <h3>Free</h3>
          <p className="line">For saying your first hello</p>
          <p className="price">₹0</p>
          <p className="fine">Free to use.</p>
          <ul>
            <li>{free.blindMinutes} minutes of voice-first calls every day</li>
            <li>{free.matchMinutes} minutes with each match</li>
          </ul>
          <Link href="/v4#join" className="xbtn btn-glass">Get early access</Link>
        </article>
        {[...plus.offers].reverse().map((o) => (
          <article key={o.months} className={`xplan rin ${o.best ? "best" : ""}`}>
            {o.best && <span className="badge">Best value</span>}
            <h3>{spark}{o.months} Month Renyou Plus</h3>
            <p className="line">{o.line}</p>
            <p className="price">₹{o.price} <small>{o.per}</small></p>
            <p className="fine">Introductory price. It may change later.</p>
            {!o.best && <p className="fine same">Same features as the {plus.offers[0].months} month plan.</p>}
            <ul>{plusPerks.map((t) => <li key={t}>{t}</li>)}</ul>
            <Link href="/v4#join" className={`xbtn ${o.best ? "btn-primary" : "btn-glass"}`}>Get early access</Link>
          </article>
        ))}
      </div>
      <p className="note rin">Prices include GST.</p>
    </>
  );
}
