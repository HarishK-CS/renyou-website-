"use client";
// Counts down to the next Renyou Hour in India time, or shows "is live" during one.
import { useEffect, useState } from "react";

const IST = 330 * 60 * 1000;

function state(startHour: number, endHour: number, now: number) {
  const ist = new Date(now + IST); // read with getUTC* = India clock
  const day = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate());
  const start = day + startHour * 3600000, end = day + endHour * 3600000, t = ist.getTime();
  if (t >= start && t < end) return { live: true, left: end - t };
  return { live: false, left: (t < start ? start : start + 86400000) - t };
}

export default function HourCountdown({ startHour, endHour, label, city }: { startHour: number; endHour: number; label: string; city: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const s = now === null ? null : state(startHour, endHour, now);
  const total = s ? Math.floor(s.left / 1000) : 0;
  const parts = [
    { v: Math.floor(total / 3600), l: "hours" },
    { v: Math.floor((total % 3600) / 60), l: "min" },
    { v: total % 60, l: "sec" },
  ];

  return (
    <div className="hourbox tilt">
      <div className="top">
        {s?.live ? <span className="livedot" aria-hidden="true" /> : (
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        )}
        <span>{s?.live ? `Renyou Hour is live · ${city}` : `Next Renyou Hour · ${city}`}</span>
      </div>
      <p className="when q">Every night, <span style={{ whiteSpace: "nowrap" }}>{label}</span></p>
      <div className="count" role="timer" aria-label={s?.live ? "Time left in this Renyou Hour" : "Time until the next Renyou Hour"}>
        {parts.map((p) => (
          <div key={p.l}>
            <b className="q tick" key={s ? p.v : "x"}>{s ? String(p.v).padStart(2, "0") : "--"}</b>
            <small>{p.l}</small>
          </div>
        ))}
      </div>
      <p className="fine">{s?.live ? "Everyone's on right now." : "Same time every night. Plenty of time to finish dinner first."}</p>
    </div>
  );
}
