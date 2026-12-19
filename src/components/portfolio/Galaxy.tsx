import { useEffect, useRef, useState } from "react";

type Star = {
  a: number; // angle from the centre of the screen
  p: number; // flight progress 0..1 (0 = centre, 1 = past the edge)
  z: number; // depth: nearer stars fly faster and look bigger
  size: number;
  color: string;
  ci: number;
  twinkle: number; // 0 = steady
  phase: number;
  spark: boolean;
};

const STAR_COLORS = ["255,255,255", "255,255,255", "255,255,255", "186,208,255", "160,190,255", "255,226,186", "255,206,160"];
// Lives for the whole page load, like the intro itself.
let sessionIntroSeen = false;
const LEVELS = 16;
const FILLS = STAR_COLORS.map((c) => Array.from({ length: LEVELS }, (_, l) => `rgba(${c},${(l / (LEVELS - 1)).toFixed(3)})`));
const buckets: number[][] = Array.from({ length: STAR_COLORS.length * LEVELS }, () => []);
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;

/** Full-screen galaxy: Milky Way band, twinkling stars, stars that fly toward you on scroll, shooting stars. */
export function Galaxy() {
  const ref = useRef<HTMLCanvasElement>(null);
  // Hidden until the "Hello World" intro is finished (so stars never flash behind it), then fades in.
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onHome = window.location.pathname === "/" || window.location.pathname === "/index.html";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!onHome || reduced || sessionIntroSeen) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    const show = () => { sessionIntroSeen = true; setShown(true); };
    window.addEventListener("intro:fading", show, { once: true });
    const safety = setTimeout(show, 4500);
    return () => { window.removeEventListener("intro:fading", show); clearTimeout(safety); };
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, diag = 1;
    let stars: Star[] = [];
    let band: HTMLCanvasElement | null = null;
    let raf = 0;
    let scrollTarget = window.scrollY;
    let scrollSmooth = window.scrollY;
    let shoot: { x: number; y: number; vx: number; vy: number; life: number; max: number } | null = null;
    let mouse = { x: -9999, y: -9999, sx: 0, sy: 0, on: false };
    let nextShoot = performance.now() + rand(3000, 6000);

    const buildBand = () => {
      const c = document.createElement("canvas");
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      const b = c.getContext("2d")!;
      b.scale(dpr, dpr);
      b.globalCompositeOperation = "lighter";
      const ang = -Math.PI / 6 + rand(-0.08, 0.08); // diagonal, bottom-left to top-right
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const nx = -dy, ny = dx;
      const cx = W / 2 + rand(-W * 0.05, W * 0.05), cy = H / 2 + rand(-H * 0.05, H * 0.05);
      const width = Math.min(W, H) * 0.38;
      const clouds: [number, number, number][] = [[70, 100, 255], [135, 85, 235], [225, 95, 175], [90, 140, 255]];
      for (let i = 0; i < 90; i++) {
        const t = (Math.random() - 0.5) * diag * 1.25; // spread along the whole diagonal
        const off = gauss() * width * 0.8;
        const x = cx + dx * t + nx * off, y = cy + dy * t + ny * off;
        const r = rand(0.4, 0.9) * width * 1.1;
        const [R, G, B] = clouds[(Math.random() * clouds.length) | 0];
        const g = b.createRadialGradient(x, y, 0, x, y, r);
        const al = rand(0.016, 0.034);
        g.addColorStop(0, `rgba(${R},${G},${B},${al})`);
        g.addColorStop(1, `rgba(${R},${G},${B},0)`);
        b.fillStyle = g;
        b.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // soft warm-white core
      for (let i = 0; i < 10; i++) {
        const t = (Math.random() - 0.5) * diag * 0.7, off = gauss() * width * 0.3;
        const x = cx + dx * t + nx * off, y = cy + dy * t + ny * off, r = rand(0.3, 0.6) * width;
        const g = b.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, "rgba(255,236,215,0.022)");
        g.addColorStop(1, "rgba(255,236,215,0)");
        b.fillStyle = g;
        b.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // dense star dust inside the band
      const dust = Math.round((W * H) / 380);
      for (let i = 0; i < dust; i++) {
        const t = (Math.random() - 0.5) * diag * 1.3, off = gauss() * width * 0.7;
        const x = cx + dx * t + nx * off, y = cy + dy * t + ny * off;
        b.fillStyle = `rgba(${STAR_COLORS[(Math.random() * STAR_COLORS.length) | 0]},${rand(0.12, 0.5)})`;
        b.fillRect(x, y, 1, 1);
      }
      band = c;
    };

    const makeStars = () => {
      const n = Math.min(3200, Math.round((W * H) / 750));
      stars = Array.from({ length: n }, (_, i) => {
        const bright = i < 14;
        return {
          a: Math.random() * Math.PI * 2,
          p: Math.random(),
          z: rand(0.25, 1),
          size: bright ? rand(1.6, 2.4) : Math.random() < 0.08 ? rand(1.2, 1.8) : rand(0.5, 1.1),
          color: "",
          ci: (Math.random() * STAR_COLORS.length) | 0,
          twinkle: Math.random() < 0.3 ? rand(0.8, 2.4) : 0,
          phase: Math.random() * 6.28,
          spark: bright,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      diag = Math.hypot(W, H);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      buildBand();
      makeStars();
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (band) ctx.drawImage(band, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const t = now / 1000;
      const cx = W / 2, cy = H / 2, R = diag / 2;
      const fly = scrollSmooth * 0.00055; // how far stars have flown toward you
      const ox = (mouse.sx - cx) / cx, oy = (mouse.sy - cy) / cy; // -1..1, smoothed
      for (const s of stars) {
        const p = (((s.p + fly * s.z) % 1) + 1) % 1;
        const rho = Math.sqrt(p) * R * 1.05;
        const x = cx + Math.cos(s.a) * rho - ox * 16 * s.z, y = cy + Math.sin(s.a) * rho - oy * 16 * s.z;
        if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
        let al = Math.min(1, p * 14) * Math.min(1, (1 - p) * 6);
        if (s.twinkle) al *= 0.6 + 0.4 * Math.sin(t * s.twinkle * 2 + s.phase);
        const size = s.size * (0.65 + p * 0.9) * (0.6 + s.z * 0.5);
        const lvl = Math.round(Math.max(0, Math.min(1, al * (0.35 + s.z * 0.65))) * (LEVELS - 1));
        if (lvl <= 0 && !s.spark) continue;
        if (size < 1.15 && !s.spark) {
          // Small stars are drawn in batches: one colour change per group instead of one per star.
          buckets[s.ci * LEVELS + lvl].push(x, y, size);
          continue;
        }
        ctx.fillStyle = FILLS[s.ci][lvl];
        ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, 6.2832);
        ctx.fill();
        if (s.spark && al > 0.2) {
          const pulse = 0.55 + 0.45 * Math.sin(t * 1.6 + s.phase);
          const len = (6 + size * 5) * pulse;
          ctx.strokeStyle = `rgba(${STAR_COLORS[s.ci]},${(al * 0.55 * pulse).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
          ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
          ctx.stroke();
        }
      }
      for (let k = 0; k < buckets.length; k++) {
        const bk = buckets[k];
        if (!bk.length) continue;
        ctx.fillStyle = FILLS[(k / LEVELS) | 0][k % LEVELS];
        for (let j = 0; j < bk.length; j += 3) ctx.fillRect(bk[j], bk[j + 1], bk[j + 2], bk[j + 2]);
        bk.length = 0;
      }
      if (shoot) {
        const k = shoot.life / shoot.max;
        const hx = shoot.x, hy = shoot.y;
        const tail = 150 * Math.sin(Math.PI * Math.min(1, k * 1.15));
        const sp = Math.hypot(shoot.vx, shoot.vy);
        const tx = hx - (shoot.vx / sp) * tail, ty = hy - (shoot.vy / sp) * tail;
        const g = ctx.createLinearGradient(hx, hy, tx, ty);
        g.addColorStop(0, "rgba(255,255,255,0.95)");
        g.addColorStop(1, "rgba(160,190,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
      }
    };

    let last = performance.now();
    const loop = (now: number) => {
      // The background does not need more than ~70 frames a second; this leaves the CPU free for the page on top.
      if (now - last < 12) { raf = requestAnimationFrame(loop); return; }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      scrollSmooth += (scrollTarget - scrollSmooth) * Math.min(1, dt * 7);
      mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 4);
      mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 4);
      if (shoot) {
        shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt; shoot.life += dt;
        if (shoot.life >= shoot.max) shoot = null;
      } else if (now >= nextShoot) {
        const sp = rand(900, 1300);
        const ang = rand(Math.PI * 0.12, Math.PI * 0.3); // heading down and to the right
        const dir = Math.random() < 0.5 ? 1 : -1;
        shoot = {
          x: dir === 1 ? rand(0, W * 0.6) : rand(W * 0.4, W),
          y: rand(0, H * 0.4),
          vx: Math.cos(ang) * sp * dir,
          vy: Math.sin(ang) * sp,
          life: 0,
          max: rand(0.7, 1.1),
        };
        nextShoot = now + rand(6000, 13000);
      }
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const onMouse = (e: PointerEvent) => {
      if (!mouse.on) { mouse.sx = e.clientX; mouse.sy = e.clientY; }
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
    };
    const onLeave = () => { mouse.on = false; };
    const onScroll = () => { scrollTarget = window.scrollY; };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) {
      window.addEventListener("scroll", onScroll, { passive: true });
      if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("pointermove", onMouse, { passive: true });
        document.addEventListener("pointerleave", onLeave);
      }
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMouse);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none fixed inset-0 -z-10 transition-opacity duration-1000 ${shown ? "opacity-100" : "opacity-0"}`} />;
}
