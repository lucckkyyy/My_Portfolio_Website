import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thanks! | Aryan Rajguru" },
      { name: "description", content: "Thanks for reaching out to Aryan Rajguru." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Thanks! | Aryan Rajguru" },
      { property: "og:description", content: "Thanks for reaching out to Aryan Rajguru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <main className="grain flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-5xl font-semibold text-primary">Thanks!</h1>
        <p className="mt-4 text-muted-foreground">I got your message and will reply soon.</p>
        <Link
          to="/"
          className="btn-fill mt-8 inline-block rounded-full px-6 py-2.5 text-sm"
        >
          ← Back home
        </Link>
      </div>
    </main>
  );
}
