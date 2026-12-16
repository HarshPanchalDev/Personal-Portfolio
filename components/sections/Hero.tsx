import Image from "next/image";
import { ArrowDownRight, Download, MapPin, Send } from "lucide-react";
import { PROFILE, SOCIALS } from "@/lib/constants";
import { projects } from "@/data/projects";
import { certifications } from "@/data/experience";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { RotatingRole } from "@/components/ui/RotatingRole";
import { FadeIn } from "@/components/animations/FadeIn";
import { AnimatedName } from "@/components/animations/AnimatedName";
import { TiltCard } from "@/components/animations/TiltCard";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";

// Real, data-derived figures only.
const STATS = [
  { value: String(projects.length), label: "Projects built" },
  { value: String(certifications.length), label: "Certifications" },
  { value: "2023", label: "Building since" },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-24 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-28">
      {/* Background: soft grid with radial fade + top glow. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_12%,transparent),transparent)]"
      />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <div>
          <FadeIn>
            <p className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border bg-card/50 py-1.5 pl-2.5 pr-3.5 text-xs text-muted backdrop-blur">
              <span className="size-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden />
              {PROFILE.availability}
              <span aria-hidden className="h-3 w-px bg-border-strong" />
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden />
                Bhopal, India
              </span>
            </p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <p className="mt-8 font-mono text-sm tracking-wide text-accent">
              Hello, I&apos;m
            </p>
          </FadeIn>
          <h1
            id="hero-title"
            className="mt-2 font-display text-[clamp(3rem,8.5vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]"
          >
            <AnimatedName text={PROFILE.name} />
          </h1>

          <FadeIn delay={0.3}>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-display text-xl font-medium tracking-tight text-muted sm:text-2xl lg:text-[1.75rem]">
              <span className="sr-only">{PROFILE.title}. </span>
              <span aria-hidden className="h-px w-10 translate-y-[-0.35em] self-center bg-accent/60" />
              <RotatingRole roles={PROFILE.roles} />
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{PROFILE.description}</p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className={buttonVariants({ size: "lg" })}>
                View Projects
                <ArrowDownRight className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" aria-hidden />
              </a>
              <a href="#contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                <Send aria-hidden />
                Contact Me
              </a>
              <a
                href={PROFILE.resume.href}
                download={PROFILE.resume.downloadName}
                className={buttonVariants({ variant: "ghost", size: "lg" })}
              >
                <Download aria-hidden />
                Resume
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="mt-10 flex flex-col gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex items-center gap-2" aria-label="Social profiles">
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      title={s.label}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/50 text-muted transition-[color,border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent-soft hover:text-accent"
                    >
                      <SocialIcon name={s.key} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>

              <dl className="flex items-center gap-6 sm:gap-7">
                {STATS.map((s, i) => (
                  <div key={s.label} className={cn("flex flex-col-reverse", i > 0 && "border-l border-border pl-6 sm:pl-7")}>
                    <dt className="text-xs text-subtle">{s.label}</dt>
                    <dd className="font-display text-2xl font-semibold tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>
        </div>

        {/* Portrait: kept fully visible, decorative 3D sits behind it. */}
        <div className="relative order-first mx-auto w-full max-w-[17rem] sm:max-w-[22rem] lg:order-none lg:max-w-none">
          <HeroBackdrop />
          <FadeIn delay={0.1} y={24} noFade className="relative">
            <TiltCard>
              <figure className="relative">
                {/* Gradient frame */}
                <div className="rounded-[2.15rem] bg-gradient-to-br from-accent/50 via-border-strong to-brand/40 p-px shadow-card">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface">
                    <Image
                      src={PROFILE.images.portrait}
                      alt="Portrait of Harsh Panchal in a navy suit"
                      fill
                      priority
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 22rem, 17rem"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                </div>
                <figcaption
                  className={cn(
                    "absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-border-strong",
                    "bg-background/85 px-4 py-2 text-sm shadow-card backdrop-blur-xl",
                  )}
                >
                  <span className="font-medium">{PROFILE.title}</span>
                  <span aria-hidden className="h-3.5 w-px bg-border-strong" />
                  <span className="sr-only">{PROFILE.badges.join(", ")}</span>
                  <span className="font-mono text-xs text-accent">
                    <RotatingRole roles={PROFILE.badges} interval={2200} />
                  </span>
                </figcaption>
              </figure>
            </TiltCard>
          </FadeIn>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-subtle transition-colors hover:text-accent lg:flex"
      >
        Scroll
        <span className="relative h-9 w-px overflow-hidden bg-border-strong">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-accent" />
        </span>
      </a>
    </section>
  );
}
