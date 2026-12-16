import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

function ProjectLinks({ project, compact }: { project: Project; compact?: boolean }) {
  const base =
    "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent";
  return (
    <div className={cn("flex flex-wrap items-center gap-2", compact ? "mt-5" : "mt-7")}>
      <a href={project.github} target="_blank" rel="noopener noreferrer" className={base}>
        <FaGithub className="size-3.5" aria-hidden />
        Source
        <span className="sr-only"> code for {project.title} on GitHub (opens in a new tab)</span>
      </a>
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(base, "border-accent/30 bg-accent-soft text-accent hover:bg-accent hover:text-accent-foreground")}
        >
          Live demo
          <ArrowUpRight className="size-3.5" aria-hidden />
          <span className="sr-only"> of {project.title} (opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project, index, variant = "featured" }: { project: Project; index: number; variant?: "featured" | "compact" }) {
  const featured = variant === "featured";

  return (
    <article
      data-reveal-item
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-border-strong"
    >
      <div className={cn("relative overflow-hidden border-b border-border bg-surface", featured ? "aspect-[16/9]" : "aspect-[16/10]")}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={featured ? "(min-width: 1024px) 36rem, 100vw" : "(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[0.68rem] text-white backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col", featured ? "p-6 sm:p-8" : "p-6")}>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">{project.tagline}</p>
        <h3 className={cn("mt-2 font-display font-semibold tracking-tight", featured ? "text-2xl sm:text-[1.75rem]" : "text-xl")}>
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{project.description}</p>

        {featured ? (
          <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-foreground/85">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        ) : null}

        {project.stack.length ? (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Technology stack">
            {project.stack.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-auto" />
        )}

        <ProjectLinks project={project} compact={!featured} />
      </div>
    </article>
  );
}
