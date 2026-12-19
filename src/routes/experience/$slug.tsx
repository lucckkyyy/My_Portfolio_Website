import { createFileRoute, notFound } from "@tanstack/react-router";
import { BackButton, DetailShell, NotFoundBlock } from "@/components/portfolio/DetailShell";
import { LocationPin } from "@/components/portfolio/LocationPin";
import { DetailImage, Story } from "@/components/portfolio/DetailImage";
import { Reveal, Rich } from "@/components/portfolio/Reveal";
import { findJob } from "@/data/portfolio";

export const Route = createFileRoute("/experience/$slug")({
  loader: ({ params }) => {
    const job = findJob(params.slug);
    if (!job) throw notFound();
    return { job };
  },
  head: ({ loaderData }) => {
    const j = loaderData?.job;
    const title = j ? `${j.title} | Aryan Rajguru` : "Experience | Aryan Rajguru";
    const desc = j ? `${j.title}${j.org ? (j.orgUrl ? ` at ${j.org}` : ` (${j.org})`) : ""}, ${j.date}.` : "Experience of Aryan Rajguru.";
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
  return (
    <DetailShell>
      {/* First screen: title and image. The details fade in as you scroll down. */}
      <div>
        <span className="text-sm text-cream">{job.date}</span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{job.title}</h1>
        {job.org && (
          job.orgUrl ? (
            <a href={job.orgUrl} target="_blank" rel="noreferrer" className="link-underline mt-3 inline-flex items-center gap-1.5 text-lg text-primary">
              <LocationPin /> {job.org}
            </a>
          ) : (
            <span className="mt-3 inline-flex items-center gap-1.5 text-lg text-primary">
              <LocationPin /> {job.org}
            </span>
          )
        )}
        {job.image && <DetailImage image={job.image} />}
      </div>
      <Reveal className="mt-12">
        {job.story ? <Story title="Role Overview" text={job.story} /> : (
          <section className="rounded-xl border border-border bg-card p-8">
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
        )}
        <div className="mt-10 flex flex-wrap gap-3"><BackButton /></div>
      </Reveal>
    </DetailShell>
  );
}
