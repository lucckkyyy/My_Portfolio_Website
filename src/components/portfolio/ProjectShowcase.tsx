import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Laptop } from "@/components/portfolio/Laptop";
import { Rich, SectionTitle } from "@/components/portfolio/Reveal";
import { projects } from "@/data/portfolio";

/**
 * Scrolling slides from one laptop to the next. The details of the project on screen sit beside its laptop.
 * The motion is written straight to the page on every screen refresh (no React renders), with time-based easing,
 * so it stays smooth on 60, 144 or 240 Hz screens.
 */
export function ProjectShowcase() {
  const wrap = useRef<HTMLElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const laptopEls = useRef<(HTMLDivElement | null)[]>([]);
  const descEls = useRef<(HTMLElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const [zw, setZw] = useState(640);
  const [active, setActive] = useState(0);
  const items = projects.filter((p) => p.image);
  const n = items.length;
  const lw = Math.round(zw * 0.8); // laptop width
  const geo = useRef({ lw, zw });
  geo.current = { lw, zw };

  useEffect(() => {
    const el = zone.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setZw(el.clientWidth));
    setZw(el.clientWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0, last = 0, pos = 0, cont = 0, shownActive = 0, near = true;
    let rawTarget = 0;
    const targetOf = () => {
      const el = wrap.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      // Each project rests for a while (crisp), then slides to the next one over the middle of the gap.
      const raw = p * (n - 1);
      rawTarget = raw;
      const base = Math.min(n - 2, Math.floor(raw));
      const t = Math.min(1, Math.max(0, (raw - base - 0.12) / 0.76));
      return n > 1 ? base + t * t * t * (t * (t * 6 - 15) + 10) : 0;
    };
    const paint = (pos: number, cont: number) => {
      const { lw, zw } = geo.current;
      for (let i = 0; i < n; i++) {
        const d = i - pos, a = Math.abs(d), ac = Math.min(1, a);
        const le = laptopEls.current[i];
        if (le) {
          if (a > 1.4) { le.style.visibility = "hidden"; }
          else {
            // Laptops ride a semicircle: they rise from the lower right, pass over the top, and sweep down to the left.
            const th = Math.max(-1.4, Math.min(1.4, d)) * 0.78;
            const R = lw * 1.25;
            le.style.visibility = ac >= 0.77 ? "hidden" : "visible";
            le.style.opacity = a < 0.002 ? "1" : String(Math.max(0, 1 - ac * 1.3));
            // While resting, the laptop keeps drifting with every bit of scroll, so the page never feels frozen.
            const dy = Math.round((cont - i) * -34);
            le.style.transform = a < 0.002 ? (dy ? `translate3d(0,${dy}px,0)` : "none") : `translate3d(${(R * Math.sin(th)).toFixed(2)}px,${(R * (1 - Math.cos(th))).toFixed(2)}px,0) rotate(${(th * 0.35).toFixed(4)}rad) scale(${(1 - ac * 0.1).toFixed(4)})`;
          }
        }
        const de = descEls.current[i];
        if (de) {
          const vis = Math.max(0, 1 - ac * 2);
          de.style.opacity = vis.toFixed(3);
          de.style.visibility = vis <= 0 ? "hidden" : "visible";
          const dyd = Math.round((cont - i) * -22);
          de.style.transform = vis >= 1 ? (dyd ? `translate3d(0,${dyd}px,0)` : "none") : `translate3d(0,${dyd}px,0) scale(${(d > 0 ? 1 + ac * 0.09 : 1 - ac * 0.06).toFixed(4)})`;
        }
      }
      void zw;
      if (bar.current) bar.current.style.transform = `scaleX(${n > 1 ? Math.min(1, Math.max(0, cont / (n - 1))).toFixed(4) : 1})`;
      const act = Math.round(pos);
      if (act !== shownActive) { shownActive = act; setActive(act); }
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const target = targetOf();
      const diff = target - pos;
      // Time-based easing: the same feel at any refresh rate.
      pos = Math.abs(diff) < 0.0004 ? target : pos + diff * (1 - Math.exp(-dt / 95));
      const cd = rawTarget - cont;
      cont = Math.abs(cd) < 0.0004 ? rawTarget : cont + cd * (1 - Math.exp(-dt / 70));
      paint(pos, cont);
      if (near || Math.abs(diff) >= 0.0004 || Math.abs(cd) >= 0.0004) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const obs = new IntersectionObserver(([e]) => { near = e.isIntersecting; kick(); }, { rootMargin: "100% 0px 100% 0px" });
    if (wrap.current) obs.observe(wrap.current);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    kick();
    return () => { obs.disconnect(); window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
  }, [n, zw]);

  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * i) / Math.max(1, n - 1), behavior: "smooth" });
  };

  return (
    <section ref={wrap} id="projects" style={{ height: `${n * 85 + 40}vh` }} className="relative">
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionTitle index="02" title="Featured projects" />
          <div className="grid items-center gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
            {/* Laptops ride along a track from right to left as you scroll */}
            <div ref={zone} className="arc-zone relative w-full overflow-hidden" style={{ height: Math.round(lw * 0.8) }}>
              {items.map((p, i) => (
                <div
                  key={p.slug}
                  ref={(el) => { laptopEls.current[i] = el; }}
                  className="absolute top-1/2 will-change-transform"
                  style={{ width: lw, left: Math.round(zw / 2 - lw / 2), marginTop: -Math.round(lw * 0.36), visibility: i === 0 ? "visible" : "hidden", opacity: i === 0 ? 1 : 0 }}
                >
                  <Laptop image={p.image!} tilt={false} priority />
                </div>
              ))}
            </div>

            {/* Details for the project on screen */}
            <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
              {items.map((p, i) => {
                const on = i === active;
                return (
                  <article
                    key={p.slug}
                    ref={(el) => { descEls.current[i] = el; }}
                    aria-hidden={!on}
                    className="will-change-transform"
                    style={{ transformOrigin: "left center", pointerEvents: on ? "auto" : "none", opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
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
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mx-auto mt-5 h-px w-44 overflow-hidden rounded-full bg-border/60">
            <div ref={bar} className="h-full origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            {items.map((p, i) => (
              <button key={p.slug} onClick={() => go(i)} aria-label={`Show ${p.title}`} className={`h-1.5 rounded-full transition-all ${i === active ? "w-7 bg-primary" : "w-1.5 bg-border"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
