"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile, socials } from "@/data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);

  const toEmail = profile.email;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(toEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const buildSubject = () =>
    encodeURIComponent(`Portfolio inquiry from ${form.name || "your site"}`);
  const buildBody = () =>
    encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);

  const openGmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      toEmail
    )}&su=${buildSubject()}&body=${buildBody()}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  const openMailApp = () => {
    window.location.href = `mailto:${toEmail}?subject=${buildSubject()}&body=${buildBody()}`;
  };

  const onSubmitGmail = (e: FormEvent) => {
    e.preventDefault();
    openGmail();
  };

  const inputClass =
    "mt-2 w-full border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 text-sm text-ink transition-colors placeholder:text-faint focus:border-ink focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something <span className="italic">great</span>.
            </>
          }
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="space-y-9">
              <p className="max-w-md text-base leading-relaxed text-muted">
                Have an internship, a freelance idea, or just want to talk Next.js? My inbox is
                always open.
              </p>

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">
                  Email me at
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${toEmail}`}
                    className="link-sweep font-serif text-2xl tracking-tight break-all text-ink italic transition-colors hover:text-accent sm:text-3xl"
                  >
                    {toEmail}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-canvas"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      toEmail
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.18em] text-on-accent uppercase transition-colors duration-300 hover:bg-canvas hover:text-ink"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open in Gmail
                  </a>
                  <a
                    href={`mailto:${toEmail}`}
                    className="group inline-flex items-center gap-2 border border-ink px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.18em] text-ink uppercase transition-colors duration-300 hover:bg-ink hover:text-canvas"
                  >
                    Mail app
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="border-t border-ink pt-7">
                <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-faint uppercase">
                  Elsewhere
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-sweep inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={onSubmitGmail}
              className="border border-ink bg-surface p-6 sm:p-8 lg:p-10"
            >
              <div className="border-b border-line pb-6">
                <p className="font-serif text-3xl text-ink sm:text-4xl">Send a message</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-faint">
                  This opens Gmail with your message pre-filled to {toEmail}.
                </p>
              </div>

              <div className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="group">
                    <label
                      htmlFor="name"
                      className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase transition-colors group-focus-within:text-ink"
                    >
                      Your name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Doe"
                      className={inputClass}
                    />
                  </div>
                  <div className="group">
                    <label
                      htmlFor="email"
                      className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase transition-colors group-focus-within:text-ink"
                    >
                      Your email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="group">
                  <label
                    htmlFor="message"
                    className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase transition-colors group-focus-within:text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project, timeline and goals…"
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 border border-ink bg-ink px-6 py-3.5 font-mono text-[10px] font-medium tracking-[0.2em] text-on-accent uppercase transition-colors duration-300 hover:bg-canvas hover:text-ink"
                >
                  Send via Gmail
                  <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={openMailApp}
                  className="w-full text-center font-mono text-[10px] tracking-[0.16em] text-faint uppercase underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                >
                  or use default mail app instead
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
