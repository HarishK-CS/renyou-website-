// V4's four steps, and V4's own set of phone screens for them: a hello screen, then one per step,
// drawn on a canvas in the V4 colours. The phone can show these or V2's screens; the debug bubble
// switches between the two.
import { config } from "@/content/site";

const { free, plus } = config.plans;
type Tone = "live" | "teal" | "pink";
type Row = { av: string; name: string; meta: string; tag: string; tone: Tone };

// av: the text in the round badge, or "spark" / "wave" for a drawn one.
export const steps: { title: string; text: string; rows: Row[] }[] = [
  { title: "Talk instantly", text: "Tap once and you are on a real call in seconds. Someone is always ready, day or night.", rows: [
    { av: "A", name: "Ananya, 26", meta: "Loves late-night talks", tag: "Ready now", tone: "live" },
    { av: "K", name: "Kabir, 29", meta: "Shares your language", tag: "Ready now", tone: "live" },
    { av: "M", name: "Maya, 24", meta: "On right now", tag: "Ready now", tone: "live" },
  ] },
  { title: "Stay private", text: "Your photos and name stay private until you both connect. You are just a voice at first, and you reveal more one step at a time, only when you want to.", rows: [
    { av: "?", name: "Private profile", meta: "Name hidden", tag: "Private", tone: "teal" },
    { av: "?", name: "Private profile", meta: "Photo hidden", tag: "Private", tone: "teal" },
    { av: "?", name: "Reveal when ready", meta: "You are in control", tag: "Your call", tone: "pink" },
  ] },
  { title: "Trust you can see", text: "Every kind call lifts your trust score, and unlocks more. Being decent is the whole point here.", rows: [
    { av: "8.6", name: "Your trust score", meta: "Kindness, made visible", tag: "+0.3 today", tone: "teal" },
    { av: "spark", name: "Video unlocked", meta: "Reach the top and it opens", tag: "Unlocked", tone: "live" },
  ] },
  { title: "Free to talk", text: `${free.blindMinutes} minutes of voice-first calls every day, free. Renyou Plus gives you ${plus.blindMinutes} minutes a day and ${plus.matchMinutes} with each match, from ₹${plus.price} a ${plus.period}.`, rows: [
    { av: `${free.blindMinutes}m`, name: "Free talk today", meta: "More with Renyou Plus", tag: "Daily", tone: "teal" },
    { av: "wave", name: "On a call now", meta: "00:42 and counting", tag: "Live", tone: "pink" },
  ] },
];

// Which screens the phone shows. Chosen in the debug bubble and saved on this device.
export const PHONE_SCREENS = [
  { id: "v2", name: "V2 screens", note: "Find someone, the call, the Flash Card, the match" },
  { id: "v4", name: "V4 screens", note: "One screen for each of the four steps beside the phone" },
] as const;
export type PhoneScreens = (typeof PHONE_SCREENS)[number]["id"];
const KEY = "v4PhoneScreens", EVENT = "v4phonescreens";

