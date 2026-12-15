import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Khejri tree mark — a wide, umbrella-shaped canopy over a slender trunk,
 * after the khejri (Prosopis cineraria), Rajasthan's state tree.
 * Replace with the final logo artwork when available.
 */
export function KhejriMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} fill="none">
      <path
        d="M7 20.5c2.2-5.6 9-9 17-9s14.8 3.4 17 9c-3.3 1.6-7.6 1.2-10.6-.4-1.9 1.7-4.1 2.3-6.4 2.3s-4.5-.6-6.4-2.3c-3 1.6-7.3 2-10.6.4Z"
        fill="currentColor"
      />
      <path d="M24 22.5v17.5M24 27.5l-5.5-4.6M24 25.6l6.2-4.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M12 40.2h24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

/** Wordmark: mark + name, with a small "Jaipur" line on larger screens. */
export function Logo({ tone = "dark", className, onClick, stacked = false }: { tone?: "dark" | "light"; className?: string; onClick?: () => void; stacked?: boolean }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-2.5", stacked && "lg:flex-col lg:gap-1", tone === "light" ? "text-ivory" : "text-forest", className)}
      aria-label="Khejri Journeys — home"
    >
      <KhejriMark className={cn("h-8 w-8 shrink-0 transition-transform duration-700 ease-(--ease-premium) group-hover:-translate-y-0.5", stacked && "lg:h-7 lg:w-7")} />
      <span className={cn("flex flex-col leading-none", stacked && "lg:items-center")}>
        <span className="font-display text-[1.4rem] font-medium tracking-[0.01em] whitespace-nowrap">Khejri Journeys</span>
        <span className={cn("meta mt-1.5 hidden text-[0.56rem] tracking-[0.32em] min-[400px]:block", tone === "light" ? "text-ivory/75" : "text-stone")}>Jaipur · India</span>
      </span>
    </Link>
  );
}
