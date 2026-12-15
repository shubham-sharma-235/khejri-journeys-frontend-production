import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PackageCard } from "@/components/cards/PackageCard";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { ExperienceCard } from "@/components/cards/ExperienceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Rail } from "@/components/ui/Rail";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { img } from "@/data/images";
import { getFeaturedPackages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { homeExperiences } from "@/data/experiences";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Khejri Journeys — Private Rajasthan & India Tours from Jaipur",
  absoluteTitle: true,
  description:
    "Private, customised India tours for international travellers, planned by a Jaipur-based travel agency. Rajasthan journeys, the Golden Triangle, heritage stays and local experiences.",
  path: "/",
});

/** Places shown on the homepage rail. Cards link to journeys through each place (destination pages are hidden for now). */
const featuredPlaces = ["udaipur", "jaipur", "jodhpur", "jaisalmer", "agra", "ranthambore", "varanasi", "kerala"];

const principles = [
  { title: "Rooted locally", text: "We live in Rajasthan. Every suggestion comes from first-hand knowledge." },
  { title: "Entirely private", text: "Your own car, driver and guides — never a group tour." },
  { title: "Made for you", text: "Routes, hotels and pace shaped around the way you travel." },
  { title: "Always reachable", text: "One point of contact, on WhatsApp, from first message to farewell." },
];

export default function HomePage() {
  const featured = getFeaturedPackages(4);
  const places = featuredPlaces.map((s) => destinations.find((d) => d.slug === s)!).filter(Boolean);
  const intro = img("home-intro");
  const detail = img("home-intro-detail");

  return (
    <>
      {/* Hero */}
      <HeroBanner
        size="full"
        image={img("home-hero")}
        eyebrow="Private journeys from Jaipur"
        caption="Lake Pichola, Udaipur"
        title={
          <>
            India, beyond
            <br />
            <span className="italic">the ordinary.</span>
          </>
        }
        intro="Discover the colours, cultures and timeless stories of India through thoughtfully curated journeys."
        actions={
          <>
            <ButtonLink href="/packages" variant="light" size="lg" arrow>
              Explore Journeys
            </ButtonLink>
            <ButtonLink href="/plan-your-trip" variant="outline-light" size="lg">
              Plan Your Trip
            </ButtonLink>
          </>
        }
        footer={
          <a href="#discover" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/75 sm:flex">
            <span className="relative block h-14 w-px overflow-hidden bg-ivory/25" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.4s_ease-in-out_infinite] bg-ivory motion-reduce:animate-none" />
            </span>
            <span className="sr-only">Scroll to the next section</span>
          </a>
        }
      />

      {/* Introduction — a single editorial statement */}
      <section id="discover" className="scroll-mt-20 py-28 lg:py-44" aria-labelledby="intro-heading">
        <div className="container-site">
          <Reveal className="mx-auto max-w-5xl text-center">
            <p className="eyebrow eyebrow-plain">Journeys rooted in discovery</p>
            <h2 id="intro-heading" className="display-md mt-8 text-forest">
              We are a small team in Jaipur designing private journeys through Rajasthan and beyond — <span className="italic text-olive">unhurried, personal</span>, and shaped by the people who know these places best.
            </h2>
            <ButtonLink href="/about" variant="text" className="mt-10" arrow>
              Discover our story
            </ButtonLink>
          </Reveal>

          <div className="mt-20 grid items-end gap-6 md:grid-cols-12 lg:mt-28">
            <Reveal className="relative aspect-[4/5] overflow-hidden bg-sand md:col-span-6 lg:col-span-5 lg:col-start-2">
              <Photo image={intro} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.12} className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-8">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand md:mb-24">
                <Photo image={detail} sizes="(min-width: 768px) 35vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-5 max-w-xs text-[0.875rem] text-stone">
                From palace courtyards to the workshops of Jaipur&rsquo;s artisans — India, seen with a local&rsquo;s eye.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Signature journeys */}
      <section className="bg-sand/40 py-28 lg:py-40" aria-labelledby="packages-heading">
        <div className="container-site">
          <SectionHeading
            id="packages-heading"
            eyebrow="Signature journeys"
            title="Find your next journey"
            intro="Sample itineraries to inspire you — each one shaped around your dates, pace and style."
            action={
              <ButtonLink href="/packages" variant="secondary" arrow>
                View all journeys
              </ButtonLink>
            }
          />
          <ul className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-12">
            {featured.map((p, i) => (
              <Reveal
                as="li"
                key={p.slug}
                delay={(i % 2) * 0.1}
                className={cn(i % 4 === 0 && "md:col-span-7", i % 4 === 1 && "md:col-span-5 md:mt-32", i % 4 === 2 && "md:col-span-5 md:-mt-20", i % 4 === 3 && "md:col-span-7 md:mt-12")}
              >
                <PackageCard
                  pkg={p}
                  aspect={i % 4 === 0 || i % 4 === 3 ? "aspect-[5/4]" : "aspect-[4/5]"}
                  sizes={i % 4 === 0 || i % 4 === 3 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Places */}
      <section className="on-dark bg-forest-deep py-28 text-ivory lg:py-40" aria-labelledby="places-heading">
        <div className="container-site">
          <SectionHeading id="places-heading" tone="light" eyebrow="Places" title="Places that stay with you" intro="Desert forts, lake palaces and sacred rivers — the places our journeys are made of." />
        </div>
        <Rail label="Destinations" tone="light" className="mt-16">
          {places.map((d) => (
            <li key={d.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[30%]">
              <DestinationCard destination={d} href={`/packages?destination=${d.slug}`} linkLabel={`Journeys through ${d.name}`} />
            </li>
          ))}
        </Rail>
      </section>

      {/* Experiences */}
      <section className="py-28 lg:py-40" aria-labelledby="experiences-heading">
        <div className="container-site">
          <SectionHeading
            id="experiences-heading"
            eyebrow="Experiences"
            title="Experience India differently"
            action={
              <ButtonLink href="/plan-your-trip" variant="text" arrow>
                Shape your journey
              </ButtonLink>
            }
          />
          <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {homeExperiences.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 0.08} className={cn(i % 2 === 1 && "lg:mt-20")}>
                <ExperienceCard {...e} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Khejri Journeys */}
      <section className="border-t border-line py-24 lg:py-32" aria-labelledby="why-heading">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Why Khejri Journeys</p>
            <h2 id="why-heading" className="display-md mt-6 text-forest">
              Travel with a local perspective
            </h2>
          </div>
          <ol className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t border-line pt-6">
                <p className="meta text-olive">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-[1.65rem] text-forest">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-stone">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials (hidden in production until verified reviews exist) */}
      <TestimonialsSection />

      {/* Final conversion */}
      <CTABanner
        image={img("banner-custom")}
        eyebrow="Your journey, your way"
        title={
          <>
            India is waiting
            <br />
            <span className="italic">to be explored.</span>
          </>
        }
        text="Tell us where you dream of going. We'll help you plan the journey."
        actions={
          <>
            <ButtonLink href="/plan-your-trip" variant="light" size="lg" arrow>
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" size="lg" label="Connect on WhatsApp" />
          </>
        }
      />
    </>
  );
}
