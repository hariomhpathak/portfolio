"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks, profile, socials } from "@/data/portfolio";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(sectionIds.find((id) => visible.has(id)) ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-6">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-2 px-3 py-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:px-4 ${
            scrolled
              ? "border-ink bg-canvas/90 shadow-[4px_4px_0_0_var(--shadow-hard)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 pl-1">
            <span className="font-display flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-inverse text-[13px] font-bold text-on-inverse transition-transform duration-300 group-hover:-rotate-6">
              HP
            </span>
            <span className="font-display hidden text-sm font-semibold tracking-tight text-ink sm:block">
              Hariom Pathak
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 rounded-full border-2 border-ink bg-surface p-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300 lg:px-4 ${
                    isActive
                      ? "bg-accent text-on-accent"
                      : "text-muted hover:bg-neon hover:text-on-neon"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="btn-pop group hidden items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-4 py-2 text-[13px] font-bold text-on-accent sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink transition-colors hover:bg-neon hover:text-on-neon md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[110] flex flex-col bg-canvas transition-[opacity,transform] duration-300 ease-out md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <span className="font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            Menu
          </span>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink transition-colors hover:bg-neon hover:text-on-neon"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-0 px-6">
          {navLinks.map((link, i) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className="menu-link group flex items-baseline gap-4 border-b border-line py-4"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(14px)",
                  transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
                }}
              >
                <span
                  className={`font-serif text-lg italic transition-colors ${
                    isActive ? "text-accent" : "text-accent/70"
                  }`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`font-display text-4xl font-bold tracking-tight transition-colors group-hover:text-accent ${
                    isActive ? "text-accent" : "text-ink"
                  }`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-between gap-4 px-6 pb-10">
          <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
            {profile.availability}
          </p>
          <div className="flex gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
