import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  image: ImageAsset;
  title: ReactNode;
  eyebrow?: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** Content above the title, e.g. breadcrumbs */
  top?: ReactNode;
  /** Extra content under the actions */
  footer?: ReactNode;
  /** Small caption in the corner, e.g. the photo's location */
  caption?: ReactNode;
  size?: "full" | "large" | "medium";
  className?: string;
};

/**
 * Full-bleed photographic hero with a slow settle-in zoom. The image is
 * preloaded (LCP) and fills a fixed box, so nothing shifts while it loads.
 */
export function HeroBanner({ image, title, eyebrow, intro, actions, top, footer, caption, size = "large", className }: Props) {
  return (
    <section
      className={cn(
        "on-dark relative isolate flex items-end overflow-hidden bg-forest-deep text-ivory",
        size === "full" && "min-h-[100svh]",
        size === "large" && "min-h-[82svh] lg:min-h-[88svh]",
        size === "medium" && "min-h-[64svh] lg:min-h-[70svh]",
        className,
      )}
    >
      <div className="hero-zoom absolute inset-0 -z-20">
        <Photo image={image} preload sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/40" aria-hidden="true" />
      <div className="container-site w-full pt-40 pb-16 sm:pb-20 lg:pb-24">
        {top && <div className="mb-10">{top}</div>}
        <div className="max-w-4xl">
          {eyebrow && <p className="eyebrow mb-7 text-sand">{eyebrow}</p>}
          <h1 className={cn("text-ivory", size === "full" ? "display-xl" : "display-lg")}>{title}</h1>
          {intro && <div className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-ivory/85">{intro}</div>}
          {actions && <div className="mt-10 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {footer}
      </div>
      {caption && <p className="meta absolute right-5 bottom-6 hidden text-ivory/70 md:block lg:right-[4.5rem]">{caption}</p>}
    </section>
  );
}
