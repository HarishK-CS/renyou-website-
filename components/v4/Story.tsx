"use client";
// "Everything a dating app got wrong. Fixed." One tall section with a pinned, full-screen stage,
// the same idea as V2's opening. The stage starts on top of the hero, see-through, with a 3D phone
// peeking up from the bottom of the screen. With the first scroll the hero leaves and the phone rises, turns,
// and shows a new screen for each of the four steps, while the words for that step fade in beside
// it. At the end the camera pushes into the screen and the page opens up.
// With "reduce motion" on, or without WebGL, the steps are a plain list.
import { useEffect, useRef } from "react";
import { drawScreen, steps } from "./screens";

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) el.classList.add("flat");
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-quicksand").trim() || "system-ui";
    let stop = () => {}, gone = false;

    Promise.all([
      import("three"), import("three/examples/jsm/environments/RoomEnvironment.js"),
      import("gsap"), import("gsap/ScrollTrigger"),
      document.fonts.load(`700 40px ${font}`).catch(() => {}),
    ]).then(([THREE, env, g, st]) => {
      if (gone) return;
      const gsap = g.gsap, ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      let renderer: import("three").WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: "high-performance" }); }
      catch { el.classList.add("flat", "no-gl"); return; }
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
      phone.add(new THREE.Mesh(bodyGeo, new THREE.MeshPhysicalMaterial({ color: 0x1b1b21, metalness: 0.92, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.25 })));
      const SW = 2.1, SH = 4.46;
      const scrGeo = new THREE.ShapeGeometry(rr(SW, SH, 0.34), 24);
      const pos = scrGeo.attributes.position, uv = scrGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / SW + 0.5, pos.getY(i) / SH + 0.5);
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
      const rim = new THREE.PointLight(0xff5e80, 60, 30); rim.position.set(-4, 1.5, -3); scene.add(rim);
      const rim2 = new THREE.PointLight(0x2dd4bf, 40, 30); rim2.position.set(4, -3, -2); scene.add(rim2);

      // narrow: an upright phone or tablet. stacked: any small screen, upright or on its side. There the
      // stage is its own section under the hero (v4.css), with the heading and phone already in place.
      const narrow = window.matchMedia("(max-width:820px) and (min-height:521px)");
      const stacked = window.matchMedia("(max-width:820px),(max-height:520px)");

      // Everything the scroll controls lives in this one object.
      // peek is 1 while the phone waits under the hero, and 0 once it has risen clear of it.
      const P = { x: 0, y: -3.25, s: 1.18, rx: -0.95, ry: -0.5, rz: 0.12, shot: 0, lean: 0, peek: 1 };
      const inner = document.querySelector<HTMLElement>(".v4 .xh-inner");
      let mobile = false, shown = -1, mx = 0, my = 0, drop = 0;
      const render = () => {
        const k = mobile ? Math.min(0.66, 1.22 * camera.aspect) : 1;
        // P.x is -1..1: how far to one side. The phone and the words swap sides at each step.
        const side = mobile ? 1.475 * camera.aspect : Math.min(2.3, (camera.aspect * 5.9) / 4);
        phone.position.set(P.x * side, P.y + P.peek * drop, 0);
        phone.scale.setScalar(P.s * k);
        phone.rotation.set(P.rx + my * 0.06, P.ry + P.lean + mx * 0.1, P.rz);
        const idx = Math.max(0, Math.min(4, Math.round(P.shot)));
        if (idx !== shown) { scrMat.map = maps[idx]; scrMat.needsUpdate = true; shown = idx; }
        renderer.render(scene, camera);
      };
      const resize = () => {
        const r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        mobile = narrow.matches;
        // How far to lower the waiting phone so its top edge sits just under the hero's buttons,
        // while always leaving a little of it showing. The screen is 5.9 units tall to the camera.
        const edge = inner ? Math.min(inner.offsetTop + inner.offsetHeight + 28, r.height - 72) : 0;
        drop = stacked.matches ? 0 : Math.min(0, (r.height / 2 - edge) * (5.9 / r.height) - (-3.25 + 2.4));
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
        render();
      };
      const ro = new ResizeObserver(resize); ro.observe(cv);
      const dispose = () => { ro.disconnect(); maps.forEach((m) => m.dispose()); bodyGeo.dispose(); scrGeo.dispose(); pm.dispose(); renderer.dispose(); };

      if (reduce) {
        Object.assign(P, { y: 0, s: 0.9, rx: 0, ry: -0.35, rz: 0, shot: 1, peek: 0 });
        resize();
        stop = dispose;
        return;
      }
      resize();

      // Where the phone sits on a narrow screen while the heading is up: just below it.
      const introY = () => {
        const h = el.querySelector<HTMLElement>(".story-intro h2");
        if (!h) return 0;
        return Math.max(0, 2.95 - ((h.offsetTop + h.offsetHeight + 26) / cv.clientHeight) * 5.9 - 2.36 * Math.min(0.66, 1.22 * camera.aspect));
      };
      const POSE = { ...P };
      let ctx: { revert(): void };
      const build = () => {
        Object.assign(P, POSE, stacked.matches ? { y: mobile ? introY() : -0.95, s: mobile ? 1 : 0.74, rx: 0, rz: 0, peek: 0 } : null);
        render();
        ctx = gsap.context(() => {
        const chs = gsap.utils.toArray<HTMLElement>(".story-ch");
        const tl = gsap.timeline({
          defaults: { ease: "none" }, onUpdate: render,
          scrollTrigger: { trigger: el, start: () => (stacked.matches ? "top 45%" : "top top"), end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
        });
        // In the first scroll the backdrop arrives over the hero, the heading shows, and the phone rises
        // and turns to face you. The steps start at START, one every STEP. The whole timeline is spread
        // over the section's height (v4.css), so shorter numbers here mean fewer scrolls.
        const START = 1.2, STEP = 1;
        tl.to(P, { peek: 0, duration: 0.6, ease: "power1.inOut" }, 0)
          .to(".story-bg", { autoAlpha: 1, duration: 0.4 }, 0.3)
          .fromTo(".story-intro", stacked.matches ? { autoAlpha: 1, y: 0 } : { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, 0.5)
          .to(".story-intro", { autoAlpha: 0, y: -90, duration: 0.25, ease: "power2.in" }, START)
          // On a wide screen the phone first stops smaller and lower, clear of the heading above it,
          // then takes its full size as the heading leaves. On a narrow one it waits just below the heading.
          .to(P, { y: () => (mobile ? introY() : -0.95), s: () => (mobile ? 1 : 0.74), rx: 0, ry: () => (stacked.matches ? 0 : Math.PI * 2), rz: 0, duration: 1, ease: "power1.inOut" }, 0.2)
          .to(P, { y: 0, s: 1, duration: 0.6, ease: "power1.inOut" }, START);
        chs.forEach((ch, i) => {
          const at = START + i * STEP, dir = i % 2 ? -1 : 1;
          tl.to(P, { x: dir, ry: `+=${Math.PI * 2}`, lean: -dir * 0.42, duration: 0.6, ease: "power1.inOut" }, at)
            .to(P, { shot: i + 1, duration: 0.02 }, at + 0.3)
            .fromTo(ch, { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, at + 0.3)
            .to(ch, { autoAlpha: 0, y: -70, duration: 0.2, ease: "power2.in" }, at + 0.8);
        });
        const end = START + chs.length * STEP;
        tl.to(P, { x: 0, lean: 0, duration: 0.4, ease: "power2.inOut" }, end)
          .to(P, { s: 6, duration: 0.5, ease: "power2.in" }, end + 0.3)
          .to(".story-flash", { autoAlpha: 1, duration: 0.3 }, end + 0.55);
        }, el);
      };
      build();
      // Turning the device, or resizing across the small-screen line, starts the timeline afresh.
      const rebuild = () => { ctx.revert(); resize(); build(); };
      narrow.addEventListener("change", rebuild); stacked.addEventListener("change", rebuild);

      // A slight lean towards the pointer, drawn only when it moves.
      let raf = 0;
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      stop = () => { ctx.revert(); narrow.removeEventListener("change", rebuild); stacked.removeEventListener("change", rebuild); window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); dispose(); };
    });
    return () => { gone = true; stop(); };
  }, []);

  return (
    <section className="story" ref={root} aria-label="How Renyou works">
      <span className="story-anchor" id="story" />
      <div className="story-pin">
        <div className="story-bg" aria-hidden="true" />
        <div className="story-intro">
          <h2>Everything a dating app<br />got wrong. <span className="t2">Fixed.</span></h2>
        </div>
        <canvas ref={canvas} aria-hidden="true" />
        <ol className="story-chs">
          {steps.map((s, i) => (
            <li key={s.title} className={`story-ch ${i % 2 ? "r" : "l"}`}>
              <b>0{i + 1}</b>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="story-flash" aria-hidden="true" />
      </div>
    </section>
  );
}
