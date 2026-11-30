import { Link } from "@tanstack/react-router";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { contact, experience, projects } from "@/data/portfolio";

export function PortfolioMenu({ kind, active = false, replaceItems = false }: { kind: "projects" | "experience"; active?: boolean; replaceItems?: boolean }) {
  const items = kind === "projects" ? projects : experience;
  const label = kind === "projects" ? "Projects" : "Experience";
  return (
    <NavigationMenu aria-label={`${label} navigation`} delayDuration={120} className="portfolio-navigation static flex-none sm:relative">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={`link-underline h-auto rounded-full bg-transparent px-3 py-1.5 font-normal ${active ? "text-primary" : "text-muted-foreground"}`}>
            {label}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-[min(19rem,calc(100vw-3rem))] space-y-1 p-2">
              <li>
                <NavigationMenuLink asChild>
                  <Link to="/" hash={kind} className="block rounded-sm px-3 py-2.5 text-sm text-primary transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none">
                    <span className="link-underline">{kind === "projects" ? "Featured projects" : "All experience"} →</span>
                  </Link>
                </NavigationMenuLink>
              </li>
              {items.map((item) => (
                <li key={item.slug}>
                  <NavigationMenuLink asChild>
                    <Link to={kind === "projects" ? "/projects/$slug" : "/experience/$slug"} params={{ slug: item.slug }} replace={replaceItems} className="group block rounded-sm px-3 py-2.5 text-sm leading-relaxed text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:bg-accent focus-visible:text-primary focus-visible:outline-none">
                      <span className="link-underline">{item.title}</span>
                    </Link>
                  </NavigationMenuLink>
                </li>
              ))}
              {kind === "projects" && (
                <li className="mt-1 border-t border-border pt-1">
                  <NavigationMenuLink asChild>
                    <a href={contact.github} target="_blank" rel="noreferrer" className="block rounded-sm px-3 py-2.5 text-sm text-primary transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none">
                      <span className="link-underline">View more projects on GitHub ↗</span>
                    </a>
                  </NavigationMenuLink>
                </li>
              )}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}