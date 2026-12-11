import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Divider } from "./Ornament";

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
  /** Renders the subtitle in the italic English accent face. */
  accentSubtitle?: boolean;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className,
  accentSubtitle = false,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-3xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-5", light ? "text-gold-soft" : "text-earth/80")}>{eyebrow}</p>
      )}
      <h2 id={id} className={cn("display-section", light ? "text-ivory" : "text-forest")}>
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4",
            accentSubtitle ? "accent-italic text-[1.45rem] leading-snug" : "text-lg",
            light ? "text-ivory/75" : "text-earth",
          )}
        >
          {subtitle}
        </p>
      )}
      <Divider className={cn("mt-7", align === "center" ? "justify-center" : "justify-start")} tone={light ? "light" : "gold"} />
    </div>
  );
}
