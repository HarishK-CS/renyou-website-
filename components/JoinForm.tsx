"use client";
// The early-access form. It checks the number on the device and shows "You're on the list".
// Sending it to the server (POST /api/site/leads) is wired in when that route exists.
import Link from "next/link";
import { useState } from "react";

export default function JoinForm() {
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // a hidden field only bots fill in
    const digits = phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(digits)) { setErr("Enter a 10-digit Indian mobile number."); return; }
    setErr("");
    setDone(true);
  };

  if (done) {
    return (
      <div className="done" role="status">
        <img className="spark" src="/brand/renyou-spark-icon.svg" alt="" width={64} height={64} />
        <div>
          <h3 className="q" style={{ fontSize: 28, lineHeight: 1.15 }}>You're on the list.</h3>
          <p className="lead" style={{ fontSize: 16 }}>We'll tell you the moment Renyou opens. No spam.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="form" aria-label="Join the early-access list" onSubmit={submit} noValidate>
      <div className="row">
        <div className="field" style={{ flex: "3 1 220px" }}>
          <label htmlFor="join-phone">Mobile number</label>
          <div className="phone">
            <b>+91</b>
            <input id="join-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" maxLength={11}
              value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!err} aria-describedby={err ? "join-err" : undefined} />
          </div>
        </div>
        <div className="field" style={{ flex: "2 1 180px" }}>
          <label htmlFor="join-city">City <i>(optional)</i></label>
          <select id="join-city" name="city" className="select" defaultValue="">
            <option value="">Choose your city</option>
            <option>Bengaluru</option>
            <option>Somewhere else</option>
          </select>
        </div>
      </div>
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {err && <p id="join-err" className="err" role="alert">{err}</p>}
      <p className="fine">By joining, you agree to our <Link href="/legal/security-and-privacy-policy">Privacy Policy</Link>.</p>
      <button type="submit" className="btn block">Join the list</button>
      <p className="fine" style={{ textAlign: "center" }}>We'll only use this to tell you when Renyou opens. No spam.</p>
    </form>
  );
}
