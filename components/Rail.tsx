"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Horizontal snap-scroll rail with arrow controls.
 *
 * The rail itself is a native scroll container, so touch, trackpad, and
 * keyboard (arrow keys once focused) all work without JavaScript intervention.
 * The buttons are progressive enhancement and disable themselves at each end.
 */
export default function Rail({
  children,
  label,
  tone = "dark",
  className,
  controlsClassName,
}: {
  children: React.ReactNode;
  /** Accessible name for the scroll region. */
  label: string;
  tone?: "dark" | "light";
  className?: string;
  controlsClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const nudge = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    // Scroll by roughly one card, derived from the first child's width.
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn = cn(
    "flex h-11 w-11 items-center justify-center rounded-full border transition-colors disabled:opacity-25 disabled:cursor-not-allowed",
    tone === "light"
      ? "border-paper-50/30 text-paper-50 enabled:hover:bg-paper-50 enabled:hover:text-char"
      : "border-char/20 text-char enabled:hover:bg-char enabled:hover:text-paper-50",
  );

  return (
    <div className={className}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="rail gap-5 pb-2"
      >
        {children}
      </div>

      <div className={cn("mt-8 flex items-center gap-3", controlsClassName)}>
        <button
          type="button"
          onClick={() => nudge(-1)}
          disabled={atStart}
          aria-label="Scroll left"
          className={btn}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          disabled={atEnd}
          aria-label="Scroll right"
          className={btn}
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p
          className={cn(
            "ml-2 font-mono text-[0.625rem] uppercase tracking-label",
            tone === "light" ? "text-paper-100/45" : "text-char-400",
          )}
        >
          Drag or scroll
        </p>
      </div>
    </div>
  );
}
