"use client";

import { useQuestoStore, type CityFilter } from "./store";
import { CITIES } from "@/lib/data";
import { cn } from "@/lib/utils";

const OPTIONS: { id: CityFilter; label: string }[] = [
  { id: "all", label: "همه" },
  ...CITIES.map((c) => ({ id: c.id as CityFilter, label: c.name })),
];

/**
 * Segmented toggle for selecting city filter.
 * Reads & writes the shared zustand store, so navbar + cities section stay in sync.
 * Horizontally scrollable when there are many cities.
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
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);

  const handleSelect = (id: CityFilter) => {
    setSelectedCity(id);
    setSelectedCategory("all");
    // Scroll to the quests section so the user sees the filter take effect.
    // Skip for "all" to avoid surprising scroll when just resetting.
    if (typeof document !== "undefined" && id !== "all") {
      setTimeout(() => {
        document
          .getElementById("quests")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="انتخاب شهر"
      className={cn(
        "inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-background/70 p-0.5 shadow-sm backdrop-blur no-scrollbar",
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
            onClick={() => handleSelect(opt.id)}
            className={cn(
              "shrink-0 rounded-full font-medium transition-all",
              size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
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
