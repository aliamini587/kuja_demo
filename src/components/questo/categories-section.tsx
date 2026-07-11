"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { SectionHeading } from "./icons";
import { useQuestoStore } from "./store";

export function CategoriesSection() {
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);

  const pickCategory = (catId: string) => {
    setSelectedCategory(catId as never);
    if (typeof document !== "undefined") {
      setTimeout(() => {
        document
          .getElementById("quests")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <section
      id="categories"
      className="scroll-mt-24 bg-brand-gradient-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="دسته‌بندی‌ها"
          title="چه نوع ماجراجویی را دوست دارید؟"
          subtitle="از گردشگری کلاسیک تا معمای قتل تاریخی؛ یک دسته را انتخاب کنید تا کوئست‌های مرتبط را ببینید."
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.id}
              onClick={() => pickCategory(cat.id)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="group relative flex flex-col items-start gap-2 rounded-2xl border border-border bg-card p-4 text-right shadow-sm transition-all hover:border-brand/40 hover:shadow-md sm:p-5"
              aria-label={`دسته ${cat.label}`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-light/15 text-2xl">
                  {cat.emoji}
                </span>
                <ArrowLeft className="size-4 text-muted-foreground transition-all group-hover:-translate-x-0.5 group-hover:text-brand" />
              </div>
              <h3 className="mt-1 text-sm font-bold text-foreground sm:text-base">
                {cat.label}
              </h3>
              <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                {cat.description}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
