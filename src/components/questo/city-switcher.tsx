"use client";

import { useQuestoStore, type CityFilter } from "./store";
import { cn } from "@/lib/utils";

const OPTIONS: { id: CityFilter; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "tehran", label: "تهران" },
  { id: "isfahan", label: "اصفهان" },
];

/**
 * Segmented toggle for selecting city filter.
 * Reads & writes the shared zustand store, so navbar + cities section stay in sync.
 */
export function CitySwitcher({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const selectedCity = useQuestoStore((s) => s.selectedCity);
  const setSelectedCity = useQuestoStore((s) => s.setSelectedCity);

  return (
    <div
      role="tablist"
      aria-label="انتخاب شهر"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-background/70 p-0.5 shadow-sm backdrop-blur",
        className
      )}
    >
      {OPTIONS.map((opt) => {
        const active = selectedCity === opt.id;
        return (
          <button
            key={opt.id}
            role="tab"
            aria-selected={active}
            onClick={() => setSelectedCity(opt.id)}
            className={cn(
              "rounded-full font-medium transition-all",
              size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm",
              active
                ? "bg-brand text-primary-foreground shadow"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
