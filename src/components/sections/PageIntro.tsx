import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Crumb } from "@/lib/seo";

/** Plain (non-photographic) page header for utility pages: contact, FAQ, legal. */
export function PageIntro({ title, intro, crumbs, eyebrow, children }: { title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; eyebrow?: string; children?: ReactNode }) {
  return (
    <section className="bg-ivory pt-32 pb-14 sm:pt-44 lg:pb-20">
      <div className="container-site">
        <Breadcrumbs items={crumbs} />
        <div className="mt-12 max-w-4xl">
          {eyebrow && <p className="eyebrow mb-7">{eyebrow}</p>}
          <h1 className="display-lg text-forest">{title}</h1>
          {intro && <div className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-stone">{intro}</div>}
          {children}
        </div>
      </div>
    </section>
  );
}
