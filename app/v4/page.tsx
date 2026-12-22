import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Icon } from "@/components/Bits";
import Faq from "@/components/Faq";
import BetaForm from "@/components/v4/BetaForm";
import Story from "@/components/v4/Story";
import V4Fx from "@/components/v4/V4Fx";
import { config, faqs, safety } from "@/content/site";
import "./v4.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Renyou · Meet on voice" },
  description: "Renyou is a voice-first way to meet people in India. A real conversation first, then whatever it is meant to be. No swiping, no waiting.",
  robots: { index: false },
  alternates: { canonical: "/" },
  icons: { icon: "/v4/favicon.svg" },
};

const LOGO = "/brand/renyou-logo.png";
const HERO_PHOTO = "https://images.pexels.com/photos/34969461/pexels-photo-34969461/free-photo-of-woman-relaxing-indoors-with-vintage-phone.jpeg?auto=compress&cs=tinysrgb&w=1800";
const PAIR_PHOTO = "https://images.pexels.com/photos/16756653/pexels-photo-16756653/free-photo-of-photo-of-a-laughing-couple-sitting-in-a-cafe.jpeg?auto=compress&cs=tinysrgb&w=1200";

const stores = [
  { name: "App Store", label: "Coming soon on the App Store", icon: "M16.4 12.6c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2 1 0 1.3-.6 2.5-.6 1.2 0 1.5.6 2.5.6s1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3-.1 0-2.1-.8-2.1-3.1zM14.6 6.2c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.3-1.1z" },
  { name: "Google Play", label: "Coming soon on Google Play", icon: "M4.3 3.1c-.3.2-.5.6-.5 1.1v15.6c0 .5.2.9.5 1.1l8.5-8.9L4.3 3.1zm10 9.8l2.4 2.5-9.9 5.7 7.5-8.2zm3.6-3.8l2.3 1.3c.7.4.7 1.6 0 2l-2.3 1.3-2.7-2.8 2.7-2.8zM6.4 3.2l9.9 5.7-2.4 2.5-7.5-8.2z" },
];

const blocks = [
  { tone: "b-pink", chip: "Dating", title: "Find a spark that is real", text: "Meet someone through how they actually talk, think and laugh. Chemistry you can hear from the first hello." },
  { tone: "b-teal", chip: "New friends", title: "Make friends anywhere", text: "New city, new language or just new energy. Meet people who genuinely click with you." },
  { tone: "b-night", chip: "", title: "Just connect", text: "Some days you want a warm, no-pressure conversation. That is welcome here too, any hour, from anywhere." },
];

// Hashtags for the two marquee rows; "solid" ones are filled white.
const tagsA = ["#MOV", "#MeetOnVoice", "#RenyouMOV", "#TalkFirst", "#NoSwipe", "#VoiceFirst", "#RealConnections", "#HelloOnVoice"];
const tagsB = ["#JustTalk", "#VoiceOverPhotos", "#MadeToConnect", "#KindnessCounts", "#Renyou"];
const solid = new Set(["#MOV", "#TalkFirst", "#RealConnections", "#JustTalk", "#KindnessCounts"]);

const movSteps = [
  { title: "Talk on Renyou", text: "Tap once and meet someone real on a live voice call, in seconds." },
  { title: "Share your hello", text: "Loved a conversation? Post the moment, and how it made you feel." },
  { title: "Tag it #MOV", text: "Add #MOV so others can find the movement and start meeting on voice too." },
];

