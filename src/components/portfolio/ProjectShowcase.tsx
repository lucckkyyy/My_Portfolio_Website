import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Laptop } from "@/components/portfolio/Laptop";
import { SectionTitle } from "@/components/portfolio/Reveal";
import { projects } from "@/data/portfolio";

/** Scrolling down slides from one laptop to the next, one project at a time. */
export function ProjectShowcase() {
  const wrap = useRef<HTMLElement>(null);
  const [pos, setPos] = useState(0); // 0 .. projects.length - 1
  const [vw, setVw] = useState(1200);
  const [vh, setVh] = useState(800);
  const items = projects.filter((p) => p.image);
  const n = items.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      setPos(p * (n - 1));
      setVw(document.documentElement.clientWidth);
      setVh(window.innerHeight);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [n]);

  const w = Math.max(240, Math.min(vw * 0.84, 780, (vh - 360) * 1.45));
  const gap = Math.max(40, vw * 0.06);
  const active = Math.round(pos);
  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * i) / Math.max(1, n - 1), behavior: "smooth" });
  };

  return (
    <section ref={wrap} id="projects" style={{ height: `${n * 90 + 40}vh` }} className="relative left-1/2 w-screen -translate-x-1/2">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionTitle index="02" title="Featured projects" />
        </div>
        <div className="relative" style={{ height: w * 0.66 + 56 }}>
          <div
            className="absolute left-0 top-0 flex will-change-transform"
            style={{ gap, transform: `translate3d(${vw / 2 - w / 2 - pos * (w + gap)}px,0,0)` }}
          >
            {items.map((p, i) => {
              const d = Math.max(-1, Math.min(1, i - pos));
              const a = Math.abs(d);
              return (
                <div
                  key={p.slug}
                  style={{
                    width: w,
                    opacity: 1 - a * 0.6,
                    transform: `scale(${1 - a * 0.16}) rotateY(${-d * 16}deg)`,
                    transformOrigin: "center",
                    perspective: 1400,
                  }}
                  className="shrink-0"
                >
                  <Laptop image={p.image!} tilt={false} />
                </div>
              );
            })}
          </div>
        </div>
        <div className="mx-auto mt-4 w-full max-w-3xl px-6 text-center">
          <div className="relative" style={{ minHeight: vw < 640 ? 190 : 130 }}>
            {items.map((p, i) => (
              <div
                key={p.slug}
                className="absolute inset-x-0 top-0 transition-all duration-500"
                style={{ opacity: i === active ? 1 : 0, transform: `translateY(${i === active ? 0 : 12}px)`, pointerEvents: i === active ? "auto" : "none" }}
                aria-hidden={i !== active}
              >
                <span className="text-xs uppercase tracking-widest text-primary">{p.category}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{p.title}</h3>
                <p className="mt-2 text-cream">{p.hook}</p>
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="link-underline mt-3 inline-block text-sm font-medium text-primary" tabIndex={i === active ? 0 : -1}>
                  Read case study →
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-2">
            {items.map((p, i) => (
              <button key={p.slug} onClick={() => go(i)} aria-label={`Show ${p.title}`} className={`h-1.5 rounded-full transition-all ${i === active ? "w-7 bg-primary" : "w-1.5 bg-border"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
