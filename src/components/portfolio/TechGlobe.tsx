import { useEffect, useRef } from "react";

const TOOLS = [
  "Imprivata", "Microsoft Intune", "Active Directory", "Entra ID", "Epic EHR", "Microsoft 365",
  "Power BI", "VMware", "BitLocker", "Cisco Finesse", "RBAC", "SSO", "HIPAA", "NIST 800-88",
  "Windows", "Zoom", "Google Classroom", "Endpoint Patching",
];

/** A slowly turning globe of the tools I use at work. Drag it to spin it yourself. */
export function TechGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Spread the labels evenly over a sphere (Fibonacci spiral).
    const n = TOOLS.length;
    const pts = TOOLS.map((label, i) => {
      const y = 1 - (2 * (i + 0.5)) / n;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      return { label, x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });

    let size = 380, dpr = 1;
    let rotY = Math.random() * 6, rotX = 0.28;
    let vy = 0.004, vx = 0;
    let dragging = false, lx = 0, ly = 0, hover = false;
    let raf = 0, last = performance.now(), visible = true;

    const resize = () => {
      size = canvas.clientWidth || 380;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const c = size / 2, R = size * 0.37;
      const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
      const project = (x: number, y: number, z: number) => {
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const k = 1 / (1.9 - z2 * 0.55); // gentle perspective
        return { px: c + x1 * R * k * 1.9, py: c + y2 * R * k * 1.9, z: z2, k };
      };

      // soft glow + globe outline
      const g = ctx.createRadialGradient(c, c, R * 0.2, c, c, R * 1.35);
      g.addColorStop(0, "rgba(120,110,255,0.10)");
      g.addColorStop(0.7, "rgba(212,180,131,0.05)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);

      // wireframe: latitudes and longitudes
      ctx.lineWidth = 0.7;
      for (let lat = -60; lat <= 60; lat += 30) {
        const yy = Math.sin((lat * Math.PI) / 180), rr = Math.cos((lat * Math.PI) / 180);
        ctx.beginPath();
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          const p = project(Math.cos(t) * rr, yy, Math.sin(t) * rr);
          a ? ctx.lineTo(p.px, p.py) : ctx.moveTo(p.px, p.py);
        }
        ctx.strokeStyle = "rgba(212,180,131,0.13)";
        ctx.stroke();
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const t0 = (lon * Math.PI) / 180;
        ctx.beginPath();
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          const p = project(Math.cos(t) * Math.cos(t0), Math.sin(t), Math.cos(t) * Math.sin(t0));
          a ? ctx.lineTo(p.px, p.py) : ctx.moveTo(p.px, p.py);
        }
        ctx.strokeStyle = "rgba(160,170,255,0.10)";
        ctx.stroke();
      }

      // labels, back to front
      const items = pts.map((q) => ({ q, p: project(q.x, q.y, q.z) })).sort((a, b) => a.p.z - b.p.z);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const { q, p } of items) {
        const depth = (p.z + 1) / 2; // 0 back .. 1 front
        const fs = 10.5 + depth * 5;
        ctx.font = `600 ${fs.toFixed(1)}px Inter, ui-sans-serif, system-ui, sans-serif`;
        const w = ctx.measureText(q.label).width + 18, h = fs + 10;
        ctx.globalAlpha = 0.18 + depth * 0.82;
        ctx.fillStyle = `rgba(20,20,30,${0.55 + depth * 0.3})`;
        ctx.strokeStyle = depth > 0.55 ? "rgba(212,180,131,0.7)" : "rgba(150,160,230,0.45)";
        ctx.lineWidth = 1;
        const x = p.px - w / 2, y = p.py - h / 2, r = h / 2;
        ctx.beginPath();
        ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = depth > 0.55 ? "#f2e6cf" : "#aeb6e8";
        ctx.fillText(q.label, p.px, p.py + 0.5);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        if (!dragging) {
          vy += ((hover ? 0.0012 : 0.004) - vy) * Math.min(1, dt * 2.5); // ease back to the slow spin
          vx *= 0.94;
          rotY += vy * dt * 60;
          rotX = Math.max(-0.9, Math.min(0.9, rotX + vx * dt * 60));
        }
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      rotY += dx * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX - dy * 0.006));
      vy = dx * 0.0016; vx = -dy * 0.0008;
      if (reduced) draw();
    };
    const up = () => { dragging = false; };
    const enter = () => { hover = true; };
    const leave = () => { hover = false; };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("pointerenter", enter);
    canvas.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    resize();
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("pointerenter", enter);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={ref}
        role="img"
        aria-label={`A rotating globe of tools I use at work: ${TOOLS.join(", ")}`}
        className="aspect-square w-full max-w-[380px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      />
      <p className="mt-1 text-center text-xs uppercase tracking-widest text-muted-foreground">Tools I work with · drag to spin</p>
    </div>
  );
}
