import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects, type Project } from "@/data/portfolio";

function StatusTag({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
      {status}
    </span>
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Things I&apos;ve built &amp; <span className="italic">shipped</span>.
            </>
          }
        />

        <div className="mt-12 border-t border-ink">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 60}>
              <article className="group border-b border-line py-10">
                <div className="grid gap-6 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-5">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                        /{project.index}
                      </span>
                      <span aria-hidden className="h-px w-6 bg-line" />
                      <span className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                        {project.year}
                      </span>
                      <StatusTag status={project.status} />
                    </div>
                    <h3 className="font-serif mt-4 text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
                      {project.title}
                      <span className="italic">.</span>
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-line px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 sm:col-span-7">
                    <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-[11px] font-medium tracking-[0.18em] text-ink uppercase"
                        >
                          Visit live site
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 border-b border-line pb-1 font-mono text-[11px] font-medium tracking-[0.18em] text-muted uppercase transition-colors hover:border-ink hover:text-ink"
                        >
                          Source code
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