export function readPhoneScreens(): PhoneScreens {
  try { return localStorage.getItem(KEY) === "v4" ? "v4" : "v2"; } catch { return "v2"; }
}
export function writePhoneScreens(v: PhoneScreens) {
  try { localStorage.setItem(KEY, v); } catch {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail: v }));
}
export function onPhoneScreens(fn: (v: PhoneScreens) => void) {
  const h = (e: Event) => fn((e as CustomEvent<PhoneScreens>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

const PINK = "#ff5e80", TEAL = "#2dd4bf", W = 512, H = 1060;
const tones: Record<Tone, [string, string]> = { live: [TEAL, "#00382f"], teal: ["rgba(45,212,191,.2)", "#7ff0e0"], pink: ["rgba(255,94,128,.22)", "#ffb3c2"] };

export function drawV4Screen(i: number, display: string, sans: string) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  const glow = (cx: number, cy: number, r: number, rgb: string) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${rgb},.42)`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  };
  const blend = (x0: number, y0: number, x1: number, y1: number) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, TEAL); g.addColorStop(1, PINK); return g; };
  // Text that shrinks until it fits the width it is given.
  const text = (t: string, px: number, y: number, size: number, weight: number, family: string, color: string, align: CanvasTextAlign = "left", max = W) => {
    x.textAlign = align; x.fillStyle = color;
    do { x.font = `${weight} ${size}px ${family}`; size--; } while (x.measureText(t).width > max && size > 10);
    x.fillText(t, px, y);
  };
  const bars = (cx: number, cy: number, hs: number[], w: number, gap: number) => {
    const total = hs.length * w + (hs.length - 1) * gap;
    x.fillStyle = blend(0, cy - 110, 0, cy + 110);
    hs.forEach((h, k) => { x.beginPath(); x.roundRect(cx - total / 2 + k * (w + gap), cy - h / 2, w, h, w / 2); x.fill(); });
  };
  const pill = (label: string, right: number, cy: number, tone: Tone) => {
    x.font = `700 18px ${sans}`;
    const w = x.measureText(label).width + 28, [bg, fg] = tones[tone];
    x.fillStyle = bg; x.beginPath(); x.roundRect(right - w, cy - 18, w, 36, 18); x.fill();
    text(label, right - w / 2, cy + 6, 18, 700, sans, fg, "center");
    return w;
  };
  const row = (y: number, r: Row) => {
    x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 1.5;
    x.beginPath(); x.roundRect(32, y, 448, 112, 28); x.fill(); x.stroke();
    if (r.av === "wave") bars(88, y + 56, [22, 44, 30, 52, 26], 7, 6);
    else {
      x.fillStyle = blend(54, y + 22, 122, y + 90); x.beginPath(); x.arc(88, y + 56, 34, 0, 7); x.fill();
      if (r.av === "spark") {
        const s = (cx: number, cy: number, q: number) => { x.moveTo(cx, cy - q); x.quadraticCurveTo(cx, cy, cx + q, cy); x.quadraticCurveTo(cx, cy, cx, cy + q); x.quadraticCurveTo(cx, cy, cx - q, cy); x.quadraticCurveTo(cx, cy, cx, cy - q); };
        x.fillStyle = "#00382f"; x.beginPath(); s(88, y + 56, 24); x.fill();
      } else text(r.av, 88, y + 66, 28, 400, display, "#00382f", "center", 54);
    }
    const tagW = pill(r.tag, 462, y + 56, r.tone), max = 462 - tagW - 12 - 138;
    text(r.name, 138, y + 50, 25, 700, sans, "#fff", "left", max);
    text(r.meta, 138, y + 82, 19, 500, sans, "rgba(255,255,255,.62)", "left", max);
  };

  const bg = x.createRadialGradient(W * 0.15, 0, 20, W * 0.15, 0, H * 0.85);
  bg.addColorStop(0, "#17484e"); bg.addColorStop(0.62, "#0b0f1c");
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  glow(0, 60, 420, "45,212,191"); glow(W, H - 40, 460, "255,94,128");
  x.fillStyle = "#000"; x.beginPath(); x.roundRect(W / 2 - 74, 30, 148, 42, 21); x.fill();

  if (i === 0) {
    bars(W / 2, 400, [60, 120, 180, 120, 60], 18, 16);
    x.font = `400 96px ${display}`;
    const parts: [string, string][] = [["reny", PINK], ["o", TEAL], ["u", PINK]];
    let px = W / 2 - x.measureText("renyou").width / 2;
    for (const [t, color] of parts) { text(t, px, 610, 96, 400, display, color); px += x.measureText(t).width; }
    text("Meet on voice.", W / 2, 672, 26, 500, sans, "rgba(255,255,255,.8)", "center");
    return c;
  }

  const s = steps[i - 1];
  text(s.title, W / 2, 190, 46, 400, display, "#fff", "center", 440);
  s.rows.forEach((r, k) => row(256 + k * 128, r));
  const below = 256 + s.rows.length * 128;
  if (i === 1) {
    x.fillStyle = TEAL; x.beginPath(); x.arc(W / 2, below + 150, 66, 0, 7); x.fill();
    x.fillStyle = "#00382f"; [26, 50, 34, 58, 30].forEach((h, k) => { x.beginPath(); x.roundRect(W / 2 - 37 + k * 16, below + 150 - h / 2, 10, h, 5); x.fill(); });
    text("Tap once to talk", W / 2, below + 268, 24, 700, sans, "#fff", "center");
  } else if (i === 2) {
    let px = 64;
    for (const t of ["Name", "Age", "Photo"]) {
      x.font = `700 22px ${sans}`;
      const w = x.measureText(t).width + 44;
      x.strokeStyle = "rgba(255,255,255,.4)"; x.lineWidth = 2; x.setLineDash([7, 7]); x.beginPath(); x.roundRect(px, below + 96, w, 56, 28); x.stroke(); x.setLineDash([]);
      text(t, px + w / 2, below + 132, 22, 700, sans, "rgba(255,255,255,.82)", "center");
      px += w + 14;
    }
    text("Revealed only when you choose", W / 2, below + 208, 22, 500, sans, "rgba(255,255,255,.7)", "center");
  } else if (i === 3) {
    const cy = below + 190;
    x.lineWidth = 18; x.lineCap = "round";
    x.strokeStyle = "rgba(255,255,255,.12)"; x.beginPath(); x.arc(W / 2, cy, 118, 0, 7); x.stroke();
    x.strokeStyle = blend(W / 2 - 118, cy, W / 2 + 118, cy); x.beginPath(); x.arc(W / 2, cy, 118, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.86); x.stroke();
    text("8.6", W / 2, cy + 30, 88, 400, display, "#fff", "center");
    text("out of 10", W / 2, cy + 176, 22, 500, sans, "rgba(255,255,255,.7)", "center");
  } else {
    bars(W / 2, below + 150, [70, 130, 96, 170, 116, 186, 88, 140, 64], 16, 14);
    text("00:42", W / 2, below + 330, 88, 400, display, "#fff", "center");
    text("Free minutes, every day", W / 2, below + 380, 22, 500, sans, "rgba(255,255,255,.7)", "center");
  }
  return c;
}
