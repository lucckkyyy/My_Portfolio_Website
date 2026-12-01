import { useEffect, useRef, type ReactNode } from "react";

// Sections already revealed during this page load. Coming back from a detail page shows them straight away.
const seenReveals = new Set<string>();

export function Reveal({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const instant = useRef(!!id && seenReveals.has(id)).current;
  useEffect(() => {
    const el = ref.current;
    if (!el || instant) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            if (id) seenReveals.add(id);
            obs.unobserve(e.target);
          }
        }
      },
      // Wait until the section is well inside the screen, so it appears as you scroll, not on load.
      { threshold: 0.1, rootMargin: "0px 0px -15% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [id, instant]);
  return (
    <section ref={ref} id={id} className={`reveal ${instant ? "is-visible reveal-instant" : ""} ${className}`}>
      {children}
    </section>
  );
}

export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-semibold text-primary">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function SectionTitle({ index, title }: { index?: string; title: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      {index && <span className="font-display text-sm text-primary">{index}</span>}
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-border bg-accent px-3 py-1 text-xs text-accent-foreground">
          {t}
        </li>
      ))}
    </ul>
  );
}
