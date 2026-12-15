import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Arrow } from "@/components/ui/Button";
import { categoryLabels } from "@/data/packages";
import type { TravelPackage } from "@/types/travel";
import { cn, sizes as sizesFor } from "@/lib/utils";

type Props = {
  pkg: TravelPackage;
  className?: string;
  /** Tailwind aspect class for the photo */
  aspect?: string;
  sizes?: string;
  headingLevel?: "h2" | "h3";
  /** Show the short summary under the title */
  summary?: boolean;
};

/** Editorial journey card: photo, a single line of meta, serif title. */
export function PackageCard({ pkg, className, aspect = "aspect-[4/5]", sizes, headingLevel: H = "h3", summary = true }: Props) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className={cn("relative overflow-hidden bg-sand", aspect)}>
        <Photo
          image={pkg.heroImage}
          sizes={sizes ?? sizesFor({ base: "100vw", md: "50vw", lg: "33vw" })}
          className="object-cover transition-transform duration-[1.6s] ease-(--ease-premium) group-hover:scale-[1.035] motion-reduce:transition-none"
        />
        <span className="meta absolute top-4 left-4 bg-ivory/92 px-2.5 py-1.5 text-forest">{pkg.days} days</span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <p className="meta text-olive">
          {categoryLabels[pkg.primaryCategory]} <span className="mx-1.5 text-line">/</span> {pkg.route.join(" · ")}
        </p>
        <H className="mt-3 font-display text-[1.9rem] leading-[1.05] text-forest">
          <Link
            href={`/packages/${pkg.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-olive"
          >
            {pkg.name}
          </Link>
        </H>
        {summary && <p className="mt-3 line-clamp-2 max-w-md text-[0.9375rem] text-stone">{pkg.summary}</p>}
        <span className="mt-5 inline-flex items-center gap-2.5 text-[0.8125rem] font-semibold text-forest" aria-hidden="true">
          Explore journey <Arrow />
        </span>
      </div>
    </article>
  );
}
