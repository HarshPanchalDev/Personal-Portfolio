import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PROFILE, SOCIALS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -bottom-40 left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_10%,transparent),transparent)]"
      />
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          index="07"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something <span className="text-accent">together</span>.
            </>
          }
          description="Whether it's an opportunity, a collaboration or just a question, my inbox is open."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <Reveal className="min-w-0 space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Mail className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-subtle">Email</span>
                <span className="block truncate font-medium">{PROFILE.email}</span>
              </span>
              <ArrowUpRight className="size-4 text-subtle transition-colors group-hover:text-accent" aria-hidden />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <MapPin className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-subtle">Location</span>
                <span className="block font-medium">{PROFILE.location}</span>
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2" aria-label="Social profiles">
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm transition-colors hover:border-accent/40"
                  >
                    <SocialIcon name={s.key} className="size-4 text-muted transition-colors group-hover:text-accent" />
                    <span className="flex-1">{s.label}</span>
                    <ArrowUpRight className="size-3.5 text-subtle" aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
