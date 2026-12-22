import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import HourCountdown from "@/components/HourCountdown";
import JoinForm from "@/components/JoinForm";
import { Badges, Icon } from "@/components/Bits";
import Magnetic from "@/components/fx/Magnetic";
import ScrollFx from "@/components/fx/ScrollFx";
import Smooth from "@/components/fx/Smooth";
import Split from "@/components/fx/Split";
import Stage from "@/components/v2/Stage";
import V2Nav from "@/components/v2/V2Nav";
import { config, cta, faqs, safety, steps, tagline, whyVoice } from "@/content/site";
import "./v2.css";

export const metadata: Metadata = { title: "Renyou (V2 draft)", robots: { index: false }, alternates: { canonical: "/" } };

export default function V2() {
  const c = cta();
  const { free, plus } = config.plans;
  return (
    <div className="v2">
      <Smooth />
      <ScrollFx scope=".v2" />
      <V2Nav ctaLabel={c.label} />
      <Stage steps={steps} tagline={tagline} ctaLabel={c.label} ctaHref="#join"
        sub="You start with a short voice-first call. Names and photos come later, only if you both choose." />

      <section className="v2-sec vars-light v2-story" id="story" aria-labelledby="v2-story-t">
        <p className="v2-eyebrow" id="v2-story-t">Why voice first</p>
        <p className="v2-big q" data-lines><Split text="A photo shows you a face. A voice shows you a person. So on Renyou you hear each other first, and see each other only when you both choose." /></p>
        <ul className="v2-why" data-rise>
          {whyVoice.map((w) => (
            <li key={w.title} data-rise-item>
              <span className="v2-ico"><Icon name={w.icon} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="v2-sec vars-dark v2-hour" id="hour" aria-labelledby="v2-hour-t">
        <div className="v2-glow" data-par="90" aria-hidden="true" />
        <div className="v2-hour-in">
          <div data-rise>
            <p className="v2-eyebrow" data-rise-item>Renyou Hour</p>
            <h2 className="v2-h q" id="v2-hour-t" data-rise-item>Everyone on,<br />at the same time.</h2>
            <p className="v2-p" data-rise-item>Renyou Hour is a set window when everyone in your city is on the app at once. More people on together means shorter waits and more conversations.</p>
          </div>
          <div data-rise><HourCountdown startHour={config.hour.startHour} endHour={config.hour.endHour} label={config.hour.label} city={config.launchCity} /></div>
        </div>
      </section>

      <section className="v2-sec vars-light" id="safety" aria-labelledby="v2-safe-t">
        <div className="v2-head" data-rise>
          <p className="v2-eyebrow" data-rise-item>Safety</p>
          <h2 className="v2-h q" id="v2-safe-t" data-rise-item>Safe from the very first hello.</h2>
        </div>
        <ul className="v2-safe" data-rise>
          {safety.map((s, i) => (
            <li key={s.title} data-rise-item>
              <span className="v2-num q">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
        <Link className="link" href="/safety">How we keep you safe</Link>
      </section>

      <section className="v2-sec vars-dark v2-plans" id="plans" aria-labelledby="v2-plans-t">
        <div className="v2-glow l" data-par="70" aria-hidden="true" />
        <div className="v2-head" data-rise>
          <p className="v2-eyebrow" data-rise-item>Plans</p>
          <h2 className="v2-h q" id="v2-plans-t" data-rise-item>Start free. Talk longer with Plus.</h2>
        </div>
        <div className="v2-plan-grid" data-rise>
          <div className="v2-plan" data-rise-item>
            <h3 className="q">Free</h3>
            <p className="v2-price q">₹0</p>
            <ul><li><Icon name="tick" size={20} sw={2} />{free.blindMinutes} minutes of voice-first calls every day</li><li><Icon name="tick" size={20} sw={2} />{free.matchMinutes} minutes with each match</li></ul>
          </div>
          <div className="v2-plan plus" data-rise-item>
            <h3 className="q">Renyou Plus</h3>
            <p className="v2-price q">₹{plus.price} <small>/ {plus.period}</small></p>
            <ul><li><Icon name="tick" size={20} sw={2} />{plus.blindMinutes} minutes of voice-first calls every day</li><li><Icon name="tick" size={20} sw={2} />{plus.matchMinutes} minutes with each match</li></ul>
          </div>
        </div>
        <p className="fine" style={{ fontSize: 14 }}>Prices include GST.</p>
      </section>

      <section className="v2-sec vars-light v2-faq" aria-labelledby="v2-faq-t">
        <div className="v2-head" data-rise>
          <p className="v2-eyebrow" data-rise-item>Questions</p>
          <h2 className="v2-h q" id="v2-faq-t" data-rise-item>Good questions, straight answers.</h2>
        </div>
        <div data-rise><Faq items={faqs} /></div>
      </section>

      <section className="v2-sec vars-dark v2-final" id="join" aria-labelledby="v2-final-t">
        <div className="v2-glow c" data-par="60" aria-hidden="true" />
        <h2 className="v2-huge q" id="v2-final-t" data-chars><Split text="Say hello." chars /></h2>
        <p className="v2-p" data-rise>{c.finalLine}</p>
        <div className="v2-join" data-rise>
          {c.live ? <Magnetic href={config.storeLinks.googlePlay || "#"} className="v2-btn">Get the app</Magnetic> : <JoinForm />}
        </div>
        <Badges />
      </section>
    </div>
  );
}
