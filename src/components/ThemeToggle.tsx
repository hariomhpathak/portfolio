"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    root.classList.add("theme-switching");
    root.setAttribute("data-theme", next);

    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }

    window.setTimeout(() => root.classList.remove("theme-switching"), 450);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 ${className}`}
    >
      {theme === "dark" ? (
        <Sun className="h-[18px] w-[18px] transition-transform duration-500 ease-out" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-500 ease-out" />
      )}
    </button>
  );
}
