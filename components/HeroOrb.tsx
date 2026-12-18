"use client";
// The hero's "voice orb": a 3D sphere of points that ripples like a voice, a glassy core,
// two wave rings and slow particles. It leans towards the pointer and turns as the page scrolls.
// three.js loads only after the page is up, so it never slows the first paint.
import { useEffect, useRef } from "react";

export default function HeroOrb() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current, holder = wrap.current;
    if (!el || !holder) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop = () => {};
    let gone = false;

    import("three").then((THREE) => {
      if (gone) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL: the soft CSS glow behind stays
      }
      holder.classList.add("has-gl");
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
      camera.position.set(0, 0, 6.2);
      const orb = new THREE.Group();
      scene.add(orb);

      // Points on a sphere, pushed in and out by layered waves.
      const geo = new THREE.IcosahedronGeometry(1.25, 28);
      const uniforms = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uAmp: { value: 0.1 } };
      const points = new THREE.Points(geo, new THREE.ShaderMaterial({
        uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `
          uniform float uTime; uniform float uPx; uniform float uAmp; varying float vD;
          void main() {
            vec3 n = normalize(position);
            float w = sin(n.y * 6.0 + uTime * 1.6) * sin(n.x * 4.0 + uTime * 0.9) + 0.5 * sin(n.z * 9.0 - uTime * 2.1);
            vec3 p = position * (1.0 + uAmp * w);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vD = smoothstep(-7.4, -4.9, mv.z);
            gl_PointSize = uPx * (1.4 + 2.2 * vD) * (6.2 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying float vD;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.1, d) * (0.16 + 0.84 * vD);
            gl_FragColor = vec4(1.0, 0.92, 0.94, a);
          }`,
      }));
      orb.add(points);

      // A glassy core that glows at its edge.
      const core = new THREE.Mesh(new THREE.SphereGeometry(1.08, 48, 48), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `varying vec3 vN; varying vec3 vV;
          void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `varying vec3 vN; varying vec3 vV;
          void main() { float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.4); gl_FragColor = vec4(1.0, 0.86, 0.9, f * 0.55 + 0.05); }`,
      }));
      orb.add(core);

      // Two rings that wobble like speech.
      const N = 180;
      const rings = [0, 1].map((i) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(new Float32Array((N + 1) * 3), 3));
        const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: i ? 0.38 : 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
        line.rotation.x = i ? 1.05 : Math.PI / 2;
        line.rotation.y = i ? 0.5 : 0;
        orb.add(line);
        return line;
      });

      // Slow particles drifting around the orb.
      const P = 90, pp = new Float32Array(P * 3), seeds: number[][] = [];
      let s = 7;
      const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
      for (let i = 0; i < P; i++) seeds.push([rnd() * 6.283, 1.7 + rnd() * 1.3, (rnd() - 0.5) * 2.6, 0.04 + rnd() * 0.1]);
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
      const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.035, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
      scene.add(dust);

      let mx = 0, my = 0, tx = 0, ty = 0, sc = 0, tsc = 0;
      const draw = (t: number) => {
        mx += (tx - mx) * 0.06; my += (ty - my) * 0.06; sc += (tsc - sc) * 0.1;
        uniforms.uTime.value = t;
        uniforms.uAmp.value = 0.09 + 0.05 * Math.sin(t * 0.9);
        orb.rotation.y = t * 0.16 + mx * 0.7 + sc * 1.4;
        orb.rotation.x = 0.3 + my * 0.35 + sc * 0.5;
        orb.position.x = mx * 0.18; orb.position.y = -my * 0.12;
        orb.scale.setScalar(1 + 0.02 * Math.sin(t * 1.3));
        rings.forEach((line, r) => {
          const a = line.geometry.attributes.position as import("three").BufferAttribute;
          for (let j = 0; j <= N; j++) {
            const ph = (2 * Math.PI * j) / N;
            const k = 1.62 + r * 0.2 + 0.11 * Math.sin(ph * 6 + t * (2.2 + r)) * Math.sin(t * 1.3 + ph * 2 + r);
            a.setXYZ(j, k * Math.cos(ph), k * Math.sin(ph), 0);
          }
          a.needsUpdate = true;
        });
        for (let i = 0; i < P; i++) {
          const q = seeds[i], a = q[0] + t * q[3];
          pp[i * 3] = q[1] * Math.cos(a); pp[i * 3 + 1] = q[2] + 0.15 * Math.sin(t * 0.5 + i); pp[i * 3 + 2] = q[1] * Math.sin(a);
        }
        pg.attributes.position.needsUpdate = true;
        dust.rotation.y = mx * 0.2;
        renderer.render(scene, camera);
      };

      let running = false, visible = true, raf = 0, start = 0;
      const resize = () => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height;
        camera.position.z = r.width < 520 ? 7.4 : 6.2;
        camera.updateProjectionMatrix();
        if (!running) draw(3.2);
      };
      const frame = (now: number) => {
        raf = 0;
        if (!running) return;
        if (!start) start = now;
        draw((now - start) / 1000 + 3.2);
        raf = requestAnimationFrame(frame);
      };
      const play = () => { if (!running && visible && !document.hidden && !reduce) { running = true; raf = requestAnimationFrame(frame); } };
      const pause = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; };

      const ro = new ResizeObserver(resize); ro.observe(el); resize();
      const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) play(); else pause(); });
      io.observe(el);
      const onVis = () => (document.hidden ? pause() : play());
      const onPointer = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2; };
      let sraf = 0;
      const onScroll = () => {
        if (sraf) return;
        sraf = requestAnimationFrame(() => {
          sraf = 0;
          const y = window.scrollY || 0;
          tsc = Math.min(1, y / 700);
          holder.style.transform = `translate3d(0,${(y * 0.25).toFixed(1)}px,0)`;
          holder.style.opacity = String(Math.max(0, 1 - y / 900));
        });
      };
      if (!reduce) {
        document.addEventListener("visibilitychange", onVis);
        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        play();
      }
      stop = () => {
        pause(); ro.disconnect(); io.disconnect(); cancelAnimationFrame(sraf);
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        geo.dispose(); pg.dispose(); rings.forEach((l) => l.geometry.dispose()); renderer.dispose();
      };
    });

    return () => { gone = true; stop(); };
  }, []);

  return (
    <div className="orbwrap" ref={wrap} aria-hidden="true">
      <div className="orb-fallback" />
      <canvas ref={canvas} />
    </div>
  );
}
