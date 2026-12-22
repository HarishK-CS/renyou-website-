import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { Icon } from "@/components/Bits";
import { config, safety } from "@/content/site";

export const metadata: Metadata = { title: "Safety", description: "How Renyou keeps people safe: every profile checked by a person, nothing personal before you both choose, report and block, 18+ only.", alternates: { canonical: "/safety" } };

export default function Safety() {
  return (
    <div className="page wrap">
      <PageHead eyebrow="Safety" title="Safe from the very first hello." lead="Meeting someone new should feel exciting, not risky. Here is what we do, and what you can do, on every call." updated={config.lastUpdated} />
      <ul className="safe" style={{ marginBottom: 56 }}>
        {safety.map((s, i) => (
          <li key={s.title} className="tilt rv" style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <span className="ico" style={{ width: 44, height: 44, borderRadius: 12 }}><Icon name={s.icon} size={22} /></span>
            <div><h2 style={{ fontSize: 18, fontWeight: 500 }}>{s.title}</h2><p>{s.text}</p></div>
          </li>
        ))}
      </ul>
      <div className="prose rv">
        <h2 className="q">Before your first call</h2>
        <p>You take a selfie with a pose we show you. A real person on our team checks it before you can join a call. Renyou is for adults aged 18 and over, with an Indian mobile number.</p>
        <h2 className="q">During a call</h2>
        <p>A voice-first call shows no names and no photos. You can end a call at any moment, and you can report or block the person from the call screen.</p>
        <h2 className="q">After a call</h2>
        <p>You each choose “Felt a spark” or “Not my vibe”. Your profile opens to the other person only if you both felt a spark. We show your city, never your exact location.</p>
        <h2 className="q">If something feels off</h2>
        <ul>
          <li>Report or block the person. Our team reviews every report.</li>
          <li>Don't share your phone number, address or money with someone you've just met.</li>
          <li>If you are in danger, call 112.</li>
        </ul>
        <p>Read our <Link className="link" href="/legal/safety-tips">Safety Tips</Link> and <Link className="link" href="/legal/community-guidelines">Community Guidelines</Link>, or write to <a className="link" href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a>.</p>
      </div>
    </div>
  );
}
