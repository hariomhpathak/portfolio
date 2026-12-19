import { ArrowUpRight, ExternalLink, FileText, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects, type Project } from "@/data/portfolio";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.15c0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const styles =
    status === "Live"
      ? "border-emerald/25 bg-emerald/10 text-emerald"
      : status === "In progress"
        ? "border-line-strong bg-ink/5 text-muted"
        : "border-line bg-transparent text-faint";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${styles}`}
    >
      {status === "Live" && <span className="h-1.5 w-1.5 rounded-full bg-emerald" />}
      {status}
    </span>
  );
}

function ProjectPreview() {
  return (
    <div className="relative w-full">
      <div aria-hidden className="absolute -inset-6 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-xl border border-line bg-canvas shadow-[0_30px_60px_-35px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-line bg-elevated px-3 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
          </div>
          <div className="flex flex-1 items-center justify-center rounded-md border border-line bg-canvas px-2 py-1">
            <span className="truncate font-mono text-[9px] text-faint">
              fineprint.hariompathak.in
            </span>
          </div>
        </div>

        {/* app preview */}
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-ink">
              FinePrint<span className="text-accent">.</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald/10 px-2 py-0.5 font-mono text-[8px] tracking-[0.12em] text-emerald uppercase">
              <span className="h-1 w-1 rounded-full bg-emerald" />
              Live
            </span>
          </div>

          <p className="font-display mt-5 text-xl leading-tight font-semibold tracking-tight text-ink sm:text-2xl">
            Read the fine print, before you click.
          </p>

          <div className="mt-4 rounded-lg border border-line bg-surface p-3">
            <div className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5 text-accent" />
              <span className="font-mono text-[9px] text-faint">
                Terms of Service · Privacy Policy
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-ink/5" />
              <div className="h-1.5 w-11/12 rounded-full bg-ink/5" />
              <div className="h-1.5 w-4/5 rounded-full bg-ink/5" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-medium text-accent">
                Plain-English summary
              </span>
              <span className="rounded-full bg-emerald/10 px-2 py-0.5 text-[9px] font-medium text-emerald">
                Key risks flagged
              </span>
              <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[9px] font-medium text-faint">
                Drop in a URL
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-[10px] font-semibold text-on-accent">
            <Sparkles className="h-3.5 w-3.5" />
            Distil into a plain-English summary
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-3 rotate-[-3deg] rounded-lg border border-line bg-surface px-3 py-2 shadow-lg transition-transform duration-500 group-hover:-translate-y-0.5 sm:-left-5">
        <p className="font-mono text-[8px] tracking-[0.14em] text-faint uppercase">
          Live · 2025
        </p>
        <p className="font-mono text-[10px] text-ink">fineprint.hariompathak.in</p>
      </div>
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-line bg-surface">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col p-7 sm:p-10 lg:col-span-6 lg:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
              Featured — {project.year}
            </span>
          </div>

          <h3 className="font-display mt-6 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            {project.title}
            <span className="text-accent">.</span>
          </h3>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-ink/5 px-3 py-1 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover active:scale-[0.98]"
              >
                <ExternalLink className="h-4 w-4" />
                Visit live site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 active:scale-[0.98]"
              >
                <GithubIcon className="h-4 w-4" />
                Source code
              </a>
            )}
          </div>
        </div>

        <div className="relative flex items-center border-t border-line bg-elevated p-7 sm:p-10 lg:col-span-6 lg:border-t-0 lg:border-l lg:p-12">
          <ProjectPreview />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Things I&apos;ve built &amp;{" "}
              <span className="font-serif font-normal text-accent italic">shipped</span>.
            </>
          }
        />

        <div className="mt-12 space-y-6">
          {featured && (
            <Reveal>
              <FeaturedCard project={featured} />
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {rest.map((project) => (
                <Reveal key={project.title}>
                  <article className="card-lift flex h-full flex-col rounded-3xl border border-line bg-surface p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] text-faint">
                        /{project.index}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-ink/5 px-3 py-1 font-mono text-[11px] text-faint"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                      <span className="font-mono text-xs tracking-[0.16em] text-faint uppercase">
                        {project.year}
                      </span>
                      <a
                        href={project.github ?? "https://github.com/hariompathak50339"}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                      >
                        View on GitHub
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <Reveal delay={100}>
            <a
              href="https://github.com/hariompathak50339"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-4 rounded-2xl border border-line px-6 py-6 transition-colors hover:bg-ink/5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink">
                  <GithubIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-ink">
                    More experiments on GitHub
                  </p>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
                    @hariompathak50339
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                Browse repositories
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
