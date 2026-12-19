"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export default function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };

    const timeout = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 30000);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <span className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
      {profile.location} — {time || "--:--"} IST
    </span>
  );
}