export default function V4() {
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
  const chips = (tags: string[]) => tags.concat(tags).map((t, i) => <span key={i} className={`hchip ${solid.has(t) ? "solid" : ""}`}>{t}</span>);
  return (
    <div className={`v4 ${jakarta.variable}`}>
      <V4Fx />
      <div className="xprogress" id="xprogress" />

      <header className="xnav" id="xnav">
        <a className="xwm" href="#top"><img src={LOGO} alt="renyou" width={766} height={205} /></a>
        <a href="#join" className="xnav-cta">Beta access</a>
      </header>

      <section className="xhero" id="top">
        <div className="xh-media" id="xhMedia">
          <img src={HERO_PHOTO} alt="A woman talking warmly on a phone in soft evening light" />
          <span className="xh-scrim" />
        </div>
        <div className="xh-inner">
          <span className="xh-eyebrow"><span className="dot" /> Meet On Voice · #MOV · India</span>
          <h1 className="xh-title">Meet on<br /><span className="t2">voice.</span></h1>
          <p className="xh-sub">A real conversation first, then whatever it is meant to be. For dating, for friendship, for genuine connection, across India.</p>
          <div className="xh-cta">
            <a href="#join" className="xbtn btn-primary">Get early access</a>
            <a href="#story" className="xbtn btn-glass"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg> See how it works</a>
          </div>
          <div className="store-row">
            {stores.map((s) => (
              <a key={s.name} href="#join" className="store-badge" aria-label={s.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>
                <span><small>Coming soon on</small><b>{s.name}</b></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Story />

      <section className="pillsec">
        <div className="wrap pill-grid">
          <div>
            <h2 className="pill-head rin">Made for every kind of <span className="pword pword-outline">connection.</span></h2>
            <p className="pill-sub rin">You start with a real conversation and let it become whatever it is meant to be. A spark, a friendship, or simply a warm hour with someone who gets it. Safely, and on your terms.</p>
          </div>
          <figure className="pill-photo rin">
            <img src={PAIR_PHOTO} alt="Two people laughing together in a genuine, happy conversation" />
          </figure>
        </div>
      </section>

      <section className="blocks">
        <div className="wrap">
          <h2 className="rin">More than dating</h2>
          <div className="block-grid">
            {blocks.map((b) => (
              <article key={b.title} className={`block ${b.tone} rin`}>
                <div className="bvis">
                  {b.chip ? <span className="bchip">{b.chip}</span> : <span className="bwave">{[22, 40, 30, 52, 26, 44].map((h) => <span key={h} style={{ height: h }} />)}</span>}
                </div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="xsafe" id="safety">
        <div className="wrap">
          <span className="lbl rin">Safety</span>
          <h2 className="rin">Safe from the very <span className="t2">first hello.</span></h2>
          <p className="sub rin">No made-up numbers here. Just what we promise, and how we keep it.</p>
          <ul className="xsafe-grid">
            {safety.map((item) => (
              <li key={item.title} className="rin">
                <span className="ic"><Icon name={item.icon} size={24} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="note rin"><Link href="/safety">How we keep you safe</Link></p>
        </div>
      </section>

      <section className="xplans" id="plans">
        <div className="wrap">
          <h2 className="rin">Start free. <span className="t2">Talk longer with Plus.</span></h2>
          <p className="sub rin">Renyou is free to use. Upgrade to Renyou Plus and keep the conversations going.</p>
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
              <a href="#join" className="xbtn btn-glass">Get early access</a>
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
                <a href="#join" className={`xbtn ${o.best ? "btn-primary" : "btn-glass"}`}>Get early access</a>
              </article>
            ))}
          </div>
          <p className="note rin">Prices include GST.</p>
        </div>
      </section>

      <section className="mov" id="mov">
        <div className="mov-inner wrap">
          <span className="mov-eyebrow rin">The movement</span>
          <h2 className="mov-tag rin">#MOV</h2>
          <h2 className="rin">Meet On Voice.</h2>
          <p className="mov-sub rin">It is more than an app. It is a new way to meet. Skip the swipe, start a real conversation, and share your first hello with the world. Tag it #MOV and be part of the movement.</p>
          <div className="hmarquee"><div className="hm-track">{chips(tagsA)}</div></div>
          <div className="hmarquee rev"><div className="hm-track">{chips(tagsB)}</div></div>
          <div className="mov-steps">
            {movSteps.map((s, i) => <div key={s.title} className="mov-step rin"><b>0{i + 1}</b><h4>{s.title}</h4><p>{s.text}</p></div>)}
          </div>
          <div className="mov-cta rin"><a href="#join" className="xbtn btn-ghost">Join the movement</a></div>
        </div>
      </section>

      <section className="xfaq" id="faq">
        <div className="wrap xfaq-grid">
          <div>
            <h2 className="rin">Good questions, <span className="t2">straight answers.</span></h2>
            <p className="sub rin">The short version of what people ask us most.</p>
            <p className="note rin"><Link href="/help">Visit the Help centre</Link></p>
          </div>
          <div className="rin"><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="finalcta" id="join">
        <div className="join-inner">
          <div className="xjoin-copy">
            <h2>Meet on <span className="t2">voice.</span></h2>
            <p className="lead">Join the paid beta and be first in line when Renyou launches on iPhone and Android, starting in Bengaluru. Real access, real say, real pay.</p>
          </div>
          <div className="join-card">
            <BetaForm />
            <p className="jf-fine">We will only use your details to reach out about the Renyou beta. No spam, ever.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
