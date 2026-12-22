"use client";
// V2's opening: one tall section with a pinned, full-screen stage. A 3D phone rises into view,
// turns as you scroll, and shows a new screen for each of the four steps, while the words for that
// step fade in beside it. At the end the camera pushes into the screen and the page opens up.
// With "reduce motion" on, the phone is drawn once and the steps are a plain list.
import { useEffect, useRef } from "react";
import Magnetic from "@/components/fx/Magnetic";
import Split from "@/components/fx/Split";

type Step = { key: string; title: string; text: string };

// The five screens the phone shows, drawn on a canvas: a hello screen, then one per step.
// V4's phone stage shows the same screens.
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

export default function Stage({ steps, tagline, sub, ctaLabel, ctaHref }: { steps: readonly Step[]; tagline: string; sub: string; ctaLabel: string; ctaHref: string }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop = () => {}, gone = false;

    Promise.all([
      import("three"), import("three/examples/jsm/environments/RoomEnvironment.js"),
      import("gsap"), import("gsap/ScrollTrigger"), document.fonts.ready,
    ]).then(([THREE, env, g, st]) => {
      if (gone) return;
      const gsap = g.gsap, ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      let renderer: import("three").WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: "high-performance" }); }
      catch { el.classList.add("no-gl"); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const scene = new THREE.Scene();
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(new env.RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.55;
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.z = 11;

      // The phone: a rounded slab with a screen set into the front.
      const rr = (w: number, h: number, r: number) => {
        const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
        return s;
      };
      const phone = new THREE.Group();
      const bodyGeo = new THREE.ExtrudeGeometry(rr(2.2, 4.56, 0.4), { depth: 0.14, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 8, curveSegments: 24 });
      bodyGeo.translate(0, 0, -0.07);
      const body = new THREE.Mesh(bodyGeo, new THREE.MeshPhysicalMaterial({ color: 0x1b1b21, metalness: 0.92, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
      phone.add(body);
      const SW = 2.1, SH = 4.46;
      const scrGeo = new THREE.ShapeGeometry(rr(SW, SH, 0.34), 24);
      const pos = scrGeo.attributes.position, uv = scrGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / SW + 0.5, pos.getY(i) / SH + 0.5);
      const font = getComputedStyle(document.documentElement).getPropertyValue("--font-quicksand").trim() || "system-ui";
      const maps = [0, 1, 2, 3, 4].map((i) => {
        const t = new THREE.CanvasTexture(drawScreen(i, font));
        t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
        return t;
      });
      const scrMat = new THREE.MeshBasicMaterial({ map: maps[0], toneMapped: false });
      const screen = new THREE.Mesh(scrGeo, scrMat);
      screen.position.z = 0.122;
      phone.add(screen);
      scene.add(phone);
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 6); scene.add(key);
      const rim = new THREE.PointLight(0xe8607e, 60, 30); rim.position.set(-4, 1.5, -3); scene.add(rim);
      const rim2 = new THREE.PointLight(0xf7a3b5, 30, 30); rim2.position.set(4, -3, -2); scene.add(rim2);

      // Everything the scroll controls lives in this one object.
      const P = { x: 0, y: -3.25, s: 1.18, rx: -0.95, ry: -0.5, rz: 0.12, shot: 0, lean: 0 };
      const I = { y: 0, rx: 0 }; // the entrance, kept apart from what the scroll controls
      let mobile = false, shown = -1, mx = 0, my = 0;
      const render = () => {
        const k = mobile ? 0.6 : 1;
        phone.position.set(P.x, P.y + I.y + (mobile ? 0.95 * Math.min(1, P.shot) : 0), 0);
        phone.scale.setScalar(P.s * k);
        phone.rotation.set(P.rx + I.rx + my * 0.06, P.ry + P.lean + mx * 0.1, P.rz);
        const idx = Math.max(0, Math.min(4, Math.round(P.shot)));
        if (idx !== shown) { scrMat.map = maps[idx]; scrMat.needsUpdate = true; shown = idx; }
        renderer.render(scene, camera);
      };
      const resize = () => {
        const r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        mobile = r.width < 820;
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
        render();
      };
      const ro = new ResizeObserver(resize); ro.observe(cv); resize();

      if (reduce) {
        Object.assign(P, { y: 0, s: 0.9, rx: 0, ry: -0.35, rz: 0, shot: 2 });
        render();
        stop = () => { ro.disconnect(); renderer.dispose(); pm.dispose(); };
        return;
      }

      const ctx = gsap.context(() => {
        const chs = gsap.utils.toArray<HTMLElement>(".v2-ch");
        const side = () => (mobile ? 0 : Math.min(2.3, (camera.aspect * 5.9) / 4));
        gsap.from(".v2-hero .si", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.06, delay: 0.15 });
        gsap.from(".v2-hero .fade", { autoAlpha: 0, y: 24, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7 });
        gsap.from(I, { y: -3.4, rx: -0.5, duration: 1.8, ease: "power3.out", delay: 0.2, onUpdate: render });

        const tl = gsap.timeline({
          defaults: { ease: "none" }, onUpdate: render,
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
        });
        tl.to(".v2-hero", { autoAlpha: 0, y: -90, duration: 0.8 }, 0).to(".v2-hint", { autoAlpha: 0, duration: 0.3 }, 0)
          .to(P, { y: 0, s: 1, rx: 0, ry: Math.PI * 2, rz: 0, duration: 1.4, ease: "power1.inOut" }, 0);
        chs.forEach((ch, i) => {
          const at = 1.4 + i * 2, dir = i % 2 ? -1 : 1;
          tl.to(P, { x: () => dir * side(), ry: `+=${Math.PI * 2}`, lean: -dir * 0.42, duration: 1, ease: "power1.inOut" }, at)
            .to(P, { shot: i + 1, duration: 0.02 }, at + 0.5)
            .fromTo(ch, { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, at + 0.5)
            .fromTo(ch.querySelectorAll(".si"), { yPercent: 110 }, { yPercent: 0, duration: 0.5, stagger: 0.03, ease: "power2.out" }, at + 0.5)
            .to(ch, { autoAlpha: 0, y: -70, duration: 0.4, ease: "power2.in" }, at + 1.6);
        });
        const end = 1.4 + chs.length * 2;
        tl.to(P, { x: 0, lean: 0, duration: 0.5, ease: "power2.inOut" }, end)
          .to(P, { s: 6, duration: 0.7, ease: "power2.in" }, end + 0.4)
          .to(".v2-flash", { autoAlpha: 1, duration: 0.35 }, end + 0.8);
      }, el);

      // A slight lean towards the pointer, drawn only when it moves.
      let raf = 0;
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); });
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      stop = () => {
        ctx.revert(); ro.disconnect(); el.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf);
        maps.forEach((m) => m.dispose()); bodyGeo.dispose(); scrGeo.dispose(); pm.dispose(); renderer.dispose();
      };
    });
    return () => { gone = true; stop(); };
  }, []);

  return (
    <section className="v2-stage vars-dark" ref={root} aria-label="Renyou, and how it works">
      <div className="v2-sticky">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="v2-hero">
          <p className="v2-eyebrow fade">Voice-first dating for India</p>
          <h1 className="q"><Split text={tagline} /></h1>
          <p className="v2-sub fade">{sub}</p>
          <div className="fade"><Magnetic href={ctaHref} className="v2-btn">{ctaLabel}</Magnetic></div>
        </div>
        <ol className="v2-chs">
          {steps.map((s, i) => (
            <li key={s.key} className={`v2-ch ${i % 2 ? "r" : "l"}`}>
              <span className="v2-n q">0{i + 1}</span>
              <h2 className="q"><Split text={s.title} /></h2>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="v2-flash" aria-hidden="true" />
        <div className="v2-hint fade" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
