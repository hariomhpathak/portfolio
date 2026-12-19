import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { profile, socials, stats } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* top meta */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5 font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
            <span>Portfolio — 2026</span>
            <span className="flex items-center gap-2 text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
              </span>
              {profile.availability}
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-7">
            <Reveal delay={80}>
              <p className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
                <span className="text-accent">01</span> — Hello, I&apos;m
              </p>
              <h1 className="font-display mt-4 text-[clamp(3.4rem,9vw,7.2rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-ink">
                Hariom
                <span className="mt-1 block font-serif text-[1.02em] font-normal tracking-[-0.02em] text-accent italic">
                  Pathak
                </span>
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <div className="font-display mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl font-medium text-ink sm:text-2xl">
                <span>{profile.role}</span>
                <span className="text-base font-normal text-muted sm:text-lg">
                  based in {profile.location}
                </span>
              </div>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                I design &amp; build fast, minimal web experiences with{" "}
                <span className="font-semibold text-ink">Next.js</span> and{" "}
                <span className="font-semibold text-ink">TypeScript</span> — most recently{" "}
                <a
                  href="https://fineprint.hariompathak.in"
                  target="_blank"
                  rel="noreferrer"
                  className="link-sweep font-medium text-ink transition-colors hover:text-accent"
                >
                  FinePrint
                </a>
                , live on my own domain.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover active:scale-[0.98]"
                >
                  View work
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 active:scale-[0.98]"
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep font-mono text-[11px] tracking-[0.16em] text-faint uppercase transition-colors hover:text-ink"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:col-span-5">
            <Tilt className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <figure className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-4 -z-10 rounded-[2.2rem] border border-line bg-elevated"
                />
                <div className="relative overflow-hidden rounded-[1.8rem] border border-line bg-surface">
                  <div className="group relative aspect-[4/5] overflow-hidden">
                    <Image
                      src="/image.jpeg"
                      alt="Hariom Pathak"
                      width={720}
                      height={900}
                      priority
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                      <div>
                        <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-white/70 uppercase">
                          <MapPin className="h-3 w-3" /> {profile.location}
                        </p>
                        <p className="mt-1 font-serif text-2xl leading-tight text-white italic">
                          EST. 2024 — v2.0
                        </p>
                      </div>
                    </div>
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                      {profile.tagline}
                    </span>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald" />
                  </figcaption>
                </div>
              </figure>
            </Tilt>
          </Reveal>
        </div>

        {/* stats */}
        <Reveal delay={300}>
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-3">
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-baseline gap-4 sm:block">
                <p className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                  <span className="stat-rise">
                    <span style={{ "--stat-i": i } as CSSProperties}>{s.value}</span>
                  </span>
                  <span className="text-accent">.</span>
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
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
