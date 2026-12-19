import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Laptop } from "@/components/portfolio/Laptop";
import { Rich, SectionTitle } from "@/components/portfolio/Reveal";
import { projects } from "@/data/portfolio";

/** Scrolling slides from one laptop to the next. The details of the project on screen sit beside its laptop. */
export function ProjectShowcase() {
  const wrap = useRef<HTMLElement>(null);
  const [pos, setPos] = useState(0); // 0 .. items.length - 1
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
      // Each project rests for a while (crisp), then slides to the next one over the middle of the gap.
      const raw = p * (n - 1);
      const base = Math.min(n - 2, Math.floor(raw));
      const t = Math.min(1, Math.max(0, (raw - base - 0.3) / 0.4));
      setPos(n > 1 ? base + t * t * (3 - 2 * t) : 0);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [n]);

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
          <div className="grid items-center gap-4 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
            {/* Laptops: each one slides in from the right as you scroll */}
            <div className="relative mx-auto w-full max-w-[640px]" style={{ aspectRatio: "16 / 11.4" }}>
              {items.map((p, i) => {
                const d = i - pos;
                const a = Math.min(1, Math.abs(d));
                const still = Math.abs(d) < 0.004;
                return (
                  <div
                    key={p.slug}
                    className="absolute inset-0 flex items-center"
                    style={{
                      opacity: Math.max(0, 1 - a * 1.8),
                      visibility: a >= 0.56 ? "hidden" : "visible",
                      transform: still ? "none" : `translateX(${(d * 38).toFixed(2)}%) rotateY(${(-d * 30).toFixed(2)}deg) scale(${(1 - a * 0.1).toFixed(3)})`,
                    }}
                  >
                    <div className="w-full">
                      <Laptop image={p.image!} tilt={false} priority={i === 0} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Details for the project on screen */}
            <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
              {items.map((p, i) => {
                const on = i === active;
                return (
                  <article
                    key={p.slug}
                    aria-hidden={!on}
                    className="transition-all duration-500"
                    style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 18}px)`, pointerEvents: on ? "auto" : "none" }}
                  >
                    <span className="text-xs uppercase tracking-widest text-primary">{p.category}</span>
                    <h3 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">{p.title}</h3>
                    <p className="mt-2 text-cream">{p.hook}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground max-sm:hidden">
                      {p.points.map((t, k) => (
                        <li
                          key={t}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 transition-all duration-500"
                          style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 10}px)`, transitionDelay: on ? `${120 + k * 90}ms` : "0ms" }}
                        >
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
