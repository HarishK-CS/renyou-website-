// What an admin can change without a new website release: the picture at the top of the home page,
// the addresses of the social accounts, and the videos and pictures on the Updates page. It is read
// from the Renyou server (the admin console's "Website content") and looked at again every two
// minutes. If the server can't be reached, the values written in content/site.ts are used.
import { config, media as ownMedia, type MediaItem } from "./site";

const API = (process.env.NEXT_PUBLIC_RENYOU_API || "https://asia-south1-renyou-app.cloudfunctions.net/renyouApi").replace(/\/$/, "");

export type Social = { instagram: string; facebook: string; youtube: string; x: string };
export type SiteContent = { heroImage: string; social: Social; media: MediaItem[] };

const own: SiteContent = { heroImage: "", social: config.social, media: ownMedia };
// Only full https addresses are let through; anything else counts as empty.
const https = (v: unknown) => (typeof v === "string" && /^https:\/\/\S+$/.test(v) ? v : "");
const kinds = ["youtube", "instagram", "image"];

export async function siteContent(): Promise<SiteContent> {
  try {
    const r = await fetch(`${API}/api/beta/site`, { next: { revalidate: 120 } });
    if (!r.ok) return own;
    const d = await r.json();
    if (!d || typeof d.social !== "object" || !d.social || !Array.isArray(d.media)) return own;
    return {
      heroImage: https(d.heroImage),
      social: { instagram: https(d.social.instagram), facebook: https(d.social.facebook), youtube: https(d.social.youtube), x: https(d.social.x) },
      media: d.media
        .filter((m: MediaItem) => m && kinds.includes(m.kind) && https(m.url) && typeof m.title === "string" && m.title)
        .map((m: MediaItem) => ({ kind: m.kind, url: m.url, title: m.title, pinned: m.pinned === true })),
    };
  } catch {
    return own;
  }
}

/** The social accounts that have an address, in the order they are shown. */
export function socialList(social: Social) {
  return [
    { name: "Instagram", icon: "instagram", href: social.instagram },
    { name: "Facebook", icon: "facebook", href: social.facebook },
    { name: "YouTube", icon: "youtube", href: social.youtube },
    { name: "X", icon: "x", href: social.x },
  ].filter((s) => s.href);
}
