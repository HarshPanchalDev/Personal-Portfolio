import Image from "next/image";
import { ArrowUpRight, BookMarked, Star, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getGitHubSnapshot, HIGHLIGHTED_REPOS, type GitHubSnapshot } from "@/lib/github";
import { PROFILE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { buttonVariants } from "@/components/ui/Button";

const PROFILE_URL = `https://github.com/${PROFILE.githubUsername}`;

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
};

const prettyName = (name: string) => name.replace(/[-_]+/g, " ").replace(/\.js/gi, ".js");

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" }).format(new Date(iso));
}

function ContributionGraph({ data }: { data: NonNullable<GitHubSnapshot["contributions"]> }) {
  const levels = [
    "bg-border",
    "bg-accent/25",
    "bg-accent/45",
    "bg-accent/70",
    "bg-accent",
  ];
  return (
    <figure className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
      <figcaption className="mb-4 flex items-center justify-between text-sm">
        <span className="font-medium">{data.total.toLocaleString("en-IN")} contributions in the last year</span>
        <span className="font-mono text-xs text-subtle">via GitHub</span>
      </figcaption>
      <div className="overflow-x-auto pb-1" data-lenis-prevent>
        <div className="flex w-max gap-[3px]" role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
          {data.weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((d) => (
                <span key={d.date} title={`${d.count} on ${d.date}`} className={cn("size-2.5 rounded-[2px]", levels[d.level])} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

function Fallback() {
  return (
    <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-card">
      <FaGithub className="mx-auto size-10 text-muted" aria-hidden />
      <p className="mt-4 text-muted">Live GitHub data is temporarily unavailable.</p>
      <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
        {HIGHLIGHTED_REPOS.map((name) => (
          <li key={name}>
            <a
              href={`${PROFILE_URL}/${name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              {prettyName(name)}
            </a>
          </li>
        ))}
      </ul>
      <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary" }), "mt-8")}>
        Visit my GitHub
        <ArrowUpRight aria-hidden />
      </a>
    </div>
  );
}

export function GitHubSkeleton() {
  return (
    <div className="grid animate-pulse gap-5 lg:grid-cols-[0.8fr_1.2fr]" aria-busy="true" aria-label="Loading GitHub activity">
      <div className="h-80 rounded-3xl border border-border bg-card" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-36 rounded-2xl border border-border bg-card" />
        ))}
      </div>
    </div>
  );
}

async function GitHubContent() {
  const data = await getGitHubSnapshot();
  if (!data) return <Fallback />;

  const { profile, repos, languages, contributions } = data;
  const langTotal = languages.reduce((s, [, n]) => s + n, 0) || 1;

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Profile */}
        <Reveal className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-4">
            <Image
              src={profile.avatarUrl}
              alt={`GitHub avatar of ${profile.name ?? profile.login}`}
              width={64}
              height={64}
              className="size-16 rounded-full border border-border"
            />
            <div>
              <p className="font-display text-lg font-semibold">{profile.name ?? profile.login}</p>
              <p className="font-mono text-sm text-muted">@{profile.login}</p>
            </div>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-surface/60 p-4">
              <dt className="flex items-center gap-1.5 text-xs text-subtle">
                <BookMarked className="size-3.5" aria-hidden /> Public repos
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold">{profile.publicRepos}</dd>
            </div>
            <div className="rounded-xl border border-border bg-surface/60 p-4">
              <dt className="flex items-center gap-1.5 text-xs text-subtle">
                <Users className="size-3.5" aria-hidden /> Followers
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold">{profile.followers}</dd>
            </div>
          </dl>

          {languages.length ? (
            <div className="mt-7">
              <p className="text-xs text-subtle">Primary languages across public repositories</p>
              <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-border">
                {languages.map(([lang, n]) => (
                  <span key={lang} style={{ width: `${(n / langTotal) * 100}%`, background: LANG_COLORS[lang] ?? "var(--accent)" }} />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
                {languages.map(([lang, n]) => (
                  <li key={lang} className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: LANG_COLORS[lang] ?? "var(--accent)" }} aria-hidden />
                    {lang} <span className="text-subtle">{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <a href={profile.url} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "secondary" }), "mt-8 w-full")}>
            <FaGithub aria-hidden />
            View GitHub profile
          </a>
        </Reveal>

        {/* Selected repositories */}
        <Reveal as="ul" stagger={0.06} className="grid gap-4 sm:grid-cols-2">
          {repos.map((r) => (
            <li key={r.name} data-reveal-item>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium leading-snug group-hover:text-accent">{prettyName(r.name)}</h3>
                  <ArrowUpRight className="size-4 shrink-0 text-subtle group-hover:text-accent" aria-hidden />
                </div>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{r.description ?? "No description provided."}</p>
                <div className="mt-auto flex items-center gap-4 pt-4 font-mono text-xs text-subtle">
                  {r.language ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: LANG_COLORS[r.language] ?? "var(--accent)" }} aria-hidden />
                      {r.language}
                    </span>
                  ) : null}
                  {r.stars > 0 ? (
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3.5" aria-hidden /> {r.stars}
                    </span>
                  ) : null}
                  <span>Updated {formatDate(r.updatedAt)}</span>
                </div>
              </a>
            </li>
          ))}
        </Reveal>
      </div>

      {contributions ? <ContributionGraph data={contributions} /> : null}
    </div>
  );
}

export function GitHub({ children }: { children: React.ReactNode }) {
  return (
    <section id="github" aria-labelledby="github-title" className="section-y relative bg-surface/40">
      <div className="container-page">
        <SectionHeading
          id="github-title"
          index="06"
          eyebrow="Open source"
          title="Building in public on GitHub."
          description="Live data from my GitHub profile, including more repositories beyond the featured projects, like The Wild Oasis hotel dashboard and a MERN YouTube clone."
        />
        {children}
      </div>
    </section>
  );
}

export { GitHubContent };
