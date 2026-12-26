"use client";
// The launch dates beside the beta form: the day onboarding opens and the day Renyou goes live.
// They come from the Renyou server, where the admin console switches them on or off and sets each
// line's words and date. Nothing shows while they are off, or if the server can't be reached.
import { useEffect, useState } from "react";

const API = (process.env.NEXT_PUBLIC_RENYOU_API || "https://asia-south1-renyou-app.cloudfunctions.net/renyouApi").replace(/\/$/, "");
type Line = { text: string; date: string };

// "2027-01-26" as "26 January 2027": the same day wherever the reader is.
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function LaunchDates() {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    fetch(`${API}/api/beta/launch`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.on && Array.isArray(d.lines)) setLines(d.lines.filter((l: Line) => l?.text && /^\d{4}-\d{2}-\d{2}$/.test(l?.date))); })
      .catch(() => {});
  }, []);
  if (!lines.length) return null;
  return (
    <ol className="xlaunch">
      {lines.map((l, i) => (
        <li key={l.date + l.text}>
          <span className="xlaunch-n" aria-hidden="true">{i + 1}</span>
          <span><small>{l.text}</small><time dateTime={l.date}>{day(l.date)}</time></span>
        </li>
      ))}
    </ol>
  );
}
