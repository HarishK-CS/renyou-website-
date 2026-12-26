// The four steps beside the phone, and the five screens the phone shows: a hello screen, then one
// for each step, drawn on a canvas.
import { config } from "@/content/site";

const { free, plus } = config.plans;

export const steps: { title: string; text: string }[] = [
  { title: "Talk instantly", text: "Tap once and you are on a real call in seconds. Someone is always ready, day or night." },
  { title: "Stay private", text: "Your photos and name stay private until you both connect. You are just a voice at first, and you reveal more one step at a time, only when you want to." },
  { title: "Trust you can see", text: "Every kind call lifts your trust score, and unlocks more. Being decent is the whole point here." },
  { title: "Free to talk", text: `${free.blindMinutes} minutes of voice-first calls every day, free. Renyou™ Plus gives you ${plus.blindMinutes} minutes a day and ${plus.matchMinutes} with each match, from ₹${plus.price} a ${plus.period}.` },
];

export function drawScreen(i: number, font: string) {
  const W = 512, H = 1060, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(W * 0.75, 0, 20, W * 0.75, 0, H * 0.95);
  g.addColorStop(0, "#F7A3B5"); g.addColorStop(0.4, "#E8607E"); g.addColorStop(0.9, "#C93A5E");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "#000"; x.beginPath(); x.roundRect(W / 2 - 74, 30, 148, 42, 21); x.fill();
  x.fillStyle = "#fff"; x.strokeStyle = "#fff"; x.textAlign = "center"; x.lineCap = "round";
  const title = (t: string, y: number, s = 44) => { x.font = `700 ${s}px ${font}`; x.fillText(t, W / 2, y); };
  const small = (t: string, y: number) => { x.globalAlpha = 0.9; x.font = `500 24px system-ui, sans-serif`; x.fillText(t, W / 2, y); x.globalAlpha = 1; };
  const bars = (cy: number, hs: number[], w = 16, gap = 16) => {
    const total = hs.length * w + (hs.length - 1) * gap; let px = W / 2 - total / 2;
    for (const h of hs) { x.beginPath(); x.roundRect(px, cy - h / 2, w, h, w / 2); x.fill(); px += w + gap; }
  };
  if (i === 0) {
    x.lineWidth = 14; x.beginPath(); x.arc(W / 2, 430, 92, -1.1, 4.4); x.stroke();
    bars(440, [34, 62, 86, 62, 34], 12, 12);
    title("renyou", 640, 76); small("Every great story begins with a hello.", 700);
  } else if (i === 1) {
    x.lineWidth = 3;
    [70, 130, 190].forEach((r, k) => { x.globalAlpha = 0.85 - k * 0.25; x.beginPath(); x.arc(W / 2, 430, r, 0, 7); x.stroke(); });
    x.globalAlpha = 1; x.beginPath(); x.arc(W / 2, 430, 26, 0, 7); x.fill();
    title("Finding someone", 720); title("to say hello to", 772); small("Renyou Hour is live", 830);
  } else if (i === 2) {
    small("Voice-first call", 300); bars(450, [90, 170, 120, 220, 150, 240, 110, 180, 80]);
    title("1:47", 660, 84); small("No names. No photos. Just talk.", 730);
  } else if (i === 3) {
    title("How did that feel?", 290);
    x.fillStyle = "rgba(255,255,255,0.96)"; x.beginPath(); x.roundRect(W / 2 - 150, 360, 300, 330, 40); x.fill();
    x.fillStyle = "#E8607E"; x.beginPath();
    const s = (cx: number, cy: number, r: number) => { x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); };
    s(W / 2 - 8, 480, 78); s(W / 2 + 74, 410, 26); x.fill();
    x.fillStyle = "#1A1A1F"; x.font = `700 36px ${font}`; x.fillText("Felt a spark", W / 2, 630);
    x.fillStyle = "#fff"; small("or “Not my vibe”. No rush.", 760);
  } else {
    x.beginPath(); x.arc(W / 2 - 52, 380, 78, 0, 7); x.fill(); x.beginPath(); x.arc(W / 2 + 52, 380, 78, 0, 7); x.fill();
    x.fillStyle = "#C93A5E"; x.font = `700 60px ${font}`; x.fillText("A", W / 2 - 60, 402); x.fillText("R", W / 2 + 60, 402);
    x.fillStyle = "#fff"; title("It's a match", 560, 56);
    x.fillStyle = "rgba(255,255,255,0.95)"; x.beginPath(); x.roundRect(56, 640, 330, 76, 30); x.fill();
    x.fillStyle = "rgba(26,0,12,0.38)"; x.beginPath(); x.roundRect(250, 740, 206, 76, 30); x.fill();
    x.textAlign = "left"; x.font = "500 24px system-ui, sans-serif";
    x.fillStyle = "#1A1A1F"; x.fillText("Same time tomorrow?", 84, 687);
    x.fillStyle = "#fff"; x.fillText("I'd like that.", 280, 787);
  }
  return c;
}
