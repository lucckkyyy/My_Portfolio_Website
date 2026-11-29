import { createFileRoute } from "@tanstack/react-router";
import { DetailShell } from "@/components/portfolio/DetailShell";

const PDF = "/docs/aryan-rajguru-resume.pdf";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume | Aryan Rajguru" },
      { name: "description", content: "Resume of Aryan Rajguru, Computer Science & Engineering student and IT Systems Analyst." },
      { property: "og:title", content: "Resume | Aryan Rajguru" },
      { property: "og:description", content: "Resume of Aryan Rajguru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <DetailShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-bold tracking-tight">Resume</h1>
        <a href={PDF} download className="btn-fill rounded-full px-6 py-2.5 text-sm font-medium">
          Download PDF
        </a>
      </div>
      <iframe src={PDF} title="Aryan Rajguru resume" className="mt-8 h-[80vh] w-full rounded-xl border border-border bg-card" />
    </DetailShell>
  );
}
