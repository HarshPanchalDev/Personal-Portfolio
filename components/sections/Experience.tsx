import { ArrowUpRight, Award, Briefcase, CalendarDays, MapPin } from "lucide-react";
import { certifications, experience } from "@/data/experience";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";
import { TimelineProgress } from "@/components/animations/TimelineProgress";

function SubHeading({ icon: Icon, children }: { icon: typeof Briefcase; children: React.ReactNode }) {
  return (
    <h3 className="mb-8 flex items-center gap-3 font-display text-xl font-semibold tracking-tight">
      <span className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-accent-soft text-accent">
        <Icon className="size-4" aria-hidden />
      </span>
      {children}
    </h3>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y relative">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="text-accent">built &amp; shipped</span>.
            </>
          }
          description="From hands-on internships to my current full-time role as a Full Stack Developer at Seagull Venture, plus the certified training along the way."
        />

        {/* Work timeline */}
        <div className="relative">
          <TimelineProgress />
          <Reveal as="ol" stagger={0.12} className="space-y-8">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} data-reveal-item className="relative pl-10 sm:pl-14">
                {/* Timeline node */}
                <span aria-hidden className="absolute left-0 top-7 flex size-[15px] items-center justify-center">
                  {job.current ? <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/50" /> : null}
                  <span
                    className={cn(
                      "relative size-[15px] rounded-full border-2 border-accent shadow-[0_0_0_4px_var(--accent-soft)]",
                      job.current ? "bg-accent" : "bg-background",
                    )}
                  />
                </span>

                <article
                  className={cn(
                    "group relative overflow-hidden rounded-3xl border bg-card p-6 shadow-card transition-[border-color,transform] duration-500 hover:-translate-y-0.5 sm:p-8",
                    job.current ? "border-accent/40" : "border-border hover:border-border-strong",
                  )}
                >
                  {job.current ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
                    />
                  ) : null}
                  {job.current ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_14%,transparent),transparent)]"
                    />
                  ) : null}

                  <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden
                        className={cn(
                          "inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border font-display text-lg font-semibold",
                          job.current ? "border-accent/40 bg-accent text-accent-foreground" : "border-border bg-surface text-foreground",
                        )}
                      >
                        {job.company.charAt(0)}
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h4>
                        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-muted">
                          {job.company}
                          {job.type ? <Badge>{job.type}</Badge> : null}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end">
                      {job.current ? (
                        <span className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-700 dark:text-green-300">
                          <span className="size-1.5 rounded-full bg-green-500 animate-pulse-dot" aria-hidden />
                          Current role
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                        <CalendarDays className="size-3.5" aria-hidden />
                        {job.period}
                      </span>
                      {job.location ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                          <MapPin className="size-3.5" aria-hidden />
                          {job.location}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {job.points.length ? (
                    <ul className="relative mt-6 space-y-3 border-t border-border pt-6">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {job.skills?.length ? (
                    <ul className="relative mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {job.skills.map((s) => (
                        <li key={s}>
                          <Badge>{s}</Badge>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            ))}
          </Reveal>
        </div>

        {/* Certifications */}
        <div className="mt-24">
          <SubHeading icon={Award}>Certifications & training</SubHeading>
          <Reveal as="ul" stagger={0.04} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.href} data-reveal-item>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-medium leading-snug">{c.title}</h4>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-subtle transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-accent">{c.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.description}</p>
                  <span className="sr-only"> View certificate (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
