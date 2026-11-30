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
