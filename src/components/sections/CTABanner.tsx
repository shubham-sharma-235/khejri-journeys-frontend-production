import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  text?: ReactNode;
  actions: ReactNode;
  image?: ImageAsset;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
  headingLevel?: "h2" | "h3";
};

/** Full-width banner with overlay typography and CTAs. Deep forest green when there is no image. */
export function CTABanner({ title, text, actions, image, eyebrow, align = "center", className, headingLevel: H = "h2" }: Props) {
  return (
    <section className={cn("on-dark relative isolate overflow-hidden bg-forest-deep text-ivory", className)}>
      {image && (
        <>
          <Photo image={image} sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-charcoal/50" aria-hidden="true" />
        </>
      )}
      <div className={cn("container-site", image ? "py-32 sm:py-44 lg:py-56" : "py-24 sm:py-32", align === "center" && "text-center")}>
        <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
          {eyebrow && <p className={cn("eyebrow mb-7 text-sand", align === "center" && "eyebrow-plain")}>{eyebrow}</p>}
          <H className="display-lg text-ivory">{title}</H>
          {text && <p className={cn("mt-7 max-w-lg text-[1.0625rem] text-ivory/85", align === "center" && "mx-auto")}>{text}</p>}
          <div className={cn("mt-11 flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div>
        </div>
      </div>
    </section>
  );
}
