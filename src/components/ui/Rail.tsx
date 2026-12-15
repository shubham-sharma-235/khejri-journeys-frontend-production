"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Horizontally scrolling, snap-aligned row with previous/next controls.
 * Works with touch, trackpad and keyboard (the list is focusable).
 */
export function Rail({ children, label, className, tone = "dark" }: { children: ReactNode; label: string; className?: string; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const btn = cn(
    "inline-flex h-12 w-12 items-center justify-center border transition-colors duration-500",
    tone === "light" ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-forest" : "border-charcoal/25 text-forest hover:bg-forest hover:text-ivory",
  );
  return (
    <div className={className}>
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={label}
        className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pr-5 pl-5 focus-visible:outline-offset-[-2px] md:gap-6 md:pr-10 md:pl-10 xl:pr-[4.5rem] xl:pl-[max(4.5rem,calc((100vw-90rem)/2+4.5rem))]"
      >
        {children}
      </ul>
      <div className="container-site mt-8 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} className={btn}>
          <svg viewBox="0 0 20 10" className="h-2.5 w-5 rotate-180" aria-hidden="true">
            <path d="M0 5h18M14 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className="sr-only">Scroll back</span>
        </button>
        <button type="button" onClick={() => scroll(1)} className={btn}>
          <svg viewBox="0 0 20 10" className="h-2.5 w-5" aria-hidden="true">
            <path d="M0 5h18M14 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className="sr-only">Scroll forward</span>
        </button>
      </div>
    </div>
  );
}
