import type { CSSProperties } from "react";
import { marqueeItems } from "@/data/portfolio";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="border-y border-ink bg-surface py-4">
      <div className="marquee overflow-hidden">
        <div
          className="marquee-track"
          style={{ "--marquee-duration": "52s" } as CSSProperties}
        >
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= marqueeItems.length}
              className="flex shrink-0 items-center gap-6 px-6"
            >
              <span className="font-serif text-xl text-ink italic sm:text-2xl">{item}</span>
              <span aria-hidden className="h-1 w-1 shrink-0 rotate-45 bg-ink/40" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
