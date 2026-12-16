"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Hand } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";
import { TechIcon } from "@/components/ui/TechIcon";

const SkillsGlobe = dynamic(() => import("./SkillsGlobe"), { ssr: false, loading: () => null });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Interactive 3D skills globe. Loads only when scrolled near, with motion
 * allowed and WebGL available; otherwise renders a static skill cloud.
 */
export function SkillsGlobeLoader({ skills }: { skills: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const compact = useMediaQuery("(max-width: 639px)");
  const { isDark, mounted } = useTheme();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setNear(true);
          setWebgl((w) => (w === null ? hasWebGL() : w));
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const enable3D = mounted && near && webgl === true && !reducedMotion;
  const showFallback = mounted && (reducedMotion || webgl === false);

  return (
    <div ref={ref} className="relative h-[22rem] w-full sm:h-[26rem] lg:h-[30rem]">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_14%,transparent)_0%,transparent_65%)] blur-2xl"
      />

      {enable3D ? (
        <div aria-hidden className="absolute inset-0 animate-[fade-in_1s_ease-out_both]">
          <SkillsGlobe skills={skills} color={isDark ? "#00e5ff" : "#00768a"} paused={!visible} interactive={finePointer} compact={compact} />
        </div>
      ) : null}

      {showFallback ? (
        <ul aria-hidden className="relative flex h-full flex-wrap content-center items-center justify-center gap-2 p-4">
          {skills.map((s) => (
            <li key={s} className="flex items-center gap-2 rounded-full border border-border-strong bg-card px-3 py-1.5 text-sm">
              <TechIcon name={s} className="size-4 text-accent" />
              {s}
            </li>
          ))}
        </ul>
      ) : null}

      {enable3D && finePointer ? (
        <p className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">
          <Hand className="size-3.5" aria-hidden />
          Drag to explore
        </p>
      ) : null}
    </div>
  );
}
