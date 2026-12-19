import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { profile, socials, stats } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="flex flex-col lg:col-span-7">
            <Reveal delay={60}>
              <p className="font-mono text-[10px] font-medium tracking-[0.22em] text-faint uppercase">
                <span className="text-ink">01</span> — Hello, I&apos;m
              </p>
              <h1 className="font-serif mt-5 text-[clamp(4.2rem,10vw,8.2rem)] leading-[0.86] tracking-[-0.02em] text-ink">
                Hariom
                <span className="block pl-[0.05em] italic">Pathak</span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-9 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-ink pt-5">
                <span className="font-serif text-2xl text-ink italic sm:text-[1.7rem]">
                  {profile.role}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                  based in {profile.location}
                </span>
              </div>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                I design &amp; build fast, minimal web experiences with{" "}
                <span className="font-medium text-ink">Next.js</span> and{" "}
                <span className="font-medium text-ink">TypeScript</span>.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 border-b border-ink pb-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-ink uppercase"
                >
                  Get in touch
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#skills"
                  className="group inline-flex items-center gap-2 border-b border-transparent pb-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-muted uppercase transition-colors hover:border-ink hover:text-ink"
                >
                  View skills
                  <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
                <span className="font-mono text-[9px] tracking-[0.2em] text-faint uppercase">
                  Elsewhere
                </span>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep font-mono text-[10px] font-medium tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} className="lg:col-span-5">
            <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="border border-ink p-2.5 sm:p-3">
                <div className="group relative aspect-[4/5] overflow-hidden border border-line bg-elevated">
                  <Image
                    src="/portrait.jpeg"
                    alt="Hariom Pathak"
                    width={720}
                    height={1280}
                    priority
                    className="h-full w-full object-cover object-[50%_38%] grayscale transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-ink pt-3">
                <div>
                  <p className="font-serif text-lg leading-tight text-ink italic">
                    Fig. 01 — Hariom Pathak
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-faint uppercase">
                    <MapPin className="h-3 w-3" />
                    {profile.location} · {profile.tagline}
                  </p>
                </div>
                <span className="mt-1 flex shrink-0 items-center gap-2 font-mono text-[9px] font-medium tracking-[0.16em] text-ink uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  Open to internships
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={280}>
          <div className="mt-16 grid grid-cols-1 border-t border-ink sm:grid-cols-2">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex items-baseline gap-5 py-7 sm:block ${
                  i > 0 ? "border-t border-line sm:border-t-0 sm:border-l sm:border-line sm:pl-8" : ""
                }`}
              >
                <p className="font-serif text-5xl leading-none text-ink sm:text-6xl">{s.value}</p>
                <p className="mt-3 font-mono text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
