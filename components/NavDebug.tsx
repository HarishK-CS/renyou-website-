"use client";
// A small debug bubble for trying navigation bar styles, and V4's phone screens, on the real page. It only shows when the
// site is built with NEXT_PUBLIC_DEBUG_UI=1, so it never reaches the live site.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_DEFAULT, NAV_STYLES, type NavPrefs, readNavPrefs, writeNavPrefs } from "./navPrefs";
import { LOGO_SIZE, readLogoSize, writeLogoSize } from "./v4/logoPrefs";
import { PHONE_SCREENS, type PhoneScreens, readPhoneScreens, writePhoneScreens } from "./v4/screens";

export default function NavDebug() {
  const [open, setOpen] = useState(false);
  const [p, setP] = useState<NavPrefs>(NAV_DEFAULT);
  const [phone, setPhone] = useState<PhoneScreens>("v2");
  const [logo, setLogo] = useState(LOGO_SIZE.normal);
  const path = usePathname();
  const ver = path.startsWith("/v2") ? "v2" : path.startsWith("/v3") ? "v3" : path.startsWith("/v4") ? "v4" : "v1";
  const sites = [
    { id: "v1", href: "/", name: "V1", note: "Voice orb" },
    { id: "v2", href: "/v2", name: "V2", note: "Cinematic" },
    { id: "v3", href: "/v3", name: "V3", note: "Immersive" },
    { id: "v4", href: "/v4", name: "V4", note: "Meet on voice" },
  ];
  useEffect(() => { setP(readNavPrefs()); setPhone(readPhoneScreens()); setLogo(readLogoSize()); }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const set = (next: Partial<NavPrefs>) => { const v = { ...p, ...next }; setP(v); writeNavPrefs(v); };

  return (
    <div className={`dbg ${open ? "open" : ""} ${p.style === "dock" && ver === "v1" ? "up" : ""} ${ver === "v3" ? "up3" : ""}`}>
      {open && (
        <div className="dbg-panel" role="dialog" aria-label="Design options">
          <p className="dbg-title">Site version</p>
          <div className="dbg-ver">
            {sites.map((s) => (
              <Link key={s.id} href={s.href} className={ver === s.id ? "on" : ""} aria-current={ver === s.id ? "page" : undefined}><b>{s.name}</b><small>{s.note}</small></Link>
            ))}
          </div>
          {ver === "v1" && <>
          <p className="dbg-title">Navigation bar</p>
          <div className="dbg-list" role="radiogroup" aria-label="Style">
            {NAV_STYLES.map((s) => (
              <button key={s.id} type="button" role="radio" aria-checked={p.style === s.id} className={p.style === s.id ? "on" : ""} onClick={() => set({ style: s.id })}>
                <span className="dot" aria-hidden="true" />
                <span><b>{s.name}</b><small>{s.note}</small></span>
              </button>
            ))}
          </div>
          <label className="dbg-sw"><input type="checkbox" checked={p.autoHide} onChange={(e) => set({ autoHide: e.target.checked })} /><span>Hide while scrolling down</span></label>
          <label className="dbg-sw"><input type="checkbox" checked={p.progress} onChange={(e) => set({ progress: e.target.checked })} /><span>Reading progress line</span></label>
          <p className="dbg-note">Scroll the page to see each style. Your choice is saved on this device.</p>
          </>}
          {ver === "v4" && <>
          <p className="dbg-title">Header logo size</p>
          <div className="dbg-range">
            <input type="range" min={LOGO_SIZE.min} max={LOGO_SIZE.max} step={LOGO_SIZE.step} value={logo} aria-label="Header logo size, percent" onChange={(e) => { const v = Number(e.target.value); setLogo(v); writeLogoSize(v); }} />
            <output>{logo}%</output>
            <button type="button" onClick={() => { setLogo(LOGO_SIZE.normal); writeLogoSize(LOGO_SIZE.normal); }} disabled={logo === LOGO_SIZE.normal}>Reset</button>
          </div>
          <p className="dbg-title">Phone screens</p>
          <div className="dbg-list" role="radiogroup" aria-label="Phone screens">
            {PHONE_SCREENS.map((s) => (
              <button key={s.id} type="button" role="radio" aria-checked={phone === s.id} className={phone === s.id ? "on" : ""} onClick={() => { setPhone(s.id); writePhoneScreens(s.id); }}>
                <span className="dot" aria-hidden="true" />
                <span><b>{s.name}</b><small>{s.note}</small></span>
              </button>
            ))}
          </div>
          </>}
        </div>
      )}
      <button type="button" className="dbg-btn" aria-expanded={open} aria-label={open ? "Close design options" : "Open design options"} onClick={() => setOpen(!open)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4M14 4v4M6 10v4M12 16v4"} /></svg>
      </button>
    </div>
  );
}
