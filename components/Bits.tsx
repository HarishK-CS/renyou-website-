import Link from "next/link";
import { siteContent, socialList } from "@/content/live";
import { config, policies } from "@/content/site";

const paths: Record<string, React.ReactNode> = {
  check: <><circle cx="10" cy="8" r="4" /><path d="M3 20a7 7 0 0 1 11-5.7M15 19l2 2 4-4" /></>,
  eye: <path d="M3 3l18 18M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7a12.6 12.6 0 0 1-3 4.1M6.6 6.6A12.8 12.8 0 0 0 2 12c1 2.5 5 7 10 7a9.6 9.6 0 0 0 5.4-1.6" />,
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  shield: <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></>,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" /></>,
  x: <path fill="currentColor" stroke="none" transform="translate(2.6 2.6) scale(.78)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />,
};

// The social icons in a row, one for each account that has an address.
export async function Social({ size = 20 }: { size?: number }) {
  const socials = socialList((await siteContent()).social);
  return (
    <div className="soc">
      {socials.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Renyou on ${s.name}`}><Icon name={s.icon} size={size} /></a>
      ))}
    </div>
  );
}

export function Icon({ name, size = 24, sw = 1.8 }: { name: string; size?: number; sw?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

// The store marks, drawn in a 24 by 24 box.
export const storeIcons: Record<string, string> = {
  "App Store": "M16.4 12.6c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2 1 0 1.3-.6 2.5-.6 1.2 0 1.5.6 2.5.6s1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3-.1 0-2.1-.8-2.1-3.1zM14.6 6.2c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.3-1.1z",
  "Google Play": "M4.3 3.1c-.3.2-.5.6-.5 1.1v15.6c0 .5.2.9.5 1.1l8.5-8.9L4.3 3.1zm10 9.8l2.4 2.5-9.9 5.7 7.5-8.2zm3.6-3.8l2.3 1.3c.7.4.7 1.6 0 2l-2.3 1.3-2.7-2.8 2.7-2.8zM6.4 3.2l9.9 5.7-2.4 2.5-7.5-8.2z",
};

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
          <a key={b.store} className="badge" href={b.href} aria-label={`${b.top} ${b.store}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={storeIcons[b.store]} /></svg><div><small>{b.top}</small><span>{b.store}</span></div></a>
        ) : (
          <div key={b.store} className="badge" role="img" aria-label={`Renyou on ${b.store}, coming soon`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={storeIcons[b.store]} /></svg><div><small>{b.top}</small><span>{b.store}</span></div></div>
        )
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-in">
          <div className="co">
            <Link href="/" className="brand q" aria-label="renyou, home"><img src="/brand/renyou-logo.png" alt="" width={766} height={205} /><sup className="xtm" aria-hidden="true">™</sup></Link>
            <p className="tagline">Every great story begins with a hello.</p>
            <p>{config.company}<br />{config.address}</p>
            <p><a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a></p>
            <Social size={22} />
            <Badges />
          </div>
          <nav aria-label="Renyou">
            <h4>Renyou</h4>
            <ul>
              <li><Link href="/#story">How it works</Link></li>
              <li><Link href={`/safety`}>Safety</Link></li>
              <li><Link href={`/plans`}>Plans</Link></li>
              <li><Link href={`/help`}>Help</Link></li>
              <li><Link href={`/updates`}>Updates</Link></li>
              <li><Link href={`/contact`}>Contact</Link></li>
              <li><Link href={`/delete-account`}>Delete account</Link></li>
            </ul>
          </nav>
          <nav aria-label="Policies">
            <h4>Policies</h4>
            <ul>{policies.slice(0, 6).map((p) => <li key={p.slug}><Link href={`/legal/${p.slug}`}>{p.title}</Link></li>)}</ul>
          </nav>
          <nav aria-label="More policies">
            <h4>More</h4>
            <ul>
              {policies.slice(6).map((p) => <li key={p.slug}><Link href={`/legal/${p.slug}`}>{p.title}</Link></li>)}
              <li><Link href={`/legal`}>All policies</Link></li>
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
