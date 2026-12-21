import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { journey } from "@/data/portfolio";

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Journey"
          title={
            <>
              The road <span className="italic">so far</span>.
            </>
          }
        />

        <div className="mt-12 border-t border-ink">
          {journey.map((milestone, i) => (
            <Reveal key={`${milestone.title}-${i}`} delay={i * 60}>
              <div className="group grid gap-3 border-b border-line py-8 sm:grid-cols-12 sm:gap-6">
                <p className="font-serif text-2xl text-faint italic transition-colors group-hover:text-ink sm:col-span-2">
                  {milestone.year}
                </p>
                <h3 className="font-serif text-2xl leading-snug tracking-tight text-ink sm:col-span-4">
                  {milestone.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-muted sm:col-span-6">
                  {milestone.description}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 py-8 sm:flex-row sm:items-baseline">
              <p className="font-serif text-2xl text-ink italic sm:text-[1.7rem]">
                2026 — Next chapter: internships &amp; freelance.
              </p>
              <a
                href="#contact"
                className="group inline-flex shrink-0 items-center gap-2 border-b border-ink pb-1 font-mono text-[11px] font-medium tracking-[0.18em] text-ink uppercase"
              >
                Work with me
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
