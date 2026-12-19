import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Laptop } from "@/components/portfolio/Laptop";
import { Rich, SectionTitle } from "@/components/portfolio/Reveal";
import { projects } from "@/data/portfolio";

/** Scrolling slides from one laptop to the next. The details of the project on screen sit beside its laptop. */
export function ProjectShowcase() {
  const wrap = useRef<HTMLElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const [zw, setZw] = useState(640);
  const [pos, setPos] = useState(0); // 0 .. items.length - 1 (smoothed)
  const target = useRef(0);
  const items = projects.filter((p) => p.image);
  const n = items.length;

  useEffect(() => {
    let raf = 0;
    let loop = 0;
    // The laptops follow the scroll with a little inertia, so the motion stays smooth.
    const follow = () => {
      loop = 0;
      setPos((cur) => {
        const diff = target.current - cur;
        if (Math.abs(diff) < 0.0008) return target.current;
        loop = requestAnimationFrame(follow);
        return cur + diff * 0.14;
      });
    };
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      // Each project rests for a while (crisp), then slides to the next one over the middle of the gap.
      const raw = p * (n - 1);
      const base = Math.min(n - 2, Math.floor(raw));
      const t = Math.min(1, Math.max(0, (raw - base - 0.22) / 0.56));
      target.current = n > 1 ? base + t * t * t * (t * (t * 6 - 15) + 10) : 0;
      if (!loop) loop = requestAnimationFrame(follow);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); if (loop) cancelAnimationFrame(loop); };
  }, [n]);

  useEffect(() => {
    const el = zone.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setZw(el.clientWidth));
    setZw(el.clientWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const lw = Math.round(zw * 0.8); // laptop width
  const gap = Math.round(zw * 0.1);
  const active = Math.round(pos);
  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * i) / Math.max(1, n - 1), behavior: "smooth" });
  };

  return (
    <section ref={wrap} id="projects" style={{ height: `${n * 100 + 60}vh` }} className="relative">
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionTitle index="02" title="Featured projects" />
          <div className="grid items-center gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
            {/* Laptops ride along a track from right to left as you scroll */}
            <div ref={zone} className="arc-zone relative w-full overflow-hidden" style={{ height: Math.round(lw * 0.8) }}>
              {items.map((p, i) => {
                const d = i - pos;
                const a = Math.abs(d);
                if (a > 1.6) return null;
                const still = a < 0.004;
                // Laptops ride a semicircle: they rise from the lower right, pass over the top, and sweep down to the left.
                const th = Math.max(-1.4, Math.min(1.4, d)) * 0.78; // radians
                const R = lw * 1.25;
                const x = Math.round(R * Math.sin(th));
                const y = Math.round(R * (1 - Math.cos(th)));
                return (
                  <div
                    key={p.slug}
                    className="absolute top-1/2"
                    style={{
                      width: lw,
                      left: Math.round(zw / 2 - lw / 2),
                      marginTop: -Math.round(lw * 0.36),
                      opacity: still ? 1 : Math.max(0, 1 - Math.min(1, a) * 1.3),
                      transform: still ? "none" : `translate3d(${x}px,${y}px,0) rotate(${(th * 0.35).toFixed(3)}rad) scale(${(1 - Math.min(1, a) * 0.1).toFixed(3)})`,
                    }}
                  >
                    <Laptop image={p.image!} tilt={false} priority={i === 0} />
                  </div>
                );
              })}
            </div>

            {/* Details for the project on screen */}
            <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
              {items.map((p, i) => {
                const on = i === active;
                const d = i - pos; // > 0: coming up, < 0: leaving
                const a = Math.min(1, Math.abs(d));
                const vis = Math.max(0, 1 - a * 2);
                return (
                  <article
                    key={p.slug}
                    aria-hidden={!on}
                    style={{
                      opacity: vis,
                      filter: vis < 1 ? `brightness(${(0.35 + vis * 0.65).toFixed(2)})` : undefined,
                      transform: `scale(${d > 0 ? 1 + a * 0.09 : 1 - a * 0.06})`,
                      transformOrigin: "left center",
                      pointerEvents: on ? "auto" : "none",
                    }}
                  >
                    <span className="text-xs uppercase tracking-widest text-primary">{p.category}</span>
                    <h3 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">{p.title}</h3>
                    <p className="mt-2 text-cream">{p.hook}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground max-sm:hidden">
                      {p.points.map((t) => (
                        <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                          <span className="text-primary">▹</span>
                          <span><Rich text={t} /></span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-4 flex flex-wrap gap-2 max-sm:hidden">
                      {p.tags.slice(0, 6).map((t) => (
                        <li key={t} className="rounded-full border border-border bg-accent px-3 py-1 text-xs text-accent-foreground">{t}</li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link to="/projects/$slug" params={{ slug: p.slug }} tabIndex={on ? 0 : -1} className="btn-fill rounded-full px-5 py-2 text-sm font-medium">
                        Read case study →
                      </Link>
                      <a href={p.url} target="_blank" rel="noreferrer" tabIndex={on ? 0 : -1} className="link-underline text-sm font-medium text-primary">
                        View code ↗
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="font-display text-xs tabular-nums text-muted-foreground">0{active + 1} / 0{n}</span>
            {items.map((p, i) => (
              <button key={p.slug} onClick={() => go(i)} aria-label={`Show ${p.title}`} className={`h-1.5 rounded-full transition-all ${i === active ? "w-7 bg-primary" : "w-1.5 bg-border"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
