import { ProjectShowcase } from "@/components/portfolio/ProjectShowcase";
import { ToolIcon, ToolMarquee } from "@/components/portfolio/ToolIcon";
import { TechGlobe } from "@/components/portfolio/TechGlobe";
import { LocationPin } from "@/components/portfolio/LocationPin";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal, Rich, SectionTitle, Tags } from "@/components/portfolio/Reveal";
import { IntroOverlay } from "@/components/portfolio/IntroOverlay";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { PortfolioMenu } from "@/components/portfolio/PortfolioMenu";
import { awards, certifications, contact, education, experience, heroCommand, heroGreeting, projects, skillGroups } from "@/data/portfolio";

const TITLE = "Aryan Rajguru - Portfolio";
const DESC =
  "Portfolio of Aryan Rajguru: CS&E student at the University of Toledo and IT Systems Analyst building AI agents, cloud apps and secure networks.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["achievements", "Achievements"],
  ["skills", "Expertise"],
  ["contact", "Contact"],
] as const;

// Remembered for the whole page load so coming back from a detail page doesn't retype the line.
let heroTyped = false;

function Typed({ text }: { text: string }) {
  const [n, setN] = useState(heroTyped ? text.length : 0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    if (n >= text.length) {
      heroTyped = true;
      return;
    }
    const t = setTimeout(() => setN(n + 1), 110);
    return () => clearTimeout(t);
  }, [n, text]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="caret text-primary">_</span>
    </span>
  );
}

