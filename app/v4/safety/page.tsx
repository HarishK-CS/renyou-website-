import Link from "next/link";
import { Icon } from "@/components/Bits";
import Shell, { subMeta } from "@/components/v4/Shell";
import { config, safety } from "@/content/site";

export const metadata = subMeta("Safety", "How Renyou keeps people safe: every profile checked by a person, nothing personal before you both choose, report and block, 18+ only.", "/safety");

export default function V4Safety() {
  return (
    <Shell eyebrow="Safety" title="Safe from the very" accent="first hello." lead="Meeting someone new should feel exciting, not risky. Here is what we do, and what you can do, on every call." updated={config.lastUpdated}>
      <div className="xpg-body rose">
        <div className="wrap">
          <ul className="xsafe-grid">
            {safety.map((s) => (
              <li key={s.title} className="rin">
                <span className="ic"><Icon name={s.icon} size={24} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap xpg-narrow xprose rin">
          <h2>Before your first call</h2>
          <p>You take a selfie with a pose we show you. A real person on our team checks it before you can join a call. Renyou is for adults aged 18 and over, with an Indian mobile number.</p>
          <h2>During a call</h2>
          <p>A voice-first call shows no names and no photos. You can end a call at any moment, and you can report or block the person from the call screen.</p>
          <h2>After a call</h2>
          <p>You each choose “Felt a spark” or “Not my vibe”. Your profile opens to the other person only if you both felt a spark. We show your city, never your exact location.</p>
          <h2>If something feels off</h2>
          <ul>
            <li>Report or block the person. Our team reviews every report.</li>
            <li>Don't share your phone number, address or money with someone you've just met.</li>
            <li>If you are in danger, call 112.</li>
          </ul>
          <p>Read our <Link href="/v4/legal/safety-tips">Safety Tips</Link> and <Link href="/v4/legal/community-guidelines">Community Guidelines</Link>, or write to <a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a>.</p>
        </div>
      </div>
    </Shell>
  );
}
