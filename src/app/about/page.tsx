import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { KhejriMark } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Story — A Jaipur-Based Travel Agency",
  description:
    "Khejri Journeys is a Jaipur-based travel agency planning private, personalised journeys through Rajasthan and India with a local perspective.",
  path: "/about",
  image: img("about-hero"),
});

/*
 * NOTE: No founder names, founding year, history or achievements are stated
 * here. Add verified details once confirmed.
 */

const steps = [
  ["Listen", "Tell us your dates, interests, travel style — and anything you'd rather avoid."],
  ["Design", "We suggest a route, hotels and experiences, with a clear personalised quotation."],
  ["Refine", "We adjust it together until it feels right. No obligation until you confirm."],
  ["Travel", "Your driver and guides take care of the details. We stay close throughout."],
];

export default function AboutPage() {
  const story = img("about-story");
  const approach = img("about-approach");
  return (
    <>
      <HeroBanner
        image={img("about-hero")}
        top={<Breadcrumbs items={[{ name: "Our Story", href: "/about" }]} tone="light" />}
        eyebrow="Our story"
        title={
          <>
            Rooted in Rajasthan.
            <br />
            <span className="italic">Inspired by India.</span>
          </>
        }
      />

      <section className="py-28 lg:py-40" aria-labelledby="story-heading">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <KhejriMark className="h-10 w-10 text-olive" />
            <h2 id="story-heading" className="display-md mt-8 text-forest">
              Named after a tree that <span className="italic">holds the desert together.</span>
            </h2>
            <div className="mt-8 space-y-4 text-[1rem] leading-relaxed text-stone">
              <p>
                The khejri is Rajasthan&rsquo;s state tree. It grows where little else will — its deep roots hold the soil, and its canopy
                gives shade to travellers, animals and villages alike.
              </p>
              <p>
                That is how we want to work: deeply rooted in Rajasthan, generous with what we know, and quietly dependable for everyone who
                travels with us. From our home in Jaipur, we plan private journeys across Rajasthan and India.
              </p>
            </div>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-6 lg:col-start-7">
            <Photo image={story} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-sand/40 py-28 lg:py-36" aria-labelledby="approach-heading">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">How we work</p>
            <h2 id="approach-heading" className="display-md mt-6 text-forest">
              Four steps to a journey that is yours
            </h2>
            <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden bg-sand lg:block">
              <Photo image={approach} sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-line py-9 last:border-b">
                <span className="font-display text-[2.5rem] leading-none text-olive italic">{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.9rem] leading-none text-forest">{t}</h3>
                  <p className="mt-3 max-w-md text-stone">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner
        eyebrow="Begin"
        title={
          <>
            Let&rsquo;s plan something <span className="italic">meaningful.</span>
          </>
        }
        text="Tell us a little about the journey you're imagining."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg" arrow>
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" fallback="hide" />
          </>
        }
      />
    </>
  );
}
