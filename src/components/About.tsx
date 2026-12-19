import { Compass, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/portfolio";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Studying", value: profile.tagline },
  { label: "Focus", value: "Next.js · TypeScript" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Student by day, <span className="italic">builder</span> by night.
            </>
          }
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <dl className="border-t border-ink text-sm">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3"
                >
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-ink">{fact.value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                <dt className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                  Status
                </dt>
                <dd className="flex items-center gap-2 text-right text-ink">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  Open to internships
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <div className="space-y-5">
              <p className="font-serif text-2xl leading-[1.3] text-ink sm:text-[2rem] sm:leading-[1.25]">
                {profile.bio[0]}
              </p>
              {profile.bio.slice(1).map((para, i) => (
                <p key={i} className="max-w-2xl leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 grid border border-ink bg-surface sm:grid-cols-2">
              <div className="p-6 sm:p-7">
                <GraduationCap className="h-4 w-4 text-ink" />
                <p className="font-serif mt-4 text-xl text-ink">Education</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Diploma in Information Technology, 2nd year at{" "}
                  <span className="font-medium text-ink">{profile.college}</span> — data
                  structures, DBMS, web tech &amp; software engineering.
                </p>
              </div>
              <div className="border-t border-line p-6 sm:border-t-0 sm:border-l sm:p-7">
                <Compass className="h-4 w-4 text-ink" />
                <p className="font-serif mt-4 text-xl text-ink">Right now</p>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
                  {profile.currently.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span className="text-faint">—</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
