"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Clock,
  Users,
  MapPinned,
  ShieldCheck,
  Award,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./icons";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const FEATURES: Feature[] = [
  {
    icon: Compass,
    title: "بدون نیاز به راهنما",
    description:
      "همه چیز از طریق اپ روی موبایل شماست؛ از نقشه تا داستان و معما. نیازی به راهنمای انسانی ندارید.",
    color: "bg-brand-light/15 text-brand",
  },
  {
    icon: Clock,
    title: "هر زمان، هر روز",
    description:
      "کوئست‌ها در هر ساعت از شبانه‌روز فعال‌اند. زمان شروع و سرعت بازی کاملاً دست شماست.",
    color: "bg-teal/15 text-teal",
  },
  {
    icon: Users,
    title: "مناسب گروه‌ها",
    description:
      "به‌تنهایی، با شریک عاطفی یا با گروه دوستان؛ برای هر اندازه گروهی، کوئست مناسبی داریم.",
    color: "bg-rose/15 text-rose",
  },
  {
    icon: MapPinned,
    title: "داستان‌های محلی واقعی",
    description:
      "هر ماموریت بر اساس تاریخ، افسانه و فرهنگ محلی شهر طراحی شده؛ نه یک تور گردشگری کلیشه‌ای.",
    color: "bg-gold/15 text-gold",
  },
  {
    icon: ShieldCheck,
    title: "ایمن و ساده",
    description:
      "مسیرها در مناطق عمومی و امن شهر طراحی شده‌اند. رابط کاربری ساده، برای همه قابل استفاده است.",
    color: "bg-teal/15 text-teal",
  },
  {
    icon: Award,
    title: "امتیاز و گواهی",
    description:
      "با هر ماموریت، امتیاز جمع کنید، در جدول رده‌بندی بالا بروید و گواهی پایان دریافت کنید.",
    color: "bg-brand-light/15 text-brand",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="چرا کوئستو؟"
          title="تجربه‌ای فراتر از یک تور ساده"
          subtitle="کوئستو شهر را به زمین بازی شما تبدیل می‌کند؛ جایی که هر خیابان، یک معما و هر بنای تاریخی، یک داستان است."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span
                  className={`grid size-12 place-items-center rounded-xl ${f.color} transition-transform group-hover:scale-110`}
                >
                  <Icon className="size-6" />
                </span>
                <h3 className="text-base font-bold text-foreground">
                  {f.title}
                </h3>
                <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
