"use client";

import { motion } from "framer-motion";
import {
  MapPinned,
  Gamepad2,
  Users,
  Star,
} from "lucide-react";
import { PLATFORM_STATS, toFa } from "@/lib/data";

const STATS = [
  {
    icon: MapPinned,
    value: PLATFORM_STATS.cities,
    label: "شهر فعال",
    accent: "text-brand",
    bg: "bg-brand-light/15",
  },
  {
    icon: Gamepad2,
    value: PLATFORM_STATS.quests,
    label: "کوئست تعاملی",
    accent: "text-teal",
    bg: "bg-teal/15",
  },
  {
    icon: Users,
    value: PLATFORM_STATS.players,
    label: "بازیکن ثبت‌نام‌شده",
    accent: "text-rose",
    bg: "bg-rose/15",
  },
  {
    icon: Star,
    value: PLATFORM_STATS.reviews,
    label: "نظر کاربران",
    accent: "text-gold",
    bg: "bg-gold/15",
  },
];

export function StatsBar() {
  return (
    <section
      aria-label="آمار پلتفرم"
      className="relative z-10 -mt-2 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-3 shadow-lg sm:gap-4 sm:p-4 lg:grid-cols-4">
        {STATS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-3 rounded-xl bg-background/60 p-3"
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl ${s.bg} ${s.accent}`}
              >
                <Icon className="size-5" />
              </span>
              <div className="leading-tight">
                <div className="text-xl font-bold text-foreground sm:text-2xl nums-fa">
                  {toFa(s.value.toLocaleString("en-US"))}
                </div>
                <div className="text-[11px] font-medium text-muted-foreground sm:text-xs">
                  {s.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
