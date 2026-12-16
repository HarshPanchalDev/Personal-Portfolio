"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Animate direct children marked with data-reveal-item one after another. */
  stagger?: number;
  y?: number;
  /** Optional 3D flip-up entrance: starting rotateX in degrees. */
  rotateX?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "section" | "article";
}

/**
 * Scroll-triggered reveal powered by GSAP ScrollTrigger.
 * Content is server-rendered visible (no-JS and SEO safe); the hidden start
 * state is only applied on the client to elements that are still off-screen.
 */
export function Reveal({ children, className, stagger, y = 28, rotateX = 0, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at mount (e.g. reload mid-page): don't hide it.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    gsap.registerPlugin(ScrollTrigger);
    const targets = stagger ? el.querySelectorAll<HTMLElement>(":scope > [data-reveal-item]") : [el];
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        rotateX
          ? { autoAlpha: 0, y, rotateX, transformPerspective: 900, transformOrigin: "50% 100%" }
          : { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          ...(rotateX ? { rotateX: 0 } : {}),
          duration: 0.9,
          delay,
          ease: "power3.out",
          stagger: stagger ?? 0,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [stagger, y, rotateX, delay]);

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}
