"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TESTIMONIALS } from "@/lib/data";
import { SectionHeading, Stars } from "./icons";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-brand-gradient-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="نظر کاربران"
          title="بازیکنان ما چه می‌گویند؟"
          subtitle="هزاران نفر با کوئستو شهرهایشان را دوباره کشف کرده‌اند. چند نمونه از تجربه‌های واقعی:"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <Quote className="size-7 text-brand-light/40" />
              <blockquote className="text-sm leading-7 text-foreground/90">
                {t.text}
              </blockquote>

              <div className="mt-2 flex items-center gap-3 border-t border-border pt-4">
                <Avatar className="size-10 border border-brand-light/30">
                  <AvatarFallback className="bg-brand-light/15 text-sm font-bold text-brand">
                    {t.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {t.role}
                  </div>
                </div>
                <div className="ms-auto">
                  <Stars rating={t.rating} size={12} />
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
