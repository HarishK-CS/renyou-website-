import Link from "next/link";
import Faq from "@/components/Faq";
import HeroOrb from "@/components/HeroOrb";
import HourCountdown from "@/components/HourCountdown";
import HowItWorks from "@/components/HowItWorks";
import JoinForm from "@/components/JoinForm";
import { Badges, Icon, Wave } from "@/components/Bits";
import { config, cta, faqs, safety, steps, tagline, whatIs, whyVoice } from "@/content/site";

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  const c = cta();
  const { free, plus } = config.plans;
  let n = 0;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <div className="logo-tile"><img src="/brand/renyou-logo-animated.svg" alt="" width={76} height={76} /></div>
            <h1 id="hero-title" className="q" aria-label={tagline}>
              {tagline.split(" ").map((w) => <span key={n} aria-hidden="true"><span className="w" style={{ animationDelay: `${0.15 + n++ * 0.07}s` }}>{w}</span>{" "}</span>)}
            </h1>
            <p className="sub">Renyou is a voice-first dating app for India. You start with a short voice-first call. Names and photos come later, only if you both choose.</p>
            <ul className="chips">
              <li>Every profile checked by a person</li>
              <li>18+ only</li>
              <li>{config.launchCity} first</li>
            </ul>
          </div>
          <HeroOrb />
        </div>
        <svg className="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 90V52c120-34 240-34 360-6s240 40 360 12 240-52 360-30 240 44 360 10v52z" /></svg>
      </section>

      <section className="join" id="join" aria-labelledby="join-title">
        <div className="wrap">
          <div className="joincard">
            <div className="join-copy">
              <h2 id="join-title" className="q">{c.live ? "Your first hello is waiting." : "Get early access"}</h2>
              <p className="lead" style={{ fontSize: 16 }}>
                {c.live ? "Renyou is open in Bengaluru. Get the app, get verified, and join the next Renyou Hour." : "Renyou opens in Bengaluru first. Leave your number and we'll tell you the moment it does."}
              </p>
              <Badges />
            </div>
            {c.live ? (
              <div className="done" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                <a className="btn block" href={config.storeLinks.googlePlay || "#"}>Get the app</a>
                <Link className="link" style={{ alignSelf: "center" }} href="/#how">See how it works</Link>
              </div>
            ) : <JoinForm />}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="what-title" style={{ paddingBottom: 56 }}>
        <div className="light" aria-hidden="true" style={{ right: "4%", top: 40, width: 520, height: 520 }} />
        <div className="wrap what rv">
          <h2 id="what-title" className="h2 q">What is Renyou?</h2>
          <p>{whatIs}</p>
        </div>
      </section>

      <div className="wrap"><Wave /></div>

      <section className="sec" id="how" aria-labelledby="how-title" style={{ paddingBottom: 40, scrollMarginTop: 40 }}>
        <div className="wrap">
          <div className="head rv l">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title" className="h2 q">From hello to match in four steps.</h2>
          </div>
          <HowItWorks steps={steps} />
        </div>
      </section>

      <section className="sec" aria-labelledby="hour-title">
        <div className="wrap">
          <div className="hourcard rv s">
            <div className="light" aria-hidden="true" style={{ width: 560, height: 560, right: -160, top: -200 }} />
            <div className="hour-copy">
              <p className="eyebrow">Renyou Hour</p>
              <h2 id="hour-title" className="h2 q">Everyone on, at the same time.</h2>
              <p className="lead">Renyou Hour is a set window when everyone in your city is on the app at once. More people on together means shorter waits and more conversations. Calls happen during Renyou Hour, so you always know when to show up.</p>
            </div>
            <HourCountdown startHour={config.hour.startHour} endHour={config.hour.endHour} label={config.hour.label} city={config.launchCity} />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="why-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head rv l">
            <p className="eyebrow">Why voice first</p>
            <h2 id="why-title" className="h2 q">Hear someone before you see them.</h2>
          </div>
          <div className="grid">
            {whyVoice.map((w, i) => (
              <div key={w.title} className="rv" style={{ ["--d" as string]: `${i * 0.09}s` }}>
                <div className="card plain tilt" style={{ height: "100%" }}>
                  <span className="ico"><Icon name={w.icon} /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="safety-title">
        <div className="light b" aria-hidden="true" style={{ left: "-10%", top: "20%", width: 640, height: 640 }} />
        <div className="wrap" style={{ position: "relative" }}>
          <div className="head rv l">
            <p className="eyebrow">Safety</p>
            <h2 id="safety-title" className="h2 q">Safe from the very first hello.</h2>
          </div>
          <ul className="safe">
            {safety.map((s, i) => (
              <li key={s.title} className="tilt rv" style={{ ["--d" as string]: `${i * 0.07}s` }}>
                <span className="ico" style={{ width: 44, height: 44, borderRadius: 12 }}><Icon name={s.icon} size={22} /></span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
            <li className="more rv" style={{ ["--d" as string]: "0.35s" }}>
              <p className="lead" style={{ fontSize: 15 }}>Want the details? Read how we verify people, handle reports and protect your data.</p>
              <Link className="link" href="/safety" style={{ alignSelf: "flex-start" }}>How we keep you safe</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="plans-title" style={{ paddingBottom: 72 }}>
        <div className="wrap">
          <div className="head rv l">
            <p className="eyebrow">Plans</p>
            <h2 id="plans-title" className="h2 q">Start free. Talk longer with Plus.</h2>
          </div>
          <div className="plans">
            <div className="rv"><div className="plan tilt" style={{ height: "100%" }}>
              <div><h3 className="q">Free</h3><p className="lead" style={{ fontSize: 15 }}>Everything you need to say hello.</p></div>
              <p className="price q">₹0</p>
              <ul className="ticks">
                <li><Icon name="tick" size={20} sw={2} />{free.blindMinutes} minutes of voice-first calls every day</li>
                <li><Icon name="tick" size={20} sw={2} />{free.matchMinutes} minutes with each match</li>
              </ul>
            </div></div>
            <div className="rv" style={{ ["--d" as string]: "0.1s" }}><div className="plan plus tilt" style={{ height: "100%" }}>
              <div><h3 className="q">Renyou Plus</h3><p className="lead" style={{ fontSize: 15 }}>More time for the conversations you love.</p></div>
              <p className="price q">₹{plus.price} <small>/ {plus.period}</small></p>
              <ul className="ticks">
                <li><Icon name="tick" size={20} sw={2} />{plus.blindMinutes} minutes of voice-first calls every day</li>
                <li><Icon name="tick" size={20} sw={2} />{plus.matchMinutes} minutes with each match</li>
              </ul>
            </div></div>
          </div>
          <div className="after">
            <p className="fine" style={{ fontSize: 14 }}>Prices include GST.</p>
            <Link className="link" href="/plans">Compare plans and top-ups</Link>
          </div>
        </div>
      </section>

      <div className="wrap"><Wave flip /></div>

      <section className="sec" aria-labelledby="cities-title" style={{ paddingTop: 72 }}>
        <div className="wrap cities rv">
          <div>
            <p className="eyebrow">Cities</p>
            <h2 id="cities-title" className="h2 q">Bengaluru first. More cities coming.</h2>
            <p className="lead">Calls open one city at a time, so every city starts with enough people on at once.</p>
            <div className="pills">
              <span className="pill"><Icon name="pin" size={18} />{config.launchCity}</span>
              <span className="pill soon">More cities coming</span>
            </div>
          </div>
          <div className="citycard tilt">
            <p>Not in your city yet? Join the list and we'll let you know.</p>
            <Link className="btn block" href="/#join">Join the list</Link>
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="faq-title">
        <div className="wrap faqs">
          <div className="rv l">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="h2 q">Good questions, straight answers.</h2>
            <Link className="link" href="/help" style={{ alignSelf: "flex-start" }}>Visit the Help centre</Link>
          </div>
          <div className="rv" style={{ flex: "2 1 520px", minWidth: 0 }}><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="sec final" aria-labelledby="final-title">
        <div className="light" aria-hidden="true" style={{ left: "50%", top: "50%", width: 760, height: 760, margin: "-380px 0 0 -380px" }} />
        <div className="wrap">
          <div className="final-in rv s">
            <img src="/brand/renyou-logo-mark-pink.svg" alt="" width={72} height={72} />
            <h2 id="final-title" className="q grad-text">Hey, you. Let's get you in.</h2>
            <p className="lead">{c.finalLine}</p>
            <Link className="btn" href={c.href}>{c.label}</Link>
            <Link className="link" href="/#how">See how it works</Link>
            <Badges />
          </div>
        </div>
      </section>
    </>
  );
}
