import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { journey } from "@/data/portfolio";

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Journey"
          title={
            <>
              The road{" "}
              <span className="font-serif font-normal text-accent italic">so far</span>.
            </>
          }
        />

        <div className="mt-12">
          {journey.map((milestone, i) => (
            <Reveal key={`${milestone.title}-${i}`} delay={i * 60}>
              <div className="group grid gap-3 border-t-2 border-ink py-8 transition-colors sm:grid-cols-12 sm:gap-6">
                <p className="font-serif text-2xl text-accent italic sm:col-span-2">
                  {milestone.year}
                </p>
                <h3 className="font-display text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-accent sm:col-span-4">
                  {milestone.title}
                </h3>
                <p className="max-w-xl leading-relaxed text-muted sm:col-span-6">
                  {milestone.description}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 border-t-2 border-ink pt-8 sm:flex-row sm:items-center">
              <p className="font-serif text-xl text-ink italic sm:text-2xl">
                2026 —{" "}
                <span className="text-accent">
                  Next chapter: internships &amp; freelance.
                </span>
              </p>
              <a
                href="#contact"
                className="btn-pop group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-accent px-5 py-2.5 text-sm font-bold text-on-accent"
              >
                Work with me
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
