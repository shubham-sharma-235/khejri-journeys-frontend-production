import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "light" | "outline-light" | "text";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-[2px] font-sans font-semibold tracking-[0.01em] whitespace-nowrap transition-[background-color,color,border-color] duration-500 ease-(--ease-premium) disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-forest text-ivory hover:bg-olive",
  secondary: "border border-charcoal/30 text-charcoal hover:border-forest hover:bg-forest hover:text-ivory bg-transparent",
  light: "bg-ivory text-forest hover:bg-sand on-dark",
  "outline-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-forest on-dark",
  text: "text-forest px-0! h-auto! rounded-none link-line",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[0.8125rem]",
  md: "h-12 px-7 text-[0.875rem]",
  lg: "h-14 px-9 text-[0.9375rem]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Small arrow that slides on hover — use inside buttons and links */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 10" aria-hidden="true" className={cn("h-2.5 w-5 transition-transform duration-500 ease-(--ease-premium) group-hover/btn:translate-x-1 group-hover:translate-x-1", className)}>
      <path d="M0 5h18M14 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", size = "md", className, children, arrow = false, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
