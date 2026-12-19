import type { CSSProperties } from "react";
import { marqueeItems } from "@/data/portfolio";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee border-y border-line bg-elevated py-3.5">
      <div
        className="marquee-track"
        style={{ "--marquee-duration": "42s" } as CSSProperties}
      >
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            aria-hidden={i >= marqueeItems.length}
            className="flex shrink-0 items-center gap-7 px-7"
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              {item}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent/60" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
