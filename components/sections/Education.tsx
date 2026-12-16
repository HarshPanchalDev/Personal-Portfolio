import { Building2, CalendarDays, GraduationCap, School } from "lucide-react";
import { education } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function Education() {
  const degrees = education.filter((e) => e.level === "Postgraduate" || e.level === "Undergraduate");
  const schooling = education.filter((e) => e.level === "Higher Secondary" || e.level === "Secondary");

  return (
    <section id="education" aria-labelledby="education-title" className="section-y relative bg-surface/40">
      <div className="container-page">
        <SectionHeading
          id="education-title"
          index="02"
          eyebrow="Education"
          title={
            <>
              A strong academic foundation in <span className="text-accent">computer science</span>.
            </>
          }
          description="A Master's in Computer Applications built on a Computer Science degree. This is where the fundamentals behind everything I build were formed."
        />

        {/* Degrees */}
        <Reveal as="ol" stagger={0.1} className="grid gap-5 md:grid-cols-2">
          {degrees.map((e) => {
            const endYear = e.period.split("–").pop()?.trim();
            return (
              <li
                key={e.degree}
                data-reveal-item
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/40 sm:p-9"
              >
                {/* Oversized year watermark */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[7.5rem] font-bold leading-none tracking-tighter text-foreground/[0.04] transition-colors duration-500 group-hover:text-accent/10 sm:text-[9rem]"
                >
                  {endYear}
                </span>
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-20 -top-20 size-56 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_16%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-border bg-accent-soft text-accent">
                    <GraduationCap className="size-6" aria-hidden />
                  </span>
                  <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">
                    {e.level}
                  </span>
                </div>

                <h3 className="relative mt-8 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]">
                  {e.degree}
                </h3>
                {e.field ? <p className="relative mt-1.5 text-lg font-medium text-accent">{e.field}</p> : null}

                <div className="relative mt-8 space-y-2.5 border-t border-border pt-6 text-sm text-muted">
                  <p className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden />
                    {e.institution}
                  </p>
                  <p className="flex items-center gap-2.5 font-mono text-xs">
                    <CalendarDays className="size-4 shrink-0 text-subtle" aria-hidden />
                    {e.period}
                  </p>
                </div>
              </li>
            );
          })}
        </Reveal>

        {/* Schooling */}
        <Reveal as="ol" stagger={0.08} className="mt-5 grid gap-5 md:grid-cols-2">
          {schooling.map((e) => (
            <li
              key={e.degree}
              data-reveal-item
              className="flex items-start gap-5 rounded-2xl border border-border bg-card/70 p-6 transition-colors duration-300 hover:border-border-strong"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted">
                <School className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">{e.level}</p>
                  <p className="font-mono text-xs text-accent">{e.period}</p>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">{e.degree}</h3>
                <p className="mt-1 text-sm text-muted">{e.institution}</p>
                {e.board ? <p className="mt-0.5 text-xs text-subtle">{e.board}</p> : null}
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
