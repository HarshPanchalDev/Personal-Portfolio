import { cn } from "@/lib/utils";
import { TechIcon } from "@/components/ui/TechIcon";
import type { SkillGroup } from "@/data/skills";

export function SkillCard({ group, index, className }: { group: SkillGroup; index: number; className?: string }) {
  return (
    <article
      id={`skill-${group.id}`}
      data-reveal-item
      className={cn(
        "group relative scroll-mt-24 flex flex-col overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-card transition-colors duration-300 hover:border-border-strong sm:p-7",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-56 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_18%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{group.description}</p>
        </div>
        <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")}</span>
      </header>
      <ul className="mt-6 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-2 text-sm transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40"
          >
            <TechIcon name={skill} className="size-4 text-accent" />
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
