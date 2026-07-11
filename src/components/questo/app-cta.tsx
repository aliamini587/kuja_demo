"use client";

import { motion } from "framer-motion";
import { Smartphone, Apple, Play } from "lucide-react";

export function AppCta() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 py-10 text-center text-primary-foreground shadow-xl sm:px-10 sm:py-14"
        >
          <div className="dot-pattern pointer-events-none absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              <Smartphone className="size-7" />
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
              کوئستو را در جیب خود داشته باشید
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
              اپلیکیشن موبایل کوئستو را دانلود کنید، هر زمان و هر کجا آماده بودید،
              ماجراجویی را آغاز کنید.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-primary-foreground backdrop-blur transition-colors hover:bg-white/20"
              >
                <Apple className="size-6" />
                <span className="text-right leading-tight">
                  <span className="block text-[10px] text-primary-foreground/80">
                    دریافت از
                  </span>
                  <span className="block text-sm font-semibold">اپ استور</span>
                </span>
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-primary-foreground backdrop-blur transition-colors hover:bg-white/20"
              >
                <Play className="size-5" />
                <span className="text-right leading-tight">
                  <span className="block text-[10px] text-primary-foreground/80">
                    دریافت از
                  </span>
                  <span className="block text-sm font-semibold">گوگل پلی</span>
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
