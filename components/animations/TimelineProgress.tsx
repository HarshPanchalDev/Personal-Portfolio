"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Vertical timeline rail whose accent fill grows with scroll progress. */
export function TimelineProgress() {
  const fill = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = fill.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-border">
      <span ref={fill} className="absolute inset-0 origin-top bg-gradient-to-b from-accent to-accent/20" />
    </span>
  );
}
