"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { TechIcon } from "@/components/ui/TechIcon";
import type { SkillGroup } from "@/data/skills";

const MAX_TILT = 10;
const spring = { stiffness: 170, damping: 18, mass: 0.6 };

/**
 * Skill group card with a pointer-driven 3D tilt. The header and chips sit on
 * raised layers (translateZ) so they visibly float above the card surface.
 */
export function SkillCard({ group, index, className }: { group: SkillGroup; index: number; className?: string }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), spring);
  const glare = useTransform(
    [px, py],
    ([x, y]) =>
      `radial-gradient(circle at ${(x as number) * 100}% ${(y as number) * 100}%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 60%)`,
  );
  const glareOpacity = useSpring(0, spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <div
      data-reveal-item
      className={cn("[perspective:1100px]", className)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.article
        id={`skill-${group.id}`}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex h-full scroll-mt-24 flex-col rounded-3xl border border-border bg-card/70 p-6 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--accent)_45%,transparent)] sm:p-7"
      >
        {/* Pointer-following glare, clipped to the card. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl"
          style={{ background: glare, opacity: glareOpacity }}
        />

        <header className="relative flex items-start justify-between gap-4 [transform:translateZ(40px)]">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{group.description}</p>
          </div>
          <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")}</span>
        </header>

        <ul className="relative mt-6 flex flex-wrap gap-2 [transform-style:preserve-3d] [transform:translateZ(25px)]">
          {group.skills.map((skill) => (
            <li
              key={skill}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/80 px-3 py-2 text-sm shadow-sm transition-[border-color,transform,box-shadow] duration-200 hover:border-accent/50 hover:shadow-card hover:[transform:translateZ(18px)_scale(1.06)]"
            >
              <TechIcon name={skill} className="size-4 text-accent transition-transform duration-500 group-hover:[transform:rotateY(360deg)]" />
              {skill}
            </li>
          ))}
        </ul>
      </motion.article>
    </div>
  );
}
