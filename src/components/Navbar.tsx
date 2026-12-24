"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks, profile, socials } from "@/data/portfolio";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const linkHref = (href: string) => (isHome ? href : `/${href}`);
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
      <header
        className={`fixed inset-x-0 top-0 z-[80] border-b transition-colors duration-300 ${
          scrolled ? "border-line bg-canvas/90 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href={linkHref("#top")} className="group flex items-center gap-3">
            <span className="font-serif flex h-8 w-8 items-center justify-center border border-ink bg-ink text-base leading-none text-on-accent transition-colors duration-300 group-hover:bg-canvas group-hover:text-ink">
              H
            </span>
            <span className="font-serif text-xl leading-none tracking-tight text-ink">
              Hariom Pathak
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link, i) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={linkHref(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative pb-1 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="mr-1 text-faint">0{i + 1}</span>
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-ink transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href={linkHref("#contact")}
              className="group hidden items-center gap-1.5 border border-ink px-4 py-2 font-mono text-[10px] font-medium tracking-[0.18em] text-ink uppercase transition-colors duration-300 hover:bg-ink hover:text-canvas sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-canvas md:hidden"
            >
              <Menu className="h-4 w-4" />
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
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <span className="font-mono text-[10px] tracking-[0.22em] text-faint uppercase">
            Index
          </span>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-canvas"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav className="flex flex-1 flex-col justify-center px-5">
          {navLinks.map((link, i) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={linkHref(link.href)}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className="menu-link group flex items-baseline gap-4 border-b border-line py-5 first:border-t first:border-line"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(12px)",
                  transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
                }}
              >
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] ${
                    isActive ? "text-ink" : "text-faint"
                  }`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`font-serif text-4xl leading-none tracking-tight transition-colors ${
                    isActive ? "text-ink italic" : "text-ink group-hover:italic"
                  }`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-6">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            {profile.availability}
          </p>
          <div className="flex gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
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
