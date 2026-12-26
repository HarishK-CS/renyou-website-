import { Icon } from "@/components/Bits";
import Shell, { subMeta } from "@/components/v4/Shell";
import MediaTile from "@/components/v4/MediaTile";
import { siteContent, socialList } from "@/content/live";
import { config } from "@/content/site";

export const metadata = subMeta("Updates", "The latest videos and pictures from Renyou, our social accounts, and how to reach us for press and media questions.", "/updates");

const text: Record<string, string> = {
  Instagram: "Moments from the #MOV movement and life at Renyou™.",
  Facebook: "News, stories and the Renyou™ community.",
  YouTube: "Films, stories and how Renyou™ works.",
  X: "News and updates as they happen.",
};

export default async function V4Media() {
  const { media, social } = await siteContent();
  const socials = socialList(social);
  // The pinned entry goes on top, large; the rest keep their order below it.
  const top = media.find((m) => m.pinned) ?? media[0];
  const rest = media.filter((m) => m !== top);
  return (
    <Shell eyebrow="Updates" title="Follow the" accent="movement." tags={["voicefirst", "renyou", "hello"]} lead="The latest from Renyou™: videos, pictures and where to find us on social media.">
      <div className="xpg-body">
        {top && (
          <div className="wrap">
            <MediaTile item={top} pinned />
            {rest.length > 0 && <div className="xmed-grid">{rest.map((m) => <MediaTile key={m.url} item={m} />)}</div>}
          </div>
        )}
        <div className="wrap">
          <div className="xcards">
            {socials.map((a) => (
              <a key={a.name} className="xcard rin" href={a.href} target="_blank" rel="noopener noreferrer">
                <span className="xsoc-ic"><Icon name={a.icon} size={30} /></span>
                <h2>{a.name}</h2>
                <p>{text[a.name]}</p>
                <p><span className="xlink">Follow us on {a.name}</span></p>
              </a>
            ))}
          </div>
        </div>
        <div className="wrap">
          <div className="xcards">
            <div className="xcard rin"><h2>Press and media</h2><p>For interviews, stories and brand material, write to us.</p><p><a className="xlink" href={`mailto:${config.supportEmail}?subject=Media`}>{config.supportEmail}</a></p></div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
