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

/** Two rows of tool logos drifting in opposite directions. Hover pauses them. */
export function ToolMarquee({ groups }: { groups: { title: string; items: string[] }[] }) {
  const all = groups.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  return (
    <div className="tool-marquee -mx-6 mb-10 space-y-4 sm:mx-0" aria-label="Tools and technologies I use">
      {rows.map((row, r) => (
        <div key={r} className="marquee-mask overflow-hidden">
          <div className={`marquee-track ${r === 1 ? "marquee-reverse" : ""}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
                {row.map((name) => (
                  <li key={name} className="tool-tile group flex w-[104px] flex-col items-center gap-2 rounded-xl border border-border bg-card px-2 pb-3 pt-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow">
                    <ToolIcon name={name} size={38} />
                    <span className="text-[11px] leading-tight text-muted-foreground transition-colors group-hover:text-foreground">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
