import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
}) {
  return (
    <Reveal>
      <div className="border-t border-ink pt-5">
        <p className="flex items-center gap-3 font-mono text-[10px] font-medium tracking-[0.22em] text-faint uppercase">
          <span className="text-ink">({index})</span>
          <span aria-hidden className="h-px w-8 bg-line" />
          {eyebrow}
        </p>
        <h2 className="font-serif mt-6 max-w-4xl text-4xl leading-[1.02] tracking-[-0.015em] text-ink sm:text-5xl lg:text-[4.1rem]">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
