import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import HourCountdown from "@/components/HourCountdown";
import JoinForm from "@/components/JoinForm";
import { Badges, Icon } from "@/components/Bits";
import ScrollFx from "@/components/fx/ScrollFx";
import Smooth from "@/components/fx/Smooth";
import Split from "@/components/fx/Split";
import FlashDeck from "@/components/v3/FlashDeck";
import Glow from "@/components/v3/Glow";
import V3Hero from "@/components/v3/V3Hero";
import V3Nav from "@/components/v3/V3Nav";
import { config, cta, faqs, safety, steps, whyVoice } from "@/content/site";
import "./v3.css";

export const metadata: Metadata = { title: "Renyou (V3 draft)", robots: { index: false }, alternates: { canonical: "/" } };

const words = ["No names", "No photos", "Just a voice", "18+ only", "Checked by a person", "Bengaluru first"];

export default function V3() {
  const c = cta();
  const { free, plus } = config.plans;
  const line = (k: string) => words.concat(words, words).map((w, i) => <span key={k + i}>{w}<i aria-hidden="true">✦</i></span>);
  return (
    <div className="v3 vars-dark">
      <Smooth />
      <ScrollFx scope=".v3" />
      <Glow />
      <V3Nav ctaLabel={c.label} />
      <V3Hero chips={["Every profile checked by a person", "18+ only", "Free to start"]} />

      <div className="v3-marq" aria-hidden="true">
        <div className="q" data-marquee="l">{line("a")}</div>
        <div className="q out" data-marquee="r">{line("b")}</div>
      </div>

      <section className="v3-sec" id="why" aria-labelledby="v3-why-t">
        <p className="v3-eyebrow">Why voice first</p>
        <h2 className="v3-h q" id="v3-why-t" data-chars><Split text="Hear someone before you see them." /></h2>
        <ul className="v3-rows" data-rise>
          {whyVoice.map((w, i) => (
            <li key={w.title} data-rise-item tabIndex={0}>
              <span className="q n">0{i + 1}</span>
              <h3 className="q">{w.title}</h3>
              <p>{w.text}</p>
              <span className="ic"><Icon name={w.icon} size={28} /></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v3-how" id="how" aria-labelledby="v3-how-t" data-hscroll>
        <div className="v3-how-head">
          <p className="v3-eyebrow">How it works</p>
          <h2 className="v3-h q" id="v3-how-t">From hello to match, in four steps.</h2>
        </div>
        <ol className="v3-track" data-track>
          {steps.map((s, i) => (
            <li key={s.key} className="v3-panel" data-panel-in>
              <span className="v3-bign q" aria-hidden="true">{i + 1}</span>
              <div className={`v3-vis k${i}`} aria-hidden="true"><i /><i /><i /><i /><i /></div>
              <h3 className="q">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
          <li className="v3-panel cta" data-panel-in>
            <h3 className="q">Ready to say hello?</h3>
            <p>{c.finalLine}</p>
            <a className="v3-btn" href="#join">{c.label}</a>
          </li>
        </ol>
        <div className="v3-prog" aria-hidden="true"><i data-bar /></div>
      </section>

      <section className="v3-sec v3-flash" aria-labelledby="v3-flash-t">
        <div>
          <p className="v3-eyebrow">After the call</p>
          <h2 className="v3-h q" id="v3-flash-t" data-chars><Split text="One choice. Both of you." /></h2>
          <p className="v3-p" data-rise>When the call ends, you each pick “Felt a spark” or “Not my vibe”. If you both felt a spark, you match. Try it.</p>
        </div>
        <FlashDeck />
      </section>

      <section className="v3-sec v3-hour" id="hour" aria-labelledby="v3-hour-t">
        <div className="v3-orb" data-par="80" aria-hidden="true" />
        <div data-rise>
          <p className="v3-eyebrow" data-rise-item>Renyou Hour</p>
          <h2 className="v3-h q" id="v3-hour-t" data-rise-item>Everyone on, at the same time.</h2>
          <p className="v3-p" data-rise-item>A set window when everyone in your city is on the app at once. More people on together means shorter waits and more conversations.</p>
        </div>
        <div data-rise><HourCountdown startHour={config.hour.startHour} endHour={config.hour.endHour} label={config.hour.label} city={config.launchCity} /></div>
      </section>

      <section className="v3-sec" id="trust" aria-labelledby="v3-trust-t">
        <p className="v3-eyebrow">What you can count on</p>
        <h2 className="v3-h q" id="v3-trust-t" data-chars><Split text="Safe from the very first hello." /></h2>
        <ul className="v3-trust" data-rise>
          {safety.map((s) => (
            <li key={s.title} data-rise-item>
              <span className="ic"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
          <li className="note" data-rise-item>
            <h3 className="q">We're new, and we'd rather be honest.</h3>
            <p>No made-up reviews or numbers here. Just what we promise, and how we keep it.</p>
            <Link className="link" href="/safety">How we keep you safe</Link>
          </li>
        </ul>
      </section>

      <section className="v3-sec" id="plans" aria-labelledby="v3-plans-t">
        <p className="v3-eyebrow">Plans</p>
        <h2 className="v3-h q" id="v3-plans-t" data-chars><Split text="Start free. Talk longer with Plus." /></h2>
        <div className="v3-plans" data-rise>
          <div className="v3-plan" data-rise-item>
            <h3 className="q">Free</h3><p className="pr q">₹0</p>
            <ul><li><Icon name="tick" size={20} sw={2} />{free.blindMinutes} minutes of voice-first calls every day</li><li><Icon name="tick" size={20} sw={2} />{free.matchMinutes} minutes with each match</li></ul>
            <a className="v3-ghost" href="#join">{c.label}</a>
          </div>
          <div className="v3-plan plus" data-rise-item>
            <h3 className="q">Renyou Plus</h3><p className="pr q">₹{plus.price} <small>/ {plus.period}</small></p>
            <ul><li><Icon name="tick" size={20} sw={2} />{plus.blindMinutes} minutes of voice-first calls every day</li><li><Icon name="tick" size={20} sw={2} />{plus.matchMinutes} minutes with each match</li></ul>
            <a className="v3-btn" href="#join">{c.label}</a>
          </div>
        </div>
        <p className="v3-note">Prices include GST.</p>
      </section>

      <section className="v3-sec v3-faq" aria-labelledby="v3-faq-t">
        <div>
          <p className="v3-eyebrow">Questions</p>
          <h2 className="v3-h q" id="v3-faq-t">Good questions, straight answers.</h2>
          <Link className="link" href="/help">Visit the Help centre</Link>
        </div>
        <div data-rise><Faq items={faqs} /></div>
      </section>

      <section className="v3-final" id="join" aria-labelledby="v3-final-t">
        <div className="v3-final-blob" aria-hidden="true" data-par="50" />
        <h2 className="q" id="v3-final-t" data-chars><Split text="hello." chars /></h2>
        <p className="v3-p">{c.finalLine}</p>
        <div className="v3-final-form" data-rise>
          {c.live ? <a className="v3-btn" href={config.storeLinks.googlePlay || "#"}>Get the app</a> : <JoinForm />}
        </div>
        <Badges />
      </section>

      <a className="v3-sticky-cta" href="#join">{c.label}</a>
    </div>
  );
}
