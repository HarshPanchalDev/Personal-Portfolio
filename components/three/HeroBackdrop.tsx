"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => null });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Decorative 3D layer for the hero. Loads only on large screens, with motion
 * allowed and WebGL available; pauses rendering when scrolled out of view.
 * A static CSS glow is always rendered underneath as the fallback.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { isDark, mounted } = useTheme();
  const [webgl, setWebgl] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Defer the WebGL probe until the browser is idle so it never competes with first paint.
    const probe = () => setWebgl(hasWebGL());
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(probe);
      return () => window.cancelIdleCallback(id);
    }
    const id = globalThis.setTimeout(probe, 200);
    return () => globalThis.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const enable3D = mounted && isDesktop && !reducedMotion && webgl;

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute -inset-x-24 -inset-y-20 -z-10">
      <div className="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_16%,transparent)_0%,transparent_65%)] blur-2xl" />
      {enable3D && (
        <div className="absolute inset-0 animate-[fade-in_1.2s_ease-out_both] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_78%)]">
          <HeroScene color={isDark ? "#00e5ff" : "#00768a"} paused={!visible} />
        </div>
      )}
    </div>
  );
}
