import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects } from "@/data/projects";
import { SOCIALS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/animations/Reveal";

export function Projects() {
  const github = SOCIALS.find((s) => s.key === "github")!;

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y relative bg-surface/40">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          index="05"
          eyebrow="Projects"
          title={
            <>
              Selected work, from <span className="text-accent">real-time apps</span> to full-stack commerce.
            </>
          }
          description="Full-stack MERN applications first, followed by the frontend projects where I sharpened the fundamentals."
        />

        <Reveal stagger={0.1} className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} variant="featured" />
          ))}
        </Reveal>

        <Reveal className="mt-20 flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight">More projects</h3>
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
          >
            Everything on GitHub
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>

        <Reveal stagger={0.06} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={featuredProjects.length + i} variant="compact" />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
