import { useEffect, useRef } from "react";
import { toolIcons } from "@/data/toolIcons";

export function ToolIcon({ name, size = 20 }: { name: string; size?: number }) {
  const ic = toolIcons[name];
  if (!ic) return null;
  return (
    <svg
      viewBox={ic.vb}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
      dangerouslySetInnerHTML={{ __html: ic.body }}
    />
  );
}

/** One row that scrolls from right to left without stopping, like a news ticker. */
function TickerRow({ names, speed }: { names: string[]; speed: number }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0, last = 0, x = 0, visible = true;
    const copy = () => el.scrollWidth / 4; // width of one copy of the row
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 0; // ms, capped so a background tab does not jump
      last = now;
      const w = copy();
      if (w > 0) {
        x = (x + (speed * dt) / 1000) % w;
        el.style.transform = `translate3d(${-x.toFixed(2)}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      last = 0;
      if (visible) raf = requestAnimationFrame(tick);
    });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [speed]);
  return (
    <div className="marquee-mask overflow-hidden">
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1, 2, 3].map((c) => (
          <ul key={c} className="flex shrink-0 gap-4 pr-4" aria-hidden={c > 0}>
            {names.map((name) => (
              <li key={name} className="tool-tile group flex w-[104px] flex-col items-center gap-2 rounded-xl border border-border bg-card px-2 pb-3 pt-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow">
                <ToolIcon name={name} size={38} />
                <span className="text-[11px] leading-tight text-muted-foreground transition-colors group-hover:text-foreground">{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two rows of tool logos, both moving right to left. */
export function ToolMarquee({ groups }: { groups: { title: string; items: string[] }[] }) {
  const all = groups.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  return (
    <div className="tool-marquee -mx-6 mb-10 space-y-4 sm:mx-0" aria-label="Tools and technologies I use">
      <TickerRow names={all.slice(0, half)} speed={85} />
      <TickerRow names={all.slice(half)} speed={65} />
    </div>
  );
}
