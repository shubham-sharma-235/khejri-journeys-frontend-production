import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import type { Destination } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  destination: Destination;
  /** Where the card links. Destination pages are currently hidden, so callers pass e.g. a filtered journeys URL. */
  href: string;
  linkLabel?: string;
  className?: string;
  aspect?: string;
  sizes?: string;
  headingLevel?: "h2" | "h3";
};

export function DestinationCard({ destination: d, href, linkLabel, className, aspect = "aspect-[3/4]", sizes = "(min-width: 1024px) 30vw, 80vw", headingLevel: H = "h3" }: Props) {
  return (
    <article className={cn("group relative overflow-hidden bg-sand", aspect, className)}>
      <Photo
        image={d.image}
        sizes={sizes}
        className="object-cover transition-transform duration-[1.6s] ease-(--ease-premium) group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-7">
        <p className="meta text-sand">{d.region}</p>
        <H className="mt-2 font-display text-[2.4rem] leading-none text-ivory">
          <Link href={href} className="on-dark after:absolute after:inset-0" aria-label={linkLabel}>
            {d.name}
          </Link>
        </H>
        <p className="mt-3 max-h-0 max-w-xs overflow-hidden text-[0.9rem] text-ivory/85 opacity-0 transition-all duration-700 ease-(--ease-premium) group-hover:max-h-20 group-hover:opacity-100 group-focus-within:max-h-20 group-focus-within:opacity-100">
          {d.tagline}
        </p>
      </div>
    </article>
  );
}
