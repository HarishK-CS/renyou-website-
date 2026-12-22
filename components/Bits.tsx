import Link from "next/link";
import { config, policies } from "@/content/site";

const paths: Record<string, React.ReactNode> = {
  wave: <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />,
  heart: <path d="M12 21c4.5-2.5 8-6 8-10a4 4 0 0 0-8-1 4 4 0 0 0-8 1c0 4 3.5 7.5 8 10z" />,
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 7.5-2" /></>,
  check: <><circle cx="10" cy="8" r="4" /><path d="M3 20a7 7 0 0 1 11-5.7M15 19l2 2 4-4" /></>,
  eye: <path d="M3 3l18 18M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7a12.6 12.6 0 0 1-3 4.1M6.6 6.6A12.8 12.8 0 0 0 2 12c1 2.5 5 7 10 7a9.6 9.6 0 0 0 5.4-1.6" />,
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  shield: <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />,
  tick: <path d="M5 12l5 5 9-10" />,
};

export function Icon({ name, size = 24, sw = 1.8 }: { name: string; size?: number; sw?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

// The sound-wave line that draws itself as it scrolls into view.
export function Wave({ flip }: { flip?: boolean }) {
  return (
    <svg className="wave" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path pathLength={1} d="M0 32 H260 C300 32 300 8 330 8 S360 56 390 56 S420 14 450 14 S480 48 510 48 S540 22 570 22 S600 40 630 40 S650 32 690 32 H1200" />
    </svg>
  );
}

export function Badges() {
  const live = config.launch === "live";
  const items = [
    { store: "App Store", top: live ? "Download on the" : "Coming soon on the", href: config.storeLinks.appStore },
    { store: "Google Play", top: live ? "Get it on" : "Coming soon on", href: config.storeLinks.googlePlay },
  ];
  return (
    <div className="badges">
      {items.map((b) =>
        live && b.href ? (
          <a key={b.store} className="badge" href={b.href} aria-label={`${b.top} ${b.store}`}><small>{b.top}</small><span>{b.store}</span></a>
        ) : (
          <div key={b.store} className="badge" role="img" aria-label={`Renyou on ${b.store}, coming soon`}><small>{b.top}</small><span>{b.store}</span></div>
        )
      )}
    </div>
  );
}

// `base` is "/v4" on the V4 draft, so its footer stays inside V4's own pages.
export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-in">
          <div className="co">
            <Link href={base || "/"} className="brand q" aria-label="renyou, home">reny<b>o</b>u</Link>
            <p>Every great story begins with a hello.</p>
            <p>{config.company}<br />{config.address}</p>
            <p><a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a></p>
            <Badges />
          </div>
          <nav aria-label="Renyou">
            <h4>Renyou</h4>
            <ul>
              <li><Link href={base ? `${base}#story` : "/#how"}>How it works</Link></li>
              <li><Link href={`${base}/safety`}>Safety</Link></li>
              <li><Link href={`${base}/plans`}>Plans</Link></li>
              <li><Link href={`${base}/help`}>Help</Link></li>
              <li><Link href={`${base}/contact`}>Contact</Link></li>
              <li><Link href={`${base}/delete-account`}>Delete account</Link></li>
            </ul>
          </nav>
          <nav aria-label="Policies">
            <h4>Policies</h4>
            <ul>{policies.slice(0, 6).map((p) => <li key={p.slug}><Link href={`${base}/legal/${p.slug}`}>{p.title}</Link></li>)}</ul>
          </nav>
          <nav aria-label="More policies">
            <h4>More</h4>
            <ul>
              {policies.slice(6).map((p) => <li key={p.slug}><Link href={`${base}/legal/${p.slug}`}>{p.title}</Link></li>)}
              <li><Link href={`${base}/legal`}>All policies</Link></li>
            </ul>
          </nav>
        </div>
        <div className="ftr-btm">
          <span>© {new Date().getFullYear()} {config.company}. 18+ only.</span>
          <span>Made in Bengaluru.</span>
        </div>
      </div>
    </footer>
  );
}
