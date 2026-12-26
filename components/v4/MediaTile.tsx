"use client";
// One video or picture on the Updates page. A YouTube video shows its cover and plays in place on a
// click (the pinned one starts by itself, with the sound off); an Instagram post shows Instagram's own preview; a picture is shown as it is.
import { useEffect, useState } from "react";
import type { MediaItem } from "@/content/site";

const youtubeId = (url: string) => url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1];
const instagramPath = (url: string) => url.match(/instagram\.com\/(?:[\w.]+\/)?((?:p|reel|tv)\/[\w-]+)/)?.[1];

export default function MediaTile({ item, pinned }: { item: MediaItem; pinned?: boolean }) {
  const [playing, setPlaying] = useState<false | "muted" | "sound">(false);
  // The pinned video starts by itself with the sound off (browsers refuse sound nobody asked for),
  // unless the person has asked their device for less motion.
  useEffect(() => {
    if (pinned && item.kind === "youtube" && !matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying("muted");
  }, [pinned, item.kind]);
  const yt = item.kind === "youtube" ? youtubeId(item.url) : undefined;
  const ig = item.kind === "instagram" ? instagramPath(item.url) : undefined;

  let frame: React.ReactNode;
  if (yt) {
    frame = playing ? (
      <iframe src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1${playing === "muted" ? "&mute=1" : ""}`} title={item.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    ) : (
      <button type="button" className="xmed-play" onClick={() => setPlaying("sound")} aria-label={`Play video: ${item.title}`}>
        <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" loading="lazy" />
        <span aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
      </button>
    );
  } else if (ig) {
    frame = <iframe src={`https://www.instagram.com/${ig}/embed/`} title={item.title} loading="lazy" scrolling="no" />;
  } else if (item.kind === "image") {
    const img = <img src={item.url} alt={item.title} loading="lazy" />;
    frame = item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer">{img}</a> : img;
  } else {
    // An address we could not read: show it as a plain link, not a broken preview.
    frame = <a className="xmed-fallback xlink" href={item.url} target="_blank" rel="noopener noreferrer">Open on {item.kind === "youtube" ? "YouTube" : "Instagram"}</a>;
  }

  return (
    <figure className={`xmed rin ${item.kind}${pinned ? " pinned" : ""}`}>
      <div className="xmed-frame">{frame}</div>
      <figcaption>{pinned && <span className="xmed-pin">Pinned</span>}{item.title}</figcaption>
    </figure>
  );
}
