"use client";
// The beta waitlist form: name and email, sent to the same list as the form on renyou.in.
// Each field is checked when you leave it and again when you send.
import { useEffect, useState } from "react";

const API = "https://api.renyou.in";

const checkName = (v: string) => (v.trim().length < 2 ? "Please enter your name." : "");
function checkEmail(v: string) {
  const m = v.trim();
  if (!m) return "Please enter your email.";
  if (m.length > 254 || /\s/.test(m)) return "Please enter a valid email.";
  const at = m.lastIndexOf("@"), local = m.slice(0, at), domain = m.slice(at + 1);
  if (at < 1 || local.includes("@") || local.length > 64) return "Please enter a valid email.";
  if (local.startsWith(".") || local.endsWith(".") || m.includes("..")) return "Please enter a valid email.";
  // The part after @ needs a dot and an ending of at least two letters, like renyou.in.
  if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(domain)) return "That email looks incomplete. Check the part after @.";
  return "";
}

export default function BetaForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errs, setErrs] = useState({ name: "", email: "" });
  const [failed, setFailed] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  // After signing up, bring the confirmation into view.
  useEffect(() => { if (done) document.querySelector(".join-card")?.scrollIntoView({ block: "center" }); }, [done]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = { name: checkName(name), email: checkEmail(email) };
    setErrs(found); setFailed("");
    if (found.name || found.email) return;
    setBusy(true);
    const ok = await fetch(API + "/api/testers", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase(), verified: false, source: "mov-landing" }),
    }).then((r) => r.ok, () => false);
    setBusy(false);
    if (ok) setDone(true); else setFailed("Something went wrong on our side. Please try again in a moment.");
  }

  return (
    <form className="join-form" id="join-form" noValidate onSubmit={submit}>
      <div className={`jf-step ${done ? "hidden" : ""}`}>
        <div className="jf-fields">
          <input type="text" autoComplete="name" placeholder="Your name" aria-label="Your name" required maxLength={80} value={name}
            aria-invalid={!!errs.name} onChange={(e) => { setName(e.target.value); setErrs({ ...errs, name: "" }); }} onBlur={() => name && setErrs({ ...errs, name: checkName(name) })} />
          <input type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="your@email.com" aria-label="Your email" required maxLength={254} value={email}
            aria-invalid={!!errs.email} onChange={(e) => { setEmail(e.target.value); setErrs({ ...errs, email: "" }); }} onBlur={() => email && setErrs({ ...errs, email: checkEmail(email) })} />
        </div>
        <button className="xbtn btn-primary jf-submit" type="submit" disabled={busy}>{busy ? "Joining…" : "Get early access"}</button>
      </div>
      <div className={`jf-step ${done ? "" : "hidden"}`}>
        <div className="jf-done">
          <span className="jf-check" aria-hidden="true" />
          <h3>You are on the list.</h3>
          <p>We onboard beta users in small batches. As soon as a spot opens in your city, we will reach out. Batches are filling fast, so keep an eye on your inbox.</p>
        </div>
      </div>
      <p className="jf-err" role="alert">{errs.name || errs.email || failed}</p>
    </form>
  );
}
