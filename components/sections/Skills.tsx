import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { Reveal } from "@/components/animations/Reveal";
import { SkillsGlobeLoader } from "@/components/three/SkillsGlobeLoader";

// Bento layout spans, matched to the order in data/skills.ts.
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "md:col-span-2 lg:col-span-2"];

// Every distinct technology, for the 3D globe.
const allSkills = [...new Set(skillGroups.flatMap((g) => g.skills))];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y relative overflow-hidden">
      <div className="container-page">
        <div className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div>
            <SectionHeading
              id="skills-title"
              index="03"
              eyebrow="Skills"
              title={
                <>
                  The toolkit I <span className="text-accent">build</span> with.
                </>
              }
              description="Technologies I've used in real projects, internships and at work, from React interfaces to Node.js APIs and MongoDB."
              className="mb-8 lg:mb-10"
            />
            <Reveal className="max-w-md rounded-3xl border border-border bg-card/60 p-6 shadow-card">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-semibold tracking-tight text-accent">{allSkills.length}</span>
                <span className="text-sm text-muted">technologies across the stack</span>
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skillGroups.map((g) => (
                  <li key={g.id}>
                    <a
                      href={`#skill-${g.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-sm transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {g.title}
                      <span className="font-mono text-xs text-subtle">{g.skills.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal>
            <SkillsGlobeLoader skills={allSkills} />
          </Reveal>
        </div>

        <Reveal stagger={0.09} y={60} rotateX={-35} className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.id} group={group} index={i} className={SPANS[i]} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
