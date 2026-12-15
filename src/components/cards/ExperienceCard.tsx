import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

/** Image-led tile with a quiet caption underneath. */
export function ExperienceCard({ title, text, href, image, className, index }: { title: string; text?: string; href: string; image: ImageAsset; className?: string; index?: number }) {
  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
        <Photo
          image={image}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 75vw"
          className="object-cover transition-transform duration-[1.6s] ease-(--ease-premium) group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      {typeof index === "number" && <p className="meta mt-5 text-olive">{String(index + 1).padStart(2, "0")}</p>}
      <h3 className="mt-2 font-display text-[1.6rem] leading-tight text-forest">
        <Link href={href} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      {text && <p className="mt-1.5 text-[0.9rem] text-stone">{text}</p>}
    </article>
  );
}
