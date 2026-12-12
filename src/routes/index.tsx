import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Users,
  Workflow,
  X,
  Cpu,
  Database,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import portrait from "@/assets/muhammad-asrar-ali-portrait.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { SocialLinks } from "@/components/site/SocialLinks";
import {
  about,
  contact,
  coreExpertise,
  experience,
  heroHighlights,
  navLinks,
  profile,
  recruitmentProcess,
  socialHeading,
  technicalExpertise,
} from "@/content/site";

const title = `${profile.name} | ${profile.role}`;
const description = `${profile.roleShort} at ${profile.company} with 7+ years of experience in US IT recruitment and talent acquisition.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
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

const phoneHref = `tel:${contact.phoneDial},${contact.extension}`;
const mailHref = `mailto:${contact.email}`;
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.office)}`;

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <CoreExpertise />
        <TechnicalExpertise />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-3" aria-label={`${profile.name}, home`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/50 bg-surface-deep font-display text-sm font-bold text-primary">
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
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild size="sm" className="hidden bg-gradient-primary text-primary-foreground lg:inline-flex">
          <a href="#contact">Get in touch</a>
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
          className="border-t border-border bg-background px-5 pb-5 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3.5 text-base font-medium text-foreground"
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
        <div className="absolute right-[-8rem] top-40 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pb-28 lg:pt-28">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {profile.experience}
          </p>
          <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-4 font-display text-xl font-medium text-foreground sm:text-2xl">
            {profile.role}
            <span className="mt-1 block text-lg text-muted-foreground sm:text-xl">
              {profile.company}
            </span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            “{profile.tagline}”
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 bg-gradient-primary px-7 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <a href="#contact">
                Get in touch <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-border bg-card/40 px-7 text-base font-semibold backdrop-blur-sm"
            >
              <a href={mailHref}>
                <Mail className="h-4 w-4" /> Email me
              </a>
            </Button>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="relative mx-auto max-w-md rounded-3xl border border-border bg-card/60 p-6 shadow-card backdrop-blur-md sm:p-8">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-dashed border-primary/30 animate-spin-slow"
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
                <p className="text-sm text-muted-foreground">{profile.role}</p>
              </div>
            </div>
            <dl className="mt-5 grid gap-3">
              {heroHighlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-deep/60 px-4 py-3.5"
                >
                  <dt className="min-w-0 text-sm text-muted-foreground">{h.label}</dt>
                  <dd className="shrink-0 font-display text-lg font-semibold text-primary">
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
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
        {heading}
      </h2>
    </Reveal>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />
        <Reveal delay={100}>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {about.focusAreas.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm font-medium text-foreground">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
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
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coreExpertise.items.map((item, i) => {
            const Icon = expertiseIcons[i % expertiseIcons.length] ?? Layers;
            return (
              <Reveal key={item.title} delay={(i % 4) * 80}>
                <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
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

function TechnicalExpertise() {
  return (
    <section id="technologies" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={technicalExpertise.eyebrow} heading={technicalExpertise.heading} />
        <Reveal delay={100}>
          <ul className="mt-12 flex flex-wrap gap-3">
            {technicalExpertise.items.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border bg-card px-5 py-2.5 font-display text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/60 hover:bg-primary/10 hover:text-primary sm:text-base"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="border-t border-border bg-surface-deep py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={recruitmentProcess.eyebrow} heading={recruitmentProcess.heading} />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recruitmentProcess.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7">
                  <span
                    className="absolute -right-2 -top-5 font-display text-8xl font-bold text-primary/10"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    <Workflow className="h-4 w-4" /> Step {i + 1}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={experience.eyebrow} heading={experience.heading} />
        <Reveal delay={100}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-glow/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-12">
              <div>
                <p className="font-display text-7xl font-bold leading-none text-gradient sm:text-8xl">
                  7+
                </p>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Years
                </p>
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Building2 className="h-4 w-4 shrink-0" /> {experience.company}
                </p>
                <h3 className="mt-2 flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
                  <Briefcase className="hidden h-6 w-6 shrink-0 text-muted-foreground sm:block" />
                  {experience.role}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {experience.summary}
                </p>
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
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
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
    <section id="contact" className="border-t border-border bg-surface-deep py-20 sm:py-28">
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
          <div className="rounded-3xl border border-border bg-card px-6 py-2 shadow-card sm:px-8">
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
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">
            {profile.role} · {profile.company}
          </p>
          <SocialLinks className="mt-5" />
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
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
