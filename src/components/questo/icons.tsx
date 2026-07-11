"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { toFa } from "@/lib/data";

/**
 * ۵-star rating row (with Persian number for fractional rating if requested).
 */
export function Stars({
  rating,
  size = 14,
  className,
  showNumber = false,
}: {
  rating: number;
  size?: number;
  className?: string;
  showNumber?: boolean;
}) {
  const full = Math.round(rating);
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={cn(
            i < full ? "fill-gold text-gold" : "fill-muted text-muted"
          )}
          aria-hidden="true"
        />
      ))}
      {showNumber && (
        <span className="ms-1 text-xs font-medium text-muted-foreground nums-fa">
          {toFa(rating.toFixed(1))}
        </span>
      )}
    </span>
  );
}

/**
 * Small pill / chip used for tags and meta info.
 */
export function Pill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 backdrop-blur",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Section heading block (eyebrow + title + subtitle) with framer-motion entrance.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-start"
      )}
    >
      {eyebrow && (
        <span className="mb-2 inline-block rounded-full bg-brand-light/15 px-3 py-1 text-xs font-semibold text-brand">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
