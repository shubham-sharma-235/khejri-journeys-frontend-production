"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { mainNav, overlayHeaderRoutes, type NavItem } from "@/config/site";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

function isActive(pathname: string, href: string) {
  const path = href.split("?")[0];
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

function NavLink({ item, pathname, transparent }: { item: NavItem; pathname: string; transparent: boolean }) {
  const active = isActive(pathname, item.href);
  return (
    <li className="group relative">
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className="relative inline-flex items-center py-3 text-[0.8125rem] font-semibold tracking-[0.04em]"
      >
        {item.label}
        <span
          className={cn(
            "absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-(--ease-premium) group-hover:scale-x-100",
            active ? "scale-x-100" : "scale-x-0",
          )}
          aria-hidden="true"
        />
      </Link>
      {item.children && (
        <div className="invisible absolute top-full left-0 w-60 translate-y-1 pt-2 opacity-0 transition-all duration-400 ease-(--ease-premium) group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          <ul className={cn("border border-line bg-ivory py-3 text-charcoal shadow-soft", transparent && "border-transparent")}>
            {item.children.map((child) => (
              <li key={child.href}>
                <Link href={child.href} className="block px-5 py-2 text-[0.875rem] transition-colors hover:bg-sand/50 hover:text-forest focus-visible:bg-sand/50">
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const overlay = overlayHeaderRoutes.some((r) => r.test(pathname));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = overlay && !scrolled;
  const [left, right] = [mainNav.slice(0, 2), mainNav.slice(2)];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-700 ease-(--ease-premium) print:hidden",
        transparent
          ? "on-dark border-b border-ivory/15 bg-gradient-to-b from-charcoal/40 to-transparent text-ivory"
          : "border-b border-line/80 bg-ivory/95 text-charcoal backdrop-blur-md",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:grid lg:h-[5.75rem] lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {left.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} transparent={transparent} />
            ))}
          </ul>
        </nav>

        <Logo tone={transparent ? "light" : "dark"} stacked />

        <div className="flex items-center justify-end gap-3 lg:gap-7">
          <ul className="hidden items-center gap-9 lg:flex" aria-label="Secondary">
            {right.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} transparent={transparent} />
            ))}
          </ul>
          <WhatsAppButton
            iconOnly
            fallback="hide"
            ariaLabel="Chat on WhatsApp (opens in a new tab)"
            className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
          />
          <span className="hidden sm:block">
            <ButtonLink href="/plan-your-trip" size="sm" variant={transparent ? "outline-light" : "primary"}>
              Plan Your Trip
            </ButtonLink>
          </span>
          <MobileNav transparent={transparent} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
