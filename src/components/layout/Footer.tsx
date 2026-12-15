import Link from "next/link";
import { cacheLife } from "next/cache";
import { KhejriMark } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { CookieSettingsButton } from "@/components/analytics/ConsentBanner";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { DevNote } from "@/components/ui/DevNote";
import { contactConfig, telHref } from "@/config/contact";
import { footerNav, siteConfig } from "@/config/site";
import { packages } from "@/data/packages";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "text-ivory/75 transition-colors duration-300 hover:text-white";

export function Footer() {
  const { social } = contactConfig;
  const journeys = packages.filter((p) => p.featured);

  return (
    <footer className="on-dark bg-forest-deep text-ivory print:hidden">
      <div className="container-site pt-24 pb-10 lg:pt-32">
        {/* Signature line */}
        <div className="flex flex-col gap-10 border-b border-ivory/15 pb-20 lg:flex-row lg:items-end lg:justify-between">
          <p className="display-lg max-w-3xl text-ivory">
            Thoughtfully curated.
            <br />
            <span className="italic text-sage">Authentically Indian.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/plan-your-trip" variant="light" arrow>
              Plan Your Trip
            </ButtonLink>
            <WhatsAppButton variant="outline-light" label="WhatsApp" fallback="hide" />
          </div>
        </div>

        <div className="grid gap-14 pt-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Khejri Journeys — home">
              <KhejriMark className="h-9 w-9 text-sage" />
              <span className="font-display text-2xl">Khejri Journeys</span>
            </Link>
            <p className="mt-5 max-w-xs text-[0.9rem] text-ivory/70">
              A Jaipur-based travel agency creating private, personalised journeys through Rajasthan and India.
            </p>
            {(social.instagram || social.facebook) && (
              <div className="mt-6 flex gap-2">
                {social.instagram && (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 transition-colors hover:bg-ivory hover:text-forest">
                    <InstagramIcon className="h-[17px] w-[17px]" />
                    <span className="sr-only">Instagram (opens in a new tab)</span>
                  </a>
                )}
                {social.facebook && (
                  <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 transition-colors hover:bg-ivory hover:text-forest">
                    <FacebookIcon className="h-[17px] w-[17px]" />
                    <span className="sr-only">Facebook (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
            {!social.instagram && !social.facebook && <DevNote className="mt-5">Social links hidden until configured.</DevNote>}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 lg:col-span-5">
            <div>
              <h2 className="meta text-sage">Journeys</h2>
              <ul className="mt-6 space-y-3 text-[0.9rem]">
                {journeys.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/packages/${p.slug}`} className={linkClass}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="meta text-sage">Explore</h2>
              <ul className="mt-6 space-y-3 text-[0.9rem]">
                {footerNav.explore.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="meta text-sage">Contact</h2>
            <ul className="mt-6 space-y-3 text-[0.9rem]">
              <li className="text-ivory/75">
                <address className="not-italic">
                  {contactConfig.streetAddress && (
                    <>
                      {contactConfig.streetAddress}
                      <br />
                    </>
                  )}
                  Jaipur, Rajasthan, India
                </address>
              </li>
              {contactConfig.phone && (
                <li>
                  <TrackedContactLink kind="phone" href={telHref(contactConfig.phone)} className={linkClass}>
                    {contactConfig.phone}
                  </TrackedContactLink>
                </li>
              )}
              {contactConfig.email && (
                <li>
                  <TrackedContactLink kind="email" href={`mailto:${contactConfig.email}`} className={`${linkClass} break-all`}>
                    {contactConfig.email}
                  </TrackedContactLink>
                </li>
              )}
            </ul>
            {(!contactConfig.phone || !contactConfig.email) && <DevNote className="mt-4">Phone/email hidden until configured.</DevNote>}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-ivory/15 pt-8 text-[0.78rem] text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="transition-colors hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
