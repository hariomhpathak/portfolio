import { Compass, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Student by day,{" "}
              <span className="font-serif font-normal text-accent italic">builder</span> by
              night.
            </>
          }
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between gap-10">
              <div>
                <span
                  aria-hidden
                  className="font-serif block text-5xl leading-none text-accent italic"
                >
                  &ldquo;
                </span>
                <p className="font-serif mt-1 text-[1.7rem] leading-[1.25] text-ink italic">
                  I care about the details: typography, motion, performance and pixel-perfect
                  responsive layouts.
                </p>
              </div>

              <dl className="space-y-3 border-t border-line pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Based in</dt>
                  <dd className="text-right text-ink">{profile.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Studying</dt>
                  <dd className="text-right text-ink">{profile.tagline}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Focus</dt>
                  <dd className="text-right text-ink">Next.js · TypeScript</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Status</dt>
                  <dd className="flex items-center gap-2 text-right text-ink">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                    Open to internships
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <div className="space-y-5">
              <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
                {profile.bio[0]}
              </p>
              {profile.bio.slice(1).map((para, i) => (
                <p key={i} className="max-w-2xl leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              <div className="bg-surface p-6 sm:p-7">
                <GraduationCap className="h-5 w-5 text-accent" />
                <p className="font-display mt-4 font-semibold text-ink">Education</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Diploma in Information Technology, 2nd year at{" "}
                  <span className="font-medium text-ink">{profile.college}</span> — data
                  structures, DBMS, web tech &amp; software engineering.
                </p>
              </div>
              <div className="bg-surface p-6 sm:p-7">
                <Compass className="h-5 w-5 text-accent" />
                <p className="font-display mt-4 font-semibold text-ink">Right now</p>
                <ul className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-muted">
                  {profile.currently.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span className="text-accent">→</span>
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
