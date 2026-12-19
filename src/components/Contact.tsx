"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile, socials } from "@/data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const toEmail = profile.email;
  const phone = (profile as { phone?: string }).phone ?? "";
  const phoneDisplay = (profile as { phoneDisplay?: string }).phoneDisplay ?? phone;
  const whatsappNumber = phone.replace(/[^0-9]/g, "");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(toEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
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
    "mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink transition-colors placeholder:text-faint focus:border-accent focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="font-serif font-normal text-accent italic">great</span>.
            </>
          }
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="space-y-8">
              <p className="max-w-md text-base leading-relaxed text-muted">
                Have an internship, a freelance idea, or just want to talk Next.js? My inbox is
                always open — I usually reply within a day.
              </p>

              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
                  Email me at
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${toEmail}`}
                    className="link-sweep font-display text-xl font-semibold tracking-tight break-all text-ink transition-colors hover:text-accent sm:text-2xl"
                  >
                    {toEmail}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink/5"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                <p
                  className={`mt-2 font-mono text-[10px] tracking-[0.16em] uppercase ${
                    copied ? "text-emerald" : "text-faint"
                  }`}
                >
                  {copied ? "Copied to clipboard" : "Click the icon to copy"}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      toEmail
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4" />
                    Open in Gmail
                  </a>
                  <a
                    href={`mailto:${toEmail}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 active:scale-[0.98]"
                  >
                    Mail app
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              {phone && (
                <div className="border-t border-line pt-7">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
                    Phone / WhatsApp
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={`tel:${phone}`}
                      className="link-sweep font-display text-lg font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={copyPhone}
                      aria-label="Copy phone number"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink/5"
                    >
                      {copiedPhone ? (
                        <Check className="h-3.5 w-3.5 text-emerald" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <p
                    className={`mt-2 font-mono text-[10px] tracking-[0.16em] uppercase ${
                      copiedPhone ? "text-emerald" : "text-faint"
                    }`}
                  >
                    {copiedPhone ? "Number copied" : "Click the icon to copy"}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover active:scale-[0.98]"
                    >
                      <Phone className="h-4 w-4" />
                      Call me
                    </a>
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        "Hi Hariom! I saw your portfolio and want to connect."
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <div className="border-t border-line pt-7">
                <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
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
              className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8 lg:p-10"
            >
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Send a message
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-faint">
                  This opens Gmail with your message pre-filled to {toEmail}.
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase"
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
                  <div>
                    <label
                      htmlFor="email"
                      className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase"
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
                <div>
                  <label
                    htmlFor="message"
                    className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase"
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
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover active:scale-[0.99]"
                >
                  Send via Gmail
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={openMailApp}
                  className="w-full text-center font-mono text-[10px] tracking-[0.16em] text-faint uppercase transition-colors hover:text-ink"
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
