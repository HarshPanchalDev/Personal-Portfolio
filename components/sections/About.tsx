import Image from "next/image";
import { Code2, Compass, Target, Trophy } from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";

const FACTS = [
  { term: "Based in", detail: "Bhopal, Madhya Pradesh" },
  { term: "Originally from", detail: "Bina, Madhya Pradesh" },
  { term: "Education", detail: "MCA, SAGE University (2024)" },
  { term: "Focus", detail: "MERN stack web applications" },
];

const PILLARS = [
  {
    icon: Code2,
    title: "My journey",
    body: "After a B.Sc. in Computer Science and an MCA, internships at Edureka! and Internshala took me from responsive frontends to complete MERN applications. Today I work as a Full Stack Developer at Seagull Venture.",
  },
  {
    icon: Compass,
    title: "How I work",
    body: "Self-motivated and disciplined. I break problems down, debug methodically and communicate clearly, whether I'm building solo or as part of a team.",
  },
  {
    icon: Target,
    title: "Where I'm heading",
    body: "I'm currently a Full Stack Developer at Seagull Venture, learning from experienced engineers. Long term, I aim to lead innovative projects that matter to the business.",
  },
  {
    icon: Trophy,
    title: "Beyond the code",
    body: "I've represented my district in cricket under the Madhya Pradesh Cricket Association, which taught me discipline, teamwork and resilience. I also enjoy volleyball and music.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title={
            <>
              Turning ideas into reliable, <span className="text-accent">well-crafted</span> web products.
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <Parallax amount={6} className="relative aspect-[6/5] bg-white">
                <Image
                  src={PROFILE.images.headshot}
                  alt="Headshot of Harsh Panchal"
                  fill
                  sizes="(min-width: 1024px) 28rem, 100vw"
                  className="object-contain object-bottom"
                />
              </Parallax>
              <dl className="grid grid-cols-2 border-t border-border">
                {FACTS.map((f, i) => (
                  <div
                    key={f.term}
                    className={`px-5 py-4 ${i % 2 === 0 ? "border-r border-border" : ""} ${i < 2 ? "border-b border-border" : ""}`}
                  >
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">{f.term}</dt>
                    <dd className="mt-1 text-sm font-medium">{f.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="font-display text-xl leading-relaxed tracking-tight text-foreground sm:text-2xl">
                Hi, I&apos;m Harsh, a web developer who enjoys building across the whole stack, from{" "}
                <span className="text-accent">React interfaces</span> to{" "}
                <span className="text-accent">Node.js APIs</span> backed by MongoDB.
              </p>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                I&apos;ve built and deployed academic and personal projects that sharpened both my technical and
                problem-solving skills. To stay current, I keep learning through courses and certifications from
                programmes backed by Google, AWS Academy and Deloitte.
              </p>
            </Reveal>

            <Reveal as="ul" stagger={0.08} className="mt-10 grid gap-4 sm:grid-cols-2">
              {PILLARS.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  data-reveal-item
                  className="group rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
