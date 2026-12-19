import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PortfolioMenu } from "@/components/portfolio/PortfolioMenu";

/** Goes back to the exact spot you came from. If this page was opened directly, goes to its home section instead. */
function usePrevious() {
  const router = useRouter();
  const onExperience = useRouterState({ select: (state) => state.location.pathname.startsWith("/experience") });
  return () => {
    if (router.history.canGoBack()) router.history.back();
    else router.navigate({ to: "/", hash: onExperience ? "experience" : "projects" });
  };
}

export function BackButton() {
  const goPrevious = usePrevious();
  return (
    <button type="button" onClick={goPrevious} className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
      ← Previous
    </button>
  );
}

export function DetailShell({ children }: { children: ReactNode }) {
  const onExperience = useRouterState({ select: (state) => state.location.pathname.startsWith("/experience") });
  const first = onExperience ? "experience" : "projects";
  const second = onExperience ? "projects" : "experience";
  const goPrevious = usePrevious();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="relative mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-lg font-bold text-primary">AR</Link>
          <div className="flex flex-wrap justify-end gap-1 text-sm">
            <button
              type="button"
              onClick={goPrevious}
              className="link-underline rounded-full px-3 py-1.5 text-muted-foreground hover:text-foreground"
            >
              ← Previous
            </button>
            <PortfolioMenu kind={first} replaceItems />
            <PortfolioMenu kind={second} replaceItems />
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-16">{children}</main>
    </div>
  );
}

export function NotFoundBlock({ what }: { what: string }) {
  return (
    <DetailShell>
      <h1 className="font-display text-3xl font-semibold">{what} not found</h1>
      <Link to="/" className="link-underline mt-6 inline-block text-primary">← Back home</Link>
    </DetailShell>
  );
}
