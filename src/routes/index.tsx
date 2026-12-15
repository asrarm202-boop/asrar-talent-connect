import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Building2,
  ChartLine,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Handshake,
  HeartHandshake,
  Layers,
  Lightbulb,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Search,
  Target,
  User,
  Users,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";

import portrait from "@/assets/muhammad-asrar-ali-portrait.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SocialLinks } from "@/components/site/SocialLinks";
import { TechDirectory } from "@/components/site/TechDirectory";
import {
  about,
  backToTopLabel,
  contact,
  coreExpertise,
  desktopNavHrefs,
  experience,
  hero,
  heroHighlights,
  highlightedFunctions,
  navLinks,
  profile,
  recruitmentProcess,
  seo,
  services,
  socialHeading,
  specializations,
  strengths,
  tools,
} from "@/content/site";
import { techDirectory } from "@/content/technologies";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.length > 0 ? { q: q.slice(0, 80) } : {};
  },
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const expertiseIcons: LucideIcon[] = [
  Globe,
  Cpu,
  Search,
  Database,
  ClipboardCheck,
  Handshake,
  Users,
  Layers,
];

const strengthIcons: LucideIcon[] = [
  MessageSquare,
  HeartHandshake,
  Users,
  Clock,
  ListChecks,
  Target,
  ChartLine,
  Handshake,
  Lightbulb,
  Compass,
  UsersRound,
  GitBranch,
];

const chipPositions = [
  "-left-3 top-10 sm:-left-8",
  "-right-3 top-28 sm:-right-8 [animation-delay:-2s]",
  "-left-3 top-56 sm:-left-10 [animation-delay:-4s]",
  "-right-3 top-72 sm:-right-6 [animation-delay:-5.5s]",
];

