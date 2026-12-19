import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <Reveal>
      <div className="grid gap-5 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase md:col-span-3">
          <span className="text-accent">{index}</span> / {eyebrow}
        </p>
        <div className="md:col-span-9">
          <h2 className="font-display max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{description}</p>
          )}
        </div>
      </div>
    </Reveal>
  );
}
