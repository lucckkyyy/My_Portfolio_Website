import { useEffect, useRef } from "react";

/** Soft light that follows the cursor, a scroll-progress line, and a hover spotlight on cards. */
export function Interactive() {
  const glow = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, gx = mx, gy = my, seen = false;

    const updateBar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };

    const tick = () => {
      gx += (mx - gx) * 0.14;
      gy += (my - gy) * 0.14;
      if (glow.current) glow.current.style.transform = `translate3d(${gx - 300}px, ${gy - 300}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!seen && glow.current) { seen = true; glow.current.style.opacity = "1"; }
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('[class*="rounded-xl"][class*="border-border"]');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };

    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    if (fine && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div ref={bar} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left scale-x-0 bg-primary" />
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[5] h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-700"
        style={{ background: "radial-gradient(circle, oklch(0.78 0.09 75 / 9%) 0%, oklch(0.6 0.14 280 / 5%) 35%, transparent 65%)" }}
      />
    </>
  );
}
