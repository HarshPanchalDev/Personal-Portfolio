import { ArrowUp, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE, SOCIALS } from "@/lib/constants";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();
  const primarySocials = SOCIALS.filter((s) => s.key === "github" || s.key === "linkedin" || s.key === "x");

  return (
    <footer className="border-t border-border">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">
            Harsh Panchal<span className="text-accent">.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{PROFILE.tagline}</p>
          <div className="mt-6 flex items-center gap-2">
            {primarySocials.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <SocialIcon name={s.key} className="size-4" />
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.email}`}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Navigate</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="inline-flex min-h-9 items-center text-muted transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#home"
          className="group inline-flex items-center gap-3 self-start rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-foreground"
        >
          Back to top
          <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
        </a>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Harsh Panchal. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS & GSAP · Bhopal, India</p>
        </div>
      </div>
    </footer>
  );
}
