import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal, Rich, SectionTitle, Tags } from "@/components/portfolio/Reveal";
import { IntroOverlay } from "@/components/portfolio/IntroOverlay";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { PortfolioMenu } from "@/components/portfolio/PortfolioMenu";
import { awards, certifications, contact, education, experience, heroCommand, heroGreeting, projects, skillGroups } from "@/data/portfolio";

const TITLE = "Aryan Rajguru - Computer Science & Engineering, IT & AI";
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
  ["skills", "Skills"],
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
              I'm a Senior studying Computer Science &amp; Engineering at the University of Toledo, with a passion for
              building intelligent, scalable software using machine learning and AI.
            </p>
            <p className="mt-4 max-w-xl text-muted-foreground">
              I also work as an IT Systems and Infrastructure Analyst at UTMC, my university's hospital, securing and
              supporting critical systems in a 24/7, zero-downtime environment. Beyond that, I build AI agents,
              cloud-native apps, segmented networks, and even PLC-controlled pump stations.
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
          <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
            {experience.map((job) => (
              <li key={job.title + job.date} className="relative">
                <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-primary bg-background sm:-left-[39px]" />
                <Card>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold">{job.title}</h3>
                      {job.org && (
                        <a href={job.orgUrl} target="_blank" rel="noreferrer" className="link-underline text-sm text-primary">
                          @ {job.org}
                        </a>
                      )}
                    </div>
                    <span className="shrink-0 text-sm text-cream">{job.date}</span>
                  </div>
                  <Bullets items={job.points} />
                  <Link to="/experience/$slug" params={{ slug: job.slug }} className="link-underline mt-5 inline-block text-sm font-medium text-primary">
                    View experience →
                  </Link>
                </Card>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal id="projects" className="py-16">
          <SectionTitle index="02" title="Featured projects" />
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow"
              >
                <span className="text-xs uppercase tracking-widest text-primary">{p.category}</span>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
                  {p.title}{" "}
                  <span className="inline-block text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </h3>
                <p className="mt-2 text-sm text-cream">{p.hook}</p>
                <div className="flex-1">
                  <Bullets items={p.points} small />
                </div>
                <div className="mt-6">
                  <Tags items={p.tags} />
                </div>
                <span className="link-underline mt-6 self-start text-sm font-medium text-primary">Read case study →</span>
              </Link>
            ))}
          </div>
        </Reveal>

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
              <div className="mt-4 space-y-5">
                {education.courseGroups.map((g) => (
                  <div key={g.title}>
                    <h4 className="mb-2 text-sm font-medium text-cream">{g.title}</h4>
                    <Tags items={g.items} />
                  </div>
                ))}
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
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((g) => (
              <Card key={g.title}>
                <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                <div className="mt-4">
                  <Tags items={g.items} />
                </div>
              </Card>
            ))}
          </div>
        </Reveal>

        <Reveal id="contact" className="py-16 pb-24">
          <SectionTitle index="06" title="Get in touch" />
          <div className="grid gap-12 md:grid-cols-2">
            <ContactForm />
            <div>
              <p className="text-lg text-cream">
                I'd love to hear from you. Whether you have a question or just want to chat, shoot me a message!
              </p>
              <dl className="mt-8 space-y-4 text-sm">
                <ContactRow label="Email" href={`mailto:${contact.email}`} value={contact.email} />
                <ContactRow label="Phone" href={contact.phoneHref} value={contact.phone} />
                <ContactRow label="LinkedIn" href={contact.linkedin} value="linkedin.com/in/aryanrajguru" />
                <ContactRow label="GitHub" href={contact.github} value="github.com/lucckkyyy" />
              </dl>
            </div>
          </div>
        </Reveal>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Aryan Rajguru. All rights reserved.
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

function ContactRow({ label, href, value }: { label: string; href: string; value: string }) {
  const external = href.startsWith("http");
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-2">
      <dt className="text-primary">{label}</dt>
      <dd className="min-w-0 truncate">
        <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="link-underline hover:text-primary">
          {value} ↗
        </a>
      </dd>
    </div>
  );
}
