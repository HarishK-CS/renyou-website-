"use client";
// The beta waitlist form. Step 1: name and email. Step 2: the 6-digit code we email to that address.
// Only an email that has been proven with its code is marked verified, and that is decided by the
// server, never by this page. Each field is checked when you leave it and again when you send.
import { useEffect, useRef, useState } from "react";

// The "not a robot" check (Cloudflare Turnstile). With no site key set, the form has no check and
// sends no proof. The proof is checked by this website's own server (app/api/beta/[step]/route.ts),
// which then passes the request on to the Renyou server.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const TURNSTILE_JS = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const SORRY = "Something went wrong on our side. Please try again in a moment.";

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

/** Sends JSON to this website's server. Gives back its answer, or the plain message it refused with. */
async function send(path: string, body: unknown): Promise<{ ok: boolean; data: any; message: string }> {
  try {
    const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok, data, message: typeof data?.detail === "string" && r.status < 500 ? data.detail : SORRY };
  } catch {
    return { ok: false, data: {}, message: "Couldn't reach us. Check your connection and try again." };
  }
}

export default function BetaForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [trap, setTrap] = useState(""); // a field people never see; only a script fills it in, and the server then sends nothing
  const [errs, setErrs] = useState({ name: "", email: "" });
  const [failed, setFailed] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<"form" | "code" | "done">("form");
  const [wait, setWait] = useState(0); // seconds until another code can be asked for
  // After each step, bring the card into view.
  useEffect(() => { if (step !== "form") document.querySelector(".join-card")?.scrollIntoView({ block: "center" }); }, [step]);
  // The check runs by itself and shows nothing unless Cloudflare wants the person to tick a box.
  // Each proof works once, so a new one is asked for after every send.
  const [proof, setProof] = useState("");
  const [asking, setAsking] = useState(false); // Cloudflare is showing its tick box
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  useEffect(() => {
    if (!SITE_KEY) return;
    let gone = false;
    const draw = () => {
      const ts = (window as any).turnstile;
      if (gone || !ts || !box.current || widget.current !== null) return;
      widget.current = ts.render(box.current, { sitekey: SITE_KEY, theme: "dark", size: "flexible", appearance: "interaction-only", callback: (t: string) => setProof(t),
        "expired-callback": () => setProof(""), "error-callback": () => setProof(""),
        "before-interactive-callback": () => setAsking(true), "after-interactive-callback": () => setAsking(false) });
    };
    if ((window as any).turnstile) draw();
    else {
      let tag = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_JS}"]`);
      if (!tag) { tag = document.createElement("script"); tag.src = TURNSTILE_JS; tag.async = true; tag.defer = true; document.head.appendChild(tag); }
      tag.addEventListener("load", draw);
    }
    return () => { gone = true; if (widget.current !== null) (window as any).turnstile?.remove(widget.current); widget.current = null; };
  }, []);
  const newProof = () => { setProof(""); if (widget.current !== null) (window as any).turnstile?.reset(widget.current); };

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const mail = email.trim().toLowerCase();

  /** Asks the server to save the person and email them a code. */
  async function join() {
    if (SITE_KEY && !proof) { setFailed(asking ? "Please tick the box above to continue." : "Still checking you're not a robot. Please try again in a few seconds."); return; }
    setBusy(true); setFailed("");
    const r = await send("/api/beta/join", { name: name.trim(), email: mail, source: "mov-landing", website: trap, captcha: proof });
    setBusy(false);
    newProof();
    if (!r.ok) { setFailed(r.message); return; }
    if (r.data.status === "verified") { setStep("done"); return; } // already on the list
    setCode(""); setWait(Number(r.data.resendInSeconds) || 60); setStep("code");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (step === "form") {
      const found = { name: checkName(name), email: checkEmail(email) };
      setErrs(found); setFailed("");
      if (!found.name && !found.email) await join();
      return;
    }
    if (!/^\d{6}$/.test(code)) { setFailed("Enter the 6-digit code from your email."); return; }
    setBusy(true); setFailed("");
    const r = await send("/api/beta/verify", { email: mail, code });
    setBusy(false);
    if (r.ok && r.data.status === "verified") setStep("done"); else setFailed(r.message);
  }

  return (
    <form className="join-form" id="join-form" noValidate onSubmit={submit}>
      <div className={`jf-step ${step === "form" ? "" : "hidden"}`}>
        <div className="jf-fields">
          <input type="text" autoComplete="name" placeholder="Your name" aria-label="Your name" required maxLength={80} value={name}
            aria-invalid={!!errs.name} onChange={(e) => { setName(e.target.value); setErrs({ ...errs, name: "" }); }} onBlur={() => name && setErrs({ ...errs, name: checkName(name) })} />
          <input type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="your@email.com" aria-label="Your email" required maxLength={254} value={email}
            aria-invalid={!!errs.email} onChange={(e) => { setEmail(e.target.value); setErrs({ ...errs, email: "" }); }} onBlur={() => email && setErrs({ ...errs, email: checkEmail(email) })} />
          <input className="jf-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>
        <button className="xbtn btn-primary jf-submit" type="submit" disabled={busy}>{busy ? "Sending your code…" : "Get early access"}</button>
      </div>
      <div className={`jf-step ${step === "code" ? "" : "hidden"}`}>
        <p className="jf-note">We sent a 6-digit code to <b>{mail}</b>. Enter it here to confirm your email.</p>
        <div className="jf-fields">
          <input className="jf-code" type="text" inputMode="numeric" autoComplete="one-time-code" placeholder="000000" aria-label="6-digit code" maxLength={6} value={code}
            onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setFailed(""); }} />
        </div>
        <button className="xbtn btn-primary jf-submit" type="submit" disabled={busy}>{busy ? "Checking…" : "Confirm my email"}</button>
        <div className="jf-links">
          <button type="button" disabled={busy || wait > 0} onClick={join}>{wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}</button>
          <button type="button" disabled={busy} onClick={() => { setStep("form"); setFailed(""); }}>Use a different email</button>
        </div>
      </div>
      <div className={`jf-step ${step === "done" ? "" : "hidden"}`}>
        <div className="jf-done">
          <span className="jf-check" aria-hidden="true" />
          <h3>You are on the list.</h3>
          <p>We onboard beta users in small batches. As soon as a spot opens in your city, we will reach out. Batches are filling fast, so keep an eye on your inbox.</p>
        </div>
      </div>
      {SITE_KEY ? (
        <div className={`jf-robot ${step === "done" ? "hidden" : ""} ${asking ? "show" : ""}`}>
          <p>One quick check first</p>
          <div className="jf-robot-box" ref={box} />
        </div>
      ) : null}
      <p className="jf-err" role="alert">{errs.name || errs.email || failed}</p>
    </form>
  );
}
