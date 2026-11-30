import type { DetailImg } from "@/data/portfolio";

export function DetailImage({ image }: { image: DetailImg }) {
  return (
    <figure className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        fetchPriority="high"
        className={`mx-auto max-h-[62svh] w-full ${image.fit === "contain" ? "bg-white object-contain" : "object-cover"}`}
      />
      {image.caption && <figcaption className="px-5 py-3 text-sm text-muted-foreground">{image.caption}</figcaption>}
    </figure>
  );
}

export function Story({ rows }: { rows: { label: string; text: string }[] }) {
  return (
    <section className="rounded-xl border border-border bg-card p-8">
      <h2 className="font-display text-2xl font-semibold">The story</h2>
      <dl className="mt-5 space-y-5">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-1 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-xs uppercase tracking-widest text-primary sm:pt-1">{r.label}</dt>
            <dd className="text-muted-foreground">{r.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
