import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { PackageCard } from "@/components/cards/PackageCard";
import { ImageGallery } from "@/components/packages/ImageGallery";
import { ItineraryAccordion } from "@/components/packages/ItineraryAccordion";
import { StickyEnquiryBar } from "@/components/packages/StickyEnquiryBar";
import { PackageEnquiryForm } from "@/components/forms/PackageEnquiryForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Arrow } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { SetWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { TrackPackageView } from "@/components/analytics/TrackView";
import { JsonLd } from "@/components/seo/JsonLd";
import { categoryLabels, durationLabel, getPackage, getRelatedPackages, packages } from "@/data/packages";
import { buildMetadata, touristTripJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return buildMetadata({ title: "Journey not found", description: "This journey could not be found.", path: `/packages/${slug}`, noIndex: true });
  return buildMetadata({
    title: `${pkg.name} — ${durationLabel(pkg)} Private Tour`,
    description: `${pkg.summary} ${pkg.route.join(", ")}. Customisable private itinerary — request a personalised quote.`,
    path: `/packages/${pkg.slug}`,
    image: pkg.heroImage.remote ? undefined : pkg.heroImage,
  });
}

export default async function PackageDetailPage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const related = getRelatedPackages(pkg, 3);
  const context = { kind: "package" as const, name: pkg.name, slug: pkg.slug };

  const facts = [
    { label: "Duration", value: durationLabel(pkg) },
    { label: "Route", value: pkg.route.join(" · ") },
    { label: "Style", value: "Private, with car and driver" },
    { label: "Pricing", value: "On request" },
  ];

  return (
    <>
      <SetWhatsAppContext context={context} hasStickyBar />
      <TrackPackageView slug={pkg.slug} />
      <JsonLd data={touristTripJsonLd(pkg)} />

      <HeroBanner
        size="large"
        image={pkg.heroImage}
        top={
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Journeys", href: "/packages" },
              { name: pkg.name, href: `/packages/${pkg.slug}` },
            ]}
          />
        }
        eyebrow={categoryLabels[pkg.primaryCategory]}
        title={pkg.name}
        intro={pkg.tagline}
        footer={
          <dl className="mt-14 grid max-w-5xl grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/20 pt-7 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="meta text-sand">{f.label}</dt>
                <dd className="mt-2 text-[0.9375rem] text-ivory">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="container-site grid gap-20 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <div className="space-y-24 lg:col-span-7">
          <section aria-labelledby="overview-heading">
            <p className="eyebrow">The journey</p>
            <h2 id="overview-heading" className="display-md mt-6 text-forest">
              {pkg.summary}
            </h2>
            <div className="mt-8 space-y-4 text-[1rem] leading-relaxed text-stone">
              {pkg.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {pkg.highlights.map((h, i) => (
                <li key={h} className="flex gap-4 border-t border-line py-4 text-[0.9375rem]">
                  <span className="meta mt-1 text-olive">{String(i + 1).padStart(2, "0")}</span>
                  {h}
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Photo gallery">
            <ImageGallery images={pkg.gallery} title={pkg.name} />
          </section>

          <section aria-labelledby="itinerary-heading">
            <p className="eyebrow">Day by day</p>
            <h2 id="itinerary-heading" className="display-md mt-6 text-forest">
              A suggested itinerary
            </h2>
            <p className="mt-4 max-w-lg text-stone">A sample pace — every day can be adjusted to suit you.</p>
            <div className="mt-10">
              <ItineraryAccordion days={pkg.itinerary} />
            </div>
          </section>

          <section aria-labelledby="inclusions-heading" className="grid gap-12 sm:grid-cols-2">
            <div>
              <h2 id="inclusions-heading" className="font-display text-[1.9rem] text-forest">
                Typically included
              </h2>
              <ul className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
                {pkg.inclusions.map((i) => (
                  <li key={i} className="py-3">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[1.9rem] text-forest">Not included</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem] text-stone">
                {pkg.exclusions.map((i) => (
                  <li key={i} className="py-3">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[0.8125rem] text-stone sm:col-span-2">
              This is a sample journey, not a fixed departure. Final inclusions and pricing are confirmed in your personalised quotation.
            </p>
          </section>
        </div>

        <aside id="enquire" className="scroll-mt-28 lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9" aria-labelledby="enquire-heading">
          <div className="border border-line bg-white p-7 sm:p-9 lg:sticky lg:top-32">
            <p className="meta text-olive">Customisable itinerary</p>
            <h2 id="enquire-heading" className="mt-3 font-display text-[2.1rem] text-forest">
              Request a quote
            </h2>
            <div className="mt-7">
              <PackageEnquiryForm packageName={pkg.name} packageSlug={pkg.slug} />
            </div>
            <div className="mt-7 border-t border-line pt-7">
              <WhatsAppButton context={context} label="Ask on WhatsApp" variant="secondary" className="w-full" />
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-sand/40 py-24 lg:py-32" aria-labelledby="related-heading">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2 id="related-heading" className="display-md mt-6 text-forest">
                  Related journeys
                </h2>
              </div>
              <Link href="/packages" className="group inline-flex items-center gap-2.5 text-[0.875rem] font-semibold text-forest">
                <span className="link-line">All journeys</span> <Arrow />
              </Link>
            </div>
            <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PackageCard pkg={p} summary={false} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="h-20 lg:hidden" aria-hidden="true" />
      <StickyEnquiryBar context={context} label={pkg.name} />
    </>
  );
}
