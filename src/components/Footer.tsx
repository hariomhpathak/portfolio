import { ArrowUp } from "lucide-react";
import LocalTime from "./LocalTime";
import { navLinks, profile, socials } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <a href="#top" className="group inline-flex items-center gap-2.5">
              <span className="font-display flex h-9 w-9 items-center justify-center rounded-full bg-inverse text-sm font-bold text-on-inverse transition-transform duration-300 group-hover:-rotate-6">
                HP
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-ink">
                Hariom Pathak
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-faint">
              {profile.tagline}. Building fast, minimal products with Next.js &amp; TypeScript.
            </p>
          </div>

          <nav className="flex gap-12 sm:gap-16">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                Sitemap
              </p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                Socials
              </p>
              <ul className="mt-4 space-y-2.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <LocalTime />
            <a
              href="#top"
              aria-label="Back to top"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-transparent hover:bg-inverse hover:text-on-inverse"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            Built with Next.js &amp; TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
