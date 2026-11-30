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
    </figure>
  );
}

export function Story({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-xl border border-border bg-card p-8">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-5 leading-relaxed text-muted-foreground">{text}</p>
    </section>
  );
}
