"use client";

import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "@/lib/data";
import { toFa } from "@/lib/data";
import { SectionHeading } from "./icons";

export function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-24 bg-brand-gradient-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="چگونه کار می‌کند"
          title="چهار قدم تا ماجراجویی"
          subtitle="از انتخاب کوئست تا کسب امتیاز و گواهی؛ این مسیر ساده است."
        />

        <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* connector line on desktop */}
          <div className="absolute right-0 left-0 top-12 hidden h-0.5 bg-gradient-to-l from-brand/0 via-brand/30 to-brand/0 lg:block" />

          {HOW_IT_WORKS.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative z-10 flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <div className="relative">
                <span className="grid size-16 place-items-center rounded-full bg-brand text-2xl text-primary-foreground shadow-md">
                  {s.emoji}
                </span>
                <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-gold text-xs font-bold text-primary-foreground shadow nums-fa">
                  {toFa(s.step)}
                </span>
              </div>
              <h3 className="mt-1 text-base font-bold text-foreground">
                {s.title}
              </h3>
              <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
