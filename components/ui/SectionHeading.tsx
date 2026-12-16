import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  id?: string;
}

export function SectionHeading({ index, eyebrow, title, description, className, id }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl lg:mb-16", className)}>
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span className="text-subtle">{index}</span>
        <span aria-hidden className="h-px w-8 bg-accent/50" />
        {eyebrow}
      </p>
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p> : null}
    </Reveal>
  );
}
