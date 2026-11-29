import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PortfolioMenu } from "@/components/portfolio/PortfolioMenu";

export function DetailShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="relative mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-lg font-bold text-primary">AR</Link>
          <div className="flex flex-wrap justify-end gap-1 text-sm">
            <PortfolioMenu kind="projects" />
            <PortfolioMenu kind="experience" />
            <Link to="/resume" className="link-underline rounded-full px-3 py-1.5 text-muted-foreground hover:text-foreground">Resume</Link>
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
