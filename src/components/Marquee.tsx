import type { CSSProperties } from "react";
import { marqueeItems } from "@/data/portfolio";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee overflow-hidden py-2">
      <div className="-mx-8 -rotate-[1.2deg] border-y-2 border-ink bg-neon py-3.5 text-on-neon">
        <div
          className="marquee-track"
          style={{ "--marquee-duration": "38s" } as CSSProperties}
        >
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= marqueeItems.length}
              className="flex shrink-0 items-center gap-7 px-7"
            >
              <span className="font-mono text-xs font-bold tracking-[0.18em] uppercase">
                {item}
              </span>
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-on-neon" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
