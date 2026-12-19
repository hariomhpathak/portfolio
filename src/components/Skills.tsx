import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/data/portfolio";

const levels: Record<string, number> = {
  Proficient: 4,
  Advanced: 3,
  Familiar: 2,
};

function LevelDots({ level, base }: { level: string; base: number }) {
  const filled = levels[level] ?? 2;
  return (
    <span className="flex items-center gap-1" title={level} aria-label={level}>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`skill-dot h-1.5 w-1.5 rounded-full ${i < filled ? "bg-accent" : "bg-ink/15"}`}
          style={{ "--dot-i": base + i } as CSSProperties}
        />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title={
            <>
              A sharp, modern{" "}
              <span className="font-serif font-normal text-accent italic">toolbox</span>.
            </>
          }
        />

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 80}>
              <div className="border-t-2 border-ink pt-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-faint">({group.index})</span>
                </div>
                <ul className="mt-4">
                  {group.skills.map((skill, row) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-4 border-b border-line py-3 transition-transform duration-300 last:border-b-0 hover:translate-x-1"
                    >
                      <span className="text-sm text-muted">{skill.name}</span>
                      <LevelDots level={skill.level} base={row * 4} />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-faint">
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-accent uppercase">
              Always learning
            </span>
            currently exploring databases, auth &amp; system design.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
