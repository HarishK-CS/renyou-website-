// The beta form posts here, not straight to the Renyou server. For a join (which sends an email),
// the "not a robot" proof is first checked with Cloudflare, using the secret key that only this
// server knows; only a good proof is passed on. With no secret key set, nothing is checked.
const API = (process.env.NEXT_PUBLIC_RENYOU_API || "https://asia-south1-renyou-app.cloudfunctions.net/renyouApi").replace(/\/$/, "");
const SECRET = process.env.TURNSTILE_SECRET_KEY || "";
const VERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const STEPS = ["join", "verify"];
const refuse = (status: number, detail: string) => Response.json({ detail }, { status });

/** True when Cloudflare says the proof is real, unused and not expired. */
async function human(proof: unknown, ip: string) {
  if (typeof proof !== "string" || !proof || proof.length > 2048) return false;
  try {
    const r = await fetch(VERIFY, { method: "POST", body: new URLSearchParams({ secret: SECRET, response: proof, ...(ip ? { remoteip: ip } : {}) }), signal: AbortSignal.timeout(8000) });
    return (await r.json())?.success === true;
  } catch {
    return false; // Cloudflare can't be reached: nobody is let through unchecked
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  if (!STEPS.includes(step)) return refuse(404, "Not Found");
  const text = await request.text();
  let body: Record<string, unknown> | null = null;
  try { body = text.length <= 4096 ? JSON.parse(text) : null; } catch { /* refused below */ }
  if (!body || typeof body !== "object" || Array.isArray(body)) return refuse(400, "Please check the form and try again.");

  // The visitor's own address, so the Renyou server's limits count per person and not per website.
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  if (step === "join" && SECRET && !(await human(body.captcha, ip))) return refuse(400, "We couldn't confirm you're not a robot. Please try again.");

  try {
    const r = await fetch(`${API}/api/beta/${step}`, {
      method: "POST", headers: { "Content-Type": "application/json", ...(ip ? { "X-Forwarded-For": ip } : {}) },
      body: JSON.stringify(body), signal: AbortSignal.timeout(20000),
    });
    return Response.json(await r.json().catch(() => ({})), { status: r.status });
  } catch {
    return refuse(502, "Something went wrong on our side. Please try again in a moment.");
  }
}
