"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowLeft, Sparkle } from "lucide-react";
import { CITIES } from "@/lib/data";
import { toFa } from "@/lib/data";
import { SectionHeading } from "./icons";
import { useQuestoStore } from "./store";
import type { CityId } from "@/lib/types";

export function CitiesSection() {
  const setSelectedCity = useQuestoStore((s) => s.setSelectedCity);
  const setSelectedCategory = useQuestoStore((s) => s.setSelectedCategory);

  const pickCity = (cityId: CityId) => {
    setSelectedCity(cityId);
    setSelectedCategory("all");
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
      id="cities"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="مقاصد"
          title="چهار شهر، بی‌پایان ماجراجویی"
          subtitle="تهران پویا، اصفهان تاریخی، کیاسر سرسبز و نوشهر ساحلی؛ هر کدام با هویت خودشان، شما را به دنیایی از معماها و داستان‌ها می‌برند. شهر مورد نظرتان را انتخاب کنید."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CITIES.map((city, idx) => (
            <motion.button
              key={city.id}
              onClick={() => pickCity(city.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative block overflow-hidden rounded-3xl border border-border bg-card text-right shadow-sm transition-shadow hover:shadow-xl"
              aria-label={`انتخاب شهر ${city.name}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  sizes="(min-width: 768px) 36rem, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/30 to-transparent" />

                {/* Top badges */}
                <div className="absolute right-4 top-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                    <Calendar className="size-3" />
                    بهترین فصل: {city.bestSeason}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur nums-fa">
                    <Sparkle className="size-3" />
                    {toFa(city.questCount)} کوئست
                  </span>
                </div>

                {/* Bottom info */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                    <MapPin className="size-3.5" />
                    {city.nameEn}
                  </div>
                  <h3 className="mt-1 text-2xl font-bold sm:text-3xl">
                    {city.name}
                  </h3>
                  <p className="text-sm text-white/85">{city.tagline}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {city.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    مشاهده کوئست‌های {city.name}
                    <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