const phoneHref = `tel:${contact.phoneDial},${contact.extension}`;
const mailHref = `mailto:${contact.email}`;
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.office)}`;
const desktopLinks = navLinks.filter((l) => desktopNavHrefs.includes(l.href));

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <CoreExpertise />
        <Technologies />
        <Specializations />
        <Tools />
        <Process />
        <Strengths />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-3" aria-label={`${profile.name}, home`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/50 bg-surface-deep font-display text-sm font-bold text-cyan">
        {profile.initials}
      </span>
      <span className="truncate font-display text-sm font-semibold tracking-tight">
        {profile.name}
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 lg:flex lg:justify-between">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {desktopLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button
          asChild
          size="sm"
          className="hidden bg-gradient-primary font-semibold text-primary-foreground lg:inline-flex"
        >
          <a href="#contact">{hero.secondaryCta}</a>
        </Button>
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-5 pb-5 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3 text-base font-medium text-foreground"
            >
              {l.label}
            </a>
          ))}
          <Button asChild className="mt-4 w-full bg-gradient-primary text-primary-foreground">
            <a href={phoneHref} onClick={() => setOpen(false)}>
              <Phone className="h-4 w-4" /> Call {contact.phoneDisplay}
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-primary-glow/25 blur-3xl animate-float-slow" />
        <div className="absolute right-[-8rem] top-40 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pb-28 lg:pt-24">
        <div className="animate-fade-up">
          <h1 className="text-[2.5rem] font-bold uppercase leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-5 font-display text-xl font-semibold uppercase tracking-[0.12em] text-foreground sm:text-2xl">
            {profile.roleShort}
          </p>
          <p className="mt-2 text-base font-medium text-primary sm:text-lg">{profile.subtitle}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            “{profile.tagline}”
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              size="lg"
              className="h-12 bg-gradient-primary px-6 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <a href="#technologies">
                {hero.primaryCta} <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="glass h-12 px-6 text-base font-semibold"
            >
              <a href="#contact">
                <Mail className="h-4 w-4" /> {hero.secondaryCta}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="glass h-12 px-6 text-base font-semibold"
            >
              <a href={hero.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className="h-4 w-4" /> {hero.linkedinCta}
              </a>
            </Button>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="glass relative mx-auto max-w-md rounded-3xl p-5 shadow-card sm:p-7">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-dashed border-cyan/30 animate-spin-slow"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 shadow-glow">
              <img
                src={portrait.url}
                alt={profile.photoAlt}
                width={1536}
                height={1536}
                fetchPriority="high"
                className="aspect-square w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-surface-deep via-surface-deep/70 to-transparent px-5 pb-4 pt-16">
                <p className="truncate font-display text-lg font-semibold">{profile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {profile.roleShort} · {profile.company}
                </p>
              </div>
            </div>
            <div aria-hidden="true">
              {hero.floatingBadges.map((badge, i) => (
                <span
                  key={badge}
                  className={cn(
                    "glass animate-float-chip absolute rounded-full px-3 py-1.5 font-display text-xs font-semibold text-cyan shadow-card",
                    chipPositions[i % chipPositions.length],
                  )}
                >
                  {badge}
                </span>
              ))}
            </div>
            <dl className="mt-5 grid gap-3">
              {heroHighlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-deep/60 px-4 py-3.5"
                >
                  <dt className="min-w-0 text-sm text-muted-foreground">{h.label}</dt>
                  <dd className="shrink-0 font-display text-lg font-semibold text-cyan">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
        {heading}
      </h2>
    </Reveal>
  );
}

const isService = (text: string) =>
  services.items.some((s) => text.includes(s.short)) || highlightedFunctions.includes(text);

function ServiceHighlights() {
  return (
    <Reveal delay={80}>
      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{services.label}</p>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{services.note}</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {services.items.map((s) => (
            <li
              key={s.short}
              className="glass flex items-center gap-4 rounded-2xl border border-primary/50 p-5 shadow-glow sm:p-6"
            >
              <span className="shrink-0 font-display text-3xl font-semibold text-gradient sm:text-4xl">
                {s.short}
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold sm:text-lg">{s.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />
          <Reveal delay={100}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="glass rounded-3xl p-6 shadow-card sm:p-8">
            <h3 className="text-lg font-semibold">{about.focusHeading}</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {about.focusAreas.map((f) => (
                <li
                  key={f}
                  className={`flex items-start gap-3 text-sm text-foreground ${isService(f) ? "font-semibold text-cyan" : "font-medium"}`}
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CoreExpertise() {
  return (
    <section id="expertise" className="border-t border-border bg-surface-deep py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={coreExpertise.eyebrow} heading={coreExpertise.heading} />
        <ServiceHighlights />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coreExpertise.items.map((item, i) => {
            const Icon = expertiseIcons[i % expertiseIcons.length] ?? Layers;
            return (
              <Reveal key={item.title} delay={(i % 4) * 80}>
                <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-cyan transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Technologies() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q ?? "");

  const onQueryChange = (value: string) => {
    setQuery(value);
    const trimmed = value.trim();
    void navigate({
      to: ".",
      search: trimmed ? { q: trimmed } : {},
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <section id="technologies" className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={techDirectory.eyebrow} heading={techDirectory.heading} />
        <Reveal delay={80}>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {techDirectory.intro}
          </p>
        </Reveal>
        <div className="mt-10">
          <TechDirectory query={query} onQueryChange={onQueryChange} />
        </div>
      </div>
    </section>
  );
}

function Specializations() {
  return (
    <section
      id="specializations"
      className="border-t border-border bg-surface-deep py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={specializations.eyebrow} heading={specializations.heading} />
        <Reveal delay={100}>
          <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specializations.items.map((item) => (
              <li
                key={item}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm text-foreground transition-colors duration-300 hover:border-primary/50 sm:text-base ${isService(item) ? "border-primary/60 bg-primary/10 font-semibold shadow-glow" : "border-border bg-card font-medium"}`}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan" />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section id="tools" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={tools.eyebrow} heading={tools.heading} />
        <Reveal delay={80}>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{tools.note}</p>
        </Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {tools.groups.map((group, i) => (
            <Reveal key={group.label} delay={i * 90} className="h-full">
              <div className="glass h-full rounded-2xl p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-surface-deep/70 px-3.5 py-1.5 text-sm font-medium text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="border-t border-border bg-surface-deep py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={recruitmentProcess.eyebrow} heading={recruitmentProcess.heading} />
        <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <span
            className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-linear-to-b from-cyan/60 via-primary/40 to-transparent sm:hidden"
            aria-hidden="true"
          />
          {recruitmentProcess.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={(i % 4) * 70} className="h-full">
                <div className="grid h-full grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/50 sm:block sm:p-6">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-primary font-display text-sm font-bold text-primary-foreground">
                    <span className="sr-only">{recruitmentProcess.stepLabel} </span>
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold sm:mt-4 sm:text-lg">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section id="strengths" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={strengths.eyebrow} heading={strengths.heading} />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {strengths.items.map((item, i) => {
            const Icon = strengthIcons[i % strengthIcons.length] ?? Target;
            return (
              <li key={item}>
                <Reveal delay={(i % 4) * 70} className="h-full">
                  <div className="h-full rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-5">
                    <Icon className="h-6 w-6 text-cyan" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold leading-snug text-foreground sm:text-base">
                      {item}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-border bg-surface-deep py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={experience.eyebrow} heading={experience.heading} />
        <Reveal delay={100}>
          <div className="relative mt-12 pl-8 sm:pl-12">
            <span
              className="absolute bottom-0 left-2.5 top-2 w-px bg-linear-to-b from-cyan via-primary/50 to-transparent sm:left-4"
              aria-hidden="true"
            />
            <span
              className="absolute left-0 top-8 h-5 w-5 rounded-full border-4 border-surface-deep bg-cyan shadow-glow sm:left-1.5"
              aria-hidden="true"
            />
            <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-card sm:p-10">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-glow/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative grid gap-8">
                <div className="min-w-0">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {experience.currentLabel}
                  </p>
                  <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Building2 className="h-4 w-4 shrink-0" /> {experience.company}
                  </p>
                  <h3 className="mt-2 flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
                    <Briefcase className="hidden h-6 w-6 shrink-0 text-muted-foreground sm:block" />
                    {experience.role}
                  </h3>
                </div>
                <div className="min-w-0 border-t border-border pt-8">
                  <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
                    {experience.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {experience.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-foreground"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-b border-border py-5 last:border-b-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-cyan">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
        <div className="mt-1 break-words text-base font-medium text-foreground sm:text-lg">
          {children}
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const linkClass = "transition-colors hover:text-primary";
  return (
    <section id="contact" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeading eyebrow={contact.eyebrow} heading={contact.heading} />
          <Reveal delay={100}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              {contact.intro}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-md">
              <Button
                asChild
                size="lg"
                className="h-12 bg-gradient-primary text-base font-semibold text-primary-foreground shadow-glow"
              >
                <a href={phoneHref}>
                  <Phone className="h-4 w-4" /> Call now
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 bg-card text-base font-semibold">
                <a href={mailHref}>
                  <Mail className="h-4 w-4" /> Send email
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 bg-card text-base font-semibold">
                <a href={contact.websiteUrl} target="_blank" rel="noopener noreferrer">
                  <Globe className="h-4 w-4" /> Visit website
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 bg-card text-base font-semibold">
                <a href={mapHref} target="_blank" rel="noopener noreferrer">
                  <MapPin className="h-4 w-4" /> Get directions
                </a>
              </Button>
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {socialHeading}
            </p>
            <SocialLinks className="mt-3" />
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="glass rounded-3xl px-6 py-2 shadow-card sm:px-8">
            <ContactRow icon={User} label={contact.nameLabel}>
              {profile.name}
            </ContactRow>
            <ContactRow icon={Building2} label={contact.companyLabel}>
              {profile.company}
            </ContactRow>
            <ContactRow icon={Phone} label="Phone">
              <a href={phoneHref} className={linkClass}>
                {contact.phoneDisplay}
              </a>
              <span className="text-muted-foreground"> · Ext. {contact.extension}</span>
            </ContactRow>
            <ContactRow icon={Mail} label="Email">
              <a href={mailHref} className={linkClass}>
                {contact.email}
              </a>
            </ContactRow>
            <ContactRow icon={Globe} label="Website">
              <a
                href={contact.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {contact.websiteDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={MapPin} label="Office">
              {contact.office}
            </ContactRow>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            {profile.role}
            <span className="block">{profile.company}</span>
          </p>
          <SocialLinks className="mt-5" />
        </div>
        <nav className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3" aria-label="Footer">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label={backToTopLabel}
      title={backToTopLabel}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "glass fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-cyan shadow-card transition-all duration-300 hover:border-primary/60 hover:text-foreground",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}