function Index() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const [id] of NAV) {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <IntroOverlay />
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="relative mx-auto flex max-w-6xl items-start gap-3 px-6 py-4 sm:items-center sm:gap-6">
          <a href="#top" className="font-display text-lg font-bold text-primary">AR</a>
          <div className="-mx-2 flex min-w-0 flex-1 flex-wrap justify-end gap-1">
            {NAV.map(([id, label]) => (
              id === "projects" || id === "experience" ? (
                <PortfolioMenu key={id} kind={id} active={active === id} />
              ) : (
              <a
                key={id}
                href={`#${id}`}
                className={`link-underline shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors ${
                  active === id ? "bg-accent text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </a>
              )
            ))}
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        {/* Hero / About */}
        <section id="about" className="grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <p className="font-display text-sm text-primary">{heroGreeting}</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              Aryan <span className="text-primary">Rajguru</span>
            </h1>
            <p className="mt-4 font-display text-lg text-cream">
              <Typed text={heroCommand} />
            </p>
            <p className="mt-6 max-w-xl text-muted-foreground">
              I'm Aryan, a Computer Science &amp; Engineering student at the University of Toledo. I'm interested in
              automation, cloud, and DevOps, and I enjoy working with Linux and AWS services. I'm always looking to
              learn something new and to connect with people who want to solve real problems and build useful things.
            </p>
            <p className="mt-4 max-w-xl text-muted-foreground">
              You'll find my experience, my projects, and my education on this site. My hope is that once you've
              clicked through, you'll know a little more about who I am and the engineer I want to become. Enjoy!
            </p>
          </div>
         <div className="relative mx-auto w-full max-w-[400px]">
         <img
             src="/aryan.jpg"
             alt="Aryan Rajguru"
             width={900}
             height={1002}
             fetchPriority="high"
             className="h-auto w-full rounded-[8px] border-2 border-[#D2B48C] object-cover shadow-[0_4px_20px_rgba(210,180,140,0.2)] transition-transform duration-300 hover:scale-[1.02]"
             />
        </div>
        </section>

        <Reveal id="experience" className="py-16">
          <SectionTitle index="01" title="Work Experience" />
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <ol className="relative space-y-10 border-l border-border/70 pl-7 sm:pl-9">
            {experience.map((job) => (
              <li key={job.title + job.date} className="relative">
                <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-primary bg-background shadow-[0_0_10px_rgba(210,180,140,0.45)] sm:-left-[45px]" />
                <p className="text-xs font-semibold uppercase tracking-wider text-cream">{job.date}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{job.title}</h3>
                {job.org && (
                  job.orgUrl ? (
                    <a href={job.orgUrl} target="_blank" rel="noreferrer" className="link-underline mt-0.5 inline-flex items-center gap-1 text-base text-primary">
                      <LocationPin /> {job.org}
                    </a>
                  ) : (
                    <span className="mt-0.5 inline-flex items-center gap-1 text-base text-primary">
                      <LocationPin /> {job.org}
                    </span>
                  )
                )}
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {job.points.map((t) => (
                    <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                      <span className="mt-[0.5em] h-1.5 w-1.5 rounded-full border border-primary" />
                      <span><Rich text={t} /></span>
                    </li>
                  ))}
                </ul>
                <Link to="/experience/$slug" params={{ slug: job.slug }} className="link-underline mt-4 inline-block text-sm font-medium text-primary">
                  View experience →
                </Link>
              </li>
            ))}
          </ol>
          <div className="lg:sticky lg:top-24">
            <TechGlobe />
          </div>
          </div>
        </Reveal>

        <ProjectShowcase />

        <Reveal id="education" className="py-16">
          <SectionTitle index="03" title="Education" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">{education.school}</h3>
                <span className="text-sm text-cream">{education.date}</span>
              </div>
              <p className="mt-1 text-muted-foreground">{education.degree}</p>
              <p className="mt-6 text-xs font-medium uppercase tracking-widest text-primary">Relevant coursework</p>
              <div className="mt-4">
                <Tags items={education.courses} />
              </div>
            </Card>
            <Card>
              <h3 className="font-display text-xl font-semibold">Key highlights</h3>
              <Bullets items={education.highlights} />
            </Card>
          </div>
        </Reveal>

        <Reveal id="achievements" className="py-16">
          <SectionTitle index="04" title="Achievements" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <h3 className="font-display text-xl font-semibold">Certifications</h3>
              <ul className="mt-4 space-y-3">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <a href={c.href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 text-foreground hover:text-primary">
                      <span className="text-primary">▹</span>
                      <span className="link-underline">{c.name}</span>
                      <span className="text-primary opacity-60 group-hover:opacity-100">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <h3 className="font-display text-xl font-semibold">Awards</h3>
              <ul className="mt-4 space-y-3">
                {awards.map((a) => (
                  <li key={a} className="flex items-center gap-3">
                    <span className="text-primary">★</span>
                    {a}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Reveal>

        <Reveal id="skills" className="py-16">
          <SectionTitle index="05" title="Tools & Technologies" />
          <ToolMarquee groups={skillGroups} />
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((g) => (
              <Card key={g.title}>
                <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="inline-flex items-center gap-2 rounded-full border border-border bg-accent px-3 py-1.5 text-xs text-accent-foreground">
                      <ToolIcon name={t} size={16} />
                      {t}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Reveal>

        <Reveal id="my-portfolio" className="py-16">
          <SectionTitle title="My Portfolio" />
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            I built this website to share my work in a visual, easy-to-follow way. Each experience is a look at what
            I've been lucky to work on and what I learned along the way, and each project shows how I approach a
            problem, from the first idea to the finished build. I want this site to show how I work and what I care
            about: building things that are reliable, well thought out, and useful. I'm excited for the chances ahead
            to keep learning and building.
          </p>
        </Reveal>

        <Reveal id="contact" className="py-16 pb-24">
          <SectionTitle index="06" title="Get in touch" />
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <div className="mb-8 flex items-center gap-4">
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="shrink-0" aria-label="Aryan Rajguru on LinkedIn">
                  <span className="relative block h-16 w-16">
                    <img
                      src="/profile.png"
                      alt="Aryan Rajguru"
                      width={254}
                      height={254}
                      loading="lazy"
                      className="h-16 w-16 rounded-full border-2 border-primary/60 object-cover transition-transform hover:scale-105"
                    />
                    <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                      <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-400" />
                    </span>
                  </span>
                </a>
                <div>
                  <div className="text-lg font-semibold text-cream">Aryan Rajguru</div>
                  <div className="text-sm text-muted-foreground">Computer Science &amp; Engineering · Univ. of Toledo</div>
                  <div className="mt-0.5 text-sm text-primary">Always open to new ideas</div>
                </div>
              </div>
              <dl className="space-y-4 text-sm">
                <ContactRow label="Email" href={`mailto:${contact.email}`} value={contact.email} />
                <ContactRow label="Phone" href={contact.phoneHref} value={contact.phone} />
                <ContactRow label="LinkedIn" href={contact.linkedin} value="linkedin.com/in/aryanrajguru" />
                <ContactRow label="GitHub" href={contact.github} value="github.com/lucckkyyy" />
              </dl>
            </div>
            <div>
              <p className="mb-6 text-lg text-cream">
                I'd love to hear from you. Whether you have a question or just want to chat, shoot me a message!
              </p>
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </main>

      <footer className="flex flex-col items-center gap-4 border-t border-border py-8 text-center text-sm text-muted-foreground">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="btn-fill inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium"
        >
          <span aria-hidden="true">↑</span> Back to top
        </button>
        <span>© {new Date().getFullYear()} by Aryan Rajguru</span>
      </footer>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow">
      {children}
    </div>
  );
}

function Bullets({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className={`mt-4 space-y-2 text-muted-foreground ${small ? "text-sm" : ""}`}>
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="text-primary">▹</span>
          <span>
            <Rich text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const CONTACT_ICONS = { Email: Mail, Phone, LinkedIn: Linkedin, GitHub: Github } as const;

function ContactRow({ label, href, value }: { label: keyof typeof CONTACT_ICONS; href: string; value: string }) {
  const Icon = CONTACT_ICONS[label];
  const external = href.startsWith("http");
  return (
    <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-2">
      <dt className="flex items-center gap-2 text-primary"><Icon size={16} strokeWidth={1.8} aria-hidden="true" />{label}</dt>
      <dd className="min-w-0 truncate">
        <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="link-underline hover:text-primary">
          {value} ↗
        </a>
      </dd>
    </div>
  );
}
