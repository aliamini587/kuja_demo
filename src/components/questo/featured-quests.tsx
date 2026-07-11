"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { SearchX } from "lucide-react";
import { CATEGORIES, CITIES, QUESTS, toFa } from "@/lib/data";
import { SectionHeading } from "./icons";
import { QuestCard } from "./quest-card";
import { useQuestoStore, type CityFilter, type CategoryFilter } from "./store";
import { cn } from "@/lib/utils";

const CITY_TABS: { id: CityFilter; label: string }[] = [
  { id: "all", label: "همه" },
  ...CITIES.map((c) => ({ id: c.id as CityFilter, label: c.name })),
];

export function FeaturedQuests() {
  const selectedCity = useQuestoStore((s) => s.selectedCity);
  const selectedCategory = useQuestoStore((s) => s.selectedCategory);
  const setSelectedCity = useQuestoStore((s) => s.setSelectedCity);
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);

  const filtered = useMemo(() => {
    return QUESTS.filter((q) => {
      if (selectedCity !== "all" && q.city !== selectedCity) return false;
      if (selectedCategory !== "all" && q.category !== selectedCategory)
        return false;
      return true;
    });
  }, [selectedCity, selectedCategory]);

  const categoryPills: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "همه دسته‌ها" },
    ...CATEGORIES.map((c) => ({ id: c.id as CategoryFilter, label: c.label })),
  ];

  return (
    <section
      id="quests"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="کوئست‌ها"
          title="ماموریت‌های تعاملی شهر"
          subtitle="یک شهر و یک دسته‌بندی را انتخاب کنید تا کوئست‌های متناسب با سلیقه خود را ببینید."
        />

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-4">
          {/* City pills — horizontally scrollable */}
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {CITY_TABS.map((t) => {
              const active = selectedCity === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedCity(t.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm",
                    active
                      ? "border-brand bg-brand text-primary-foreground shadow"
                      : "border-border bg-background text-muted-foreground hover:border-brand/40 hover:text-foreground"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Category pills — horizontally scrollable on mobile */}
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {categoryPills.map((p) => {
              const active = selectedCategory === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedCategory(p.id as CategoryFilter)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-all sm:text-sm",
                    active
                      ? "border-brand bg-brand text-primary-foreground shadow"
                      : "border-border bg-background text-muted-foreground hover:border-brand/40 hover:text-foreground"
                  )}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Count */}
        <div className="mt-6 flex items-center justify-center">
          <span className="rounded-full bg-brand-light/15 px-3 py-1 text-xs font-semibold text-brand nums-fa">
            {toFa(filtered.length)} کوئست یافت شد
          </span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center">
            <SearchX className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              کوئستی با این فیلترها پیدا نشد. فیلترها را تغییر دهید.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((q, i) => (
              <QuestCard key={q.id} quest={q} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
