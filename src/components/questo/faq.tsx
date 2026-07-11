"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/data";
import { SectionHeading } from "./icons";

export function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-brand-gradient-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="سوالات متداول"
          title="پاسخ به پرسش‌های رایج"
          subtitle="هر چیزی که پیش از شروع ماجراجویی باید بدانید."
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 overflow-hidden rounded-2xl border border-border bg-card px-4 shadow-sm sm:px-6"
        >
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="last:border-b-0"
              >
                <AccordionTrigger className="text-right text-sm font-semibold text-foreground sm:text-base">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-right text-xs leading-7 text-muted-foreground sm:text-sm">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
