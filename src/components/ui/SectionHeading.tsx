import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  tone?: "dark" | "light";
  size?: "lg" | "md";
  className?: string;
  action?: ReactNode;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", as: Tag = "h2", tone = "dark", size = "lg", className, action, id }: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className={cn("eyebrow mb-6", tone === "light" && "text-sage", align === "center" && "eyebrow-plain")}>{eyebrow}</p>}
        <Tag id={id} className={cn(size === "lg" ? "display-lg" : "display-md", tone === "light" ? "text-ivory" : "text-forest")}>
          {title}
        </Tag>
        {intro && (
          <div className={cn("mt-6 max-w-xl text-[1rem] leading-relaxed", align === "center" && "mx-auto", tone === "light" ? "text-ivory/80" : "text-stone")}>
            {intro}
          </div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
