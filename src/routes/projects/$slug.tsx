import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DetailShell, NotFoundBlock } from "@/components/portfolio/DetailShell";
import { Story } from "@/components/portfolio/DetailImage";
import { useState } from "react";
import { Laptop } from "@/components/portfolio/Laptop";
import { DemoScreen, hasDemo } from "@/components/portfolio/demos";
import { Reveal, Rich, Tags } from "@/components/portfolio/Reveal";
import { findProject, projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.title} | Aryan Rajguru` : "Project | Aryan Rajguru";
    const desc = p?.hook ?? "A project by Aryan Rajguru.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: () => <NotFoundBlock what="Project" />,
  errorComponent: () => <NotFoundBlock what="Project" />,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const [run, setRun] = useState(0);
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length]!;
  return (
    <DetailShell>
      {/* First screen: title and image. The details fade in as you scroll down. */}
      <div>
        <span className="text-xs uppercase tracking-widest text-primary">{p.category}</span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-xl text-cream">{p.hook}</p>
        {p.image && (
          <div className="mx-auto mt-10 max-w-4xl">
            <Laptop image={p.image} priority screen={hasDemo(p.slug) ? <DemoScreen slug={p.slug} restartKey={run} /> : undefined} />
            {hasDemo(p.slug) && (
              <div className="mt-2 text-center">
                <button onClick={() => setRun((n) => n + 1)} className="link-underline text-sm font-medium text-primary">↻ Replay demo</button>
              </div>
            )}
          </div>
        )}
      </div>

      <Reveal className="mt-14">
        <Tags items={p.tags} />
        {p.story ? <div className="mt-8"><Story title="Project Overview" text={p.story} /></div> : (
          <section className="mt-8 rounded-xl border border-border bg-card p-8">
          <h2 className="font-display text-2xl font-semibold">What I built</h2>
          <ul className="mt-5 space-y-4 text-muted-foreground">
            {p.points.map((t) => (
              <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span className="text-primary">▹</span>
                <span><Rich text={t} /></span>
              </li>
            ))}
          </ul>
        </section>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={p.url} target="_blank" rel="noreferrer" className="btn-fill rounded-full px-6 py-2.5 text-sm font-medium">
            View code on GitHub ↗
          </a>
        </div>
      </Reveal>

      <Reveal className="mt-16">
        <Link to="/projects/$slug" params={{ slug: next.slug }} className="group block rounded-xl border border-border p-6 transition-colors hover:border-primary">
          <span className="text-sm text-muted-foreground">Next project</span>
          <span className="link-underline mt-1 block font-display text-xl font-semibold text-primary">{next.title} →</span>
        </Link>
      </Reveal>
    </DetailShell>
  );
}
