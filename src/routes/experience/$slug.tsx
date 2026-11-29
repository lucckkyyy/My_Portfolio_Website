import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DetailShell, NotFoundBlock } from "@/components/portfolio/DetailShell";
import { Rich } from "@/components/portfolio/Reveal";
import { experience, findJob } from "@/data/portfolio";

export const Route = createFileRoute("/experience/$slug")({
  loader: ({ params }) => {
    const job = findJob(params.slug);
    if (!job) throw notFound();
    return { job };
  },
  head: ({ loaderData }) => {
    const j = loaderData?.job;
    const title = j ? `${j.title} | Aryan Rajguru` : "Experience | Aryan Rajguru";
    const desc = j ? `${j.title}${j.org ? ` at ${j.org}` : ""}, ${j.date}.` : "Experience of Aryan Rajguru.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(j ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: JobPage,
  notFoundComponent: () => <NotFoundBlock what="Experience" />,
  errorComponent: () => <NotFoundBlock what="Experience" />,
});

function JobPage() {
  const { job } = Route.useLoaderData();
  const i = experience.findIndex((x) => x.slug === job.slug);
  const next = experience[(i + 1) % experience.length]!;
  return (
    <DetailShell>
      <span className="text-sm text-cream">{job.date}</span>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{job.title}</h1>
      {job.org && (
        <a href={job.orgUrl} target="_blank" rel="noreferrer" className="link-underline mt-3 inline-block text-lg text-primary">@ {job.org}</a>
      )}
      <section className="mt-12 rounded-xl border border-border bg-card p-8">
        <h2 className="font-display text-2xl font-semibold">Impact</h2>
        <ul className="mt-5 space-y-4 text-muted-foreground">
          {job.points.map((t) => (
            <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span className="text-primary">▹</span>
              <span><Rich text={t} /></span>
            </li>
          ))}
        </ul>
      </section>
      <Link to="/experience/$slug" params={{ slug: next.slug }} className="group mt-16 block rounded-xl border border-border p-6 transition-colors hover:border-primary">
        <span className="text-sm text-muted-foreground">Next role</span>
        <span className="link-underline mt-1 block font-display text-xl font-semibold text-primary">{next.title} →</span>
      </Link>
    </DetailShell>
  );
}
