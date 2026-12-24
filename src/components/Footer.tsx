import Link from "next/link";
import { ArrowUp } from "lucide-react";
import LocalTime from "./LocalTime";
import { navLinks, profile, socials } from "@/data/portfolio";

const pageLinks: Record<string, string> = {
  "#about": "/about",
  "#contact": "/contact",
};

const footerHref = (href: string) => pageLinks[href] ?? `/${href}`;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <Link href="/#top" className="group inline-flex items-center gap-3">
              <span className="font-serif flex h-9 w-9 items-center justify-center border border-ink bg-ink text-base leading-none text-on-accent transition-colors duration-300 group-hover:bg-canvas group-hover:text-ink">
                H
              </span>
              <span className="font-serif text-xl leading-none text-ink">Hariom Pathak</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-faint">
              {profile.tagline}. Building fast, minimal products with Next.js &amp; TypeScript.
            </p>
          </div>

          <nav className="flex gap-12 sm:gap-16">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">
                Sitemap
              </p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={footerHref(l.href)}
                      className="link-sweep text-sm text-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">
                Socials
              </p>
              <ul className="mt-4 space-y-2.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-sweep text-sm text-muted transition-colors hover:text-ink"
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
            <Link
              href="/#top"
              aria-label="Back to top"
              className="group flex h-10 w-10 items-center justify-center border border-ink text-ink transition-colors duration-300 hover:bg-ink hover:text-canvas"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </Link>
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
